function Yv(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var Js = { exports: {} }, wi = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var q0;
function Gv() {
  if (q0) return wi;
  q0 = 1;
  var r = Symbol.for("react.transitional.element"), d = Symbol.for("react.fragment");
  function f(c, p, S) {
    var y = null;
    if (S !== void 0 && (y = "" + S), p.key !== void 0 && (y = "" + p.key), "key" in p) {
      S = {};
      for (var C in p)
        C !== "key" && (S[C] = p[C]);
    } else S = p;
    return p = S.ref, {
      $$typeof: r,
      type: c,
      key: y,
      ref: p !== void 0 ? p : null,
      props: S
    };
  }
  return wi.Fragment = d, wi.jsx = f, wi.jsxs = f, wi;
}
var V0;
function Xv() {
  return V0 || (V0 = 1, Js.exports = Gv()), Js.exports;
}
var u = Xv(), $s = { exports: {} }, Si = {}, Fs = { exports: {} }, Ws = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var L0;
function Qv() {
  return L0 || (L0 = 1, (function(r) {
    function d(M, X) {
      var P = M.length;
      M.push(X);
      e: for (; 0 < P; ) {
        var ze = P - 1 >>> 1, k = M[ze];
        if (0 < p(k, X))
          M[ze] = X, M[P] = k, P = ze;
        else break e;
      }
    }
    function f(M) {
      return M.length === 0 ? null : M[0];
    }
    function c(M) {
      if (M.length === 0) return null;
      var X = M[0], P = M.pop();
      if (P !== X) {
        M[0] = P;
        e: for (var ze = 0, k = M.length, ft = k >>> 1; ze < ft; ) {
          var kt = 2 * (ze + 1) - 1, Pt = M[kt], b = kt + 1, R = M[b];
          if (0 > p(Pt, P))
            b < k && 0 > p(R, Pt) ? (M[ze] = R, M[b] = P, ze = b) : (M[ze] = Pt, M[kt] = P, ze = kt);
          else if (b < k && 0 > p(R, P))
            M[ze] = R, M[b] = P, ze = b;
          else break e;
        }
      }
      return X;
    }
    function p(M, X) {
      var P = M.sortIndex - X.sortIndex;
      return P !== 0 ? P : M.id - X.id;
    }
    if (r.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var S = performance;
      r.unstable_now = function() {
        return S.now();
      };
    } else {
      var y = Date, C = y.now();
      r.unstable_now = function() {
        return y.now() - C;
      };
    }
    var E = [], _ = [], A = 1, h = null, D = 3, H = !1, K = !1, le = !1, $ = !1, ge = typeof setTimeout == "function" ? setTimeout : null, oe = typeof clearTimeout == "function" ? clearTimeout : null, Ve = typeof setImmediate < "u" ? setImmediate : null;
    function _e(M) {
      for (var X = f(_); X !== null; ) {
        if (X.callback === null) c(_);
        else if (X.startTime <= M)
          c(_), X.sortIndex = X.expirationTime, d(E, X);
        else break;
        X = f(_);
      }
    }
    function we(M) {
      if (le = !1, _e(M), !K)
        if (f(E) !== null)
          K = !0, Ce || (Ce = !0, ne());
        else {
          var X = f(_);
          X !== null && re(we, X.startTime - M);
        }
    }
    var Ce = !1, F = -1, U = 5, fe = -1;
    function q() {
      return $ ? !0 : !(r.unstable_now() - fe < U);
    }
    function de() {
      if ($ = !1, Ce) {
        var M = r.unstable_now();
        fe = M;
        var X = !0;
        try {
          e: {
            K = !1, le && (le = !1, oe(F), F = -1), H = !0;
            var P = D;
            try {
              t: {
                for (_e(M), h = f(E); h !== null && !(h.expirationTime > M && q()); ) {
                  var ze = h.callback;
                  if (typeof ze == "function") {
                    h.callback = null, D = h.priorityLevel;
                    var k = ze(
                      h.expirationTime <= M
                    );
                    if (M = r.unstable_now(), typeof k == "function") {
                      h.callback = k, _e(M), X = !0;
                      break t;
                    }
                    h === f(E) && c(E), _e(M);
                  } else c(E);
                  h = f(E);
                }
                if (h !== null) X = !0;
                else {
                  var ft = f(_);
                  ft !== null && re(
                    we,
                    ft.startTime - M
                  ), X = !1;
                }
              }
              break e;
            } finally {
              h = null, D = P, H = !1;
            }
            X = void 0;
          }
        } finally {
          X ? ne() : Ce = !1;
        }
      }
    }
    var ne;
    if (typeof Ve == "function")
      ne = function() {
        Ve(de);
      };
    else if (typeof MessageChannel < "u") {
      var He = new MessageChannel(), ie = He.port2;
      He.port1.onmessage = de, ne = function() {
        ie.postMessage(null);
      };
    } else
      ne = function() {
        ge(de, 0);
      };
    function re(M, X) {
      F = ge(function() {
        M(r.unstable_now());
      }, X);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(M) {
      M.callback = null;
    }, r.unstable_forceFrameRate = function(M) {
      0 > M || 125 < M ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : U = 0 < M ? Math.floor(1e3 / M) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return D;
    }, r.unstable_next = function(M) {
      switch (D) {
        case 1:
        case 2:
        case 3:
          var X = 3;
          break;
        default:
          X = D;
      }
      var P = D;
      D = X;
      try {
        return M();
      } finally {
        D = P;
      }
    }, r.unstable_requestPaint = function() {
      $ = !0;
    }, r.unstable_runWithPriority = function(M, X) {
      switch (M) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          M = 3;
      }
      var P = D;
      D = M;
      try {
        return X();
      } finally {
        D = P;
      }
    }, r.unstable_scheduleCallback = function(M, X, P) {
      var ze = r.unstable_now();
      switch (typeof P == "object" && P !== null ? (P = P.delay, P = typeof P == "number" && 0 < P ? ze + P : ze) : P = ze, M) {
        case 1:
          var k = -1;
          break;
        case 2:
          k = 250;
          break;
        case 5:
          k = 1073741823;
          break;
        case 4:
          k = 1e4;
          break;
        default:
          k = 5e3;
      }
      return k = P + k, M = {
        id: A++,
        callback: X,
        priorityLevel: M,
        startTime: P,
        expirationTime: k,
        sortIndex: -1
      }, P > ze ? (M.sortIndex = P, d(_, M), f(E) === null && M === f(_) && (le ? (oe(F), F = -1) : le = !0, re(we, P - ze))) : (M.sortIndex = k, d(E, M), K || H || (K = !0, Ce || (Ce = !0, ne()))), M;
    }, r.unstable_shouldYield = q, r.unstable_wrapCallback = function(M) {
      var X = D;
      return function() {
        var P = D;
        D = X;
        try {
          return M.apply(this, arguments);
        } finally {
          D = P;
        }
      };
    };
  })(Ws)), Ws;
}
var Y0;
function Zv() {
  return Y0 || (Y0 = 1, Fs.exports = Qv()), Fs.exports;
}
var Is = { exports: {} }, ue = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var G0;
function Kv() {
  if (G0) return ue;
  G0 = 1;
  var r = Symbol.for("react.transitional.element"), d = Symbol.for("react.portal"), f = Symbol.for("react.fragment"), c = Symbol.for("react.strict_mode"), p = Symbol.for("react.profiler"), S = Symbol.for("react.consumer"), y = Symbol.for("react.context"), C = Symbol.for("react.forward_ref"), E = Symbol.for("react.suspense"), _ = Symbol.for("react.memo"), A = Symbol.for("react.lazy"), h = Symbol.for("react.activity"), D = Symbol.for("react.view_transition"), H = Symbol.iterator;
  function K(b) {
    return b === null || typeof b != "object" ? null : (b = H && b[H] || b["@@iterator"], typeof b == "function" ? b : null);
  }
  var le = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, $ = Object.assign, ge = {};
  function oe(b, R, V) {
    this.props = b, this.context = R, this.refs = ge, this.updater = V || le;
  }
  oe.prototype.isReactComponent = {}, oe.prototype.setState = function(b, R) {
    if (typeof b != "object" && typeof b != "function" && b != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, b, R, "setState");
  }, oe.prototype.forceUpdate = function(b) {
    this.updater.enqueueForceUpdate(this, b, "forceUpdate");
  };
  function Ve() {
  }
  Ve.prototype = oe.prototype;
  function _e(b, R, V) {
    this.props = b, this.context = R, this.refs = ge, this.updater = V || le;
  }
  var we = _e.prototype = new Ve();
  we.constructor = _e, $(we, oe.prototype), we.isPureReactComponent = !0;
  var Ce = Array.isArray;
  function F() {
  }
  var U = { H: null, A: null, T: null, S: null }, fe = Object.prototype.hasOwnProperty;
  function q(b, R, V) {
    var J = V.ref;
    return {
      $$typeof: r,
      type: b,
      key: R,
      ref: J !== void 0 ? J : null,
      props: V
    };
  }
  function de(b, R) {
    return q(b.type, R, b.props);
  }
  function ne(b) {
    return typeof b == "object" && b !== null && b.$$typeof === r;
  }
  function He(b) {
    var R = { "=": "=0", ":": "=2" };
    return "$" + b.replace(/[=:]/g, function(V) {
      return R[V];
    });
  }
  var ie = /\/+/g;
  function re(b, R) {
    return typeof b == "object" && b !== null && b.key != null ? He("" + b.key) : R.toString(36);
  }
  function M(b) {
    switch (b.status) {
      case "fulfilled":
        return b.value;
      case "rejected":
        throw b.reason;
      default:
        switch (typeof b.status == "string" ? b.then(F, F) : (b.status = "pending", b.then(
          function(R) {
            b.status === "pending" && (b.status = "fulfilled", b.value = R);
          },
          function(R) {
            b.status === "pending" && (b.status = "rejected", b.reason = R);
          }
        )), b.status) {
          case "fulfilled":
            return b.value;
          case "rejected":
            throw b.reason;
        }
    }
    throw b;
  }
  function X(b, R, V, J, pe) {
    var ee = typeof b;
    (ee === "undefined" || ee === "boolean") && (b = null);
    var Se = !1;
    if (b === null) Se = !0;
    else
      switch (ee) {
        case "bigint":
        case "string":
        case "number":
          Se = !0;
          break;
        case "object":
          switch (b.$$typeof) {
            case r:
            case d:
              Se = !0;
              break;
            case A:
              return Se = b._init, X(
                Se(b._payload),
                R,
                V,
                J,
                pe
              );
          }
      }
    if (Se)
      return pe = pe(b), Se = J === "" ? "." + re(b, 0) : J, Ce(pe) ? (V = "", Se != null && (V = Se.replace(ie, "$&/") + "/"), X(pe, R, V, "", function(zt) {
        return zt;
      })) : pe != null && (ne(pe) && (pe = de(
        pe,
        V + (pe.key == null || b && b.key === pe.key ? "" : ("" + pe.key).replace(
          ie,
          "$&/"
        ) + "/") + Se
      )), R.push(pe)), 1;
    Se = 0;
    var Q = J === "" ? "." : J + ":";
    if (Ce(b))
      for (var te = 0; te < b.length; te++)
        J = b[te], ee = Q + re(J, te), Se += X(
          J,
          R,
          V,
          ee,
          pe
        );
    else if (te = K(b), typeof te == "function")
      for (b = te.call(b), te = 0; !(J = b.next()).done; )
        J = J.value, ee = Q + re(J, te++), Se += X(
          J,
          R,
          V,
          ee,
          pe
        );
    else if (ee === "object") {
      if (typeof b.then == "function")
        return X(
          M(b),
          R,
          V,
          J,
          pe
        );
      throw R = String(b), Error(
        "Objects are not valid as a React child (found: " + (R === "[object Object]" ? "object with keys {" + Object.keys(b).join(", ") + "}" : R) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Se;
  }
  function P(b, R, V) {
    if (b == null) return b;
    var J = [], pe = 0;
    return X(b, J, "", "", function(ee) {
      return R.call(V, ee, pe++);
    }), J;
  }
  function ze(b) {
    if (b._status === -1) {
      var R = b._result, V = R();
      V.then(
        function(J) {
          (b._status === 0 || b._status === -1) && (b._status = 1, b._result = J, V.status === void 0 && (V.status = "fulfilled", V.value = J));
        },
        function(J) {
          (b._status === 0 || b._status === -1) && (b._status = 2, b._result = J, V.status === void 0 && (V.status = "rejected", V.reason = J));
        }
      ), b._status === -1 && (b._status = 0, b._result = V);
    }
    if (b._status === 1) return b._result.default;
    throw b._result;
  }
  var k = typeof reportError == "function" ? reportError : function(b) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var R = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof b == "object" && b !== null && typeof b.message == "string" ? String(b.message) : String(b),
        error: b
      });
      if (!window.dispatchEvent(R)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", b);
      return;
    }
    console.error(b);
  };
  function ft(b) {
    var R = U.T, V = {};
    V.types = R !== null ? R.types : null, U.T = V;
    try {
      var J = b(), pe = U.S;
      pe !== null && pe(V, J), typeof J == "object" && J !== null && typeof J.then == "function" && J.then(F, k);
    } catch (ee) {
      k(ee);
    } finally {
      R !== null && V.types !== null && (R.types = V.types), U.T = R;
    }
  }
  function kt(b) {
    var R = U.T;
    if (R !== null) {
      var V = R.types;
      V === null ? R.types = [b] : V.indexOf(b) === -1 && V.push(b);
    } else ft(kt.bind(null, b));
  }
  var Pt = {
    map: P,
    forEach: function(b, R, V) {
      P(
        b,
        function() {
          R.apply(this, arguments);
        },
        V
      );
    },
    count: function(b) {
      var R = 0;
      return P(b, function() {
        R++;
      }), R;
    },
    toArray: function(b) {
      return P(b, function(R) {
        return R;
      }) || [];
    },
    only: function(b) {
      if (!ne(b))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return b;
    }
  };
  return ue.Activity = h, ue.Children = Pt, ue.Component = oe, ue.Fragment = f, ue.Profiler = p, ue.PureComponent = _e, ue.StrictMode = c, ue.Suspense = E, ue.ViewTransition = D, ue.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = U, ue.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(b) {
      return U.H.useMemoCache(b);
    }
  }, ue.addTransitionType = kt, ue.cache = function(b) {
    return function() {
      return b.apply(null, arguments);
    };
  }, ue.cacheSignal = function() {
    return null;
  }, ue.cloneElement = function(b, R, V) {
    if (b == null)
      throw Error(
        "The argument must be a React element, but you passed " + b + "."
      );
    var J = $({}, b.props), pe = b.key;
    if (R != null)
      for (ee in R.key !== void 0 && (pe = "" + R.key), R)
        !fe.call(R, ee) || ee === "key" || ee === "__self" || ee === "__source" || ee === "ref" && R.ref === void 0 || (J[ee] = R[ee]);
    var ee = arguments.length - 2;
    if (ee === 1) J.children = V;
    else if (1 < ee) {
      for (var Se = Array(ee), Q = 0; Q < ee; Q++)
        Se[Q] = arguments[Q + 2];
      J.children = Se;
    }
    return q(b.type, pe, J);
  }, ue.createContext = function(b) {
    return b = {
      $$typeof: y,
      _currentValue: b,
      _currentValue2: b,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, b.Provider = b, b.Consumer = {
      $$typeof: S,
      _context: b
    }, b;
  }, ue.createElement = function(b, R, V) {
    var J, pe = {}, ee = null;
    if (R != null)
      for (J in R.key !== void 0 && (ee = "" + R.key), R)
        fe.call(R, J) && J !== "key" && J !== "__self" && J !== "__source" && (pe[J] = R[J]);
    var Se = arguments.length - 2;
    if (Se === 1) pe.children = V;
    else if (1 < Se) {
      for (var Q = Array(Se), te = 0; te < Se; te++)
        Q[te] = arguments[te + 2];
      pe.children = Q;
    }
    if (b && b.defaultProps)
      for (J in Se = b.defaultProps, Se)
        pe[J] === void 0 && (pe[J] = Se[J]);
    return q(b, ee, pe);
  }, ue.createRef = function() {
    return { current: null };
  }, ue.forwardRef = function(b) {
    return { $$typeof: C, render: b };
  }, ue.isValidElement = ne, ue.lazy = function(b) {
    return {
      $$typeof: A,
      _payload: { _status: -1, _result: b },
      _init: ze
    };
  }, ue.memo = function(b, R) {
    return {
      $$typeof: _,
      type: b,
      compare: R === void 0 ? null : R
    };
  }, ue.startTransition = ft, ue.unstable_useCacheRefresh = function() {
    return U.H.useCacheRefresh();
  }, ue.use = function(b) {
    return U.H.use(b);
  }, ue.useActionState = function(b, R, V) {
    return U.H.useActionState(b, R, V);
  }, ue.useCallback = function(b, R) {
    return U.H.useCallback(b, R);
  }, ue.useContext = function(b) {
    return U.H.useContext(b);
  }, ue.useDebugValue = function() {
  }, ue.useDeferredValue = function(b, R) {
    return U.H.useDeferredValue(b, R);
  }, ue.useEffect = function(b, R) {
    return U.H.useEffect(b, R);
  }, ue.useEffectEvent = function(b) {
    return U.H.useEffectEvent(b);
  }, ue.useId = function() {
    return U.H.useId();
  }, ue.useImperativeHandle = function(b, R, V) {
    return U.H.useImperativeHandle(b, R, V);
  }, ue.useInsertionEffect = function(b, R) {
    return U.H.useInsertionEffect(b, R);
  }, ue.useLayoutEffect = function(b, R) {
    return U.H.useLayoutEffect(b, R);
  }, ue.useMemo = function(b, R) {
    return U.H.useMemo(b, R);
  }, ue.useOptimistic = function(b, R) {
    return U.H.useOptimistic(b, R);
  }, ue.useReducer = function(b, R, V) {
    return U.H.useReducer(b, R, V);
  }, ue.useRef = function(b) {
    return U.H.useRef(b);
  }, ue.useState = function(b) {
    return U.H.useState(b);
  }, ue.useSyncExternalStore = function(b, R, V) {
    return U.H.useSyncExternalStore(
      b,
      R,
      V
    );
  }, ue.useTransition = function() {
    return U.H.useTransition();
  }, ue.version = "19.3.1", ue;
}
var X0;
function oc() {
  return X0 || (X0 = 1, Is.exports = Kv()), Is.exports;
}
var Ps = { exports: {} }, ct = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Q0;
function Jv() {
  if (Q0) return ct;
  Q0 = 1;
  var r = oc();
  function d(A) {
    var h = "https://react.dev/errors/" + A;
    if (1 < arguments.length) {
      h += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var D = 2; D < arguments.length; D++)
        h += "&args[]=" + encodeURIComponent(arguments[D]);
    }
    return "Minified React error #" + A + "; visit " + h + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function f() {
  }
  var c = {
    d: {
      f,
      r: function() {
        throw Error(d(522));
      },
      D: f,
      C: f,
      L: f,
      m: f,
      X: f,
      S: f,
      M: f
    },
    p: 0,
    findDOMNode: null
  }, p = Symbol.for("react.portal"), S = Symbol.for("react.recoverable"), y = Symbol.for("react.optimistic_key");
  function C(A, h, D) {
    var H = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: p,
      key: H == null ? null : H === y ? y : "" + H,
      children: A,
      containerInfo: h,
      implementation: D
    };
  }
  var E = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function _(A, h) {
    if (A === "font") return "";
    if (typeof h == "string")
      return h === "use-credentials" ? h : "";
  }
  return ct.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = c, ct.browser = function(A) {
    return { $$typeof: S, _reason: A };
  }, ct.createPortal = function(A, h) {
    var D = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!h || h.nodeType !== 1 && h.nodeType !== 9 && h.nodeType !== 11)
      throw Error(d(299));
    return C(A, h, null, D);
  }, ct.flushSync = function(A) {
    var h = E.T, D = c.p;
    try {
      if (E.T = null, c.p = 2, A) return A();
    } finally {
      E.T = h, c.p = D, c.d.f();
    }
  }, ct.preconnect = function(A, h) {
    typeof A == "string" && (h ? (h = h.crossOrigin, h = typeof h == "string" ? h === "use-credentials" ? h : "" : void 0) : h = null, c.d.C(A, h));
  }, ct.prefetchDNS = function(A) {
    typeof A == "string" && c.d.D(A);
  }, ct.preinit = function(A, h) {
    if (typeof A == "string" && h && typeof h.as == "string") {
      var D = h.as, H = _(D, h.crossOrigin), K = typeof h.integrity == "string" ? h.integrity : void 0, le = typeof h.fetchPriority == "string" ? h.fetchPriority : void 0;
      D === "style" ? c.d.S(
        A,
        typeof h.precedence == "string" ? h.precedence : void 0,
        {
          crossOrigin: H,
          integrity: K,
          fetchPriority: le
        }
      ) : D === "script" && c.d.X(A, {
        crossOrigin: H,
        integrity: K,
        fetchPriority: le,
        nonce: typeof h.nonce == "string" ? h.nonce : void 0
      });
    }
  }, ct.preinitModule = function(A, h) {
    if (typeof A == "string")
      if (typeof h == "object" && h !== null) {
        if (h.as == null || h.as === "script") {
          var D = _(
            h.as,
            h.crossOrigin
          );
          c.d.M(A, {
            crossOrigin: D,
            integrity: typeof h.integrity == "string" ? h.integrity : void 0,
            nonce: typeof h.nonce == "string" ? h.nonce : void 0,
            fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0
          });
        }
      } else h == null && c.d.M(A);
  }, ct.preload = function(A, h) {
    if (typeof A == "string" && typeof h == "object" && h !== null && typeof h.as == "string") {
      var D = h.as, H = _(D, h.crossOrigin);
      c.d.L(A, D, {
        crossOrigin: H,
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
  }, ct.preloadModule = function(A, h) {
    if (typeof A == "string")
      if (h) {
        var D = _(h.as, h.crossOrigin);
        c.d.m(A, {
          as: typeof h.as == "string" && h.as !== "script" ? h.as : void 0,
          crossOrigin: D,
          integrity: typeof h.integrity == "string" ? h.integrity : void 0,
          nonce: typeof h.nonce == "string" ? h.nonce : void 0,
          fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0
        });
      } else c.d.m(A);
  }, ct.requestFormReset = function(A) {
    c.d.r(A);
  }, ct.unstable_batchedUpdates = function(A, h) {
    return A(h);
  }, ct.useFormState = function(A, h, D) {
    return E.H.useFormState(A, h, D);
  }, ct.useFormStatus = function() {
    return E.H.useHostTransitionStatus();
  }, ct.version = "19.3.1", ct;
}
var Z0;
function fh() {
  if (Z0) return Ps.exports;
  Z0 = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (d) {
        console.error(d);
      }
  }
  return r(), Ps.exports = Jv(), Ps.exports;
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
var K0;
function $v() {
  if (K0) return Si;
  K0 = 1;
  var r = Zv(), d = oc(), f = fh();
  function c(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        t += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function p(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function S(e) {
    for (var t = e, l = t; l && !l.alternate; )
      t = l, (t.flags & 4098) !== 0 && (e = t.return), l = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function y(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function C(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function E(e) {
    if (S(e) !== e)
      throw Error(c(188));
  }
  function _(e) {
    var t = e.alternate;
    if (!t) {
      if (t = S(e), t === null) throw Error(c(188));
      return t !== e ? null : e;
    }
    for (var l = e, a = t; ; ) {
      var n = l.return;
      if (n === null) break;
      var i = n.alternate;
      if (i === null) {
        if (a = n.return, a !== null) {
          l = a;
          continue;
        }
        break;
      }
      if (n.child === i.child) {
        for (i = n.child; i; ) {
          if (i === l) return E(n), e;
          if (i === a) return E(n), t;
          i = i.sibling;
        }
        throw Error(c(188));
      }
      if (l.return !== a.return) l = n, a = i;
      else {
        for (var o = !1, s = n.child; s; ) {
          if (s === l) {
            o = !0, l = n, a = i;
            break;
          }
          if (s === a) {
            o = !0, a = n, l = i;
            break;
          }
          s = s.sibling;
        }
        if (!o) {
          for (s = i.child; s; ) {
            if (s === l) {
              o = !0, l = i, a = n;
              break;
            }
            if (s === a) {
              o = !0, a = i, l = n;
              break;
            }
            s = s.sibling;
          }
          if (!o) throw Error(c(189));
        }
      }
      if (l.alternate !== a) throw Error(c(190));
    }
    if (l.tag !== 3) throw Error(c(188));
    return l.stateNode.current === l ? e : t;
  }
  function A(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = A(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function h(e, t, l, a, n, i) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && l(e, a, n, i) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && h(
        e.child,
        t,
        l,
        a,
        n,
        i
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function D(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function H(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function K(e) {
    var t = [null, null], l = D(e);
    return l === null || le(
      t,
      e,
      l.child,
      { foundSelf: !1 }
    ), t;
  }
  function le(e, t, l, a) {
    for (; l !== null; ) {
      if (l === t) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return e[1] = l, !0;
        e[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && le(
        e,
        t,
        l.child,
        a
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function $(e) {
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
  var ge = null, oe = null;
  function Ve(e, t, l) {
    return e === l ? !0 : e === t ? (ge = e, !0) : !1;
  }
  function _e(e, t, l) {
    return e === l ? (oe = e, !1) : e === t ? (oe !== null && (ge = e), !0) : !1;
  }
  function we(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function Ce(e, t, l) {
    for (var a = 0, n = e; n; n = l(n)) a++;
    n = 0;
    for (var i = t; i; i = l(i)) n++;
    for (; 0 < a - n; ) e = l(e), a--;
    for (; 0 < n - a; ) t = l(t), n--;
    for (; a--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = l(e), t = l(t);
    }
    return null;
  }
  var F = Object.assign, U = Symbol.for("react.element"), fe = Symbol.for("react.transitional.element"), q = Symbol.for("react.portal"), de = Symbol.for("react.fragment"), ne = Symbol.for("react.strict_mode"), He = Symbol.for("react.profiler"), ie = Symbol.for("react.consumer"), re = Symbol.for("react.context"), M = Symbol.for("react.forward_ref"), X = Symbol.for("react.suspense"), P = Symbol.for("react.suspense_list"), ze = Symbol.for("react.memo"), k = Symbol.for("react.lazy"), ft = Symbol.for("react.activity"), kt = Symbol.for("react.legacy_hidden"), Pt = Symbol.for("react.memo_cache_sentinel"), b = Symbol.for("react.view_transition"), R = Symbol.for("react.recoverable"), V = Symbol.iterator;
  function J(e) {
    return e === null || typeof e != "object" ? null : (e = V && e[V] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var pe = Symbol.for("react.client.reference");
  function ee(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === pe ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case de:
        return "Fragment";
      case He:
        return "Profiler";
      case ne:
        return "StrictMode";
      case X:
        return "Suspense";
      case P:
        return "SuspenseList";
      case ft:
        return "Activity";
      case b:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case q:
          return "Portal";
        case re:
          return e.displayName || "Context";
        case ie:
          return (e._context.displayName || "Context") + ".Consumer";
        case M:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case ze:
          return t = e.displayName || null, t !== null ? t : ee(e.type) || "Memo";
        case k:
          t = e._payload, e = e._init;
          try {
            return ee(e(t));
          } catch {
          }
      }
    return null;
  }
  var Se = Array.isArray, Q = d.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, te = f.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, zt = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Ol = [], Da = -1;
  function el(e) {
    return { current: e };
  }
  function at(e) {
    0 > Da || (e.current = Ol[Da], Ol[Da] = null, Da--);
  }
  function ke(e, t) {
    Da++, Ol[Da] = e.current, e.current = t;
  }
  var tl = el(null), Cn = el(null), Ml = el(null), zi = el(null);
  function Ti(e, t) {
    switch (ke(Ml, t), ke(Cn, e), ke(tl, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Jm(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Jm(t), e = $m(t, e);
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
    at(tl), ke(tl, e);
  }
  function Ua() {
    at(tl), at(Cn), at(Ml);
  }
  function hr(e) {
    var t = e.memoizedState;
    t !== null && (Nn._currentValue = t.memoizedState, ke(zi, e)), t = tl.current;
    var l = $m(t, e.type);
    t !== l && (ke(Cn, e), ke(tl, l));
  }
  function Ci(e) {
    Cn.current === e && (at(tl), at(Cn)), zi.current === e && (at(zi), Nn._currentValue = zt);
  }
  var gr, hc;
  function Rl(e) {
    if (gr === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        gr = t && t[1] || "", hc = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + gr + e + hc;
  }
  var br = !1;
  function vr(e, t) {
    if (!e || br) return "";
    br = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var O = function() {
                throw Error();
              };
              if (Object.defineProperty(O.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(O, []);
                } catch (B) {
                  var v = B;
                }
                Reflect.construct(e, [], O);
              } else {
                try {
                  O.call();
                } catch (B) {
                  v = B;
                }
                O = !1;
                try {
                  var z = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), O = !0, new e();
                } finally {
                  O && (z !== void 0 ? Object.defineProperty(e.prototype, "props", z) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (B) {
                v = B;
              }
              (O = e()) && typeof O.catch == "function" && O.catch(function() {
              });
            }
          } catch (B) {
            if (B && v && typeof B.stack == "string")
              return [B.stack, v.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      n && n.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var i = a.DetermineComponentFrameRoot(), o = i[0], s = i[1];
      if (o && s) {
        var m = o.split(`
`), w = s.split(`
`);
        for (n = a = 0; a < m.length && !m[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < w.length && !w[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === m.length || n === w.length)
          for (a = m.length - 1, n = w.length - 1; 1 <= a && 0 <= n && m[a] !== w[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (m[a] !== w[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || m[a] !== w[n]) {
                  var T = `
` + m[a].replace(" at new ", " at ");
                  return e.displayName && T.includes("<anonymous>") && (T = T.replace("<anonymous>", e.displayName)), T;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      br = !1, Error.prepareStackTrace = l;
    }
    return (l = e ? e.displayName || e.name : "") ? Rl(l) : "";
  }
  function Zh(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Rl(e.type);
      case 16:
        return Rl("Lazy");
      case 13:
        return e.child !== t && t !== null ? Rl("Suspense Fallback") : Rl("Suspense");
      case 19:
        return Rl("SuspenseList");
      case 0:
      case 15:
        return vr(e.type, !1);
      case 11:
        return vr(e.type.render, !1);
      case 1:
        return vr(e.type, !0);
      case 31:
        return Rl("Activity");
      case 30:
        return Rl("ViewTransition");
      default:
        return "";
    }
  }
  function gc(e) {
    try {
      var t = "", l = null;
      do
        t += Zh(e, l), l = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var pr = Object.prototype.hasOwnProperty, yr = r.unstable_scheduleCallback, xr = r.unstable_cancelCallback, Kh = r.unstable_shouldYield, Jh = r.unstable_requestPaint, Tt = r.unstable_now, $h = r.unstable_getCurrentPriorityLevel, bc = r.unstable_ImmediatePriority, vc = r.unstable_UserBlockingPriority, Ei = r.unstable_NormalPriority, Fh = r.unstable_LowPriority, pc = r.unstable_IdlePriority, Wh = r.log, Ih = r.unstable_setDisableYieldValue, En = null, Ct = null;
  function Dl(e) {
    if (typeof Wh == "function" && Ih(e), Ct && typeof Ct.setStrictMode == "function")
      try {
        Ct.setStrictMode(En, e);
      } catch {
      }
  }
  var Et = Math.clz32 ? Math.clz32 : tg, Ph = Math.log, eg = Math.LN2;
  function tg(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Ph(e) / eg | 0) | 0;
  }
  var ji = 256, Ai = 262144, Oi = 4194304;
  function sa(e) {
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
  function Mi(e, t, l) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var n = 0, i = e.suspendedLanes, o = e.pingedLanes;
    e = e.warmLanes;
    var s = a & 134217727;
    return s !== 0 ? (a = s & ~i, a !== 0 ? n = sa(a) : (o &= s, o !== 0 ? n = sa(o) : l || (l = s & ~e, l !== 0 && (n = sa(l))))) : (s = a & ~i, s !== 0 ? n = sa(s) : o !== 0 ? n = sa(o) : l || (l = a & ~e, l !== 0 && (n = sa(l)))), n === 0 ? 0 : t !== 0 && t !== n && (t & i) === 0 && (i = n & -n, l = t & -t, i >= l || i === 32 && (l & 4194048) !== 0) ? t : n;
  }
  function jn(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function yc(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var a = 31 - Et(l), n = 1 << a;
        t |= e[a], l &= ~n;
      }
    return t;
  }
  function lg(e, t) {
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
  function xc() {
    var e = Oi;
    return Oi <<= 1, (Oi & 62914560) === 0 && (Oi = 4194304), e;
  }
  function wr(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function An(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function ag(e, t, l, a, n, i) {
    var o = e.pendingLanes;
    e.pendingLanes = l, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= l, e.entangledLanes &= l, e.errorRecoveryDisabledLanes &= l, e.shellSuspendCounter = 0;
    var s = e.entanglements, m = e.expirationTimes, w = e.hiddenUpdates;
    for (l = o & ~l; 0 < l; ) {
      var T = 31 - Et(l), O = 1 << T;
      s[T] = 0, m[T] = -1;
      var v = w[T];
      if (v !== null)
        for (w[T] = null, T = 0; T < v.length; T++) {
          var z = v[T];
          z !== null && (z.lane &= -536870913);
        }
      l &= ~O;
    }
    a !== 0 && wc(e, a, 0), i !== 0 && n === 0 && e.tag !== 0 && (e.suspendedLanes |= i & ~(o & ~t));
  }
  function wc(e, t, l) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - Et(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | l & 261930;
  }
  function Sc(e, t) {
    var l = e.entangledLanes |= t;
    for (e = e.entanglements; l; ) {
      var a = 31 - Et(l), n = 1 << a;
      n & t | e[a] & t && (e[a] |= t), l &= ~n;
    }
  }
  function Nc(e, t) {
    var l = t & -t;
    return l = (l & 42) !== 0 ? 1 : Sr(l), (l & (e.suspendedLanes | t)) !== 0 ? 0 : l;
  }
  function Sr(e) {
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
  function Nr(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function _c() {
    var e = te.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : M0(e.type));
  }
  function zc(e, t) {
    var l = te.p;
    try {
      return te.p = e, t();
    } finally {
      te.p = l;
    }
  }
  var gl = Math.random().toString(36).slice(2), nt = "__reactFiber$" + gl, yt = "__reactProps$" + gl, Ha = "__reactContainer$" + gl, Tc = "__reactEvents$" + gl, ng = "__reactListeners$" + gl, ig = "__reactHandles$" + gl, Cc = "__reactResources$" + gl, On = "__reactMarker$" + gl, Ri = "__reactLoad$" + gl;
  function Di(e) {
    delete e[nt], delete e[yt], delete e[ng], delete e[ig];
  }
  function ca(e) {
    var t;
    if (t = e[nt]) return t;
    for (var l = e.parentNode; l; ) {
      if (t = l[Ha] || l[nt]) {
        if (l = t.alternate, t.child !== null || l !== null && l.child !== null)
          for (e = d0(e); e !== null; ) {
            if (l = e[nt]) return l;
            e = d0(e);
          }
        return t;
      }
      e = l, l = e.parentNode;
    }
    return null;
  }
  function ka(e) {
    if (e = e[nt] || e[Ha]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Mn(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(c(33));
  }
  function Ba(e) {
    var t = e[Cc];
    return t || (t = e[Cc] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Ie(e) {
    e[On] = !0;
  }
  function Ec(e) {
    e[Ri] = void 0;
  }
  var jc = /* @__PURE__ */ new Set(), Ac = {};
  function fa(e, t) {
    qa(e, t), qa(e + "Capture", t);
  }
  function qa(e, t) {
    for (Ac[e] = t, e = 0; e < t.length; e++)
      jc.add(t[e]);
  }
  var og = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Oc = {}, Mc = {};
  function rg(e) {
    return pr.call(Mc, e) ? !0 : pr.call(Oc, e) ? !1 : og.test(e) ? Mc[e] = !0 : (Oc[e] = !0, !1);
  }
  var Ee = !1;
  function Rc() {
    var e = Ee;
    return Ee = !1, e;
  }
  function Ui(e, t, l) {
    if (rg(t))
      if (l === null) e.removeAttribute(t);
      else {
        switch (typeof l) {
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
        e.setAttribute(t, l);
      }
  }
  function Hi(e, t, l) {
    if (l === null) e.removeAttribute(t);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, l);
    }
  }
  function bl(e, t, l, a) {
    if (a === null) e.removeAttribute(l);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(l);
          return;
      }
      e.setAttributeNS(t, l, a);
    }
  }
  function jt(e) {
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
  function Dc(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function ug(e, t, l) {
    var a = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var n = a.get, i = a.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(o) {
          l = "" + o, i.call(this, o);
        }
      }), Object.defineProperty(e, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(o) {
          l = "" + o;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function _r(e) {
    if (!e._valueTracker) {
      var t = Dc(e) ? "checked" : "value";
      e._valueTracker = ug(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Uc(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var l = t.getValue(), a = "";
    return e && (a = Dc(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== l ? (t.setValue(e), !0) : !1;
  }
  var sg = /[\n"\\]/g;
  function Bt(e) {
    return e.replace(
      sg,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function zr(e, t, l, a, n, i, o, s) {
    e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t != null ? o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + jt(t)) : e.value !== "" + jt(t) && (e.value = "" + jt(t)) : o !== "submit" && o !== "reset" || e.removeAttribute("value"), t != null ? o === "number" && e.value == t ? Tr(e, jt(e.value)) : Tr(e, jt(t)) : l != null ? Tr(e, jt(l)) : a != null && e.removeAttribute("value"), n == null && i != null && (e.defaultChecked = !!i), n != null && (e.checked = n && typeof n != "function" && typeof n != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + jt(s) : e.removeAttribute("name");
  }
  function Hc(e, t, l, a, n, i, o, s) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (e.type = i), t != null || l != null) {
      if (!(i !== "submit" && i !== "reset" || t != null)) {
        _r(e);
        return;
      }
      l = l != null ? "" + jt(l) : "", t = t != null ? "" + jt(t) : l, s || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = s ? e.checked : !!a, e.defaultChecked = !!a, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), _r(e);
  }
  function Tr(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function Va(e, t, l, a) {
    if (e = e.options, t) {
      t = {};
      for (var n = 0; n < l.length; n++)
        t["$" + l[n]] = !0;
      for (l = 0; l < e.length; l++)
        n = t.hasOwnProperty("$" + e[l].value), e[l].selected !== n && (e[l].selected = n), n && a && (e[l].defaultSelected = !0);
    } else {
      for (l = "" + jt(l), t = null, n = 0; n < e.length; n++) {
        if (e[n].value === l) {
          e[n].selected = !0, a && (e[n].defaultSelected = !0);
          return;
        }
        t !== null || e[n].disabled || (t = e[n]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function kc(e, t, l) {
    if (t != null && (t = "" + jt(t), t !== e.value && (e.value = t), l == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = l != null ? "" + jt(l) : "";
  }
  function Bc(e, t, l, a) {
    if (t == null) {
      if (a != null) {
        if (l != null) throw Error(c(92));
        if (Se(a)) {
          if (1 < a.length) throw Error(c(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), t = l;
    }
    l = jt(t), e.defaultValue = l, a = e.textContent, a === l && a !== "" && a !== null && (e.value = a), _r(e);
  }
  function La(e, t) {
    if (t) {
      var l = e.firstChild;
      if (l && l === e.lastChild && l.nodeType === 3) {
        l.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var cg = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function qc(e, t, l) {
    var a = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, l) : typeof l != "number" || l === 0 || cg.has(t) ? t === "float" ? e.cssFloat = l : e[t] = ("" + l).trim() : e[t] = l + "px";
  }
  function Vc(e, t, l) {
    if (t != null && typeof t != "object")
      throw Error(c(62));
    if (e = e.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", Ee = !0);
      for (var n in t)
        a = t[n], t.hasOwnProperty(n) && l[n] !== a && (qc(e, n, a), Ee = !0);
    } else
      for (var i in t)
        t.hasOwnProperty(i) && qc(e, i, t[i]);
  }
  function Cr(e) {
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
  var fg = /* @__PURE__ */ new Map([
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
  ]), dg = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function ki(e) {
    return dg.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function ll() {
  }
  var Er = null;
  function jr(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Ya = null, Ga = null;
  function Lc(e) {
    var t = ka(e);
    if (t && (e = t.stateNode)) {
      var l = e[yt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (zr(
            e,
            l.value,
            l.defaultValue,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name
          ), t = l.name, l.type === "radio" && t != null) {
            for (l = e; l.parentNode; ) l = l.parentNode;
            for (l = l.querySelectorAll(
              'input[name="' + Bt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < l.length; t++) {
              var a = l[t];
              if (a !== e && a.form === e.form) {
                var n = a[yt] || null;
                if (!n) throw Error(c(90));
                zr(
                  a,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name
                );
              }
            }
            for (t = 0; t < l.length; t++)
              a = l[t], a.form === e.form && Uc(a);
          }
          break e;
        case "textarea":
          kc(e, l.value, l.defaultValue);
          break e;
        case "select":
          t = l.value, t != null && Va(e, !!l.multiple, t, !1);
      }
    }
  }
  var Ar = !1;
  function Yc(e, t, l) {
    if (Ar) return e(t, l);
    Ar = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (Ar = !1, (Ya !== null || Ga !== null) && (Bo(), Ya && (t = Ya, e = Ga, Ga = Ya = null, Lc(t), e)))
        for (t = 0; t < e.length; t++) Lc(e[t]);
    }
  }
  function Rn(e, t) {
    var l = e.stateNode;
    if (l === null) return null;
    var a = l[yt] || null;
    if (a === null) return null;
    l = a[t];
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
    if (l && typeof l != "function")
      throw Error(
        c(231, t, typeof l)
      );
    return l;
  }
  var vl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Or = !1;
  if (vl)
    try {
      var Dn = {};
      Object.defineProperty(Dn, "passive", {
        get: function() {
          Or = !0;
        }
      }), window.addEventListener("test", Dn, Dn), window.removeEventListener("test", Dn, Dn);
    } catch {
      Or = !1;
    }
  var Ul = null, Mr = null, Bi = null;
  function Gc() {
    if (Bi) return Bi;
    var e, t = Mr, l = t.length, a, n = "value" in Ul ? Ul.value : Ul.textContent, i = n.length;
    for (e = 0; e < l && t[e] === n[e]; e++) ;
    var o = l - e;
    for (a = 1; a <= o && t[l - a] === n[i - a]; a++) ;
    return Bi = n.slice(e, 1 < a ? 1 - a : void 0);
  }
  function qi(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Vi() {
    return !0;
  }
  function Xc() {
    return !1;
  }
  function ht(e) {
    function t(l, a, n, i, o) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = i, this.target = o, this.currentTarget = null;
      for (var s in e)
        e.hasOwnProperty(s) && (l = e[s], this[s] = l ? l(i) : i[s]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? Vi : Xc, this.isPropagationStopped = Xc, this;
    }
    return F(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = Vi);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = Vi);
      },
      persist: function() {
      },
      isPersistent: Vi
    }), t;
  }
  var Hl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Li = ht(Hl), Un = F({}, Hl, { view: 0, detail: 0 }), mg = ht(Un), Rr, Dr, Hn, Yi = F({}, Un, {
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
    getModifierState: Hr,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Hn && (Hn && e.type === "mousemove" ? (Rr = e.screenX - Hn.screenX, Dr = e.screenY - Hn.screenY) : Dr = Rr = 0, Hn = e), Rr);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Dr;
    }
  }), Qc = ht(Yi), hg = F({}, Yi, { dataTransfer: 0 }), gg = ht(hg), bg = F({}, Un, { relatedTarget: 0 }), Ur = ht(bg), vg = F({}, Hl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), pg = ht(vg), yg = F({}, Hl, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), xg = ht(yg), wg = F({}, Hl, { data: 0 }), Zc = ht(wg), Sg = {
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
  }, Ng = {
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
  }, _g = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function zg(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = _g[e]) ? !!t[e] : !1;
  }
  function Hr() {
    return zg;
  }
  var Tg = F({}, Un, {
    key: function(e) {
      if (e.key) {
        var t = Sg[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = qi(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Ng[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Hr,
    charCode: function(e) {
      return e.type === "keypress" ? qi(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? qi(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), Cg = ht(Tg), Eg = F({}, Yi, {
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
  }), Kc = ht(Eg), jg = F({}, Hl, { submitter: 0 }), Ag = ht(jg), Og = F({}, Un, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Hr
  }), Mg = ht(Og), Rg = F({}, Hl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Dg = ht(Rg), Ug = F({}, Yi, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Hg = ht(Ug), kg = F({}, Hl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Bg = ht(kg), qg = [9, 13, 27, 32], kr = vl && "CompositionEvent" in window, kn = null;
  vl && "documentMode" in document && (kn = document.documentMode);
  var Vg = vl && "TextEvent" in window && !kn, Jc = vl && (!kr || kn && 8 < kn && 11 >= kn), $c = " ", Fc = !1;
  function Wc(e, t) {
    switch (e) {
      case "keyup":
        return qg.indexOf(t.keyCode) !== -1;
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
  function Ic(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Xa = !1;
  function Lg(e, t) {
    switch (e) {
      case "compositionend":
        return Ic(t);
      case "keypress":
        return t.which !== 32 ? null : (Fc = !0, $c);
      case "textInput":
        return e = t.data, e === $c && Fc ? null : e;
      default:
        return null;
    }
  }
  function Yg(e, t) {
    if (Xa)
      return e === "compositionend" || !kr && Wc(e, t) ? (e = Gc(), Bi = Mr = Ul = null, Xa = !1, e) : null;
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
        return Jc && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Gg = {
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
  function Pc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Gg[e.type] : t === "textarea";
  }
  function ef(e, t, l, a) {
    Ya ? Ga ? Ga.push(a) : Ga = [a] : Ya = a, t = Xo(t, "onChange"), 0 < t.length && (l = new Li(
      "onChange",
      "change",
      null,
      l,
      a
    ), e.push({ event: l, listeners: t }));
  }
  var Bn = null, qn = null;
  function Xg(e) {
    Ym(e, 0);
  }
  function Gi(e) {
    var t = Mn(e);
    if (Uc(t)) return e;
  }
  function tf(e, t) {
    if (e === "change") return t;
  }
  var lf = !1;
  if (vl) {
    var Br;
    if (vl) {
      var qr = "oninput" in document;
      if (!qr) {
        var af = document.createElement("div");
        af.setAttribute("oninput", "return;"), qr = typeof af.oninput == "function";
      }
      Br = qr;
    } else Br = !1;
    lf = Br && (!document.documentMode || 9 < document.documentMode);
  }
  function nf() {
    Bn && (Bn.detachEvent("onpropertychange", of), qn = Bn = null);
  }
  function of(e) {
    if (e.propertyName === "value" && Gi(qn)) {
      var t = [];
      ef(
        t,
        qn,
        e,
        jr(e)
      ), Yc(Xg, t);
    }
  }
  function Qg(e, t, l) {
    e === "focusin" ? (nf(), Bn = t, qn = l, Bn.attachEvent("onpropertychange", of)) : e === "focusout" && nf();
  }
  function Zg(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Gi(qn);
  }
  function Kg(e, t) {
    if (e === "click") return Gi(t);
  }
  function Jg(e, t) {
    if (e === "input" || e === "change")
      return Gi(t);
  }
  function $g(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var At = typeof Object.is == "function" ? Object.is : $g;
  function Vn(e, t) {
    if (At(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var l = Object.keys(e), a = Object.keys(t);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!pr.call(t, n) || !At(e[n], t[n]))
        return !1;
    }
    return !0;
  }
  function Vr(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function rf(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function uf(e, t) {
    var l = rf(e);
    e = 0;
    for (var a; l; ) {
      if (l.nodeType === 3) {
        if (a = e + l.textContent.length, e <= t && a >= t)
          return { node: l, offset: t - e };
        e = a;
      }
      e: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break e;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = rf(l);
    }
  }
  function sf(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? sf(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function cf(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Vr(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var l = typeof t.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) e = t.contentWindow;
      else break;
      t = Vr(e.document);
    }
    return t;
  }
  function Lr(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var Fg = vl && "documentMode" in document && 11 >= document.documentMode, Qa = null, Yr = null, Ln = null, Gr = !1;
  function ff(e, t, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Gr || Qa == null || Qa !== Vr(a) || (a = Qa, "selectionStart" in a && Lr(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Ln && Vn(Ln, a) || (Ln = a, a = Xo(Yr, "onSelect"), 0 < a.length && (t = new Li(
      "onSelect",
      "select",
      null,
      t,
      l
    ), e.push({ event: t, listeners: a }), t.target = Qa)));
  }
  function da(e, t) {
    var l = {};
    return l[e.toLowerCase()] = t.toLowerCase(), l["Webkit" + e] = "webkit" + t, l["Moz" + e] = "moz" + t, l;
  }
  var Za = {
    animationend: da("Animation", "AnimationEnd"),
    animationiteration: da("Animation", "AnimationIteration"),
    animationstart: da("Animation", "AnimationStart"),
    transitionrun: da("Transition", "TransitionRun"),
    transitionstart: da("Transition", "TransitionStart"),
    transitioncancel: da("Transition", "TransitionCancel"),
    transitionend: da("Transition", "TransitionEnd")
  }, Xr = {}, df = {};
  vl && (df = document.createElement("div").style, "AnimationEvent" in window || (delete Za.animationend.animation, delete Za.animationiteration.animation, delete Za.animationstart.animation), "TransitionEvent" in window || delete Za.transitionend.transition);
  function ma(e) {
    if (Xr[e]) return Xr[e];
    if (!Za[e]) return e;
    var t = Za[e], l;
    for (l in t)
      if (t.hasOwnProperty(l) && l in df)
        return Xr[e] = t[l];
    return e;
  }
  var mf = ma("animationend"), hf = ma("animationiteration"), gf = ma("animationstart"), Wg = ma("transitionrun"), Ig = ma("transitionstart"), Pg = ma("transitioncancel"), bf = ma("transitionend"), vf = /* @__PURE__ */ new Map(), Qr = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Qr.push("scrollEnd");
  function Kt(e, t) {
    vf.set(e, t), fa(t, [e]);
  }
  var eb = 0;
  function pl(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = Wt.identifierPrefix;
    var l = eb++;
    return e = "_" + e + "t_" + l.toString(32) + "_", t.autoName = e;
  }
  function pf(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, l = mn;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = e[l[a]];
        if (n != null) {
          if (n === "none") return "none";
          t = t == null ? n : t + (" " + n);
        }
      }
    return t ?? e.default;
  }
  function yl(e, t) {
    return e = pf(e), t = pf(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var Xi = typeof reportError == "function" ? reportError : function(e) {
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
  }, qt = [], Ka = 0, Zr = 0;
  function Qi() {
    for (var e = Ka, t = Zr = Ka = 0; t < e; ) {
      var l = qt[t];
      qt[t++] = null;
      var a = qt[t];
      qt[t++] = null;
      var n = qt[t];
      qt[t++] = null;
      var i = qt[t];
      if (qt[t++] = null, a !== null && n !== null) {
        var o = a.pending;
        o === null ? n.next = n : (n.next = o.next, o.next = n), a.pending = n;
      }
      i !== 0 && yf(l, n, i);
    }
  }
  function Zi(e, t, l, a) {
    qt[Ka++] = e, qt[Ka++] = t, qt[Ka++] = l, qt[Ka++] = a, Zr |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function Kr(e, t, l, a) {
    return Zi(e, t, l, a), Ki(e);
  }
  function ha(e, t) {
    return Zi(e, null, null, t), Ki(e);
  }
  function yf(e, t, l) {
    e.lanes |= l;
    var a = e.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, i = e.return; i !== null; )
      i.childLanes |= l, a = i.alternate, a !== null && (a.childLanes |= l), i.tag === 22 && (e = i.stateNode, e === null || e._visibility & 1 || (n = !0)), e = i, i = i.return;
    return e.tag === 3 ? (i = e.stateNode, n && t !== null && (n = 31 - Et(l), e = i.hiddenUpdates, a = e[n], a === null ? e[n] = [t] : a.push(t), t.lane = l | 536870912), i) : null;
  }
  function Ki(e) {
    if (50 < si)
      throw si = 0, ko = null, Error(c(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Ja = {};
  function tb(e, t, l, a) {
    this.tag = e, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function xt(e, t, l, a) {
    return new tb(e, t, l, a);
  }
  function Jr(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function xl(e, t) {
    var l = e.alternate;
    return l === null ? (l = xt(
      e.tag,
      t,
      e.key,
      e.mode
    ), l.elementType = e.elementType, l.type = e.type, l.stateNode = e.stateNode, l.alternate = e, e.alternate = l) : (l.pendingProps = t, l.type = e.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = e.flags & 1206910976, l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, t = e.dependencies, l.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, l.sibling = e.sibling, l.index = e.index, l.ref = e.ref, l.refCleanup = e.refCleanup, l;
  }
  function xf(e, t) {
    e.flags &= 1206910978;
    var l = e.alternate;
    return l === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, e.type = l.type, t = l.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Ji(e, t, l, a, n, i) {
    var o = 0;
    if (a = e, typeof a == "function") Jr(a) && (o = 1);
    else if (typeof a == "string")
      o = jv(
        e,
        l,
        tl.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case ft:
          return e = xt(31, l, t, n), e.elementType = ft, e.lanes = i, e;
        case de:
          return ga(l.children, n, i, t);
        case ne:
          o = 8, n |= 24;
          break;
        case He:
          return e = xt(12, l, t, n | 2), e.elementType = He, e.lanes = i, e;
        case X:
          return e = xt(13, l, t, n), e.elementType = X, e.lanes = i, e;
        case P:
          return e = xt(19, l, t, n), e.elementType = P, e.lanes = i, e;
        case kt:
        case b:
          return e = n | 32, e = xt(30, l, t, e), e.elementType = b, e.lanes = i, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case re:
                o = 10;
                break e;
              case ie:
                o = 9;
                break e;
              case M:
                o = 11;
                break e;
              case ze:
                o = 14;
                break e;
              case k:
                o = 16, a = null;
                break e;
            }
          o = 29, l = Error(
            c(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = xt(o, l, t, n), t.elementType = e, t.type = a, t.lanes = i, t;
  }
  function ga(e, t, l, a) {
    return e = xt(7, e, a, t), e.lanes = l, e;
  }
  function $r(e, t, l) {
    return e = xt(6, e, null, t), e.lanes = l, e;
  }
  function wf(e) {
    var t = xt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Fr(e, t, l) {
    return t = xt(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = l, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var Sf = /* @__PURE__ */ new WeakMap();
  function Vt(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = Sf.get(e);
      return l !== void 0 ? l : (t = {
        value: e,
        source: t,
        stack: gc(t)
      }, Sf.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: gc(t)
    };
  }
  var $a = [], Fa = 0, $i = null, Yn = 0, Lt = [], Yt = 0, kl = null, al = 1, nl = "";
  function wl(e, t) {
    $a[Fa++] = Yn, $a[Fa++] = $i, $i = e, Yn = t;
  }
  function Nf(e, t, l) {
    Lt[Yt++] = al, Lt[Yt++] = nl, Lt[Yt++] = kl, kl = e;
    var a = al;
    e = nl;
    var n = 32 - Et(a) - 1;
    a &= ~(1 << n), l += 1;
    var i = 32 - Et(t) + n;
    if (30 < i) {
      var o = n - n % 5;
      i = (a & (1 << o) - 1).toString(32), a >>= o, n -= o, al = 1 << 32 - Et(t) + n | l << n | a, nl = i + e;
    } else
      al = 1 << i | l << n | a, nl = e;
  }
  function Fi(e) {
    e.return !== null && (wl(e, 1), Nf(e, 1, 0));
  }
  function Wr(e) {
    for (; e === $i; )
      $i = $a[--Fa], $a[Fa] = null, Yn = $a[--Fa], $a[Fa] = null;
    for (; e === kl; )
      kl = Lt[--Yt], Lt[Yt] = null, nl = Lt[--Yt], Lt[Yt] = null, al = Lt[--Yt], Lt[Yt] = null;
  }
  function _f(e, t) {
    Lt[Yt++] = al, Lt[Yt++] = nl, Lt[Yt++] = kl, al = t.id, nl = t.overflow, kl = e;
  }
  var Pe = null, Be = null, me = !1, Bl = null, Gt = !1, Ir = Error(c(519));
  function ql(e) {
    var t = Error(
      c(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Gn(Vt(t, e)), Ir;
  }
  function zf(e) {
    var t = e.stateNode, l = e.type, a = e.memoizedProps;
    switch (t[nt] = e, t[yt] = a, l) {
      case "dialog":
        ve("cancel", t), ve("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        ve("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < fi.length; l++)
          ve(fi[l], t);
        break;
      case "source":
        ve("error", t);
        break;
      case "img":
      case "image":
      case "link":
        ve("error", t), ve("load", t);
        break;
      case "details":
        ve("toggle", t);
        break;
      case "input":
        ve("invalid", t), Hc(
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
        ve("invalid", t);
        break;
      case "textarea":
        ve("invalid", t), Bc(t, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || t.textContent === "" + l || a.suppressHydrationWarning === !0 || Zm(t.textContent, l) ? (a.popover != null && (ve("beforetoggle", t), ve("toggle", t)), a.onScroll != null && ve("scroll", t), a.onScrollEnd != null && ve("scrollend", t), a.onClick != null && (t.onclick = ll), t = !0) : t = !1, t || ql(e, !0);
  }
  function Wi(e) {
    for (Pe = e.return; Pe; )
      switch (Pe.tag) {
        case 5:
        case 31:
        case 13:
          Gt = !1;
          return;
        case 27:
        case 3:
          Gt = !0;
          return;
        default:
          Pe = Pe.return;
      }
  }
  function Wa(e) {
    if (e !== Pe) return !1;
    if (!me) return Wi(e), me = !0, !1;
    var t = e.tag, l;
    if ((l = t !== 3 && t !== 27) && ((l = t === 5) && (l = e.type, l = !(l !== "form" && l !== "button") || Es(e.type, e.memoizedProps)), l = !l), l && Be && ql(e), Wi(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(c(317));
      Be = f0(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(c(317));
      Be = f0(e);
    } else
      t === 27 ? (t = Be, ta(e.type) ? (e = ks, ks = null, Be = e) : Be = t) : Be = Pe ? Qt(e.stateNode.nextSibling) : null;
    return !0;
  }
  function ba() {
    Be = Pe = null, me = !1;
  }
  function Pr() {
    var e = Bl;
    return e !== null && (Nt === null ? Nt = e : Nt.push.apply(
      Nt,
      e
    ), Bl = null), e;
  }
  function Gn(e) {
    Bl === null ? Bl = [e] : Bl.push(e);
  }
  var eu = el(null), va = null, Sl = null;
  function Vl(e, t, l) {
    ke(eu, t._currentValue), t._currentValue = l;
  }
  function Nl(e) {
    e._currentValue = eu.current, at(eu);
  }
  function Ii(e, t, l) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === l) break;
      e = e.return;
    }
  }
  function tu(e, t, l, a) {
    var n = e.child;
    for (n !== null && (n.return = e); n !== null; ) {
      var i = n.dependencies;
      if (i !== null) {
        var o = n.child;
        i = i.firstContext;
        e: for (; i !== null; ) {
          var s = i;
          i = n;
          for (var m = 0; m < t.length; m++)
            if (s.context === t[m]) {
              i.lanes |= l, s = i.alternate, s !== null && (s.lanes |= l), Ii(
                i.return,
                l,
                e
              ), a || (o = null);
              break e;
            }
          i = s.next;
        }
      } else if (n.tag === 18) {
        if (o = n.return, o === null) throw Error(c(341));
        o.lanes |= l, i = o.alternate, i !== null && (i.lanes |= l), Ii(o, l, e), o = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= l, o = n.alternate, o !== null && (o.lanes |= l), Ii(
          n.return,
          l,
          e
        ), o = n.child, o = o !== null ? o.sibling : null) : o = n.child;
      if (o !== null) o.return = n;
      else
        for (o = n; o !== null; ) {
          if (o === e) {
            o = null;
            break;
          }
          if (n = o.sibling, n !== null) {
            n.return = o.return, o = n;
            break;
          }
          o = o.return;
        }
      n = o;
    }
  }
  function pa(e, t, l, a) {
    e = null;
    for (var n = t, i = !1; n !== null; ) {
      if (!i) {
        if ((n.flags & 524288) !== 0) i = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var o = n.alternate;
        if (o === null) throw Error(c(387));
        if (o = o.memoizedProps, o !== null) {
          var s = n.type;
          At(n.pendingProps.value, o.value) || (e !== null ? e.push(s) : e = [s]);
        }
      } else if (n === zi.current) {
        if (o = n.alternate, o === null) throw Error(c(387));
        o.memoizedState.memoizedState !== n.memoizedState.memoizedState && (e !== null ? e.push(Nn) : e = [Nn]);
      }
      n = n.return;
    }
    return e !== null && tu(
      t,
      e,
      l,
      a
    ), t.flags |= 262144, e !== null;
  }
  function Pi(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!At(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function ya(e) {
    va = e, Sl = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function it(e) {
    return Tf(va, e);
  }
  function eo(e, t) {
    return va === null && ya(e), Tf(e, t);
  }
  function Tf(e, t) {
    var l = t._currentValue;
    if (t = { context: t, memoizedValue: l, next: null }, Sl === null) {
      if (e === null) throw Error(c(308));
      Sl = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Sl = Sl.next = t;
    return l;
  }
  var lb = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(l, a) {
        e.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(l) {
        return l();
      });
    };
  }, ab = r.unstable_scheduleCallback, nb = r.unstable_NormalPriority, Ze = {
    $$typeof: re,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function lu() {
    return {
      controller: new lb(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Xn(e) {
    e.refCount--, e.refCount === 0 && ab(nb, function() {
      e.controller.abort();
    });
  }
  function Cf(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var l = e.transitionTypes;
      for (l === null && (l = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var a = t[e];
        l.indexOf(a) === -1 && l.push(a);
      }
    }
  }
  var Qn = null;
  function ib(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var Zn = null, au = 0, xa = 0, Ia = null;
  function ob(e, t) {
    if (Zn === null) {
      var l = Zn = [];
      au = 0, xa = ys(), Ia = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return au++, t.then(Ef, Ef), t;
  }
  function Ef() {
    if (--au === 0 && (Qn = null, Zn !== null)) {
      Ia !== null && (Ia.status = "fulfilled");
      var e = Zn;
      Zn = null, xa = 0, Ia = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function rb(e, t) {
    var l = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(n) {
        l.push(n);
      }
    };
    return e.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var n = 0; n < l.length; n++) (0, l[n])(t);
      },
      function(n) {
        for (a.status = "rejected", a.reason = n, n = 0; n < l.length; n++)
          (0, l[n])(void 0);
      }
    ), a;
  }
  var jf = Q.S;
  Q.S = function(e, t) {
    if (wm = Tt(), typeof t == "object" && t !== null && typeof t.then == "function" && ob(e, t), Qn !== null)
      for (var l = vn; l !== null; )
        Cf(l, Qn), l = l.next;
    if (l = e.types, l !== null) {
      for (var a = vn; a !== null; )
        Cf(a, l), a = a.next;
      if (xa !== 0) {
        a = Qn, a === null && (a = Qn = []);
        for (var n = 0; n < l.length; n++) {
          var i = l[n];
          a.indexOf(i) === -1 && a.push(i);
        }
      }
    }
    jf !== null && jf(e, t);
  };
  var wa = el(null);
  function nu() {
    var e = wa.current;
    return e !== null ? e : Ue.pooledCache;
  }
  function to(e, t) {
    t === null ? ke(wa, wa.current) : ke(wa, t.pool);
  }
  function Af() {
    var e = nu();
    return e === null ? null : { parent: Ze._currentValue, pool: e };
  }
  var Pa = Error(c(460)), iu = Error(c(474)), lo = Error(c(542)), ao = { then: function() {
  } };
  function Of(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Mf(e, t, l) {
    switch (l = e[l], l === void 0 ? e.push(t) : l !== t && (t.then(ll, ll), t = l), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Df(e), e === void 0 && !("reason" in t) ? Error(c(600)) : e;
      default:
        if (typeof t.status == "string") t.then(ll, ll);
        else {
          if (e = Ue, e !== null && 100 < e.shellSuspendCounter)
            throw Error(c(482));
          e = t, e.status = "pending", e.then(
            function(a) {
              if (t.status === "pending") {
                var n = t;
                n.status = "fulfilled", n.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var n = t;
                n.status = "rejected", n.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, Df(e), e;
        }
        throw Na = t, Pa;
    }
  }
  function Sa(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (Na = l, Pa) : l;
    }
  }
  var Na = null;
  function Rf() {
    if (Na === null) throw Error(c(459));
    var e = Na;
    return Na = null, e;
  }
  function Df(e) {
    if (e === Pa || e === lo)
      throw Error(c(483));
  }
  var en = null, Kn = 0;
  function no(e) {
    var t = Kn;
    return Kn += 1, en === null && (en = []), Mf(en, e, t);
  }
  function Ll(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function io(e, t) {
    throw t.$$typeof === U ? Error(c(525)) : (e = Object.prototype.toString.call(t), Error(
      c(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Uf(e) {
    function t(x, g) {
      if (e) {
        var N = x.deletions;
        N === null ? (x.deletions = [g], x.flags |= 16) : N.push(g);
      }
    }
    function l(x, g) {
      if (!e) return null;
      for (; g !== null; )
        t(x, g), g = g.sibling;
      return null;
    }
    function a(x) {
      for (var g = /* @__PURE__ */ new Map(); x !== null; )
        x.key === null ? g.set(x.index, x) : g.set(x.key, x), x = x.sibling;
      return g;
    }
    function n(x, g) {
      return x = xl(x, g), x.index = 0, x.sibling = null, x;
    }
    function i(x, g, N) {
      return x.index = N, e ? (N = x.alternate, N !== null ? (N = N.index, N < g ? (x.flags |= 2, g) : N) : (x.flags |= 134217730, g)) : (x.flags |= 1048576, g);
    }
    function o(x) {
      return e && x.alternate === null && (x.flags |= 134217730), x;
    }
    function s(x, g, N, j) {
      return g === null || g.tag !== 6 ? (g = $r(N, x.mode, j), g.return = x, g) : (g = n(g, N), g.return = x, g);
    }
    function m(x, g, N, j) {
      var L = N.type;
      return L === de ? (x = T(
        x,
        g,
        N.props.children,
        j,
        N.key
      ), Ll(x, N), x) : g !== null && (g.elementType === L || typeof L == "object" && L !== null && L.$$typeof === k && Sa(L) === g.type) ? (g = n(g, N.props), Ll(g, N), g.return = x, g) : (g = Ji(
        N.type,
        N.key,
        N.props,
        null,
        x.mode,
        j
      ), Ll(g, N), g.return = x, g);
    }
    function w(x, g, N, j) {
      return g === null || g.tag !== 4 || g.stateNode.containerInfo !== N.containerInfo || g.stateNode.implementation !== N.implementation ? (g = Fr(N, x.mode, j), g.return = x, g) : (g = n(g, N.children || []), g.return = x, g);
    }
    function T(x, g, N, j, L) {
      return g === null || g.tag !== 7 ? (g = ga(
        N,
        x.mode,
        j,
        L
      ), g.return = x, g) : (g = n(g, N), g.return = x, g);
    }
    function O(x, g, N) {
      if (typeof g == "string" && g !== "" || typeof g == "number" || typeof g == "bigint")
        return g = $r(
          "" + g,
          x.mode,
          N
        ), g.return = x, g;
      if (typeof g == "object" && g !== null) {
        switch (g.$$typeof) {
          case fe:
            return N = Ji(
              g.type,
              g.key,
              g.props,
              null,
              x.mode,
              N
            ), Ll(N, g), N.return = x, N;
          case q:
            return g = Fr(
              g,
              x.mode,
              N
            ), g.return = x, g;
          case k:
            return g = Sa(g), O(x, g, N);
        }
        if (Se(g) || J(g))
          return g = ga(
            g,
            x.mode,
            N,
            null
          ), g.return = x, g;
        if (typeof g.then == "function")
          return O(x, no(g), N);
        if (g.$$typeof === re)
          return O(
            x,
            eo(x, g),
            N
          );
        io(x, g);
      }
      return null;
    }
    function v(x, g, N, j) {
      var L = g !== null ? g.key : null;
      if (typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint")
        return L !== null ? null : s(x, g, "" + N, j);
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case fe:
            return N.key === L ? m(x, g, N, j) : null;
          case q:
            return N.key === L ? w(x, g, N, j) : null;
          case k:
            return N = Sa(N), v(x, g, N, j);
        }
        if (Se(N) || J(N))
          return L !== null ? null : T(x, g, N, j, null);
        if (typeof N.then == "function")
          return v(
            x,
            g,
            no(N),
            j
          );
        if (N.$$typeof === re)
          return v(
            x,
            g,
            eo(x, N),
            j
          );
        io(x, N);
      }
      return null;
    }
    function z(x, g, N, j, L) {
      if (typeof j == "string" && j !== "" || typeof j == "number" || typeof j == "bigint")
        return x = x.get(N) || null, s(g, x, "" + j, L);
      if (typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case fe:
            return x = x.get(
              j.key === null ? N : j.key
            ) || null, m(g, x, j, L);
          case q:
            return x = x.get(
              j.key === null ? N : j.key
            ) || null, w(g, x, j, L);
          case k:
            return j = Sa(j), z(
              x,
              g,
              N,
              j,
              L
            );
        }
        if (Se(j) || J(j))
          return x = x.get(N) || null, T(g, x, j, L, null);
        if (typeof j.then == "function")
          return z(
            x,
            g,
            N,
            no(j),
            L
          );
        if (j.$$typeof === re)
          return z(
            x,
            g,
            N,
            eo(g, j),
            L
          );
        io(g, j);
      }
      return null;
    }
    function B(x, g, N, j) {
      for (var L = null, xe = null, W = g, ae = g = 0, $e = null; W !== null && ae < N.length; ae++) {
        W.index > ae ? ($e = W, W = null) : $e = W.sibling;
        var Ne = v(
          x,
          W,
          N[ae],
          j
        );
        if (Ne === null) {
          W === null && (W = $e);
          break;
        }
        e && W && Ne.alternate === null && t(x, W), g = i(Ne, g, ae), xe === null ? L = Ne : xe.sibling = Ne, xe = Ne, W = $e;
      }
      if (ae === N.length)
        return l(x, W), me && wl(x, ae), L;
      if (W === null) {
        for (; ae < N.length; ae++)
          W = O(x, N[ae], j), W !== null && (g = i(
            W,
            g,
            ae
          ), xe === null ? L = W : xe.sibling = W, xe = W);
        return me && wl(x, ae), L;
      }
      for (W = a(W); ae < N.length; ae++)
        $e = z(
          W,
          x,
          ae,
          N[ae],
          j
        ), $e !== null && (e && (Ne = $e.alternate, Ne !== null && W.delete(Ne.key === null ? ae : Ne.key)), g = i(
          $e,
          g,
          ae
        ), xe === null ? L = $e : xe.sibling = $e, xe = $e);
      return e && W.forEach(function(oa) {
        return t(x, oa);
      }), me && wl(x, ae), L;
    }
    function Z(x, g, N, j) {
      if (N == null) throw Error(c(151));
      for (var L = null, xe = null, W = g, ae = g = 0, $e = null, Ne = N.next(); W !== null && !Ne.done; ae++, Ne = N.next()) {
        W.index > ae ? ($e = W, W = null) : $e = W.sibling;
        var oa = v(x, W, Ne.value, j);
        if (oa === null) {
          W === null && (W = $e);
          break;
        }
        e && W && oa.alternate === null && t(x, W), g = i(oa, g, ae), xe === null ? L = oa : xe.sibling = oa, xe = oa, W = $e;
      }
      if (Ne.done)
        return l(x, W), me && wl(x, ae), L;
      if (W === null) {
        for (; !Ne.done; ae++, Ne = N.next())
          Ne = O(x, Ne.value, j), Ne !== null && (g = i(Ne, g, ae), xe === null ? L = Ne : xe.sibling = Ne, xe = Ne);
        return me && wl(x, ae), L;
      }
      for (W = a(W); !Ne.done; ae++, Ne = N.next())
        Ne = z(W, x, ae, Ne.value, j), Ne !== null && (e && ($e = Ne.alternate, $e !== null && W.delete(
          $e.key === null ? ae : $e.key
        )), g = i(Ne, g, ae), xe === null ? L = Ne : xe.sibling = Ne, xe = Ne);
      return e && W.forEach(function(Lv) {
        return t(x, Lv);
      }), me && wl(x, ae), L;
    }
    function ce(x, g, N, j) {
      if (typeof N == "object" && N !== null && N.type === de && N.key === null && N.props.ref === void 0 && (N = N.props.children), typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case fe:
            e: {
              for (var L = N.key; g !== null; ) {
                if (g.key === L) {
                  if (L = N.type, L === de) {
                    if (g.tag === 7) {
                      l(
                        x,
                        g.sibling
                      ), j = n(
                        g,
                        N.props.children
                      ), Ll(j, N), j.return = x, x = j;
                      break e;
                    }
                  } else if (g.elementType === L || typeof L == "object" && L !== null && L.$$typeof === k && Sa(L) === g.type) {
                    l(
                      x,
                      g.sibling
                    ), j = n(g, N.props), Ll(j, N), j.return = x, x = j;
                    break e;
                  }
                  l(x, g);
                  break;
                } else t(x, g);
                g = g.sibling;
              }
              N.type === de ? (j = ga(
                N.props.children,
                x.mode,
                j,
                N.key
              ), Ll(j, N), j.return = x, x = j) : (j = Ji(
                N.type,
                N.key,
                N.props,
                null,
                x.mode,
                j
              ), Ll(j, N), j.return = x, x = j);
            }
            return o(x);
          case q:
            e: {
              for (L = N.key; g !== null; ) {
                if (g.key === L)
                  if (g.tag === 4 && g.stateNode.containerInfo === N.containerInfo && g.stateNode.implementation === N.implementation) {
                    l(
                      x,
                      g.sibling
                    ), j = n(g, N.children || []), j.return = x, x = j;
                    break e;
                  } else {
                    l(x, g);
                    break;
                  }
                else t(x, g);
                g = g.sibling;
              }
              j = Fr(N, x.mode, j), j.return = x, x = j;
            }
            return o(x);
          case k:
            return N = Sa(N), ce(
              x,
              g,
              N,
              j
            );
        }
        if (Se(N))
          return B(
            x,
            g,
            N,
            j
          );
        if (J(N)) {
          if (L = J(N), typeof L != "function") throw Error(c(150));
          return N = L.call(N), Z(
            x,
            g,
            N,
            j
          );
        }
        if (typeof N.then == "function")
          return ce(
            x,
            g,
            no(N),
            j
          );
        if (N.$$typeof === re)
          return ce(
            x,
            g,
            eo(x, N),
            j
          );
        io(x, N);
      }
      return typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint" ? (N = "" + N, g !== null && g.tag === 6 ? (l(x, g.sibling), j = n(g, N), j.return = x, x = j) : (l(x, g), j = $r(N, x.mode, j), j.return = x, x = j), o(x)) : l(x, g);
    }
    return function(x, g, N, j) {
      try {
        Kn = 0;
        var L = ce(
          x,
          g,
          N,
          j
        );
        return en = null, L;
      } catch (W) {
        if (W === Pa || W === lo) throw W;
        var xe = xt(29, W, null, x.mode);
        return xe.lanes = j, xe.return = x, xe;
      } finally {
      }
    };
  }
  var _a = Uf(!0), Hf = Uf(!1), Yl = !1;
  function ou(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function ru(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Gl(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Xl(e, t, l) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (je & 2) !== 0) {
      var n = a.pending;
      return n === null ? t.next = t : (t.next = n.next, n.next = t), a.pending = t, t = Ki(e), yf(e, null, l), t;
    }
    return Zi(e, a, t, l), Ki(e);
  }
  function Jn(e, t, l) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (l & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, Sc(e, l);
    }
  }
  function uu(e, t) {
    var l = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, l === a)) {
      var n = null, i = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var o = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          i === null ? n = i = o : i = i.next = o, l = l.next;
        } while (l !== null);
        i === null ? n = i = t : i = i.next = t;
      } else n = i = t;
      l = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: i,
        shared: a.shared,
        callbacks: a.callbacks
      }, e.updateQueue = l;
      return;
    }
    e = l.lastBaseUpdate, e === null ? l.firstBaseUpdate = t : e.next = t, l.lastBaseUpdate = t;
  }
  var su = !1;
  function $n() {
    if (su) {
      var e = Ia;
      if (e !== null) throw e;
    }
  }
  function Fn(e, t, l, a) {
    su = !1;
    var n = e.updateQueue;
    Yl = !1;
    var i = n.firstBaseUpdate, o = n.lastBaseUpdate, s = n.shared.pending;
    if (s !== null) {
      n.shared.pending = null;
      var m = s, w = m.next;
      m.next = null, o === null ? i = w : o.next = w, o = m;
      var T = e.alternate;
      T !== null && (T = T.updateQueue, s = T.lastBaseUpdate, s !== o && (s === null ? T.firstBaseUpdate = w : s.next = w, T.lastBaseUpdate = m));
    }
    if (i !== null) {
      var O = n.baseState;
      o = 0, T = w = m = null, s = i;
      do {
        var v = s.lane & -536870913, z = v !== s.lane;
        if (z ? (ye & v) === v : (a & v) === v) {
          v !== 0 && v === xa && (su = !0), T !== null && (T = T.next = {
            lane: 0,
            tag: s.tag,
            payload: s.payload,
            callback: null,
            next: null
          });
          e: {
            var B = e, Z = s;
            v = t;
            var ce = l;
            switch (Z.tag) {
              case 1:
                if (B = Z.payload, typeof B == "function") {
                  O = B.call(ce, O, v);
                  break e;
                }
                O = B;
                break e;
              case 3:
                B.flags = B.flags & -65537 | 128;
              case 0:
                if (B = Z.payload, v = typeof B == "function" ? B.call(ce, O, v) : B, v == null) break e;
                O = F({}, O, v);
                break e;
              case 2:
                Yl = !0;
            }
          }
          v = s.callback, v !== null && (e.flags |= 64, z && (e.flags |= 8192), z = n.callbacks, z === null ? n.callbacks = [v] : z.push(v));
        } else
          z = {
            lane: v,
            tag: s.tag,
            payload: s.payload,
            callback: s.callback,
            next: null
          }, T === null ? (w = T = z, m = O) : T = T.next = z, o |= v;
        if (s = s.next, s === null) {
          if (s = n.shared.pending, s === null)
            break;
          z = s, s = z.next, z.next = null, n.lastBaseUpdate = z, n.shared.pending = null;
        }
      } while (!0);
      T === null && (m = O), n.baseState = m, n.firstBaseUpdate = w, n.lastBaseUpdate = T, i === null && (n.shared.lanes = 0), Wl |= o, e.lanes = o, e.memoizedState = O;
    }
  }
  function kf(e, t) {
    if (typeof e != "function")
      throw Error(c(191, e));
    e.call(t);
  }
  function Bf(e, t) {
    var l = e.callbacks;
    if (l !== null)
      for (e.callbacks = null, e = 0; e < l.length; e++)
        kf(l[e], t);
  }
  var Ql = el(null), oo = el(0);
  function qf(e, t) {
    e = El, ke(oo, e), ke(Ql, t), El = e | t.baseLanes;
  }
  function cu() {
    ke(oo, El), ke(Ql, Ql.current);
  }
  function fu() {
    El = oo.current, at(Ql), at(oo);
  }
  var ot = el(null), dt = null;
  function Zl(e) {
    var t = e.alternate;
    ke(rt, rt.current & 1), ke(ot, e), dt === null && (t === null || Ql.current !== null || t.memoizedState !== null) && (dt = e);
  }
  function du(e) {
    ke(rt, rt.current), ke(ot, e), dt === null && (dt = e);
  }
  function Vf(e) {
    e.tag === 22 ? (ke(rt, rt.current), ke(ot, e), dt === null && (dt = e)) : Kl();
  }
  function Kl() {
    ke(rt, rt.current), ke(ot, ot.current);
  }
  function Ot(e) {
    at(ot), dt === e && (dt = null), at(rt);
  }
  var rt = el(0);
  function Wn(e, t) {
    ke(ot, ot.current), ke(rt, t);
  }
  function mu(e) {
    at(rt), at(ot), dt === e && (dt = null);
  }
  function ro(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || Us(l) || Hs(l)))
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
  var _l = 0, se = null, De = null, Ke = null, uo = !1, tn = !1, za = !1, so = 0, In = 0, ln = null, ub = 0;
  function Ge() {
    throw Error(c(321));
  }
  function hu(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!At(e[l], t[l])) return !1;
    return !0;
  }
  function gu(e, t, l, a, n, i) {
    return _l = i, se = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Q.H = e === null || e.memoizedState === null ? Nd : _d, za = !1, i = l(a, n), za = !1, tn && (i = Yf(
      t,
      l,
      a,
      n
    )), Lf(e), i;
  }
  function Lf(e) {
    Q.H = vo;
    var t = De !== null && De.next !== null;
    if (_l = 0, Ke = De = se = null, uo = !1, In = 0, ln = null, t) throw Error(c(300));
    e === null || Je || (e = e.dependencies, e !== null && Pi(e) && (Je = !0));
  }
  function Yf(e, t, l, a) {
    se = e;
    var n = 0;
    do {
      if (tn && (ln = null), In = 0, tn = !1, 25 <= n) throw Error(c(301));
      if (n += 1, Ke = De = null, e.updateQueue != null) {
        var i = e.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      Q.H = bb, i = t(l, a);
    } while (tn);
    return i;
  }
  function sb() {
    var e = Q.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Pn(t) : t, e = e.useState()[0], (De !== null ? De.memoizedState : null) !== e && (se.flags |= 1024), t;
  }
  function bu() {
    var e = so !== 0;
    return so = 0, e;
  }
  function vu(e, t, l) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l;
  }
  function pu(e) {
    if (uo) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      uo = !1;
    }
    _l = 0, Ke = De = se = null, tn = !1, In = so = 0, ln = null;
  }
  function gt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Ke === null ? se.memoizedState = Ke = e : Ke = Ke.next = e, Ke;
  }
  function Qe() {
    if (De === null) {
      var e = se.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = De.next;
    var t = Ke === null ? se.memoizedState : Ke.next;
    if (t !== null)
      Ke = t, De = e;
    else {
      if (e === null)
        throw se.alternate === null ? Error(c(467)) : Error(c(310));
      De = e, e = {
        memoizedState: De.memoizedState,
        baseState: De.baseState,
        baseQueue: De.baseQueue,
        queue: De.queue,
        next: null
      }, Ke === null ? se.memoizedState = Ke = e : Ke = Ke.next = e;
    }
    return Ke;
  }
  function co() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Pn(e) {
    var t = In;
    return In += 1, ln === null && (ln = []), e = Mf(ln, e, t), t = se, (Ke === null ? t.memoizedState : Ke.next) === null && (t = t.alternate, Q.H = t === null || t.memoizedState === null ? Nd : _d), e;
  }
  function fo(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Pn(e);
      if (e.$$typeof === R) return;
      if (e.$$typeof === re) return it(e);
    }
    throw Error(c(438, String(e)));
  }
  function yu(e) {
    var t = null, l = se.updateQueue;
    if (l !== null && (t = l.memoCache), t == null) {
      var a = se.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), l === null && (l = co(), se.updateQueue = l), l.memoCache = t, l = t.data[t.index], l === void 0)
      for (l = t.data[t.index] = Array(e), a = 0; a < e; a++)
        l[a] = Pt;
    return t.index++, l;
  }
  function zl(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function mo(e) {
    var t = Qe();
    return xu(t, De, e);
  }
  function xu(e, t, l) {
    var a = e.queue;
    if (a === null) throw Error(c(311));
    a.lastRenderedReducer = l;
    var n = e.baseQueue, i = a.pending;
    if (i !== null) {
      if (n !== null) {
        var o = n.next;
        n.next = i.next, i.next = o;
      }
      t.baseQueue = n = i, a.pending = null;
    }
    if (i = e.baseState, n === null) e.memoizedState = i;
    else {
      t = n.next;
      var s = o = null, m = null, w = t, T = !1;
      do {
        var O = w.lane & -536870913;
        if (O !== w.lane ? (ye & O) === O : (_l & O) === O) {
          var v = w.revertLane;
          if (v === 0)
            m !== null && (m = m.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: w.action,
              hasEagerState: w.hasEagerState,
              eagerState: w.eagerState,
              next: null
            }), O === xa && (T = !0);
          else if ((_l & v) === v) {
            w = w.next, v === xa && (T = !0);
            continue;
          } else
            O = {
              lane: 0,
              revertLane: w.revertLane,
              gesture: null,
              action: w.action,
              hasEagerState: w.hasEagerState,
              eagerState: w.eagerState,
              next: null
            }, m === null ? (s = m = O, o = i) : m = m.next = O, se.lanes |= v, Wl |= v;
          O = w.action, za && l(i, O), i = w.hasEagerState ? w.eagerState : l(i, O);
        } else
          v = {
            lane: O,
            revertLane: w.revertLane,
            gesture: w.gesture,
            action: w.action,
            hasEagerState: w.hasEagerState,
            eagerState: w.eagerState,
            next: null
          }, m === null ? (s = m = v, o = i) : m = m.next = v, se.lanes |= O, Wl |= O;
        w = w.next;
      } while (w !== null && w !== t);
      if (m === null ? o = i : m.next = s, !At(i, e.memoizedState) && (Je = !0, T && (l = Ia, l !== null)))
        throw l;
      e.memoizedState = i, e.baseState = o, e.baseQueue = m, a.lastRenderedState = i;
    }
    return n === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function wu(e) {
    var t = Qe(), l = t.queue;
    if (l === null) throw Error(c(311));
    l.lastRenderedReducer = e;
    var a = l.dispatch, n = l.pending, i = t.memoizedState;
    if (n !== null) {
      l.pending = null;
      var o = n = n.next;
      do
        i = e(i, o.action), o = o.next;
      while (o !== n);
      At(i, t.memoizedState) || (Je = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), l.lastRenderedState = i;
    }
    return [i, a];
  }
  function Gf(e, t, l) {
    var a = se, n = Qe(), i = me;
    if (i) {
      if (l === void 0) throw Error(c(407));
      l = l();
    } else l = t();
    var o = !At(
      (De || n).memoizedState,
      l
    );
    if (o && (n.memoizedState = l, Je = !0), n = n.queue, _u(Zf.bind(null, a, n, e), [
      e
    ]), e = n.getSnapshot !== t || o || Ke !== null && (Ke.memoizedState.tag & 1) !== 0, an(
      e ? 9 : 8,
      { destroy: void 0 },
      Qf.bind(null, a, n, l, t),
      null
    ), e) {
      if (a.flags |= 2048, Ue === null) throw Error(c(349));
      i || (_l & 127) !== 0 || Xf(a, t, l);
    }
    return l;
  }
  function Xf(e, t, l) {
    e.flags |= 16384, e = { getSnapshot: t, value: l }, t = se.updateQueue, t === null ? (t = co(), se.updateQueue = t, t.stores = [e]) : (l = t.stores, l === null ? t.stores = [e] : l.push(e));
  }
  function Qf(e, t, l, a) {
    t.value = l, t.getSnapshot = a, Kf(t) && Jf(e);
  }
  function Zf(e, t, l) {
    return l(function() {
      Kf(t) && Jf(e);
    });
  }
  function Kf(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var l = t();
      return !At(e, l);
    } catch {
      return !0;
    }
  }
  function Jf(e) {
    var t = ha(e, 2);
    t !== null && _t(t, e, 2);
  }
  function Su(e) {
    var t = gt();
    if (typeof e == "function") {
      var l = e;
      if (e = l(), za) {
        Dl(!0);
        try {
          l();
        } finally {
          Dl(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: zl,
      lastRenderedState: e
    }, t;
  }
  function $f(e, t, l, a) {
    return e.baseState = l, xu(
      e,
      De,
      typeof a == "function" ? a : zl
    );
  }
  function cb(e, t, l, a, n) {
    if (bo(e)) throw Error(c(485));
    if (e = t.action, e !== null) {
      var i = {
        payload: n,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(o) {
          i.listeners.push(o);
        }
      };
      Q.T !== null ? l(!0) : i.isTransition = !1, a(i), l = t.pending, l === null ? (i.next = t.pending = i, Ff(t, i)) : (i.next = l.next, t.pending = l.next = i);
    }
  }
  function Ff(e, t) {
    var l = t.action, a = t.payload, n = e.state;
    if (t.isTransition) {
      var i = Q.T, o = {};
      o.types = i !== null ? i.types : null, Q.T = o;
      try {
        var s = l(n, a), m = Q.S;
        m !== null && m(o, s), Wf(e, t, s);
      } catch (w) {
        Nu(e, t, w);
      } finally {
        i !== null && o.types !== null && (i.types = o.types), Q.T = i;
      }
    } else
      try {
        i = l(n, a), Wf(e, t, i);
      } catch (w) {
        Nu(e, t, w);
      }
  }
  function Wf(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        If(e, t, a);
      },
      function(a) {
        return Nu(e, t, a);
      }
    ) : If(e, t, l);
  }
  function If(e, t, l) {
    t.status = "fulfilled", t.value = l, Pf(t), e.state = l, t = e.pending, t !== null && (l = t.next, l === t ? e.pending = null : (l = l.next, t.next = l, Ff(e, l)));
  }
  function Nu(e, t, l) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = l, Pf(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function Pf(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function ed(e, t) {
    return t;
  }
  function td(e, t) {
    if (me) {
      var l = Ue.formState;
      if (l !== null) {
        e: {
          var a = se;
          if (me) {
            if (Be) {
              t: {
                for (var n = Be, i = Gt; n.nodeType !== 8; ) {
                  if (!i) {
                    n = null;
                    break t;
                  }
                  if (n = Qt(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break t;
                  }
                }
                i = n.data, n = i === "F!" || i === "F" ? n : null;
              }
              if (n) {
                Be = Qt(
                  n.nextSibling
                ), a = n.data === "F!";
                break e;
              }
            }
            ql(a);
          }
          a = !1;
        }
        a && (t = l[0]);
      }
    }
    return l = gt(), l.memoizedState = l.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ed,
      lastRenderedState: t
    }, l.queue = a, l = xd.bind(
      null,
      se,
      a
    ), a.dispatch = l, a = Su(!1), i = ju.bind(
      null,
      se,
      !1,
      a.queue
    ), a = gt(), n = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = n, l = cb.bind(
      null,
      se,
      n,
      i,
      l
    ), n.dispatch = l, a.memoizedState = e, [t, l, !1];
  }
  function ld(e) {
    var t = Qe();
    return ad(t, De, e);
  }
  function ad(e, t, l) {
    if (t = xu(
      e,
      t,
      ed
    )[0], e = mo(zl)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Pn(t);
      } catch (o) {
        throw o === Pa ? lo : o;
      }
    else a = t;
    t = Qe();
    var n = t.queue, i = n.dispatch;
    return l !== t.memoizedState && (se.flags |= 2048, an(
      9,
      { destroy: void 0 },
      fb.bind(null, n, l),
      null
    )), [a, i, e];
  }
  function fb(e, t) {
    e.action = t;
  }
  function nd(e) {
    var t = Qe(), l = De;
    if (l !== null)
      return ad(t, l, e);
    Qe(), t = t.memoizedState, l = Qe();
    var a = l.queue.dispatch;
    return l.memoizedState = e, [t, a, !1];
  }
  function an(e, t, l, a) {
    return e = { tag: e, create: l, deps: a, inst: t, next: null }, t = se.updateQueue, t === null && (t = co(), se.updateQueue = t), l = t.lastEffect, l === null ? t.lastEffect = e.next = e : (a = l.next, l.next = e, e.next = a, t.lastEffect = e), e;
  }
  function id() {
    return Qe().memoizedState;
  }
  function ho(e, t, l, a) {
    var n = gt();
    se.flags |= e, n.memoizedState = an(
      1 | t,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function go(e, t, l, a) {
    var n = Qe();
    a = a === void 0 ? null : a;
    var i = n.memoizedState.inst;
    De !== null && a !== null && hu(a, De.memoizedState.deps) ? n.memoizedState = an(t, i, l, a) : (se.flags |= e, n.memoizedState = an(
      1 | t,
      i,
      l,
      a
    ));
  }
  function od(e, t) {
    ho(8390656, 8, e, t);
  }
  function _u(e, t) {
    go(2048, 8, e, t);
  }
  function db(e) {
    se.flags |= 4;
    var t = se.updateQueue;
    if (t === null)
      t = co(), se.updateQueue = t, t.events = [e];
    else {
      var l = t.events;
      l === null ? t.events = [e] : l.push(e);
    }
  }
  function rd(e) {
    var t = Qe().memoizedState;
    return db({ ref: t, nextImpl: e }), function() {
      if ((je & 2) !== 0) throw Error(c(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function ud(e, t) {
    return go(4, 2, e, t);
  }
  function sd(e, t) {
    return go(4, 4, e, t);
  }
  function cd(e, t) {
    if (typeof t == "function") {
      e = e();
      var l = t(e);
      return function() {
        typeof l == "function" ? l() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function fd(e, t, l) {
    l = l != null ? l.concat([e]) : null, go(4, 4, cd.bind(null, t, e), l);
  }
  function zu() {
  }
  function dd(e, t) {
    var l = Qe();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    return t !== null && hu(t, a[1]) ? a[0] : (l.memoizedState = [e, t], e);
  }
  function md(e, t) {
    var l = Qe();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    if (t !== null && hu(t, a[1]))
      return a[0];
    if (a = e(), za) {
      Dl(!0);
      try {
        e();
      } finally {
        Dl(!1);
      }
    }
    return l.memoizedState = [a, t], a;
  }
  function Tu(e, t, l) {
    return l === void 0 || (_l & 1073741824) !== 0 && (ye & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = l, e = Nm(), se.lanes |= e, Wl |= e, l);
  }
  function hd(e, t, l, a) {
    return At(l, t) ? l : Ql.current !== null ? (e = Tu(e, l, a), At(e, t) || (Je = !0), e) : (_l & 106) === 0 || (_l & 1073741824) !== 0 && (ye & 261930) === 0 ? (Je = !0, e.memoizedState = l) : (e = Nm(), se.lanes |= e, Wl |= e, t);
  }
  function gd(e, t, l, a, n) {
    var i = te.p;
    te.p = i !== 0 && 8 > i ? i : 8;
    var o = Q.T, s = {};
    s.types = o !== null ? o.types : null, Q.T = s, ju(e, !1, t, l);
    try {
      var m = n(), w = Q.S;
      if (w !== null && w(s, m), m !== null && typeof m == "object" && typeof m.then == "function") {
        var T = rb(
          m,
          a
        );
        ei(
          e,
          t,
          T,
          Ut(e)
        );
      } else
        ei(
          e,
          t,
          a,
          Ut(e)
        );
    } catch (O) {
      ei(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: O },
        Ut()
      );
    } finally {
      te.p = i, o !== null && s.types !== null && (o.types = s.types), Q.T = o;
    }
  }
  function mb() {
  }
  function Cu(e, t, l, a) {
    if (e.tag !== 5) throw Error(c(476));
    var n = bd(e).queue;
    gd(
      e,
      n,
      t,
      zt,
      l === null ? mb : function() {
        return vd(e), l(a);
      }
    );
  }
  function bd(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: zt,
      baseState: zt,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: zl,
        lastRenderedState: zt
      },
      next: null
    };
    var l = {};
    return t.next = {
      memoizedState: l,
      baseState: l,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: zl,
        lastRenderedState: l
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function vd(e) {
    var t = bd(e);
    t.next === null && (t = e.alternate.memoizedState), ei(
      e,
      t.next.queue,
      {},
      Ut()
    );
  }
  function Eu() {
    return it(Nn);
  }
  function pd() {
    return Qe().memoizedState;
  }
  function yd() {
    return Qe().memoizedState;
  }
  function hb(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = Ut();
          e = Gl(l);
          var a = Xl(t, e, l);
          a !== null && (_t(a, t, l), Jn(a, t, l)), t = { cache: lu() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function gb(e, t, l) {
    var a = Ut();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, bo(e) ? wd(t, l) : (l = Kr(e, t, l, a), l !== null && (_t(l, e, a), Sd(l, t, a)));
  }
  function xd(e, t, l) {
    var a = Ut();
    ei(e, t, l, a);
  }
  function ei(e, t, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (bo(e)) wd(t, n);
    else {
      var i = e.alternate;
      if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null))
        try {
          var o = t.lastRenderedState, s = i(o, l);
          if (n.hasEagerState = !0, n.eagerState = s, At(s, o))
            return Zi(e, t, n, 0), Ue === null && Qi(), !1;
        } catch {
        } finally {
        }
      if (l = Kr(e, t, n, a), l !== null)
        return _t(l, e, a), Sd(l, t, a), !0;
    }
    return !1;
  }
  function ju(e, t, l, a) {
    if (a = {
      lane: 2,
      revertLane: ys(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, bo(e)) {
      if (t) throw Error(c(479));
    } else
      t = Kr(
        e,
        l,
        a,
        2
      ), t !== null && _t(t, e, 2);
  }
  function bo(e) {
    var t = e.alternate;
    return e === se || t !== null && t === se;
  }
  function wd(e, t) {
    tn = uo = !0;
    var l = e.pending;
    l === null ? t.next = t : (t.next = l.next, l.next = t), e.pending = t;
  }
  function Sd(e, t, l) {
    if ((l & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, Sc(e, l);
    }
  }
  var vo = {
    readContext: it,
    use: fo,
    useCallback: Ge,
    useContext: Ge,
    useEffect: Ge,
    useImperativeHandle: Ge,
    useLayoutEffect: Ge,
    useInsertionEffect: Ge,
    useMemo: Ge,
    useReducer: Ge,
    useRef: Ge,
    useState: Ge,
    useDebugValue: Ge,
    useDeferredValue: Ge,
    useTransition: Ge,
    useSyncExternalStore: Ge,
    useId: Ge,
    useHostTransitionStatus: Ge,
    useFormState: Ge,
    useActionState: Ge,
    useOptimistic: Ge,
    useMemoCache: Ge,
    useCacheRefresh: Ge,
    useEffectEvent: Ge
  }, Nd = {
    readContext: it,
    use: fo,
    useCallback: function(e, t) {
      return gt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: it,
    useEffect: od,
    useImperativeHandle: function(e, t, l) {
      l = l != null ? l.concat([e]) : null, ho(
        4194308,
        4,
        cd.bind(null, t, e),
        l
      );
    },
    useLayoutEffect: function(e, t) {
      return ho(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      ho(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var l = gt();
      t = t === void 0 ? null : t;
      var a = e();
      if (za) {
        Dl(!0);
        try {
          e();
        } finally {
          Dl(!1);
        }
      }
      return l.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, l) {
      var a = gt();
      if (l !== void 0) {
        var n = l(t);
        if (za) {
          Dl(!0);
          try {
            l(t);
          } finally {
            Dl(!1);
          }
        }
      } else n = t;
      return a.memoizedState = a.baseState = n, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: n
      }, a.queue = e, e = e.dispatch = gb.bind(
        null,
        se,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = gt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Su(e);
      var t = e.queue, l = xd.bind(null, se, t);
      return t.dispatch = l, [e.memoizedState, l];
    },
    useDebugValue: zu,
    useDeferredValue: function(e, t) {
      var l = gt();
      return Tu(l, e, t);
    },
    useTransition: function() {
      var e = Su(!1);
      return e = gd.bind(
        null,
        se,
        e.queue,
        !0,
        !1
      ), gt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, l) {
      var a = se, n = gt();
      if (me) {
        if (l === void 0)
          throw Error(c(407));
        l = l();
      } else {
        if (l = t(), Ue === null)
          throw Error(c(349));
        (ye & 127) !== 0 || Xf(a, t, l);
      }
      n.memoizedState = l;
      var i = { value: l, getSnapshot: t };
      return n.queue = i, od(Zf.bind(null, a, i, e), [
        e
      ]), a.flags |= 2048, an(
        9,
        { destroy: void 0 },
        Qf.bind(
          null,
          a,
          i,
          l,
          t
        ),
        null
      ), l;
    },
    useId: function() {
      var e = gt(), t = Ue.identifierPrefix;
      if (me) {
        var l = nl, a = al;
        l = (a & ~(1 << 32 - Et(a) - 1)).toString(32) + l, t = "_" + t + "R_" + l, l = so++, 0 < l && (t += "H" + l.toString(32)), t += "_";
      } else
        l = ub++, t = "_" + t + "r_" + l.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Eu,
    useFormState: td,
    useActionState: td,
    useOptimistic: function(e) {
      var t = gt();
      t.memoizedState = t.baseState = e;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = l, t = ju.bind(
        null,
        se,
        !0,
        l
      ), l.dispatch = t, [e, t];
    },
    useMemoCache: yu,
    useCacheRefresh: function() {
      return gt().memoizedState = hb.bind(
        null,
        se
      );
    },
    useEffectEvent: function(e) {
      var t = gt(), l = { impl: e };
      return t.memoizedState = l, function() {
        if ((je & 2) !== 0)
          throw Error(c(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, _d = {
    readContext: it,
    use: fo,
    useCallback: dd,
    useContext: it,
    useEffect: _u,
    useImperativeHandle: fd,
    useInsertionEffect: ud,
    useLayoutEffect: sd,
    useMemo: md,
    useReducer: mo,
    useRef: id,
    useState: function() {
      return mo(zl);
    },
    useDebugValue: zu,
    useDeferredValue: function(e, t) {
      var l = Qe();
      return hd(
        l,
        De.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = mo(zl)[0], t = Qe().memoizedState;
      return [
        typeof e == "boolean" ? e : Pn(e),
        t
      ];
    },
    useSyncExternalStore: Gf,
    useId: pd,
    useHostTransitionStatus: Eu,
    useFormState: ld,
    useActionState: ld,
    useOptimistic: function(e, t) {
      var l = Qe();
      return $f(l, De, e, t);
    },
    useMemoCache: yu,
    useCacheRefresh: yd,
    useEffectEvent: rd
  }, bb = {
    readContext: it,
    use: fo,
    useCallback: dd,
    useContext: it,
    useEffect: _u,
    useImperativeHandle: fd,
    useInsertionEffect: ud,
    useLayoutEffect: sd,
    useMemo: md,
    useReducer: wu,
    useRef: id,
    useState: function() {
      return wu(zl);
    },
    useDebugValue: zu,
    useDeferredValue: function(e, t) {
      var l = Qe();
      return De === null ? Tu(l, e, t) : hd(
        l,
        De.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = wu(zl)[0], t = Qe().memoizedState;
      return [
        typeof e == "boolean" ? e : Pn(e),
        t
      ];
    },
    useSyncExternalStore: Gf,
    useId: pd,
    useHostTransitionStatus: Eu,
    useFormState: nd,
    useActionState: nd,
    useOptimistic: function(e, t) {
      var l = Qe();
      return De !== null ? $f(l, De, e, t) : (l.baseState = e, [e, l.queue.dispatch]);
    },
    useMemoCache: yu,
    useCacheRefresh: yd,
    useEffectEvent: rd
  };
  function Au(e, t, l, a) {
    t = e.memoizedState, l = l(a, t), l = l == null ? t : F({}, t, l), e.memoizedState = l, e.lanes === 0 && (e.updateQueue.baseState = l);
  }
  var Ou = {
    enqueueSetState: function(e, t, l) {
      e = e._reactInternals;
      var a = Ut(), n = Gl(a);
      n.payload = t, l != null && (n.callback = l), t = Xl(e, n, a), t !== null && (_t(t, e, a), Jn(t, e, a));
    },
    enqueueReplaceState: function(e, t, l) {
      e = e._reactInternals;
      var a = Ut(), n = Gl(a);
      n.tag = 1, n.payload = t, l != null && (n.callback = l), t = Xl(e, n, a), t !== null && (_t(t, e, a), Jn(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var l = Ut(), a = Gl(l);
      a.tag = 2, t != null && (a.callback = t), t = Xl(e, a, l), t !== null && (_t(t, e, l), Jn(t, e, l));
    }
  };
  function zd(e, t, l, a, n, i, o) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, i, o) : t.prototype && t.prototype.isPureReactComponent ? !Vn(l, a) || !Vn(n, i) : !0;
  }
  function Td(e, t, l, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(l, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(l, a), t.state !== e && Ou.enqueueReplaceState(t, t.state, null);
  }
  function Ta(e, t) {
    var l = t;
    if ("ref" in t) {
      l = {};
      for (var a in t)
        a !== "ref" && (l[a] = t[a]);
    }
    if (e = e.defaultProps) {
      l === t && (l = F({}, l));
      for (var n in e)
        l[n] === void 0 && (l[n] = e[n]);
    }
    return l;
  }
  function Cd(e) {
    Xi(e);
  }
  function Ed(e) {
    console.error(e);
  }
  function jd(e) {
    Xi(e);
  }
  function po(e, t) {
    try {
      var l = e.onUncaughtError;
      l(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Ad(e, t, l) {
    try {
      var a = e.onCaughtError;
      a(l.value, {
        componentStack: l.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function Mu(e, t, l) {
    return l = Gl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      po(e, t);
    }, l;
  }
  function Od(e) {
    return e = Gl(e), e.tag = 3, e;
  }
  function Md(e, t, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var i = a.value;
      e.payload = function() {
        return n(i);
      }, e.callback = function() {
        Ad(t, l, a);
      };
    }
    var o = l.stateNode;
    o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
      Ad(t, l, a), typeof n != "function" && (Il === null ? Il = /* @__PURE__ */ new Set([this]) : Il.add(this));
      var s = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: s !== null ? s : ""
      });
    });
  }
  function vb(e, t, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = l.alternate, t !== null && pa(
        t,
        l,
        n,
        !0
      ), l = ot.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return dt === null ? qo() : l.alternate === null && Xe === 0 && (Xe = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === ao ? l.flags |= 16384 : (t = l.updateQueue, t === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), bs(e, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === ao ? l.flags |= 16384 : (t = l.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = t) : (l = t.retryQueue, l === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), bs(e, a, n)), !1;
        }
        throw Error(c(435, l.tag));
      }
      return bs(e, a, n), qo(), !1;
    }
    if (me)
      return t = ot.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = n, a !== Ir && (e = Error(c(422), { cause: a }), Gn(Vt(e, l)))) : (a !== Ir && (t = Error(c(423), {
        cause: a
      }), Gn(
        Vt(t, l)
      )), e = e.current.alternate, e.flags |= 65536, n &= -n, e.lanes |= n, a = Vt(a, l), n = Mu(
        e.stateNode,
        a,
        n
      ), uu(e, n), Xe !== 4 && (Xe = 2)), !1;
    var i = Error(c(520), { cause: a });
    if (i = Vt(i, l), ui === null ? ui = [i] : ui.push(i), Xe !== 4 && (Xe = 2), t === null) return !0;
    a = Vt(a, l), l = t;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, e = n & -n, l.lanes |= e, e = Mu(l.stateNode, a, e), uu(l, e), !1;
        case 1:
          if (t = l.type, i = l.stateNode, (l.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (Il === null || !Il.has(i))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = Od(n), Md(
              n,
              e,
              l,
              a
            ), uu(l, n), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Ru = Error(c(461)), Je = !1;
  function Fe(e, t, l, a) {
    t.child = e === null ? Hf(t, null, l, a) : _a(
      t,
      e.child,
      l,
      a
    );
  }
  function Rd(e, t, l, a, n) {
    l = l.render;
    var i = t.ref;
    if ("ref" in a) {
      var o = {};
      for (var s in a)
        s !== "ref" && (o[s] = a[s]);
    } else o = a;
    return ya(t), a = gu(
      e,
      t,
      l,
      o,
      i,
      n
    ), s = bu(), e !== null && !Je ? (vu(e, t, n), Tl(e, t, n)) : (me && s && Fi(t), t.flags |= 1, Fe(e, t, a, n), t.child);
  }
  function Dd(e, t, l, a, n) {
    if (e === null) {
      var i = l.type;
      return typeof i == "function" && !Jr(i) && i.defaultProps === void 0 && l.compare === null ? (t.tag = 15, t.type = i, Ud(
        e,
        t,
        i,
        a,
        n
      )) : (e = Ji(
        l.type,
        null,
        a,
        t,
        t.mode,
        n
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (i = e.child, !Lu(e, n)) {
      var o = i.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Vn, l(o, a) && e.ref === t.ref)
        return Tl(e, t, n);
    }
    return t.flags |= 1, e = xl(i, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Ud(e, t, l, a, n) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (Vn(i, a) && e.ref === t.ref)
        if (Je = !1, t.pendingProps = a = i, Lu(e, n))
          (e.flags & 131072) !== 0 && (Je = !0);
        else
          return t.lanes = e.lanes, Tl(e, t, n);
    }
    return Du(
      e,
      t,
      l,
      a,
      n
    );
  }
  function Hd(e, t, l, a) {
    var n = a.children, i = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (i = i !== null ? i.baseLanes | l : l, e !== null) {
          for (a = t.child = e.child, n = 0; a !== null; )
            n = n | a.lanes | a.childLanes, a = a.sibling;
          a = n & ~i;
        } else a = 0, t.child = null;
        return kd(
          e,
          t,
          i,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && to(
          t,
          i !== null ? i.cachePool : null
        ), i !== null ? qf(t, i) : cu(), Vf(t);
      else
        return a = t.lanes = 536870912, kd(
          e,
          t,
          i !== null ? i.baseLanes | l : l,
          l,
          a
        );
    } else
      i !== null ? (to(t, i.cachePool), qf(t, i), Kl(), t.memoizedState = null) : (e !== null && to(t, null), cu(), Kl());
    return Fe(e, t, n, l), t.child;
  }
  function ti(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function kd(e, t, l, a, n) {
    var i = nu();
    return i = i === null ? null : { parent: Ze._currentValue, pool: i }, t.memoizedState = {
      baseLanes: l,
      cachePool: i
    }, e !== null && to(t, null), cu(), Vf(t), e !== null && pa(e, t, a, !0), t.childLanes = n, null;
  }
  function yo(e, t) {
    return t = xo(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Bd(e, t, l) {
    return _a(t, e.child, null, l), e = yo(t, t.pendingProps), e.flags |= 2, Ot(t), t.memoizedState = null, e;
  }
  function pb(e, t, l) {
    var a = t.pendingProps, n = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (me) {
        if (a.mode === "hidden")
          return e = yo(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, ti(null, e);
        if (du(t), (e = Be) ? (e = c0(
          e,
          Gt
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: kl !== null ? { id: al, overflow: nl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = wf(e), l.return = t, t.child = l, Pe = t, Be = null)) : e = null, e === null) throw ql(t);
        return t.lanes = 536870912, null;
      }
      return yo(t, a);
    }
    var i = e.memoizedState;
    if (i !== null) {
      var o = i.dehydrated;
      if (du(t), n)
        if (t.flags & 256)
          t.flags &= -257, t = Bd(
            e,
            t,
            l
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(c(558));
      else if (Je || pa(e, t, l, !1), n = (l & e.childLanes) !== 0, Je || n) {
        if (Ql.current === null) {
          if (a = Ue, a !== null && (o = Nc(a, l), o !== 0 && o !== i.retryLane))
            throw i.retryLane = o, ha(e, o), _t(a, e, o), Ru;
          qo();
        }
        t = Bd(
          e,
          t,
          l
        );
      } else
        e = i.treeContext, Be = Qt(o.nextSibling), Pe = t, me = !0, Bl = null, Gt = !1, e !== null && _f(t, e), t = yo(t, a), t.flags |= 134221824;
      return t;
    }
    return e = xl(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function nn(e, t) {
    var l = t.ref;
    if (l === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(c(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function Du(e, t, l, a, n) {
    return ya(t), l = gu(
      e,
      t,
      l,
      a,
      void 0,
      n
    ), a = bu(), e !== null && !Je ? (vu(e, t, n), Tl(e, t, n)) : (me && a && Fi(t), t.flags |= 1, Fe(e, t, l, n), t.child);
  }
  function qd(e, t, l, a, n, i) {
    return ya(t), t.updateQueue = null, l = Yf(
      t,
      a,
      l,
      n
    ), Lf(e), a = bu(), e !== null && !Je ? (vu(e, t, i), Tl(e, t, i)) : (me && a && Fi(t), t.flags |= 1, Fe(e, t, l, i), t.child);
  }
  function Vd(e, t, l, a, n) {
    if (ya(t), t.stateNode === null) {
      var i = Ja, o = l.contextType;
      typeof o == "object" && o !== null && (i = it(o)), i = new l(a, i), t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = Ou, t.stateNode = i, i._reactInternals = t, i = t.stateNode, i.props = a, i.state = t.memoizedState, i.refs = {}, ou(t), o = l.contextType, i.context = typeof o == "object" && o !== null ? it(o) : Ja, i.state = t.memoizedState, o = l.getDerivedStateFromProps, typeof o == "function" && (Au(
        t,
        l,
        o,
        a
      ), i.state = t.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (o = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), o !== i.state && Ou.enqueueReplaceState(i, i.state, null), Fn(t, a, i, n), $n(), i.state = t.memoizedState), typeof i.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      i = t.stateNode;
      var s = t.memoizedProps, m = Ta(l, s);
      i.props = m;
      var w = i.context, T = l.contextType;
      o = Ja, typeof T == "object" && T !== null && (o = it(T));
      var O = l.getDerivedStateFromProps;
      T = typeof O == "function" || typeof i.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, T || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s || w !== o) && Td(
        t,
        i,
        a,
        o
      ), Yl = !1;
      var v = t.memoizedState;
      i.state = v, Fn(t, a, i, n), $n(), w = t.memoizedState, s || v !== w || Yl ? (typeof O == "function" && (Au(
        t,
        l,
        O,
        a
      ), w = t.memoizedState), (m = Yl || zd(
        t,
        l,
        m,
        a,
        v,
        w,
        o
      )) ? (T || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = w), i.props = a, i.state = w, i.context = o, a = m) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      i = t.stateNode, ru(e, t), o = t.memoizedProps, T = Ta(l, o), i.props = T, O = t.pendingProps, v = i.context, w = l.contextType, m = Ja, typeof w == "object" && w !== null && (m = it(w)), s = l.getDerivedStateFromProps, (w = typeof s == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (o !== O || v !== m) && Td(
        t,
        i,
        a,
        m
      ), Yl = !1, v = t.memoizedState, i.state = v, Fn(t, a, i, n), $n();
      var z = t.memoizedState;
      o !== O || v !== z || Yl || e !== null && e.dependencies !== null && Pi(e.dependencies) ? (typeof s == "function" && (Au(
        t,
        l,
        s,
        a
      ), z = t.memoizedState), (T = Yl || zd(
        t,
        l,
        T,
        a,
        v,
        z,
        m
      ) || e !== null && e.dependencies !== null && Pi(e.dependencies)) ? (w || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(a, z, m), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        a,
        z,
        m
      )), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || o === e.memoizedProps && v === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && v === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = z), i.props = a, i.state = z, i.context = m, a = T) : (typeof i.componentDidUpdate != "function" || o === e.memoizedProps && v === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && v === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return i = a, nn(e, t), a = (t.flags & 128) !== 0, i || a ? (i = t.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : i.render(), t.flags |= 1, e !== null && a ? (t.child = _a(
      t,
      e.child,
      null,
      n
    ), t.child = _a(
      t,
      null,
      l,
      n
    )) : Fe(e, t, l, n), t.memoizedState = i.state, e = t.child) : e = Tl(
      e,
      t,
      n
    ), e;
  }
  function Ld(e, t, l, a) {
    return ba(), t.flags |= 256, Fe(e, t, l, a), t.child;
  }
  var Uu = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Hu(e) {
    return { baseLanes: e, cachePool: Af() };
  }
  function ku(e, t, l) {
    return e = e !== null ? e.childLanes & ~l : 0, t && (e |= Dt), e;
  }
  function Yd(e, t, l) {
    var a = t.pendingProps, n = !1, i = (t.flags & 128) !== 0, o;
    if ((o = i) || (o = e !== null && e.memoizedState === null ? !1 : (rt.current & 2) !== 0), o && (n = !0, t.flags &= -129), o = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (me) {
        if (n ? Zl(t) : Kl(), (e = Be) ? (e = c0(
          e,
          Gt
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: kl !== null ? { id: al, overflow: nl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = wf(e), l.return = t, t.child = l, Pe = t, Be = null)) : e = null, e === null) throw ql(t);
        return Hs(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return i = a.children, a = a.fallback, n ? (Kl(), n = t.mode, i = xo(
        { mode: "hidden", children: i },
        n
      ), a = ga(
        a,
        n,
        l,
        null
      ), i.return = t, a.return = t, i.sibling = a, t.child = i, a = t.child, a.memoizedState = Hu(l), a.childLanes = ku(
        e,
        o,
        l
      ), t.memoizedState = Uu, ti(null, a)) : (Zl(t), Bu(t, i));
    }
    var s = e.memoizedState;
    if (s !== null) {
      var m = s.dehydrated;
      if (m !== null)
        return yb(
          e,
          t,
          i,
          o,
          a,
          m,
          s,
          l
        );
    }
    return n ? (Kl(), n = a.fallback, i = t.mode, s = e.child, m = s.sibling, a = xl(s, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = s.subtreeFlags & 1206910976, m !== null ? n = xl(m, n) : (n = ga(
      n,
      i,
      l,
      null
    ), n.flags |= 2), n.return = t, a.return = t, a.sibling = n, t.child = a, ti(null, a), a = t.child, n = e.child.memoizedState, n === null ? n = Hu(l) : (i = n.cachePool, i !== null ? (s = Ze._currentValue, i = i.parent !== s ? { parent: s, pool: s } : i) : i = Af(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: i
    }), a.memoizedState = n, a.childLanes = ku(
      e,
      o,
      l
    ), t.memoizedState = Uu, ti(e.child, a)) : (Zl(t), l = e.child, e = l.sibling, l = xl(l, {
      mode: "visible",
      children: a.children
    }), l.return = t, l.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = l, t.memoizedState = null, l);
  }
  function Bu(e, t) {
    return t = xo(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function xo(e, t) {
    return e = xt(22, e, null, t), e.lanes = 0, e;
  }
  function wo(e, t, l) {
    return _a(t, e.child, null, l), e = Bu(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function yb(e, t, l, a, n, i, o, s) {
    if (l)
      return t.flags & 256 ? (Zl(t), t.flags &= -257, wo(
        e,
        t,
        s
      )) : t.memoizedState !== null ? (Kl(), t.child = e.child, t.flags |= 128, null) : (Kl(), i = n.fallback, o = t.mode, n = xo(
        { mode: "visible", children: n.children },
        o
      ), i = ga(
        i,
        o,
        s,
        null
      ), i.flags |= 2, n.return = t, i.return = t, n.sibling = i, t.child = n, _a(t, e.child, null, s), n = t.child, n.memoizedState = Hu(s), n.childLanes = ku(
        e,
        a,
        s
      ), t.memoizedState = Uu, ti(null, n));
    if (Zl(t), Hs(i)) {
      if (a = i.nextSibling && i.nextSibling.dataset, a) var m = a.dgst;
      return a = m, a !== "" && (n = Error(c(419)), n.stack = "", n.digest = a, Gn({ value: n, source: null, stack: null })), wo(
        e,
        t,
        s
      );
    }
    if (Je || pa(e, t, s, !1), a = (s & e.childLanes) !== 0, Je || a) {
      if (Ql.current !== null)
        return wo(
          e,
          t,
          s
        );
      if (a = Ue, a !== null && (n = Nc(
        a,
        s
      ), n !== 0 && n !== o.retryLane))
        throw o.retryLane = n, ha(e, n), _t(a, e, n), Ru;
      return Us(i) || qo(), wo(
        e,
        t,
        s
      );
    }
    return Us(i) ? (t.flags |= 192, t.child = e.child, null) : (e = o.treeContext, Be = Qt(i.nextSibling), Pe = t, me = !0, Bl = null, Gt = !1, e !== null && _f(t, e), t = Bu(
      t,
      n.children
    ), t.flags |= 134221824, t);
  }
  function Gd(e, t, l) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), Ii(e.return, t, l);
  }
  function Xd(e) {
    for (var t = null; e !== null; ) {
      var l = e.alternate;
      l !== null && ro(l) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function So(e, t, l, a, n, i) {
    var o = e.memoizedState;
    o === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: l,
      tailMode: n,
      treeForkCount: i
    } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = a, o.tail = l, o.tailMode = n, o.treeForkCount = i);
  }
  function qu(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var l = t.sibling;
      t.sibling = e.child, e.child = t, t = l;
    }
  }
  function Vu(e, t, l) {
    var a = t.pendingProps, n = a.revealOrder, i = a.tail;
    a = a.children;
    var o = rt.current;
    if (t.flags & 128)
      return Wn(t, o), null;
    var s = (o & 2) !== 0;
    if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, Wn(t, o), n === "backwards" && e !== null ? (qu(e), Fe(e, t, a, l), qu(e)) : Fe(e, t, a, l), a = me ? Yn : 0, !s && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Gd(e, l, t);
        else if (e.tag === 19)
          Gd(e, l, t);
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
    switch (n) {
      case "backwards":
        l = Xd(t.child), l === null ? (n = t.child, t.child = null) : (n = l.sibling, l.sibling = null, qu(t)), So(
          t,
          !0,
          n,
          null,
          i,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, n = t.child, t.child = null; n !== null; ) {
          if (e = n.alternate, e !== null && ro(e) === null) {
            t.child = n;
            break;
          }
          e = n.sibling, n.sibling = l, l = n, n = e;
        }
        So(
          t,
          !0,
          l,
          null,
          i,
          a
        );
        break;
      case "together":
        So(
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
        l = Xd(t.child), l === null ? (n = t.child, t.child = null) : (n = l.sibling, l.sibling = null), So(
          t,
          !1,
          n,
          l,
          i,
          a
        );
    }
    return t.child;
  }
  function Qd(e, t, l) {
    var a = t.pendingProps;
    return Vl(t, t.type, a.value), Fe(e, t, a.children, l), t.child;
  }
  function Tl(e, t, l) {
    if (e !== null && (t.dependencies = e.dependencies), Wl |= t.lanes, (l & t.childLanes) === 0)
      if (e !== null) {
        if (pa(
          e,
          t,
          l,
          !1
        ), (l & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(c(153));
    if (t.child !== null) {
      for (e = t.child, l = xl(e, e.pendingProps), t.child = l, l.return = t; e.sibling !== null; )
        e = e.sibling, l = l.sibling = xl(e, e.pendingProps), l.return = t;
      l.sibling = null;
    }
    return t.child;
  }
  function Lu(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Pi(e)));
  }
  function xb(e, t, l) {
    switch (t.tag) {
      case 3:
        Ti(t, t.stateNode.containerInfo), Vl(t, Ze, e.memoizedState.cache), ba();
        break;
      case 27:
      case 5:
        hr(t);
        break;
      case 4:
        Ti(t, t.stateNode.containerInfo);
        break;
      case 10:
        Vl(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, du(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Zl(t), t.flags |= 128, null;
          a = pa(
            e,
            t,
            l,
            !1
          );
          var n = t.child.childLanes;
          return a || (l & n) !== 0 ? Yd(e, t, l) : (Zl(t), e = Tl(
            e,
            t,
            l
          ), e !== null ? e.sibling : null);
        }
        Zl(t);
        break;
      case 19:
        if (t.flags & 128)
          return Vu(
            e,
            t,
            l
          );
        if (n = (e.flags & 128) !== 0, a = (l & t.childLanes) !== 0, a || (pa(
          e,
          t,
          l,
          !1
        ), a = (l & t.childLanes) !== 0), n) {
          if (a)
            return Vu(
              e,
              t,
              l
            );
          t.flags |= 128;
        }
        if (n = t.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Wn(t, rt.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, Hd(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        Vl(t, Ze, e.memoizedState.cache);
    }
    return Tl(e, t, l);
  }
  function Zd(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        Je = !0;
      else {
        if (!Lu(e, l) && (t.flags & 128) === 0)
          return Je = !1, xb(
            e,
            t,
            l
          );
        Je = (e.flags & 131072) !== 0;
      }
    else
      Je = !1, me && (t.flags & 1048576) !== 0 && Nf(t, Yn, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = Sa(t.elementType), t.type = e, typeof e == "function")
            Jr(e) ? (a = Ta(e, a), t.tag = 1, t = Vd(
              null,
              t,
              e,
              a,
              l
            )) : (t.tag = 0, t = Du(
              null,
              t,
              e,
              a,
              l
            ));
          else {
            if (e != null) {
              var n = e.$$typeof;
              if (n === M) {
                t.tag = 11, t = Rd(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              } else if (n === ze) {
                t.tag = 14, t = Dd(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              } else if (n === re) {
                t.tag = 10, t.type = e, t = Qd(
                  null,
                  t,
                  l
                );
                break e;
              }
            }
            throw t = ee(e) || e, Error(c(306, t, ""));
          }
        }
        return t;
      case 0:
        return Du(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 1:
        return a = t.type, n = Ta(
          a,
          t.pendingProps
        ), Vd(
          e,
          t,
          a,
          n,
          l
        );
      case 3:
        e: {
          if (Ti(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(c(387));
          a = t.pendingProps;
          var i = t.memoizedState;
          n = i.element, ru(e, t), Fn(t, a, null, l);
          var o = t.memoizedState;
          if (a = o.cache, Vl(t, Ze, a), a !== i.cache && tu(
            t,
            [Ze],
            l,
            !0
          ), $n(), a = o.element, i.isDehydrated)
            if (i = {
              element: a,
              isDehydrated: !1,
              cache: o.cache
            }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
              t = Ld(
                e,
                t,
                a,
                l
              );
              break e;
            } else if (a !== n) {
              n = Vt(
                Error(c(424)),
                t
              ), Gn(n), t = Ld(
                e,
                t,
                a,
                l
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
              for (Be = Qt(e.firstChild), Pe = t, me = !0, Bl = null, Gt = !0, l = Hf(
                t,
                null,
                a,
                l
              ), t.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
            }
          else {
            if (ba(), a === n) {
              t = Tl(
                e,
                t,
                l
              );
              break e;
            }
            Fe(e, t, a, l);
          }
          t = t.child;
        }
        return t;
      case 26:
        return nn(e, t), e === null ? (l = v0(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = l : me || (t.stateNode = Fm(
          t.type,
          t.pendingProps,
          Ml.current,
          t
        )) : t.memoizedState = v0(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return hr(t), e === null && me && (a = t.stateNode = m0(
          t.type,
          t.pendingProps,
          Ml.current
        ), Pe = t, Gt = !0, n = Be, ta(t.type) ? (ks = n, Be = Qt(a.firstChild)) : Be = n), Fe(
          e,
          t,
          t.pendingProps.children,
          l
        ), nn(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && me && ((n = a = Be) && (a = hv(
          a,
          t.type,
          t.pendingProps,
          Gt
        ), a !== null ? (t.stateNode = a, Pe = t, Be = Qt(a.firstChild), Gt = !1, n = !0) : n = !1), n || ql(t)), hr(t), n = t.type, i = t.pendingProps, o = e !== null ? e.memoizedProps : null, a = i.children, Es(n, i) ? a = null : o !== null && Es(n, o) && (t.flags |= 32), t.memoizedState !== null && (n = gu(
          e,
          t,
          sb,
          null,
          null,
          l
        ), Nn._currentValue = n), nn(e, t), Fe(e, t, a, l), t.child;
      case 6:
        return e === null && me && ((e = l = Be) && (l = gv(
          l,
          t.pendingProps,
          Gt
        ), l !== null ? (t.stateNode = l, Pe = t, Be = null, e = !0) : e = !1), e || ql(t)), null;
      case 13:
        return Yd(e, t, l);
      case 4:
        return Ti(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = _a(
          t,
          null,
          a,
          l
        ) : Fe(e, t, a, l), t.child;
      case 11:
        return Rd(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 7:
        return a = t.pendingProps, nn(e, t), Fe(e, t, a, l), t.child;
      case 8:
        return Fe(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 12:
        return Fe(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 10:
        return Qd(e, t, l);
      case 9:
        return n = t.type._context, a = t.pendingProps.children, ya(t), n = it(n), a = a(n), t.flags |= 1, Fe(e, t, a, l), t.child;
      case 14:
        return Dd(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 15:
        return Ud(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 19:
        return Vu(e, t, l);
      case 31:
        return pb(e, t, l);
      case 22:
        return Hd(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        return ya(t), a = it(Ze), e === null ? (n = nu(), n === null && (n = Ue, i = lu(), n.pooledCache = i, i.refCount++, i !== null && (n.pooledCacheLanes |= l), n = i), t.memoizedState = { parent: a, cache: n }, ou(t), Vl(t, Ze, n)) : ((e.lanes & l) !== 0 && (ru(e, t), Fn(t, null, null, l), $n()), n = e.memoizedState, i = t.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, t.memoizedState = n, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = n), Vl(t, Ze, a)) : (a = i.cache, Vl(t, Ze, a), a !== n.cache && tu(
          t,
          [Ze],
          l,
          !0
        ))), Fe(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : me && Fi(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : nn(e, t), Fe(e, t, a.children, l), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(c(156, t.tag));
  }
  function Cl(e) {
    e.flags |= 4;
  }
  function Yu(e, t, l, a, n) {
    var i;
    if ((i = (e.mode & 32) !== 0) && (i = l === null ? w0(t, a) : w0(t, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), i) {
      if (e.flags |= 16777216, (n & 335544128) === n)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Cm()) e.flags |= 8192;
        else
          throw Na = ao, iu;
    } else e.flags &= -16777217;
  }
  function Kd(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !S0(t))
      if (Cm()) e.flags |= 8192;
      else
        throw Na = ao, iu;
  }
  function No(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? xc() : 536870912, e.lanes |= t, cn |= t);
  }
  function li(e, t) {
    if (!me)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var l = e.tail, a = null; l !== null; )
            l.alternate !== null && (a = l), l = l.sibling;
          a === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (t = e.tail, l = null; t !== null; )
            t.alternate !== null && (l = t), t = t.sibling;
          l === null ? e.tail = null : l.sibling = null;
      }
  }
  function qe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, l = 0, a = 0;
    if (t)
      for (var n = e.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags & 1206910976, a |= n.flags & 1206910976, n.return = e, n = n.sibling;
    else
      for (n = e.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = e, n = n.sibling;
    return e.subtreeFlags |= a, e.childLanes = l, t;
  }
  function wb(e, t, l) {
    var a = t.pendingProps;
    switch (Wr(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return qe(t), null;
      case 1:
        return qe(t), null;
      case 3:
        return l = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Nl(Ze), Ua(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (Wa(t) ? Cl(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Pr())), qe(t), null;
      case 26:
        var n = t.type, i = t.memoizedState;
        return e === null ? (Cl(t), i !== null ? (qe(t), Kd(t, i)) : (qe(t), Yu(
          t,
          n,
          null,
          a,
          l
        ))) : i ? i !== e.memoizedState ? (Cl(t), qe(t), Kd(t, i)) : (qe(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && Cl(t), qe(t), Yu(
          t,
          n,
          e,
          a,
          l
        )), null;
      case 27:
        if (Ci(t), l = Ml.current, n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Cl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(c(166));
            return qe(t), t.subtreeFlags &= -33554433, null;
          }
          e = tl.current, Wa(t) ? zf(t) : (e = m0(n, a, l), t.stateNode = e, Cl(t));
        }
        return qe(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (Ci(t), n = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Cl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(c(166));
            return qe(t), t.subtreeFlags &= -33554433, null;
          }
          if (i = tl.current, Wa(t))
            zf(t);
          else {
            var o = mi(
              Ml.current
            );
            switch (i) {
              case 1:
                i = o.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                i = o.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    i = o.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    i = o.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    i = o.createElement("div"), i.innerHTML = "<script><\/script>", i = i.removeChild(
                      i.firstChild
                    );
                    break;
                  case "select":
                    i = typeof a.is == "string" ? o.createElement("select", {
                      is: a.is
                    }) : o.createElement("select"), a.multiple ? i.multiple = !0 : a.size && (i.size = a.size);
                    break;
                  default:
                    i = typeof a.is == "string" ? o.createElement(n, { is: a.is }) : o.createElement(n);
                }
            }
            i[nt] = t, i[yt] = a;
            e: for (o = t.child; o !== null; ) {
              if (o.tag === 5 || o.tag === 6)
                i.appendChild(o.stateNode);
              else if (o.tag !== 4 && o.tag !== 27 && o.child !== null) {
                o.child.return = o, o = o.child;
                continue;
              }
              if (o === t) break e;
              for (; o.sibling === null; ) {
                if (o.return === null || o.return === t)
                  break e;
                o = o.return;
              }
              o.sibling.return = o.return, o = o.sibling;
            }
            t.stateNode = i;
            e: switch (st(i, n, a), n) {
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
            a && Cl(t);
          }
        }
        return qe(t), t.subtreeFlags &= -33554433, Yu(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          l
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== a && Cl(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(c(166));
          if (e = Ml.current, Wa(t)) {
            if (e = t.stateNode, l = t.memoizedProps, a = null, n = Pe, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            e[nt] = t, e = !!(e.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || Zm(e.nodeValue, l)), e || ql(t, !0);
          } else
            e = mi(e).createTextNode(
              a
            ), e[nt] = t, t.stateNode = e;
        }
        return qe(t), null;
      case 31:
        if (l = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = Wa(t), l !== null) {
            if (e === null) {
              if (!a) throw Error(c(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(c(557));
              e[nt] = t;
            } else
              ba(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            qe(t), e = !1;
          } else
            l = Pr(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), e = !0;
          if (!e)
            return t.flags & 256 ? (Ot(t), t) : (Ot(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(c(558));
        }
        return qe(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (n = Wa(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!n) throw Error(c(318));
              if (n = t.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(c(317));
              n[nt] = t;
            } else
              ba(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            qe(t), n = !1;
          } else
            n = Pr(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return t.flags & 256 ? (Ot(t), t) : (Ot(t), null);
        }
        return Ot(t), (t.flags & 128) !== 0 ? (t.lanes = l, t) : (l = a !== null, e = e !== null && e.memoizedState !== null, l && (a = t.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), i = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (i = a.memoizedState.cachePool.pool), i !== n && (a.flags |= 2048)), l !== e && l && (t.child.flags |= 8192), No(t, t.updateQueue), qe(t), null);
      case 4:
        return Ua(), e === null && Ns(t.stateNode.containerInfo), t.flags |= 67108864, qe(t), null;
      case 10:
        return Nl(t.type), qe(t), null;
      case 19:
        if (mu(t), a = t.memoizedState, a === null) return qe(t), null;
        if (n = (t.flags & 128) !== 0, i = a.rendering, i === null)
          if (n) li(a, !1);
          else {
            if (Xe !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (i = ro(e), i !== null) {
                  for (t.flags |= 128, li(a, !1), e = i.updateQueue, t.updateQueue = e, No(t, e), t.subtreeFlags = 0, e = l, l = t.child; l !== null; )
                    xf(l, e), l = l.sibling;
                  return Wn(
                    t,
                    rt.current & 1 | 2
                  ), me && wl(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && Tt() > Uo && (t.flags |= 128, n = !0, li(a, !1), t.lanes = 4194304);
          }
        else {
          if (!n)
            if (e = ro(i), e !== null) {
              if (t.flags |= 128, n = !0, e = e.updateQueue, t.updateQueue = e, No(t, e), li(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !i.alternate && !me)
                return qe(t), null;
            } else
              2 * Tt() - a.renderingStartTime > Uo && l !== 536870912 && (t.flags |= 128, n = !0, li(a, !1), t.lanes = 4194304);
          a.isBackwards ? (i.sibling = t.child, t.child = i) : (e = a.last, e !== null ? e.sibling = i : t.child = i, a.last = i);
        }
        if (a.tail !== null) {
          e = a.tail;
          e: {
            for (l = e; l !== null; ) {
              if (l.alternate !== null) {
                l = !1;
                break e;
              }
              l = l.sibling;
            }
            l = !0;
          }
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = Tt(), e.sibling = null, i = rt.current, i = n ? i & 1 | 2 : i & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || me ? Wn(t, i) : (l = i, ke(ot, t), ke(rt, l), dt === null && (dt = t)), me && wl(t, a.treeForkCount), e;
        }
        return qe(t), null;
      case 22:
      case 23:
        return Ot(t), fu(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (l & 536870912) !== 0 && (t.flags & 128) === 0 && (qe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : qe(t), l = t.updateQueue, l !== null && No(t, l.retryQueue), l = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== l && (t.flags |= 2048), e !== null && at(wa), null;
      case 24:
        return l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), Nl(Ze), qe(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, qe(t), null;
    }
    throw Error(c(156, t.tag));
  }
  function Sb(e, t) {
    switch (Wr(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Nl(Ze), Ua(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Ci(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Ot(t), t.alternate === null)
            throw Error(c(340));
          ba();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Ot(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(c(340));
          ba();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return mu(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Ua(), null;
      case 10:
        return Nl(t.type), null;
      case 22:
      case 23:
        return Ot(t), fu(), e !== null && at(wa), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Nl(Ze), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Jd(e, t) {
    switch (Wr(t), t.tag) {
      case 3:
        Nl(Ze), Ua();
        break;
      case 26:
      case 27:
      case 5:
        Ci(t);
        break;
      case 4:
        Ua();
        break;
      case 31:
        t.memoizedState !== null && Ot(t);
        break;
      case 13:
        Ot(t);
        break;
      case 19:
        mu(t);
        break;
      case 10:
        Nl(t.type);
        break;
      case 22:
      case 23:
        Ot(t), fu(), e !== null && at(wa);
        break;
      case 24:
        Nl(Ze);
    }
  }
  function ai(e, t) {
    try {
      var l = t.updateQueue, a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & e) === e) {
            a = void 0;
            var i = l.create, o = l.inst;
            a = i(), o.destroy = a;
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (s) {
      Me(t, t.return, s);
    }
  }
  function Jl(e, t, l) {
    try {
      var a = t.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var i = n.next;
        a = i;
        do {
          if ((a.tag & e) === e) {
            var o = a.inst, s = o.destroy;
            if (s !== void 0) {
              o.destroy = void 0, n = t;
              var m = l, w = s;
              try {
                w();
              } catch (T) {
                Me(
                  n,
                  m,
                  T
                );
              }
            }
          }
          a = a.next;
        } while (a !== i);
      }
    } catch (T) {
      Me(t, t.return, T);
    }
  }
  function $d(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        Bf(t, l);
      } catch (a) {
        Me(e, e.return, a);
      }
    }
  }
  function Fd(e, t, l) {
    l.props = Ta(
      e.type,
      e.memoizedProps
    ), l.state = e.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      Me(e, t, a);
    }
  }
  function il(e, t) {
    try {
      var l = e.ref;
      if (l !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var a = e.stateNode;
            break;
          case 30:
            var n = e.stateNode, i = pl(e.memoizedProps, n);
            (n.ref === null || n.ref.name !== i) && (n.ref = a0(i)), a = n.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var o = new Ht(e);
              h(
                e.child,
                !1,
                dv,
                o,
                void 0,
                void 0
              ), e.stateNode = o;
            }
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof l == "function" ? e.refCleanup = l(a) : l.current = a;
      }
    } catch (s) {
      Me(e, t, s);
    }
  }
  function ut(e, t) {
    var l = e.ref, a = e.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          Me(e, t, n);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          Me(e, t, n);
        }
      else l.current = null;
  }
  function _o(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var l = 0; l < t.length; l++)
        s0(
          e.stateNode,
          t[l]
        );
  }
  function Wd(e) {
    for (var t = e.return; t !== null && (Xu(t) && s0(e.stateNode, t.stateNode), !Gu(t)); )
      t = t.return;
  }
  function ni(e) {
    for (var t = e.return; t !== null && (Xu(t) && mv(e.stateNode, t.stateNode), !Gu(t)); )
      t = t.return;
  }
  function Gu(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Xu(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function Qu(e) {
    var t = e.type, l = e.memoizedProps, a = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && a.focus();
          break e;
        case "img":
          l.src ? a.src = l.src : l.srcSet && (a.srcset = l.srcSet);
      }
    } catch (n) {
      Me(e, e.return, n);
    }
  }
  function Zu(e, t, l) {
    try {
      var a = e.stateNode;
      Jb(a, e.type, l, t), a[yt] = t;
    } catch (n) {
      Me(e, e.return, n);
    }
  }
  function Id(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && ta(e.type) || e.tag === 4;
  }
  function Ku(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Id(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && ta(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Ju(e, t, l, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      n = e.stateNode, t ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, t) : (t = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, t.appendChild(n), l = l._reactRootContainer, l != null || t.onclick !== null || (t.onclick = ll)), _o(e, a), Ee = !0;
    else if (n !== 4 && (n === 27 && (_o(e, a), a = null, ta(e.type) && (l = e.stateNode, t = null)), e = e.child, e !== null))
      for (Ju(
        e,
        t,
        l,
        a
      ), e = e.sibling; e !== null; )
        Ju(
          e,
          t,
          l,
          a
        ), e = e.sibling;
  }
  function zo(e, t, l, a) {
    var n = e.tag;
    if (n === 5 || n === 6)
      n = e.stateNode, t ? l.insertBefore(n, t) : l.appendChild(n), _o(e, a), Ee = !0;
    else if (n !== 4 && (n === 27 && (_o(e, a), a = null, ta(e.type) && (l = e.stateNode)), e = e.child, e !== null))
      for (zo(
        e,
        t,
        l,
        a
      ), e = e.sibling; e !== null; )
        zo(
          e,
          t,
          l,
          a
        ), e = e.sibling;
  }
  function Pd(e) {
    var t = e.stateNode, l = e.memoizedProps;
    try {
      for (var a = e.type, n = t.attributes; n.length; )
        t.removeAttributeNode(n[0]);
      st(t, a, l), t[nt] = e, t[yt] = l;
    } catch (i) {
      Me(e, e.return, i);
    }
  }
  var To = !1, Mt = null;
  function em(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (To = !0);
  }
  var ol = null;
  function tm() {
    var e = ol;
    return ol = null, e;
  }
  var wt = 0;
  function on(e, t, l, a, n) {
    return wt = 0, lm(
      e.child,
      t,
      l,
      a,
      n
    );
  }
  function lm(e, t, l, a, n) {
    for (var i = !1; e !== null; ) {
      if (e.tag === 5) {
        var o = e.stateNode;
        if (a !== null) {
          var s = Os(o);
          a.push(s), s.view && (i = !0);
        } else
          i || Os(o).view && (i = !0);
        To = !0, t0(
          o,
          wt === 0 ? t : t + "_" + wt,
          l
        ), wt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && n || lm(
        e.child,
        t,
        l,
        a,
        n
      ) && (i = !0));
      e = e.sibling;
    }
    return i;
  }
  function rl(e, t) {
    for (; e !== null; )
      e.tag === 5 ? l0(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || rl(
        e.child,
        t
      )), e = e.sibling;
  }
  function Co(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (Co(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(c(544));
          var l = t.name;
          t = yl(t.default, t.share), t !== "none" && (on(
            e,
            l,
            t,
            null,
            !1
          ) || rl(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function $u(e, t) {
    if (e.tag === 30) {
      var l = e.stateNode, a = e.memoizedProps, n = pl(a, l), i = yl(
        a.default,
        l.paired ? a.share : a.enter
      );
      i !== "none" ? on(e, n, i, null, !1) ? (Co(e), l.paired || t || hn(e, a.onEnter)) : rl(e.child, !1) : Co(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        $u(e, t), e = e.sibling;
    else Co(e);
  }
  function Fu(e) {
    if (Mt !== null && Mt.size !== 0) {
      var t = Mt;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var l = e.memoizedProps, a = l.name;
              if (a != null && a !== "auto") {
                var n = t.get(a);
                if (n !== void 0) {
                  var i = yl(
                    l.default,
                    l.share
                  );
                  if (i !== "none" && (on(
                    e,
                    a,
                    i,
                    null,
                    !1
                  ) ? (i = e.stateNode, n.paired = i, i.paired = n, hn(e, l.onShare)) : rl(e.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            Fu(e);
          }
          e = e.sibling;
        }
    }
  }
  function Wu(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, l = pl(t, e.stateNode), a = Mt !== null ? Mt.get(l) : void 0, n = yl(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      n !== "none" && (on(e, l, n, null, !1) ? a !== void 0 ? (n = e.stateNode, a.paired = n, n.paired = a, Mt.delete(l), hn(e, t.onShare)) : hn(e, t.onExit) : rl(e.child, !1)), Mt !== null && Fu(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Wu(e), e = e.sibling;
    else
      Mt !== null && Fu(e);
  }
  function am(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, l = pl(t, e.stateNode);
        t = yl(t.default, t.update), e.flags &= -5, t !== "none" && on(
          e,
          l,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && am(e);
      e = e.sibling;
    }
  }
  function Iu(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, rl(e.child, !1));
          }
          Iu(e);
        }
        e = e.sibling;
      }
  }
  function Eo(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, rl(e.child, !1), Iu(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Eo(e), e = e.sibling;
    else Iu(e);
  }
  function nm(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? rl(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && nm(e), e = e.sibling;
  }
  function Pu(e, t, l, a, n, i, o) {
    for (var s = !1; t !== null; ) {
      if (t.tag === 5) {
        var m = t.stateNode;
        if (i !== null && wt < i.length) {
          var w = i[wt], T = Os(m);
          (w.view || T.view) && (s = !0);
          var O;
          if (O = (e.flags & 4) === 0)
            if (T.clip) O = !0;
            else {
              O = w.rect;
              var v = T.rect;
              O = O.y !== v.y || O.x !== v.x || O.height !== v.height || O.width !== v.width;
            }
          O && (e.flags |= 4), T.abs ? T = !w.abs : (w = w.rect, T = T.rect, T = w.height !== T.height || w.width !== T.width), T && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && t0(
          m,
          wt === 0 ? l : l + "_" + wt,
          n
        ), s && (e.flags & 4) !== 0 || (ol === null && (ol = []), ol.push(
          m,
          wt === 0 ? a : a + "_" + wt,
          t.memoizedProps
        )), wt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : Pu(
        e,
        t.child,
        l,
        a,
        n,
        i,
        o
      ) && (s = !0));
      t = t.sibling;
    }
    return s;
  }
  function im(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var l = e.memoizedProps, a = e.stateNode, n = pl(l, a), i = yl(l.default, l.update), o;
        o = e.memoizedState, e.memoizedState = null, a = e;
        var s = e.child;
        wt = 0, n = Pu(
          a,
          s,
          n,
          n,
          i,
          o,
          !1
        ), (e.flags & 4) !== 0 && n && hn(e, l.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && im(e);
      e = e.sibling;
    }
  }
  var et = !1, Ae = !1, ul = !1, es = !1, om = typeof WeakSet == "function" ? WeakSet : Set, tt = null, sl = !1, ii = !1, jo = !1, ts = !1;
  function Nb(e, t, l) {
    if (e = e.containerInfo, Ts = _n, e = cf(e), Lr(e)) {
      if ("selectionStart" in e)
        var a = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          a = (a = e.ownerDocument) && a.defaultView || window;
          var n = a.getSelection && a.getSelection();
          if (n && n.rangeCount !== 0) {
            a = n.anchorNode;
            var i = n.anchorOffset, o = n.focusNode;
            n = n.focusOffset;
            try {
              a.nodeType, o.nodeType;
            } catch {
              a = null;
              break e;
            }
            var s = 0, m = -1, w = -1, T = 0, O = 0, v = e, z = null;
            t: for (; ; ) {
              for (var B; v !== a || i !== 0 && v.nodeType !== 3 || (m = s + i), v !== o || n !== 0 && v.nodeType !== 3 || (w = s + n), v.nodeType === 3 && (s += v.nodeValue.length), (B = v.firstChild) !== null; )
                z = v, v = B;
              for (; ; ) {
                if (v === e) break t;
                if (z === a && ++T === i && (m = s), z === o && ++O === n && (w = s), (B = v.nextSibling) !== null) break;
                v = z, z = v.parentNode;
              }
              v = B;
            }
            a = m === -1 || w === -1 ? null : { start: m, end: w };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Cs = { focusedElem: e, selectionRange: a }, _n = !1, l = (l & 335544064) === l, tt = t, t = l ? 9270 : 1024; tt !== null; ) {
      if (e = tt, l && (a = e.deletions, a !== null))
        for (i = 0; i < a.length; i++)
          l && Wu(a[i]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        l && em(e), Ao(l);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && Wu(a), Ao(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && em(e), Ao(l);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & t) !== 0 && a !== null ? (a.return = e, tt = a) : (l && am(e), Ao(l));
      }
    }
    Mt = null;
  }
  function Ao(e) {
    for (; tt !== null; ) {
      var t = tt, l = e, a = t.alternate, n = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && a !== null) {
            l = void 0, n = a.memoizedProps, a = a.memoizedState;
            var i = t.stateNode;
            try {
              var o = Ta(
                t.type,
                n
              );
              l = i.getSnapshotBeforeUpdate(
                o,
                a
              ), i.__reactInternalSnapshotBeforeUpdate = l;
            } catch (s) {
              Me(t, t.return, s);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, l = a.nodeType, l === 9)
              Ds(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Ds(a);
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
          l && a !== null && (l = pl(
            a.memoizedProps,
            a.stateNode
          ), n = t.memoizedProps, n = yl(n.default, n.update), n !== "none" && on(
            a,
            l,
            n,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((n & 1024) !== 0) throw Error(c(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, tt = a;
        break;
      }
      tt = t.return;
    }
  }
  function rm(e, t, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        cl(e, l), a & 4 && ai(5, l);
        break;
      case 1:
        if (cl(e, l), a & 4)
          if (e = l.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (o) {
              Me(l, l.return, o);
            }
          else {
            var n = Ta(
              l.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                n,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (o) {
              Me(
                l,
                l.return,
                o
              );
            }
          }
        a & 64 && $d(l), a & 512 && il(l, l.return);
        break;
      case 3:
        if (cl(e, l), a & 64 && (e = l.updateQueue, e !== null)) {
          if (t = null, l.child !== null)
            switch (l.child.tag) {
              case 27:
              case 5:
                t = l.child.stateNode;
                break;
              case 1:
                t = l.child.stateNode;
            }
          try {
            Bf(e, t);
          } catch (o) {
            Me(l, l.return, o);
          }
        }
        break;
      case 27:
        t === null && a & 4 && Pd(l);
      case 26:
      case 5:
        cl(e, l), t === null && a & 4 && Qu(l), a & 512 && il(l, l.return);
        break;
      case 12:
        cl(e, l);
        break;
      case 31:
        cl(e, l), a & 4 && fm(e, l);
        break;
      case 13:
        cl(e, l), a & 4 && dm(e, l), a & 64 && (e = l.memoizedState, e !== null && (e = e.dehydrated, e !== null && (l = Ub.bind(
          null,
          l
        ), bv(e, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || et, !a) {
          var i = t !== null && t.memoizedState !== null || Ae;
          t = et, n = Ae, et = a, (Ae = i) && !n ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), Ft(
            e,
            l,
            a
          )) : cl(e, l), et = t, Ae = n;
        }
        break;
      case 30:
        cl(e, l), a & 512 && il(l, l.return);
        break;
      case 7:
        a & 512 && il(l, l.return);
      default:
        cl(e, l);
    }
  }
  function ls(e, t) {
    for (e = e.child; e !== null; )
      um(e, t), e = e.sibling;
  }
  function um(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var l = e.stateNode;
          if (t) {
            var a = l.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var n = e.stateNode, i = e.memoizedProps.style, o = i != null && i.hasOwnProperty("display") ? i.display : null;
            n.style.display = o == null || typeof o == "boolean" ? "" : ("" + o).trim();
          }
        } catch (m) {
          Me(e, e.return, m);
        }
        as(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, Ee = !0;
        } catch (m) {
          Me(e, e.return, m);
        }
        break;
      case 18:
        try {
          var s = e.stateNode;
          t ? e0(s, !0) : e0(e.stateNode, !1);
        } catch (m) {
          Me(e, e.return, m);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && ls(e, t);
        break;
      default:
        ls(e, t);
    }
  }
  function as(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var l = e, a = t;
          switch (l.tag) {
            case 4:
              um(l, a);
              break e;
            case 22:
              l.memoizedState === null && as(l, a);
              break e;
            default:
              as(l, a);
          }
        }
        e = e.sibling;
      }
  }
  function sm(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, sm(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Di(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Le = null, St = !1;
  function Jt(e, t, l) {
    for (l = l.child; l !== null; )
      cm(e, t, l), l = l.sibling;
  }
  function cm(e, t, l) {
    if (Ct && typeof Ct.onCommitFiberUnmount == "function")
      try {
        Ct.onCommitFiberUnmount(En, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Ae || ut(l, t), Jt(
          e,
          t,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !Ae && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Ae || ut(l, t), ni(l);
        var a = Le, n = St;
        ta(l.type) && (Le = l.stateNode, St = !1), Jt(
          e,
          t,
          l
        ), h0(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Le = a, St = n;
        break;
      case 5:
        Ae || ut(l, t), ni(l);
      case 6:
        if (l.tag === 6 && ni(l), a = Le, n = St, Le = null, Jt(
          e,
          t,
          l
        ), Le = a, St = n, Le !== null)
          if (St)
            try {
              (Le.nodeType === 9 ? Le.body : Le.nodeName === "HTML" ? Le.ownerDocument.body : Le).removeChild(l.stateNode), Ee = !0;
            } catch (i) {
              Me(
                l,
                t,
                i
              );
            }
          else
            try {
              Le.removeChild(l.stateNode), Ee = !0;
            } catch (i) {
              Me(
                l,
                t,
                i
              );
            }
        break;
      case 18:
        Le !== null && (St ? (e = Le, Pm(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          l.stateNode
        ), zn(e)) : Pm(Le, l.stateNode));
        break;
      case 4:
        a = Le, n = St, Le = l.stateNode.containerInfo, St = !0, Jt(
          e,
          t,
          l
        ), Le = a, St = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Jl(2, l, t), Ae || Jl(4, l, t), Jt(
          e,
          t,
          l
        );
        break;
      case 1:
        Ae || (ut(l, t), a = l.stateNode, typeof a.componentWillUnmount == "function" && Fd(
          l,
          t,
          a
        )), Jt(
          e,
          t,
          l
        );
        break;
      case 21:
        Jt(
          e,
          t,
          l
        );
        break;
      case 22:
        Ae = (a = Ae) || l.memoizedState !== null, Jt(
          e,
          t,
          l
        ), Ae = a;
        break;
      case 30:
        ut(l, t), Jt(
          e,
          t,
          l
        );
        break;
      case 7:
        Ae || ut(l, t), Jt(
          e,
          t,
          l
        );
        break;
      default:
        Jt(
          e,
          t,
          l
        );
    }
  }
  function fm(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        zn(e);
      } catch (l) {
        Me(t, t.return, l);
      }
    }
  }
  function dm(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        zn(e);
      } catch (l) {
        Me(t, t.return, l);
      }
  }
  function _b(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new om()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new om()), t;
      default:
        throw Error(c(435, e.tag));
    }
  }
  function Oo(e, t) {
    var l = _b(e);
    t.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = Hb.bind(null, e, a);
        a.then(n, n);
      }
    });
  }
  function bt(e, t, l) {
    var a = t.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var i = a[n], o = e, s = t, m = s;
        e: for (; m !== null; ) {
          switch (m.tag) {
            case 27:
              if (ta(m.type)) {
                Le = m.stateNode, St = !1;
                break e;
              }
              break;
            case 5:
              Le = m.stateNode, St = !1;
              break e;
            case 3:
            case 4:
              Le = m.stateNode.containerInfo, St = !0;
              break e;
          }
          m = m.return;
        }
        if (Le === null) throw Error(c(160));
        cm(o, s, i), Le = null, St = !1, o = i.alternate, o !== null && (o.return = null), i.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        mm(t, e, l), t = t.sibling;
  }
  var $t = null;
  function mm(e, t, l) {
    var a = e.alternate, n = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (n & 4 && (a = e.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var i = 0; i < a.length; i++) {
            var o = a[i];
            o.ref.impl = o.nextImpl;
          }
        bt(t, e, l), vt(e), n & 4 && (Jl(3, e, e.return), ai(3, e), Jl(5, e, e.return));
        break;
      case 1:
        bt(t, e, l), vt(e), n & 512 && (Ae || a === null || ut(a, a.return)), n & 64 && et && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (l = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = l === null ? t : l.concat(t))));
        break;
      case 26:
        if (i = $t, bt(t, e, l), vt(e), n & 512 && (Ae || a === null || ut(a, a.return)), n & 4)
          if (n = a !== null ? a.memoizedState : null, l = e.memoizedState, a === null)
            if (l === null)
              if (e.stateNode === null)
                if (et)
                  e.stateNode = Fm(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, l = e.memoizedProps, n = i.ownerDocument || i;
                    t: switch (t) {
                      case "title":
                        a = n.getElementsByTagName("title")[0], (!a || a[On] || a[nt] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(t), n.head.insertBefore(
                          a,
                          n.querySelector("head > title")
                        )), st(a, t, l), a[nt] = e, Ie(a), t = a;
                        break e;
                      case "link":
                        if (i = x0(
                          "link",
                          "href",
                          n
                        ).get(t + (l.href || ""))) {
                          for (o = 0; o < i.length; o++)
                            if (a = i[o], a.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && a.getAttribute("rel") === (l.rel == null ? null : l.rel) && a.getAttribute("title") === (l.title == null ? null : l.title) && a.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              i.splice(o, 1);
                              break t;
                            }
                        }
                        a = n.createElement(t), st(a, t, l), n.head.appendChild(a);
                        break;
                      case "meta":
                        if (i = x0(
                          "meta",
                          "content",
                          n
                        ).get(t + (l.content || ""))) {
                          for (o = 0; o < i.length; o++)
                            if (a = i[o], a.getAttribute("content") === (l.content == null ? null : "" + l.content) && a.getAttribute("name") === (l.name == null ? null : l.name) && a.getAttribute("property") === (l.property == null ? null : l.property) && a.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && a.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              i.splice(o, 1);
                              break t;
                            }
                        }
                        a = n.createElement(t), st(a, t, l), n.head.appendChild(a);
                        break;
                      default:
                        throw Error(c(468, t));
                    }
                    a[nt] = e, Ie(a), t = a;
                  }
                  e.stateNode = t;
                }
              else
                et || Ls(i, e.type, e.stateNode);
            else
              e.stateNode = y0(
                i,
                l,
                e.memoizedProps
              );
          else
            n !== l ? (n === null ? (t = a.stateNode, t === null || Ae || t.parentNode.removeChild(t)) : n.count--, l === null ? et || Ls(i, e.type, e.stateNode) : y0(i, l, e.memoizedProps)) : l === null && e.stateNode !== null && Zu(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        bt(t, e, l), vt(e), n & 512 && (Ae || a === null || ut(a, a.return)), a !== null && n & 4 && Zu(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (i = ul, ul = !1, bt(t, e, l), ul = i, vt(e), n & 512 && (Ae || a === null || ut(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            La(t, ""), Ee = !0;
          } catch (T) {
            Me(e, e.return, T);
          }
        }
        n & 4 && e.stateNode != null && (t = e.memoizedProps, Zu(
          e,
          t,
          a !== null ? a.memoizedProps : t
        )), n & 1024 && (es = !0);
        break;
      case 6:
        if (bt(t, e, l), vt(e), n & 4) {
          if (e.stateNode === null)
            throw Error(c(162));
          t = e.memoizedProps, l = e.stateNode;
          try {
            l.nodeValue = t, Ee = !0;
          } catch (T) {
            Me(e, e.return, T);
          }
        }
        break;
      case 3:
        if (Ee = !1, Zo = null, i = $t, $t = hi(t.containerInfo), bt(t, e, l), $t = i, vt(e), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            zn(t.containerInfo);
          } catch (T) {
            Me(e, e.return, T);
          }
        es && (es = !1, hm(e)), Ee = !1;
        break;
      case 4:
        n = ul, ul = et, a = Rc(), i = $t, $t = hi(
          e.stateNode.containerInfo
        ), bt(t, e, l), vt(e), $t = i, Ee && ii && (jo = !0), Ee = a, ul = n;
        break;
      case 12:
        bt(t, e, l), vt(e);
        break;
      case 31:
        bt(t, e, l), vt(e), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Oo(e, t)));
        break;
      case 13:
        bt(t, e, l), vt(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Do = Tt()), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Oo(e, t)));
        break;
      case 22:
        i = e.memoizedState !== null, o = a !== null && a.memoizedState !== null;
        var s = et, m = Ae, w = ul;
        et = s || i, ul = w || i, Ae = m || o, bt(t, e, l), Ae = m, ul = w, et = s, vt(e), n & 8192 && (t = e.stateNode, t._visibility = i ? t._visibility & -2 : t._visibility | 1, !i || a === null || o || et || Ae || (t = o || Ae, l = et, a = Ae, et = i || et, Ae = t, $l(e, 2), et = l, Ae = a), !i && ul || ls(e, i)), n & 4 && (t = e.updateQueue, t !== null && (l = t.retryQueue, l !== null && (t.retryQueue = null, Oo(e, l))));
        break;
      case 19:
        bt(t, e, l), vt(e), n & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Oo(e, t)));
        break;
      case 30:
        n & 512 && (Ae || a === null || ut(a, a.return)), n = Rc(), i = ii, o = (l & 335544064) === l, s = e.memoizedProps, ii = o && yl(
          s.default,
          s.update
        ) !== "none", bt(t, e, l), vt(e), o && a !== null && Ee && (e.flags |= 4), ii = i, Ee = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (Ae || a === null || ut(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        bt(t, e, l), vt(e);
    }
  }
  function vt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var l, a = e.return; a !== null; ) {
          if (Id(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = e.return; n !== null; ) {
          if (Xu(n)) {
            var i = n.stateNode;
            a === null ? a = [i] : a.push(i);
          }
          if (Gu(n)) break;
          n = n.return;
        }
        var o = a;
        if (l == null) throw Error(c(160));
        switch (l.tag) {
          case 27:
            var s = l.stateNode, m = Ku(e);
            zo(
              e,
              m,
              s,
              o
            );
            break;
          case 5:
            var w = l.stateNode;
            l.flags & 32 && (La(w, ""), l.flags &= -33);
            var T = Ku(e);
            zo(
              e,
              T,
              w,
              o
            );
            break;
          case 3:
          case 4:
            var O = l.stateNode.containerInfo, v = Ku(e);
            Ju(
              e,
              v,
              O,
              o
            );
            break;
          default:
            throw Error(c(161));
        }
      } catch (z) {
        Me(e, e.return, z);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function hm(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        hm(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, _n = !0, t.reset(), _n = !1), e = e.sibling;
      }
  }
  function rn(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        gm(t, e), t = t.sibling;
    else im(t);
  }
  function gm(e, t) {
    var l = e.alternate;
    if (l === null) $u(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (ts = sl = !1, tm(), rn(t, e), !sl && !jo) {
            if (e = ol, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                l = e[a];
                var n = e[a + 1];
                l0(l, e[a + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + n + ")"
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
            )), ts = !0;
          }
          ol = null;
          break;
        case 5:
          rn(t, e);
          break;
        case 4:
          a = sl, sl = !1, rn(t, e), sl && (jo = !0), sl = a;
          break;
        case 22:
          e.memoizedState === null && (l.memoizedState !== null ? $u(e, !1) : rn(t, e));
          break;
        case 30:
          a = sl, n = tm(), sl = !1, rn(t, e), sl && (e.flags |= 4);
          var i = e.memoizedProps, o = e.stateNode;
          t = pl(i, o), o = pl(l.memoizedProps, o);
          var s = yl(i.default, i.update);
          s === "none" ? t = !1 : (i = l.memoizedState, l.memoizedState = null, l = e.child, wt = 0, t = Pu(
            e,
            l,
            t,
            o,
            s,
            i,
            !0
          ), wt !== (i === null ? 0 : i.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (hn(
            e,
            e.memoizedProps.onUpdate
          ), ol = n) : n !== null && (n.push.apply(n, ol), ol = n), sl = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          rn(t, e);
      }
  }
  function cl(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        rm(e, t.alternate, t), t = t.sibling;
  }
  function $l(e, t) {
    for (e = e.child; e !== null; ) {
      var l = e, a = t;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Jl(4, l, l.return), $l(
            l,
            a
          );
          break;
        case 1:
          ut(l, l.return);
          var n = l.stateNode;
          typeof n.componentWillUnmount == "function" && Fd(
            l,
            l.return,
            n
          ), $l(
            l,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && h0(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          ut(l, l.return), l.tag !== 5 && l.tag !== 27 || ni(l), $l(
            l,
            a
          );
          break;
        case 6:
          ni(l);
          break;
        case 26:
          ut(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || Ae || n.parentNode.removeChild(n), $l(
            l,
            a
          );
          break;
        case 22:
          l.memoizedState === null && $l(
            l,
            a
          );
          break;
        case 30:
          ut(l, l.return), $l(
            l,
            a
          );
          break;
        case 7:
          ut(l, l.return);
        default:
          $l(
            l,
            a
          );
      }
      e = e.sibling;
    }
  }
  function Ft(e, t, l) {
    for (l = (t.subtreeFlags & 8772) !== 0 ? l : l & -2, t = t.child; t !== null; ) {
      var a = t.alternate, n = e, i = t, o = i.flags, s = (l & 1) !== 0;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Ft(
            n,
            i,
            l
          ), ai(4, i);
          break;
        case 1:
          if (Ft(
            n,
            i,
            l
          ), a = i, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (T) {
              Me(a, a.return, T);
            }
          if (a = i, n = a.updateQueue, n !== null) {
            var m = a.stateNode;
            try {
              var w = n.shared.hiddenCallbacks;
              if (w !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < w.length; n++)
                  kf(w[n], m);
            } catch (T) {
              Me(a, a.return, T);
            }
          }
          s && o & 64 && $d(i), il(i, i.return);
          break;
        case 27:
          (l & 2) !== 0 && Pd(i);
        case 5:
          i.tag !== 5 && i.tag !== 27 || Wd(i), Ft(
            n,
            i,
            l
          ), s && a === null && o & 4 && Qu(i), il(i, i.return);
          break;
        case 6:
          Wd(i);
          break;
        case 26:
          m = i.stateNode, i.memoizedState !== null || m === null || et || Ls(
            hi(m.ownerDocument),
            i.type,
            m
          ), Ft(
            n,
            i,
            l
          ), s && a === null && o & 4 && Qu(i), il(i, i.return);
          break;
        case 12:
          Ft(
            n,
            i,
            l
          );
          break;
        case 31:
          Ft(
            n,
            i,
            l
          ), s && o & 4 && fm(n, i);
          break;
        case 13:
          Ft(
            n,
            i,
            l
          ), s && o & 4 && dm(n, i);
          break;
        case 22:
          i.memoizedState === null && Ft(
            n,
            i,
            l
          ), il(i, i.return);
          break;
        case 30:
          Ft(
            n,
            i,
            l
          ), il(i, i.return);
          break;
        case 7:
          il(i, i.return);
        default:
          Ft(
            n,
            i,
            l
          );
      }
      t = t.sibling;
    }
  }
  function ns(e, t) {
    var l = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== l && (e != null && e.refCount++, l != null && Xn(l));
  }
  function is(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Xn(e));
  }
  function Xt(e, t, l, a) {
    var n = (l & 335544064) === l;
    if (t.subtreeFlags & (n ? 10262 : 10256))
      for (t = t.child; t !== null; )
        bm(
          e,
          t,
          l,
          a
        ), t = t.sibling;
    else n && nm(t);
  }
  function bm(e, t, l, a) {
    var n = (l & 335544064) === l;
    n && t.alternate === null && t.return !== null && t.return.alternate !== null && Eo(t);
    var i = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Xt(
          e,
          t,
          l,
          a
        ), i & 2048 && ai(9, t);
        break;
      case 1:
        Xt(
          e,
          t,
          l,
          a
        );
        break;
      case 3:
        Xt(
          e,
          t,
          l,
          a
        ), n && ts && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), i & 2048 && (i = null, t.alternate !== null && (i = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== i && (t.refCount++, i != null && Xn(i)));
        break;
      case 12:
        if (i & 2048) {
          Xt(
            e,
            t,
            l,
            a
          ), i = t.stateNode;
          try {
            var o = t.memoizedProps, s = o.id, m = o.onPostCommit;
            typeof m == "function" && m(
              s,
              t.alternate === null ? "mount" : "update",
              i.passiveEffectDuration,
              -0
            );
          } catch (w) {
            Me(t, t.return, w);
          }
        } else
          Xt(
            e,
            t,
            l,
            a
          );
        break;
      case 31:
        Xt(
          e,
          t,
          l,
          a
        );
        break;
      case 13:
        Xt(
          e,
          t,
          l,
          a
        );
        break;
      case 23:
        break;
      case 22:
        o = t.stateNode, s = t.alternate, t.memoizedState !== null ? (n && s !== null && s.memoizedState === null && Eo(s), o._visibility & 2 ? Xt(
          e,
          t,
          l,
          a
        ) : oi(
          e,
          t
        )) : (n && s !== null && s.memoizedState !== null && Eo(t), o._visibility & 2 ? Xt(
          e,
          t,
          l,
          a
        ) : (o._visibility |= 2, un(
          e,
          t,
          l,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), i & 2048 && ns(s, t);
        break;
      case 24:
        Xt(
          e,
          t,
          l,
          a
        ), i & 2048 && is(t.alternate, t);
        break;
      case 30:
        n && (i = t.alternate, i !== null && (rl(i.child, !0), rl(t.child, !0))), Xt(
          e,
          t,
          l,
          a
        );
        break;
      default:
        Xt(
          e,
          t,
          l,
          a
        );
    }
  }
  function un(e, t, l, a, n) {
    for (n = n && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var i = e, o = t, s = l, m = a, w = o.flags;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          un(
            i,
            o,
            s,
            m,
            n
          ), ai(8, o);
          break;
        case 23:
          break;
        case 22:
          var T = o.stateNode;
          o.memoizedState !== null ? T._visibility & 2 ? un(
            i,
            o,
            s,
            m,
            n
          ) : oi(
            i,
            o
          ) : (T._visibility |= 2, un(
            i,
            o,
            s,
            m,
            n
          )), n && w & 2048 && ns(
            o.alternate,
            o
          );
          break;
        case 24:
          un(
            i,
            o,
            s,
            m,
            n
          ), n && w & 2048 && is(o.alternate, o);
          break;
        default:
          un(
            i,
            o,
            s,
            m,
            n
          );
      }
      t = t.sibling;
    }
  }
  function oi(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var l = e, a = t, n = a.flags;
        switch (a.tag) {
          case 22:
            oi(l, a), n & 2048 && ns(
              a.alternate,
              a
            );
            break;
          case 24:
            oi(l, a), n & 2048 && is(a.alternate, a);
            break;
          default:
            oi(l, a);
        }
        t = t.sibling;
      }
  }
  var Ca = 8192;
  function Ea(e, t, l) {
    if (e.subtreeFlags & Ca)
      for (e = e.child; e !== null; )
        vm(
          e,
          t,
          l
        ), e = e.sibling;
  }
  function vm(e, t, l) {
    switch (e.tag) {
      case 26:
        Ea(
          e,
          t,
          l
        ), e.flags & Ca && (e.memoizedState !== null ? Av(
          l,
          $t,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && _0(l, e)));
        break;
      case 5:
        Ea(
          e,
          t,
          l
        ), e.flags & Ca && (e = e.stateNode, (t & 335544128) === t && _0(l, e));
        break;
      case 3:
      case 4:
        var a = $t;
        $t = hi(e.stateNode.containerInfo), Ea(
          e,
          t,
          l
        ), $t = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = Ca, Ca = 16777216, Ea(
          e,
          t,
          l
        ), Ca = a) : Ea(
          e,
          t,
          l
        ));
        break;
      case 30:
        if ((e.flags & Ca) !== 0 && (a = e.memoizedProps.name, a != null && a !== "auto")) {
          var n = e.stateNode;
          n.paired = null, Mt === null && (Mt = /* @__PURE__ */ new Map()), Mt.set(a, n);
        }
        Ea(
          e,
          t,
          l
        );
        break;
      default:
        Ea(
          e,
          t,
          l
        );
    }
  }
  function pm(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function ri(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          tt = a, xm(
            a,
            e
          );
        }
      pm(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        ym(e), e = e.sibling;
  }
  function ym(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        ri(e), e.flags & 2048 && Jl(9, e, e.return);
        break;
      case 3:
        ri(e);
        break;
      case 12:
        ri(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Mo(e)) : ri(e);
        break;
      default:
        ri(e);
    }
  }
  function Mo(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          tt = a, xm(
            a,
            e
          );
        }
      pm(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Jl(8, t, t.return), Mo(t);
          break;
        case 22:
          l = t.stateNode, l._visibility & 2 && (l._visibility &= -3, Mo(t));
          break;
        default:
          Mo(t);
      }
      e = e.sibling;
    }
  }
  function xm(e, t) {
    for (; tt !== null; ) {
      var l = tt;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Jl(8, l, t);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Xn(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, tt = a;
      else
        e: for (l = e; tt !== null; ) {
          a = tt;
          var n = a.sibling, i = a.return;
          if (sm(a), a === l) {
            tt = null;
            break e;
          }
          if (n !== null) {
            n.return = i, tt = n;
            break e;
          }
          tt = i;
        }
    }
  }
  var zb = {
    getCacheForType: function(e) {
      var t = it(Ze), l = t.data.get(e);
      return l === void 0 && (l = e(), t.data.set(e, l)), l;
    },
    cacheSignal: function() {
      return it(Ze).controller.signal;
    }
  }, Tb = typeof WeakMap == "function" ? WeakMap : Map, je = 0, Ue = null, be = null, ye = 0, Oe = 0, Rt = null, Fl = !1, sn = !1, os = !1, El = 0, Xe = 0, Wl = 0, ja = 0, Ro = 0, Dt = 0, cn = 0, ui = null, Nt = null, rs = !1, Do = 0, wm = 0, Uo = 1 / 0, Ho = null, Il = null, Ye = 0, Wt = null, Aa = null, fl = 0, us = 0, ss = null, Sm = null, fn = null, dn = null, mn = null, si = 0, ko = null;
  function Ut() {
    return (je & 2) !== 0 && ye !== 0 ? ye & -ye : Q.T !== null ? ys() : _c();
  }
  function Nm() {
    if (Dt === 0)
      if ((ye & 536870912) === 0 || me) {
        var e = Ai;
        Ai <<= 1, (Ai & 3932160) === 0 && (Ai = 262144), Dt = e;
      } else Dt = 536870912;
    return e = ot.current, e !== null && (e.flags |= 32), Dt;
  }
  function hn(e, t) {
    if (t != null) {
      var l = e.stateNode, a = l.ref;
      a === null && (a = l.ref = a0(
        pl(e.memoizedProps, l)
      )), dn === null && (dn = []), dn.push(t.bind(null, a));
    }
  }
  function _t(e, t, l) {
    (e === Ue && (Oe === 2 || Oe === 9) || e.cancelPendingCommit !== null) && (gn(e, 0), Pl(
      e,
      ye,
      Dt,
      !1
    )), An(e, l), ((je & 2) === 0 || e !== Ue) && (e === Ue && ((je & 2) === 0 && (ja |= l), Xe === 4 && Pl(
      e,
      ye,
      Dt,
      !1
    )), dl(e));
  }
  function _m(e, t, l) {
    if ((je & 6) !== 0) throw Error(c(327));
    var a = !l && (t & 127) === 0 && (t & e.expiredLanes) === 0 || jn(e, t), n = a ? jb(e, t) : fs(e, t, !0), i = a;
    do {
      if (n === 0) {
        sn && !a && Pl(e, t, 0, !1);
        break;
      } else {
        if (l = e.current.alternate, i && !Cb(l)) {
          n = fs(e, t, !1), i = !1;
          continue;
        }
        if (n === 2) {
          if (i = t, e.errorRecoveryDisabledLanes & i)
            var o = 0;
          else
            o = e.pendingLanes & -536870913, o = o !== 0 ? o : o & 536870912 ? 536870912 : 0;
          if (o !== 0) {
            t = o;
            e: {
              var s = e;
              n = ui;
              var m = s.current.memoizedState.isDehydrated;
              if (m && (gn(s, o).flags |= 256), o = fs(
                s,
                o,
                !1
              ), o !== 2 && o !== 6) {
                if (os && !m) {
                  s.errorRecoveryDisabledLanes |= i, ja |= i, n = 4;
                  break e;
                }
                i = Nt, Nt = n, i !== null && (Nt === null ? Nt = i : Nt.push.apply(
                  Nt,
                  i
                ));
              }
              n = o;
            }
            if (i = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          gn(e, 0), Pl(e, t, 0, !0);
          break;
        }
        e: {
          switch (a = e, i = n, i) {
            case 0:
            case 1:
              throw Error(c(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Pl(
                a,
                t,
                Dt,
                !Fl
              );
              break e;
            case 2:
              Nt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(c(329));
          }
          if ((t & 62914560) === t && (n = Do + 300 - Tt(), 10 < n)) {
            if (Pl(
              a,
              t,
              Dt,
              !Fl
            ), Mi(a, 0, !0) !== 0) break e;
            fl = t, a.timeoutHandle = As(
              zm.bind(
                null,
                a,
                l,
                Nt,
                Ho,
                rs,
                t,
                Dt,
                ja,
                cn,
                Fl,
                i,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break e;
          }
          zm(
            a,
            l,
            Nt,
            Ho,
            rs,
            t,
            Dt,
            ja,
            cn,
            Fl,
            i,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    dl(e);
  }
  function zm(e, t, l, a, n, i, o, s, m, w, T, O, v, z) {
    e.timeoutHandle = -1;
    var B = t.subtreeFlags, Z = (i & 335544064) === i;
    if (O = null, (Z || B & 8192 || (B & 16785408) === 16785408) && (O = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: ll
    }, Mt = null, vm(
      t,
      i,
      O
    ), Z && (B = O, Z = e.containerInfo, Z = (Z.nodeType === 9 ? Z : Z.ownerDocument).__reactViewTransition, Z != null && (B.count++, B.waitingForViewTransition = !0, B = vi.bind(B), Z.finished.then(B, B))), B = (i & 62914560) === i ? Do - Tt() : (i & 4194048) === i ? wm - Tt() : 0, B = Ov(
      O,
      B
    ), B !== null)) {
      fl = i, e.cancelPendingCommit = B(
        Rm.bind(
          null,
          e,
          t,
          i,
          l,
          a,
          n,
          o,
          s,
          m,
          w,
          T,
          O,
          null,
          v,
          z
        )
      ), Pl(e, i, o, !w);
      return;
    }
    Rm(
      e,
      t,
      i,
      l,
      a,
      n,
      o,
      s,
      m,
      w,
      T,
      O
    );
  }
  function Cb(e) {
    for (var t = e; ; ) {
      var l = t.tag;
      if ((l === 0 || l === 11 || l === 15) && t.flags & 16384 && (l = t.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var n = l[a], i = n.getSnapshot;
          n = n.value;
          try {
            if (!At(i(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (l = t.child, t.subtreeFlags & 16384 && l !== null)
        l.return = t, t = l;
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
  function Pl(e, t, l, a) {
    t = yc(e, t), t &= ~Ro, t &= ~ja, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var n = t; 0 < n; ) {
      var i = 31 - Et(n), o = 1 << i;
      a[i] = -1, n &= ~o;
    }
    l !== 0 && wc(e, l, t);
  }
  function Bo() {
    return (je & 6) === 0 ? (ci(0), !1) : !0;
  }
  function cs() {
    if (be !== null) {
      if (Oe === 0)
        var e = be.return;
      else
        e = be, Sl = va = null, pu(e), en = null, Kn = 0, e = be;
      for (; e !== null; )
        Jd(e.alternate, e), e = e.return;
      be = null;
    }
  }
  function gn(e, t) {
    var l = e.timeoutHandle;
    return l !== -1 && (e.timeoutHandle = -1, Wb(l)), l = e.cancelPendingCommit, l !== null && (e.cancelPendingCommit = null, l()), fl = 0, cs(), Ue = e, be = l = xl(e.current, null), ye = t, Oe = 0, Rt = null, Fl = !1, sn = jn(e, t), os = !1, cn = Dt = Ro = ja = Wl = Xe = 0, Nt = ui = null, rs = !1, El = yc(e, t), Qi(), l;
  }
  function Tm(e, t) {
    se = null, Q.H = vo, t === Pa || t === lo ? (t = Rf(), Oe = 3) : t === iu ? (t = Rf(), Oe = 4) : Oe = t === Ru ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Rt = t, be === null && (Xe = 1, po(
      e,
      Vt(t, e.current)
    ));
  }
  function Cm() {
    var e = ot.current;
    return e === null ? !0 : (ye & 4194048) === ye ? dt === null : (ye & 62914560) === ye || (ye & 536870912) !== 0 ? e === dt : !1;
  }
  function Em() {
    var e = Q.H;
    return Q.H = vo, e === null ? vo : e;
  }
  function jm() {
    var e = Q.A;
    return Q.A = zb, e;
  }
  function qo() {
    Xe = 4, Fl || (ye & 4194048) !== ye && ot.current !== null || (sn = !0), (Wl & 134217727) === 0 && (ja & 134217727) === 0 || Ue === null || Pl(
      Ue,
      ye,
      Dt,
      !1
    );
  }
  function fs(e, t, l) {
    var a = je;
    je |= 2;
    var n = Em(), i = jm();
    (Ue !== e || ye !== t) && (Ho = null, gn(e, t)), t = !1;
    var o = Xe;
    e: do
      try {
        if (Oe !== 0 && be !== null) {
          var s = be, m = Rt;
          switch (Oe) {
            case 8:
              cs(), o = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              ot.current === null && (t = !0);
              var w = Oe;
              if (Oe = 0, Rt = null, bn(e, s, m, w), l && sn) {
                o = 0;
                break e;
              }
              break;
            default:
              w = Oe, Oe = 0, Rt = null, bn(e, s, m, w);
          }
        }
        Eb(), o = Xe;
        break;
      } catch (T) {
        Tm(e, T);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Sl = va = null, je = a, Q.H = n, Q.A = i, be === null && (Ue = null, ye = 0, Qi()), o;
  }
  function Eb() {
    for (; be !== null; ) Am(be);
  }
  function jb(e, t) {
    var l = je;
    je |= 2;
    var a = Em(), n = jm();
    Ue !== e || ye !== t ? (Ho = null, Uo = Tt() + 500, gn(e, t)) : sn = jn(
      e,
      t
    );
    e: do
      try {
        if (Oe !== 0 && be !== null) {
          t = be;
          var i = Rt;
          t: switch (Oe) {
            case 1:
              Oe = 0, Rt = null, bn(e, t, i, 1);
              break;
            case 2:
            case 9:
              if (Of(i)) {
                Oe = 0, Rt = null, Om(t);
                break;
              }
              t = function() {
                Oe !== 2 && Oe !== 9 || Ue !== e || (Oe = 7), dl(e);
              }, i.then(t, t);
              break e;
            case 3:
              Oe = 7;
              break e;
            case 4:
              Oe = 5;
              break e;
            case 7:
              Of(i) ? (Oe = 0, Rt = null, Om(t)) : (Oe = 0, Rt = null, bn(e, t, i, 7));
              break;
            case 5:
              var o = null;
              switch (be.tag) {
                case 26:
                  o = be.memoizedState;
                case 5:
                case 27:
                  var s = be;
                  if (o ? S0(o) : s.stateNode.complete) {
                    Oe = 0, Rt = null;
                    var m = s.sibling;
                    if (m !== null) be = m;
                    else {
                      var w = s.return;
                      w !== null ? (be = w, Vo(w)) : be = null;
                    }
                    break t;
                  }
              }
              Oe = 0, Rt = null, bn(e, t, i, 5);
              break;
            case 6:
              Oe = 0, Rt = null, bn(e, t, i, 6);
              break;
            case 8:
              cs(), Xe = 6;
              break e;
            default:
              throw Error(c(462));
          }
        }
        Ab();
        break;
      } catch (T) {
        Tm(e, T);
      }
    while (!0);
    return Sl = va = null, Q.H = a, Q.A = n, je = l, be !== null ? 0 : (Ue = null, ye = 0, Qi(), Xe);
  }
  function Ab() {
    for (; be !== null && !Kh(); )
      Am(be);
  }
  function Am(e) {
    var t = Zd(e.alternate, e, El);
    e.memoizedProps = e.pendingProps, t === null ? Vo(e) : be = t;
  }
  function Om(e) {
    var t = e, l = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = qd(
          l,
          t,
          t.pendingProps,
          t.type,
          void 0,
          ye
        );
        break;
      case 11:
        t = qd(
          l,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          ye
        );
        break;
      case 5:
        pu(t);
        var a = t;
        a === Pe && (me ? (Wi(a), a.tag === 5 && a.stateNode != null && (Be = a.stateNode)) : (Wi(a), me = !0));
      default:
        Jd(l, t), t = be = xf(t, El), t = Zd(l, t, El);
    }
    e.memoizedProps = e.pendingProps, t === null ? Vo(e) : be = t;
  }
  function bn(e, t, l, a) {
    Sl = va = null, pu(t), en = null, Kn = 0;
    var n = t.return;
    try {
      if (vb(
        e,
        n,
        t,
        l,
        ye
      )) {
        Xe = 1, po(
          e,
          Vt(l, e.current)
        ), be = null;
        return;
      }
    } catch (i) {
      if (n !== null) throw be = n, i;
      Xe = 1, po(
        e,
        Vt(l, e.current)
      ), be = null;
      return;
    }
    t.flags & 32768 ? (me || a === 1 ? e = !0 : sn || (ye & 536870912) !== 0 ? e = !1 : (Fl = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = ot.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Mm(t, e)) : Vo(t);
  }
  function Vo(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Mm(
          t,
          Fl
        );
        return;
      }
      e = t.return;
      var l = wb(
        t.alternate,
        t,
        El
      );
      if (l !== null) {
        be = l;
        return;
      }
      if (t = t.sibling, t !== null) {
        be = t;
        return;
      }
      be = t = e;
    } while (t !== null);
    Xe === 0 && (Xe = 5);
  }
  function Mm(e, t) {
    do {
      var l = Sb(e.alternate, e);
      if (l !== null) {
        l.flags &= 32767, be = l;
        return;
      }
      if (l = e.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !t && (e = e.sibling, e !== null)) {
        be = e;
        return;
      }
      be = e = l;
    } while (e !== null);
    Xe = 6, be = null;
  }
  function Rm(e, t, l, a, n, i, o, s, m, w, T, O) {
    e.cancelPendingCommit = null;
    do
      Lo();
    while (Ye !== 0);
    if ((je & 6) !== 0) throw Error(c(327));
    if (t !== null) {
      if (t === e.current) throw Error(c(177));
      e === Ue && (be = Ue = null, ye = 0), Aa = t, Wt = e, fl = l, ss = n, Sm = a, Ob(
        e,
        t,
        l,
        o,
        s,
        m,
        O
      );
    }
  }
  function Ob(e, t, l, a, n, i, o) {
    var s = t.lanes | t.childLanes;
    if (us = s, s |= Zr, ag(
      e,
      l,
      s,
      a,
      n,
      i
    ), dn = null, (l & 335544064) === l ? (mn = ib(e), a = 10262) : (mn = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, kb(Ei, function() {
      return gs(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), To = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = Q.T, Q.T = null, n = te.p, te.p = 2, i = je, je |= 4;
      try {
        Nb(e, t, l);
      } finally {
        je = i, te.p = n, Q.T = a;
      }
    }
    Ye = 1, To ? fn = av(
      o,
      e.containerInfo,
      mn,
      ds,
      ms,
      Rb,
      hs,
      gs,
      Mb
    ) : (ds(), ms(), hs());
  }
  function Mb(e) {
    if (Ye !== 0) {
      var t = Wt.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function Rb() {
    Ye === 3 && (Ye = 0, gm(Aa, Wt), Ye = 4);
  }
  function ds() {
    if (Ye === 1) {
      Ye = 0;
      var e = Wt, t = Aa, l = fl, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = Q.T, Q.T = null;
        var n = te.p;
        te.p = 2;
        var i = je;
        je |= 4;
        try {
          ii = jo = !1, mm(t, e, l), l = Cs;
          var o = cf(e.containerInfo), s = l.focusedElem, m = l.selectionRange;
          if (o !== s && s && s.ownerDocument && sf(
            s.ownerDocument.documentElement,
            s
          )) {
            if (m !== null && Lr(s)) {
              var w = m.start, T = m.end;
              if (T === void 0 && (T = w), "selectionStart" in s)
                s.selectionStart = w, s.selectionEnd = Math.min(
                  T,
                  s.value.length
                );
              else {
                var O = s.ownerDocument || document, v = O && O.defaultView || window;
                if (v.getSelection) {
                  var z = v.getSelection(), B = s.textContent.length, Z = Math.min(m.start, B), ce = m.end === void 0 ? Z : Math.min(m.end, B);
                  !z.extend && Z > ce && (o = ce, ce = Z, Z = o);
                  var x = uf(
                    s,
                    Z
                  ), g = uf(
                    s,
                    ce
                  );
                  if (x && g && (z.rangeCount !== 1 || z.anchorNode !== x.node || z.anchorOffset !== x.offset || z.focusNode !== g.node || z.focusOffset !== g.offset)) {
                    var N = O.createRange();
                    N.setStart(x.node, x.offset), z.removeAllRanges(), Z > ce ? (z.addRange(N), z.extend(g.node, g.offset)) : (N.setEnd(g.node, g.offset), z.addRange(N));
                  }
                }
              }
            }
            for (O = [], z = s; z = z.parentNode; )
              z.nodeType === 1 && O.push({
                element: z,
                left: z.scrollLeft,
                top: z.scrollTop
              });
            for (typeof s.focus == "function" && s.focus(), s = 0; s < O.length; s++) {
              var j = O[s];
              j.element.scrollLeft = j.left, j.element.scrollTop = j.top;
            }
          }
          _n = !!Ts, Cs = Ts = null;
        } finally {
          je = i, te.p = n, Q.T = a;
        }
      }
      e.current = t, Ye = 2;
    }
  }
  function ms() {
    if (Ye === 2) {
      Ye = 0;
      var e = Wt, t = Aa, l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        l = Q.T, Q.T = null;
        var a = te.p;
        te.p = 2;
        var n = je;
        je |= 4;
        try {
          rm(e, t.alternate, t);
        } finally {
          je = n, te.p = a, Q.T = l;
        }
      }
      Ye = 3;
    }
  }
  function hs() {
    if (Ye === 4 || Ye === 3) {
      Ye = 0;
      var e = fn;
      fn = null, Jh();
      var t = Wt, l = Aa, a = fl, n = Sm, i = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & i) !== 0 || (l.flags & i) !== 0 ? Ye = 5 : (Ye = 0, Aa = Wt = null, Dm(t, t.pendingLanes)), i = t.pendingLanes, i === 0 && (Il = null), Nr(a), l = l.stateNode, Ct && typeof Ct.onCommitFiberRoot == "function")
        try {
          Ct.onCommitFiberRoot(
            En,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = Q.T, i = te.p, te.p = 2, Q.T = null;
        try {
          for (var o = t.onRecoverableError, s = 0; s < n.length; s++) {
            var m = n[s];
            o(m.value, {
              componentStack: m.stack
            });
          }
        } finally {
          Q.T = l, te.p = i;
        }
      }
      if (n = dn, o = mn, mn = null, n !== null && (dn = null, o === null && (o = []), e !== null))
        for (m = 0; m < n.length; m++)
          l = (0, n[m])(
            o
          ), l !== void 0 && e.finished.finally(l);
      (fl & 3) !== 0 && Lo(), dl(t), i = t.pendingLanes, (a & 261930) !== 0 && (i & 42) !== 0 ? t === ko ? si++ : (si = 0, ko = t) : (si = 0, ko = null), ci(0);
    }
  }
  function Dm(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Xn(t)));
  }
  function Lo() {
    return fn !== null && (fn.skipTransition(), fn = null), ds(), ms(), hs(), gs();
  }
  function gs() {
    if (Ye !== 5) return !1;
    var e = Wt, t = us;
    us = 0;
    var l = Nr(fl), a = Q.T, n = te.p;
    try {
      te.p = 32 > l ? 32 : l, Q.T = null, l = ss, ss = null;
      var i = Wt, o = fl;
      if (Ye = 0, Aa = Wt = null, fl = 0, (je & 6) !== 0) throw Error(c(331));
      var s = je;
      if (je |= 4, ym(i.current), bm(
        i,
        i.current,
        o,
        l
      ), je = s, ci(0, !1), Ct && typeof Ct.onPostCommitFiberRoot == "function")
        try {
          Ct.onPostCommitFiberRoot(En, i);
        } catch {
        }
      return !0;
    } finally {
      te.p = n, Q.T = a, Dm(e, t);
    }
  }
  function Um(e, t, l) {
    t = Vt(l, t), t = Mu(e.stateNode, t, 2), e = Xl(e, t, 2), e !== null && (An(e, 2), dl(e));
  }
  function Me(e, t, l) {
    if (e.tag === 3)
      Um(e, e, l);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Um(
            t,
            e,
            l
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Il === null || !Il.has(a))) {
            e = Vt(l, e), l = Od(2), a = Xl(t, l, 2), a !== null && (Md(
              l,
              a,
              t,
              e
            ), An(a, 2), dl(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function bs(e, t, l) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new Tb();
      var n = /* @__PURE__ */ new Set();
      a.set(t, n);
    } else
      n = a.get(t), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(t, n));
    n.has(l) || (os = !0, n.add(l), e = Db.bind(null, e, t, l), t.then(e, e));
  }
  function Db(e, t, l) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & l, e.warmLanes &= ~l, Ue === e && (ye & l) === l && ((Xe === 4 || Xe === 3 && (ye & 62914560) === ye && 300 > Tt() - Do) && (je & 2) === 0 ? gn(e, 0) : Ro |= l, cn === ye && (cn = 0)), dl(e);
  }
  function Hm(e, t) {
    t === 0 && (t = xc()), e = ha(e, t), e !== null && (An(e, t), dl(e));
  }
  function Ub(e) {
    var t = e.memoizedState, l = 0;
    t !== null && (l = t.retryLane), Hm(e, l);
  }
  function Hb(e, t) {
    var l = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var a = e.stateNode, n = e.memoizedState;
        n !== null && (l = n.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      case 22:
        a = e.stateNode._retryCache;
        break;
      default:
        throw Error(c(314));
    }
    a !== null && a.delete(t), Hm(e, l);
  }
  function kb(e, t) {
    return yr(e, t);
  }
  var vn = null, pn = null, vs = !1, Yo = !1, ps = !1, ea = 0;
  function dl(e) {
    e !== pn && e.next === null && (pn === null ? vn = pn = e : pn = pn.next = e), Yo = !0, vs || (vs = !0, qb());
  }
  function ci(e, t) {
    if (!ps && Yo) {
      ps = !0;
      do
        for (var l = !1, a = vn; a !== null; ) {
          if (e !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var i = 0;
            else {
              var o = a.suspendedLanes, s = a.pingedLanes;
              i = (1 << 31 - Et(42 | e) + 1) - 1, i &= n & ~(o & ~s), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (l = !0, Vm(a, i));
          } else
            i = ye, i = Mi(
              a,
              a === Ue ? i : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (i & 3) === 0 || jn(a, i) || (l = !0, Vm(a, i));
          a = a.next;
        }
      while (l);
      ps = !1;
    }
  }
  function Bb() {
    km();
  }
  function km() {
    Yo = vs = !1;
    var e = 0;
    ea !== 0 && Fb() && (e = ea);
    for (var t = Tt(), l = null, a = vn; a !== null; ) {
      var n = a.next, i = Bm(a, t);
      i === 0 ? (a.next = null, l === null ? vn = n : l.next = n, n === null && (pn = l)) : (l = a, (e !== 0 || (i & 3) !== 0) && (Yo = !0)), a = n;
    }
    Ye !== 0 && Ye !== 5 || ci(e), ea !== 0 && (ea = 0);
  }
  function Bm(e, t) {
    for (var l = e.suspendedLanes, a = e.pingedLanes, n = e.expirationTimes, i = e.pendingLanes & -62914561; 0 < i; ) {
      var o = 31 - Et(i), s = 1 << o, m = n[o];
      m === -1 ? ((s & l) === 0 || (s & a) !== 0) && (n[o] = lg(s, t)) : m <= t && (e.expiredLanes |= s), i &= ~s;
    }
    if (t = Ue, l = ye, l = Mi(
      e,
      e === t ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, l === 0 || e === t && (Oe === 2 || Oe === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && xr(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((l & 3) === 0 || jn(e, l)) {
      if (t = l & -l, t === e.callbackPriority) return t;
      switch (a !== null && xr(a), Nr(l)) {
        case 2:
        case 8:
          l = vc;
          break;
        case 32:
          l = Ei;
          break;
        case 268435456:
          l = pc;
          break;
        default:
          l = Ei;
      }
      return a = qm.bind(null, e), l = yr(l, a), e.callbackPriority = t, e.callbackNode = l, t;
    }
    return a !== null && a !== null && xr(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function qm(e, t) {
    if (Ye !== 0 && Ye !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var l = e.callbackNode;
    if (Lo() && e.callbackNode !== l)
      return null;
    var a = ye;
    return a = Mi(
      e,
      e === Ue ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (_m(e, a, t), Bm(e, Tt()), e.callbackNode != null && e.callbackNode === l ? qm.bind(null, e) : null);
  }
  function Vm(e, t) {
    if (Lo()) return null;
    _m(e, t, !0);
  }
  function qb() {
    Ib(function() {
      (je & 6) !== 0 ? yr(
        bc,
        Bb
      ) : km();
    });
  }
  function ys() {
    if (ea === 0) {
      var e = xa;
      e === 0 && (e = ji, ji <<= 1, (ji & 261888) === 0 && (ji = 256)), ea = e;
    }
    return ea;
  }
  function Lm(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : ki(e);
  }
  function Vb(e, t, l, a, n) {
    if (t === "submit" && l && l.stateNode === n) {
      var i = Lm(
        (n[yt] || null).action
      ), o = a.submitter;
      o && (t = (t = o[yt] || null) ? Lm(t.formAction) : o.getAttribute("formAction"), t !== null && (i = t, o = null));
      var s = new Li(
        "action",
        "action",
        null,
        a,
        n
      );
      e.push({
        event: s,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (ea !== 0) {
                  var m = new FormData(n, o);
                  Cu(
                    l,
                    {
                      pending: !0,
                      data: m,
                      method: n.method,
                      action: i
                    },
                    null,
                    m
                  );
                }
              } else
                typeof i == "function" && (s.preventDefault(), m = new FormData(n, o), Cu(
                  l,
                  {
                    pending: !0,
                    data: m,
                    method: n.method,
                    action: i
                  },
                  i,
                  m
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var xs = 0; xs < Qr.length; xs++) {
    var ws = Qr[xs], Lb = ws.toLowerCase(), Yb = ws[0].toUpperCase() + ws.slice(1);
    Kt(
      Lb,
      "on" + Yb
    );
  }
  Kt(mf, "onAnimationEnd"), Kt(hf, "onAnimationIteration"), Kt(gf, "onAnimationStart"), Kt("dblclick", "onDoubleClick"), Kt("focusin", "onFocus"), Kt("focusout", "onBlur"), Kt(Wg, "onTransitionRun"), Kt(Ig, "onTransitionStart"), Kt(Pg, "onTransitionCancel"), Kt(bf, "onTransitionEnd"), qa("onMouseEnter", ["mouseout", "mouseover"]), qa("onMouseLeave", ["mouseout", "mouseover"]), qa("onPointerEnter", ["pointerout", "pointerover"]), qa("onPointerLeave", ["pointerout", "pointerover"]), fa(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), fa(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), fa("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), fa(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), fa(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), fa(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var fi = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Gb = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(fi)
  );
  function Ym(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var a = e[l], n = a.event;
      a = a.listeners;
      e: {
        var i = void 0;
        if (t)
          for (var o = a.length - 1; 0 <= o; o--) {
            var s = a[o], m = s.instance, w = s.currentTarget;
            if (s = s.listener, m !== i && n.isPropagationStopped())
              break e;
            i = s, n.currentTarget = w;
            try {
              i(n);
            } catch (T) {
              Xi(T);
            }
            n.currentTarget = null, i = m;
          }
        else
          for (o = 0; o < a.length; o++) {
            if (s = a[o], m = s.instance, w = s.currentTarget, s = s.listener, m !== i && n.isPropagationStopped())
              break e;
            i = s, n.currentTarget = w;
            try {
              i(n);
            } catch (T) {
              Xi(T);
            }
            n.currentTarget = null, i = m;
          }
      }
    }
  }
  function ve(e, t) {
    var l = t[Tc];
    l === void 0 && (l = t[Tc] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    l.has(a) || (Gm(t, e, 2, !1), l.add(a));
  }
  function Ss(e, t, l) {
    var a = 0;
    t && (a |= 4), Gm(
      l,
      e,
      a,
      t
    );
  }
  var Go = "_reactListening" + Math.random().toString(36).slice(2);
  function Ns(e) {
    if (!e[Go]) {
      e[Go] = !0, jc.forEach(function(l) {
        l !== "selectionchange" && (Gb.has(l) || Ss(l, !1, e), Ss(l, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Go] || (t[Go] = !0, Ss("selectionchange", !1, t));
    }
  }
  function Gm(e, t, l, a) {
    switch (M0(t)) {
      case 2:
        var n = Uv;
        break;
      case 8:
        n = Hv;
        break;
      default:
        n = Gs;
    }
    l = n.bind(
      null,
      t,
      l,
      e
    ), n = void 0, !Or || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (n = !0), a ? n !== void 0 ? e.addEventListener(t, l, {
      capture: !0,
      passive: n
    }) : e.addEventListener(t, l, !0) : n !== void 0 ? e.addEventListener(t, l, {
      passive: n
    }) : e.addEventListener(t, l, !1);
  }
  function _s(e, t, l, a, n) {
    var i = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var o = a.tag;
        if (o === 3 || o === 4) {
          var s = a.stateNode.containerInfo;
          if (s === n) break;
          if (o === 4)
            for (o = a.return; o !== null; ) {
              var m = o.tag;
              if ((m === 3 || m === 4) && o.stateNode.containerInfo === n)
                return;
              o = o.return;
            }
          for (; s !== null; ) {
            if (o = ca(s), o === null) return;
            if (m = o.tag, m === 5 || m === 6 || m === 26 || m === 27) {
              a = i = o;
              continue e;
            }
            s = s.parentNode;
          }
        }
        a = a.return;
      }
    Yc(function() {
      var w = i, T = jr(l), O = [];
      e: {
        var v = vf.get(e);
        if (v !== void 0) {
          var z = Li, B = e;
          switch (e) {
            case "keypress":
              if (qi(l) === 0) break e;
            case "keydown":
            case "keyup":
              z = Cg;
              break;
            case "focusin":
              B = "focus", z = Ur;
              break;
            case "focusout":
              B = "blur", z = Ur;
              break;
            case "beforeblur":
            case "afterblur":
              z = Ur;
              break;
            case "click":
              if (l.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              z = Qc;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              z = gg;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              z = Mg;
              break;
            case mf:
            case hf:
            case gf:
              z = pg;
              break;
            case bf:
              z = Dg;
              break;
            case "scroll":
            case "scrollend":
              z = mg;
              break;
            case "wheel":
              z = Hg;
              break;
            case "copy":
            case "cut":
            case "paste":
              z = xg;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              z = Kc;
              break;
            case "submit":
              z = Ag;
              break;
            case "toggle":
            case "beforetoggle":
              z = Bg;
          }
          var Z = (t & 4) !== 0, ce = !Z && (e === "scroll" || e === "scrollend"), x = Z ? v !== null ? v + "Capture" : null : v;
          Z = [];
          for (var g = w, N; g !== null; ) {
            var j = g;
            if (N = j.stateNode, j = j.tag, j !== 5 && j !== 26 && j !== 27 || N === null || x === null || (j = Rn(g, x), j != null && Z.push(
              di(g, j, N)
            )), ce) break;
            g = g.return;
          }
          0 < Z.length && (v = new z(
            v,
            B,
            null,
            l,
            T
          ), O.push({ event: v, listeners: Z }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (z = e === "mouseover" || e === "pointerover", v = e === "mouseout" || e === "pointerout", z && l !== Er && (B = l.relatedTarget || l.fromElement) && (ca(B) || B[Ha]))
            break e;
          (v || z) && (B = T.window === T ? T : (z = T.ownerDocument) ? z.defaultView || z.parentWindow : window, v ? (z = l.relatedTarget || l.toElement, v = w, z = z ? ca(z) : null, z !== null && (ce = S(z), Z = z.tag, z !== ce || Z !== 5 && Z !== 27 && Z !== 6) && (z = null)) : (v = null, z = w), v !== z && (Z = Qc, j = "onMouseLeave", x = "onMouseEnter", g = "mouse", (e === "pointerout" || e === "pointerover") && (Z = Kc, j = "onPointerLeave", x = "onPointerEnter", g = "pointer"), ce = v == null ? B : Mn(v), N = z == null ? B : Mn(z), B = new Z(
            j,
            g + "leave",
            v,
            l,
            T
          ), B.target = ce, B.relatedTarget = N, j = null, ca(T) === w && (Z = new Z(
            x,
            g + "enter",
            z,
            l,
            T
          ), Z.target = N, Z.relatedTarget = ce, j = Z), ce = j, Z = v && z ? Ce(
            v,
            z,
            Xb
          ) : null, v !== null && Xm(
            O,
            B,
            v,
            Z,
            !1
          ), z !== null && ce !== null && Xm(
            O,
            ce,
            z,
            Z,
            !0
          )));
        }
        e: {
          if (v = w ? Mn(w) : window, z = v.nodeName && v.nodeName.toLowerCase(), z === "select" || z === "input" && v.type === "file")
            var L = tf;
          else if (Pc(v))
            if (lf)
              L = Jg;
            else {
              L = Zg;
              var xe = Qg;
            }
          else
            z = v.nodeName, !z || z.toLowerCase() !== "input" || v.type !== "checkbox" && v.type !== "radio" ? w && Cr(w.elementType) && (L = tf) : L = Kg;
          if (L && (L = L(e, w))) {
            ef(
              O,
              L,
              l,
              T
            );
            break e;
          }
          xe && xe(e, v, w);
        }
        switch (xe = w ? Mn(w) : window, e) {
          case "focusin":
            (Pc(xe) || xe.contentEditable === "true") && (Qa = xe, Yr = w, Ln = null);
            break;
          case "focusout":
            Ln = Yr = Qa = null;
            break;
          case "mousedown":
            Gr = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Gr = !1, ff(O, l, T);
            break;
          case "selectionchange":
            if (Fg) break;
          case "keydown":
          case "keyup":
            ff(O, l, T);
        }
        var W;
        if (kr)
          e: {
            switch (e) {
              case "compositionstart":
                var ae = "onCompositionStart";
                break e;
              case "compositionend":
                ae = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ae = "onCompositionUpdate";
                break e;
            }
            ae = void 0;
          }
        else
          Xa ? Wc(e, l) && (ae = "onCompositionEnd") : e === "keydown" && l.keyCode === 229 && (ae = "onCompositionStart");
        ae && (Jc && l.locale !== "ko" && (Xa || ae !== "onCompositionStart" ? ae === "onCompositionEnd" && Xa && (W = Gc()) : (Ul = T, Mr = "value" in Ul ? Ul.value : Ul.textContent, Xa = !0)), xe = Xo(w, ae), 0 < xe.length && (ae = new Zc(
          ae,
          e,
          null,
          l,
          T
        ), O.push({ event: ae, listeners: xe }), W ? ae.data = W : (W = Ic(l), W !== null && (ae.data = W)))), (W = Vg ? Lg(e, l) : Yg(e, l)) && (ae = Xo(w, "onBeforeInput"), 0 < ae.length && (xe = new Zc(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          T
        ), O.push({
          event: xe,
          listeners: ae
        }), xe.data = W)), Vb(
          O,
          e,
          w,
          l,
          T
        );
      }
      Ym(O, t);
    });
  }
  function di(e, t, l) {
    return {
      instance: e,
      listener: t,
      currentTarget: l
    };
  }
  function Xo(e, t) {
    for (var l = t + "Capture", a = []; e !== null; ) {
      var n = e, i = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || i === null || (n = Rn(e, l), n != null && a.unshift(
        di(e, n, i)
      ), n = Rn(e, t), n != null && a.push(
        di(e, n, i)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function Xb(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Xm(e, t, l, a, n) {
    for (var i = t._reactName, o = []; l !== null && l !== a; ) {
      var s = l, m = s.alternate, w = s.stateNode;
      if (s = s.tag, m !== null && m === a) break;
      s !== 5 && s !== 26 && s !== 27 || w === null || (m = w, n ? (w = Rn(l, i), w != null && o.unshift(
        di(l, w, m)
      )) : n || (w = Rn(l, i), w != null && o.push(
        di(l, w, m)
      ))), l = l.return;
    }
    o.length !== 0 && e.push({ event: t, listeners: o });
  }
  var Qb = /\r\n?/g, Zb = /\u0000|\uFFFD/g;
  function Qm(e) {
    return (typeof e == "string" ? e : "" + e).replace(Qb, `
`).replace(Zb, "");
  }
  function Zm(e, t) {
    return t = Qm(t), Qm(e) === t;
  }
  function Re(e, t, l, a, n, i) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || La(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && La(e, "" + a);
        else return;
        break;
      case "className":
        Hi(e, "class", a);
        break;
      case "tabIndex":
        Hi(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Hi(e, l, a);
        break;
      case "style":
        Vc(e, a, i);
        return;
      case "data":
        if (t !== "object") {
          Hi(e, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || l !== "href")) {
          e.removeAttribute(l);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(l);
          break;
        }
        a = ki(a), e.setAttribute(l, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          e.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof i == "function" && (l === "formAction" ? (t !== "input" && Re(e, t, "name", n.name, n, null), Re(
            e,
            t,
            "formEncType",
            n.formEncType,
            n,
            null
          ), Re(
            e,
            t,
            "formMethod",
            n.formMethod,
            n,
            null
          ), Re(
            e,
            t,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (Re(e, t, "encType", n.encType, n, null), Re(e, t, "method", n.method, n, null), Re(e, t, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(l);
          break;
        }
        a = ki(a), e.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (e.onclick = ll);
        return;
      case "onScroll":
        a != null && ve("scroll", e);
        return;
      case "onScrollEnd":
        a != null && ve("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(c(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(c(60));
            i?.__html !== l && (e.innerHTML = l);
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
        l = ki(a), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          l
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
        a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, a) : e.removeAttribute(l);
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
        a && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, "") : e.removeAttribute(l);
        break;
      case "capture":
      case "download":
        a === !0 ? e.setAttribute(l, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, a) : e.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? e.setAttribute(l, a) : e.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? e.removeAttribute(l) : e.setAttribute(l, a);
        break;
      case "popover":
        ve("beforetoggle", e), ve("toggle", e), Ui(e, "popover", a);
        break;
      case "xlinkActuate":
        bl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        bl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        bl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        bl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        bl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        bl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        bl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        bl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        bl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Ui(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = fg.get(l) || l, Ui(e, l, a);
        else return;
    }
    Ee = !0;
  }
  function zs(e, t, l, a, n, i) {
    switch (l) {
      case "style":
        Vc(e, a, i);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(c(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(c(60));
            i?.__html !== l && (e.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof a == "string") La(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          La(e, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && ve("scroll", e);
        return;
      case "onScrollEnd":
        a != null && ve("scrollend", e);
        return;
      case "onClick":
        a != null && (e.onclick = ll);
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
        if (!Ac.hasOwnProperty(l))
          e: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), i = l.slice(2, n ? l.length - 7 : void 0), t = e[yt] || null, t = t != null ? t[l] : null, typeof t == "function" && e.removeEventListener(i, t, n), typeof a == "function")) {
              typeof t != "function" && t !== null && (l in e ? e[l] = null : e.hasAttribute(l) && e.removeAttribute(l)), e.addEventListener(i, a, n);
              break e;
            }
            Ee = !0, l in e ? e[l] = a : a === !0 ? e.setAttribute(l, "") : Ui(e, l, a);
          }
        return;
    }
    Ee = !0;
  }
  function st(e, t, l) {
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
        ve("error", e), ve("load", e);
        var a = !1, n = !1, i;
        for (i in l)
          if (l.hasOwnProperty(i)) {
            var o = l[i];
            if (o != null)
              switch (i) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(c(137, t));
                default:
                  Re(e, t, i, o, l, null);
              }
          }
        n && Re(e, t, "srcSet", l.srcSet, l, null), a && Re(e, t, "src", l.src, l, null);
        return;
      case "input":
        ve("invalid", e);
        var s = i = o = n = null, m = null, w = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var T = l[a];
            if (T != null)
              switch (a) {
                case "name":
                  n = T;
                  break;
                case "type":
                  o = T;
                  break;
                case "checked":
                  m = T;
                  break;
                case "defaultChecked":
                  w = T;
                  break;
                case "value":
                  i = T;
                  break;
                case "defaultValue":
                  s = T;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (T != null)
                    throw Error(c(137, t));
                  break;
                default:
                  Re(e, t, a, T, l, null);
              }
          }
        Hc(
          e,
          i,
          s,
          m,
          w,
          o,
          n,
          !1
        );
        return;
      case "select":
        ve("invalid", e), a = o = i = null;
        for (n in l)
          if (l.hasOwnProperty(n) && (s = l[n], s != null))
            switch (n) {
              case "value":
                i = s;
                break;
              case "defaultValue":
                o = s;
                break;
              case "multiple":
                a = s;
              default:
                Re(e, t, n, s, l, null);
            }
        t = i, l = o, e.multiple = !!a, t != null ? Va(e, !!a, t, !1) : l != null && Va(e, !!a, l, !0);
        return;
      case "textarea":
        ve("invalid", e), i = n = a = null;
        for (o in l)
          if (l.hasOwnProperty(o) && (s = l[o], s != null))
            switch (o) {
              case "value":
                a = s;
                break;
              case "defaultValue":
                n = s;
                break;
              case "children":
                i = s;
                break;
              case "dangerouslySetInnerHTML":
                if (s != null) throw Error(c(91));
                break;
              default:
                Re(e, t, o, s, l, null);
            }
        Bc(e, a, n, i);
        return;
      case "option":
        for (m in l)
          if (l.hasOwnProperty(m) && (a = l[m], a != null))
            switch (m) {
              case "selected":
                e.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                Re(e, t, m, a, l, null);
            }
        return;
      case "dialog":
        ve("beforetoggle", e), ve("toggle", e), ve("cancel", e), ve("close", e);
        break;
      case "iframe":
      case "object":
        ve("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < fi.length; a++)
          ve(fi[a], e);
        break;
      case "image":
        ve("error", e), ve("load", e);
        break;
      case "details":
        ve("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        ve("error", e), ve("load", e);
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
        for (w in l)
          if (l.hasOwnProperty(w) && (a = l[w], a != null))
            switch (w) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(c(137, t));
              default:
                Re(e, t, w, a, l, null);
            }
        return;
      default:
        if (Cr(t)) {
          for (T in l)
            l.hasOwnProperty(T) && (a = l[T], a !== void 0 && zs(
              e,
              t,
              T,
              a,
              l,
              void 0
            ));
          return;
        }
    }
    for (s in l)
      l.hasOwnProperty(s) && (a = l[s], a != null && Re(e, t, s, a, l, null));
  }
  var Kb = {};
  function Jb(e, t, l, a) {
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
        var n = null, i = null, o = null, s = null, m = null, w = null, T = null;
        for (z in l) {
          var O = l[z];
          if (l.hasOwnProperty(z) && O != null)
            switch (z) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                m = O;
              default:
                a.hasOwnProperty(z) || Re(e, t, z, null, a, O);
            }
        }
        for (var v in a) {
          var z = a[v];
          if (O = l[v], a.hasOwnProperty(v) && (z != null || O != null))
            switch (v) {
              case "type":
                z !== O && (Ee = !0), i = z;
                break;
              case "name":
                z !== O && (Ee = !0), n = z;
                break;
              case "checked":
                z !== O && (Ee = !0), w = z;
                break;
              case "defaultChecked":
                z !== O && (Ee = !0), T = z;
                break;
              case "value":
                z !== O && (Ee = !0), o = z;
                break;
              case "defaultValue":
                z !== O && (Ee = !0), s = z;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null)
                  throw Error(c(137, t));
                break;
              default:
                z !== O && Re(
                  e,
                  t,
                  v,
                  z,
                  a,
                  O
                );
            }
        }
        zr(
          e,
          o,
          s,
          m,
          w,
          T,
          i,
          n
        );
        return;
      case "select":
        z = o = s = v = null;
        for (i in l)
          if (m = l[i], l.hasOwnProperty(i) && m != null)
            switch (i) {
              case "value":
                break;
              case "multiple":
                z = m;
              default:
                a.hasOwnProperty(i) || Re(
                  e,
                  t,
                  i,
                  null,
                  a,
                  m
                );
            }
        for (n in a)
          if (i = a[n], m = l[n], a.hasOwnProperty(n) && (i != null || m != null))
            switch (n) {
              case "value":
                i !== m && (Ee = !0), v = i;
                break;
              case "defaultValue":
                i !== m && (Ee = !0), s = i;
                break;
              case "multiple":
                i !== m && (Ee = !0), o = i;
              default:
                i !== m && Re(
                  e,
                  t,
                  n,
                  i,
                  a,
                  m
                );
            }
        t = s, l = o, a = z, v != null ? Va(e, !!l, v, !1) : !!a != !!l && (t != null ? Va(e, !!l, t, !0) : Va(e, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        z = v = null;
        for (s in l)
          if (n = l[s], l.hasOwnProperty(s) && n != null && !a.hasOwnProperty(s))
            switch (s) {
              case "value":
                break;
              case "children":
                break;
              default:
                Re(e, t, s, null, a, n);
            }
        for (o in a)
          if (n = a[o], i = l[o], a.hasOwnProperty(o) && (n != null || i != null))
            switch (o) {
              case "value":
                n !== i && (Ee = !0), v = n;
                break;
              case "defaultValue":
                n !== i && (Ee = !0), z = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(c(91));
                break;
              default:
                n !== i && Re(e, t, o, n, a, i);
            }
        kc(e, v, z);
        return;
      case "option":
        for (var B in l)
          if (v = l[B], l.hasOwnProperty(B) && v != null && !a.hasOwnProperty(B))
            switch (B) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Re(
                  e,
                  t,
                  B,
                  null,
                  a,
                  v
                );
            }
        for (m in a)
          if (v = a[m], z = l[m], a.hasOwnProperty(m) && v !== z && (v != null || z != null))
            switch (m) {
              case "selected":
                v !== z && (Ee = !0), e.selected = v && typeof v != "function" && typeof v != "symbol";
                break;
              default:
                Re(
                  e,
                  t,
                  m,
                  v,
                  a,
                  z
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
        for (var Z in l)
          v = l[Z], l.hasOwnProperty(Z) && v != null && !a.hasOwnProperty(Z) && Re(e, t, Z, null, a, v);
        for (w in a)
          if (v = a[w], z = l[w], a.hasOwnProperty(w) && v !== z && (v != null || z != null))
            switch (w) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (v != null)
                  throw Error(c(137, t));
                break;
              default:
                Re(
                  e,
                  t,
                  w,
                  v,
                  a,
                  z
                );
            }
        return;
      default:
        if (Cr(t)) {
          for (var ce in l)
            v = l[ce], l.hasOwnProperty(ce) && v !== void 0 && !a.hasOwnProperty(ce) && zs(
              e,
              t,
              ce,
              void 0,
              a,
              v
            );
          for (T in a)
            v = a[T], z = l[T], !a.hasOwnProperty(T) || v === z || v === void 0 && z === void 0 || zs(
              e,
              t,
              T,
              v,
              a,
              z
            );
          return;
        }
    }
    for (var x in l)
      v = l[x], l.hasOwnProperty(x) && v != null && !a.hasOwnProperty(x) && Re(e, t, x, null, a, v);
    for (O in a)
      v = a[O], z = l[O], !a.hasOwnProperty(O) || v === z || v == null && z == null || Re(e, t, O, v, a, z);
  }
  function Km(e) {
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
  function $b() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], i = n.transferSize, o = n.initiatorType, s = n.duration;
        if (i && s && Km(o)) {
          for (o = 0, s = n.responseEnd, a += 1; a < l.length; a++) {
            var m = l[a], w = m.startTime;
            if (w > s) break;
            var T = m.transferSize, O = m.initiatorType;
            T && Km(O) && (m = m.responseEnd, o += T * (m < s ? 1 : (s - w) / (m - w)));
          }
          if (--a, t += 8 * (i + o) / (n.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Ts = null, Cs = null;
  function mi(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Jm(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function $m(e, t) {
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
  function Fm(e, t, l, a) {
    return l = mi(
      l
    ).createElement(e), l[nt] = a, l[yt] = t, st(l, e, t), Ie(l), l;
  }
  function Es(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var js = null;
  function Fb() {
    var e = window.event;
    return e && e.type === "popstate" ? e === js ? !1 : (js = e, !0) : (js = null, !1);
  }
  var As = typeof setTimeout == "function" ? setTimeout : void 0, Wb = typeof clearTimeout == "function" ? clearTimeout : void 0, Wm = typeof Promise == "function" ? Promise : void 0, Im = typeof requestAnimationFrame == "function" ? requestAnimationFrame : As, Ib = typeof queueMicrotask == "function" ? queueMicrotask : typeof Wm < "u" ? function(e) {
    return Wm.resolve(null).then(e).catch(Pb);
  } : As;
  function Pb(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function ta(e) {
    return e === "head";
  }
  function Pm(e, t) {
    var l = t, a = 0;
    do {
      var n = l.nextSibling;
      if (e.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (a === 0) {
            e.removeChild(n), zn(t);
            return;
          }
          a--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          a++;
        else if (l === "html")
          Bs(
            e.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = e.ownerDocument.head, Bs(l);
          for (var i = l.firstChild; i; ) {
            var o = i.nextSibling, s = i.nodeName;
            i[On] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && i.rel.toLowerCase() === "stylesheet" || l.removeChild(i), i = o;
          }
        } else
          l === "body" && Bs(e.ownerDocument.body);
      l = n;
    } while (l);
    zn(t);
  }
  function e0(e, t) {
    var l = e;
    e = 0;
    do {
      var a = l.nextSibling;
      if (l.nodeType === 1 ? t ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (t ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), a && a.nodeType === 8)
        if (l = a.data, l === "/$") {
          if (e === 0) break;
          e--;
        } else
          l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || e++;
      l = a;
    } while (l);
  }
  function t0(e, t, l) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, l != null && (e.style.viewTransitionClass = l), l = getComputedStyle(e), l.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var a = 1;
      else
        for (var n = a = 0; n < t.length; n++) {
          var i = t[n];
          0 < i.width && 0 < i.height && a++;
        }
      a === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + l.paddingTop, e.marginBottom = "-" + l.paddingBottom);
    }
  }
  function l0(e, t) {
    e = e.style, t = t.style;
    var l = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (l = t.display, e.display = l == null || typeof l == "boolean" ? "" : l, l = t.margin, l != null ? e.margin = l : (l = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = l == null || typeof l == "boolean" ? "" : l, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function ev(e, t, l) {
    return l = l.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= l.innerHeight && e.left <= l.innerWidth
    };
  }
  function Os(e) {
    var t = e.getBoundingClientRect(), l = getComputedStyle(e);
    return ev(t, l, e);
  }
  function tv(e) {
    return e.documentElement.clientHeight;
  }
  function lv(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function av(e, t, l, a, n, i, o, s, m) {
    var w = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var T = w.startViewTransition({
        update: function() {
          var v = w.defaultView, z = v.navigation && v.navigation.transition, B = w.fonts.status;
          a();
          var Z = [];
          if (B === "loaded" && (tv(w), w.fonts.status === "loading" && Z.push(w.fonts.ready)), B = Z.length, e !== null)
            for (var ce = e.suspenseyImages, x = 0, g = 0; g < ce.length; g++) {
              var N = ce[g];
              if (!N.complete) {
                var j = N.getBoundingClientRect();
                if (0 < j.bottom && 0 < j.right && j.top < v.innerHeight && j.left < v.innerWidth) {
                  if (x += N0(N), x > Ko) {
                    Z.length = B;
                    break;
                  }
                  N = new Promise(
                    lv.bind(N)
                  ), Z.push(N);
                }
              }
            }
          if (0 < Z.length)
            return v = Promise.race([
              Promise.all(Z),
              new Promise(function(L) {
                return setTimeout(L, 500);
              })
            ]).then(n, n), (z ? Promise.allSettled([z.finished, v]) : v).then(i, i);
          if (n(), z)
            return z.finished.then(
              i,
              i
            );
          i();
        },
        types: l
      });
      w.__reactViewTransition = T;
      var O = [];
      return T.ready.then(
        function() {
          for (var v = w.documentElement.getAnimations({
            subtree: !0
          }), z = 0; z < v.length; z++) {
            var B = v[z], Z = B.effect, ce = Z.pseudoElement;
            if (ce != null && ce.startsWith("::view-transition")) {
              O.push(B), B = Z.getKeyframes();
              for (var x = ce = void 0, g = !0, N = 0; N < B.length; N++) {
                var j = B[N], L = j.width;
                if (ce === void 0) ce = L;
                else if (ce !== L) {
                  g = !1;
                  break;
                }
                if (L = j.height, x === void 0) x = L;
                else if (x !== L) {
                  g = !1;
                  break;
                }
                delete j.width, delete j.height, j.transform === "none" && delete j.transform;
              }
              g && ce !== void 0 && x !== void 0 && (Z.setKeyframes(B), g = getComputedStyle(
                Z.target,
                Z.pseudoElement
              ), g.width !== ce || g.height !== x) && (g = B[0], g.width = ce, g.height = x, g = B[B.length - 1], g.width = ce, g.height = x, Z.setKeyframes(B));
            }
          }
          o();
        },
        function(v) {
          w.__reactViewTransition === T && (w.__reactViewTransition = null);
          try {
            if (typeof v == "object" && v !== null)
              switch (v.name) {
                case "InvalidStateError":
                  (v.message === "View transition was skipped because document visibility state is hidden." || v.message === "Skipping view transition because document visibility state has become hidden." || v.message === "Skipping view transition because viewport size changed." || v.message === "Transition was aborted because of invalid state") && (v = null);
              }
            v !== null && m(v);
          } finally {
            a(), n(), o();
          }
        }
      ), T.finished.finally(function() {
        for (var v = 0; v < O.length; v++)
          O[v].cancel();
        w.__reactViewTransition === T && (w.__reactViewTransition = null), s();
      }), T;
    } catch {
      return a(), n(), o(), null;
    }
  }
  function Oa(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Oa.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : F({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Oa.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, l = e.getAnimations({ subtree: !0 }), a = [], n = 0; n < l.length; n++) {
      var i = l[n].effect;
      i !== null && i.target === e && i.pseudoElement === t && a.push(l[n]);
    }
    return a;
  }, Oa.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function a0(e) {
    return {
      name: e,
      group: new Oa("group", e),
      imagePair: new Oa("image-pair", e),
      old: new Oa("old", e),
      new: new Oa("new", e)
    };
  }
  function Ht(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  Ht.prototype.addEventListener = function(e, t, l) {
    var a = null, n = null;
    if (!(l != null && typeof l != "boolean" && (a = l.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var i = this._eventListeners;
      if (i0(i, e, t, l) === -1) {
        var o = this, s = t;
        l != null && typeof l != "boolean" && l.once === !0 && (s = function(m) {
          o.removeEventListener(
            e,
            t,
            l
          ), typeof t == "function" ? t.call(this, m) : t.handleEvent(m);
        }), a !== null && (n = o.removeEventListener.bind(
          o,
          e,
          t,
          l
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = yn(l), i.push({
          type: e,
          listener: t,
          optionsOrUseCapture: l,
          attachedListener: s,
          cleanup: n
        }), h(
          this._fragmentFiber.child,
          !1,
          nv,
          e,
          s,
          a
        );
      }
      this._eventListeners = i;
    }
  };
  function nv(e, t, l, a) {
    return $(e).addEventListener(
      t,
      l,
      a
    ), !1;
  }
  Ht.prototype.removeEventListener = function(e, t, l) {
    var a = this._eventListeners;
    if (a !== null && (t = i0(
      a,
      e,
      t,
      l
    ), t !== -1)) {
      var n = a[t];
      l = n.attachedListener;
      var i = n.cleanup;
      n = yn(n.optionsOrUseCapture), h(
        this._fragmentFiber.child,
        !1,
        iv,
        e,
        l,
        n
      ), a.splice(t, 1), i !== null && i();
    }
  };
  function iv(e, t, l, a) {
    return $(e).removeEventListener(
      t,
      l,
      a
    ), !1;
  }
  function yn(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function n0(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function i0(e, t, l, a) {
    if (e.length === 0) return -1;
    a = n0(a);
    for (var n = 0; n < e.length; n++) {
      var i = e[n];
      if (i.type === t && i.listener === l && n0(i.optionsOrUseCapture) === a)
        return n;
    }
    return -1;
  }
  Ht.prototype.dispatchEvent = function(e) {
    var t = D(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = $(t);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !e.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (l)
        for (var n = 0; n < l.length; n++) {
          var i = l[n];
          a.addEventListener(
            i.type,
            i.attachedListener,
            yn(i.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), e = a.dispatchEvent(e), l)
        for (n = 0; n < l.length; n++)
          i = l[n], a.removeEventListener(
            i.type,
            i.attachedListener,
            yn(i.optionsOrUseCapture)
          );
      return t.removeChild(a), e;
    }
    return t.dispatchEvent(e);
  }, Ht.prototype.focus = function(e) {
    h(
      this._fragmentFiber.child,
      !0,
      o0,
      e,
      void 0,
      void 0
    );
  };
  function o0(e, t) {
    return e.tag === 6 ? !1 : (e = $(e), vv(e, t));
  }
  Ht.prototype.focusLast = function(e) {
    var t = [];
    h(
      this._fragmentFiber.child,
      !0,
      Ms,
      t,
      void 0,
      void 0
    );
    for (var l = t.length - 1; 0 <= l && !o0(t[l], e); l--) ;
  };
  function Ms(e, t) {
    return t.push(e), !1;
  }
  Ht.prototype.blur = function() {
    var e = D(
      this._fragmentFiber
    );
    e !== null && (e = $(e), e = mi(e).activeElement, e !== null && h(
      this._fragmentFiber.child,
      !1,
      ov,
      e,
      void 0,
      void 0
    ));
  };
  function ov(e, t) {
    return e.tag === 6 ? !1 : (e = $(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Ht.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), h(
      this._fragmentFiber.child,
      !1,
      rv,
      e,
      void 0,
      void 0
    );
  };
  function rv(e, t) {
    return e.tag === 6 || (e = $(e), t.observe(e)), !1;
  }
  Ht.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), h(
        this._fragmentFiber.child,
        !1,
        uv,
        e,
        void 0,
        void 0
      );
      for (var l = t = 0; l < It.length; l++) {
        var a = It[l];
        a.fragmentInstance === this && a.observer === e ? e.unobserve(a.instance) : It[t++] = a;
      }
      It.length = t;
    }
  };
  function uv(e, t) {
    return e.tag === 6 || (e = $(e), t.unobserve(e)), !1;
  }
  var It = [], Rs = !1;
  function sv(e, t, l) {
    It.push({
      fragmentInstance: e,
      observer: t,
      instance: l
    }), Rs || (Rs = !0, pv(function() {
      Rs = !1;
      var a = It;
      It = [];
      for (var n = 0; n < a.length; n++) {
        var i = a[n];
        i.observer.unobserve(i.instance);
      }
    }));
  }
  Ht.prototype.getClientRects = function() {
    var e = [];
    return h(
      this._fragmentFiber.child,
      !1,
      cv,
      e,
      void 0,
      void 0
    ), e;
  };
  function cv(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var l = e.ownerDocument.createRange();
      l.selectNodeContents(e), t.push.apply(t, l.getClientRects());
    } else
      e = $(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Ht.prototype.getRootNode = function(e) {
    var t = D(
      this._fragmentFiber
    );
    return t === null ? this : $(t).getRootNode(e);
  }, Ht.prototype.compareDocumentPosition = function(e) {
    var t = D(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    h(
      this._fragmentFiber.child,
      !1,
      Ms,
      l,
      void 0,
      void 0
    );
    var a = $(t);
    if (l.length === 0) {
      if (l = a, H(this._fragmentFiber)) {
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
        t != null && (l = t);
      }
      t = this._fragmentFiber;
      var n = a = l.compareDocumentPosition(e);
      return l === e ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = K(t)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (e = $(l).compareDocumentPosition(
        e
      ), n = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = $(l[0]), n = $(l[l.length - 1]);
    var i = H(this._fragmentFiber) ? t.parentElement : a;
    if (i == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = i.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, i = i.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var o = t.compareDocumentPosition(e), s = n.compareDocumentPosition(e), m = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return s = a && i && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === e || i && n === e || m || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === e || !i && n === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || fv(
      t,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function fv(e, t, l, a, n) {
    var i = ca(n);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (l = !!i)
        e: {
          for (; i !== null; ) {
            if (i.tag === 7 && (i === t || i.alternate === t)) {
              l = !0;
              break e;
            }
            i = i.return;
          }
          l = !1;
        }
      return l;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (i === null)
        return i = n.ownerDocument, n === i || n === i.documentElement || n === i.body;
      e: {
        for (i = t, t = D(t); i !== null; ) {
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
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!i) && !(t = i === l) && (t = Ce(
      l,
      i,
      we
    ), t === null ? t = !1 : (h(
      t,
      !0,
      Ve,
      i,
      l
    ), i = ge, ge = null, t = i !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!i) && !(t = i === a) && (t = Ce(
      a,
      i,
      we
    ), t === null ? t = !1 : (h(
      t,
      !0,
      _e,
      i,
      a
    ), i = ge, oe = ge = null, t = i !== null)), t) : !1;
  }
  function r0(e, t) {
    var l = e.ownerDocument.createRange();
    l.selectNodeContents(e), e = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  Ht.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(c(566));
    var t = [];
    h(
      this._fragmentFiber.child,
      !1,
      Ms,
      t,
      void 0,
      void 0
    );
    var l = e !== !1;
    if (t.length === 0) {
      var a = K(
        this._fragmentFiber
      );
      if (a = l ? a[1] || a[0] || D(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = $(a), r0(e, l);
        return;
      }
      if (a = $(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          l = "host" in a ? a.host : null, l !== null && l.scrollIntoView(e);
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = l ? t.length - 1 : 0; a !== (l ? -1 : t.length); ) {
      var n = t[a];
      n.tag === 6 ? (n = $(n), r0(n, l)) : $(n).scrollIntoView(e), a += l ? -1 : 1;
    }
  };
  function dv(e, t) {
    return e = $(e), u0(e, t), !1;
  }
  function u0(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function s0(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        e.addEventListener(
          n.type,
          n.attachedListener,
          yn(n.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(i) {
      for (var o = 0, s = 0; s < It.length; s++) {
        var m = It[s];
        (m.fragmentInstance !== t || m.observer !== i || m.instance !== e) && (It[o++] = m);
      }
      It.length = o, i.observe(e);
    }), u0(e, t));
  }
  function mv(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        e.removeEventListener(
          n.type,
          n.attachedListener,
          yn(n.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(i) {
      typeof i.rootMargin == "string" ? sv(
        t,
        i,
        e
      ) : i.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function Ds(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var l = t;
      switch (t = t.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Ds(l), Di(l);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(l);
    }
  }
  function hv(e, t, l, a) {
    for (; e.nodeType === 1; ) {
      var n = l;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[On])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (i = e.getAttribute("rel"), i === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (i !== n.rel || e.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || e.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (i = e.getAttribute("src"), (i !== (n.src == null ? null : n.src) || e.getAttribute("type") !== (n.type == null ? null : n.type) || e.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && i && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var i = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && e.getAttribute("name") === i)
          return e;
      } else return e;
      if (e = Qt(e.nextSibling), e === null) break;
    }
    return null;
  }
  function gv(e, t, l) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !l || (e = Qt(e.nextSibling), e === null)) return null;
    return e;
  }
  function c0(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Qt(e.nextSibling), e === null)) return null;
    return e;
  }
  function Us(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Hs(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function bv(e, t) {
    var l = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || l.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), l.removeEventListener("DOMContentLoaded", a);
      };
      l.addEventListener("DOMContentLoaded", a), e._reactRetry = a;
    }
  }
  function Qt(e) {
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
  var ks = null;
  function f0(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "/$" || l === "/&") {
          if (t === 0)
            return Qt(e.nextSibling);
          t--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function d0(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (t === 0) return e;
          t--;
        } else l !== "/$" && l !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function vv(e, t) {
    function l() {
      a = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var a = !1;
    try {
      e.ownerDocument.addEventListener("focus", l, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", l, !0);
    }
    return a;
  }
  function pv(e) {
    Im(function() {
      Im(function(t) {
        return e(t);
      });
    });
  }
  function m0(e, t, l) {
    switch (t = mi(l), e) {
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
  function h0(e, t, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && Re(e, t, a, null, Kb, n);
    }
    l.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === ll && (e.onclick = null), Di(e);
  }
  function Bs(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Di(e);
  }
  var Zt = /* @__PURE__ */ new Map(), g0 = /* @__PURE__ */ new Set();
  function hi(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var jl = te.d;
  te.d = {
    f: yv,
    r: xv,
    D: wv,
    C: Sv,
    L: Nv,
    m: _v,
    X: Tv,
    S: zv,
    M: Cv
  };
  function yv() {
    var e = jl.f(), t = Bo();
    return e || t;
  }
  function xv(e) {
    var t = ka(e);
    t !== null && t.tag === 5 && t.type === "form" ? vd(t) : jl.r(e);
  }
  var xn = typeof document > "u" ? null : document;
  function b0(e, t, l) {
    var a = xn;
    if (a && typeof t == "string" && t) {
      var n = Bt(t);
      n = 'link[rel="' + e + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), g0.has(n) || (g0.add(n), e = { rel: e, crossOrigin: l, href: t }, a.querySelector(n) === null && (t = a.createElement("link"), st(t, "link", e), Ie(t), a.head.appendChild(t)));
    }
  }
  function wv(e) {
    jl.D(e), b0("dns-prefetch", e, null);
  }
  function Sv(e, t) {
    jl.C(e, t), b0("preconnect", e, t);
  }
  function Nv(e, t, l) {
    jl.L(e, t, l);
    var a = xn;
    if (a && e && t) {
      var n = 'link[rel="preload"][as="' + Bt(t) + '"]';
      t === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + Bt(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + Bt(
        l.imageSizes
      ) + '"]')) : n += '[href="' + Bt(e) + '"]';
      var i = n;
      switch (t) {
        case "style":
          i = wn(e);
          break;
        case "script":
          i = Sn(e);
      }
      if (!(Zt.has(i) || (e = F(
        {
          rel: "preload",
          href: t === "image" && l && l.imageSrcSet ? void 0 : e,
          as: t
        },
        l
      ), Zt.set(i, e), a.querySelector(n) !== null || t === "style" && a.querySelector(gi(i)) || t === "script" && a.querySelector(bi(i))))) {
        var o = a.createElement("link");
        st(o, "link", e), t === "style" && (o[Ri] = !0, o.onload = o.onerror = function() {
          Ec(o);
        }), Ie(o), a.head.appendChild(o);
      }
    }
  }
  function _v(e, t) {
    jl.m(e, t);
    var l = xn;
    if (l && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", n = 'link[rel="modulepreload"][as="' + Bt(a) + '"][href="' + Bt(e) + '"]', i = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = Sn(e);
      }
      if (!Zt.has(i) && (e = F({ rel: "modulepreload", href: e }, t), Zt.set(i, e), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(bi(i)))
              return;
        }
        a = l.createElement("link"), st(a, "link", e), Ie(a), l.head.appendChild(a);
      }
    }
  }
  function zv(e, t, l) {
    jl.S(e, t, l);
    var a = xn;
    if (a && e) {
      var n = Ba(a).hoistableStyles, i = wn(e);
      t = t || "default";
      var o = n.get(i);
      if (!o) {
        var s = { loading: 0, preload: null };
        if (o = a.querySelector(
          gi(i)
        ))
          s.loading = 5;
        else {
          e = F(
            { rel: "stylesheet", href: e, "data-precedence": t },
            l
          ), (l = Zt.get(i)) && qs(e, l);
          var m = o = a.createElement("link");
          Ie(m), st(m, "link", e), m._p = new Promise(function(w, T) {
            m.onload = w, m.onerror = T;
          }), m.addEventListener("load", function() {
            s.loading |= 1;
          }), m.addEventListener("error", function() {
            s.loading |= 2;
          }), s.loading |= 4, Qo(o, t, a);
        }
        o = {
          type: "stylesheet",
          instance: o,
          count: 1,
          state: s
        }, n.set(i, o);
      }
    }
  }
  function Tv(e, t) {
    jl.X(e, t);
    var l = xn;
    if (l && e) {
      var a = Ba(l).hoistableScripts, n = Sn(e), i = a.get(n);
      i || (i = l.querySelector(bi(n)), i || (e = F({ src: e, async: !0 }, t), (t = Zt.get(n)) && Vs(e, t), i = l.createElement("script"), Ie(i), st(i, "link", e), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(n, i));
    }
  }
  function Cv(e, t) {
    jl.M(e, t);
    var l = xn;
    if (l && e) {
      var a = Ba(l).hoistableScripts, n = Sn(e), i = a.get(n);
      i || (i = l.querySelector(bi(n)), i || (e = F({ src: e, async: !0, type: "module" }, t), (t = Zt.get(n)) && Vs(e, t), i = l.createElement("script"), Ie(i), st(i, "link", e), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(n, i));
    }
  }
  function v0(e, t, l, a) {
    var n = (n = Ml.current) ? hi(n) : null;
    if (!n) throw Error(c(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = wn(l.href), t = Ba(
          n
        ).hoistableStyles, a = t.get(l), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          e = wn(l.href);
          var i = Ba(
            n
          ).hoistableStyles, o = i.get(e);
          if (o || (n = n.ownerDocument || n, o = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, i.set(e, o), (i = n.querySelector(
            gi(e)
          )) ? i._p || (o.instance = i, o.state.loading = 5) : (i = Zt.get(e), i || (i = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Zt.set(e, i)), Ev(
            n,
            e,
            i,
            o.state
          ))), t && a === null)
            throw Error(c(528, ""));
          return o;
        }
        if (t && a !== null)
          throw Error(c(529, ""));
        return null;
      case "script":
        return t = l.async, l = l.src, typeof l == "string" && t && typeof t != "function" && typeof t != "symbol" ? (l = Sn(l), t = Ba(
          n
        ).hoistableScripts, a = t.get(l), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(c(444, e));
    }
  }
  function wn(e) {
    return 'href="' + Bt(e) + '"';
  }
  function gi(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function p0(e) {
    return F({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function Ev(e, t, l, a) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[Ri] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[Ri] = !0, t.onload = t.onerror = Ec.bind(null, t), st(t, "link", l), Ie(t), e.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function Sn(e) {
    return '[src="' + Bt(e) + '"]';
  }
  function bi(e) {
    return "script[async]" + e;
  }
  function y0(e, t, l) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + Bt(l.href) + '"]'
          );
          if (a)
            return t.instance = a, Ie(a), a;
          var n = F({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), Ie(a), st(a, "style", n), Qo(a, l.precedence, e), t.instance = a;
        case "stylesheet":
          n = wn(l.href);
          var i = e.querySelector(
            gi(n)
          );
          if (i)
            return t.state.loading |= 4, t.instance = i, Ie(i), i;
          a = p0(l), (n = Zt.get(n)) && qs(a, n), i = (e.ownerDocument || e).createElement("link"), Ie(i);
          var o = i;
          return o._p = new Promise(function(s, m) {
            o.onload = s, o.onerror = m;
          }), st(i, "link", a), t.state.loading |= 4, Qo(i, l.precedence, e), t.instance = i;
        case "script":
          return i = Sn(l.src), (n = e.querySelector(
            bi(i)
          )) ? (t.instance = n, Ie(n), n) : (a = l, (n = Zt.get(i)) && (a = F({}, l), Vs(a, n)), e = e.ownerDocument || e, n = e.createElement("script"), Ie(n), st(n, "link", a), e.head.appendChild(n), t.instance = n);
        case "void":
          return null;
        default:
          throw Error(c(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Qo(a, l.precedence, e));
    return t.instance;
  }
  function Qo(e, t, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, i = n, o = 0; o < a.length; o++) {
      var s = a[o];
      if (s.dataset.precedence === t) i = s;
      else if (i !== n) break;
    }
    i ? i.parentNode.insertBefore(e, i.nextSibling) : (t = l.nodeType === 9 ? l.head : l, t.insertBefore(e, t.firstChild));
  }
  function qs(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Vs(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Zo = null;
  function x0(e, t, l) {
    if (Zo === null) {
      var a = /* @__PURE__ */ new Map(), n = Zo = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = Zo, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(e)) return a;
    for (a.set(e, null), l = l.getElementsByTagName(e), n = 0; n < l.length; n++) {
      var i = l[n];
      if (!(i[On] || i[nt] || e === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
        var o = i.getAttribute(t) || "";
        o = e + o;
        var s = a.get(o);
        s ? s.push(i) : a.set(o, [i]);
      }
    }
    return a;
  }
  function Ls(e, t, l) {
    e = e.ownerDocument || e, e.head.insertBefore(
      l,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function jv(e, t, l) {
    if (l === 1 || t.itemProp != null) return !1;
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
  function w0(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function S0(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function N0(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function _0(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += N0(t), e.suspenseyImages.push(t)), e = Mv.bind(e), t.decode().then(e, e));
  }
  function Av(e, t, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = wn(a.href), i = t.querySelector(
          gi(n)
        );
        if (i) {
          t = i._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = vi.bind(e), t.then(e, e)), l.state.loading |= 4, l.instance = i, Ie(i);
          return;
        }
        i = t.ownerDocument || t, a = p0(a), (n = Zt.get(n)) && qs(a, n), i = i.createElement("link"), Ie(i);
        var o = i;
        o._p = new Promise(function(s, m) {
          o.onload = s, o.onerror = m;
        }), st(i, "link", a), l.instance = i;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(l, t), (t = l.state.preload) && (l.state.loading & 3) === 0 && (e.count++, l = vi.bind(e), t.addEventListener("load", l), t.addEventListener("error", l));
    }
  }
  var Ko = 0;
  function Ov(e, t) {
    return e.stylesheets && e.count === 0 && $o(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (e.stylesheets && $o(e, e.stylesheets), e.unsuspend) {
          var i = e.unsuspend;
          e.unsuspend = null, i();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Ko === 0 && (Ko = 62500 * $b());
      var n = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && $o(e, e.stylesheets), e.unsuspend)) {
            var i = e.unsuspend;
            e.unsuspend = null, i();
          }
        },
        (e.imgBytes > Ko ? 50 : 800) + t
      );
      return e.unsuspend = l, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function z0(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) $o(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function vi() {
    this.count--, z0(this);
  }
  function Mv() {
    this.imgCount--, z0(this);
  }
  var Jo = null;
  function $o(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Jo = /* @__PURE__ */ new Map(), t.forEach(Rv, e), Jo = null, vi.call(e));
  }
  function Rv(e, t) {
    if (!(t.state.loading & 4)) {
      var l = Jo.get(e);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), Jo.set(e, l);
        for (var n = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), i = 0; i < n.length; i++) {
          var o = n[i];
          (o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (l.set(o.dataset.precedence, o), a = o);
        }
        a && l.set(null, a);
      }
      n = t.instance, o = n.getAttribute("data-precedence"), i = l.get(o) || a, i === a && l.set(null, n), l.set(o, n), this.count++, a = vi.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), i ? i.parentNode.insertBefore(n, i.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(n, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Nn = {
    $$typeof: re,
    Provider: null,
    Consumer: null,
    _currentValue: zt,
    _currentValue2: zt,
    _threadCount: 0
  };
  function Dv(e, t, l, a, n, i, o, s, m) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = wr(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = wr(0), this.hiddenUpdates = wr(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = i, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = m, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function T0(e, t, l, a, n, i, o, s, m, w, T, O) {
    return e = new Dv(
      e,
      t,
      l,
      o,
      m,
      w,
      T,
      O,
      s
    ), t = 1, i === !0 && (t |= 24), i = xt(3, null, null, t), e.current = i, i.stateNode = e, t = lu(), t.refCount++, e.pooledCache = t, t.refCount++, i.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: t
    }, ou(i), e;
  }
  function C0(e) {
    return e ? (e = Ja, e) : Ja;
  }
  function E0(e, t, l, a, n, i) {
    n = C0(n), a.context === null ? a.context = n : a.pendingContext = n, a = Gl(t), a.payload = { element: l }, i = i === void 0 ? null : i, i !== null && (a.callback = i), l = Xl(e, a, t), l !== null && (_t(l, e, t), Jn(l, e, t));
  }
  function j0(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var l = e.retryLane;
      e.retryLane = l !== 0 && l < t ? l : t;
    }
  }
  function Ys(e, t) {
    j0(e, t), (e = e.alternate) && j0(e, t);
  }
  function A0(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = ha(e, 67108864);
      t !== null && _t(t, e, 67108864), Ys(e, 67108864);
    }
  }
  function O0(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Ut();
      t = Sr(t);
      var l = ha(e, t);
      l !== null && _t(l, e, t), Ys(e, t);
    }
  }
  var _n = !0;
  function Uv(e, t, l, a) {
    var n = Q.T;
    Q.T = null;
    var i = te.p;
    try {
      te.p = 2, Gs(e, t, l, a);
    } finally {
      te.p = i, Q.T = n;
    }
  }
  function Hv(e, t, l, a) {
    var n = Q.T;
    Q.T = null;
    var i = te.p;
    try {
      te.p = 8, Gs(e, t, l, a);
    } finally {
      te.p = i, Q.T = n;
    }
  }
  function Gs(e, t, l, a) {
    if (_n) {
      var n = Xs(a);
      if (n === null)
        _s(
          e,
          t,
          a,
          Fo,
          l
        ), R0(e, a);
      else if (Bv(
        n,
        e,
        t,
        l,
        a
      ))
        a.stopPropagation();
      else if (R0(e, a), t & 4 && -1 < kv.indexOf(e)) {
        for (; n !== null; ) {
          var i = ka(n);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var o = sa(i.pendingLanes);
                  if (o !== 0) {
                    var s = i;
                    for (s.pendingLanes |= 2, s.entangledLanes |= 2; o; ) {
                      var m = 1 << 31 - Et(o);
                      s.entanglements[1] |= m, o &= ~m;
                    }
                    dl(i), (je & 6) === 0 && (Uo = Tt() + 500, ci(0));
                  }
                }
                break;
              case 31:
              case 13:
                s = ha(i, 2), s !== null && _t(s, i, 2), Bo(), Ys(i, 2);
            }
          if (i = Xs(a), i === null && _s(
            e,
            t,
            a,
            Fo,
            l
          ), i === n) break;
          n = i;
        }
        n !== null && a.stopPropagation();
      } else
        _s(
          e,
          t,
          a,
          null,
          l
        );
    }
  }
  function Xs(e) {
    return e = jr(e), Qs(e);
  }
  var Fo = null;
  function Qs(e) {
    if (Fo = null, e = ca(e), e !== null) {
      var t = S(e);
      if (t === null) e = null;
      else {
        var l = t.tag;
        if (l === 13) {
          if (e = y(t), e !== null) return e;
          e = null;
        } else if (l === 31) {
          if (e = C(t), e !== null) return e;
          e = null;
        } else if (l === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return Fo = e, null;
  }
  function M0(e) {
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
        switch ($h()) {
          case bc:
            return 2;
          case vc:
            return 8;
          case Ei:
          case Fh:
            return 32;
          case pc:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Zs = !1, la = null, aa = null, na = null, pi = /* @__PURE__ */ new Map(), yi = /* @__PURE__ */ new Map(), ia = [], kv = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function R0(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        la = null;
        break;
      case "dragenter":
      case "dragleave":
        aa = null;
        break;
      case "mouseover":
      case "mouseout":
        na = null;
        break;
      case "pointerover":
      case "pointerout":
        pi.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        yi.delete(t.pointerId);
    }
  }
  function xi(e, t, l, a, n, i) {
    return e === null || e.nativeEvent !== i ? (e = {
      blockedOn: t,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: i,
      targetContainers: [n]
    }, t !== null && (t = ka(t), t !== null && A0(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, n !== null && t.indexOf(n) === -1 && t.push(n), e);
  }
  function Bv(e, t, l, a, n) {
    switch (t) {
      case "focusin":
        return la = xi(
          la,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return aa = xi(
          aa,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return na = xi(
          na,
          e,
          t,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var i = n.pointerId;
        return pi.set(
          i,
          xi(
            pi.get(i) || null,
            e,
            t,
            l,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return i = n.pointerId, yi.set(
          i,
          xi(
            yi.get(i) || null,
            e,
            t,
            l,
            a,
            n
          )
        ), !0;
    }
    return !1;
  }
  function D0(e) {
    var t = ca(e.target);
    if (t !== null) {
      var l = S(t);
      if (l !== null) {
        if (t = l.tag, t === 13) {
          if (t = y(l), t !== null) {
            e.blockedOn = t, zc(e.priority, function() {
              O0(l);
            });
            return;
          }
        } else if (t === 31) {
          if (t = C(l), t !== null) {
            e.blockedOn = t, zc(e.priority, function() {
              O0(l);
            });
            return;
          }
        } else if (t === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Wo(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var l = Xs(e.nativeEvent);
      if (l === null) {
        l = e.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        Er = a, l.target.dispatchEvent(a), Er = null;
      } else
        return t = ka(l), t !== null && A0(t), e.blockedOn = l, !1;
      t.shift();
    }
    return !0;
  }
  function U0(e, t, l) {
    Wo(e) && l.delete(t);
  }
  function qv() {
    Zs = !1, la !== null && Wo(la) && (la = null), aa !== null && Wo(aa) && (aa = null), na !== null && Wo(na) && (na = null), pi.forEach(U0), yi.forEach(U0);
  }
  function Io(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Zs || (Zs = !0, r.unstable_scheduleCallback(
      r.unstable_NormalPriority,
      qv
    )));
  }
  var Po = null;
  function H0(e) {
    Po !== e && (Po = e, r.unstable_scheduleCallback(
      r.unstable_NormalPriority,
      function() {
        Po === e && (Po = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t], a = e[t + 1], n = e[t + 2];
          if (typeof a != "function") {
            if (Qs(a || l) === null)
              continue;
            break;
          }
          var i = ka(l);
          i !== null && (e.splice(t, 3), t -= 3, Cu(
            i,
            {
              pending: !0,
              data: n,
              method: l.method,
              action: a
            },
            a,
            n
          ));
        }
      }
    ));
  }
  function zn(e) {
    function t(m) {
      return Io(m, e);
    }
    la !== null && Io(la, e), aa !== null && Io(aa, e), na !== null && Io(na, e), pi.forEach(t), yi.forEach(t);
    for (var l = 0; l < ia.length; l++) {
      var a = ia[l];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < ia.length && (l = ia[0], l.blockedOn === null); )
      D0(l), l.blockedOn === null && ia.shift();
    if (l = (e.ownerDocument || e).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], i = l[a + 1], o = n[yt] || null;
        if (typeof i == "function")
          o || H0(l);
        else if (o) {
          var s = null;
          if (i && i.hasAttribute("formAction")) {
            if (n = i, o = i[yt] || null)
              s = o.formAction;
            else if (Qs(n) !== null) continue;
          } else s = o.action;
          typeof s == "function" ? l[a + 1] = s : (l.splice(a, 3), a -= 3), H0(l);
        }
      }
  }
  function k0() {
    function e(i) {
      i.canIntercept && i.info === "react-transition" && i.intercept({
        handler: function() {
          return new Promise(function(o) {
            return n = o;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      n !== null && (n(), n = null), a || setTimeout(l, 20);
    }
    function l() {
      if (!a && !navigation.transition) {
        var i = navigation.currentEntry;
        i && i.url != null && navigation.navigate(i.url, {
          state: i.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, n = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(l, 100), function() {
        a = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), n !== null && (n(), n = null);
      };
    }
  }
  function Ks(e) {
    this._internalRoot = e;
  }
  er.prototype.render = Ks.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(c(409));
    var l = t.current, a = Ut();
    E0(l, a, e, t, null, null);
  }, er.prototype.unmount = Ks.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      E0(e.current, 2, null, e, null, null), Bo(), t[Ha] = null;
    }
  };
  function er(e) {
    this._internalRoot = e;
  }
  er.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = _c();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < ia.length && t !== 0 && t < ia[l].priority; l++) ;
      ia.splice(l, 0, e), l === 0 && D0(e);
    }
  };
  var B0 = d.version;
  if (B0 !== "19.3.1")
    throw Error(
      c(
        527,
        B0,
        "19.3.1"
      )
    );
  te.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(c(188)) : (e = Object.keys(e).join(","), Error(c(268, e)));
    return e = _(t), e = e !== null ? A(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var Vv = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: Q,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var tr = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!tr.isDisabled && tr.supportsFiber)
      try {
        En = tr.inject(
          Vv
        ), Ct = tr;
      } catch {
      }
  }
  return Si.createRoot = function(e, t) {
    if (!p(e)) throw Error(c(299));
    var l = !1, a = "", n = Cd, i = Ed, o = jd;
    return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (n = t.onUncaughtError), t.onCaughtError !== void 0 && (i = t.onCaughtError), t.onRecoverableError !== void 0 && (o = t.onRecoverableError)), t = T0(
      e,
      1,
      !1,
      null,
      null,
      l,
      a,
      null,
      n,
      i,
      o,
      k0
    ), e[Ha] = t.current, Ns(e), new Ks(t);
  }, Si.hydrateRoot = function(e, t, l) {
    if (!p(e)) throw Error(c(299));
    var a = !1, n = "", i = Cd, o = Ed, s = jd, m = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (i = l.onUncaughtError), l.onCaughtError !== void 0 && (o = l.onCaughtError), l.onRecoverableError !== void 0 && (s = l.onRecoverableError), l.formState !== void 0 && (m = l.formState)), t = T0(
      e,
      1,
      !0,
      t,
      l ?? null,
      a,
      n,
      m,
      i,
      o,
      s,
      k0
    ), t.context = C0(null), l = t.current, a = Ut(), a = Sr(a), n = Gl(a), n.callback = null, Xl(l, n, a), l = a, t.current.lanes = l, An(t, l), dl(t), e[Ha] = t.current, Ns(e), new er(t);
  }, Si.version = "19.3.1", Si;
}
var J0;
function Fv() {
  if (J0) return $s.exports;
  J0 = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (d) {
        console.error(d);
      }
  }
  return r(), $s.exports = $v(), $s.exports;
}
var Wv = Fv(), I = oc();
const ir = /* @__PURE__ */ Yv(I), dh = I.createContext(null);
function Iv() {
  return I.useContext(dh) ?? void 0;
}
const Pv = ({ container: r, children: d }) => /* @__PURE__ */ u.jsx(dh.Provider, { value: r, children: d });
class e1 extends I.Component {
  constructor() {
    super(...arguments), this.state = {
      hasError: !1,
      error: null
    }, this.handleRetry = () => {
      this.setState({ hasError: !1, error: null });
    };
  }
  static getDerivedStateFromError(d) {
    return { hasError: !0, error: d };
  }
  componentDidCatch(d, f) {
    console.error(
      `[OpenHVAC] React render exception caught in <${this.props.name || "HassComponent"}>:`,
      d,
      f
    );
  }
  render() {
    if (this.state.hasError) {
      const d = this.props.name || "OpenHVAC Component", f = this.state.error?.message || "An unexpected rendering error occurred.";
      return /* @__PURE__ */ u.jsxs("div", { className: "p-4 rounded-xl border border-rose-500/30 bg-rose-950/40 text-rose-200 text-xs font-sans space-y-3 m-2 select-none", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ u.jsxs("div", { className: "flex items-center gap-2 font-semibold text-rose-400", children: [
            /* @__PURE__ */ u.jsx("span", { className: "text-sm", children: "⚠️" }),
            /* @__PURE__ */ u.jsxs("span", { children: [
              d,
              " Render Failure"
            ] })
          ] }),
          /* @__PURE__ */ u.jsx(
            "button",
            {
              onClick: this.handleRetry,
              className: "px-2.5 py-1 text-[11px] font-medium rounded-md bg-rose-500/20 hover:bg-rose-500/30 active:bg-rose-500/40 text-rose-300 border border-rose-500/30 transition-colors",
              children: "Retry Render"
            }
          )
        ] }),
        /* @__PURE__ */ u.jsx("p", { className: "font-mono text-[11px] text-rose-300/80 bg-rose-950/60 p-2 rounded border border-rose-900/50 break-all", children: f }),
        /* @__PURE__ */ u.jsx("p", { className: "text-[10px] text-rose-400/60", children: "The rest of your Home Assistant dashboard remains active. If this error persists, inspect your browser console logs for the full trace." })
      ] });
    }
    return this.props.children;
  }
}
function t1(r) {
  const d = new CSSStyleSheet();
  try {
    d.replaceSync(r);
  } catch (f) {
    console.warn("[HassBridge] Failed to construct CSSStyleSheet synchronously:", f);
  }
  return d;
}
function l1(r, d, f) {
  if ("adoptedStyleSheets" in r && Array.isArray(r.adoptedStyleSheets))
    r.adoptedStyleSheets = [...r.adoptedStyleSheets, d];
  else {
    const c = document.createElement("style");
    c.textContent = f, r.appendChild(c);
  }
}
function mh(r) {
  const { component: d, styles: f, onHassChange: c, cardSize: p = 4, getStubConfig: S } = r, y = t1(f);
  class C extends HTMLElement {
    constructor() {
      super(), this._shadowRoot = this.attachShadow({ mode: "open" }), l1(this._shadowRoot, y, f), this._appContainer = document.createElement("div"), this._appContainer.className = "ha-react-app-root w-full min-h-full dark", this._portalContainer = document.createElement("div"), this._portalContainer.className = "ha-react-portal-root dark", this._shadowRoot.appendChild(this._appContainer), this._shadowRoot.appendChild(this._portalContainer);
    }
    // --- Home Assistant Card Lifecycle ---
    setConfig(_) {
      this._config = _, this._render();
    }
    getCardSize() {
      return typeof p == "function" && this._config ? p(this._config) : typeof p == "number" ? p : 4;
    }
    static getStubConfig(_, A) {
      return S ? S(_, A) : {};
    }
    // --- Home Assistant Panel & Card State Sync ---
    set hass(_) {
      this._hass = _, this._syncTheme(), c && c(_), this._render();
    }
    set narrow(_) {
      this._narrow = _, this._render();
    }
    set panel(_) {
      this._panel = _, this._render();
    }
    // --- Web Component Mount / Unmount ---
    connectedCallback() {
      this._root || (this._root = Wv.createRoot(this._appContainer)), this._syncTheme(), this._render();
    }
    disconnectedCallback() {
      this._root && (this._root.unmount(), this._root = void 0);
    }
    _syncTheme() {
      this._hass?.themes?.darkMode !== !1 ? (this._appContainer.classList.add("dark"), this._portalContainer.classList.add("dark"), this._appContainer.classList.remove("light"), this._portalContainer.classList.remove("light")) : (this._appContainer.classList.remove("dark"), this._portalContainer.classList.remove("dark"), this._appContainer.classList.add("light"), this._portalContainer.classList.add("light"));
    }
    _render() {
      if (!this._root) return;
      const _ = {
        hass: this._hass,
        config: this._config,
        narrow: this._narrow,
        panel: this._panel
      }, A = d.displayName || d.name || "OpenHVAC";
      this._root.render(
        /* @__PURE__ */ u.jsx(e1, { name: A, children: /* @__PURE__ */ u.jsx(Pv, { container: this._portalContainer, children: /* @__PURE__ */ u.jsx(d, { ..._ }) }) })
      );
    }
  }
  return C;
}
const $0 = (r) => {
  let d;
  const f = /* @__PURE__ */ new Set(), c = (_, A) => {
    const h = typeof _ == "function" ? _(d) : _;
    if (!Object.is(h, d)) {
      const D = d;
      d = A ?? (typeof h != "object" || h === null) ? h : Object.assign({}, d, h), f.forEach((H) => H(d, D));
    }
  }, p = () => d, C = { setState: c, getState: p, getInitialState: () => E, subscribe: (_) => (f.add(_), () => f.delete(_)) }, E = d = r(c, p, C);
  return C;
}, a1 = ((r) => r ? $0(r) : $0), n1 = (r) => r;
function i1(r, d = n1) {
  const f = ir.useSyncExternalStore(
    r.subscribe,
    ir.useCallback(() => d(r.getState()), [r, d]),
    () => d(r.getInitialState())
  );
  return ir.useDebugValue(f), f;
}
const F0 = (r) => {
  const d = a1(r), f = (c) => i1(d, c);
  return Object.assign(f, d), f;
}, o1 = ((r) => r ? F0(r) : F0);
async function hl(r, d) {
  if (!r?.connection) return null;
  try {
    return await r.connection.sendMessagePromise(d);
  } catch (f) {
    return console.error(`WebSocket RPC failed [${d.type}]:`, f), null;
  }
}
const r1 = (r, d) => ({
  fleetNodes: [],
  unmanagedCandidates: [],
  fleetSummary: null,
  isLoading: !0,
  isRefreshing: !1,
  subscribeFleet: async () => {
    const { hass: f, fetchFleet: c } = d();
    if (!f?.connection) return () => {
    };
    r({ isLoading: !0 });
    try {
      return await f.connection.subscribeMessage(
        (S) => {
          if (!(!S || !S.event))
            switch (S.event) {
              case "snapshot": {
                const y = S.data, C = y?.managed_nodes || S.managed_nodes || [], E = y?.unmanaged_candidates || S.unmanaged_candidates || [], _ = y?.summary || null;
                r((A) => {
                  const h = { ...A.selectedBrands }, D = { ...A.selectedVersions };
                  for (const H of C)
                    h[H.node_id] || (h[H.node_id] = H.brand), D[H.node_id] || (D[H.node_id] = H.latest_version || H.installed_version);
                  return {
                    fleetNodes: C,
                    unmanagedCandidates: E,
                    fleetSummary: _,
                    isLoading: !1,
                    selectedBrands: h,
                    selectedVersions: D
                  };
                });
                break;
              }
              case "ota_progress": {
                const { node_id: y, in_progress: C, progress: E, status: _ } = S.data;
                r((A) => ({
                  fleetNodes: A.fleetNodes.map(
                    (h) => h.node_id === y ? {
                      ...h,
                      ota_in_progress: C,
                      ota_progress: E,
                      status_message: _
                    } : h
                  )
                }));
                break;
              }
              case "node_status": {
                const { node_id: y, is_online: C } = S.data;
                r((E) => ({
                  fleetNodes: E.fleetNodes.map(
                    (_) => _.node_id === y ? { ..._, is_online: C } : _
                  )
                }));
                break;
              }
              case "node_registered":
              case "node_updated": {
                const y = S.data.node;
                r((C) => ({
                  fleetNodes: C.fleetNodes.some(
                    (_) => _.node_id === y.node_id
                  ) ? C.fleetNodes.map(
                    (_) => _.node_id === y.node_id ? y : _
                  ) : [...C.fleetNodes, y]
                }));
                break;
              }
              case "node_unregistered": {
                const { node_id: y } = S.data;
                r((C) => ({
                  fleetNodes: C.fleetNodes.filter((E) => E.node_id !== y)
                }));
                break;
              }
              case "candidates_updated": {
                r({ unmanagedCandidates: S.data.candidates || [] });
                break;
              }
            }
        },
        { type: "linkerlabs/fleet/subscribe" }
      );
    } catch (p) {
      return console.warn("WebSocket subscription fallback to polling:", p), await c(), () => {
      };
    }
  },
  fetchFleet: async (f = !1) => {
    const { hass: c } = d();
    if (!c) return;
    f || r({ isLoading: !0 });
    const p = await hl(c, {
      type: "linkerlabs/fleet/get_devices"
    });
    if (p) {
      const S = p.managed_nodes || [], y = p.unmanaged_candidates || [], C = p.summary || null;
      r((E) => {
        const _ = { ...E.selectedBrands }, A = { ...E.selectedVersions };
        for (const h of S)
          _[h.node_id] || (_[h.node_id] = h.brand), A[h.node_id] || (A[h.node_id] = h.latest_version || h.installed_version);
        return {
          fleetNodes: S,
          unmanagedCandidates: y,
          fleetSummary: C,
          isLoading: !1,
          selectedBrands: _,
          selectedVersions: A
        };
      });
    } else
      r({ isLoading: !1 });
  },
  refreshFleet: async () => {
    const { hass: f, fetchFleet: c } = d();
    if (f) {
      r({ isRefreshing: !0 });
      try {
        await hl(f, { type: "linkerlabs/fleet/refresh" }), await hl(f, { type: "linkerlabs/fleet/probe_node" }), await c(!0);
      } catch (p) {
        console.error("Fleet refresh failed:", p);
      } finally {
        r({ isRefreshing: !1 });
      }
    }
  },
  probeNode: async (f) => {
    const { hass: c, fetchFleet: p } = d();
    if (!c) return;
    const S = {
      type: "linkerlabs/fleet/probe_node"
    };
    f && (S.entry_id = f), await hl(c, S), await p(!0);
  },
  restartNode: async (f) => {
    const { hass: c } = d();
    return c ? (await hl(c, {
      type: "linkerlabs/fleet/restart_node",
      entry_id: f
    }))?.success ?? !1 : !1;
  },
  adoptCandidate: async (f) => {
    const { hass: c, unmanagedCandidates: p, fetchFleet: S } = d(), y = p.find(
      (E) => E.entry_id === f || E.mac === f
    );
    if (!y || !c) return !1;
    const C = await hl(c, {
      type: "linkerlabs/fleet/adopt_device",
      entry_id: y.entry_id,
      mac: y.mac,
      host: y.host
    });
    return C && C.success !== !1 ? (await S(!0), !0) : !1;
  }
}), u1 = (r, d) => ({
  selectedBrands: {},
  selectedVersions: {},
  submitting: {},
  errors: {},
  changelogCache: {},
  setSelectedBrand: (f, c) => {
    r((p) => ({
      selectedBrands: { ...p.selectedBrands, [f]: c }
    }));
  },
  setSelectedVersion: (f, c) => {
    r((p) => ({
      selectedVersions: { ...p.selectedVersions, [f]: c }
    }));
  },
  flashNode: async (f) => {
    const { hass: c, selectedBrands: p, selectedVersions: S, fetchFleet: y } = d();
    if (!c?.connection) return;
    const C = p[f.node_id] || f.brand, E = S[f.node_id] || f.latest_version;
    r((_) => ({
      submitting: { ..._.submitting, [f.node_id]: !0 },
      errors: { ..._.errors, [f.node_id]: "" }
    }));
    try {
      await c.connection.sendMessagePromise({
        type: "linkerlabs/fleet/flash_node",
        entry_id: f.entry_id,
        target_brand: C,
        target_version: E
      }), await y(!0);
    } catch (_) {
      const A = _ instanceof Error ? _.message : String(_);
      r((h) => ({
        errors: { ...h.errors, [f.node_id]: A }
      }));
    } finally {
      r((_) => ({
        submitting: { ..._.submitting, [f.node_id]: !1 }
      }));
    }
  },
  flashEntity: async (f, c, p) => {
    const { hass: S } = d();
    if (S) {
      r((y) => ({
        submitting: { ...y.submitting, [f]: !0 },
        errors: { ...y.errors, [f]: "" }
      }));
      try {
        await S.callService("linkerlabs", "flash_firmware", {
          entity_id: f,
          target_brand: c,
          target_version: p
        });
      } catch (y) {
        const C = y instanceof Error ? y.message : String(y);
        r((E) => ({
          errors: { ...E.errors, [f]: C }
        }));
      } finally {
        r((y) => ({
          submitting: { ...y.submitting, [f]: !1 }
        }));
      }
    }
  },
  rollbackNode: async (f) => {
    const { hass: c, fleetNodes: p, fetchFleet: S } = d(), y = p.find(
      (E) => E.node_id === f || E.entry_id === f
    );
    if (!y || !c) return !1;
    const C = await hl(c, {
      type: "linkerlabs/fleet/rollback_node",
      entry_id: y.entry_id,
      node_id: y.node_id
    });
    return C && C.success !== !1 ? (await S(!0), !0) : !1;
  },
  cancelFlash: async (f) => {
    const { hass: c, fleetNodes: p, fetchFleet: S } = d(), y = p.find(
      (E) => E.node_id === f || E.entry_id === f
    );
    if (!y || !c) return !1;
    const C = await hl(c, {
      type: "linkerlabs/fleet/cancel_flash",
      entry_id: y.entry_id,
      node_id: y.node_id
    });
    return C && C.success !== !1 ? (await S(!0), !0) : !1;
  },
  batchFlash: async (f, c, p) => {
    const { hass: S, fleetNodes: y, selectedBrands: C, selectedVersions: E, fetchFleet: _ } = d();
    if (!S) return;
    const A = p ? y.filter((h) => p.includes(h.node_id)) : y.filter((h) => h.is_online !== !1);
    for (const h of A) {
      const D = c || C[h.node_id] || h.brand, H = f || E[h.node_id] || h.latest_version;
      r((K) => ({
        submitting: { ...K.submitting, [h.node_id]: !0 }
      }));
      try {
        await S.connection.sendMessagePromise({
          type: "linkerlabs/fleet/flash_node",
          entry_id: h.entry_id,
          target_brand: D,
          target_version: H
        });
      } catch (K) {
        const le = K instanceof Error ? K.message : String(K);
        r(($) => ({
          errors: { ...$.errors, [h.node_id]: le }
        }));
      } finally {
        r((K) => ({
          submitting: { ...K.submitting, [h.node_id]: !1 }
        }));
      }
    }
    await _(!0);
  },
  getReleaseNotes: async (f) => {
    const { hass: c, changelogCache: p } = d(), S = f || "latest";
    if (p[S])
      return p[S];
    const y = await hl(c, {
      type: "linkerlabs/fleet/get_release_notes",
      version: S
    });
    return y && y.release_notes ? (r((C) => ({
      changelogCache: {
        ...C.changelogCache,
        [S]: y.release_notes
      }
    })), y.release_notes) : null;
  }
}), s1 = (r, d) => ({
  subscribeTerminal: async (f, c, p, S) => {
    const { hass: y } = d();
    if (!y?.connection) return () => {
    };
    try {
      return await y.connection.subscribeMessage(
        (E) => {
          E?.type === "line" && E.line ? c(E.line) : E?.type === "history" && Array.isArray(E.history) ? p?.(E.history) : E?.type === "state" && E.state && S?.(E.state, E.detail);
        },
        {
          type: "linkerlabs/terminal/subscribe",
          entry_id: f
        }
      );
    } catch (C) {
      const E = C instanceof Error ? C.message : String(C);
      return S?.("error", E), () => {
      };
    }
  },
  sendTerminalData: async (f, c) => (await hl(d().hass, {
    type: "linkerlabs/terminal/send",
    entry_id: f,
    data: c
  }))?.success ?? !1
}), c1 = (r, d) => ({
  expandedNodes: /* @__PURE__ */ new Set(),
  searchQuery: "",
  filterStatus: "all",
  activeModal: { type: null, node: null },
  setSearchQuery: (f) => r({ searchQuery: f }),
  setFilterStatus: (f) => r({ filterStatus: f }),
  toggleAccordion: (f) => {
    const { expandedNodes: c, fleetNodes: p, probeNode: S } = d(), y = new Set(c);
    if (y.has(f))
      y.delete(f);
    else {
      y.add(f);
      const C = p.find((E) => E.node_id === f);
      C && S(C.entry_id);
    }
    r({ expandedNodes: y });
  },
  expandAll: () => {
    const { fleetNodes: f } = d();
    r({ expandedNodes: new Set(f.map((c) => c.node_id)) });
  },
  collapseAll: () => {
    r({ expandedNodes: /* @__PURE__ */ new Set() });
  },
  setActiveModal: (f, c = null) => {
    r({ activeModal: { type: f, node: c ?? null } });
  }
}), mt = o1((r, d, f) => ({
  hass: null,
  setHass: (c) => {
    r({ hass: c });
  },
  ...r1(r, d),
  ...u1(r, d),
  ...s1(r, d),
  ...c1(r, d)
}));
function f1(r) {
  if (r == null || r === "") return "N/A";
  const d = typeof r == "number" ? r : parseInt(String(r), 10);
  if (isNaN(d)) return String(r);
  const f = Math.floor(d / 3600), c = Math.floor(d % 3600 / 60);
  return f > 24 ? `${Math.floor(f / 24)}d ${f % 24}h` : `${f}h ${c}m`;
}
function d1(r) {
  return {
    mitsubishi: "Mitsubishi Electric (CN105)",
    daikin: "Daikin (S21)",
    midea: "Midea / Carrier / Pioneer",
    panasonic: "Panasonic (CZ-TACG1)",
    hisense: "Hisense (UART)"
  }[r.toLowerCase()] || r.toUpperCase();
}
function m1(r) {
  if (r == null || r === "")
    return { bars: 0, label: "Unknown", raw: "N/A", color: "text-slate-500" };
  const d = String(r), f = typeof r == "number" ? r : parseInt(d, 10);
  return isNaN(f) ? { bars: 0, label: d, raw: d, color: "text-slate-500" } : f >= -60 ? { bars: 4, label: `${f} dBm (Excellent)`, raw: `${f} dBm`, color: "text-emerald-400" } : f >= -70 ? { bars: 3, label: `${f} dBm (Good)`, raw: `${f} dBm`, color: "text-emerald-400" } : f >= -80 ? { bars: 2, label: `${f} dBm (Fair)`, raw: `${f} dBm`, color: "text-amber-400" } : { bars: 1, label: `${f} dBm (Weak)`, raw: `${f} dBm`, color: "text-rose-400" };
}
function h1(r) {
  if (r == null || r === "")
    return { status: "normal", label: "N/A", volts: null, badgeClass: "text-slate-400" };
  const d = typeof r == "number" ? r : parseFloat(String(r));
  return isNaN(d) ? { status: "normal", label: String(r), volts: null, badgeClass: "text-slate-400" } : d >= 3.15 && d <= 3.45 ? { status: "normal", label: `${d.toFixed(2)}V`, volts: d, badgeClass: "text-emerald-400" } : d >= 3 && d <= 3.6 ? { status: "warning", label: `${d.toFixed(2)}V (Marginal)`, volts: d, badgeClass: "text-amber-400" } : { status: "critical", label: `${d.toFixed(2)}V (Fault)`, volts: d, badgeClass: "text-rose-400 font-bold" };
}
function g1(r, d) {
  const c = mt((p) => p.hass);
  return I.useMemo(() => {
    const p = Object.values(r.diagnostics || {}), S = (q) => {
      const de = p.find(q);
      if (!de) return null;
      const ne = c?.states?.[de.entity_id];
      return ne && ne.state !== "unavailable" && ne.state !== "unknown" ? ne.state : de.state || null;
    }, y = S((q) => q.entity_id.includes("supply_voltage") || q.entity_id.includes("voltage")), E = S((q) => q.entity_id.includes("power_supply_fault")) === "on", _ = h1(y), A = S(
      (q) => q.entity_id.includes("bus_cable_disconnected") || q.entity_id.includes("silent")
    ), h = S((q) => q.entity_id.includes("bus_polarity")), D = S((q) => q.entity_id.includes("bus_protocol_port")) || "UART2 (CN105/S21)", H = A === "on", K = h === "on", le = !H && !K, $ = S((q) => q.entity_id.includes("reset_reason")) || "Power-on / Normal", ge = S((q) => q.entity_id.includes("boot_count")) || "1", oe = r.active_slot || "ota_0", Ve = S((q) => q.entity_id.includes("outdoor_temperature")), _e = S((q) => q.entity_id.includes("compressor_frequency")), we = S((q) => q.entity_id.includes("wifi_signal") || q.entity_id.includes("wifi")), Ce = m1(we), F = S((q) => q.entity_id.includes("uptime")), U = f1(F), fe = [];
    return E && fe.push("24VAC / 3V3 Rail Power Fault Detected"), H && fe.push("HVAC Comm Cable Disconnected or Silent"), K && fe.push("HVAC UART Bus Polarity Reversed"), {
      voltage: {
        raw: y ? `${y} V` : "3.30 V",
        volts: _.volts,
        isFault: E,
        health: _
      },
      bus: {
        cableDisconnected: H,
        polarityReversed: K,
        port: D,
        isHealthy: le
      },
      silicon: {
        resetReason: $,
        bootCount: ge,
        activeSlot: oe
      },
      hvac: {
        outdoorTemp: Ve ? `${Ve}°C` : null,
        compressorHz: _e ? `${_e} Hz` : null
      },
      network: {
        wifiSignal: Ce,
        uptime: U,
        host: r.host,
        port: r.ota_port
      },
      hasAlert: fe.length > 0,
      alertMessages: fe
    };
  }, [r, c]);
}
function hh(r) {
  var d, f, c = "";
  if (typeof r == "string" || typeof r == "number") c += r;
  else if (typeof r == "object") if (Array.isArray(r)) {
    var p = r.length;
    for (d = 0; d < p; d++) r[d] && (f = hh(r[d])) && (c && (c += " "), c += f);
  } else for (f in r) r[f] && (c && (c += " "), c += f);
  return c;
}
function gh() {
  for (var r, d, f = 0, c = "", p = arguments.length; f < p; f++) (r = arguments[f]) && (d = hh(r)) && (c && (c += " "), c += d);
  return c;
}
const W0 = (r) => typeof r == "boolean" ? `${r}` : r === 0 ? "0" : r, I0 = gh, bh = (r, d) => (f) => {
  var c;
  if (d?.variants == null) return I0(r, f?.class, f?.className);
  const { variants: p, defaultVariants: S } = d, y = Object.keys(p).map((_) => {
    const A = f?.[_], h = S?.[_];
    if (A === null) return null;
    const D = W0(A) || W0(h);
    return p[_][D];
  }), C = f && Object.entries(f).reduce((_, A) => {
    let [h, D] = A;
    return D === void 0 || (_[h] = D), _;
  }, {}), E = d == null || (c = d.compoundVariants) === null || c === void 0 ? void 0 : c.reduce((_, A) => {
    let { class: h, className: D, ...H } = A;
    return Object.entries(H).every((K) => {
      let [le, $] = K;
      return Array.isArray($) ? $.includes({
        ...S,
        ...C
      }[le]) : {
        ...S,
        ...C
      }[le] === $;
    }) ? [
      ..._,
      h,
      D
    ] : _;
  }, []);
  return I0(r, y, E, f?.class, f?.className);
}, b1 = (r, d) => {
  const f = new Array(r.length + d.length);
  for (let c = 0; c < r.length; c++)
    f[c] = r[c];
  for (let c = 0; c < d.length; c++)
    f[r.length + c] = d[c];
  return f;
}, v1 = (r, d) => ({
  classGroupId: r,
  validator: d
}), vh = (r = /* @__PURE__ */ new Map(), d = null, f) => ({
  nextPart: r,
  validators: d,
  classGroupId: f
}), or = "-", P0 = [], p1 = "arbitrary..", y1 = (r) => {
  const d = w1(r), {
    conflictingClassGroups: f,
    conflictingClassGroupModifiers: c
  } = r;
  return {
    getClassGroupId: (y) => {
      if (y.startsWith("[") && y.endsWith("]"))
        return x1(y);
      const C = y.split(or), E = C[0] === "" && C.length > 1 ? 1 : 0;
      return ph(C, E, d);
    },
    getConflictingClassGroupIds: (y, C) => {
      if (C) {
        const E = c[y], _ = f[y];
        return E ? _ ? b1(_, E) : E : _ || P0;
      }
      return f[y] || P0;
    }
  };
}, ph = (r, d, f) => {
  if (r.length - d === 0)
    return f.classGroupId;
  const p = r[d], S = f.nextPart.get(p);
  if (S) {
    const _ = ph(r, d + 1, S);
    if (_) return _;
  }
  const y = f.validators;
  if (y === null)
    return;
  const C = d === 0 ? r.join(or) : r.slice(d).join(or), E = y.length;
  for (let _ = 0; _ < E; _++) {
    const A = y[_];
    if (A.validator(C))
      return A.classGroupId;
  }
}, x1 = (r) => r.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const d = r.slice(1, -1), f = d.indexOf(":"), c = d.slice(0, f);
  return c ? p1 + c : void 0;
})(), w1 = (r) => {
  const {
    theme: d,
    classGroups: f
  } = r;
  return S1(f, d);
}, S1 = (r, d) => {
  const f = vh();
  for (const c in r) {
    const p = r[c];
    rc(p, f, c, d);
  }
  return f;
}, rc = (r, d, f, c) => {
  const p = r.length;
  for (let S = 0; S < p; S++) {
    const y = r[S];
    N1(y, d, f, c);
  }
}, N1 = (r, d, f, c) => {
  if (typeof r == "string") {
    _1(r, d, f);
    return;
  }
  if (typeof r == "function") {
    z1(r, d, f, c);
    return;
  }
  T1(r, d, f, c);
}, _1 = (r, d, f) => {
  const c = r === "" ? d : yh(d, r);
  c.classGroupId = f;
}, z1 = (r, d, f, c) => {
  if (C1(r)) {
    rc(r(c), d, f, c);
    return;
  }
  d.validators === null && (d.validators = []), d.validators.push(v1(f, r));
}, T1 = (r, d, f, c) => {
  const p = Object.entries(r), S = p.length;
  for (let y = 0; y < S; y++) {
    const [C, E] = p[y];
    rc(E, yh(d, C), f, c);
  }
}, yh = (r, d) => {
  let f = r;
  const c = d.split(or), p = c.length;
  for (let S = 0; S < p; S++) {
    const y = c[S];
    let C = f.nextPart.get(y);
    C || (C = vh(), f.nextPart.set(y, C)), f = C;
  }
  return f;
}, C1 = (r) => "isThemeGetter" in r && r.isThemeGetter === !0, E1 = (r) => {
  if (r < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let d = 0, f = /* @__PURE__ */ Object.create(null), c = /* @__PURE__ */ Object.create(null);
  const p = (S, y) => {
    f[S] = y, d++, d > r && (d = 0, c = f, f = /* @__PURE__ */ Object.create(null));
  };
  return {
    get(S) {
      let y = f[S];
      if (y !== void 0)
        return y;
      if ((y = c[S]) !== void 0)
        return p(S, y), y;
    },
    set(S, y) {
      S in f ? f[S] = y : p(S, y);
    }
  };
}, tc = "!", eh = ":", j1 = [], th = (r, d, f, c, p) => ({
  modifiers: r,
  hasImportantModifier: d,
  baseClassName: f,
  maybePostfixModifierPosition: c,
  isExternal: p
}), A1 = (r) => {
  const {
    prefix: d,
    experimentalParseClassName: f
  } = r;
  let c = (p) => {
    const S = [];
    let y = 0, C = 0, E = 0, _;
    const A = p.length;
    for (let le = 0; le < A; le++) {
      const $ = p[le];
      if (y === 0 && C === 0) {
        if ($ === eh) {
          S.push(p.slice(E, le)), E = le + 1;
          continue;
        }
        if ($ === "/") {
          _ = le;
          continue;
        }
      }
      $ === "[" ? y++ : $ === "]" ? y-- : $ === "(" ? C++ : $ === ")" && C--;
    }
    const h = S.length === 0 ? p : p.slice(E);
    let D = h, H = !1;
    h.endsWith(tc) ? (D = h.slice(0, -1), H = !0) : (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      h.startsWith(tc) && (D = h.slice(1), H = !0)
    );
    const K = _ && _ > E ? _ - E : void 0;
    return th(S, H, D, K);
  };
  if (d) {
    const p = d + eh, S = c;
    c = (y) => y.startsWith(p) ? S(y.slice(p.length)) : th(j1, !1, y, void 0, !0);
  }
  if (f) {
    const p = c;
    c = (S) => f({
      className: S,
      parseClassName: p
    });
  }
  return c;
}, O1 = (r) => {
  const d = /* @__PURE__ */ new Map();
  return r.orderSensitiveModifiers.forEach((f, c) => {
    d.set(f, 1e6 + c);
  }), (f) => {
    const c = [];
    let p = [];
    for (let S = 0; S < f.length; S++) {
      const y = f[S], C = y[0] === "[", E = d.has(y);
      C || E ? (p.length > 0 && (p.sort(), c.push(...p), p = []), c.push(y)) : p.push(y);
    }
    return p.length > 0 && (p.sort(), c.push(...p)), c;
  };
}, M1 = (r) => ({
  cache: E1(r.cacheSize),
  parseClassName: A1(r),
  sortModifiers: O1(r),
  postfixLookupClassGroupIds: R1(r),
  ...y1(r)
}), R1 = (r) => {
  const d = /* @__PURE__ */ Object.create(null), f = r.postfixLookupClassGroups;
  if (f)
    for (let c = 0; c < f.length; c++)
      d[f[c]] = !0;
  return d;
}, D1 = /\s+/, U1 = (r, d) => {
  const {
    parseClassName: f,
    getClassGroupId: c,
    getConflictingClassGroupIds: p,
    sortModifiers: S,
    postfixLookupClassGroupIds: y
  } = d, C = [], E = r.trim().split(D1);
  let _ = "";
  for (let A = E.length - 1; A >= 0; A -= 1) {
    const h = E[A], {
      isExternal: D,
      modifiers: H,
      hasImportantModifier: K,
      baseClassName: le,
      maybePostfixModifierPosition: $
    } = f(h);
    if (D) {
      _ = h + (_.length > 0 ? " " + _ : _);
      continue;
    }
    let ge = !!$, oe;
    if (ge) {
      const F = le.substring(0, $);
      oe = c(F);
      const U = oe && y[oe] ? c(le) : void 0;
      U && U !== oe && (oe = U, ge = !1);
    } else
      oe = c(le);
    if (!oe) {
      if (!ge) {
        _ = h + (_.length > 0 ? " " + _ : _);
        continue;
      }
      if (oe = c(le), !oe) {
        _ = h + (_.length > 0 ? " " + _ : _);
        continue;
      }
      ge = !1;
    }
    const Ve = H.length === 0 ? "" : H.length === 1 ? H[0] : S(H).join(":"), _e = K ? Ve + tc : Ve, we = _e + oe;
    if (C.indexOf(we) > -1)
      continue;
    C.push(we);
    const Ce = p(oe, ge);
    for (let F = 0; F < Ce.length; ++F) {
      const U = Ce[F];
      C.push(_e + U);
    }
    _ = h + (_.length > 0 ? " " + _ : _);
  }
  return _;
}, H1 = (...r) => {
  let d = 0, f, c, p = "";
  for (; d < r.length; )
    (f = r[d++]) && (c = xh(f)) && (p && (p += " "), p += c);
  return p;
}, xh = (r) => {
  if (typeof r == "string")
    return r;
  let d, f = "";
  for (let c = 0; c < r.length; c++)
    r[c] && (d = xh(r[c])) && (f && (f += " "), f += d);
  return f;
}, k1 = (r, ...d) => {
  let f, c, p, S;
  const y = (E) => {
    const _ = d.reduce((A, h) => h(A), r());
    return f = M1(_), c = f.cache.get, p = f.cache.set, S = C, C(E);
  }, C = (E) => {
    const _ = c(E);
    if (_)
      return _;
    const A = U1(E, f);
    return p(E, A), A;
  };
  return S = y, (...E) => S(H1(...E));
}, B1 = [], We = (r) => {
  const d = (f) => f[r] || B1;
  return d.isThemeGetter = !0, d.themeKey = r, d;
}, wh = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Sh = /^\((?:(\w[\w-]*):)?(.+)\)$/i, q1 = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, V1 = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, L1 = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, Y1 = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark)\(.+\)$/, G1 = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, X1 = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, ra = (r) => q1.test(r), he = (r) => !!r && !Number.isNaN(Number(r)), ml = (r) => !!r && Number.isInteger(Number(r)), ec = (r) => r.endsWith("%") && he(r.slice(0, -1)), Al = (r) => V1.test(r), Nh = () => !0, Q1 = (r) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  L1.test(r) && !Y1.test(r)
), uc = () => !1, Z1 = (r) => G1.test(r), K1 = (r) => X1.test(r), J1 = (r) => !Y(r) && !G(r), $1 = (r) => r.startsWith("@container") && (r[10] === "/" && r[11] !== void 0 || r[11] === "s" && r[16] !== void 0 && r.startsWith("-size/", 10) || r[11] === "n" && r[18] !== void 0 && r.startsWith("-normal/", 10)), F1 = (r) => ua(r, Th, uc), Y = (r) => wh.test(r), Ma = (r) => ua(r, Ch, Q1), lh = (r) => ua(r, np, he), W1 = (r) => ua(r, jh, Nh), I1 = (r) => ua(r, Eh, uc), ah = (r) => ua(r, _h, uc), P1 = (r) => ua(r, zh, K1), lr = (r) => ua(r, Ah, Z1), G = (r) => Sh.test(r), Ni = (r) => Ra(r, Ch), ep = (r) => Ra(r, Eh), nh = (r) => Ra(r, _h), tp = (r) => Ra(r, Th), lp = (r) => Ra(r, zh), ar = (r) => Ra(r, Ah, !0), ap = (r) => Ra(r, jh, !0), ua = (r, d, f) => {
  const c = wh.exec(r);
  return c ? c[1] ? d(c[1]) : f(c[2]) : !1;
}, Ra = (r, d, f = !1) => {
  const c = Sh.exec(r);
  return c ? c[1] ? d(c[1]) : f : !1;
}, _h = (r) => r === "position" || r === "percentage", zh = (r) => r === "image" || r === "url", Th = (r) => r === "length" || r === "size" || r === "bg-size", Ch = (r) => r === "length", np = (r) => r === "number", Eh = (r) => r === "family-name", jh = (r) => r === "number" || r === "weight", Ah = (r) => r === "shadow", ip = () => {
  const r = We("color"), d = We("font"), f = We("text"), c = We("font-weight"), p = We("tracking"), S = We("leading"), y = We("breakpoint"), C = We("container"), E = We("spacing"), _ = We("radius"), A = We("shadow"), h = We("inset-shadow"), D = We("text-shadow"), H = We("drop-shadow"), K = We("blur"), le = We("perspective"), $ = We("aspect"), ge = We("ease"), oe = We("animate"), Ve = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], _e = () => [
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
  ], we = () => [..._e(), G, Y], Ce = () => ["auto", "hidden", "clip", "visible", "scroll"], F = () => ["auto", "contain", "none"], U = () => [G, Y, E], fe = () => [ra, "full", "auto", ...U()], q = () => [ml, "none", "subgrid", G, Y], de = () => ["auto", {
    span: ["full", ml, G, Y]
  }, ml, G, Y], ne = () => [ml, "auto", G, Y], He = () => ["auto", "min", "max", "fr", G, Y], ie = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], re = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], M = () => ["auto", ...U()], X = () => [ra, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...U()], P = () => [C, ra, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...U()], ze = () => [ra, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...U()], k = () => [r, G, Y], ft = () => [..._e(), nh, ah, {
    position: [G, Y]
  }], kt = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], Pt = () => ["auto", "cover", "contain", tp, F1, {
    size: [G, Y]
  }], b = () => [ec, Ni, Ma], R = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    _,
    G,
    Y
  ], V = () => ["", he, Ni, Ma], J = () => ["solid", "dashed", "dotted", "double"], pe = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], ee = () => [he, ec, nh, ah], Se = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    K,
    G,
    Y
  ], Q = () => ["none", he, G, Y], te = () => ["none", he, G, Y], zt = () => [he, G, Y], Ol = () => [ra, "full", ...U()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [Al],
      breakpoint: [Al],
      color: [Nh],
      container: [Al],
      "drop-shadow": [Al],
      ease: ["in", "out", "in-out"],
      font: [J1],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [Al],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [Al],
      shadow: [Al],
      spacing: ["px", he],
      text: [Al],
      "text-shadow": [Al],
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
        aspect: ["auto", "square", ra, Y, G, $]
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
        "@container": ["", "normal", "size", G, Y]
      }],
      /**
       * Container Name
       * @see https://tailwindcss.com/docs/responsive-design#named-containers
       */
      "container-named": [$1],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [he, "auto", Y, G, C]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": Ve()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": Ve()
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
        object: we()
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: Ce()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": Ce()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": Ce()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: F()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": F()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": F()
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
        inset: fe()
      }],
      /**
       * Inset Inline
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": fe()
      }],
      /**
       * Inset Block
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": fe()
      }],
      /**
       * Inset Inline Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-s` in next major release
       */
      start: [{
        "inset-s": fe(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-s-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        start: fe()
      }],
      /**
       * Inset Inline End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-e` in next major release
       */
      end: [{
        "inset-e": fe(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-e-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        end: fe()
      }],
      /**
       * Inset Block Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-bs": [{
        "inset-bs": fe()
      }],
      /**
       * Inset Block End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-be": [{
        "inset-be": fe()
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: fe()
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: fe()
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: fe()
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: fe()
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
        z: [ml, "auto", G, Y]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [ra, "full", "auto", C, ...U()]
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
        flex: [he, ra, "auto", "initial", "none", Y]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", he, G, Y]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", he, G, Y]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [ml, "first", "last", "none", G, Y]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": q()
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: de()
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
        "grid-rows": q()
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: de()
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
        "auto-cols": He()
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": He()
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: U()
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": U()
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": U()
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: [...ie(), "normal"]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": [...re(), "normal"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", ...re()]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ...ie()]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: [...re(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", ...re(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": ie()
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": [...re(), "baseline"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", ...re()]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: U()
      }],
      /**
       * Padding Inline
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: U()
      }],
      /**
       * Padding Block
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: U()
      }],
      /**
       * Padding Inline Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: U()
      }],
      /**
       * Padding Inline End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: U()
      }],
      /**
       * Padding Block Start
       * @see https://tailwindcss.com/docs/padding
       */
      pbs: [{
        pbs: U()
      }],
      /**
       * Padding Block End
       * @see https://tailwindcss.com/docs/padding
       */
      pbe: [{
        pbe: U()
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: U()
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: U()
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: U()
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: U()
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: M()
      }],
      /**
       * Margin Inline
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: M()
      }],
      /**
       * Margin Block
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: M()
      }],
      /**
       * Margin Inline Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: M()
      }],
      /**
       * Margin Inline End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: M()
      }],
      /**
       * Margin Block Start
       * @see https://tailwindcss.com/docs/margin
       */
      mbs: [{
        mbs: M()
      }],
      /**
       * Margin Block End
       * @see https://tailwindcss.com/docs/margin
       */
      mbe: [{
        mbe: M()
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: M()
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: M()
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: M()
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: M()
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x": [{
        "space-x": U()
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
        "space-y": U()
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
        size: X()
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
        block: ["auto", ...ze()]
      }],
      /**
       * Min-Block Size
       * @see https://tailwindcss.com/docs/min-block-size
       */
      "min-block-size": [{
        "min-block": ["auto", ...ze()]
      }],
      /**
       * Max-Block Size
       * @see https://tailwindcss.com/docs/max-block-size
       */
      "max-block-size": [{
        "max-block": ["none", ...ze()]
      }],
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: [C, "screen", ...X()]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [
          C,
          "screen",
          /** Deprecated. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "none",
          ...X()
        ]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [
          C,
          "screen",
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "prose",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          {
            screen: [y]
          },
          ...X()
        ]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: ["screen", "lh", ...X()]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": ["screen", "lh", "none", ...X()]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": ["screen", "lh", "none", ...X()]
      }],
      // ------------------
      // --- Typography ---
      // ------------------
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", f, Ni, Ma]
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
        font: [c, ap, W1]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", ec, Y]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [ep, I1, d]
      }],
      /**
       * Font Feature Settings
       * @see https://tailwindcss.com/docs/font-feature-settings
       */
      "font-features": [{
        "font-features": [Y]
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
        tracking: [p, G, Y]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": [he, "none", G, lh]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: [
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          S,
          ...U()
        ]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", G, Y]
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
        list: ["disc", "decimal", "none", G, Y]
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
        placeholder: k()
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: k()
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
        decoration: [...J(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: [he, "from-font", "auto", G, Ma]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: k()
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": [he, "auto", G, Y]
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
        indent: U()
      }],
      /**
       * Tab Size
       * @see https://tailwindcss.com/docs/tab-size
       */
      "tab-size": [{
        tab: [ml, G, Y]
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", G, Y]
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
        content: ["none", G, Y]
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
        bg: ft()
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: kt()
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: Pt()
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          linear: [{
            to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
          }, ml, G, Y],
          radial: ["", G, Y],
          conic: ["", ml, G, Y]
        }, lp, P1]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: k()
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: b()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: b()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: b()
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: k()
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: k()
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: k()
      }],
      // ---------------
      // --- Borders ---
      // ---------------
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: R()
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": R()
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": R()
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": R()
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": R()
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": R()
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": R()
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": R()
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": R()
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": R()
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": R()
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": R()
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": R()
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": R()
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": R()
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: V()
      }],
      /**
       * Border Width Inline
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": V()
      }],
      /**
       * Border Width Block
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": V()
      }],
      /**
       * Border Width Inline Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": V()
      }],
      /**
       * Border Width Inline End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": V()
      }],
      /**
       * Border Width Block Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-bs": [{
        "border-bs": V()
      }],
      /**
       * Border Width Block End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-be": [{
        "border-be": V()
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": V()
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": V()
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": V()
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": V()
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x": [{
        "divide-x": V()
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
        "divide-y": V()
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
        border: [...J(), "hidden", "none"]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
       */
      "divide-style": [{
        divide: [...J(), "hidden", "none"]
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: k()
      }],
      /**
       * Border Color Inline
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": k()
      }],
      /**
       * Border Color Block
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": k()
      }],
      /**
       * Border Color Inline Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": k()
      }],
      /**
       * Border Color Inline End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": k()
      }],
      /**
       * Border Color Block Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-bs": [{
        "border-bs": k()
      }],
      /**
       * Border Color Block End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-be": [{
        "border-be": k()
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": k()
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": k()
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": k()
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": k()
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: k()
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: [...J(), "none", "hidden"]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [he, G, Y]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", he, Ni, Ma]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: k()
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
          A,
          ar,
          lr
        ]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
       */
      "shadow-color": [{
        shadow: k()
      }],
      /**
       * Inset Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
       */
      "inset-shadow": [{
        "inset-shadow": ["none", h, ar, lr]
      }],
      /**
       * Inset Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
       */
      "inset-shadow-color": [{
        "inset-shadow": k()
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-a-ring
       */
      "ring-w": [{
        ring: V()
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
        ring: k()
      }],
      /**
       * Ring Offset Width
       * @see https://v3.tailwindcss.com/docs/ring-offset-width
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-w": [{
        "ring-offset": [he, Ma]
      }],
      /**
       * Ring Offset Color
       * @see https://v3.tailwindcss.com/docs/ring-offset-color
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-color": [{
        "ring-offset": k()
      }],
      /**
       * Inset Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-ring
       */
      "inset-ring-w": [{
        "inset-ring": V()
      }],
      /**
       * Inset Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-ring-color
       */
      "inset-ring-color": [{
        "inset-ring": k()
      }],
      /**
       * Text Shadow
       * @see https://tailwindcss.com/docs/text-shadow
       */
      "text-shadow": [{
        "text-shadow": ["none", D, ar, lr]
      }],
      /**
       * Text Shadow Color
       * @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
       */
      "text-shadow-color": [{
        "text-shadow": k()
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [he, G, Y]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...pe(), "plus-darker", "plus-lighter"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": pe()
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
        "mask-linear": [he]
      }],
      "mask-image-linear-from-pos": [{
        "mask-linear-from": ee()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": ee()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": k()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": k()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": ee()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": ee()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": k()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": k()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": ee()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": ee()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": k()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": k()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": ee()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": ee()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": k()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": k()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": ee()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": ee()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": k()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": k()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": ee()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": ee()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": k()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": k()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": ee()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": ee()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": k()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": k()
      }],
      "mask-image-radial": [{
        "mask-radial": [G, Y]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": ee()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": ee()
      }],
      "mask-image-radial-from-color": [{
        "mask-radial-from": k()
      }],
      "mask-image-radial-to-color": [{
        "mask-radial-to": k()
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
        "mask-radial-at": _e()
      }],
      "mask-image-conic-pos": [{
        "mask-conic": [he]
      }],
      "mask-image-conic-from-pos": [{
        "mask-conic-from": ee()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": ee()
      }],
      "mask-image-conic-from-color": [{
        "mask-conic-from": k()
      }],
      "mask-image-conic-to-color": [{
        "mask-conic-to": k()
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
        mask: ft()
      }],
      /**
       * Mask Repeat
       * @see https://tailwindcss.com/docs/mask-repeat
       */
      "mask-repeat": [{
        mask: kt()
      }],
      /**
       * Mask Size
       * @see https://tailwindcss.com/docs/mask-size
       */
      "mask-size": [{
        mask: Pt()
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
        mask: ["none", G, Y]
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
          G,
          Y
        ]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: Se()
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [he, G, Y]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [he, G, Y]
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
          H,
          ar,
          lr
        ]
      }],
      /**
       * Drop Shadow Color
       * @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
       */
      "drop-shadow-color": [{
        "drop-shadow": k()
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: ["", he, G, Y]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [he, G, Y]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", he, G, Y]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [he, G, Y]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", he, G, Y]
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
          G,
          Y
        ]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": Se()
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [he, G, Y]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [he, G, Y]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", he, G, Y]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [he, G, Y]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", he, G, Y]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [he, G, Y]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [he, G, Y]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", he, G, Y]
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
        "border-spacing": U()
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": U()
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": U()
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
        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", G, Y]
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
        duration: [he, "initial", G, Y]
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "initial", ge, G, Y]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: [he, G, Y]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", oe, G, Y]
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
        perspective: [le, G, Y]
      }],
      /**
       * Perspective Origin
       * @see https://tailwindcss.com/docs/perspective-origin
       */
      "perspective-origin": [{
        "perspective-origin": we()
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: Q()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": Q()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": Q()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": Q()
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: te()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": te()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": te()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": te()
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
        skew: zt()
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": zt()
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": zt()
      }],
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: [G, Y, "", "none", "gpu", "cpu"]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: we()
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
        translate: Ol()
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": Ol()
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": Ol()
      }],
      /**
       * Translate Z
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-z": [{
        "translate-z": Ol()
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
        zoom: [ml, G, Y]
      }],
      // ---------------------
      // --- Interactivity ---
      // ---------------------
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: k()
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
        caret: k()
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
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", G, Y]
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
        "scrollbar-thumb": k()
      }],
      /**
       * Scrollbar Track Color
       * @see https://tailwindcss.com/docs/scrollbar-color
       */
      "scrollbar-track-color": [{
        "scrollbar-track": k()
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
        "scroll-m": U()
      }],
      /**
       * Scroll Margin Inline
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": U()
      }],
      /**
       * Scroll Margin Block
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": U()
      }],
      /**
       * Scroll Margin Inline Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": U()
      }],
      /**
       * Scroll Margin Inline End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": U()
      }],
      /**
       * Scroll Margin Block Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbs": [{
        "scroll-mbs": U()
      }],
      /**
       * Scroll Margin Block End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbe": [{
        "scroll-mbe": U()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": U()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": U()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": U()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": U()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": U()
      }],
      /**
       * Scroll Padding Inline
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": U()
      }],
      /**
       * Scroll Padding Block
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": U()
      }],
      /**
       * Scroll Padding Inline Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": U()
      }],
      /**
       * Scroll Padding Inline End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": U()
      }],
      /**
       * Scroll Padding Block Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbs": [{
        "scroll-pbs": U()
      }],
      /**
       * Scroll Padding Block End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbe": [{
        "scroll-pbe": U()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": U()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": U()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": U()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": U()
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
        "will-change": ["auto", "scroll", "contents", "transform", G, Y]
      }],
      // -----------
      // --- SVG ---
      // -----------
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: ["none", ...k()]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [he, Ni, Ma, lh]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: ["none", ...k()]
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
}, op = /* @__PURE__ */ k1(ip);
function pt(...r) {
  return op(gh(r));
}
const rp = bh(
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
function ur({ className: r, variant: d, ...f }) {
  return /* @__PURE__ */ u.jsx("div", { className: pt(rp({ variant: d }), r), ...f });
}
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const up = (r) => r.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Oh = (...r) => r.filter((d, f, c) => !!d && d.trim() !== "" && c.indexOf(d) === f).join(" ").trim();
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var sp = {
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
const cp = I.forwardRef(
  ({
    color: r = "currentColor",
    size: d = 24,
    strokeWidth: f = 2,
    absoluteStrokeWidth: c,
    className: p = "",
    children: S,
    iconNode: y,
    ...C
  }, E) => I.createElement(
    "svg",
    {
      ref: E,
      ...sp,
      width: d,
      height: d,
      stroke: r,
      strokeWidth: c ? Number(f) * 24 / Number(d) : f,
      className: Oh("lucide", p),
      ...C
    },
    [
      ...y.map(([_, A]) => I.createElement(_, A)),
      ...Array.isArray(S) ? S : [S]
    ]
  )
);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Te = (r, d) => {
  const f = I.forwardRef(
    ({ className: c, ...p }, S) => I.createElement(cp, {
      ref: S,
      iconNode: d,
      className: Oh(`lucide-${up(r)}`, c),
      ...p
    })
  );
  return f.displayName = `${r}`, f;
};
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fp = [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
], Mh = Te("Activity", fp);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const dp = [
  ["path", { d: "M12 5v14", key: "s699le" }],
  ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
], mp = Te("ArrowDown", dp);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hp = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m4.9 4.9 14.2 14.2", key: "1m5liu" }]
], gp = Te("Ban", hp);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bp = [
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
], vp = Te("Cable", bp);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pp = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], sr = Te("Check", pp);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yp = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], sc = Te("ChevronDown", yp);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xp = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]], wp = Te("ChevronUp", xp);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Sp = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
], Np = Te("CircleAlert", Sp);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _p = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], zp = Te("CircleCheck", _p);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Tp = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]], ih = Te("Circle", Tp);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Cp = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
], Ep = Te("Clock", Cp);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jp = [
  ["path", { d: "M12 13v8", key: "1l5pq0" }],
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "m8 17 4-4 4 4", key: "1quai1" }]
], Ap = Te("CloudUpload", jp);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Op = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
], Mp = Te("Copy", Op);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Rp = [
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
], rr = Te("Cpu", Rp);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Dp = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
], Rh = Te("FileText", Dp);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Up = [
  ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
  ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
], Hp = Te("Gauge", Up);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const kp = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
], Bp = Te("History", kp);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qp = [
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
], Dh = Te("Layers", qp);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Vp = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]], Tn = Te("LoaderCircle", Vp);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Lp = [
  ["path", { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9", key: "1vaf9d" }],
  ["path", { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5", key: "u1ii0m" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ["path", { d: "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5", key: "1j5fej" }],
  ["path", { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19", key: "10b0cb" }]
], oh = Te("Radio", Lp);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Yp = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], Gp = Te("RefreshCw", Yp);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xp = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], cc = Te("RotateCcw", Xp);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qp = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
], Zp = Te("Search", Qp);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Kp = [
  [
    "path",
    {
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
], Jp = Te("Send", Kp);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $p = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], rh = Te("ShieldCheck", $p);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fp = [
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
], Uh = Te("Sparkles", Fp);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Wp = [
  ["polyline", { points: "4 17 10 11 4 5", key: "akl6gq" }],
  ["line", { x1: "12", x2: "20", y1: "19", y2: "19", key: "q2wloq" }]
], lc = Te("Terminal", Wp);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ip = [
  ["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]
], Pp = Te("Thermometer", Ip);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ey = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
], ty = Te("Trash2", ey);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ly = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
], Hh = Te("TriangleAlert", ly);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ay = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
], ny = Te("Wifi", ay);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const iy = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], oy = Te("X", iy);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ry = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
], kh = Te("Zap", ry), Bh = ({ isOnline: r, className: d = "" }) => /* @__PURE__ */ u.jsx("div", { className: `relative flex items-center justify-center shrink-0 ${d}`, children: r ? /* @__PURE__ */ u.jsxs("span", { className: "relative flex h-2.5 w-2.5", children: [
  /* @__PURE__ */ u.jsx("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" }),
  /* @__PURE__ */ u.jsx("span", { className: "relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" })
] }) : /* @__PURE__ */ u.jsx("span", { className: "inline-flex rounded-full h-2.5 w-2.5 bg-rose-500" }) }), uy = ({ isOnline: r, showLabel: d = !0, className: f = "" }) => /* @__PURE__ */ u.jsxs(
  "div",
  {
    className: `inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium border ${r ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400" : "border-rose-500/20 bg-rose-500/10 text-rose-400"} ${f}`,
    children: [
      /* @__PURE__ */ u.jsx(Bh, { isOnline: r }),
      d && /* @__PURE__ */ u.jsx("span", { className: "font-sans text-[11px] font-medium", children: r ? "Online" : "Offline" })
    ]
  }
), qh = ({ brand: r, className: d = "" }) => /* @__PURE__ */ u.jsx(ur, { variant: "brand", className: d, children: r.toUpperCase() }), Vh = ({ version: r, hasUpdate: d = !1, className: f = "" }) => /* @__PURE__ */ u.jsxs(
  ur,
  {
    variant: d ? "version" : "outline",
    className: `${d ? "border-amber-500/40 text-amber-300 font-semibold" : "border-slate-700/60 text-slate-300"} ${f}`,
    children: [
      d && /* @__PURE__ */ u.jsx(Uh, { className: "h-2.5 w-2.5 mr-1 text-amber-400" }),
      "v",
      r,
      d && " (Update)"
    ]
  }
), Lh = ({ slot: r, className: d = "" }) => /* @__PURE__ */ u.jsxs(ur, { variant: "slot", className: d, children: [
  /* @__PURE__ */ u.jsx(Dh, { className: "h-2.5 w-2.5 mr-1" }),
  r
] }), sy = ({ progress: r, className: d = "" }) => /* @__PURE__ */ u.jsx(
  ur,
  {
    variant: "flashing",
    className: `flex items-center gap-1.5 animate-pulse ${d}`,
    children: /* @__PURE__ */ u.jsxs("span", { children: [
      "Flashing ",
      Math.round(r),
      "%"
    ] })
  }
), cy = ({ rev: r, className: d = "" }) => /* @__PURE__ */ u.jsx(
  "span",
  {
    className: `text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700/60 ${d}`,
    children: r
  }
), nr = ({
  id: r,
  label: d,
  count: f,
  active: c,
  onClick: p
}) => /* @__PURE__ */ u.jsxs(
  "button",
  {
    onClick: () => p(r),
    className: `px-3 py-1.5 text-sm rounded-lg font-medium transition-colors flex items-center gap-2 shrink-0 select-none ${c ? "bg-sky-500 text-white shadow-sm" : "bg-ha-bg text-ha-muted hover:text-ha-text border border-ha-border"}`,
    children: [
      /* @__PURE__ */ u.jsx("span", { children: d }),
      /* @__PURE__ */ u.jsx(
        "span",
        {
          className: `text-xs px-2 py-0.5 rounded-full ${c ? "bg-white/20 text-white font-semibold" : "bg-slate-800 text-slate-300"}`,
          children: f
        }
      )
    ]
  }
), fy = ({
  node: r
}) => {
  const d = g1(r), { voltage: f, bus: c, silicon: p, hvac: S, network: y, hasAlert: C, alertMessages: E } = d;
  return /* @__PURE__ */ u.jsxs("div", { className: "space-y-4", children: [
    C && /* @__PURE__ */ u.jsxs("div", { className: "p-3.5 rounded-lg border border-rose-500/30 bg-rose-500/10 text-rose-300 text-sm flex flex-wrap gap-4 items-center", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "flex items-center gap-2 font-semibold text-rose-400", children: [
        /* @__PURE__ */ u.jsx(Hh, { className: "h-4 w-4" }),
        /* @__PURE__ */ u.jsx("span", { children: "Hardware Diagnostics Alert:" })
      ] }),
      E.map((_, A) => /* @__PURE__ */ u.jsxs("span", { children: [
        "• ",
        _
      ] }, A))
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 text-sm", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ u.jsxs("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ u.jsx(oh, { className: "h-3.5 w-3.5 text-sky-400" }),
          " LAN Socket"
        ] }),
        /* @__PURE__ */ u.jsxs("span", { className: "font-mono text-ha-text font-semibold text-sm mt-1 block truncate", children: [
          y.host,
          ":",
          y.port
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ u.jsxs("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ u.jsx(Dh, { className: "h-3.5 w-3.5 text-sky-400" }),
          " Boot Slot"
        ] }),
        /* @__PURE__ */ u.jsxs("span", { className: "font-mono text-sky-400 font-semibold text-sm mt-1 block", children: [
          p.activeSlot,
          " ",
          /* @__PURE__ */ u.jsx("span", { className: "text-xs text-ha-muted font-normal", children: "(Ping-Pong)" })
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ u.jsxs("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ u.jsx(
            kh,
            {
              className: `h-3.5 w-3.5 ${f.isFault ? "text-rose-400" : "text-emerald-400"}`
            }
          ),
          " ",
          "3V3 Rail Voltage"
        ] }),
        /* @__PURE__ */ u.jsxs("span", { className: "font-mono text-ha-text font-semibold text-sm mt-1 flex items-center gap-2", children: [
          f.raw,
          /* @__PURE__ */ u.jsx(
            "span",
            {
              className: `text-xs px-1.5 py-0.5 rounded font-sans font-medium ${f.isFault ? "bg-rose-500/20 text-rose-300" : "bg-emerald-500/10 text-emerald-400"}`,
              children: f.health.label
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ u.jsxs("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ u.jsx(
            vp,
            {
              className: `h-3.5 w-3.5 ${c.isHealthy ? "text-emerald-400" : "text-rose-400"}`
            }
          ),
          " ",
          "HVAC Bus Cable"
        ] }),
        /* @__PURE__ */ u.jsx("span", { className: "text-ha-text font-semibold text-sm mt-1 flex items-center gap-1", children: c.cableDisconnected ? /* @__PURE__ */ u.jsx("span", { className: "text-rose-400", children: "Disconnected" }) : c.polarityReversed ? /* @__PURE__ */ u.jsx("span", { className: "text-amber-400", children: "Polarity Inverted" }) : /* @__PURE__ */ u.jsxs("span", { className: "text-emerald-400 flex items-center gap-1.5", children: [
          /* @__PURE__ */ u.jsx(rh, { className: "h-3.5 w-3.5" }),
          c.port ? `Active (${c.port})` : "Active"
        ] }) })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ u.jsxs("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ u.jsx(ny, { className: `h-3.5 w-3.5 ${y.wifiSignal.color}` }),
          " Wi-Fi RSSI"
        ] }),
        /* @__PURE__ */ u.jsx(
          "span",
          {
            className: `font-mono font-semibold text-sm mt-1 block ${y.wifiSignal.color}`,
            children: y.wifiSignal.label
          }
        )
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ u.jsxs("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ u.jsx(Ep, { className: "h-3.5 w-3.5 text-ha-muted" }),
          " Uptime"
        ] }),
        /* @__PURE__ */ u.jsx("span", { className: "text-ha-text font-semibold text-sm mt-1 block truncate", children: y.uptime })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ u.jsxs("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ u.jsx(cc, { className: "h-3.5 w-3.5 text-ha-muted" }),
          " Reset Reason"
        ] }),
        /* @__PURE__ */ u.jsx("span", { className: "text-ha-text font-semibold text-sm mt-1 block truncate", children: p.resetReason })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ u.jsxs("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ u.jsx(Mh, { className: "h-3.5 w-3.5 text-ha-muted" }),
          " Boot Counter"
        ] }),
        /* @__PURE__ */ u.jsxs("span", { className: "font-mono text-ha-text font-semibold text-sm mt-1 block", children: [
          "#",
          p.bootCount
        ] })
      ] }),
      S.outdoorTemp && /* @__PURE__ */ u.jsxs("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ u.jsxs("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ u.jsx(Pp, { className: "h-3.5 w-3.5 text-sky-400" }),
          " Outdoor Temp"
        ] }),
        /* @__PURE__ */ u.jsx("span", { className: "font-mono text-ha-text font-semibold text-sm mt-1 block", children: S.outdoorTemp })
      ] }),
      S.compressorHz && /* @__PURE__ */ u.jsxs("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ u.jsxs("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ u.jsx(Hp, { className: "h-3.5 w-3.5 text-amber-400" }),
          " Compressor"
        ] }),
        /* @__PURE__ */ u.jsx("span", { className: "font-mono text-ha-text font-semibold text-sm mt-1 block", children: S.compressorHz })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ u.jsxs("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ u.jsx(rh, { className: "h-3.5 w-3.5 text-emerald-400" }),
          " Factory Calibration"
        ] }),
        /* @__PURE__ */ u.jsx("span", { className: "font-mono text-emerald-400 font-semibold text-sm mt-1 block truncate", children: "0xf000 (Locked)" })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ u.jsxs("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ u.jsx(oh, { className: "h-3.5 w-3.5 text-ha-muted" }),
          " Hardware MAC"
        ] }),
        /* @__PURE__ */ u.jsx("span", { className: "font-mono text-ha-text font-semibold text-sm mt-1 block truncate", children: r.mac })
      ] })
    ] })
  ] });
}, dy = bh(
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
), lt = I.forwardRef(
  ({ className: r, variant: d, size: f, ...c }, p) => /* @__PURE__ */ u.jsx(
    "button",
    {
      className: pt(dy({ variant: d, size: f, className: r })),
      ref: p,
      ...c
    }
  )
);
lt.displayName = "Button";
const Yh = I.forwardRef(
  ({ className: r, value: d = 0, ...f }, c) => /* @__PURE__ */ u.jsx(
    "div",
    {
      ref: c,
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": d,
      className: pt(
        "relative h-2.5 w-full overflow-hidden rounded-full bg-slate-800/80 border border-slate-700/50",
        r
      ),
      ...f,
      children: /* @__PURE__ */ u.jsx(
        "div",
        {
          className: "h-full bg-gradient-to-r from-sky-500 to-blue-600 transition-all duration-300",
          style: { width: `${Math.min(Math.max(d || 0, 0), 100)}%` }
        }
      )
    }
  )
);
Yh.displayName = "Progress";
const _i = I.createContext({
  open: !1,
  setOpen: () => {
  }
}), uh = ({ value: r, onValueChange: d, disabled: f, children: c }) => {
  const [p, S] = I.useState(!1);
  return /* @__PURE__ */ u.jsx(
    _i.Provider,
    {
      value: {
        value: r,
        onValueChange: d,
        open: p,
        setOpen: S,
        disabled: f
      },
      children: /* @__PURE__ */ u.jsx("div", { className: "relative w-full", children: c })
    }
  );
}, sh = ({ placeholder: r }) => {
  const { value: d } = I.useContext(_i);
  return /* @__PURE__ */ u.jsx("span", { className: "truncate block font-medium", children: d || r || "Select option..." });
}, ac = I.forwardRef(({ className: r, children: d, ...f }, c) => {
  const { open: p, setOpen: S, disabled: y } = I.useContext(_i);
  return /* @__PURE__ */ u.jsxs(
    "button",
    {
      ref: c,
      type: "button",
      disabled: y,
      onClick: () => !y && S(!p),
      className: pt(
        "flex h-10 w-full items-center justify-between rounded-lg border border-ha-border bg-ha-card px-3.5 py-2 text-sm text-ha-text shadow-sm placeholder:text-ha-muted/60 focus:outline-none focus:ring-1 focus:ring-sky-500 disabled:cursor-not-allowed disabled:opacity-50",
        r
      ),
      ...f,
      children: [
        /* @__PURE__ */ u.jsx("div", { className: "flex-1 text-left truncate", children: d }),
        /* @__PURE__ */ u.jsx(
          sc,
          {
            className: pt(
              "h-4 w-4 opacity-60 ml-2 shrink-0 transition-transform duration-150",
              p && "rotate-180"
            )
          }
        )
      ]
    }
  );
});
ac.displayName = "SelectTrigger";
const nc = I.forwardRef(({ className: r, children: d, ...f }, c) => {
  const { open: p, setOpen: S } = I.useContext(_i), y = I.useRef(null);
  return I.useEffect(() => {
    if (!p) return;
    const C = (_) => {
      const A = _.composedPath();
      if (y.current && !A.includes(y.current)) {
        const h = y.current.parentElement;
        (!h || !A.includes(h)) && S(!1);
      }
    }, E = (_) => {
      _.key === "Escape" && S(!1);
    };
    return window.addEventListener("pointerdown", C), window.addEventListener("keydown", E), () => {
      window.removeEventListener("pointerdown", C), window.removeEventListener("keydown", E);
    };
  }, [p, S]), p ? /* @__PURE__ */ u.jsx(
    "div",
    {
      ref: (C) => {
        y.current = C, typeof c == "function" ? c(C) : c && (c.current = C);
      },
      className: pt(
        "absolute top-full left-0 mt-1.5 z-50 w-full min-w-[8rem] max-h-64 overflow-y-auto rounded-lg border border-ha-border bg-ha-card text-ha-text shadow-2xl p-1.5 animate-in fade-in zoom-in-95 duration-100",
        r
      ),
      ...f,
      children: d
    }
  ) : null;
});
nc.displayName = "SelectContent";
const my = I.forwardRef(({ className: r, ...d }, f) => /* @__PURE__ */ u.jsx(
  "div",
  {
    ref: f,
    className: pt(
      "px-3 py-1.5 text-xs font-semibold text-ha-muted",
      r
    ),
    ...d
  }
));
my.displayName = "SelectLabel";
const ic = I.forwardRef(({ className: r, children: d, value: f, ...c }, p) => {
  const { value: S, onValueChange: y, setOpen: C } = I.useContext(_i), E = S === f;
  return /* @__PURE__ */ u.jsxs(
    "div",
    {
      ref: p,
      role: "option",
      "aria-selected": E,
      onClick: () => {
        y?.(f), C(!1);
      },
      className: pt(
        "relative flex w-full cursor-pointer select-none items-center rounded-md py-2 pl-3 pr-8 text-sm outline-none hover:bg-slate-800 hover:text-white transition-colors",
        E && "bg-slate-800 text-sky-400 font-semibold",
        r
      ),
      ...c,
      children: [
        /* @__PURE__ */ u.jsx("span", { className: "truncate", children: d }),
        E && /* @__PURE__ */ u.jsx("span", { className: "absolute right-2.5 flex h-4 w-4 items-center justify-center", children: /* @__PURE__ */ u.jsx(sr, { className: "h-4 w-4 text-sky-400" }) })
      ]
    }
  );
});
ic.displayName = "SelectItem";
const hy = I.forwardRef(({ className: r, ...d }, f) => /* @__PURE__ */ u.jsx(
  "div",
  {
    ref: f,
    className: pt("-mx-1 my-1 h-px bg-ha-border", r),
    ...d
  }
));
hy.displayName = "SelectSeparator";
const Gh = ({
  currentBrand: r,
  currentVersion: d,
  latestVersion: f,
  availableBrands: c,
  availableVersions: p,
  isOnline: S,
  isFlashing: y,
  progress: C,
  statusMessage: E,
  selectedBrand: _,
  selectedVersion: A,
  isSubmitting: h,
  errorMessage: D,
  onBrandChange: H,
  onVersionChange: K,
  onFlash: le,
  buttonLabel: $,
  compact: ge = !1
}) => {
  const oe = _.toLowerCase() === r.toLowerCase() && A.toLowerCase() === d.toLowerCase(), Ve = c.length > 0 ? c : [r], _e = p.length > 0 ? p : [d];
  return /* @__PURE__ */ u.jsxs("div", { className: "space-y-3.5 font-sans", children: [
    !ge && /* @__PURE__ */ u.jsxs("div", { className: "text-sm font-semibold text-ha-muted flex items-center gap-2 mb-1.5", children: [
      /* @__PURE__ */ u.jsx(rr, { className: "h-4 w-4 text-sky-400" }),
      /* @__PURE__ */ u.jsx("span", { children: "Firmware Lifecycle & Differential Flashing" })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("label", { className: "text-xs font-semibold text-ha-muted mb-1.5 block", children: "HVAC Protocol Engine" }),
        /* @__PURE__ */ u.jsxs(
          uh,
          {
            value: _,
            disabled: y || h,
            onValueChange: H,
            children: [
              /* @__PURE__ */ u.jsx(ac, { children: /* @__PURE__ */ u.jsx(sh, { placeholder: "Select HVAC brand" }) }),
              /* @__PURE__ */ u.jsx(nc, { children: Ve.map((we) => /* @__PURE__ */ u.jsx(ic, { value: we, children: d1(we) }, we)) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ u.jsxs("div", { children: [
        /* @__PURE__ */ u.jsx("label", { className: "text-xs font-semibold text-ha-muted mb-1.5 block", children: "Target Release" }),
        /* @__PURE__ */ u.jsxs(
          uh,
          {
            value: A,
            disabled: y || h,
            onValueChange: K,
            children: [
              /* @__PURE__ */ u.jsx(ac, { children: /* @__PURE__ */ u.jsx(sh, { placeholder: "Select release" }) }),
              /* @__PURE__ */ u.jsx(nc, { children: _e.map((we) => /* @__PURE__ */ u.jsxs(ic, { value: we, children: [
                we,
                " ",
                we === f ? "(Latest)" : ""
              ] }, we)) })
            ]
          }
        )
      ] })
    ] }),
    y ? /* @__PURE__ */ u.jsxs("div", { className: "rounded-lg bg-ha-card border border-sky-500/30 p-3.5 space-y-2.5", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "flex items-center justify-between text-sm font-medium text-sky-300", children: [
        /* @__PURE__ */ u.jsxs("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ u.jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-sky-400 animate-ping" }),
          /* @__PURE__ */ u.jsx("span", { children: E || "Streaming binary over LAN..." })
        ] }),
        /* @__PURE__ */ u.jsxs("span", { className: "font-mono font-semibold", children: [
          Math.round(C),
          "%"
        ] })
      ] }),
      /* @__PURE__ */ u.jsx(Yh, { value: C, className: "h-2.5" })
    ] }) : /* @__PURE__ */ u.jsxs("div", { className: "flex items-center gap-3 pt-1", children: [
      /* @__PURE__ */ u.jsxs(
        lt,
        {
          size: "sm",
          onClick: le,
          disabled: !S || h,
          className: "h-10 px-4 text-sm font-medium bg-sky-600 hover:bg-sky-500 text-white flex items-center gap-2 shadow-sm",
          children: [
            /* @__PURE__ */ u.jsx(Ap, { className: "h-4 w-4" }),
            /* @__PURE__ */ u.jsx("span", { children: h ? "Initiating OTA..." : $ || (oe ? "Re-flash Selected Firmware" : "Flash Differential Firmware") })
          ]
        }
      ),
      /* @__PURE__ */ u.jsx("span", { className: "text-xs font-mono text-ha-muted hidden sm:inline", children: "Port 3232 Direct LAN Push" })
    ] }),
    D && /* @__PURE__ */ u.jsxs("div", { className: "p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm flex items-center gap-2", children: [
      /* @__PURE__ */ u.jsx(Np, { className: "h-4 w-4 shrink-0 text-rose-400" }),
      /* @__PURE__ */ u.jsx("span", { children: D })
    ] })
  ] });
}, gy = ({
  node: r,
  isExpanded: d,
  selectedBrand: f,
  selectedVersion: c,
  isSubmitting: p,
  errorMessage: S,
  onToggle: y,
  onBrandChange: C,
  onVersionChange: E,
  onFlash: _
}) => {
  const A = mt((K) => K.setActiveModal), h = mt((K) => K.cancelFlash), D = r.is_online !== !1, H = !!r.latest_version && r.latest_version !== r.installed_version;
  return /* @__PURE__ */ u.jsxs(
    "div",
    {
      className: `rounded-xl border border-ha-border bg-ha-card shadow-sm transition-all mb-4 ${d ? "overflow-visible" : "overflow-hidden"}`,
      children: [
        /* @__PURE__ */ u.jsxs(
          "div",
          {
            onClick: () => y(r.node_id),
            className: "flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-4.5 cursor-pointer hover:bg-slate-800/30 transition-colors gap-3 select-none",
            children: [
              /* @__PURE__ */ u.jsxs("div", { className: "flex items-center gap-3.5 min-w-0", children: [
                /* @__PURE__ */ u.jsx(
                  "div",
                  {
                    className: `p-2 rounded-lg border transition-transform duration-200 shrink-0 ${d ? "bg-slate-800 border-slate-700 rotate-180" : "bg-slate-900 border-ha-border"}`,
                    children: /* @__PURE__ */ u.jsx(sc, { className: "h-4 w-4 text-ha-muted" })
                  }
                ),
                /* @__PURE__ */ u.jsx(Bh, { isOnline: D }),
                /* @__PURE__ */ u.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ u.jsxs("div", { className: "text-base font-semibold text-ha-text flex items-center gap-2 truncate", children: [
                    /* @__PURE__ */ u.jsx("span", { className: "truncate", children: r.name || "OpenHVAC" }),
                    r.serial_number && /* @__PURE__ */ u.jsxs("span", { className: "font-mono text-sm text-ha-muted font-normal", children: [
                      "• SN: ",
                      r.serial_number
                    ] })
                  ] }),
                  /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap items-center gap-2 text-sm text-ha-muted mt-0.5 font-mono", children: [
                    /* @__PURE__ */ u.jsx("span", { className: "text-ha-text font-sans", children: r.area || "Unassigned" }),
                    /* @__PURE__ */ u.jsx("span", { children: "•" }),
                    /* @__PURE__ */ u.jsxs(
                      "span",
                      {
                        className: D ? "text-ha-muted" : "text-rose-400 font-semibold",
                        children: [
                          r.host,
                          !D && " (Offline)"
                        ]
                      }
                    )
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap items-center gap-2 sm:self-center self-start shrink-0", children: [
                r.ota_in_progress && /* @__PURE__ */ u.jsx(sy, { progress: r.ota_progress }),
                /* @__PURE__ */ u.jsx(qh, { brand: r.brand }),
                /* @__PURE__ */ u.jsx(Lh, { slot: r.active_slot }),
                /* @__PURE__ */ u.jsx(
                  Vh,
                  {
                    version: r.installed_version,
                    hasUpdate: H
                  }
                )
              ] })
            ]
          }
        ),
        d && /* @__PURE__ */ u.jsxs("div", { className: "p-4 sm:p-5 pt-3 border-t border-ha-border bg-ha-bg/60 space-y-5 overflow-visible animate-in fade-in-50 duration-150", children: [
          /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2.5 pb-3 border-b border-ha-border", children: [
            /* @__PURE__ */ u.jsxs("div", { className: "flex items-center gap-2.5", children: [
              /* @__PURE__ */ u.jsxs(
                lt,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (K) => {
                    K.stopPropagation(), A("restart", r);
                  },
                  className: "h-9 px-3 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 flex items-center gap-2",
                  children: [
                    /* @__PURE__ */ u.jsx(cc, { className: "h-4 w-4 text-amber-400" }),
                    /* @__PURE__ */ u.jsx("span", { children: "Restart" })
                  ]
                }
              ),
              /* @__PURE__ */ u.jsxs(
                lt,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (K) => {
                    K.stopPropagation(), A("rollback", r);
                  },
                  className: "h-9 px-3 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 flex items-center gap-2",
                  children: [
                    /* @__PURE__ */ u.jsx(Bp, { className: "h-4 w-4 text-sky-400" }),
                    /* @__PURE__ */ u.jsx("span", { children: "Slot Rollback" })
                  ]
                }
              ),
              /* @__PURE__ */ u.jsxs(
                lt,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (K) => {
                    K.stopPropagation(), A("changelog", r);
                  },
                  className: "h-9 px-3 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 flex items-center gap-2",
                  children: [
                    /* @__PURE__ */ u.jsx(Rh, { className: "h-4 w-4 text-ha-muted" }),
                    /* @__PURE__ */ u.jsx("span", { children: "Changelog" })
                  ]
                }
              ),
              /* @__PURE__ */ u.jsxs(
                lt,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (K) => {
                    K.stopPropagation(), A("terminal", r);
                  },
                  className: "h-9 px-3 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 flex items-center gap-2",
                  title: "Open live on-demand diagnostic stream and bus sniffer",
                  children: [
                    /* @__PURE__ */ u.jsx(lc, { className: "h-4 w-4 text-emerald-400" }),
                    /* @__PURE__ */ u.jsx("span", { children: "Live Terminal" })
                  ]
                }
              )
            ] }),
            r.ota_in_progress && /* @__PURE__ */ u.jsxs(
              lt,
              {
                variant: "destructive",
                size: "sm",
                onClick: (K) => {
                  K.stopPropagation(), h(r.entry_id);
                },
                className: "h-9 px-3 text-sm bg-rose-600/20 text-rose-300 border border-rose-500/30 hover:bg-rose-600/40 flex items-center gap-1.5",
                children: [
                  /* @__PURE__ */ u.jsx(gp, { className: "h-4 w-4" }),
                  /* @__PURE__ */ u.jsx("span", { children: "Cancel OTA" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ u.jsxs("div", { children: [
            /* @__PURE__ */ u.jsxs("div", { className: "text-sm font-semibold text-ha-muted flex items-center gap-2 mb-3", children: [
              /* @__PURE__ */ u.jsx(Mh, { className: "h-4 w-4 text-sky-400" }),
              /* @__PURE__ */ u.jsx("span", { children: "Hardware & Bus Diagnostics" })
            ] }),
            /* @__PURE__ */ u.jsx(fy, { node: r })
          ] }),
          /* @__PURE__ */ u.jsx("div", { className: "pt-3 border-t border-ha-border overflow-visible", children: /* @__PURE__ */ u.jsx(
            Gh,
            {
              id: r.node_id,
              currentBrand: r.brand,
              currentVersion: r.installed_version,
              latestVersion: r.latest_version,
              availableBrands: r.available_brands || [r.brand],
              availableVersions: r.available_versions || [r.installed_version],
              isOnline: D,
              isFlashing: r.ota_in_progress,
              progress: r.ota_progress,
              statusMessage: r.status_message,
              selectedBrand: f,
              selectedVersion: c,
              isSubmitting: p,
              errorMessage: S,
              onBrandChange: (K) => C(r.node_id, K),
              onVersionChange: (K) => E(r.node_id, K),
              onFlash: () => _(r)
            }
          ) })
        ] })
      ]
    }
  );
}, by = ({ candidates: r }) => {
  const d = mt((C) => C.adoptCandidate), [f, c] = I.useState(null), [p, S] = I.useState(/* @__PURE__ */ new Set());
  if (!r || r.length === 0) return null;
  const y = async (C) => {
    c(C.entry_id);
    try {
      await d(C.entry_id) && S((_) => /* @__PURE__ */ new Set([..._, C.entry_id]));
    } finally {
      c(null);
    }
  };
  return /* @__PURE__ */ u.jsx("div", { className: "mb-6 space-y-2", children: r.map((C) => {
    const E = f === C.entry_id, _ = p.has(C.entry_id);
    return /* @__PURE__ */ u.jsxs(
      "div",
      {
        className: "rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3",
        children: [
          /* @__PURE__ */ u.jsxs("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ u.jsx("div", { className: "p-2 rounded-lg bg-amber-500/20 text-amber-400 shrink-0", children: /* @__PURE__ */ u.jsx(kh, { className: "h-4 w-4" }) }),
            /* @__PURE__ */ u.jsxs("div", { children: [
              /* @__PURE__ */ u.jsxs("div", { className: "text-sm font-semibold text-amber-300 flex items-center gap-2", children: [
                /* @__PURE__ */ u.jsxs("span", { children: [
                  "Unmanaged Controller Detected: ",
                  C.title
                ] }),
                /* @__PURE__ */ u.jsx("span", { className: "font-mono text-xs px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-200", children: C.brand.toUpperCase() })
              ] }),
              /* @__PURE__ */ u.jsxs("div", { className: "text-xs text-amber-200/80 mt-0.5", children: [
                "Host: ",
                /* @__PURE__ */ u.jsx("span", { className: "font-mono text-amber-100", children: C.host }),
                " • MAC:",
                " ",
                /* @__PURE__ */ u.jsx("span", { className: "font-mono text-amber-100", children: C.mac }),
                ". Ready for LinkerLabs supervisor adoption."
              ] })
            ] })
          ] }),
          /* @__PURE__ */ u.jsxs(
            lt,
            {
              size: "sm",
              disabled: E || _,
              onClick: () => y(C),
              className: "text-xs bg-amber-600 hover:bg-amber-500 text-white shrink-0 font-medium flex items-center gap-1.5 self-start sm:self-center",
              children: [
                E ? /* @__PURE__ */ u.jsx(Tn, { className: "h-3.5 w-3.5 animate-spin" }) : _ ? /* @__PURE__ */ u.jsx(sr, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
                /* @__PURE__ */ u.jsx("span", { children: _ ? "Adopted" : E ? "Adopting..." : "Adopt into LinkerLabs" })
              ]
            }
          )
        ]
      },
      C.entry_id
    );
  }) });
};
var vy = fh();
const fc = I.createContext({}), dc = ({ open: r, onOpenChange: d, children: f }) => /* @__PURE__ */ u.jsx(fc.Provider, { value: { open: r, onOpenChange: d }, children: f }), Xh = I.forwardRef(({ className: r, ...d }, f) => {
  const { onOpenChange: c } = I.useContext(fc);
  return /* @__PURE__ */ u.jsx(
    "div",
    {
      ref: f,
      onClick: () => c?.(!1),
      className: pt(
        "fixed inset-0 z-50 bg-black/80 backdrop-blur-xs transition-opacity animate-in fade-in duration-150",
        r
      ),
      ...d
    }
  );
});
Xh.displayName = "DialogOverlay";
const cr = I.forwardRef(({ className: r, children: d, ...f }, c) => {
  const { open: p, onOpenChange: S } = I.useContext(fc), y = Iv();
  if (I.useEffect(() => {
    if (!p) return;
    const E = (_) => {
      _.key === "Escape" && S?.(!1);
    };
    return window.addEventListener("keydown", E), () => window.removeEventListener("keydown", E);
  }, [p, S]), !p) return null;
  const C = /* @__PURE__ */ u.jsxs("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4", children: [
    /* @__PURE__ */ u.jsx(Xh, {}),
    /* @__PURE__ */ u.jsxs(
      "div",
      {
        ref: c,
        role: "dialog",
        "aria-modal": "true",
        className: pt(
          "relative z-50 grid w-full max-w-lg gap-4 border border-slate-800 bg-slate-900 p-6 shadow-2xl rounded-xl animate-in zoom-in-95 fade-in duration-150",
          r
        ),
        ...f,
        children: [
          d,
          /* @__PURE__ */ u.jsxs(
            "button",
            {
              onClick: () => S?.(!1),
              className: "absolute right-4 top-4 rounded-sm text-slate-400 hover:text-white transition-opacity focus:outline-none",
              children: [
                /* @__PURE__ */ u.jsx(oy, { className: "h-4 w-4" }),
                /* @__PURE__ */ u.jsx("span", { className: "sr-only", children: "Close" })
              ]
            }
          )
        ]
      }
    )
  ] });
  return y ? vy.createPortal(C, y) : C;
});
cr.displayName = "DialogContent";
const fr = ({
  className: r,
  ...d
}) => /* @__PURE__ */ u.jsx(
  "div",
  {
    className: pt(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      r
    ),
    ...d
  }
);
fr.displayName = "DialogHeader";
const mc = ({
  className: r,
  ...d
}) => /* @__PURE__ */ u.jsx(
  "div",
  {
    className: pt(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      r
    ),
    ...d
  }
);
mc.displayName = "DialogFooter";
const dr = I.forwardRef(({ className: r, ...d }, f) => /* @__PURE__ */ u.jsx(
  "h2",
  {
    ref: f,
    className: pt(
      "text-lg font-semibold leading-none tracking-tight text-foreground",
      r
    ),
    ...d
  }
));
dr.displayName = "DialogTitle";
const mr = I.forwardRef(({ className: r, ...d }, f) => /* @__PURE__ */ u.jsx(
  "p",
  {
    ref: f,
    className: pt("text-sm text-muted-foreground", r),
    ...d
  }
));
mr.displayName = "DialogDescription";
const ch = ({
  open: r,
  onClose: d,
  title: f,
  description: c,
  icon: p,
  iconContainerClass: S = "bg-amber-500/10 text-amber-400 border border-amber-500/20",
  confirmLabel: y,
  confirmingLabel: C,
  confirmedLabel: E,
  confirmButtonClass: _ = "bg-amber-600 hover:bg-amber-500 text-white",
  onConfirm: A
}) => {
  const [h, D] = I.useState(!1), [H, K] = I.useState(!1), le = () => {
    h || (K(!1), d());
  }, $ = async () => {
    D(!0);
    try {
      await A(), K(!0), setTimeout(() => {
        le();
      }, 1200);
    } finally {
      D(!1);
    }
  };
  return /* @__PURE__ */ u.jsx(dc, { open: r, onOpenChange: le, children: /* @__PURE__ */ u.jsxs(cr, { className: "max-w-md bg-ha-card border border-ha-border text-ha-text rounded-xl shadow-2xl", children: [
    /* @__PURE__ */ u.jsxs(fr, { children: [
      /* @__PURE__ */ u.jsx(
        "div",
        {
          className: `h-10 w-10 rounded-xl flex items-center justify-center mb-2 ${S}`,
          children: p
        }
      ),
      /* @__PURE__ */ u.jsx(dr, { className: "text-base font-semibold text-ha-text", children: f }),
      /* @__PURE__ */ u.jsx(mr, { className: "text-xs text-ha-muted pt-1 leading-relaxed", children: c })
    ] }),
    /* @__PURE__ */ u.jsxs(mc, { className: "mt-4 gap-2", children: [
      /* @__PURE__ */ u.jsx(
        lt,
        {
          variant: "outline",
          size: "sm",
          disabled: h,
          onClick: le,
          className: "text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-ha-text",
          children: "Cancel"
        }
      ),
      /* @__PURE__ */ u.jsxs(
        lt,
        {
          size: "sm",
          disabled: h || H,
          onClick: $,
          className: `text-xs font-medium flex items-center gap-1.5 transition-colors ${_}`,
          children: [
            h ? /* @__PURE__ */ u.jsx(Tn, { className: "h-3.5 w-3.5 animate-spin" }) : H ? /* @__PURE__ */ u.jsx(sr, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
            /* @__PURE__ */ u.jsx("span", { children: H ? E : h ? C : y })
          ]
        }
      )
    ] })
  ] }) });
}, py = () => {
  const {
    activeModal: r,
    setActiveModal: d,
    restartNode: f,
    rollbackNode: c,
    getReleaseNotes: p
  } = mt(), [S, y] = I.useState(!1), [C, E] = I.useState(null), _ = r.node, A = r.type !== null && _ !== null;
  I.useEffect(() => {
    if (r.type === "changelog" && _) {
      y(!0);
      const D = _.latest_version || _.installed_version;
      p(D).then((H) => {
        E(
          H || "No release notes available for this version."
        );
      }).finally(() => y(!1));
    } else
      E(null);
  }, [r.type, _, p]);
  const h = () => {
    d(null);
  };
  return !A || !_ ? null : /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
    /* @__PURE__ */ u.jsx(
      ch,
      {
        open: r.type === "restart",
        onClose: h,
        icon: /* @__PURE__ */ u.jsx(cc, { className: "h-5 w-5" }),
        iconContainerClass: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
        title: `Restart Controller (${_.mac_suffix})?`,
        description: /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
          "This triggers a software reboot of ",
          /* @__PURE__ */ u.jsx("strong", { children: _.name }),
          " on IP",
          " ",
          _.host,
          ". HVAC communication will momentarily pause and resume in ~5 seconds."
        ] }),
        confirmLabel: "Confirm Restart",
        confirmingLabel: "Rebooting...",
        confirmedLabel: "Reboot Signal Sent",
        confirmButtonClass: "bg-amber-600 hover:bg-amber-500 text-white",
        onConfirm: async () => {
          await f(_.entry_id);
        }
      }
    ),
    /* @__PURE__ */ u.jsx(
      ch,
      {
        open: r.type === "rollback",
        onClose: h,
        icon: /* @__PURE__ */ u.jsx(Hh, { className: "h-5 w-5" }),
        iconContainerClass: "bg-rose-500/10 text-rose-400 border border-rose-500/20",
        title: "Rollback Active Boot Partition?",
        description: /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
          "The controller will immediately toggle its active partition from",
          " ",
          /* @__PURE__ */ u.jsx("span", { className: "font-mono text-sky-400 font-semibold", children: _.active_slot }),
          " ",
          "to the alternate slot",
          " ",
          /* @__PURE__ */ u.jsx("span", { className: "font-mono text-sky-400 font-semibold", children: _.active_slot === "ota_0" ? "ota_1" : "ota_0" }),
          ". Use this if a recent firmware or brand change resulted in communication errors."
        ] }),
        confirmLabel: "Execute Rollback",
        confirmingLabel: "Toggling Slot...",
        confirmedLabel: "Partition Toggled",
        confirmButtonClass: "bg-rose-600 hover:bg-rose-500 text-white",
        onConfirm: async () => {
          await c(_.entry_id);
        }
      }
    ),
    r.type === "changelog" && /* @__PURE__ */ u.jsx(dc, { open: !0, onOpenChange: h, children: /* @__PURE__ */ u.jsxs(cr, { className: "max-w-xl bg-ha-card border border-ha-border text-ha-text max-h-[80vh] flex flex-col rounded-xl shadow-2xl", children: [
      /* @__PURE__ */ u.jsxs(fr, { children: [
        /* @__PURE__ */ u.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ u.jsx(Rh, { className: "h-5 w-5 text-sky-400" }),
          /* @__PURE__ */ u.jsxs(dr, { className: "text-base text-ha-text font-semibold", children: [
            "Firmware Changelog —",
            " ",
            _.latest_version || _.installed_version
          ] })
        ] }),
        /* @__PURE__ */ u.jsx(mr, { className: "text-xs text-ha-muted mt-1", children: "Official release notes and differential update summary from GitHub Releases." })
      ] }),
      /* @__PURE__ */ u.jsx("div", { className: "flex-1 overflow-y-auto my-3 p-3.5 rounded-lg bg-ha-bg border border-ha-border font-mono text-xs text-ha-text whitespace-pre-wrap leading-relaxed select-text shadow-inner", children: S ? /* @__PURE__ */ u.jsxs("div", { className: "flex items-center justify-center p-8 gap-2 text-ha-muted", children: [
        /* @__PURE__ */ u.jsx(Tn, { className: "h-4 w-4 animate-spin text-sky-400" }),
        /* @__PURE__ */ u.jsx("span", { children: "Loading release notes..." })
      ] }) : C }),
      /* @__PURE__ */ u.jsx(mc, { children: /* @__PURE__ */ u.jsx(
        lt,
        {
          variant: "outline",
          size: "sm",
          onClick: h,
          className: "text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-ha-text",
          children: "Close"
        }
      ) })
    ] }) })
  ] });
};
function yy(r = /* @__PURE__ */ new Date()) {
  const d = (f, c = 2) => String(f).padStart(c, "0");
  return `${d(r.getHours())}:${d(r.getMinutes())}:${d(r.getSeconds())}.${d(r.getMilliseconds(), 3)}`;
}
const xy = () => {
  const { activeModal: r, setActiveModal: d, subscribeTerminal: f, sendTerminalData: c } = mt(), p = r.type === "terminal" ? r.node : null, S = r.type === "terminal" && p !== null, [y, C] = I.useState([]), [E, _] = I.useState("connecting"), [A, h] = I.useState(""), [D, H] = I.useState(!0), [K, le] = I.useState(!1), [$, ge] = I.useState(""), [oe, Ve] = I.useState(!1), _e = I.useRef(null);
  I.useEffect(() => {
    if (!S || !p) return;
    C([]), _("connecting"), h("");
    let q, de = !0;
    return f(
      p.entry_id,
      (ne) => {
        de && C((He) => [...He.slice(-499), ne]);
      },
      (ne) => {
        de && C(ne);
      },
      (ne, He) => {
        de && (_(
          ne
        ), He && h(He));
      }
    ).then((ne) => {
      de ? q = ne : ne();
    }), () => {
      de = !1, q && q();
    };
  }, [S, p, f]), I.useEffect(() => {
    D && _e.current && (_e.current.scrollTop = _e.current.scrollHeight);
  }, [y, D]);
  const we = () => {
    if (!_e.current) return;
    const { scrollTop: q, scrollHeight: de, clientHeight: ne } = _e.current, He = de - q - ne < 40;
    He !== D && H(He);
  }, Ce = () => {
    d(null);
  }, F = () => {
    if (y.length === 0) return;
    const q = y.map((de) => `[${de.timestamp}] ${de.text}`).join(`
`);
    navigator.clipboard.writeText(q), le(!0), setTimeout(() => le(!1), 2e3);
  }, U = () => {
    C([]);
  }, fe = I.useCallback(
    async (q) => {
      const de = (q ?? $).trim();
      if (!(!de || !p || oe)) {
        Ve(!0);
        try {
          const ne = yy();
          C((He) => [
            ...He.slice(-499),
            { timestamp: ne, text: `> ${de}`, level: "tx" }
          ]), await c(p.entry_id, de), q || ge("");
        } finally {
          Ve(!1);
        }
      }
    },
    [$, p, oe, c]
  );
  return !S || !p ? null : /* @__PURE__ */ u.jsx(dc, { open: !0, onOpenChange: Ce, children: /* @__PURE__ */ u.jsxs(cr, { className: "max-w-4xl max-h-[92vh] flex flex-col p-4 sm:p-6 bg-slate-950 border border-slate-800 text-slate-100 rounded-xl shadow-2xl", children: [
    /* @__PURE__ */ u.jsx(fr, { className: "border-b border-slate-800 pb-3", children: /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ u.jsx("div", { className: "h-9 w-9 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center", children: /* @__PURE__ */ u.jsx(lc, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ u.jsxs("div", { children: [
          /* @__PURE__ */ u.jsxs(dr, { className: "text-base text-white font-semibold flex items-center gap-2", children: [
            /* @__PURE__ */ u.jsx("span", { children: "Diagnostic Stream" }),
            /* @__PURE__ */ u.jsxs("span", { className: "font-mono text-xs font-normal text-slate-400", children: [
              "(",
              p.name || "OpenHVAC",
              " • ",
              p.host,
              ":8888)"
            ] })
          ] }),
          /* @__PURE__ */ u.jsx(mr, { className: "text-xs text-slate-400 mt-0.5", children: "On-demand raw diagnostic TCP stream and RS-485/UART bus monitor" })
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "flex items-center gap-2 pr-6", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono border border-slate-800 bg-slate-900", children: [
          E === "connected" && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
            /* @__PURE__ */ u.jsxs("span", { className: "relative flex h-2 w-2", children: [
              /* @__PURE__ */ u.jsx("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" }),
              /* @__PURE__ */ u.jsx("span", { className: "relative inline-flex rounded-full h-2 w-2 bg-emerald-500" })
            ] }),
            /* @__PURE__ */ u.jsx("span", { className: "text-emerald-400", children: "Online (8888)" })
          ] }),
          E === "connecting" && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
            /* @__PURE__ */ u.jsx(Tn, { className: "h-3 w-3 animate-spin text-amber-400" }),
            /* @__PURE__ */ u.jsx("span", { className: "text-amber-400", children: "Connecting..." })
          ] }),
          E === "disconnected" && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
            /* @__PURE__ */ u.jsx(ih, { className: "h-2 w-2 text-slate-500" }),
            /* @__PURE__ */ u.jsx("span", { className: "text-slate-400", children: "Disconnected" })
          ] }),
          E === "error" && /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
            /* @__PURE__ */ u.jsx(ih, { className: "h-2 w-2 text-rose-500" }),
            /* @__PURE__ */ u.jsx("span", { className: "text-rose-400", title: A, children: "Error" })
          ] })
        ] }),
        /* @__PURE__ */ u.jsx(
          lt,
          {
            variant: "outline",
            size: "sm",
            onClick: F,
            disabled: y.length === 0,
            className: "h-8 px-2.5 text-xs border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800 flex items-center gap-1.5",
            title: "Copy console logs to clipboard",
            children: K ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
              /* @__PURE__ */ u.jsx(sr, { className: "h-3.5 w-3.5 text-emerald-400" }),
              /* @__PURE__ */ u.jsx("span", { className: "text-emerald-400", children: "Copied" })
            ] }) : /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
              /* @__PURE__ */ u.jsx(Mp, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ u.jsx("span", { children: "Copy" })
            ] })
          }
        ),
        /* @__PURE__ */ u.jsxs(
          lt,
          {
            variant: "outline",
            size: "sm",
            onClick: U,
            disabled: y.length === 0,
            className: "h-8 px-2.5 text-xs border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800 flex items-center gap-1.5",
            title: "Clear terminal buffer",
            children: [
              /* @__PURE__ */ u.jsx(ty, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ u.jsx("span", { children: "Clear" })
            ]
          }
        ),
        /* @__PURE__ */ u.jsxs(
          lt,
          {
            variant: "outline",
            size: "sm",
            onClick: () => H((q) => !q),
            className: `h-8 px-2.5 text-xs border-slate-800 flex items-center gap-1.5 ${D ? "bg-slate-800 text-sky-400 border-sky-500/30" : "bg-slate-900 text-slate-400 hover:bg-slate-800"}`,
            title: "Toggle sticky auto-scroll",
            children: [
              /* @__PURE__ */ u.jsx(mp, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ u.jsx("span", { children: D ? "Follow ON" : "Follow OFF" })
            ]
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ u.jsx(
      "div",
      {
        ref: _e,
        onScroll: we,
        className: "my-3 flex-1 overflow-y-auto max-h-[58vh] min-h-[360px] bg-[#070a10] border border-slate-800/80 rounded-lg p-3 font-mono text-xs leading-relaxed select-text shadow-inner",
        children: y.length === 0 ? /* @__PURE__ */ u.jsx("div", { className: "h-full flex flex-col items-center justify-center text-slate-500 py-16", children: E === "connecting" ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
          /* @__PURE__ */ u.jsx(Tn, { className: "h-6 w-6 animate-spin text-amber-400 mb-2" }),
          /* @__PURE__ */ u.jsxs("p", { children: [
            "Connecting to ",
            p.host,
            ":8888..."
          ] }),
          /* @__PURE__ */ u.jsx("p", { className: "text-[11px] text-slate-600 mt-1", children: "Opening raw TCP diagnostic stream socket on demand" })
        ] }) : /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
          /* @__PURE__ */ u.jsx(lc, { className: "h-8 w-8 text-slate-600 mb-2" }),
          /* @__PURE__ */ u.jsx("p", { children: "Stream connected. Awaiting HVAC frames or telemetry..." })
        ] }) }) : /* @__PURE__ */ u.jsx("div", { className: "space-y-0.5", children: y.map((q, de) => {
          let ne = "text-slate-300";
          return q.level === "rx" ? ne = "text-emerald-400" : q.level === "tx" ? ne = "text-cyan-400" : q.level === "error" ? ne = "text-rose-400 font-semibold" : q.level === "warn" ? ne = "text-amber-400" : q.level === "system" && (ne = "text-purple-400"), /* @__PURE__ */ u.jsxs(
            "div",
            {
              className: "flex items-start gap-2 py-0.5 hover:bg-slate-900/50 rounded px-1",
              children: [
                /* @__PURE__ */ u.jsx("span", { className: "text-slate-600 select-none shrink-0 font-mono text-[11px]", children: q.timestamp }),
                /* @__PURE__ */ u.jsx("span", { className: `break-all ${ne}`, children: q.text })
              ]
            },
            de
          );
        }) })
      }
    ),
    /* @__PURE__ */ u.jsxs("div", { className: "pt-2 border-t border-slate-800 space-y-2", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "flex items-center gap-2 text-xs", children: [
        /* @__PURE__ */ u.jsx("span", { className: "text-slate-500 select-none", children: "Quick commands:" }),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            onClick: () => fe("status"),
            className: "px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 font-mono text-[11px] transition-colors",
            children: "status"
          }
        ),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            onClick: () => fe("reboot"),
            className: "px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 font-mono text-[11px] transition-colors",
            children: "reboot"
          }
        ),
        /* @__PURE__ */ u.jsx(
          "button",
          {
            type: "button",
            onClick: () => fe("info"),
            className: "px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 font-mono text-[11px] transition-colors",
            children: "info"
          }
        )
      ] }),
      /* @__PURE__ */ u.jsxs(
        "form",
        {
          onSubmit: (q) => {
            q.preventDefault(), fe();
          },
          className: "flex items-center gap-2",
          children: [
            /* @__PURE__ */ u.jsxs("div", { className: "relative flex-1", children: [
              /* @__PURE__ */ u.jsx("span", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 font-mono text-sm select-none", children: ">" }),
              /* @__PURE__ */ u.jsx(
                "input",
                {
                  type: "text",
                  value: $,
                  onChange: (q) => ge(q.target.value),
                  placeholder: "Type command or packet bytes (e.g. status) and press Enter...",
                  disabled: E !== "connected" || oe,
                  className: "w-full pl-7 pr-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 disabled:opacity-50"
                }
              )
            ] }),
            /* @__PURE__ */ u.jsxs(
              lt,
              {
                type: "submit",
                size: "sm",
                disabled: E !== "connected" || !$.trim() || oe,
                className: "h-9 px-4 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium rounded-lg flex items-center gap-1.5",
                children: [
                  oe ? /* @__PURE__ */ u.jsx(Tn, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ u.jsx(Jp, { className: "h-3.5 w-3.5" }),
                  /* @__PURE__ */ u.jsx("span", { children: "Send" })
                ]
              }
            )
          ]
        }
      )
    ] })
  ] }) });
}, wy = () => {
  const {
    hass: r,
    fleetNodes: d,
    unmanagedCandidates: f,
    isRefreshing: c,
    expandedNodes: p,
    searchQuery: S,
    filterStatus: y,
    selectedBrands: C,
    selectedVersions: E,
    submitting: _,
    errors: A,
    setSearchQuery: h,
    setFilterStatus: D,
    expandAll: H,
    collapseAll: K,
    subscribeFleet: le,
    refreshFleet: $,
    probeNode: ge,
    toggleAccordion: oe,
    setSelectedBrand: Ve,
    setSelectedVersion: _e,
    flashNode: we,
    batchFlash: Ce
  } = mt(), F = I.useRef(null);
  I.useEffect(() => {
    let ie;
    return le().then((re) => {
      ie = re;
    }), ge(), () => {
      ie && ie();
    };
  }, [le, ge]), I.useEffect(() => {
    const ie = F.current;
    if (!ie) return;
    let re = ie.querySelector("ha-menu-button");
    re || (re = document.createElement("ha-menu-button"), ie.appendChild(re)), r && (re.hass = r);
  }, [r]);
  const U = I.useMemo(() => {
    const ie = S.toLowerCase().trim();
    return d.filter((re) => {
      if (y === "online" && re.is_online === !1 || y === "offline" && re.is_online !== !1 || y === "outdated" && (!re.latest_version || re.latest_version === re.installed_version))
        return !1;
      if (ie) {
        const M = (re.name || "").toLowerCase().includes(ie), X = (re.area || "").toLowerCase().includes(ie), P = (re.host || "").toLowerCase().includes(ie), ze = (re.mac || "").toLowerCase().includes(ie), k = (re.brand || "").toLowerCase().includes(ie), ft = (re.mac_suffix || "").toLowerCase().includes(ie);
        return M || X || P || ze || k || ft;
      }
      return !0;
    });
  }, [d, S, y]), fe = d.length, q = d.filter((ie) => ie.is_online !== !1).length, de = fe - q, ne = d.filter(
    (ie) => ie.latest_version && ie.latest_version !== ie.installed_version
  ).length, He = d.length > 0 && p.size === d.length;
  return /* @__PURE__ */ u.jsxs("div", { className: "min-h-full flex flex-col bg-ha-bg text-ha-text font-sans selection:bg-sky-500/30", children: [
    /* @__PURE__ */ u.jsx(py, {}),
    /* @__PURE__ */ u.jsx(xy, {}),
    /* @__PURE__ */ u.jsxs("header", { className: "flex items-center justify-between border-b border-ha-border bg-ha-card px-4 sm:px-6 py-4 shadow-sm", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "flex items-center gap-3.5", children: [
        /* @__PURE__ */ u.jsx(
          "div",
          {
            ref: F,
            className: "flex items-center md:hidden"
          }
        ),
        /* @__PURE__ */ u.jsx("div", { className: "h-10 w-10 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0", children: /* @__PURE__ */ u.jsx(rr, { className: "h-6 w-6" }) }),
        /* @__PURE__ */ u.jsxs("div", { children: [
          /* @__PURE__ */ u.jsx("h1", { className: "text-lg sm:text-xl font-bold text-ha-text tracking-tight", children: "LinkerLabs Firmware Supervisory" }),
          /* @__PURE__ */ u.jsx("p", { className: "text-sm text-ha-muted hidden sm:block", children: "OpenHVAC controller fleet & differential firmware manager" })
        ] })
      ] }),
      /* @__PURE__ */ u.jsxs("div", { className: "flex items-center gap-2.5", children: [
        ne > 0 && /* @__PURE__ */ u.jsxs(
          lt,
          {
            size: "sm",
            onClick: () => Ce(),
            className: "hidden md:flex text-sm bg-amber-600 hover:bg-amber-500 text-white font-medium items-center gap-2 h-9 px-3.5",
            children: [
              /* @__PURE__ */ u.jsx(Uh, { className: "h-4 w-4" }),
              /* @__PURE__ */ u.jsxs("span", { children: [
                "Update All (",
                ne,
                ")"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ u.jsxs(
          lt,
          {
            variant: "outline",
            size: "sm",
            disabled: c,
            onClick: () => $(),
            className: "flex items-center gap-2 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 h-9 px-3.5",
            children: [
              /* @__PURE__ */ u.jsx(
                Gp,
                {
                  className: `h-4 w-4 text-sky-400 ${c ? "animate-spin" : ""}`
                }
              ),
              /* @__PURE__ */ u.jsx("span", { className: "hidden sm:inline", children: c ? "Checking Fleet..." : "Refresh" })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ u.jsxs("main", { className: "flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6 space-y-5 pb-32", children: [
      /* @__PURE__ */ u.jsx(by, { candidates: f }),
      /* @__PURE__ */ u.jsxs("div", { className: "flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-ha-card p-3.5 rounded-xl border border-ha-border", children: [
        /* @__PURE__ */ u.jsxs("div", { className: "relative flex-1 min-w-[220px]", children: [
          /* @__PURE__ */ u.jsx(Zp, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ha-muted" }),
          /* @__PURE__ */ u.jsx(
            "input",
            {
              type: "text",
              value: S,
              onChange: (ie) => h(ie.target.value),
              placeholder: "Search controllers...",
              className: "w-full pl-10 pr-3.5 py-2 text-sm bg-ha-bg border border-ha-border rounded-lg text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-sky-500/50"
            }
          )
        ] }),
        /* @__PURE__ */ u.jsxs("div", { className: "flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 select-none", children: [
          /* @__PURE__ */ u.jsx(
            nr,
            {
              id: "all",
              label: "All",
              count: fe,
              active: y === "all",
              onClick: D
            }
          ),
          /* @__PURE__ */ u.jsx(
            nr,
            {
              id: "outdated",
              label: "Updates",
              count: ne,
              active: y === "outdated",
              onClick: D
            }
          ),
          /* @__PURE__ */ u.jsx(
            nr,
            {
              id: "online",
              label: "Online",
              count: q,
              active: y === "online",
              onClick: D
            }
          ),
          /* @__PURE__ */ u.jsx(
            nr,
            {
              id: "offline",
              label: "Offline",
              count: de,
              active: y === "offline",
              onClick: D
            }
          ),
          /* @__PURE__ */ u.jsx("div", { className: "h-5 w-px bg-ha-border mx-1 shrink-0" }),
          /* @__PURE__ */ u.jsx(
            lt,
            {
              variant: "outline",
              size: "sm",
              onClick: He ? K : H,
              className: "h-8 px-2.5 text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-white shrink-0 flex items-center gap-1.5",
              children: He ? /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
                /* @__PURE__ */ u.jsx(wp, { className: "h-4 w-4" }),
                /* @__PURE__ */ u.jsx("span", { className: "hidden md:inline", children: "Collapse" })
              ] }) : /* @__PURE__ */ u.jsxs(u.Fragment, { children: [
                /* @__PURE__ */ u.jsx(sc, { className: "h-4 w-4" }),
                /* @__PURE__ */ u.jsx("span", { className: "hidden md:inline", children: "Expand" })
              ] })
            }
          )
        ] })
      ] }),
      U.length === 0 ? /* @__PURE__ */ u.jsxs("div", { className: "text-center py-16 border border-dashed border-ha-border rounded-xl bg-ha-card/40 p-8", children: [
        /* @__PURE__ */ u.jsx(rr, { className: "h-10 w-10 text-ha-muted mx-auto mb-3 opacity-50" }),
        /* @__PURE__ */ u.jsx("p", { className: "text-base font-medium text-ha-text", children: "No matching OpenHVAC controllers found" }),
        /* @__PURE__ */ u.jsx("p", { className: "text-sm text-ha-muted mt-1", children: "Try adjusting your search query or filter status." })
      ] }) : /* @__PURE__ */ u.jsx("div", { className: "space-y-4", children: U.map((ie) => /* @__PURE__ */ u.jsx(
        gy,
        {
          node: ie,
          isExpanded: p.has(ie.node_id),
          selectedBrand: C[ie.node_id] || ie.brand,
          selectedVersion: E[ie.node_id] || ie.latest_version || ie.installed_version,
          isSubmitting: !!_[ie.node_id],
          errorMessage: A[ie.node_id],
          onToggle: oe,
          onBrandChange: Ve,
          onVersionChange: _e,
          onFlash: we
        },
        ie.node_id
      )) })
    ] })
  ] });
}, Qh = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}.\\!container{width:100%!important}.container{width:100%}@media(min-width:640px){.\\!container{max-width:640px!important}.container{max-width:640px}}@media(min-width:768px){.\\!container{max-width:768px!important}.container{max-width:768px}}@media(min-width:1024px){.\\!container{max-width:1024px!important}.container{max-width:1024px}}@media(min-width:1280px){.\\!container{max-width:1280px!important}.container{max-width:1280px}}@media(min-width:1536px){.\\!container{max-width:1536px!important}.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.sticky{position:sticky}.inset-0{inset:0}.left-0{left:0}.left-3{left:.75rem}.left-3\\.5{left:.875rem}.right-2\\.5{right:.625rem}.right-4{right:1rem}.top-1\\/2{top:50%}.top-4{top:1rem}.top-full{top:100%}.z-50{z-index:50}.m-0{margin:0}.m-2{margin:.5rem}.-mx-1{margin-left:-.25rem;margin-right:-.25rem}.mx-1{margin-left:.25rem;margin-right:.25rem}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.my-3{margin-top:.75rem;margin-bottom:.75rem}.mb-1\\.5{margin-bottom:.375rem}.mb-2{margin-bottom:.5rem}.mb-3{margin-bottom:.75rem}.mb-4{margin-bottom:1rem}.mb-6{margin-bottom:1.5rem}.ml-2{margin-left:.5rem}.ml-3{margin-left:.75rem}.mr-1{margin-right:.25rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-1\\.5{margin-top:.375rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.block{display:block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.h-10{height:2.5rem}.h-2{height:.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-6{height:1.5rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-full{height:100%}.h-px{height:1px}.max-h-64{max-height:16rem}.max-h-\\[58vh\\]{max-height:58vh}.max-h-\\[80vh\\]{max-height:80vh}.max-h-\\[92vh\\]{max-height:92vh}.min-h-\\[360px\\]{min-height:360px}.min-h-full{min-height:100%}.min-h-screen{min-height:100vh}.w-10{width:2.5rem}.w-2{width:.5rem}.w-2\\.5{width:.625rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-5{width:1.25rem}.w-6{width:1.5rem}.w-8{width:2rem}.w-9{width:2.25rem}.w-full{width:100%}.w-px{width:1px}.min-w-0{min-width:0px}.min-w-\\[220px\\]{min-width:220px}.min-w-\\[8rem\\]{min-width:8rem}.max-w-4xl{max-width:56rem}.max-w-6xl{max-width:72rem}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-xl{max-width:36rem}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-180{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes ping{75%,to{transform:scale(2);opacity:0}}.animate-ping{animation:ping 1s cubic-bezier(0,0,.2,1) infinite}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-pointer{cursor:pointer}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.select-text{-webkit-user-select:text;-moz-user-select:text;user-select:text}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-center{align-items:center}.items-stretch{align-items:stretch}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-3\\.5{gap:.875rem}.gap-4{gap:1rem}.space-y-0\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.125rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.125rem * var(--tw-space-y-reverse))}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-2\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.625rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.625rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-3\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.875rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.875rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.self-start{align-self:flex-start}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.whitespace-pre-wrap{white-space:pre-wrap}.break-all{word-break:break-all}.rounded{border-radius:.25rem}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:var(--radius)}.rounded-md{border-radius:calc(var(--radius) - 2px)}.rounded-sm{border-radius:calc(var(--radius) - 4px)}.rounded-xl{border-radius:.75rem}.border{border-width:1px}.border-b{border-bottom-width:1px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-amber-500\\/20{border-color:#f59e0b33}.border-amber-500\\/30{border-color:#f59e0b4d}.border-amber-500\\/40{border-color:#f59e0b66}.border-border{border-color:hsl(var(--border))}.border-cyan-500\\/30{border-color:#06b6d44d}.border-emerald-500\\/20{border-color:#10b98133}.border-emerald-500\\/30{border-color:#10b9814d}.border-ha-border{border-color:var(--ha-card-border)}.border-indigo-500\\/30{border-color:#6366f14d}.border-rose-500\\/20{border-color:#f43f5e33}.border-rose-500\\/30{border-color:#f43f5e4d}.border-rose-900\\/50{border-color:#88133780}.border-sky-500\\/30{border-color:#0ea5e94d}.border-sky-500\\/40{border-color:#0ea5e966}.border-slate-700{--tw-border-opacity: 1;border-color:rgb(51 65 85 / var(--tw-border-opacity, 1))}.border-slate-700\\/50{border-color:#33415580}.border-slate-700\\/60{border-color:#33415599}.border-slate-800{--tw-border-opacity: 1;border-color:rgb(30 41 59 / var(--tw-border-opacity, 1))}.border-slate-800\\/80{border-color:#1e293bcc}.border-transparent{border-color:transparent}.bg-\\[\\#070a10\\]{--tw-bg-opacity: 1;background-color:rgb(7 10 16 / var(--tw-bg-opacity, 1))}.bg-amber-500\\/10{background-color:#f59e0b1a}.bg-amber-500\\/20{background-color:#f59e0b33}.bg-amber-600{--tw-bg-opacity: 1;background-color:rgb(217 119 6 / var(--tw-bg-opacity, 1))}.bg-black\\/80{background-color:#000c}.bg-card{background-color:hsl(var(--card))}.bg-cyan-500\\/10{background-color:#06b6d41a}.bg-destructive{background-color:hsl(var(--destructive))}.bg-emerald-400{--tw-bg-opacity: 1;background-color:rgb(52 211 153 / var(--tw-bg-opacity, 1))}.bg-emerald-500{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.bg-emerald-500\\/10{background-color:#10b9811a}.bg-emerald-600{--tw-bg-opacity: 1;background-color:rgb(5 150 105 / var(--tw-bg-opacity, 1))}.bg-ha-bg{background-color:var(--ha-bg)}.bg-ha-border{background-color:var(--ha-card-border)}.bg-ha-card{background-color:var(--ha-card)}.bg-indigo-500\\/10{background-color:#6366f11a}.bg-primary{background-color:hsl(var(--primary))}.bg-rose-500{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.bg-rose-500\\/10{background-color:#f43f5e1a}.bg-rose-500\\/20{background-color:#f43f5e33}.bg-rose-600{--tw-bg-opacity: 1;background-color:rgb(225 29 72 / var(--tw-bg-opacity, 1))}.bg-rose-600\\/20{background-color:#e11d4833}.bg-rose-950\\/40{background-color:#4c051966}.bg-rose-950\\/60{background-color:#4c051999}.bg-secondary{background-color:hsl(var(--secondary))}.bg-sky-400{--tw-bg-opacity: 1;background-color:rgb(56 189 248 / var(--tw-bg-opacity, 1))}.bg-sky-500{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.bg-sky-500\\/10{background-color:#0ea5e91a}.bg-sky-500\\/15{background-color:#0ea5e926}.bg-sky-600{--tw-bg-opacity: 1;background-color:rgb(2 132 199 / var(--tw-bg-opacity, 1))}.bg-slate-800{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.bg-slate-800\\/80{background-color:#1e293bcc}.bg-slate-900{--tw-bg-opacity: 1;background-color:rgb(15 23 42 / var(--tw-bg-opacity, 1))}.bg-slate-900\\/90{background-color:#0f172ae6}.bg-slate-950{--tw-bg-opacity: 1;background-color:rgb(2 6 23 / var(--tw-bg-opacity, 1))}.bg-transparent{background-color:transparent}.bg-white\\/20{background-color:#fff3}.bg-gradient-to-r{background-image:linear-gradient(to right,var(--tw-gradient-stops))}.from-sky-500{--tw-gradient-from: #0ea5e9 var(--tw-gradient-from-position);--tw-gradient-to: rgb(14 165 233 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.to-blue-600{--tw-gradient-to: #2563eb var(--tw-gradient-to-position)}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1\\.5{padding:.375rem}.p-2{padding:.5rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-6{padding:1.5rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-3\\.5{padding-left:.875rem;padding-right:.875rem}.px-4{padding-left:1rem;padding-right:1rem}.px-8{padding-left:2rem;padding-right:2rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-16{padding-top:4rem;padding-bottom:4rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-4{padding-top:1rem;padding-bottom:1rem}.pb-1{padding-bottom:.25rem}.pb-3{padding-bottom:.75rem}.pb-32{padding-bottom:8rem}.pl-10{padding-left:2.5rem}.pl-3{padding-left:.75rem}.pl-7{padding-left:1.75rem}.pr-3{padding-right:.75rem}.pr-3\\.5{padding-right:.875rem}.pr-6{padding-right:1.5rem}.pr-8{padding-right:2rem}.pt-0{padding-top:0}.pt-1{padding-top:.25rem}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.text-left{text-align:left}.text-center{text-align:center}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.font-sans{font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-base{font-size:1rem;line-height:1.5rem}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xs{font-size:.75rem;line-height:1rem}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.leading-none{line-height:1}.leading-relaxed{line-height:1.625}.tracking-tight{letter-spacing:-.025em}.tracking-wider{letter-spacing:.05em}.text-amber-100{--tw-text-opacity: 1;color:rgb(254 243 199 / var(--tw-text-opacity, 1))}.text-amber-200{--tw-text-opacity: 1;color:rgb(253 230 138 / var(--tw-text-opacity, 1))}.text-amber-200\\/80{color:#fde68acc}.text-amber-300{--tw-text-opacity: 1;color:rgb(252 211 77 / var(--tw-text-opacity, 1))}.text-amber-400{--tw-text-opacity: 1;color:rgb(251 191 36 / var(--tw-text-opacity, 1))}.text-card-foreground{color:hsl(var(--card-foreground))}.text-cyan-400{--tw-text-opacity: 1;color:rgb(34 211 238 / var(--tw-text-opacity, 1))}.text-destructive-foreground{color:hsl(var(--destructive-foreground))}.text-emerald-300{--tw-text-opacity: 1;color:rgb(110 231 183 / var(--tw-text-opacity, 1))}.text-emerald-400{--tw-text-opacity: 1;color:rgb(52 211 153 / var(--tw-text-opacity, 1))}.text-foreground{color:hsl(var(--foreground))}.text-ha-muted{color:var(--ha-text-secondary)}.text-ha-text{color:var(--ha-text-primary)}.text-indigo-300{--tw-text-opacity: 1;color:rgb(165 180 252 / var(--tw-text-opacity, 1))}.text-muted-foreground{color:hsl(var(--muted-foreground))}.text-primary{color:hsl(var(--primary))}.text-primary-foreground{color:hsl(var(--primary-foreground))}.text-purple-400{--tw-text-opacity: 1;color:rgb(192 132 252 / var(--tw-text-opacity, 1))}.text-rose-200{--tw-text-opacity: 1;color:rgb(254 205 211 / var(--tw-text-opacity, 1))}.text-rose-300{--tw-text-opacity: 1;color:rgb(253 164 175 / var(--tw-text-opacity, 1))}.text-rose-300\\/80{color:#fda4afcc}.text-rose-400{--tw-text-opacity: 1;color:rgb(251 113 133 / var(--tw-text-opacity, 1))}.text-rose-400\\/60{color:#fb718599}.text-rose-500{--tw-text-opacity: 1;color:rgb(244 63 94 / var(--tw-text-opacity, 1))}.text-secondary-foreground{color:hsl(var(--secondary-foreground))}.text-sky-300{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.text-sky-400{--tw-text-opacity: 1;color:rgb(56 189 248 / var(--tw-text-opacity, 1))}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-300{--tw-text-opacity: 1;color:rgb(203 213 225 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-slate-600{--tw-text-opacity: 1;color:rgb(71 85 105 / var(--tw-text-opacity, 1))}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline-offset-4{text-underline-offset:4px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-75{opacity:.75}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-inner{--tw-shadow: inset 0 2px 4px 0 rgb(0 0 0 / .05);--tw-shadow-colored: inset 0 2px 4px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-100{transition-duration:.1s}.duration-150{transition-duration:.15s}.duration-200{transition-duration:.2s}.duration-300{transition-duration:.3s}@keyframes enter{0%{opacity:var(--tw-enter-opacity, 1);transform:translate3d(var(--tw-enter-translate-x, 0),var(--tw-enter-translate-y, 0),0) scale3d(var(--tw-enter-scale, 1),var(--tw-enter-scale, 1),var(--tw-enter-scale, 1)) rotate(var(--tw-enter-rotate, 0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity, 1);transform:translate3d(var(--tw-exit-translate-x, 0),var(--tw-exit-translate-y, 0),0) scale3d(var(--tw-exit-scale, 1),var(--tw-exit-scale, 1),var(--tw-exit-scale, 1)) rotate(var(--tw-exit-rotate, 0))}}.animate-in{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.fade-in{--tw-enter-opacity: 0}.fade-in-50{--tw-enter-opacity: .5}.zoom-in-95{--tw-enter-scale: .95}.duration-100{animation-duration:.1s}.duration-150{animation-duration:.15s}.duration-200{animation-duration:.2s}.duration-300{animation-duration:.3s}:host{display:block;height:100%;box-sizing:border-box;overflow-y:auto;-webkit-overflow-scrolling:touch}:host,:root,.openhvac-scope,#ha-portal-root{--radius: .5rem;--ha-bg: var(--primary-background-color, #0b0f19);--ha-card: var(--card-background-color, var(--ha-card-background, #111827));--ha-card-subtle: var(--secondary-background-color, #1a2234);--ha-card-border: var(--divider-color, rgba(255, 255, 255, .12));--ha-primary: var(--primary-color, #0284c7);--ha-text-primary: var(--primary-text-color, #f3f4f6);--ha-text-secondary: var(--secondary-text-color, #9ca3af);--ha-success: var(--success-color, #10b981);--ha-warning: var(--warning-color, #f59e0b);--ha-error: var(--error-color, #ef4444);font-size:14px;line-height:1.5;font-family:var(--ha-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif);color:var(--ha-text-primary);background-color:var(--ha-bg)}.ha-react-app-root{min-height:100%;width:100%;box-sizing:border-box}*,*:before,*:after{box-sizing:border-box}::-webkit-scrollbar{width:6px;height:6px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#ffffff26;border-radius:3px}::-webkit-scrollbar-thumb:hover{background:#ffffff4d}.selection\\:bg-sky-500 *::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500 *::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30 *::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30 *::selection{background-color:#0ea5e94d}.selection\\:text-white *::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white *::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:bg-sky-500::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30::selection{background-color:#0ea5e94d}.selection\\:text-white::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.placeholder\\:text-slate-600::-moz-placeholder{--tw-text-opacity: 1;color:rgb(71 85 105 / var(--tw-text-opacity, 1))}.placeholder\\:text-slate-600::placeholder{--tw-text-opacity: 1;color:rgb(71 85 105 / var(--tw-text-opacity, 1))}.hover\\:bg-accent:hover{background-color:hsl(var(--accent))}.hover\\:bg-amber-500:hover{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.hover\\:bg-destructive\\/80:hover{background-color:hsl(var(--destructive) / .8)}.hover\\:bg-destructive\\/90:hover{background-color:hsl(var(--destructive) / .9)}.hover\\:bg-emerald-500:hover{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.hover\\:bg-primary\\/80:hover{background-color:hsl(var(--primary) / .8)}.hover\\:bg-primary\\/90:hover{background-color:hsl(var(--primary) / .9)}.hover\\:bg-rose-500:hover{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.hover\\:bg-rose-500\\/30:hover{background-color:#f43f5e4d}.hover\\:bg-rose-600\\/40:hover{background-color:#e11d4866}.hover\\:bg-secondary\\/80:hover{background-color:hsl(var(--secondary) / .8)}.hover\\:bg-sky-500:hover{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-700:hover{--tw-bg-opacity: 1;background-color:rgb(51 65 85 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-800:hover{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-800\\/30:hover{background-color:#1e293b4d}.hover\\:bg-slate-800\\/40:hover{background-color:#1e293b66}.hover\\:bg-slate-900\\/50:hover{background-color:#0f172a80}.hover\\:from-sky-400:hover{--tw-gradient-from: #38bdf8 var(--tw-gradient-from-position);--tw-gradient-to: rgb(56 189 248 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.hover\\:to-blue-500:hover{--tw-gradient-to: #3b82f6 var(--tw-gradient-to-position)}.hover\\:text-accent-foreground:hover{color:hsl(var(--accent-foreground))}.hover\\:text-ha-text:hover{color:var(--ha-text-primary)}.hover\\:text-white:hover{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:underline:hover{text-decoration-line:underline}.focus\\:border-emerald-500\\/50:focus{border-color:#10b98180}.focus\\:border-sky-500\\/50:focus{border-color:#0ea5e980}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-1:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-emerald-500\\/30:focus{--tw-ring-color: rgb(16 185 129 / .3)}.focus\\:ring-ring:focus{--tw-ring-color: hsl(var(--ring))}.focus\\:ring-sky-500:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(14 165 233 / var(--tw-ring-opacity, 1))}.focus\\:ring-offset-2:focus{--tw-ring-offset-width: 2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-1:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-color: hsl(var(--ring))}.active\\:bg-rose-500\\/40:active{background-color:#f43f5e66}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-50:disabled{opacity:.5}@media(min-width:640px){.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:items-center{align-items:center}.sm\\:justify-end{justify-content:flex-end}.sm\\:space-x-2>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(.5rem * var(--tw-space-x-reverse));margin-left:calc(.5rem * calc(1 - var(--tw-space-x-reverse)))}.sm\\:self-center{align-self:center}.sm\\:p-5{padding:1.25rem}.sm\\:p-6{padding:1.5rem}.sm\\:px-6{padding-left:1.5rem;padding-right:1.5rem}.sm\\:pb-0{padding-bottom:0}.sm\\:text-left{text-align:left}.sm\\:text-xl{font-size:1.25rem;line-height:1.75rem}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:hidden{display:none}.md\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}}@media(min-width:1024px){.lg\\:grid-cols-6{grid-template-columns:repeat(6,minmax(0,1fr))}}', Sy = mh({
  component: wy,
  styles: Qh,
  onHassChange: (r) => mt.getState().setHass(r)
}), Ny = ({
  hass: r,
  config: d
}) => {
  const f = mt((M) => M.hass), c = mt((M) => M.selectedBrands), p = mt((M) => M.selectedVersions), S = mt((M) => M.submitting), y = mt((M) => M.errors), C = mt((M) => M.setSelectedBrand), E = mt((M) => M.setSelectedVersion), _ = mt((M) => M.flashEntity), A = r || f, h = ir.useMemo(() => {
    if (d?.entity) return d.entity;
    if (A?.states) {
      const M = Object.keys(A.states).find(
        (X) => X.startsWith("update.linkerlabs_") || X.startsWith("update.") && X.includes("openhvac")
      );
      return M || Object.keys(A.states).find((X) => X.startsWith("update."));
    }
  }, [d?.entity, A?.states]), D = h ? A?.states[h] : void 0, H = D?.attributes || {}, K = !!(D && D.state !== "unavailable"), le = Math.min(Math.max(H.update_percentage ?? 0, 0), 100), $ = !!(H.in_progress || h && S[h]), ge = (H.current_brand || "mitsubishi").toLowerCase(), oe = H.installed_version || (D?.state !== "off" && D?.state !== "on" && D?.state !== "unavailable" ? D?.state : "v1.0.0") || "v1.0.0", Ve = H.hw_revision || "Rev 1.0", _e = H.active_partition || "ota_0", we = H.status_message || `Flashing target partition (${le}%)...`, Ce = H.available_brands && H.available_brands.length > 0 ? H.available_brands : ["mitsubishi", "daikin", "panasonic", "hisense", "midea"], F = H.available_versions && H.available_versions.length > 0 ? H.available_versions : [oe, H.latest_version].filter(Boolean);
  if (I.useEffect(() => {
    if (h) {
      if (!c[h] && Ce.length > 0) {
        const M = Ce.includes(ge) ? ge : Ce[0];
        C(h, M);
      }
      if (!p[h] && F.length > 0) {
        const M = H.latest_version || oe;
        E(h, M);
      }
    }
  }, [
    h,
    c,
    p,
    Ce,
    F,
    ge,
    oe,
    H.latest_version,
    C,
    E
  ]), !A || !h)
    return /* @__PURE__ */ u.jsx("div", { className: "p-4 text-xs text-ha-muted", children: "Searching for OpenHVAC firmware entities..." });
  if (!D)
    return /* @__PURE__ */ u.jsxs("div", { className: "p-4 text-xs text-rose-400", children: [
      "Entity ",
      /* @__PURE__ */ u.jsx("strong", { children: h }),
      " not found in Home Assistant."
    ] });
  const U = c[h] || ge, fe = p[h] || H.latest_version || oe, q = !!S[h], de = y[h], ne = d?.title || H.device_name || (H.mac_suffix ? `OpenHVAC — ${H.mac_suffix}` : "OpenHVAC"), He = [
    H.serial_number ? `SN: ${H.serial_number}` : "Firmware Manager",
    H.area ? `Area: ${H.area}` : null,
    H.ip_address ? H.ip_address : null
  ].filter(Boolean), ie = () => {
    _(h, U, fe);
  }, re = !!H.latest_version && H.latest_version !== oe;
  return /* @__PURE__ */ u.jsxs("div", { className: "rounded-xl border border-ha-border bg-ha-card text-ha-text shadow-sm p-4 space-y-4 font-sans select-none", children: [
    /* @__PURE__ */ u.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ u.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ u.jsx("div", { className: "h-8 w-8 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0", children: /* @__PURE__ */ u.jsx(rr, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ u.jsxs("div", { children: [
          /* @__PURE__ */ u.jsx("h3", { className: "text-sm font-semibold text-ha-text tracking-tight", children: ne }),
          /* @__PURE__ */ u.jsx("p", { className: "text-[11px] text-ha-muted", children: He.join(" • ") })
        ] })
      ] }),
      /* @__PURE__ */ u.jsx(cy, { rev: Ve })
    ] }),
    /* @__PURE__ */ u.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
      H.mac_suffix && /* @__PURE__ */ u.jsxs("span", { className: "text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700/60", children: [
        "SN: ",
        H.mac_suffix
      ] }),
      /* @__PURE__ */ u.jsx(uy, { isOnline: K }),
      /* @__PURE__ */ u.jsx(qh, { brand: ge }),
      /* @__PURE__ */ u.jsx(Lh, { slot: _e }),
      /* @__PURE__ */ u.jsx(Vh, { version: oe, hasUpdate: re }),
      /* @__PURE__ */ u.jsxs("span", { className: "text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1 font-medium", children: [
        /* @__PURE__ */ u.jsx(zp, { className: "h-3 w-3" }),
        " CRC-32 OK"
      ] })
    ] }),
    /* @__PURE__ */ u.jsx(
      Gh,
      {
        id: h,
        currentBrand: ge,
        currentVersion: oe,
        latestVersion: H.latest_version,
        availableBrands: Ce,
        availableVersions: F,
        isOnline: K,
        isFlashing: $,
        progress: le,
        statusMessage: we,
        selectedBrand: U,
        selectedVersion: fe,
        isSubmitting: q,
        errorMessage: de,
        onBrandChange: (M) => C(h, M),
        onVersionChange: (M) => E(h, M),
        onFlash: ie,
        buttonLabel: "Flash Engine via LAN",
        compact: !0
      }
    )
  ] });
}, _y = mh({
  component: Ny,
  styles: Qh,
  cardSize: 4,
  getStubConfig: (r, d) => {
    if (d && d.length > 0) {
      const f = d.find(
        (c) => c.includes("firmware") || c.startsWith("update.")
      );
      if (f) return { entity: f };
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
  customElements.get("openhvac-card") || customElements.define("openhvac-card", _y);
} catch {
}
try {
  customElements.get("openhvac-panel") || customElements.define("openhvac-panel", Sy);
} catch {
}
window.customCards = window.customCards || [];
window.customCards.some((r) => r.type === "openhvac-card") || window.customCards.push({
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
  e1 as HassErrorBoundary,
  _y as OpenHVACCard,
  Sy as OpenHVACPanel,
  dh as PortalContext,
  Pv as PortalProvider,
  l1 as adoptStylesheet,
  t1 as createAdoptedStylesheet,
  mh as createHassElement,
  Iv as usePortalContainer
};
