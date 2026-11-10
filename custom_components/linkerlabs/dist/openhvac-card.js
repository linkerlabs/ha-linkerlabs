function lv(s) {
  return s && s.__esModule && Object.prototype.hasOwnProperty.call(s, "default") ? s.default : s;
}
var Hs = { exports: {} }, oi = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var wm;
function nv() {
  if (wm) return oi;
  wm = 1;
  var s = Symbol.for("react.transitional.element"), g = Symbol.for("react.fragment");
  function d(o, _, N) {
    var C = null;
    if (N !== void 0 && (C = "" + N), _.key !== void 0 && (C = "" + _.key), "key" in _) {
      N = {};
      for (var R in _)
        R !== "key" && (N[R] = _[R]);
    } else N = _;
    return _ = N.ref, {
      $$typeof: s,
      type: o,
      key: C,
      ref: _ !== void 0 ? _ : null,
      props: N
    };
  }
  return oi.Fragment = g, oi.jsx = d, oi.jsxs = d, oi;
}
var Sm;
function iv() {
  return Sm || (Sm = 1, Hs.exports = nv()), Hs.exports;
}
var c = iv(), Us = { exports: {} }, fi = {}, Bs = { exports: {} }, qs = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Nm;
function uv() {
  return Nm || (Nm = 1, (function(s) {
    function g(M, G) {
      var W = M.length;
      M.push(G);
      t: for (; 0 < W; ) {
        var Nt = W - 1 >>> 1, yt = M[Nt];
        if (0 < _(yt, G))
          M[Nt] = G, M[W] = yt, W = Nt;
        else break t;
      }
    }
    function d(M) {
      return M.length === 0 ? null : M[0];
    }
    function o(M) {
      if (M.length === 0) return null;
      var G = M[0], W = M.pop();
      if (W !== G) {
        M[0] = W;
        t: for (var Nt = 0, yt = M.length, xe = yt >>> 1; Nt < xe; ) {
          var ca = 2 * (Nt + 1) - 1, Pa = M[ca], v = ca + 1, D = M[v];
          if (0 > _(Pa, W))
            v < yt && 0 > _(D, Pa) ? (M[Nt] = D, M[v] = W, Nt = v) : (M[Nt] = Pa, M[ca] = W, Nt = ca);
          else if (v < yt && 0 > _(D, W))
            M[Nt] = D, M[v] = W, Nt = v;
          else break t;
        }
      }
      return G;
    }
    function _(M, G) {
      var W = M.sortIndex - G.sortIndex;
      return W !== 0 ? W : M.id - G.id;
    }
    if (s.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var N = performance;
      s.unstable_now = function() {
        return N.now();
      };
    } else {
      var C = Date, R = C.now();
      s.unstable_now = function() {
        return C.now() - R;
      };
    }
    var O = [], A = [], T = 1, m = null, j = 3, H = !1, Q = !1, rt = !1, F = !1, st = typeof setTimeout == "function" ? setTimeout : null, ht = typeof clearTimeout == "function" ? clearTimeout : null, Kt = typeof setImmediate < "u" ? setImmediate : null;
    function Ot(M) {
      for (var G = d(A); G !== null; ) {
        if (G.callback === null) o(A);
        else if (G.startTime <= M)
          o(A), G.sortIndex = G.expirationTime, g(O, G);
        else break;
        G = d(A);
      }
    }
    function jt(M) {
      if (rt = !1, Ot(M), !Q)
        if (d(O) !== null)
          Q = !0, Ht || (Ht = !0, tt());
        else {
          var G = d(A);
          G !== null && dt(jt, G.startTime - M);
        }
    }
    var Ht = !1, K = -1, lt = 5, Ct = -1;
    function B() {
      return F ? !0 : !(s.unstable_now() - Ct < lt);
    }
    function it() {
      if (F = !1, Ht) {
        var M = s.unstable_now();
        Ct = M;
        var G = !0;
        try {
          t: {
            Q = !1, rt && (rt = !1, ht(K), K = -1), H = !0;
            var W = j;
            try {
              e: {
                for (Ot(M), m = d(O); m !== null && !(m.expirationTime > M && B()); ) {
                  var Nt = m.callback;
                  if (typeof Nt == "function") {
                    m.callback = null, j = m.priorityLevel;
                    var yt = Nt(
                      m.expirationTime <= M
                    );
                    if (M = s.unstable_now(), typeof yt == "function") {
                      m.callback = yt, Ot(M), G = !0;
                      break e;
                    }
                    m === d(O) && o(O), Ot(M);
                  } else o(O);
                  m = d(O);
                }
                if (m !== null) G = !0;
                else {
                  var xe = d(A);
                  xe !== null && dt(
                    jt,
                    xe.startTime - M
                  ), G = !1;
                }
              }
              break t;
            } finally {
              m = null, j = W, H = !1;
            }
            G = void 0;
          }
        } finally {
          G ? tt() : Ht = !1;
        }
      }
    }
    var tt;
    if (typeof Kt == "function")
      tt = function() {
        Kt(it);
      };
    else if (typeof MessageChannel < "u") {
      var Bt = new MessageChannel(), J = Bt.port2;
      Bt.port1.onmessage = it, tt = function() {
        J.postMessage(null);
      };
    } else
      tt = function() {
        st(it, 0);
      };
    function dt(M, G) {
      K = st(function() {
        M(s.unstable_now());
      }, G);
    }
    s.unstable_IdlePriority = 5, s.unstable_ImmediatePriority = 1, s.unstable_LowPriority = 4, s.unstable_NormalPriority = 3, s.unstable_Profiling = null, s.unstable_UserBlockingPriority = 2, s.unstable_cancelCallback = function(M) {
      M.callback = null;
    }, s.unstable_forceFrameRate = function(M) {
      0 > M || 125 < M ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : lt = 0 < M ? Math.floor(1e3 / M) : 5;
    }, s.unstable_getCurrentPriorityLevel = function() {
      return j;
    }, s.unstable_next = function(M) {
      switch (j) {
        case 1:
        case 2:
        case 3:
          var G = 3;
          break;
        default:
          G = j;
      }
      var W = j;
      j = G;
      try {
        return M();
      } finally {
        j = W;
      }
    }, s.unstable_requestPaint = function() {
      F = !0;
    }, s.unstable_runWithPriority = function(M, G) {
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
      var W = j;
      j = M;
      try {
        return G();
      } finally {
        j = W;
      }
    }, s.unstable_scheduleCallback = function(M, G, W) {
      var Nt = s.unstable_now();
      switch (typeof W == "object" && W !== null ? (W = W.delay, W = typeof W == "number" && 0 < W ? Nt + W : Nt) : W = Nt, M) {
        case 1:
          var yt = -1;
          break;
        case 2:
          yt = 250;
          break;
        case 5:
          yt = 1073741823;
          break;
        case 4:
          yt = 1e4;
          break;
        default:
          yt = 5e3;
      }
      return yt = W + yt, M = {
        id: T++,
        callback: G,
        priorityLevel: M,
        startTime: W,
        expirationTime: yt,
        sortIndex: -1
      }, W > Nt ? (M.sortIndex = W, g(A, M), d(O) === null && M === d(A) && (rt ? (ht(K), K = -1) : rt = !0, dt(jt, W - Nt))) : (M.sortIndex = yt, g(O, M), Q || H || (Q = !0, Ht || (Ht = !0, tt()))), M;
    }, s.unstable_shouldYield = B, s.unstable_wrapCallback = function(M) {
      var G = j;
      return function() {
        var W = j;
        j = G;
        try {
          return M.apply(this, arguments);
        } finally {
          j = W;
        }
      };
    };
  })(qs)), qs;
}
var _m;
function cv() {
  return _m || (_m = 1, Bs.exports = uv()), Bs.exports;
}
var Vs = { exports: {} }, P = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Tm;
function rv() {
  if (Tm) return P;
  Tm = 1;
  var s = Symbol.for("react.transitional.element"), g = Symbol.for("react.portal"), d = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), _ = Symbol.for("react.profiler"), N = Symbol.for("react.consumer"), C = Symbol.for("react.context"), R = Symbol.for("react.forward_ref"), O = Symbol.for("react.suspense"), A = Symbol.for("react.memo"), T = Symbol.for("react.lazy"), m = Symbol.for("react.activity"), j = Symbol.for("react.view_transition"), H = Symbol.iterator;
  function Q(v) {
    return v === null || typeof v != "object" ? null : (v = H && v[H] || v["@@iterator"], typeof v == "function" ? v : null);
  }
  var rt = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, F = Object.assign, st = {};
  function ht(v, D, X) {
    this.props = v, this.context = D, this.refs = st, this.updater = X || rt;
  }
  ht.prototype.isReactComponent = {}, ht.prototype.setState = function(v, D) {
    if (typeof v != "object" && typeof v != "function" && v != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, v, D, "setState");
  }, ht.prototype.forceUpdate = function(v) {
    this.updater.enqueueForceUpdate(this, v, "forceUpdate");
  };
  function Kt() {
  }
  Kt.prototype = ht.prototype;
  function Ot(v, D, X) {
    this.props = v, this.context = D, this.refs = st, this.updater = X || rt;
  }
  var jt = Ot.prototype = new Kt();
  jt.constructor = Ot, F(jt, ht.prototype), jt.isPureReactComponent = !0;
  var Ht = Array.isArray;
  function K() {
  }
  var lt = { H: null, A: null, T: null, S: null }, Ct = Object.prototype.hasOwnProperty;
  function B(v, D, X) {
    var Z = X.ref;
    return {
      $$typeof: s,
      type: v,
      key: D,
      ref: Z !== void 0 ? Z : null,
      props: X
    };
  }
  function it(v, D) {
    return B(v.type, D, v.props);
  }
  function tt(v) {
    return typeof v == "object" && v !== null && v.$$typeof === s;
  }
  function Bt(v) {
    var D = { "=": "=0", ":": "=2" };
    return "$" + v.replace(/[=:]/g, function(X) {
      return D[X];
    });
  }
  var J = /\/+/g;
  function dt(v, D) {
    return typeof v == "object" && v !== null && v.key != null ? Bt("" + v.key) : D.toString(36);
  }
  function M(v) {
    switch (v.status) {
      case "fulfilled":
        return v.value;
      case "rejected":
        throw v.reason;
      default:
        switch (typeof v.status == "string" ? v.then(K, K) : (v.status = "pending", v.then(
          function(D) {
            v.status === "pending" && (v.status = "fulfilled", v.value = D);
          },
          function(D) {
            v.status === "pending" && (v.status = "rejected", v.reason = D);
          }
        )), v.status) {
          case "fulfilled":
            return v.value;
          case "rejected":
            throw v.reason;
        }
    }
    throw v;
  }
  function G(v, D, X, Z, gt) {
    var bt = typeof v;
    (bt === "undefined" || bt === "boolean") && (v = null);
    var xt = !1;
    if (v === null) xt = !0;
    else
      switch (bt) {
        case "bigint":
        case "string":
        case "number":
          xt = !0;
          break;
        case "object":
          switch (v.$$typeof) {
            case s:
            case g:
              xt = !0;
              break;
            case T:
              return xt = v._init, G(
                xt(v._payload),
                D,
                X,
                Z,
                gt
              );
          }
      }
    if (xt)
      return gt = gt(v), xt = Z === "" ? "." + dt(v, 0) : Z, Ht(gt) ? (X = "", xt != null && (X = xt.replace(J, "$&/") + "/"), G(gt, D, X, "", function(ra) {
        return ra;
      })) : gt != null && (tt(gt) && (gt = it(
        gt,
        X + (gt.key == null || v && v.key === gt.key ? "" : ("" + gt.key).replace(
          J,
          "$&/"
        ) + "/") + xt
      )), D.push(gt)), 1;
    xt = 0;
    var Y = Z === "" ? "." : Z + ":";
    if (Ht(v))
      for (var I = 0; I < v.length; I++)
        Z = v[I], bt = Y + dt(Z, I), xt += G(
          Z,
          D,
          X,
          bt,
          gt
        );
    else if (I = Q(v), typeof I == "function")
      for (v = I.call(v), I = 0; !(Z = v.next()).done; )
        Z = Z.value, bt = Y + dt(Z, I++), xt += G(
          Z,
          D,
          X,
          bt,
          gt
        );
    else if (bt === "object") {
      if (typeof v.then == "function")
        return G(
          M(v),
          D,
          X,
          Z,
          gt
        );
      throw D = String(v), Error(
        "Objects are not valid as a React child (found: " + (D === "[object Object]" ? "object with keys {" + Object.keys(v).join(", ") + "}" : D) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return xt;
  }
  function W(v, D, X) {
    if (v == null) return v;
    var Z = [], gt = 0;
    return G(v, Z, "", "", function(bt) {
      return D.call(X, bt, gt++);
    }), Z;
  }
  function Nt(v) {
    if (v._status === -1) {
      var D = v._result, X = D();
      X.then(
        function(Z) {
          (v._status === 0 || v._status === -1) && (v._status = 1, v._result = Z, X.status === void 0 && (X.status = "fulfilled", X.value = Z));
        },
        function(Z) {
          (v._status === 0 || v._status === -1) && (v._status = 2, v._result = Z, X.status === void 0 && (X.status = "rejected", X.reason = Z));
        }
      ), v._status === -1 && (v._status = 0, v._result = X);
    }
    if (v._status === 1) return v._result.default;
    throw v._result;
  }
  var yt = typeof reportError == "function" ? reportError : function(v) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var D = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof v == "object" && v !== null && typeof v.message == "string" ? String(v.message) : String(v),
        error: v
      });
      if (!window.dispatchEvent(D)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", v);
      return;
    }
    console.error(v);
  };
  function xe(v) {
    var D = lt.T, X = {};
    X.types = D !== null ? D.types : null, lt.T = X;
    try {
      var Z = v(), gt = lt.S;
      gt !== null && gt(X, Z), typeof Z == "object" && Z !== null && typeof Z.then == "function" && Z.then(K, yt);
    } catch (bt) {
      yt(bt);
    } finally {
      D !== null && X.types !== null && (D.types = X.types), lt.T = D;
    }
  }
  function ca(v) {
    var D = lt.T;
    if (D !== null) {
      var X = D.types;
      X === null ? D.types = [v] : X.indexOf(v) === -1 && X.push(v);
    } else xe(ca.bind(null, v));
  }
  var Pa = {
    map: W,
    forEach: function(v, D, X) {
      W(
        v,
        function() {
          D.apply(this, arguments);
        },
        X
      );
    },
    count: function(v) {
      var D = 0;
      return W(v, function() {
        D++;
      }), D;
    },
    toArray: function(v) {
      return W(v, function(D) {
        return D;
      }) || [];
    },
    only: function(v) {
      if (!tt(v))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return v;
    }
  };
  return P.Activity = m, P.Children = Pa, P.Component = ht, P.Fragment = d, P.Profiler = _, P.PureComponent = Ot, P.StrictMode = o, P.Suspense = O, P.ViewTransition = j, P.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = lt, P.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(v) {
      return lt.H.useMemoCache(v);
    }
  }, P.addTransitionType = ca, P.cache = function(v) {
    return function() {
      return v.apply(null, arguments);
    };
  }, P.cacheSignal = function() {
    return null;
  }, P.cloneElement = function(v, D, X) {
    if (v == null)
      throw Error(
        "The argument must be a React element, but you passed " + v + "."
      );
    var Z = F({}, v.props), gt = v.key;
    if (D != null)
      for (bt in D.key !== void 0 && (gt = "" + D.key), D)
        !Ct.call(D, bt) || bt === "key" || bt === "__self" || bt === "__source" || bt === "ref" && D.ref === void 0 || (Z[bt] = D[bt]);
    var bt = arguments.length - 2;
    if (bt === 1) Z.children = X;
    else if (1 < bt) {
      for (var xt = Array(bt), Y = 0; Y < bt; Y++)
        xt[Y] = arguments[Y + 2];
      Z.children = xt;
    }
    return B(v.type, gt, Z);
  }, P.createContext = function(v) {
    return v = {
      $$typeof: C,
      _currentValue: v,
      _currentValue2: v,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, v.Provider = v, v.Consumer = {
      $$typeof: N,
      _context: v
    }, v;
  }, P.createElement = function(v, D, X) {
    var Z, gt = {}, bt = null;
    if (D != null)
      for (Z in D.key !== void 0 && (bt = "" + D.key), D)
        Ct.call(D, Z) && Z !== "key" && Z !== "__self" && Z !== "__source" && (gt[Z] = D[Z]);
    var xt = arguments.length - 2;
    if (xt === 1) gt.children = X;
    else if (1 < xt) {
      for (var Y = Array(xt), I = 0; I < xt; I++)
        Y[I] = arguments[I + 2];
      gt.children = Y;
    }
    if (v && v.defaultProps)
      for (Z in xt = v.defaultProps, xt)
        gt[Z] === void 0 && (gt[Z] = xt[Z]);
    return B(v, bt, gt);
  }, P.createRef = function() {
    return { current: null };
  }, P.forwardRef = function(v) {
    return { $$typeof: R, render: v };
  }, P.isValidElement = tt, P.lazy = function(v) {
    return {
      $$typeof: T,
      _payload: { _status: -1, _result: v },
      _init: Nt
    };
  }, P.memo = function(v, D) {
    return {
      $$typeof: A,
      type: v,
      compare: D === void 0 ? null : D
    };
  }, P.startTransition = xe, P.unstable_useCacheRefresh = function() {
    return lt.H.useCacheRefresh();
  }, P.use = function(v) {
    return lt.H.use(v);
  }, P.useActionState = function(v, D, X) {
    return lt.H.useActionState(v, D, X);
  }, P.useCallback = function(v, D) {
    return lt.H.useCallback(v, D);
  }, P.useContext = function(v) {
    return lt.H.useContext(v);
  }, P.useDebugValue = function() {
  }, P.useDeferredValue = function(v, D) {
    return lt.H.useDeferredValue(v, D);
  }, P.useEffect = function(v, D) {
    return lt.H.useEffect(v, D);
  }, P.useEffectEvent = function(v) {
    return lt.H.useEffectEvent(v);
  }, P.useId = function() {
    return lt.H.useId();
  }, P.useImperativeHandle = function(v, D, X) {
    return lt.H.useImperativeHandle(v, D, X);
  }, P.useInsertionEffect = function(v, D) {
    return lt.H.useInsertionEffect(v, D);
  }, P.useLayoutEffect = function(v, D) {
    return lt.H.useLayoutEffect(v, D);
  }, P.useMemo = function(v, D) {
    return lt.H.useMemo(v, D);
  }, P.useOptimistic = function(v, D) {
    return lt.H.useOptimistic(v, D);
  }, P.useReducer = function(v, D, X) {
    return lt.H.useReducer(v, D, X);
  }, P.useRef = function(v) {
    return lt.H.useRef(v);
  }, P.useState = function(v) {
    return lt.H.useState(v);
  }, P.useSyncExternalStore = function(v, D, X) {
    return lt.H.useSyncExternalStore(
      v,
      D,
      X
    );
  }, P.useTransition = function() {
    return lt.H.useTransition();
  }, P.version = "19.3.1", P;
}
var zm;
function Zs() {
  return zm || (zm = 1, Vs.exports = rv()), Vs.exports;
}
var Ys = { exports: {} }, ue = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Em;
function sv() {
  if (Em) return ue;
  Em = 1;
  var s = Zs();
  function g(T) {
    var m = "https://react.dev/errors/" + T;
    if (1 < arguments.length) {
      m += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var j = 2; j < arguments.length; j++)
        m += "&args[]=" + encodeURIComponent(arguments[j]);
    }
    return "Minified React error #" + T + "; visit " + m + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function d() {
  }
  var o = {
    d: {
      f: d,
      r: function() {
        throw Error(g(522));
      },
      D: d,
      C: d,
      L: d,
      m: d,
      X: d,
      S: d,
      M: d
    },
    p: 0,
    findDOMNode: null
  }, _ = Symbol.for("react.portal"), N = Symbol.for("react.recoverable"), C = Symbol.for("react.optimistic_key");
  function R(T, m, j) {
    var H = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: _,
      key: H == null ? null : H === C ? C : "" + H,
      children: T,
      containerInfo: m,
      implementation: j
    };
  }
  var O = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function A(T, m) {
    if (T === "font") return "";
    if (typeof m == "string")
      return m === "use-credentials" ? m : "";
  }
  return ue.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, ue.browser = function(T) {
    return { $$typeof: N, _reason: T };
  }, ue.createPortal = function(T, m) {
    var j = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!m || m.nodeType !== 1 && m.nodeType !== 9 && m.nodeType !== 11)
      throw Error(g(299));
    return R(T, m, null, j);
  }, ue.flushSync = function(T) {
    var m = O.T, j = o.p;
    try {
      if (O.T = null, o.p = 2, T) return T();
    } finally {
      O.T = m, o.p = j, o.d.f();
    }
  }, ue.preconnect = function(T, m) {
    typeof T == "string" && (m ? (m = m.crossOrigin, m = typeof m == "string" ? m === "use-credentials" ? m : "" : void 0) : m = null, o.d.C(T, m));
  }, ue.prefetchDNS = function(T) {
    typeof T == "string" && o.d.D(T);
  }, ue.preinit = function(T, m) {
    if (typeof T == "string" && m && typeof m.as == "string") {
      var j = m.as, H = A(j, m.crossOrigin), Q = typeof m.integrity == "string" ? m.integrity : void 0, rt = typeof m.fetchPriority == "string" ? m.fetchPriority : void 0;
      j === "style" ? o.d.S(
        T,
        typeof m.precedence == "string" ? m.precedence : void 0,
        {
          crossOrigin: H,
          integrity: Q,
          fetchPriority: rt
        }
      ) : j === "script" && o.d.X(T, {
        crossOrigin: H,
        integrity: Q,
        fetchPriority: rt,
        nonce: typeof m.nonce == "string" ? m.nonce : void 0
      });
    }
  }, ue.preinitModule = function(T, m) {
    if (typeof T == "string")
      if (typeof m == "object" && m !== null) {
        if (m.as == null || m.as === "script") {
          var j = A(
            m.as,
            m.crossOrigin
          );
          o.d.M(T, {
            crossOrigin: j,
            integrity: typeof m.integrity == "string" ? m.integrity : void 0,
            nonce: typeof m.nonce == "string" ? m.nonce : void 0,
            fetchPriority: typeof m.fetchPriority == "string" ? m.fetchPriority : void 0
          });
        }
      } else m == null && o.d.M(T);
  }, ue.preload = function(T, m) {
    if (typeof T == "string" && typeof m == "object" && m !== null && typeof m.as == "string") {
      var j = m.as, H = A(j, m.crossOrigin);
      o.d.L(T, j, {
        crossOrigin: H,
        integrity: typeof m.integrity == "string" ? m.integrity : void 0,
        nonce: typeof m.nonce == "string" ? m.nonce : void 0,
        type: typeof m.type == "string" ? m.type : void 0,
        fetchPriority: typeof m.fetchPriority == "string" ? m.fetchPriority : void 0,
        referrerPolicy: typeof m.referrerPolicy == "string" ? m.referrerPolicy : void 0,
        imageSrcSet: typeof m.imageSrcSet == "string" ? m.imageSrcSet : void 0,
        imageSizes: typeof m.imageSizes == "string" ? m.imageSizes : void 0,
        media: typeof m.media == "string" ? m.media : void 0
      });
    }
  }, ue.preloadModule = function(T, m) {
    if (typeof T == "string")
      if (m) {
        var j = A(m.as, m.crossOrigin);
        o.d.m(T, {
          as: typeof m.as == "string" && m.as !== "script" ? m.as : void 0,
          crossOrigin: j,
          integrity: typeof m.integrity == "string" ? m.integrity : void 0,
          nonce: typeof m.nonce == "string" ? m.nonce : void 0,
          fetchPriority: typeof m.fetchPriority == "string" ? m.fetchPriority : void 0
        });
      } else o.d.m(T);
  }, ue.requestFormReset = function(T) {
    o.d.r(T);
  }, ue.unstable_batchedUpdates = function(T, m) {
    return T(m);
  }, ue.useFormState = function(T, m, j) {
    return O.H.useFormState(T, m, j);
  }, ue.useFormStatus = function() {
    return O.H.useHostTransitionStatus();
  }, ue.version = "19.3.1", ue;
}
var jm;
function Ym() {
  if (jm) return Ys.exports;
  jm = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (g) {
        console.error(g);
      }
  }
  return s(), Ys.exports = sv(), Ys.exports;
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
var Cm;
function ov() {
  if (Cm) return fi;
  Cm = 1;
  var s = cv(), g = Zs(), d = Ym();
  function o(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        e += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function _(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function N(t) {
    for (var e = t, a = e; a && !a.alternate; )
      e = a, (e.flags & 4098) !== 0 && (t = e.return), a = e.return;
    for (; e.return; ) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function C(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function R(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function O(t) {
    if (N(t) !== t)
      throw Error(o(188));
  }
  function A(t) {
    var e = t.alternate;
    if (!e) {
      if (e = N(t), e === null) throw Error(o(188));
      return e !== t ? null : t;
    }
    for (var a = t, l = e; ; ) {
      var n = a.return;
      if (n === null) break;
      var i = n.alternate;
      if (i === null) {
        if (l = n.return, l !== null) {
          a = l;
          continue;
        }
        break;
      }
      if (n.child === i.child) {
        for (i = n.child; i; ) {
          if (i === a) return O(n), t;
          if (i === l) return O(n), e;
          i = i.sibling;
        }
        throw Error(o(188));
      }
      if (a.return !== l.return) a = n, l = i;
      else {
        for (var u = !1, r = n.child; r; ) {
          if (r === a) {
            u = !0, a = n, l = i;
            break;
          }
          if (r === l) {
            u = !0, l = n, a = i;
            break;
          }
          r = r.sibling;
        }
        if (!u) {
          for (r = i.child; r; ) {
            if (r === a) {
              u = !0, a = i, l = n;
              break;
            }
            if (r === l) {
              u = !0, l = i, a = n;
              break;
            }
            r = r.sibling;
          }
          if (!u) throw Error(o(189));
        }
      }
      if (a.alternate !== l) throw Error(o(190));
    }
    if (a.tag !== 3) throw Error(o(188));
    return a.stateNode.current === a ? t : e;
  }
  function T(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = T(t), e !== null) return e;
      t = t.sibling;
    }
    return null;
  }
  function m(t, e, a, l, n, i) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && a(t, l, n, i) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && m(
        t.child,
        e,
        a,
        l,
        n,
        i
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function j(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function H(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function Q(t) {
    var e = [null, null], a = j(t);
    return a === null || rt(
      e,
      t,
      a.child,
      { foundSelf: !1 }
    ), e;
  }
  function rt(t, e, a, l) {
    for (; a !== null; ) {
      if (a === e) l.foundSelf = !0;
      else if (a.tag === 5 || a.tag === 27 || a.tag === 6) {
        if (l.foundSelf) return t[1] = a, !0;
        t[0] = a;
      } else if ((a.tag !== 22 || a.memoizedState === null) && rt(
        t,
        e,
        a.child,
        l
      ))
        return !0;
      a = a.sibling;
    }
    return !1;
  }
  function F(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(o(559));
    }
  }
  var st = null, ht = null;
  function Kt(t, e, a) {
    return t === a ? !0 : t === e ? (st = t, !0) : !1;
  }
  function Ot(t, e, a) {
    return t === a ? (ht = t, !1) : t === e ? (ht !== null && (st = t), !0) : !1;
  }
  function jt(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function Ht(t, e, a) {
    for (var l = 0, n = t; n; n = a(n)) l++;
    n = 0;
    for (var i = e; i; i = a(i)) n++;
    for (; 0 < l - n; ) t = a(t), l--;
    for (; 0 < n - l; ) e = a(e), n--;
    for (; l--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = a(t), e = a(e);
    }
    return null;
  }
  var K = Object.assign, lt = Symbol.for("react.element"), Ct = Symbol.for("react.transitional.element"), B = Symbol.for("react.portal"), it = Symbol.for("react.fragment"), tt = Symbol.for("react.strict_mode"), Bt = Symbol.for("react.profiler"), J = Symbol.for("react.consumer"), dt = Symbol.for("react.context"), M = Symbol.for("react.forward_ref"), G = Symbol.for("react.suspense"), W = Symbol.for("react.suspense_list"), Nt = Symbol.for("react.memo"), yt = Symbol.for("react.lazy"), xe = Symbol.for("react.activity"), ca = Symbol.for("react.legacy_hidden"), Pa = Symbol.for("react.memo_cache_sentinel"), v = Symbol.for("react.view_transition"), D = Symbol.for("react.recoverable"), X = Symbol.iterator;
  function Z(t) {
    return t === null || typeof t != "object" ? null : (t = X && t[X] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var gt = Symbol.for("react.client.reference");
  function bt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === gt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case it:
        return "Fragment";
      case Bt:
        return "Profiler";
      case tt:
        return "StrictMode";
      case G:
        return "Suspense";
      case W:
        return "SuspenseList";
      case xe:
        return "Activity";
      case v:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case B:
          return "Portal";
        case dt:
          return t.displayName || "Context";
        case J:
          return (t._context.displayName || "Context") + ".Consumer";
        case M:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case Nt:
          return e = t.displayName || null, e !== null ? e : bt(t.type) || "Memo";
        case yt:
          e = t._payload, t = t._init;
          try {
            return bt(t(e));
          } catch {
          }
      }
    return null;
  }
  var xt = Array.isArray, Y = g.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, I = d.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ra = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, tc = [], _l = -1;
  function Ke(t) {
    return { current: t };
  }
  function Pt(t) {
    0 > _l || (t.current = tc[_l], tc[_l] = null, _l--);
  }
  function Mt(t, e) {
    _l++, tc[_l] = t.current, t.current = e;
  }
  var Je = Ke(null), vn = Ke(null), _a = Ke(null), bi = Ke(null);
  function pi(t, e) {
    switch (Mt(_a, e), Mt(vn, t), Mt(Je, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? A0(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = A0(e), t = O0(e, t);
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    Pt(Je), Mt(Je, t);
  }
  function Tl() {
    Pt(Je), Pt(vn), Pt(_a);
  }
  function ec(t) {
    var e = t.memoizedState;
    e !== null && (mn._currentValue = e.memoizedState, Mt(bi, t)), e = Je.current;
    var a = O0(e, t.type);
    e !== a && (Mt(vn, t), Mt(Je, a));
  }
  function xi(t) {
    vn.current === t && (Pt(Je), Pt(vn)), bi.current === t && (Pt(bi), mn._currentValue = ra);
  }
  var ac, $s;
  function Ta(t) {
    if (ac === void 0)
      try {
        throw Error();
      } catch (a) {
        var e = a.stack.trim().match(/\n( *(at )?)/);
        ac = e && e[1] || "", $s = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + ac + t + $s;
  }
  var lc = !1;
  function nc(t, e) {
    if (!t || lc) return "";
    lc = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var l = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var E = function() {
                throw Error();
              };
              if (Object.defineProperty(E.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(E, []);
                } catch (U) {
                  var y = U;
                }
                Reflect.construct(t, [], E);
              } else {
                try {
                  E.call();
                } catch (U) {
                  y = U;
                }
                E = !1;
                try {
                  var w = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), E = !0, new t();
                } finally {
                  E && (w !== void 0 ? Object.defineProperty(t.prototype, "props", w) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (U) {
                y = U;
              }
              (E = t()) && typeof E.catch == "function" && E.catch(function() {
              });
            }
          } catch (U) {
            if (U && y && typeof U.stack == "string")
              return [U.stack, y.stack];
          }
          return [null, null];
        }
      };
      l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(
        l.DetermineComponentFrameRoot,
        "name"
      );
      n && n.configurable && Object.defineProperty(
        l.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var i = l.DetermineComponentFrameRoot(), u = i[0], r = i[1];
      if (u && r) {
        var f = u.split(`
`), p = r.split(`
`);
        for (n = l = 0; l < f.length && !f[l].includes("DetermineComponentFrameRoot"); )
          l++;
        for (; n < p.length && !p[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (l === f.length || n === p.length)
          for (l = f.length - 1, n = p.length - 1; 1 <= l && 0 <= n && f[l] !== p[n]; )
            n--;
        for (; 1 <= l && 0 <= n; l--, n--)
          if (f[l] !== p[n]) {
            if (l !== 1 || n !== 1)
              do
                if (l--, n--, 0 > n || f[l] !== p[n]) {
                  var S = `
` + f[l].replace(" at new ", " at ");
                  return t.displayName && S.includes("<anonymous>") && (S = S.replace("<anonymous>", t.displayName)), S;
                }
              while (1 <= l && 0 <= n);
            break;
          }
      }
    } finally {
      lc = !1, Error.prepareStackTrace = a;
    }
    return (a = t ? t.displayName || t.name : "") ? Ta(a) : "";
  }
  function ch(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Ta(t.type);
      case 16:
        return Ta("Lazy");
      case 13:
        return t.child !== e && e !== null ? Ta("Suspense Fallback") : Ta("Suspense");
      case 19:
        return Ta("SuspenseList");
      case 0:
      case 15:
        return nc(t.type, !1);
      case 11:
        return nc(t.type.render, !1);
      case 1:
        return nc(t.type, !0);
      case 31:
        return Ta("Activity");
      case 30:
        return Ta("ViewTransition");
      default:
        return "";
    }
  }
  function Fs(t) {
    try {
      var e = "", a = null;
      do
        e += ch(t, a), a = t, t = t.return;
      while (t);
      return e;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var ic = Object.prototype.hasOwnProperty, uc = s.unstable_scheduleCallback, cc = s.unstable_cancelCallback, rh = s.unstable_shouldYield, sh = s.unstable_requestPaint, we = s.unstable_now, oh = s.unstable_getCurrentPriorityLevel, Ws = s.unstable_ImmediatePriority, Is = s.unstable_UserBlockingPriority, wi = s.unstable_NormalPriority, fh = s.unstable_LowPriority, Ps = s.unstable_IdlePriority, dh = s.log, mh = s.unstable_setDisableYieldValue, yn = null, Se = null;
  function za(t) {
    if (typeof dh == "function" && mh(t), Se && typeof Se.setStrictMode == "function")
      try {
        Se.setStrictMode(yn, t);
      } catch {
      }
  }
  var Ne = Math.clz32 ? Math.clz32 : vh, hh = Math.log, gh = Math.LN2;
  function vh(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (hh(t) / gh | 0) | 0;
  }
  var Si = 256, Ni = 262144, _i = 4194304;
  function tl(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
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
        return t & -t;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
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
        return t;
    }
  }
  function Ti(t, e, a) {
    var l = t.pendingLanes;
    if (l === 0) return 0;
    var n = 0, i = t.suspendedLanes, u = t.pingedLanes;
    t = t.warmLanes;
    var r = l & 134217727;
    return r !== 0 ? (l = r & ~i, l !== 0 ? n = tl(l) : (u &= r, u !== 0 ? n = tl(u) : a || (a = r & ~t, a !== 0 && (n = tl(a))))) : (r = l & ~i, r !== 0 ? n = tl(r) : u !== 0 ? n = tl(u) : a || (a = l & ~t, a !== 0 && (n = tl(a)))), n === 0 ? 0 : e !== 0 && e !== n && (e & i) === 0 && (i = n & -n, a = e & -e, i >= a || i === 32 && (a & 4194048) !== 0) ? e : n;
  }
  function bn(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function to(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var a = t.entangledLanes;
    if (a !== 0)
      for (t = t.entanglements, a &= e; 0 < a; ) {
        var l = 31 - Ne(a), n = 1 << l;
        e |= t[l], a &= ~n;
      }
    return e;
  }
  function yh(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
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
        return e + 5e3;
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
  function eo() {
    var t = _i;
    return _i <<= 1, (_i & 62914560) === 0 && (_i = 4194304), t;
  }
  function rc(t) {
    for (var e = [], a = 0; 31 > a; a++) e.push(t);
    return e;
  }
  function pn(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function bh(t, e, a, l, n, i) {
    var u = t.pendingLanes;
    t.pendingLanes = a, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= a, t.entangledLanes &= a, t.errorRecoveryDisabledLanes &= a, t.shellSuspendCounter = 0;
    var r = t.entanglements, f = t.expirationTimes, p = t.hiddenUpdates;
    for (a = u & ~a; 0 < a; ) {
      var S = 31 - Ne(a), E = 1 << S;
      r[S] = 0, f[S] = -1;
      var y = p[S];
      if (y !== null)
        for (p[S] = null, S = 0; S < y.length; S++) {
          var w = y[S];
          w !== null && (w.lane &= -536870913);
        }
      a &= ~E;
    }
    l !== 0 && ao(t, l, 0), i !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= i & ~(u & ~e));
  }
  function ao(t, e, a) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var l = 31 - Ne(e);
    t.entangledLanes |= e, t.entanglements[l] = t.entanglements[l] | 1073741824 | a & 261930;
  }
  function lo(t, e) {
    var a = t.entangledLanes |= e;
    for (t = t.entanglements; a; ) {
      var l = 31 - Ne(a), n = 1 << l;
      n & e | t[l] & e && (t[l] |= e), a &= ~n;
    }
  }
  function no(t, e) {
    var a = e & -e;
    return a = (a & 42) !== 0 ? 1 : sc(a), (a & (t.suspendedLanes | e)) !== 0 ? 0 : a;
  }
  function sc(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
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
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function oc(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function io() {
    var t = I.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : hm(t.type));
  }
  function uo(t, e) {
    var a = I.p;
    try {
      return I.p = t, e();
    } finally {
      I.p = a;
    }
  }
  var sa = Math.random().toString(36).slice(2), te = "__reactFiber$" + sa, he = "__reactProps$" + sa, zl = "__reactContainer$" + sa, co = "__reactEvents$" + sa, ph = "__reactListeners$" + sa, xh = "__reactHandles$" + sa, ro = "__reactResources$" + sa, xn = "__reactMarker$" + sa, zi = "__reactLoad$" + sa;
  function Ei(t) {
    delete t[te], delete t[he], delete t[ph], delete t[xh];
  }
  function el(t) {
    var e;
    if (e = t[te]) return e;
    for (var a = t.parentNode; a; ) {
      if (e = a[zl] || a[te]) {
        if (a = e.alternate, e.child !== null || a !== null && a.child !== null)
          for (t = J0(t); t !== null; ) {
            if (a = t[te]) return a;
            t = J0(t);
          }
        return e;
      }
      t = a, a = t.parentNode;
    }
    return null;
  }
  function El(t) {
    if (t = t[te] || t[zl]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function wn(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(o(33));
  }
  function jl(t) {
    var e = t[ro];
    return e || (e = t[ro] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function $t(t) {
    t[xn] = !0;
  }
  function so(t) {
    t[zi] = void 0;
  }
  var oo = /* @__PURE__ */ new Set(), fo = {};
  function al(t, e) {
    Cl(t, e), Cl(t + "Capture", e);
  }
  function Cl(t, e) {
    for (fo[t] = e, t = 0; t < e.length; t++)
      oo.add(e[t]);
  }
  var wh = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), mo = {}, ho = {};
  function Sh(t) {
    return ic.call(ho, t) ? !0 : ic.call(mo, t) ? !1 : wh.test(t) ? ho[t] = !0 : (mo[t] = !0, !1);
  }
  var pt = !1;
  function go() {
    var t = pt;
    return pt = !1, t;
  }
  function ji(t, e, a) {
    if (Sh(e))
      if (a === null) t.removeAttribute(e);
      else {
        switch (typeof a) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var l = e.toLowerCase().slice(0, 5);
            if (l !== "data-" && l !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, a);
      }
  }
  function Ci(t, e, a) {
    if (a === null) t.removeAttribute(e);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, a);
    }
  }
  function oa(t, e, a, l) {
    if (l === null) t.removeAttribute(a);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(a);
          return;
      }
      t.setAttributeNS(e, a, l);
    }
  }
  function _e(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function vo(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function Nh(t, e, a) {
    var l = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var n = l.get, i = l.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(u) {
          a = "" + u, i.call(this, u);
        }
      }), Object.defineProperty(t, e, {
        enumerable: l.enumerable
      }), {
        getValue: function() {
          return a;
        },
        setValue: function(u) {
          a = "" + u;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[e];
        }
      };
    }
  }
  function fc(t) {
    if (!t._valueTracker) {
      var e = vo(t) ? "checked" : "value";
      t._valueTracker = Nh(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function yo(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var a = e.getValue(), l = "";
    return t && (l = vo(t) ? t.checked ? "true" : "false" : t.value), t = l, t !== a ? (e.setValue(t), !0) : !1;
  }
  var _h = /[\n"\\]/g;
  function Me(t) {
    return t.replace(
      _h,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function dc(t, e, a, l, n, i, u, r) {
    t.name = "", u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" ? t.type = u : t.removeAttribute("type"), e != null ? u === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + _e(e)) : t.value !== "" + _e(e) && (t.value = "" + _e(e)) : u !== "submit" && u !== "reset" || t.removeAttribute("value"), e != null ? u === "number" && t.value == e ? mc(t, _e(t.value)) : mc(t, _e(e)) : a != null ? mc(t, _e(a)) : l != null && t.removeAttribute("value"), n == null && i != null && (t.defaultChecked = !!i), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), r != null && typeof r != "function" && typeof r != "symbol" && typeof r != "boolean" ? t.name = "" + _e(r) : t.removeAttribute("name");
  }
  function bo(t, e, a, l, n, i, u, r) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.type = i), e != null || a != null) {
      if (!(i !== "submit" && i !== "reset" || e != null)) {
        fc(t);
        return;
      }
      a = a != null ? "" + _e(a) : "", e = e != null ? "" + _e(e) : a, r || e === t.value || (t.value = e), t.defaultValue = e;
    }
    l = l ?? n, l = typeof l != "function" && typeof l != "symbol" && !!l, t.checked = r ? t.checked : !!l, t.defaultChecked = !!l, u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.name = u), fc(t);
  }
  function mc(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function Al(t, e, a, l) {
    if (t = t.options, e) {
      e = {};
      for (var n = 0; n < a.length; n++)
        e["$" + a[n]] = !0;
      for (a = 0; a < t.length; a++)
        n = e.hasOwnProperty("$" + t[a].value), t[a].selected !== n && (t[a].selected = n), n && l && (t[a].defaultSelected = !0);
    } else {
      for (a = "" + _e(a), e = null, n = 0; n < t.length; n++) {
        if (t[n].value === a) {
          t[n].selected = !0, l && (t[n].defaultSelected = !0);
          return;
        }
        e !== null || t[n].disabled || (e = t[n]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function po(t, e, a) {
    if (e != null && (e = "" + _e(e), e !== t.value && (t.value = e), a == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = a != null ? "" + _e(a) : "";
  }
  function xo(t, e, a, l) {
    if (e == null) {
      if (l != null) {
        if (a != null) throw Error(o(92));
        if (xt(l)) {
          if (1 < l.length) throw Error(o(93));
          l = l[0];
        }
        a = l;
      }
      a == null && (a = ""), e = a;
    }
    a = _e(e), t.defaultValue = a, l = t.textContent, l === a && l !== "" && l !== null && (t.value = l), fc(t);
  }
  function Ol(t, e) {
    if (e) {
      var a = t.firstChild;
      if (a && a === t.lastChild && a.nodeType === 3) {
        a.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var Th = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function wo(t, e, a) {
    var l = e.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? l ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : l ? t.setProperty(e, a) : typeof a != "number" || a === 0 || Th.has(e) ? e === "float" ? t.cssFloat = a : t[e] = ("" + a).trim() : t[e] = a + "px";
  }
  function So(t, e, a) {
    if (e != null && typeof e != "object")
      throw Error(o(62));
    if (t = t.style, a != null) {
      for (var l in a)
        !a.hasOwnProperty(l) || e != null && e.hasOwnProperty(l) || (l.indexOf("--") === 0 ? t.setProperty(l, "") : l === "float" ? t.cssFloat = "" : t[l] = "", pt = !0);
      for (var n in e)
        l = e[n], e.hasOwnProperty(n) && a[n] !== l && (wo(t, n, l), pt = !0);
    } else
      for (var i in e)
        e.hasOwnProperty(i) && wo(t, i, e[i]);
  }
  function hc(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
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
  var zh = /* @__PURE__ */ new Map([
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
  ]), Eh = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ai(t) {
    return Eh.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function $e() {
  }
  var gc = null;
  function vc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Ml = null, Dl = null;
  function No(t) {
    var e = El(t);
    if (e && (t = e.stateNode)) {
      var a = t[he] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (dc(
            t,
            a.value,
            a.defaultValue,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name
          ), e = a.name, a.type === "radio" && e != null) {
            for (a = t; a.parentNode; ) a = a.parentNode;
            for (a = a.querySelectorAll(
              'input[name="' + Me(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < a.length; e++) {
              var l = a[e];
              if (l !== t && l.form === t.form) {
                var n = l[he] || null;
                if (!n) throw Error(o(90));
                dc(
                  l,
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
            for (e = 0; e < a.length; e++)
              l = a[e], l.form === t.form && yo(l);
          }
          break t;
        case "textarea":
          po(t, a.value, a.defaultValue);
          break t;
        case "select":
          e = a.value, e != null && Al(t, !!a.multiple, e, !1);
      }
    }
  }
  var yc = !1;
  function _o(t, e, a) {
    if (yc) return t(e, a);
    yc = !0;
    try {
      var l = t(e);
      return l;
    } finally {
      if (yc = !1, (Ml !== null || Dl !== null) && (Au(), Ml && (e = Ml, t = Dl, Dl = Ml = null, No(e), t)))
        for (e = 0; e < t.length; e++) No(t[e]);
    }
  }
  function Sn(t, e) {
    var a = t.stateNode;
    if (a === null) return null;
    var l = a[he] || null;
    if (l === null) return null;
    a = l[e];
    t: switch (e) {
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
        (l = !l.disabled) || (t = t.type, l = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !l;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (a && typeof a != "function")
      throw Error(
        o(231, e, typeof a)
      );
    return a;
  }
  var fa = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), bc = !1;
  if (fa)
    try {
      var Nn = {};
      Object.defineProperty(Nn, "passive", {
        get: function() {
          bc = !0;
        }
      }), window.addEventListener("test", Nn, Nn), window.removeEventListener("test", Nn, Nn);
    } catch {
      bc = !1;
    }
  var Ea = null, pc = null, Oi = null;
  function To() {
    if (Oi) return Oi;
    var t, e = pc, a = e.length, l, n = "value" in Ea ? Ea.value : Ea.textContent, i = n.length;
    for (t = 0; t < a && e[t] === n[t]; t++) ;
    var u = a - t;
    for (l = 1; l <= u && e[a - l] === n[i - l]; l++) ;
    return Oi = n.slice(t, 1 < l ? 1 - l : void 0);
  }
  function Mi(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Di() {
    return !0;
  }
  function zo() {
    return !1;
  }
  function se(t) {
    function e(a, l, n, i, u) {
      this._reactName = a, this._targetInst = n, this.type = l, this.nativeEvent = i, this.target = u, this.currentTarget = null;
      for (var r in t)
        t.hasOwnProperty(r) && (a = t[r], this[r] = a ? a(i) : i[r]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? Di : zo, this.isPropagationStopped = zo, this;
    }
    return K(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = Di);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = Di);
      },
      persist: function() {
      },
      isPersistent: Di
    }), e;
  }
  var ja = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Ri = se(ja), _n = K({}, ja, { view: 0, detail: 0 }), jh = se(_n), xc, wc, Tn, Hi = K({}, _n, {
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
    getModifierState: Nc,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== Tn && (Tn && t.type === "mousemove" ? (xc = t.screenX - Tn.screenX, wc = t.screenY - Tn.screenY) : wc = xc = 0, Tn = t), xc);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : wc;
    }
  }), Eo = se(Hi), Ch = K({}, Hi, { dataTransfer: 0 }), Ah = se(Ch), Oh = K({}, _n, { relatedTarget: 0 }), Sc = se(Oh), Mh = K({}, ja, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Dh = se(Mh), Rh = K({}, ja, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), Hh = se(Rh), Uh = K({}, ja, { data: 0 }), jo = se(Uh), Bh = {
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
  }, qh = {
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
  }, Vh = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Yh(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = Vh[t]) ? !!e[t] : !1;
  }
  function Nc() {
    return Yh;
  }
  var Lh = K({}, _n, {
    key: function(t) {
      if (t.key) {
        var e = Bh[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Mi(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? qh[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Nc,
    charCode: function(t) {
      return t.type === "keypress" ? Mi(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? Mi(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), Gh = se(Lh), Qh = K({}, Hi, {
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
  }), Co = se(Qh), Xh = K({}, ja, { submitter: 0 }), Zh = se(Xh), kh = K({}, _n, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Nc
  }), Kh = se(kh), Jh = K({}, ja, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), $h = se(Jh), Fh = K({}, Hi, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Wh = se(Fh), Ih = K({}, ja, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Ph = se(Ih), t1 = [9, 13, 27, 32], _c = fa && "CompositionEvent" in window, zn = null;
  fa && "documentMode" in document && (zn = document.documentMode);
  var e1 = fa && "TextEvent" in window && !zn, Ao = fa && (!_c || zn && 8 < zn && 11 >= zn), Oo = " ", Mo = !1;
  function Do(t, e) {
    switch (t) {
      case "keyup":
        return t1.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Ro(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Rl = !1;
  function a1(t, e) {
    switch (t) {
      case "compositionend":
        return Ro(e);
      case "keypress":
        return e.which !== 32 ? null : (Mo = !0, Oo);
      case "textInput":
        return t = e.data, t === Oo && Mo ? null : t;
      default:
        return null;
    }
  }
  function l1(t, e) {
    if (Rl)
      return t === "compositionend" || !_c && Do(t, e) ? (t = To(), Oi = pc = Ea = null, Rl = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || e.ctrlKey && e.altKey) {
          if (e.char && 1 < e.char.length)
            return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return Ao && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var n1 = {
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
  function Ho(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!n1[t.type] : e === "textarea";
  }
  function Uo(t, e, a, l) {
    Ml ? Dl ? Dl.push(l) : Dl = [l] : Ml = l, e = Uu(e, "onChange"), 0 < e.length && (a = new Ri(
      "onChange",
      "change",
      null,
      a,
      l
    ), t.push({ event: a, listeners: e }));
  }
  var En = null, jn = null;
  function i1(t) {
    _0(t, 0);
  }
  function Ui(t) {
    var e = wn(t);
    if (yo(e)) return t;
  }
  function Bo(t, e) {
    if (t === "change") return e;
  }
  var qo = !1;
  if (fa) {
    var Tc;
    if (fa) {
      var zc = "oninput" in document;
      if (!zc) {
        var Vo = document.createElement("div");
        Vo.setAttribute("oninput", "return;"), zc = typeof Vo.oninput == "function";
      }
      Tc = zc;
    } else Tc = !1;
    qo = Tc && (!document.documentMode || 9 < document.documentMode);
  }
  function Yo() {
    En && (En.detachEvent("onpropertychange", Lo), jn = En = null);
  }
  function Lo(t) {
    if (t.propertyName === "value" && Ui(jn)) {
      var e = [];
      Uo(
        e,
        jn,
        t,
        vc(t)
      ), _o(i1, e);
    }
  }
  function u1(t, e, a) {
    t === "focusin" ? (Yo(), En = e, jn = a, En.attachEvent("onpropertychange", Lo)) : t === "focusout" && Yo();
  }
  function c1(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Ui(jn);
  }
  function r1(t, e) {
    if (t === "click") return Ui(e);
  }
  function s1(t, e) {
    if (t === "input" || t === "change")
      return Ui(e);
  }
  function o1(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var Te = typeof Object.is == "function" ? Object.is : o1;
  function Cn(t, e) {
    if (Te(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var a = Object.keys(t), l = Object.keys(e);
    if (a.length !== l.length) return !1;
    for (l = 0; l < a.length; l++) {
      var n = a[l];
      if (!ic.call(e, n) || !Te(t[n], e[n]))
        return !1;
    }
    return !0;
  }
  function Ec(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function Go(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Qo(t, e) {
    var a = Go(t);
    t = 0;
    for (var l; a; ) {
      if (a.nodeType === 3) {
        if (l = t + a.textContent.length, t <= e && l >= e)
          return { node: a, offset: e - t };
        t = l;
      }
      t: {
        for (; a; ) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break t;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = Go(a);
    }
  }
  function Xo(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Xo(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function Zo(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = Ec(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var a = typeof e.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) t = e.contentWindow;
      else break;
      e = Ec(t.document);
    }
    return e;
  }
  function jc(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var f1 = fa && "documentMode" in document && 11 >= document.documentMode, Hl = null, Cc = null, An = null, Ac = !1;
  function ko(t, e, a) {
    var l = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    Ac || Hl == null || Hl !== Ec(l) || (l = Hl, "selectionStart" in l && jc(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), An && Cn(An, l) || (An = l, l = Uu(Cc, "onSelect"), 0 < l.length && (e = new Ri(
      "onSelect",
      "select",
      null,
      e,
      a
    ), t.push({ event: e, listeners: l }), e.target = Hl)));
  }
  function ll(t, e) {
    var a = {};
    return a[t.toLowerCase()] = e.toLowerCase(), a["Webkit" + t] = "webkit" + e, a["Moz" + t] = "moz" + e, a;
  }
  var Ul = {
    animationend: ll("Animation", "AnimationEnd"),
    animationiteration: ll("Animation", "AnimationIteration"),
    animationstart: ll("Animation", "AnimationStart"),
    transitionrun: ll("Transition", "TransitionRun"),
    transitionstart: ll("Transition", "TransitionStart"),
    transitioncancel: ll("Transition", "TransitionCancel"),
    transitionend: ll("Transition", "TransitionEnd")
  }, Oc = {}, Ko = {};
  fa && (Ko = document.createElement("div").style, "AnimationEvent" in window || (delete Ul.animationend.animation, delete Ul.animationiteration.animation, delete Ul.animationstart.animation), "TransitionEvent" in window || delete Ul.transitionend.transition);
  function nl(t) {
    if (Oc[t]) return Oc[t];
    if (!Ul[t]) return t;
    var e = Ul[t], a;
    for (a in e)
      if (e.hasOwnProperty(a) && a in Ko)
        return Oc[t] = e[a];
    return t;
  }
  var Jo = nl("animationend"), $o = nl("animationiteration"), Fo = nl("animationstart"), d1 = nl("transitionrun"), m1 = nl("transitionstart"), h1 = nl("transitioncancel"), Wo = nl("transitionend"), Io = /* @__PURE__ */ new Map(), Mc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Mc.push("scrollEnd");
  function Le(t, e) {
    Io.set(t, e), al(e, [t]);
  }
  var g1 = 0;
  function da(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Ze.identifierPrefix;
    var a = g1++;
    return t = "_" + t + "t_" + a.toString(32) + "_", e.autoName = t;
  }
  function Po(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, a = an;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var n = t[a[l]];
        if (n != null) {
          if (n === "none") return "none";
          e = e == null ? n : e + (" " + n);
        }
      }
    return e ?? t.default;
  }
  function ma(t, e) {
    return t = Po(t), e = Po(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var Bi = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var e = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(e)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, De = [], Bl = 0, Dc = 0;
  function qi() {
    for (var t = Bl, e = Dc = Bl = 0; e < t; ) {
      var a = De[e];
      De[e++] = null;
      var l = De[e];
      De[e++] = null;
      var n = De[e];
      De[e++] = null;
      var i = De[e];
      if (De[e++] = null, l !== null && n !== null) {
        var u = l.pending;
        u === null ? n.next = n : (n.next = u.next, u.next = n), l.pending = n;
      }
      i !== 0 && tf(a, n, i);
    }
  }
  function Vi(t, e, a, l) {
    De[Bl++] = t, De[Bl++] = e, De[Bl++] = a, De[Bl++] = l, Dc |= l, t.lanes |= l, t = t.alternate, t !== null && (t.lanes |= l);
  }
  function Rc(t, e, a, l) {
    return Vi(t, e, a, l), Yi(t);
  }
  function il(t, e) {
    return Vi(t, null, null, e), Yi(t);
  }
  function tf(t, e, a) {
    t.lanes |= a;
    var l = t.alternate;
    l !== null && (l.lanes |= a);
    for (var n = !1, i = t.return; i !== null; )
      i.childLanes |= a, l = i.alternate, l !== null && (l.childLanes |= a), i.tag === 22 && (t = i.stateNode, t === null || t._visibility & 1 || (n = !0)), t = i, i = i.return;
    return t.tag === 3 ? (i = t.stateNode, n && e !== null && (n = 31 - Ne(a), t = i.hiddenUpdates, l = t[n], l === null ? t[n] = [e] : l.push(e), e.lane = a | 536870912), i) : null;
  }
  function Yi(t) {
    if (50 < In)
      throw In = 0, Cu = null, Error(o(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var ql = {};
  function v1(t, e, a, l) {
    this.tag = t, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ge(t, e, a, l) {
    return new v1(t, e, a, l);
  }
  function Hc(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function ha(t, e) {
    var a = t.alternate;
    return a === null ? (a = ge(
      t.tag,
      e,
      t.key,
      t.mode
    ), a.elementType = t.elementType, a.type = t.type, a.stateNode = t.stateNode, a.alternate = t, t.alternate = a) : (a.pendingProps = e, a.type = t.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = t.flags & 1206910976, a.childLanes = t.childLanes, a.lanes = t.lanes, a.child = t.child, a.memoizedProps = t.memoizedProps, a.memoizedState = t.memoizedState, a.updateQueue = t.updateQueue, e = t.dependencies, a.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, a.sibling = t.sibling, a.index = t.index, a.ref = t.ref, a.refCleanup = t.refCleanup, a;
  }
  function ef(t, e) {
    t.flags &= 1206910978;
    var a = t.alternate;
    return a === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = a.childLanes, t.lanes = a.lanes, t.child = a.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = a.memoizedProps, t.memoizedState = a.memoizedState, t.updateQueue = a.updateQueue, t.type = a.type, e = a.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function Li(t, e, a, l, n, i) {
    var u = 0;
    if (l = t, typeof l == "function") Hc(l) && (u = 1);
    else if (typeof l == "string")
      u = Xg(
        t,
        a,
        Je.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (l) {
        case xe:
          return t = ge(31, a, e, n), t.elementType = xe, t.lanes = i, t;
        case it:
          return ul(a.children, n, i, e);
        case tt:
          u = 8, n |= 24;
          break;
        case Bt:
          return t = ge(12, a, e, n | 2), t.elementType = Bt, t.lanes = i, t;
        case G:
          return t = ge(13, a, e, n), t.elementType = G, t.lanes = i, t;
        case W:
          return t = ge(19, a, e, n), t.elementType = W, t.lanes = i, t;
        case ca:
        case v:
          return t = n | 32, t = ge(30, a, e, t), t.elementType = v, t.lanes = i, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof l == "object" && l !== null)
            switch (l.$$typeof) {
              case dt:
                u = 10;
                break t;
              case J:
                u = 9;
                break t;
              case M:
                u = 11;
                break t;
              case Nt:
                u = 14;
                break t;
              case yt:
                u = 16, l = null;
                break t;
            }
          u = 29, a = Error(
            o(130, t === null ? "null" : typeof t, "")
          ), l = null;
      }
    return e = ge(u, a, e, n), e.elementType = t, e.type = l, e.lanes = i, e;
  }
  function ul(t, e, a, l) {
    return t = ge(7, t, l, e), t.lanes = a, t;
  }
  function Uc(t, e, a) {
    return t = ge(6, t, null, e), t.lanes = a, t;
  }
  function af(t) {
    var e = ge(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function Bc(t, e, a) {
    return e = ge(
      4,
      t.children !== null ? t.children : [],
      t.key,
      e
    ), e.lanes = a, e.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, e;
  }
  var lf = /* @__PURE__ */ new WeakMap();
  function Re(t, e) {
    if (typeof t == "object" && t !== null) {
      var a = lf.get(t);
      return a !== void 0 ? a : (e = {
        value: t,
        source: e,
        stack: Fs(e)
      }, lf.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: Fs(e)
    };
  }
  var Vl = [], Yl = 0, Gi = null, On = 0, He = [], Ue = 0, Ca = null, Fe = 1, We = "";
  function ga(t, e) {
    Vl[Yl++] = On, Vl[Yl++] = Gi, Gi = t, On = e;
  }
  function nf(t, e, a) {
    He[Ue++] = Fe, He[Ue++] = We, He[Ue++] = Ca, Ca = t;
    var l = Fe;
    t = We;
    var n = 32 - Ne(l) - 1;
    l &= ~(1 << n), a += 1;
    var i = 32 - Ne(e) + n;
    if (30 < i) {
      var u = n - n % 5;
      i = (l & (1 << u) - 1).toString(32), l >>= u, n -= u, Fe = 1 << 32 - Ne(e) + n | a << n | l, We = i + t;
    } else
      Fe = 1 << i | a << n | l, We = t;
  }
  function Qi(t) {
    t.return !== null && (ga(t, 1), nf(t, 1, 0));
  }
  function qc(t) {
    for (; t === Gi; )
      Gi = Vl[--Yl], Vl[Yl] = null, On = Vl[--Yl], Vl[Yl] = null;
    for (; t === Ca; )
      Ca = He[--Ue], He[Ue] = null, We = He[--Ue], He[Ue] = null, Fe = He[--Ue], He[Ue] = null;
  }
  function uf(t, e) {
    He[Ue++] = Fe, He[Ue++] = We, He[Ue++] = Ca, Fe = e.id, We = e.overflow, Ca = t;
  }
  var Ft = null, Dt = null, nt = !1, Aa = null, Be = !1, Vc = Error(o(519));
  function Oa(t) {
    var e = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Mn(Re(e, t)), Vc;
  }
  function cf(t) {
    var e = t.stateNode, a = t.type, l = t.memoizedProps;
    switch (e[te] = t, e[he] = l, a) {
      case "dialog":
        ct("cancel", e), ct("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        ct("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < ti.length; a++)
          ct(ti[a], e);
        break;
      case "source":
        ct("error", e);
        break;
      case "img":
      case "image":
      case "link":
        ct("error", e), ct("load", e);
        break;
      case "details":
        ct("toggle", e);
        break;
      case "input":
        ct("invalid", e), bo(
          e,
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
        ct("invalid", e);
        break;
      case "textarea":
        ct("invalid", e), xo(e, l.value, l.defaultValue, l.children);
    }
    a = l.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || e.textContent === "" + a || l.suppressHydrationWarning === !0 || j0(e.textContent, a) ? (l.popover != null && (ct("beforetoggle", e), ct("toggle", e)), l.onScroll != null && ct("scroll", e), l.onScrollEnd != null && ct("scrollend", e), l.onClick != null && (e.onclick = $e), e = !0) : e = !1, e || Oa(t, !0);
  }
  function Xi(t) {
    for (Ft = t.return; Ft; )
      switch (Ft.tag) {
        case 5:
        case 31:
        case 13:
          Be = !1;
          return;
        case 27:
        case 3:
          Be = !0;
          return;
        default:
          Ft = Ft.return;
      }
  }
  function Ll(t) {
    if (t !== Ft) return !1;
    if (!nt) return Xi(t), nt = !0, !1;
    var e = t.tag, a;
    if ((a = e !== 3 && e !== 27) && ((a = e === 5) && (a = t.type, a = !(a !== "form" && a !== "button") || gs(t.type, t.memoizedProps)), a = !a), a && Dt && Oa(t), Xi(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      Dt = K0(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      Dt = K0(t);
    } else
      e === 27 ? (e = Dt, Ka(t.type) ? (t = _s, _s = null, Dt = t) : Dt = e) : Dt = Ft ? Ve(t.stateNode.nextSibling) : null;
    return !0;
  }
  function cl() {
    Dt = Ft = null, nt = !1;
  }
  function Yc() {
    var t = Aa;
    return t !== null && (be === null ? be = t : be.push.apply(
      be,
      t
    ), Aa = null), t;
  }
  function Mn(t) {
    Aa === null ? Aa = [t] : Aa.push(t);
  }
  var Lc = Ke(null), rl = null, va = null;
  function Ma(t, e, a) {
    Mt(Lc, e._currentValue), e._currentValue = a;
  }
  function ya(t) {
    t._currentValue = Lc.current, Pt(Lc);
  }
  function Zi(t, e, a) {
    for (; t !== null; ) {
      var l = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, l !== null && (l.childLanes |= e)) : l !== null && (l.childLanes & e) !== e && (l.childLanes |= e), t === a) break;
      t = t.return;
    }
  }
  function Gc(t, e, a, l) {
    var n = t.child;
    for (n !== null && (n.return = t); n !== null; ) {
      var i = n.dependencies;
      if (i !== null) {
        var u = n.child;
        i = i.firstContext;
        t: for (; i !== null; ) {
          var r = i;
          i = n;
          for (var f = 0; f < e.length; f++)
            if (r.context === e[f]) {
              i.lanes |= a, r = i.alternate, r !== null && (r.lanes |= a), Zi(
                i.return,
                a,
                t
              ), l || (u = null);
              break t;
            }
          i = r.next;
        }
      } else if (n.tag === 18) {
        if (u = n.return, u === null) throw Error(o(341));
        u.lanes |= a, i = u.alternate, i !== null && (i.lanes |= a), Zi(u, a, t), u = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= a, u = n.alternate, u !== null && (u.lanes |= a), Zi(
          n.return,
          a,
          t
        ), u = n.child, u = u !== null ? u.sibling : null) : u = n.child;
      if (u !== null) u.return = n;
      else
        for (u = n; u !== null; ) {
          if (u === t) {
            u = null;
            break;
          }
          if (n = u.sibling, n !== null) {
            n.return = u.return, u = n;
            break;
          }
          u = u.return;
        }
      n = u;
    }
  }
  function sl(t, e, a, l) {
    t = null;
    for (var n = e, i = !1; n !== null; ) {
      if (!i) {
        if ((n.flags & 524288) !== 0) i = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var u = n.alternate;
        if (u === null) throw Error(o(387));
        if (u = u.memoizedProps, u !== null) {
          var r = n.type;
          Te(n.pendingProps.value, u.value) || (t !== null ? t.push(r) : t = [r]);
        }
      } else if (n === bi.current) {
        if (u = n.alternate, u === null) throw Error(o(387));
        u.memoizedState.memoizedState !== n.memoizedState.memoizedState && (t !== null ? t.push(mn) : t = [mn]);
      }
      n = n.return;
    }
    return t !== null && Gc(
      e,
      t,
      a,
      l
    ), e.flags |= 262144, t !== null;
  }
  function ki(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!Te(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function ol(t) {
    rl = t, va = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function ee(t) {
    return rf(rl, t);
  }
  function Ki(t, e) {
    return rl === null && ol(t), rf(t, e);
  }
  function rf(t, e) {
    var a = e._currentValue;
    if (e = { context: e, memoizedValue: a, next: null }, va === null) {
      if (t === null) throw Error(o(308));
      va = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else va = va.next = e;
    return a;
  }
  var y1 = typeof AbortController < "u" ? AbortController : function() {
    var t = [], e = this.signal = {
      aborted: !1,
      addEventListener: function(a, l) {
        t.push(l);
      }
    };
    this.abort = function() {
      e.aborted = !0, t.forEach(function(a) {
        return a();
      });
    };
  }, b1 = s.unstable_scheduleCallback, p1 = s.unstable_NormalPriority, Gt = {
    $$typeof: dt,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Qc() {
    return {
      controller: new y1(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Dn(t) {
    t.refCount--, t.refCount === 0 && b1(p1, function() {
      t.controller.abort();
    });
  }
  function sf(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var a = t.transitionTypes;
      for (a === null && (a = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var l = e[t];
        a.indexOf(l) === -1 && a.push(l);
      }
    }
  }
  var Rn = null;
  function x1(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Hn = null, Xc = 0, fl = 0, Gl = null;
  function w1(t, e) {
    if (Hn === null) {
      var a = Hn = [];
      Xc = 0, fl = us(), Gl = {
        status: "pending",
        value: void 0,
        then: function(l) {
          a.push(l);
        }
      };
    }
    return Xc++, e.then(of, of), e;
  }
  function of() {
    if (--Xc === 0 && (Rn = null, Hn !== null)) {
      Gl !== null && (Gl.status = "fulfilled");
      var t = Hn;
      Hn = null, fl = 0, Gl = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function S1(t, e) {
    var a = [], l = {
      status: "pending",
      value: null,
      reason: null,
      then: function(n) {
        a.push(n);
      }
    };
    return t.then(
      function() {
        l.status = "fulfilled", l.value = e;
        for (var n = 0; n < a.length; n++) (0, a[n])(e);
      },
      function(n) {
        for (l.status = "rejected", l.reason = n, n = 0; n < a.length; n++)
          (0, a[n])(void 0);
      }
    ), l;
  }
  var ff = Y.S;
  Y.S = function(t, e) {
    if (l0 = we(), typeof e == "object" && e !== null && typeof e.then == "function" && w1(t, e), Rn !== null)
      for (var a = cn; a !== null; )
        sf(a, Rn), a = a.next;
    if (a = t.types, a !== null) {
      for (var l = cn; l !== null; )
        sf(l, a), l = l.next;
      if (fl !== 0) {
        l = Rn, l === null && (l = Rn = []);
        for (var n = 0; n < a.length; n++) {
          var i = a[n];
          l.indexOf(i) === -1 && l.push(i);
        }
      }
    }
    ff !== null && ff(t, e);
  };
  var dl = Ke(null);
  function Zc() {
    var t = dl.current;
    return t !== null ? t : At.pooledCache;
  }
  function Ji(t, e) {
    e === null ? Mt(dl, dl.current) : Mt(dl, e.pool);
  }
  function df() {
    var t = Zc();
    return t === null ? null : { parent: Gt._currentValue, pool: t };
  }
  var Ql = Error(o(460)), kc = Error(o(474)), $i = Error(o(542)), Fi = { then: function() {
  } };
  function mf(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function hf(t, e, a) {
    switch (a = t[a], a === void 0 ? t.push(e) : a !== e && (e.then($e, $e), e = a), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, vf(t), t === void 0 && !("reason" in e) ? Error(o(600)) : t;
      default:
        if (typeof e.status == "string") e.then($e, $e);
        else {
          if (t = At, t !== null && 100 < t.shellSuspendCounter)
            throw Error(o(482));
          t = e, t.status = "pending", t.then(
            function(l) {
              if (e.status === "pending") {
                var n = e;
                n.status = "fulfilled", n.value = l;
              }
            },
            function(l) {
              if (e.status === "pending") {
                var n = e;
                n.status = "rejected", n.reason = l;
              }
            }
          );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw t = e.reason, vf(t), t;
        }
        throw hl = e, Ql;
    }
  }
  function ml(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (hl = a, Ql) : a;
    }
  }
  var hl = null;
  function gf() {
    if (hl === null) throw Error(o(459));
    var t = hl;
    return hl = null, t;
  }
  function vf(t) {
    if (t === Ql || t === $i)
      throw Error(o(483));
  }
  var Xl = null, Un = 0;
  function Wi(t) {
    var e = Un;
    return Un += 1, Xl === null && (Xl = []), hf(Xl, t, e);
  }
  function Da(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function Ii(t, e) {
    throw e.$$typeof === lt ? Error(o(525)) : (t = Object.prototype.toString.call(e), Error(
      o(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function yf(t) {
    function e(b, h) {
      if (t) {
        var x = b.deletions;
        x === null ? (b.deletions = [h], b.flags |= 16) : x.push(h);
      }
    }
    function a(b, h) {
      if (!t) return null;
      for (; h !== null; )
        e(b, h), h = h.sibling;
      return null;
    }
    function l(b) {
      for (var h = /* @__PURE__ */ new Map(); b !== null; )
        b.key === null ? h.set(b.index, b) : h.set(b.key, b), b = b.sibling;
      return h;
    }
    function n(b, h) {
      return b = ha(b, h), b.index = 0, b.sibling = null, b;
    }
    function i(b, h, x) {
      return b.index = x, t ? (x = b.alternate, x !== null ? (x = x.index, x < h ? (b.flags |= 2, h) : x) : (b.flags |= 134217730, h)) : (b.flags |= 1048576, h);
    }
    function u(b) {
      return t && b.alternate === null && (b.flags |= 134217730), b;
    }
    function r(b, h, x, z) {
      return h === null || h.tag !== 6 ? (h = Uc(x, b.mode, z), h.return = b, h) : (h = n(h, x), h.return = b, h);
    }
    function f(b, h, x, z) {
      var q = x.type;
      return q === it ? (b = S(
        b,
        h,
        x.props.children,
        z,
        x.key
      ), Da(b, x), b) : h !== null && (h.elementType === q || typeof q == "object" && q !== null && q.$$typeof === yt && ml(q) === h.type) ? (h = n(h, x.props), Da(h, x), h.return = b, h) : (h = Li(
        x.type,
        x.key,
        x.props,
        null,
        b.mode,
        z
      ), Da(h, x), h.return = b, h);
    }
    function p(b, h, x, z) {
      return h === null || h.tag !== 4 || h.stateNode.containerInfo !== x.containerInfo || h.stateNode.implementation !== x.implementation ? (h = Bc(x, b.mode, z), h.return = b, h) : (h = n(h, x.children || []), h.return = b, h);
    }
    function S(b, h, x, z, q) {
      return h === null || h.tag !== 7 ? (h = ul(
        x,
        b.mode,
        z,
        q
      ), h.return = b, h) : (h = n(h, x), h.return = b, h);
    }
    function E(b, h, x) {
      if (typeof h == "string" && h !== "" || typeof h == "number" || typeof h == "bigint")
        return h = Uc(
          "" + h,
          b.mode,
          x
        ), h.return = b, h;
      if (typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case Ct:
            return x = Li(
              h.type,
              h.key,
              h.props,
              null,
              b.mode,
              x
            ), Da(x, h), x.return = b, x;
          case B:
            return h = Bc(
              h,
              b.mode,
              x
            ), h.return = b, h;
          case yt:
            return h = ml(h), E(b, h, x);
        }
        if (xt(h) || Z(h))
          return h = ul(
            h,
            b.mode,
            x,
            null
          ), h.return = b, h;
        if (typeof h.then == "function")
          return E(b, Wi(h), x);
        if (h.$$typeof === dt)
          return E(
            b,
            Ki(b, h),
            x
          );
        Ii(b, h);
      }
      return null;
    }
    function y(b, h, x, z) {
      var q = h !== null ? h.key : null;
      if (typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint")
        return q !== null ? null : r(b, h, "" + x, z);
      if (typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case Ct:
            return x.key === q ? f(b, h, x, z) : null;
          case B:
            return x.key === q ? p(b, h, x, z) : null;
          case yt:
            return x = ml(x), y(b, h, x, z);
        }
        if (xt(x) || Z(x))
          return q !== null ? null : S(b, h, x, z, null);
        if (typeof x.then == "function")
          return y(
            b,
            h,
            Wi(x),
            z
          );
        if (x.$$typeof === dt)
          return y(
            b,
            h,
            Ki(b, x),
            z
          );
        Ii(b, x);
      }
      return null;
    }
    function w(b, h, x, z, q) {
      if (typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint")
        return b = b.get(x) || null, r(h, b, "" + z, q);
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case Ct:
            return b = b.get(
              z.key === null ? x : z.key
            ) || null, f(h, b, z, q);
          case B:
            return b = b.get(
              z.key === null ? x : z.key
            ) || null, p(h, b, z, q);
          case yt:
            return z = ml(z), w(
              b,
              h,
              x,
              z,
              q
            );
        }
        if (xt(z) || Z(z))
          return b = b.get(x) || null, S(h, b, z, q, null);
        if (typeof z.then == "function")
          return w(
            b,
            h,
            x,
            Wi(z),
            q
          );
        if (z.$$typeof === dt)
          return w(
            b,
            h,
            x,
            Ki(h, z),
            q
          );
        Ii(h, z);
      }
      return null;
    }
    function U(b, h, x, z) {
      for (var q = null, ft = null, L = h, $ = h = 0, Zt = null; L !== null && $ < x.length; $++) {
        L.index > $ ? (Zt = L, L = null) : Zt = L.sibling;
        var mt = y(
          b,
          L,
          x[$],
          z
        );
        if (mt === null) {
          L === null && (L = Zt);
          break;
        }
        t && L && mt.alternate === null && e(b, L), h = i(mt, h, $), ft === null ? q = mt : ft.sibling = mt, ft = mt, L = Zt;
      }
      if ($ === x.length)
        return a(b, L), nt && ga(b, $), q;
      if (L === null) {
        for (; $ < x.length; $++)
          L = E(b, x[$], z), L !== null && (h = i(
            L,
            h,
            $
          ), ft === null ? q = L : ft.sibling = L, ft = L);
        return nt && ga(b, $), q;
      }
      for (L = l(L); $ < x.length; $++)
        Zt = w(
          L,
          b,
          $,
          x[$],
          z
        ), Zt !== null && (t && (mt = Zt.alternate, mt !== null && L.delete(mt.key === null ? $ : mt.key)), h = i(
          Zt,
          h,
          $
        ), ft === null ? q = Zt : ft.sibling = Zt, ft = Zt);
      return t && L.forEach(function(Ia) {
        return e(b, Ia);
      }), nt && ga(b, $), q;
    }
    function V(b, h, x, z) {
      if (x == null) throw Error(o(151));
      for (var q = null, ft = null, L = h, $ = h = 0, Zt = null, mt = x.next(); L !== null && !mt.done; $++, mt = x.next()) {
        L.index > $ ? (Zt = L, L = null) : Zt = L.sibling;
        var Ia = y(b, L, mt.value, z);
        if (Ia === null) {
          L === null && (L = Zt);
          break;
        }
        t && L && Ia.alternate === null && e(b, L), h = i(Ia, h, $), ft === null ? q = Ia : ft.sibling = Ia, ft = Ia, L = Zt;
      }
      if (mt.done)
        return a(b, L), nt && ga(b, $), q;
      if (L === null) {
        for (; !mt.done; $++, mt = x.next())
          mt = E(b, mt.value, z), mt !== null && (h = i(mt, h, $), ft === null ? q = mt : ft.sibling = mt, ft = mt);
        return nt && ga(b, $), q;
      }
      for (L = l(L); !mt.done; $++, mt = x.next())
        mt = w(L, b, $, mt.value, z), mt !== null && (t && (Zt = mt.alternate, Zt !== null && L.delete(
          Zt.key === null ? $ : Zt.key
        )), h = i(mt, h, $), ft === null ? q = mt : ft.sibling = mt, ft = mt);
      return t && L.forEach(function(av) {
        return e(b, av);
      }), nt && ga(b, $), q;
    }
    function at(b, h, x, z) {
      if (typeof x == "object" && x !== null && x.type === it && x.key === null && x.props.ref === void 0 && (x = x.props.children), typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case Ct:
            t: {
              for (var q = x.key; h !== null; ) {
                if (h.key === q) {
                  if (q = x.type, q === it) {
                    if (h.tag === 7) {
                      a(
                        b,
                        h.sibling
                      ), z = n(
                        h,
                        x.props.children
                      ), Da(z, x), z.return = b, b = z;
                      break t;
                    }
                  } else if (h.elementType === q || typeof q == "object" && q !== null && q.$$typeof === yt && ml(q) === h.type) {
                    a(
                      b,
                      h.sibling
                    ), z = n(h, x.props), Da(z, x), z.return = b, b = z;
                    break t;
                  }
                  a(b, h);
                  break;
                } else e(b, h);
                h = h.sibling;
              }
              x.type === it ? (z = ul(
                x.props.children,
                b.mode,
                z,
                x.key
              ), Da(z, x), z.return = b, b = z) : (z = Li(
                x.type,
                x.key,
                x.props,
                null,
                b.mode,
                z
              ), Da(z, x), z.return = b, b = z);
            }
            return u(b);
          case B:
            t: {
              for (q = x.key; h !== null; ) {
                if (h.key === q)
                  if (h.tag === 4 && h.stateNode.containerInfo === x.containerInfo && h.stateNode.implementation === x.implementation) {
                    a(
                      b,
                      h.sibling
                    ), z = n(h, x.children || []), z.return = b, b = z;
                    break t;
                  } else {
                    a(b, h);
                    break;
                  }
                else e(b, h);
                h = h.sibling;
              }
              z = Bc(x, b.mode, z), z.return = b, b = z;
            }
            return u(b);
          case yt:
            return x = ml(x), at(
              b,
              h,
              x,
              z
            );
        }
        if (xt(x))
          return U(
            b,
            h,
            x,
            z
          );
        if (Z(x)) {
          if (q = Z(x), typeof q != "function") throw Error(o(150));
          return x = q.call(x), V(
            b,
            h,
            x,
            z
          );
        }
        if (typeof x.then == "function")
          return at(
            b,
            h,
            Wi(x),
            z
          );
        if (x.$$typeof === dt)
          return at(
            b,
            h,
            Ki(b, x),
            z
          );
        Ii(b, x);
      }
      return typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint" ? (x = "" + x, h !== null && h.tag === 6 ? (a(b, h.sibling), z = n(h, x), z.return = b, b = z) : (a(b, h), z = Uc(x, b.mode, z), z.return = b, b = z), u(b)) : a(b, h);
    }
    return function(b, h, x, z) {
      try {
        Un = 0;
        var q = at(
          b,
          h,
          x,
          z
        );
        return Xl = null, q;
      } catch (L) {
        if (L === Ql || L === $i) throw L;
        var ft = ge(29, L, null, b.mode);
        return ft.lanes = z, ft.return = b, ft;
      } finally {
      }
    };
  }
  var gl = yf(!0), bf = yf(!1), Ra = !1;
  function Kc(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Jc(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function Ha(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Ua(t, e, a) {
    var l = t.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (wt & 2) !== 0) {
      var n = l.pending;
      return n === null ? e.next = e : (e.next = n.next, n.next = e), l.pending = e, e = Yi(t), tf(t, null, a), e;
    }
    return Vi(t, l, e, a), Yi(t);
  }
  function Bn(t, e, a) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (a & 4194048) !== 0)) {
      var l = e.lanes;
      l &= t.pendingLanes, a |= l, e.lanes = a, lo(t, a);
    }
  }
  function $c(t, e) {
    var a = t.updateQueue, l = t.alternate;
    if (l !== null && (l = l.updateQueue, a === l)) {
      var n = null, i = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var u = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          i === null ? n = i = u : i = i.next = u, a = a.next;
        } while (a !== null);
        i === null ? n = i = e : i = i.next = e;
      } else n = i = e;
      a = {
        baseState: l.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: i,
        shared: l.shared,
        callbacks: l.callbacks
      }, t.updateQueue = a;
      return;
    }
    t = a.lastBaseUpdate, t === null ? a.firstBaseUpdate = e : t.next = e, a.lastBaseUpdate = e;
  }
  var Fc = !1;
  function qn() {
    if (Fc) {
      var t = Gl;
      if (t !== null) throw t;
    }
  }
  function Vn(t, e, a, l) {
    Fc = !1;
    var n = t.updateQueue;
    Ra = !1;
    var i = n.firstBaseUpdate, u = n.lastBaseUpdate, r = n.shared.pending;
    if (r !== null) {
      n.shared.pending = null;
      var f = r, p = f.next;
      f.next = null, u === null ? i = p : u.next = p, u = f;
      var S = t.alternate;
      S !== null && (S = S.updateQueue, r = S.lastBaseUpdate, r !== u && (r === null ? S.firstBaseUpdate = p : r.next = p, S.lastBaseUpdate = f));
    }
    if (i !== null) {
      var E = n.baseState;
      u = 0, S = p = f = null, r = i;
      do {
        var y = r.lane & -536870913, w = y !== r.lane;
        if (w ? (ot & y) === y : (l & y) === y) {
          y !== 0 && y === fl && (Fc = !0), S !== null && (S = S.next = {
            lane: 0,
            tag: r.tag,
            payload: r.payload,
            callback: null,
            next: null
          });
          t: {
            var U = t, V = r;
            y = e;
            var at = a;
            switch (V.tag) {
              case 1:
                if (U = V.payload, typeof U == "function") {
                  E = U.call(at, E, y);
                  break t;
                }
                E = U;
                break t;
              case 3:
                U.flags = U.flags & -65537 | 128;
              case 0:
                if (U = V.payload, y = typeof U == "function" ? U.call(at, E, y) : U, y == null) break t;
                E = K({}, E, y);
                break t;
              case 2:
                Ra = !0;
            }
          }
          y = r.callback, y !== null && (t.flags |= 64, w && (t.flags |= 8192), w = n.callbacks, w === null ? n.callbacks = [y] : w.push(y));
        } else
          w = {
            lane: y,
            tag: r.tag,
            payload: r.payload,
            callback: r.callback,
            next: null
          }, S === null ? (p = S = w, f = E) : S = S.next = w, u |= y;
        if (r = r.next, r === null) {
          if (r = n.shared.pending, r === null)
            break;
          w = r, r = w.next, w.next = null, n.lastBaseUpdate = w, n.shared.pending = null;
        }
      } while (!0);
      S === null && (f = E), n.baseState = f, n.firstBaseUpdate = p, n.lastBaseUpdate = S, i === null && (n.shared.lanes = 0), Qa |= u, t.lanes = u, t.memoizedState = E;
    }
  }
  function pf(t, e) {
    if (typeof t != "function")
      throw Error(o(191, t));
    t.call(e);
  }
  function xf(t, e) {
    var a = t.callbacks;
    if (a !== null)
      for (t.callbacks = null, t = 0; t < a.length; t++)
        pf(a[t], e);
  }
  var Ba = Ke(null), Pi = Ke(0);
  function wf(t, e) {
    t = Sa, Mt(Pi, t), Mt(Ba, e), Sa = t | e.baseLanes;
  }
  function Wc() {
    Mt(Pi, Sa), Mt(Ba, Ba.current);
  }
  function Ic() {
    Sa = Pi.current, Pt(Ba), Pt(Pi);
  }
  var ae = Ke(null), ce = null;
  function qa(t) {
    var e = t.alternate;
    Mt(le, le.current & 1), Mt(ae, t), ce === null && (e === null || Ba.current !== null || e.memoizedState !== null) && (ce = t);
  }
  function Pc(t) {
    Mt(le, le.current), Mt(ae, t), ce === null && (ce = t);
  }
  function Sf(t) {
    t.tag === 22 ? (Mt(le, le.current), Mt(ae, t), ce === null && (ce = t)) : Va();
  }
  function Va() {
    Mt(le, le.current), Mt(ae, ae.current);
  }
  function ze(t) {
    Pt(ae), ce === t && (ce = null), Pt(le);
  }
  var le = Ke(0);
  function Yn(t, e) {
    Mt(ae, ae.current), Mt(le, e);
  }
  function tr(t) {
    Pt(le), Pt(ae), ce === t && (ce = null);
  }
  function tu(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var a = e.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || Ss(a) || Ns(a)))
          return e;
      } else if (e.tag === 19 && e.memoizedProps.revealOrder !== "independent") {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    return null;
  }
  var ba = 0, et = null, Et = null, Qt = null, eu = !1, Zl = !1, vl = !1, au = 0, Ln = 0, kl = null, N1 = 0;
  function Vt() {
    throw Error(o(321));
  }
  function er(t, e) {
    if (e === null) return !1;
    for (var a = 0; a < e.length && a < t.length; a++)
      if (!Te(t[a], e[a])) return !1;
    return !0;
  }
  function ar(t, e, a, l, n, i) {
    return ba = i, et = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, Y.H = t === null || t.memoizedState === null ? id : ud, vl = !1, i = a(l, n), vl = !1, Zl && (i = _f(
      e,
      a,
      l,
      n
    )), Nf(t), i;
  }
  function Nf(t) {
    Y.H = su;
    var e = Et !== null && Et.next !== null;
    if (ba = 0, Qt = Et = et = null, eu = !1, Ln = 0, kl = null, e) throw Error(o(300));
    t === null || Xt || (t = t.dependencies, t !== null && ki(t) && (Xt = !0));
  }
  function _f(t, e, a, l) {
    et = t;
    var n = 0;
    do {
      if (Zl && (kl = null), Ln = 0, Zl = !1, 25 <= n) throw Error(o(301));
      if (n += 1, Qt = Et = null, t.updateQueue != null) {
        var i = t.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      Y.H = O1, i = e(a, l);
    } while (Zl);
    return i;
  }
  function _1() {
    var t = Y.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Gn(e) : e, t = t.useState()[0], (Et !== null ? Et.memoizedState : null) !== t && (et.flags |= 1024), e;
  }
  function lr() {
    var t = au !== 0;
    return au = 0, t;
  }
  function nr(t, e, a) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~a;
  }
  function ir(t) {
    if (eu) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      eu = !1;
    }
    ba = 0, Qt = Et = et = null, Zl = !1, Ln = au = 0, kl = null;
  }
  function oe() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Qt === null ? et.memoizedState = Qt = t : Qt = Qt.next = t, Qt;
  }
  function Lt() {
    if (Et === null) {
      var t = et.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Et.next;
    var e = Qt === null ? et.memoizedState : Qt.next;
    if (e !== null)
      Qt = e, Et = t;
    else {
      if (t === null)
        throw et.alternate === null ? Error(o(467)) : Error(o(310));
      Et = t, t = {
        memoizedState: Et.memoizedState,
        baseState: Et.baseState,
        baseQueue: Et.baseQueue,
        queue: Et.queue,
        next: null
      }, Qt === null ? et.memoizedState = Qt = t : Qt = Qt.next = t;
    }
    return Qt;
  }
  function lu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Gn(t) {
    var e = Ln;
    return Ln += 1, kl === null && (kl = []), t = hf(kl, t, e), e = et, (Qt === null ? e.memoizedState : Qt.next) === null && (e = e.alternate, Y.H = e === null || e.memoizedState === null ? id : ud), t;
  }
  function nu(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Gn(t);
      if (t.$$typeof === D) return;
      if (t.$$typeof === dt) return ee(t);
    }
    throw Error(o(438, String(t)));
  }
  function ur(t) {
    var e = null, a = et.updateQueue;
    if (a !== null && (e = a.memoCache), e == null) {
      var l = et.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (e = {
        data: l.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), a === null && (a = lu(), et.updateQueue = a), a.memoCache = e, a = e.data[e.index], a === void 0)
      for (a = e.data[e.index] = Array(t), l = 0; l < t; l++)
        a[l] = Pa;
    return e.index++, a;
  }
  function pa(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function iu(t) {
    var e = Lt();
    return cr(e, Et, t);
  }
  function cr(t, e, a) {
    var l = t.queue;
    if (l === null) throw Error(o(311));
    l.lastRenderedReducer = a;
    var n = t.baseQueue, i = l.pending;
    if (i !== null) {
      if (n !== null) {
        var u = n.next;
        n.next = i.next, i.next = u;
      }
      e.baseQueue = n = i, l.pending = null;
    }
    if (i = t.baseState, n === null) t.memoizedState = i;
    else {
      e = n.next;
      var r = u = null, f = null, p = e, S = !1;
      do {
        var E = p.lane & -536870913;
        if (E !== p.lane ? (ot & E) === E : (ba & E) === E) {
          var y = p.revertLane;
          if (y === 0)
            f !== null && (f = f.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: p.action,
              hasEagerState: p.hasEagerState,
              eagerState: p.eagerState,
              next: null
            }), E === fl && (S = !0);
          else if ((ba & y) === y) {
            p = p.next, y === fl && (S = !0);
            continue;
          } else
            E = {
              lane: 0,
              revertLane: p.revertLane,
              gesture: null,
              action: p.action,
              hasEagerState: p.hasEagerState,
              eagerState: p.eagerState,
              next: null
            }, f === null ? (r = f = E, u = i) : f = f.next = E, et.lanes |= y, Qa |= y;
          E = p.action, vl && a(i, E), i = p.hasEagerState ? p.eagerState : a(i, E);
        } else
          y = {
            lane: E,
            revertLane: p.revertLane,
            gesture: p.gesture,
            action: p.action,
            hasEagerState: p.hasEagerState,
            eagerState: p.eagerState,
            next: null
          }, f === null ? (r = f = y, u = i) : f = f.next = y, et.lanes |= E, Qa |= E;
        p = p.next;
      } while (p !== null && p !== e);
      if (f === null ? u = i : f.next = r, !Te(i, t.memoizedState) && (Xt = !0, S && (a = Gl, a !== null)))
        throw a;
      t.memoizedState = i, t.baseState = u, t.baseQueue = f, l.lastRenderedState = i;
    }
    return n === null && (l.lanes = 0), [t.memoizedState, l.dispatch];
  }
  function rr(t) {
    var e = Lt(), a = e.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = t;
    var l = a.dispatch, n = a.pending, i = e.memoizedState;
    if (n !== null) {
      a.pending = null;
      var u = n = n.next;
      do
        i = t(i, u.action), u = u.next;
      while (u !== n);
      Te(i, e.memoizedState) || (Xt = !0), e.memoizedState = i, e.baseQueue === null && (e.baseState = i), a.lastRenderedState = i;
    }
    return [i, l];
  }
  function Tf(t, e, a) {
    var l = et, n = Lt(), i = nt;
    if (i) {
      if (a === void 0) throw Error(o(407));
      a = a();
    } else a = e();
    var u = !Te(
      (Et || n).memoizedState,
      a
    );
    if (u && (n.memoizedState = a, Xt = !0), n = n.queue, fr(jf.bind(null, l, n, t), [
      t
    ]), t = n.getSnapshot !== e || u || Qt !== null && (Qt.memoizedState.tag & 1) !== 0, Kl(
      t ? 9 : 8,
      { destroy: void 0 },
      Ef.bind(null, l, n, a, e),
      null
    ), t) {
      if (l.flags |= 2048, At === null) throw Error(o(349));
      i || (ba & 127) !== 0 || zf(l, e, a);
    }
    return a;
  }
  function zf(t, e, a) {
    t.flags |= 16384, t = { getSnapshot: e, value: a }, e = et.updateQueue, e === null ? (e = lu(), et.updateQueue = e, e.stores = [t]) : (a = e.stores, a === null ? e.stores = [t] : a.push(t));
  }
  function Ef(t, e, a, l) {
    e.value = a, e.getSnapshot = l, Cf(e) && Af(t);
  }
  function jf(t, e, a) {
    return a(function() {
      Cf(e) && Af(t);
    });
  }
  function Cf(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var a = e();
      return !Te(t, a);
    } catch {
      return !0;
    }
  }
  function Af(t) {
    var e = il(t, 2);
    e !== null && pe(e, t, 2);
  }
  function sr(t) {
    var e = oe();
    if (typeof t == "function") {
      var a = t;
      if (t = a(), vl) {
        za(!0);
        try {
          a();
        } finally {
          za(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: pa,
      lastRenderedState: t
    }, e;
  }
  function Of(t, e, a, l) {
    return t.baseState = a, cr(
      t,
      Et,
      typeof l == "function" ? l : pa
    );
  }
  function T1(t, e, a, l, n) {
    if (ru(t)) throw Error(o(485));
    if (t = e.action, t !== null) {
      var i = {
        payload: n,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(u) {
          i.listeners.push(u);
        }
      };
      Y.T !== null ? a(!0) : i.isTransition = !1, l(i), a = e.pending, a === null ? (i.next = e.pending = i, Mf(e, i)) : (i.next = a.next, e.pending = a.next = i);
    }
  }
  function Mf(t, e) {
    var a = e.action, l = e.payload, n = t.state;
    if (e.isTransition) {
      var i = Y.T, u = {};
      u.types = i !== null ? i.types : null, Y.T = u;
      try {
        var r = a(n, l), f = Y.S;
        f !== null && f(u, r), Df(t, e, r);
      } catch (p) {
        or(t, e, p);
      } finally {
        i !== null && u.types !== null && (i.types = u.types), Y.T = i;
      }
    } else
      try {
        i = a(n, l), Df(t, e, i);
      } catch (p) {
        or(t, e, p);
      }
  }
  function Df(t, e, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(l) {
        Rf(t, e, l);
      },
      function(l) {
        return or(t, e, l);
      }
    ) : Rf(t, e, a);
  }
  function Rf(t, e, a) {
    e.status = "fulfilled", e.value = a, Hf(e), t.state = a, e = t.pending, e !== null && (a = e.next, a === e ? t.pending = null : (a = a.next, e.next = a, Mf(t, a)));
  }
  function or(t, e, a) {
    var l = t.pending;
    if (t.pending = null, l !== null) {
      l = l.next;
      do
        e.status = "rejected", e.reason = a, Hf(e), e = e.next;
      while (e !== l);
    }
    t.action = null;
  }
  function Hf(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Uf(t, e) {
    return e;
  }
  function Bf(t, e) {
    if (nt) {
      var a = At.formState;
      if (a !== null) {
        t: {
          var l = et;
          if (nt) {
            if (Dt) {
              e: {
                for (var n = Dt, i = Be; n.nodeType !== 8; ) {
                  if (!i) {
                    n = null;
                    break e;
                  }
                  if (n = Ve(
                    n.nextSibling
                  ), n === null) {
                    n = null;
                    break e;
                  }
                }
                i = n.data, n = i === "F!" || i === "F" ? n : null;
              }
              if (n) {
                Dt = Ve(
                  n.nextSibling
                ), l = n.data === "F!";
                break t;
              }
            }
            Oa(l);
          }
          l = !1;
        }
        l && (e = a[0]);
      }
    }
    return a = oe(), a.memoizedState = a.baseState = e, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Uf,
      lastRenderedState: e
    }, a.queue = l, a = ad.bind(
      null,
      et,
      l
    ), l.dispatch = a, l = sr(!1), i = vr.bind(
      null,
      et,
      !1,
      l.queue
    ), l = oe(), n = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, l.queue = n, a = T1.bind(
      null,
      et,
      n,
      i,
      a
    ), n.dispatch = a, l.memoizedState = t, [e, a, !1];
  }
  function qf(t) {
    var e = Lt();
    return Vf(e, Et, t);
  }
  function Vf(t, e, a) {
    if (e = cr(
      t,
      e,
      Uf
    )[0], t = iu(pa)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var l = Gn(e);
      } catch (u) {
        throw u === Ql ? $i : u;
      }
    else l = e;
    e = Lt();
    var n = e.queue, i = n.dispatch;
    return a !== e.memoizedState && (et.flags |= 2048, Kl(
      9,
      { destroy: void 0 },
      z1.bind(null, n, a),
      null
    )), [l, i, t];
  }
  function z1(t, e) {
    t.action = e;
  }
  function Yf(t) {
    var e = Lt(), a = Et;
    if (a !== null)
      return Vf(e, a, t);
    Lt(), e = e.memoizedState, a = Lt();
    var l = a.queue.dispatch;
    return a.memoizedState = t, [e, l, !1];
  }
  function Kl(t, e, a, l) {
    return t = { tag: t, create: a, deps: l, inst: e, next: null }, e = et.updateQueue, e === null && (e = lu(), et.updateQueue = e), a = e.lastEffect, a === null ? e.lastEffect = t.next = t : (l = a.next, a.next = t, t.next = l, e.lastEffect = t), t;
  }
  function Lf() {
    return Lt().memoizedState;
  }
  function uu(t, e, a, l) {
    var n = oe();
    et.flags |= t, n.memoizedState = Kl(
      1 | e,
      { destroy: void 0 },
      a,
      l === void 0 ? null : l
    );
  }
  function cu(t, e, a, l) {
    var n = Lt();
    l = l === void 0 ? null : l;
    var i = n.memoizedState.inst;
    Et !== null && l !== null && er(l, Et.memoizedState.deps) ? n.memoizedState = Kl(e, i, a, l) : (et.flags |= t, n.memoizedState = Kl(
      1 | e,
      i,
      a,
      l
    ));
  }
  function Gf(t, e) {
    uu(8390656, 8, t, e);
  }
  function fr(t, e) {
    cu(2048, 8, t, e);
  }
  function E1(t) {
    et.flags |= 4;
    var e = et.updateQueue;
    if (e === null)
      e = lu(), et.updateQueue = e, e.events = [t];
    else {
      var a = e.events;
      a === null ? e.events = [t] : a.push(t);
    }
  }
  function Qf(t) {
    var e = Lt().memoizedState;
    return E1({ ref: e, nextImpl: t }), function() {
      if ((wt & 2) !== 0) throw Error(o(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function Xf(t, e) {
    return cu(4, 2, t, e);
  }
  function Zf(t, e) {
    return cu(4, 4, t, e);
  }
  function kf(t, e) {
    if (typeof e == "function") {
      t = t();
      var a = e(t);
      return function() {
        typeof a == "function" ? a() : e(null);
      };
    }
    if (e != null)
      return t = t(), e.current = t, function() {
        e.current = null;
      };
  }
  function Kf(t, e, a) {
    a = a != null ? a.concat([t]) : null, cu(4, 4, kf.bind(null, e, t), a);
  }
  function dr() {
  }
  function Jf(t, e) {
    var a = Lt();
    e = e === void 0 ? null : e;
    var l = a.memoizedState;
    return e !== null && er(e, l[1]) ? l[0] : (a.memoizedState = [t, e], t);
  }
  function $f(t, e) {
    var a = Lt();
    e = e === void 0 ? null : e;
    var l = a.memoizedState;
    if (e !== null && er(e, l[1]))
      return l[0];
    if (l = t(), vl) {
      za(!0);
      try {
        t();
      } finally {
        za(!1);
      }
    }
    return a.memoizedState = [l, e], l;
  }
  function mr(t, e, a) {
    return a === void 0 || (ba & 1073741824) !== 0 && (ot & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = a, t = i0(), et.lanes |= t, Qa |= t, a);
  }
  function Ff(t, e, a, l) {
    return Te(a, e) ? a : Ba.current !== null ? (t = mr(t, a, l), Te(t, e) || (Xt = !0), t) : (ba & 106) === 0 || (ba & 1073741824) !== 0 && (ot & 261930) === 0 ? (Xt = !0, t.memoizedState = a) : (t = i0(), et.lanes |= t, Qa |= t, e);
  }
  function Wf(t, e, a, l, n) {
    var i = I.p;
    I.p = i !== 0 && 8 > i ? i : 8;
    var u = Y.T, r = {};
    r.types = u !== null ? u.types : null, Y.T = r, vr(t, !1, e, a);
    try {
      var f = n(), p = Y.S;
      if (p !== null && p(r, f), f !== null && typeof f == "object" && typeof f.then == "function") {
        var S = S1(
          f,
          l
        );
        Qn(
          t,
          e,
          S,
          Ae(t)
        );
      } else
        Qn(
          t,
          e,
          l,
          Ae(t)
        );
    } catch (E) {
      Qn(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: E },
        Ae()
      );
    } finally {
      I.p = i, u !== null && r.types !== null && (u.types = r.types), Y.T = u;
    }
  }
  function j1() {
  }
  function hr(t, e, a, l) {
    if (t.tag !== 5) throw Error(o(476));
    var n = If(t).queue;
    Wf(
      t,
      n,
      e,
      ra,
      a === null ? j1 : function() {
        return Pf(t), a(l);
      }
    );
  }
  function If(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: ra,
      baseState: ra,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: pa,
        lastRenderedState: ra
      },
      next: null
    };
    var a = {};
    return e.next = {
      memoizedState: a,
      baseState: a,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: pa,
        lastRenderedState: a
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function Pf(t) {
    var e = If(t);
    e.next === null && (e = t.alternate.memoizedState), Qn(
      t,
      e.next.queue,
      {},
      Ae()
    );
  }
  function gr() {
    return ee(mn);
  }
  function td() {
    return Lt().memoizedState;
  }
  function ed() {
    return Lt().memoizedState;
  }
  function C1(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var a = Ae();
          t = Ha(a);
          var l = Ua(e, t, a);
          l !== null && (pe(l, e, a), Bn(l, e, a)), e = { cache: Qc() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function A1(t, e, a) {
    var l = Ae();
    a = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ru(t) ? ld(e, a) : (a = Rc(t, e, a, l), a !== null && (pe(a, t, l), nd(a, e, l)));
  }
  function ad(t, e, a) {
    var l = Ae();
    Qn(t, e, a, l);
  }
  function Qn(t, e, a, l) {
    var n = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (ru(t)) ld(e, n);
    else {
      var i = t.alternate;
      if (t.lanes === 0 && (i === null || i.lanes === 0) && (i = e.lastRenderedReducer, i !== null))
        try {
          var u = e.lastRenderedState, r = i(u, a);
          if (n.hasEagerState = !0, n.eagerState = r, Te(r, u))
            return Vi(t, e, n, 0), At === null && qi(), !1;
        } catch {
        } finally {
        }
      if (a = Rc(t, e, n, l), a !== null)
        return pe(a, t, l), nd(a, e, l), !0;
    }
    return !1;
  }
  function vr(t, e, a, l) {
    if (l = {
      lane: 2,
      revertLane: us(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ru(t)) {
      if (e) throw Error(o(479));
    } else
      e = Rc(
        t,
        a,
        l,
        2
      ), e !== null && pe(e, t, 2);
  }
  function ru(t) {
    var e = t.alternate;
    return t === et || e !== null && e === et;
  }
  function ld(t, e) {
    Zl = eu = !0;
    var a = t.pending;
    a === null ? e.next = e : (e.next = a.next, a.next = e), t.pending = e;
  }
  function nd(t, e, a) {
    if ((a & 4194048) !== 0) {
      var l = e.lanes;
      l &= t.pendingLanes, a |= l, e.lanes = a, lo(t, a);
    }
  }
  var su = {
    readContext: ee,
    use: nu,
    useCallback: Vt,
    useContext: Vt,
    useEffect: Vt,
    useImperativeHandle: Vt,
    useLayoutEffect: Vt,
    useInsertionEffect: Vt,
    useMemo: Vt,
    useReducer: Vt,
    useRef: Vt,
    useState: Vt,
    useDebugValue: Vt,
    useDeferredValue: Vt,
    useTransition: Vt,
    useSyncExternalStore: Vt,
    useId: Vt,
    useHostTransitionStatus: Vt,
    useFormState: Vt,
    useActionState: Vt,
    useOptimistic: Vt,
    useMemoCache: Vt,
    useCacheRefresh: Vt,
    useEffectEvent: Vt
  }, id = {
    readContext: ee,
    use: nu,
    useCallback: function(t, e) {
      return oe().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: ee,
    useEffect: Gf,
    useImperativeHandle: function(t, e, a) {
      a = a != null ? a.concat([t]) : null, uu(
        4194308,
        4,
        kf.bind(null, e, t),
        a
      );
    },
    useLayoutEffect: function(t, e) {
      return uu(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      uu(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var a = oe();
      e = e === void 0 ? null : e;
      var l = t();
      if (vl) {
        za(!0);
        try {
          t();
        } finally {
          za(!1);
        }
      }
      return a.memoizedState = [l, e], l;
    },
    useReducer: function(t, e, a) {
      var l = oe();
      if (a !== void 0) {
        var n = a(e);
        if (vl) {
          za(!0);
          try {
            a(e);
          } finally {
            za(!1);
          }
        }
      } else n = e;
      return l.memoizedState = l.baseState = n, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: n
      }, l.queue = t, t = t.dispatch = A1.bind(
        null,
        et,
        t
      ), [l.memoizedState, t];
    },
    useRef: function(t) {
      var e = oe();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = sr(t);
      var e = t.queue, a = ad.bind(null, et, e);
      return e.dispatch = a, [t.memoizedState, a];
    },
    useDebugValue: dr,
    useDeferredValue: function(t, e) {
      var a = oe();
      return mr(a, t, e);
    },
    useTransition: function() {
      var t = sr(!1);
      return t = Wf.bind(
        null,
        et,
        t.queue,
        !0,
        !1
      ), oe().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, a) {
      var l = et, n = oe();
      if (nt) {
        if (a === void 0)
          throw Error(o(407));
        a = a();
      } else {
        if (a = e(), At === null)
          throw Error(o(349));
        (ot & 127) !== 0 || zf(l, e, a);
      }
      n.memoizedState = a;
      var i = { value: a, getSnapshot: e };
      return n.queue = i, Gf(jf.bind(null, l, i, t), [
        t
      ]), l.flags |= 2048, Kl(
        9,
        { destroy: void 0 },
        Ef.bind(
          null,
          l,
          i,
          a,
          e
        ),
        null
      ), a;
    },
    useId: function() {
      var t = oe(), e = At.identifierPrefix;
      if (nt) {
        var a = We, l = Fe;
        a = (l & ~(1 << 32 - Ne(l) - 1)).toString(32) + a, e = "_" + e + "R_" + a, a = au++, 0 < a && (e += "H" + a.toString(32)), e += "_";
      } else
        a = N1++, e = "_" + e + "r_" + a.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: gr,
    useFormState: Bf,
    useActionState: Bf,
    useOptimistic: function(t) {
      var e = oe();
      e.memoizedState = e.baseState = t;
      var a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = a, e = vr.bind(
        null,
        et,
        !0,
        a
      ), a.dispatch = e, [t, e];
    },
    useMemoCache: ur,
    useCacheRefresh: function() {
      return oe().memoizedState = C1.bind(
        null,
        et
      );
    },
    useEffectEvent: function(t) {
      var e = oe(), a = { impl: t };
      return e.memoizedState = a, function() {
        if ((wt & 2) !== 0)
          throw Error(o(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, ud = {
    readContext: ee,
    use: nu,
    useCallback: Jf,
    useContext: ee,
    useEffect: fr,
    useImperativeHandle: Kf,
    useInsertionEffect: Xf,
    useLayoutEffect: Zf,
    useMemo: $f,
    useReducer: iu,
    useRef: Lf,
    useState: function() {
      return iu(pa);
    },
    useDebugValue: dr,
    useDeferredValue: function(t, e) {
      var a = Lt();
      return Ff(
        a,
        Et.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = iu(pa)[0], e = Lt().memoizedState;
      return [
        typeof t == "boolean" ? t : Gn(t),
        e
      ];
    },
    useSyncExternalStore: Tf,
    useId: td,
    useHostTransitionStatus: gr,
    useFormState: qf,
    useActionState: qf,
    useOptimistic: function(t, e) {
      var a = Lt();
      return Of(a, Et, t, e);
    },
    useMemoCache: ur,
    useCacheRefresh: ed,
    useEffectEvent: Qf
  }, O1 = {
    readContext: ee,
    use: nu,
    useCallback: Jf,
    useContext: ee,
    useEffect: fr,
    useImperativeHandle: Kf,
    useInsertionEffect: Xf,
    useLayoutEffect: Zf,
    useMemo: $f,
    useReducer: rr,
    useRef: Lf,
    useState: function() {
      return rr(pa);
    },
    useDebugValue: dr,
    useDeferredValue: function(t, e) {
      var a = Lt();
      return Et === null ? mr(a, t, e) : Ff(
        a,
        Et.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = rr(pa)[0], e = Lt().memoizedState;
      return [
        typeof t == "boolean" ? t : Gn(t),
        e
      ];
    },
    useSyncExternalStore: Tf,
    useId: td,
    useHostTransitionStatus: gr,
    useFormState: Yf,
    useActionState: Yf,
    useOptimistic: function(t, e) {
      var a = Lt();
      return Et !== null ? Of(a, Et, t, e) : (a.baseState = t, [t, a.queue.dispatch]);
    },
    useMemoCache: ur,
    useCacheRefresh: ed,
    useEffectEvent: Qf
  };
  function yr(t, e, a, l) {
    e = t.memoizedState, a = a(l, e), a = a == null ? e : K({}, e, a), t.memoizedState = a, t.lanes === 0 && (t.updateQueue.baseState = a);
  }
  var br = {
    enqueueSetState: function(t, e, a) {
      t = t._reactInternals;
      var l = Ae(), n = Ha(l);
      n.payload = e, a != null && (n.callback = a), e = Ua(t, n, l), e !== null && (pe(e, t, l), Bn(e, t, l));
    },
    enqueueReplaceState: function(t, e, a) {
      t = t._reactInternals;
      var l = Ae(), n = Ha(l);
      n.tag = 1, n.payload = e, a != null && (n.callback = a), e = Ua(t, n, l), e !== null && (pe(e, t, l), Bn(e, t, l));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var a = Ae(), l = Ha(a);
      l.tag = 2, e != null && (l.callback = e), e = Ua(t, l, a), e !== null && (pe(e, t, a), Bn(e, t, a));
    }
  };
  function cd(t, e, a, l, n, i, u) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(l, i, u) : e.prototype && e.prototype.isPureReactComponent ? !Cn(a, l) || !Cn(n, i) : !0;
  }
  function rd(t, e, a, l) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(a, l), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(a, l), e.state !== t && br.enqueueReplaceState(e, e.state, null);
  }
  function yl(t, e) {
    var a = e;
    if ("ref" in e) {
      a = {};
      for (var l in e)
        l !== "ref" && (a[l] = e[l]);
    }
    if (t = t.defaultProps) {
      a === e && (a = K({}, a));
      for (var n in t)
        a[n] === void 0 && (a[n] = t[n]);
    }
    return a;
  }
  function sd(t) {
    Bi(t);
  }
  function od(t) {
    console.error(t);
  }
  function fd(t) {
    Bi(t);
  }
  function ou(t, e) {
    try {
      var a = t.onUncaughtError;
      a(e.value, { componentStack: e.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function dd(t, e, a) {
    try {
      var l = t.onCaughtError;
      l(a.value, {
        componentStack: a.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null
      });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function pr(t, e, a) {
    return a = Ha(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      ou(t, e);
    }, a;
  }
  function md(t) {
    return t = Ha(t), t.tag = 3, t;
  }
  function hd(t, e, a, l) {
    var n = a.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var i = l.value;
      t.payload = function() {
        return n(i);
      }, t.callback = function() {
        dd(e, a, l);
      };
    }
    var u = a.stateNode;
    u !== null && typeof u.componentDidCatch == "function" && (t.callback = function() {
      dd(e, a, l), typeof n != "function" && (Xa === null ? Xa = /* @__PURE__ */ new Set([this]) : Xa.add(this));
      var r = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: r !== null ? r : ""
      });
    });
  }
  function M1(t, e, a, l, n) {
    if (a.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (e = a.alternate, e !== null && sl(
        e,
        a,
        n,
        !0
      ), a = ae.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
          case 19:
            return ce === null ? Ou() : a.alternate === null && Yt === 0 && (Yt = 3), a.flags &= -257, a.flags |= 65536, a.lanes = n, l === Fi ? a.flags |= 16384 : (e = a.updateQueue, e === null ? a.updateQueue = /* @__PURE__ */ new Set([l]) : e.add(l), ls(t, l, n)), !1;
          case 22:
            return a.flags |= 65536, l === Fi ? a.flags |= 16384 : (e = a.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, a.updateQueue = e) : (a = e.retryQueue, a === null ? e.retryQueue = /* @__PURE__ */ new Set([l]) : a.add(l)), ls(t, l, n)), !1;
        }
        throw Error(o(435, a.tag));
      }
      return ls(t, l, n), Ou(), !1;
    }
    if (nt)
      return e = ae.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, l !== Vc && (t = Error(o(422), { cause: l }), Mn(Re(t, a)))) : (l !== Vc && (e = Error(o(423), {
        cause: l
      }), Mn(
        Re(e, a)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, l = Re(l, a), n = pr(
        t.stateNode,
        l,
        n
      ), $c(t, n), Yt !== 4 && (Yt = 2)), !1;
    var i = Error(o(520), { cause: l });
    if (i = Re(i, a), Wn === null ? Wn = [i] : Wn.push(i), Yt !== 4 && (Yt = 2), e === null) return !0;
    l = Re(l, a), a = e;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, t = n & -n, a.lanes |= t, t = pr(a.stateNode, l, t), $c(a, t), !1;
        case 1:
          if (e = a.type, i = a.stateNode, (a.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (Xa === null || !Xa.has(i))))
            return a.flags |= 65536, n &= -n, a.lanes |= n, n = md(n), hd(
              n,
              t,
              a,
              l
            ), $c(a, n), !1;
          break;
        case 22:
          if (a.memoizedState !== null)
            return a.flags |= 65536, !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var xr = Error(o(461)), Xt = !1;
  function Jt(t, e, a, l) {
    e.child = t === null ? bf(e, null, a, l) : gl(
      e,
      t.child,
      a,
      l
    );
  }
  function gd(t, e, a, l, n) {
    a = a.render;
    var i = e.ref;
    if ("ref" in l) {
      var u = {};
      for (var r in l)
        r !== "ref" && (u[r] = l[r]);
    } else u = l;
    return ol(e), l = ar(
      t,
      e,
      a,
      u,
      i,
      n
    ), r = lr(), t !== null && !Xt ? (nr(t, e, n), xa(t, e, n)) : (nt && r && Qi(e), e.flags |= 1, Jt(t, e, l, n), e.child);
  }
  function vd(t, e, a, l, n) {
    if (t === null) {
      var i = a.type;
      return typeof i == "function" && !Hc(i) && i.defaultProps === void 0 && a.compare === null ? (e.tag = 15, e.type = i, yd(
        t,
        e,
        i,
        l,
        n
      )) : (t = Li(
        a.type,
        null,
        l,
        e,
        e.mode,
        n
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (i = t.child, !jr(t, n)) {
      var u = i.memoizedProps;
      if (a = a.compare, a = a !== null ? a : Cn, a(u, l) && t.ref === e.ref)
        return xa(t, e, n);
    }
    return e.flags |= 1, t = ha(i, l), t.ref = e.ref, t.return = e, e.child = t;
  }
  function yd(t, e, a, l, n) {
    if (t !== null) {
      var i = t.memoizedProps;
      if (Cn(i, l) && t.ref === e.ref)
        if (Xt = !1, e.pendingProps = l = i, jr(t, n))
          (t.flags & 131072) !== 0 && (Xt = !0);
        else
          return e.lanes = t.lanes, xa(t, e, n);
    }
    return wr(
      t,
      e,
      a,
      l,
      n
    );
  }
  function bd(t, e, a, l) {
    var n = l.children, i = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (i = i !== null ? i.baseLanes | a : a, t !== null) {
          for (l = e.child = t.child, n = 0; l !== null; )
            n = n | l.lanes | l.childLanes, l = l.sibling;
          l = n & ~i;
        } else l = 0, e.child = null;
        return pd(
          t,
          e,
          i,
          a,
          l
        );
      }
      if ((a & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Ji(
          e,
          i !== null ? i.cachePool : null
        ), i !== null ? wf(e, i) : Wc(), Sf(e);
      else
        return l = e.lanes = 536870912, pd(
          t,
          e,
          i !== null ? i.baseLanes | a : a,
          a,
          l
        );
    } else
      i !== null ? (Ji(e, i.cachePool), wf(e, i), Va(), e.memoizedState = null) : (t !== null && Ji(e, null), Wc(), Va());
    return Jt(t, e, n, a), e.child;
  }
  function Xn(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function pd(t, e, a, l, n) {
    var i = Zc();
    return i = i === null ? null : { parent: Gt._currentValue, pool: i }, e.memoizedState = {
      baseLanes: a,
      cachePool: i
    }, t !== null && Ji(e, null), Wc(), Sf(e), t !== null && sl(t, e, l, !0), e.childLanes = n, null;
  }
  function fu(t, e) {
    return e = du(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function xd(t, e, a) {
    return gl(e, t.child, null, a), t = fu(e, e.pendingProps), t.flags |= 2, ze(e), e.memoizedState = null, t;
  }
  function D1(t, e, a) {
    var l = e.pendingProps, n = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (nt) {
        if (l.mode === "hidden")
          return t = fu(e, l), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Xn(null, t);
        if (Pc(e), (t = Dt) ? (t = k0(
          t,
          Be
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Ca !== null ? { id: Fe, overflow: We } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = af(t), a.return = e, e.child = a, Ft = e, Dt = null)) : t = null, t === null) throw Oa(e);
        return e.lanes = 536870912, null;
      }
      return fu(e, l);
    }
    var i = t.memoizedState;
    if (i !== null) {
      var u = i.dehydrated;
      if (Pc(e), n)
        if (e.flags & 256)
          e.flags &= -257, e = xd(
            t,
            e,
            a
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(o(558));
      else if (Xt || sl(t, e, a, !1), n = (a & t.childLanes) !== 0, Xt || n) {
        if (Ba.current === null) {
          if (l = At, l !== null && (u = no(l, a), u !== 0 && u !== i.retryLane))
            throw i.retryLane = u, il(t, u), pe(l, t, u), xr;
          Ou();
        }
        e = xd(
          t,
          e,
          a
        );
      } else
        t = i.treeContext, Dt = Ve(u.nextSibling), Ft = e, nt = !0, Aa = null, Be = !1, t !== null && uf(e, t), e = fu(e, l), e.flags |= 134221824;
      return e;
    }
    return t = ha(t.child, {
      mode: l.mode,
      children: l.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Jl(t, e) {
    var a = e.ref;
    if (a === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(o(284));
      (t === null || t.ref !== a) && (e.flags |= 4194816);
    }
  }
  function wr(t, e, a, l, n) {
    return ol(e), a = ar(
      t,
      e,
      a,
      l,
      void 0,
      n
    ), l = lr(), t !== null && !Xt ? (nr(t, e, n), xa(t, e, n)) : (nt && l && Qi(e), e.flags |= 1, Jt(t, e, a, n), e.child);
  }
  function wd(t, e, a, l, n, i) {
    return ol(e), e.updateQueue = null, a = _f(
      e,
      l,
      a,
      n
    ), Nf(t), l = lr(), t !== null && !Xt ? (nr(t, e, i), xa(t, e, i)) : (nt && l && Qi(e), e.flags |= 1, Jt(t, e, a, i), e.child);
  }
  function Sd(t, e, a, l, n) {
    if (ol(e), e.stateNode === null) {
      var i = ql, u = a.contextType;
      typeof u == "object" && u !== null && (i = ee(u)), i = new a(l, i), e.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = br, e.stateNode = i, i._reactInternals = e, i = e.stateNode, i.props = l, i.state = e.memoizedState, i.refs = {}, Kc(e), u = a.contextType, i.context = typeof u == "object" && u !== null ? ee(u) : ql, i.state = e.memoizedState, u = a.getDerivedStateFromProps, typeof u == "function" && (yr(
        e,
        a,
        u,
        l
      ), i.state = e.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (u = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), u !== i.state && br.enqueueReplaceState(i, i.state, null), Vn(e, l, i, n), qn(), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308), l = !0;
    } else if (t === null) {
      i = e.stateNode;
      var r = e.memoizedProps, f = yl(a, r);
      i.props = f;
      var p = i.context, S = a.contextType;
      u = ql, typeof S == "object" && S !== null && (u = ee(S));
      var E = a.getDerivedStateFromProps;
      S = typeof E == "function" || typeof i.getSnapshotBeforeUpdate == "function", r = e.pendingProps !== r, S || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (r || p !== u) && rd(
        e,
        i,
        l,
        u
      ), Ra = !1;
      var y = e.memoizedState;
      i.state = y, Vn(e, l, i, n), qn(), p = e.memoizedState, r || y !== p || Ra ? (typeof E == "function" && (yr(
        e,
        a,
        E,
        l
      ), p = e.memoizedState), (f = Ra || cd(
        e,
        a,
        f,
        l,
        y,
        p,
        u
      )) ? (S || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = l, e.memoizedState = p), i.props = l, i.state = p, i.context = u, l = f) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), l = !1);
    } else {
      i = e.stateNode, Jc(t, e), u = e.memoizedProps, S = yl(a, u), i.props = S, E = e.pendingProps, y = i.context, p = a.contextType, f = ql, typeof p == "object" && p !== null && (f = ee(p)), r = a.getDerivedStateFromProps, (p = typeof r == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (u !== E || y !== f) && rd(
        e,
        i,
        l,
        f
      ), Ra = !1, y = e.memoizedState, i.state = y, Vn(e, l, i, n), qn();
      var w = e.memoizedState;
      u !== E || y !== w || Ra || t !== null && t.dependencies !== null && ki(t.dependencies) ? (typeof r == "function" && (yr(
        e,
        a,
        r,
        l
      ), w = e.memoizedState), (S = Ra || cd(
        e,
        a,
        S,
        l,
        y,
        w,
        f
      ) || t !== null && t.dependencies !== null && ki(t.dependencies)) ? (p || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(l, w, f), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        l,
        w,
        f
      )), typeof i.componentDidUpdate == "function" && (e.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || u === t.memoizedProps && y === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || u === t.memoizedProps && y === t.memoizedState || (e.flags |= 1024), e.memoizedProps = l, e.memoizedState = w), i.props = l, i.state = w, i.context = f, l = S) : (typeof i.componentDidUpdate != "function" || u === t.memoizedProps && y === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || u === t.memoizedProps && y === t.memoizedState || (e.flags |= 1024), l = !1);
    }
    return i = l, Jl(t, e), l = (e.flags & 128) !== 0, i || l ? (i = e.stateNode, a = l && typeof a.getDerivedStateFromError != "function" ? null : i.render(), e.flags |= 1, t !== null && l ? (e.child = gl(
      e,
      t.child,
      null,
      n
    ), e.child = gl(
      e,
      null,
      a,
      n
    )) : Jt(t, e, a, n), e.memoizedState = i.state, t = e.child) : t = xa(
      t,
      e,
      n
    ), t;
  }
  function Nd(t, e, a, l) {
    return cl(), e.flags |= 256, Jt(t, e, a, l), e.child;
  }
  var Sr = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Nr(t) {
    return { baseLanes: t, cachePool: df() };
  }
  function _r(t, e, a) {
    return t = t !== null ? t.childLanes & ~a : 0, e && (t |= Ce), t;
  }
  function _d(t, e, a) {
    var l = e.pendingProps, n = !1, i = (e.flags & 128) !== 0, u;
    if ((u = i) || (u = t !== null && t.memoizedState === null ? !1 : (le.current & 2) !== 0), u && (n = !0, e.flags &= -129), u = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (nt) {
        if (n ? qa(e) : Va(), (t = Dt) ? (t = k0(
          t,
          Be
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Ca !== null ? { id: Fe, overflow: We } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = af(t), a.return = e, e.child = a, Ft = e, Dt = null)) : t = null, t === null) throw Oa(e);
        return Ns(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return i = l.children, l = l.fallback, n ? (Va(), n = e.mode, i = du(
        { mode: "hidden", children: i },
        n
      ), l = ul(
        l,
        n,
        a,
        null
      ), i.return = e, l.return = e, i.sibling = l, e.child = i, l = e.child, l.memoizedState = Nr(a), l.childLanes = _r(
        t,
        u,
        a
      ), e.memoizedState = Sr, Xn(null, l)) : (qa(e), Tr(e, i));
    }
    var r = t.memoizedState;
    if (r !== null) {
      var f = r.dehydrated;
      if (f !== null)
        return R1(
          t,
          e,
          i,
          u,
          l,
          f,
          r,
          a
        );
    }
    return n ? (Va(), n = l.fallback, i = e.mode, r = t.child, f = r.sibling, l = ha(r, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = r.subtreeFlags & 1206910976, f !== null ? n = ha(f, n) : (n = ul(
      n,
      i,
      a,
      null
    ), n.flags |= 2), n.return = e, l.return = e, l.sibling = n, e.child = l, Xn(null, l), l = e.child, n = t.child.memoizedState, n === null ? n = Nr(a) : (i = n.cachePool, i !== null ? (r = Gt._currentValue, i = i.parent !== r ? { parent: r, pool: r } : i) : i = df(), n = {
      baseLanes: n.baseLanes | a,
      cachePool: i
    }), l.memoizedState = n, l.childLanes = _r(
      t,
      u,
      a
    ), e.memoizedState = Sr, Xn(t.child, l)) : (qa(e), a = t.child, t = a.sibling, a = ha(a, {
      mode: "visible",
      children: l.children
    }), a.return = e, a.sibling = null, t !== null && (u = e.deletions, u === null ? (e.deletions = [t], e.flags |= 16) : u.push(t)), e.child = a, e.memoizedState = null, a);
  }
  function Tr(t, e) {
    return e = du(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function du(t, e) {
    return t = ge(22, t, null, e), t.lanes = 0, t;
  }
  function mu(t, e, a) {
    return gl(e, t.child, null, a), t = Tr(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function R1(t, e, a, l, n, i, u, r) {
    if (a)
      return e.flags & 256 ? (qa(e), e.flags &= -257, mu(
        t,
        e,
        r
      )) : e.memoizedState !== null ? (Va(), e.child = t.child, e.flags |= 128, null) : (Va(), i = n.fallback, u = e.mode, n = du(
        { mode: "visible", children: n.children },
        u
      ), i = ul(
        i,
        u,
        r,
        null
      ), i.flags |= 2, n.return = e, i.return = e, n.sibling = i, e.child = n, gl(e, t.child, null, r), n = e.child, n.memoizedState = Nr(r), n.childLanes = _r(
        t,
        l,
        r
      ), e.memoizedState = Sr, Xn(null, n));
    if (qa(e), Ns(i)) {
      if (l = i.nextSibling && i.nextSibling.dataset, l) var f = l.dgst;
      return l = f, l !== "" && (n = Error(o(419)), n.stack = "", n.digest = l, Mn({ value: n, source: null, stack: null })), mu(
        t,
        e,
        r
      );
    }
    if (Xt || sl(t, e, r, !1), l = (r & t.childLanes) !== 0, Xt || l) {
      if (Ba.current !== null)
        return mu(
          t,
          e,
          r
        );
      if (l = At, l !== null && (n = no(
        l,
        r
      ), n !== 0 && n !== u.retryLane))
        throw u.retryLane = n, il(t, n), pe(l, t, n), xr;
      return Ss(i) || Ou(), mu(
        t,
        e,
        r
      );
    }
    return Ss(i) ? (e.flags |= 192, e.child = t.child, null) : (t = u.treeContext, Dt = Ve(i.nextSibling), Ft = e, nt = !0, Aa = null, Be = !1, t !== null && uf(e, t), e = Tr(
      e,
      n.children
    ), e.flags |= 134221824, e);
  }
  function Td(t, e, a) {
    t.lanes |= e;
    var l = t.alternate;
    l !== null && (l.lanes |= e), Zi(t.return, e, a);
  }
  function zd(t) {
    for (var e = null; t !== null; ) {
      var a = t.alternate;
      a !== null && tu(a) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function hu(t, e, a, l, n, i) {
    var u = t.memoizedState;
    u === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: l,
      tail: a,
      tailMode: n,
      treeForkCount: i
    } : (u.isBackwards = e, u.rendering = null, u.renderingStartTime = 0, u.last = l, u.tail = a, u.tailMode = n, u.treeForkCount = i);
  }
  function zr(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var a = e.sibling;
      e.sibling = t.child, t.child = e, e = a;
    }
  }
  function Er(t, e, a) {
    var l = e.pendingProps, n = l.revealOrder, i = l.tail;
    l = l.children;
    var u = le.current;
    if (e.flags & 128)
      return Yn(e, u), null;
    var r = (u & 2) !== 0;
    if (r ? (u = u & 1 | 2, e.flags |= 128) : u &= 1, Yn(e, u), n === "backwards" && t !== null ? (zr(t), Jt(t, e, l, a), zr(t)) : Jt(t, e, l, a), l = nt ? On : 0, !r && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && Td(t, a, e);
        else if (t.tag === 19)
          Td(t, a, e);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === e) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e)
            break t;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    switch (n) {
      case "backwards":
        a = zd(e.child), a === null ? (n = e.child, e.child = null) : (n = a.sibling, a.sibling = null, zr(e)), hu(
          e,
          !0,
          n,
          null,
          i,
          l
        );
        break;
      case "unstable_legacy-backwards":
        for (a = null, n = e.child, e.child = null; n !== null; ) {
          if (t = n.alternate, t !== null && tu(t) === null) {
            e.child = n;
            break;
          }
          t = n.sibling, n.sibling = a, a = n, n = t;
        }
        hu(
          e,
          !0,
          a,
          null,
          i,
          l
        );
        break;
      case "together":
        hu(
          e,
          !1,
          null,
          null,
          void 0,
          l
        );
        break;
      case "independent":
        e.memoizedState = null;
        break;
      default:
        a = zd(e.child), a === null ? (n = e.child, e.child = null) : (n = a.sibling, a.sibling = null), hu(
          e,
          !1,
          n,
          a,
          i,
          l
        );
    }
    return e.child;
  }
  function Ed(t, e, a) {
    var l = e.pendingProps;
    return Ma(e, e.type, l.value), Jt(t, e, l.children, a), e.child;
  }
  function xa(t, e, a) {
    if (t !== null && (e.dependencies = t.dependencies), Qa |= e.lanes, (a & e.childLanes) === 0)
      if (t !== null) {
        if (sl(
          t,
          e,
          a,
          !1
        ), (a & e.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && e.child !== t.child)
      throw Error(o(153));
    if (e.child !== null) {
      for (t = e.child, a = ha(t, t.pendingProps), e.child = a, a.return = e; t.sibling !== null; )
        t = t.sibling, a = a.sibling = ha(t, t.pendingProps), a.return = e;
      a.sibling = null;
    }
    return e.child;
  }
  function jr(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && ki(t)));
  }
  function H1(t, e, a) {
    switch (e.tag) {
      case 3:
        pi(e, e.stateNode.containerInfo), Ma(e, Gt, t.memoizedState.cache), cl();
        break;
      case 27:
      case 5:
        ec(e);
        break;
      case 4:
        pi(e, e.stateNode.containerInfo);
        break;
      case 10:
        Ma(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, Pc(e), null;
        break;
      case 13:
        var l = e.memoizedState;
        if (l !== null) {
          if (l.dehydrated !== null)
            return qa(e), e.flags |= 128, null;
          l = sl(
            t,
            e,
            a,
            !1
          );
          var n = e.child.childLanes;
          return l || (a & n) !== 0 ? _d(t, e, a) : (qa(e), t = xa(
            t,
            e,
            a
          ), t !== null ? t.sibling : null);
        }
        qa(e);
        break;
      case 19:
        if (e.flags & 128)
          return Er(
            t,
            e,
            a
          );
        if (n = (t.flags & 128) !== 0, l = (a & e.childLanes) !== 0, l || (sl(
          t,
          e,
          a,
          !1
        ), l = (a & e.childLanes) !== 0), n) {
          if (l)
            return Er(
              t,
              e,
              a
            );
          e.flags |= 128;
        }
        if (n = e.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Yn(e, le.current), l) break;
        return null;
      case 22:
        return e.lanes = 0, bd(
          t,
          e,
          a,
          e.pendingProps
        );
      case 24:
        Ma(e, Gt, t.memoizedState.cache);
    }
    return xa(t, e, a);
  }
  function jd(t, e, a) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Xt = !0;
      else {
        if (!jr(t, a) && (e.flags & 128) === 0)
          return Xt = !1, H1(
            t,
            e,
            a
          );
        Xt = (t.flags & 131072) !== 0;
      }
    else
      Xt = !1, nt && (e.flags & 1048576) !== 0 && nf(e, On, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var l = e.pendingProps;
          if (t = ml(e.elementType), e.type = t, typeof t == "function")
            Hc(t) ? (l = yl(t, l), e.tag = 1, e = Sd(
              null,
              e,
              t,
              l,
              a
            )) : (e.tag = 0, e = wr(
              null,
              e,
              t,
              l,
              a
            ));
          else {
            if (t != null) {
              var n = t.$$typeof;
              if (n === M) {
                e.tag = 11, e = gd(
                  null,
                  e,
                  t,
                  l,
                  a
                );
                break t;
              } else if (n === Nt) {
                e.tag = 14, e = vd(
                  null,
                  e,
                  t,
                  l,
                  a
                );
                break t;
              } else if (n === dt) {
                e.tag = 10, e.type = t, e = Ed(
                  null,
                  e,
                  a
                );
                break t;
              }
            }
            throw e = bt(t) || t, Error(o(306, e, ""));
          }
        }
        return e;
      case 0:
        return wr(
          t,
          e,
          e.type,
          e.pendingProps,
          a
        );
      case 1:
        return l = e.type, n = yl(
          l,
          e.pendingProps
        ), Sd(
          t,
          e,
          l,
          n,
          a
        );
      case 3:
        t: {
          if (pi(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(o(387));
          l = e.pendingProps;
          var i = e.memoizedState;
          n = i.element, Jc(t, e), Vn(e, l, null, a);
          var u = e.memoizedState;
          if (l = u.cache, Ma(e, Gt, l), l !== i.cache && Gc(
            e,
            [Gt],
            a,
            !0
          ), qn(), l = u.element, i.isDehydrated)
            if (i = {
              element: l,
              isDehydrated: !1,
              cache: u.cache
            }, e.updateQueue.baseState = i, e.memoizedState = i, e.flags & 256) {
              e = Nd(
                t,
                e,
                l,
                a
              );
              break t;
            } else if (l !== n) {
              n = Re(
                Error(o(424)),
                e
              ), Mn(n), e = Nd(
                t,
                e,
                l,
                a
              );
              break t;
            } else {
              switch (t = e.stateNode.containerInfo, t.nodeType) {
                case 9:
                  t = t.body;
                  break;
                default:
                  t = t.nodeName === "HTML" ? t.ownerDocument.body : t;
              }
              for (Dt = Ve(t.firstChild), Ft = e, nt = !0, Aa = null, Be = !0, a = bf(
                e,
                null,
                l,
                a
              ), e.child = a; a; )
                a.flags = a.flags & -3 | 134221824, a = a.sibling;
            }
          else {
            if (cl(), l === n) {
              e = xa(
                t,
                e,
                a
              );
              break t;
            }
            Jt(t, e, l, a);
          }
          e = e.child;
        }
        return e;
      case 26:
        return Jl(t, e), t === null ? (a = P0(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = a : nt || (e.stateNode = M0(
          e.type,
          e.pendingProps,
          _a.current,
          e
        )) : e.memoizedState = P0(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return ec(e), t === null && nt && (l = e.stateNode = $0(
          e.type,
          e.pendingProps,
          _a.current
        ), Ft = e, Be = !0, n = Dt, Ka(e.type) ? (_s = n, Dt = Ve(l.firstChild)) : Dt = n), Jt(
          t,
          e,
          e.pendingProps.children,
          a
        ), Jl(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && nt && ((n = l = Dt) && (l = Cg(
          l,
          e.type,
          e.pendingProps,
          Be
        ), l !== null ? (e.stateNode = l, Ft = e, Dt = Ve(l.firstChild), Be = !1, n = !0) : n = !1), n || Oa(e)), ec(e), n = e.type, i = e.pendingProps, u = t !== null ? t.memoizedProps : null, l = i.children, gs(n, i) ? l = null : u !== null && gs(n, u) && (e.flags |= 32), e.memoizedState !== null && (n = ar(
          t,
          e,
          _1,
          null,
          null,
          a
        ), mn._currentValue = n), Jl(t, e), Jt(t, e, l, a), e.child;
      case 6:
        return t === null && nt && ((t = a = Dt) && (a = Ag(
          a,
          e.pendingProps,
          Be
        ), a !== null ? (e.stateNode = a, Ft = e, Dt = null, t = !0) : t = !1), t || Oa(e)), null;
      case 13:
        return _d(t, e, a);
      case 4:
        return pi(
          e,
          e.stateNode.containerInfo
        ), l = e.pendingProps, t === null ? e.child = gl(
          e,
          null,
          l,
          a
        ) : Jt(t, e, l, a), e.child;
      case 11:
        return gd(
          t,
          e,
          e.type,
          e.pendingProps,
          a
        );
      case 7:
        return l = e.pendingProps, Jl(t, e), Jt(t, e, l, a), e.child;
      case 8:
        return Jt(
          t,
          e,
          e.pendingProps.children,
          a
        ), e.child;
      case 12:
        return Jt(
          t,
          e,
          e.pendingProps.children,
          a
        ), e.child;
      case 10:
        return Ed(t, e, a);
      case 9:
        return n = e.type._context, l = e.pendingProps.children, ol(e), n = ee(n), l = l(n), e.flags |= 1, Jt(t, e, l, a), e.child;
      case 14:
        return vd(
          t,
          e,
          e.type,
          e.pendingProps,
          a
        );
      case 15:
        return yd(
          t,
          e,
          e.type,
          e.pendingProps,
          a
        );
      case 19:
        return Er(t, e, a);
      case 31:
        return D1(t, e, a);
      case 22:
        return bd(
          t,
          e,
          a,
          e.pendingProps
        );
      case 24:
        return ol(e), l = ee(Gt), t === null ? (n = Zc(), n === null && (n = At, i = Qc(), n.pooledCache = i, i.refCount++, i !== null && (n.pooledCacheLanes |= a), n = i), e.memoizedState = { parent: l, cache: n }, Kc(e), Ma(e, Gt, n)) : ((t.lanes & a) !== 0 && (Jc(t, e), Vn(e, null, null, a), qn()), n = t.memoizedState, i = e.memoizedState, n.parent !== l ? (n = { parent: l, cache: l }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), Ma(e, Gt, l)) : (l = i.cache, Ma(e, Gt, l), l !== n.cache && Gc(
          e,
          [Gt],
          a,
          !0
        ))), Jt(
          t,
          e,
          e.pendingProps.children,
          a
        ), e.child;
      case 30:
        return e.stateNode === null && (e.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), l = e.pendingProps, l.name != null && l.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : nt && Qi(e), t !== null && t.memoizedProps.name !== l.name ? e.flags |= 4194816 : Jl(t, e), Jt(t, e, l.children, a), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(o(156, e.tag));
  }
  function wa(t) {
    t.flags |= 4;
  }
  function Cr(t, e, a, l, n) {
    var i;
    if ((i = (t.mode & 32) !== 0) && (i = a === null ? lm(e, l) : lm(e, l) && (l.src !== a.src || l.srcSet !== a.srcSet)), i) {
      if (t.flags |= 16777216, (n & 335544128) === n)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (s0()) t.flags |= 8192;
        else
          throw hl = Fi, kc;
    } else t.flags &= -16777217;
  }
  function Cd(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !nm(e))
      if (s0()) t.flags |= 8192;
      else
        throw hl = Fi, kc;
  }
  function gu(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? eo() : 536870912, t.lanes |= e, Pl |= e);
  }
  function Zn(t, e) {
    if (!nt)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var a = t.tail, l = null; a !== null; )
            a.alternate !== null && (l = a), a = a.sibling;
          l === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : l.sibling = null;
          break;
        default:
          for (e = t.tail, a = null; e !== null; )
            e.alternate !== null && (a = e), e = e.sibling;
          a === null ? t.tail = null : a.sibling = null;
      }
  }
  function Rt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, a = 0, l = 0;
    if (e)
      for (var n = t.child; n !== null; )
        a |= n.lanes | n.childLanes, l |= n.subtreeFlags & 1206910976, l |= n.flags & 1206910976, n.return = t, n = n.sibling;
    else
      for (n = t.child; n !== null; )
        a |= n.lanes | n.childLanes, l |= n.subtreeFlags, l |= n.flags, n.return = t, n = n.sibling;
    return t.subtreeFlags |= l, t.childLanes = a, e;
  }
  function U1(t, e, a) {
    var l = e.pendingProps;
    switch (qc(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Rt(e), null;
      case 1:
        return Rt(e), null;
      case 3:
        return a = e.stateNode, l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), ya(Gt), Tl(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (t === null || t.child === null) && (Ll(e) ? wa(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Yc())), Rt(e), null;
      case 26:
        var n = e.type, i = e.memoizedState;
        return t === null ? (wa(e), i !== null ? (Rt(e), Cd(e, i)) : (Rt(e), Cr(
          e,
          n,
          null,
          l,
          a
        ))) : i ? i !== t.memoizedState ? (wa(e), Rt(e), Cd(e, i)) : (Rt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== l && wa(e), Rt(e), Cr(
          e,
          n,
          t,
          l,
          a
        )), null;
      case 27:
        if (xi(e), a = _a.current, n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== l && wa(e);
        else {
          if (!l) {
            if (e.stateNode === null)
              throw Error(o(166));
            return Rt(e), e.subtreeFlags &= -33554433, null;
          }
          t = Je.current, Ll(e) ? cf(e) : (t = $0(n, l, a), e.stateNode = t, wa(e));
        }
        return Rt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (xi(e), n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== l && wa(e);
        else {
          if (!l) {
            if (e.stateNode === null)
              throw Error(o(166));
            return Rt(e), e.subtreeFlags &= -33554433, null;
          }
          if (i = Je.current, Ll(e))
            cf(e);
          else {
            var u = ai(
              _a.current
            );
            switch (i) {
              case 1:
                i = u.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                i = u.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    i = u.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    i = u.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    i = u.createElement("div"), i.innerHTML = "<script><\/script>", i = i.removeChild(
                      i.firstChild
                    );
                    break;
                  case "select":
                    i = typeof l.is == "string" ? u.createElement("select", {
                      is: l.is
                    }) : u.createElement("select"), l.multiple ? i.multiple = !0 : l.size && (i.size = l.size);
                    break;
                  default:
                    i = typeof l.is == "string" ? u.createElement(n, { is: l.is }) : u.createElement(n);
                }
            }
            i[te] = e, i[he] = l;
            t: for (u = e.child; u !== null; ) {
              if (u.tag === 5 || u.tag === 6)
                i.appendChild(u.stateNode);
              else if (u.tag !== 4 && u.tag !== 27 && u.child !== null) {
                u.child.return = u, u = u.child;
                continue;
              }
              if (u === e) break t;
              for (; u.sibling === null; ) {
                if (u.return === null || u.return === e)
                  break t;
                u = u.return;
              }
              u.sibling.return = u.return, u = u.sibling;
            }
            e.stateNode = i;
            t: switch (ie(i, n, l), n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                l = !!l.autoFocus;
                break t;
              case "img":
                l = !0;
                break t;
              default:
                l = !1;
            }
            l && wa(e);
          }
        }
        return Rt(e), e.subtreeFlags &= -33554433, Cr(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          a
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== l && wa(e);
        else {
          if (typeof l != "string" && e.stateNode === null)
            throw Error(o(166));
          if (t = _a.current, Ll(e)) {
            if (t = e.stateNode, a = e.memoizedProps, l = null, n = Ft, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  l = n.memoizedProps;
              }
            t[te] = e, t = !!(t.nodeValue === a || l !== null && l.suppressHydrationWarning === !0 || j0(t.nodeValue, a)), t || Oa(e, !0);
          } else
            t = ai(t).createTextNode(
              l
            ), t[te] = e, e.stateNode = t;
        }
        return Rt(e), null;
      case 31:
        if (a = e.memoizedState, t === null || t.memoizedState !== null) {
          if (l = Ll(e), a !== null) {
            if (t === null) {
              if (!l) throw Error(o(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(557));
              t[te] = e;
            } else
              cl(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Rt(e), t = !1;
          } else
            a = Yc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = a), t = !0;
          if (!t)
            return e.flags & 256 ? (ze(e), e) : (ze(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(o(558));
        }
        return Rt(e), null;
      case 13:
        if (l = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (n = Ll(e), l !== null && l.dehydrated !== null) {
            if (t === null) {
              if (!n) throw Error(o(318));
              if (n = e.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(o(317));
              n[te] = e;
            } else
              cl(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Rt(e), n = !1;
          } else
            n = Yc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return e.flags & 256 ? (ze(e), e) : (ze(e), null);
        }
        return ze(e), (e.flags & 128) !== 0 ? (e.lanes = a, e) : (a = l !== null, t = t !== null && t.memoizedState !== null, a && (l = e.child, n = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (n = l.alternate.memoizedState.cachePool.pool), i = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (i = l.memoizedState.cachePool.pool), i !== n && (l.flags |= 2048)), a !== t && a && (e.child.flags |= 8192), gu(e, e.updateQueue), Rt(e), null);
      case 4:
        return Tl(), t === null && os(e.stateNode.containerInfo), e.flags |= 67108864, Rt(e), null;
      case 10:
        return ya(e.type), Rt(e), null;
      case 19:
        if (tr(e), l = e.memoizedState, l === null) return Rt(e), null;
        if (n = (e.flags & 128) !== 0, i = l.rendering, i === null)
          if (n) Zn(l, !1);
          else {
            if (Yt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (i = tu(t), i !== null) {
                  for (e.flags |= 128, Zn(l, !1), t = i.updateQueue, e.updateQueue = t, gu(e, t), e.subtreeFlags = 0, t = a, a = e.child; a !== null; )
                    ef(a, t), a = a.sibling;
                  return Yn(
                    e,
                    le.current & 1 | 2
                  ), nt && ga(e, l.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            l.tail !== null && we() > Eu && (e.flags |= 128, n = !0, Zn(l, !1), e.lanes = 4194304);
          }
        else {
          if (!n)
            if (t = tu(i), t !== null) {
              if (e.flags |= 128, n = !0, t = t.updateQueue, e.updateQueue = t, gu(e, t), Zn(l, !0), l.tail === null && l.tailMode !== "collapsed" && l.tailMode !== "visible" && !i.alternate && !nt)
                return Rt(e), null;
            } else
              2 * we() - l.renderingStartTime > Eu && a !== 536870912 && (e.flags |= 128, n = !0, Zn(l, !1), e.lanes = 4194304);
          l.isBackwards ? (i.sibling = e.child, e.child = i) : (t = l.last, t !== null ? t.sibling = i : e.child = i, l.last = i);
        }
        if (l.tail !== null) {
          t = l.tail;
          t: {
            for (a = t; a !== null; ) {
              if (a.alternate !== null) {
                a = !1;
                break t;
              }
              a = a.sibling;
            }
            a = !0;
          }
          return l.rendering = t, l.tail = t.sibling, l.renderingStartTime = we(), t.sibling = null, i = le.current, i = n ? i & 1 | 2 : i & 1, l.tailMode === "visible" || l.tailMode === "collapsed" || !a || nt ? Yn(e, i) : (a = i, Mt(ae, e), Mt(le, a), ce === null && (ce = e)), nt && ga(e, l.treeForkCount), t;
        }
        return Rt(e), null;
      case 22:
      case 23:
        return ze(e), Ic(), l = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== l && (e.flags |= 8192) : l && (e.flags |= 8192), l ? (a & 536870912) !== 0 && (e.flags & 128) === 0 && (Rt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Rt(e), a = e.updateQueue, a !== null && gu(e, a.retryQueue), a = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), l = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), l !== a && (e.flags |= 2048), t !== null && Pt(dl), null;
      case 24:
        return a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), ya(Gt), Rt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, Rt(e), null;
    }
    throw Error(o(156, e.tag));
  }
  function B1(t, e) {
    switch (qc(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return ya(Gt), Tl(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return xi(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (ze(e), e.alternate === null)
            throw Error(o(340));
          cl();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (ze(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(o(340));
          cl();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return tr(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return Tl(), null;
      case 10:
        return ya(e.type), null;
      case 22:
      case 23:
        return ze(e), Ic(), t !== null && Pt(dl), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return ya(Gt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Ad(t, e) {
    switch (qc(e), e.tag) {
      case 3:
        ya(Gt), Tl();
        break;
      case 26:
      case 27:
      case 5:
        xi(e);
        break;
      case 4:
        Tl();
        break;
      case 31:
        e.memoizedState !== null && ze(e);
        break;
      case 13:
        ze(e);
        break;
      case 19:
        tr(e);
        break;
      case 10:
        ya(e.type);
        break;
      case 22:
      case 23:
        ze(e), Ic(), t !== null && Pt(dl);
        break;
      case 24:
        ya(Gt);
    }
  }
  function kn(t, e) {
    try {
      var a = e.updateQueue, l = a !== null ? a.lastEffect : null;
      if (l !== null) {
        var n = l.next;
        a = n;
        do {
          if ((a.tag & t) === t) {
            l = void 0;
            var i = a.create, u = a.inst;
            l = i(), u.destroy = l;
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (r) {
      Tt(e, e.return, r);
    }
  }
  function Ya(t, e, a) {
    try {
      var l = e.updateQueue, n = l !== null ? l.lastEffect : null;
      if (n !== null) {
        var i = n.next;
        l = i;
        do {
          if ((l.tag & t) === t) {
            var u = l.inst, r = u.destroy;
            if (r !== void 0) {
              u.destroy = void 0, n = e;
              var f = a, p = r;
              try {
                p();
              } catch (S) {
                Tt(
                  n,
                  f,
                  S
                );
              }
            }
          }
          l = l.next;
        } while (l !== i);
      }
    } catch (S) {
      Tt(e, e.return, S);
    }
  }
  function Od(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var a = t.stateNode;
      try {
        xf(e, a);
      } catch (l) {
        Tt(t, t.return, l);
      }
    }
  }
  function Md(t, e, a) {
    a.props = yl(
      t.type,
      t.memoizedProps
    ), a.state = t.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (l) {
      Tt(t, e, l);
    }
  }
  function Ie(t, e) {
    try {
      var a = t.ref;
      if (a !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var l = t.stateNode;
            break;
          case 30:
            var n = t.stateNode, i = da(t.memoizedProps, n);
            (n.ref === null || n.ref.name !== i) && (n.ref = V0(i)), l = n.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var u = new Oe(t);
              m(
                t.child,
                !1,
                Eg,
                u,
                void 0,
                void 0
              ), t.stateNode = u;
            }
            l = t.stateNode;
            break;
          default:
            l = t.stateNode;
        }
        typeof a == "function" ? t.refCleanup = a(l) : a.current = l;
      }
    } catch (r) {
      Tt(t, e, r);
    }
  }
  function ne(t, e) {
    var a = t.ref, l = t.refCleanup;
    if (a !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (n) {
          Tt(t, e, n);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (n) {
          Tt(t, e, n);
        }
      else a.current = null;
  }
  function vu(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var a = 0; a < e.length; a++)
        Z0(
          t.stateNode,
          e[a]
        );
  }
  function Dd(t) {
    for (var e = t.return; e !== null && (Or(e) && Z0(t.stateNode, e.stateNode), !Ar(e)); )
      e = e.return;
  }
  function Kn(t) {
    for (var e = t.return; e !== null && (Or(e) && jg(t.stateNode, e.stateNode), !Ar(e)); )
      e = e.return;
  }
  function Ar(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Or(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Mr(t) {
    var e = t.type, a = t.memoizedProps, l = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          a.autoFocus && l.focus();
          break t;
        case "img":
          a.src ? l.src = a.src : a.srcSet && (l.srcset = a.srcSet);
      }
    } catch (n) {
      Tt(t, t.return, n);
    }
  }
  function Dr(t, e, a) {
    try {
      var l = t.stateNode;
      sg(l, t.type, a, e), l[he] = e;
    } catch (n) {
      Tt(t, t.return, n);
    }
  }
  function Rd(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Ka(t.type) || t.tag === 4;
  }
  function Rr(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Rd(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Ka(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Hr(t, e, a, l) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(n, e) : (e = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, e.appendChild(n), a = a._reactRootContainer, a != null || e.onclick !== null || (e.onclick = $e)), vu(t, l), pt = !0;
    else if (n !== 4 && (n === 27 && (vu(t, l), l = null, Ka(t.type) && (a = t.stateNode, e = null)), t = t.child, t !== null))
      for (Hr(
        t,
        e,
        a,
        l
      ), t = t.sibling; t !== null; )
        Hr(
          t,
          e,
          a,
          l
        ), t = t.sibling;
  }
  function yu(t, e, a, l) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? a.insertBefore(n, e) : a.appendChild(n), vu(t, l), pt = !0;
    else if (n !== 4 && (n === 27 && (vu(t, l), l = null, Ka(t.type) && (a = t.stateNode)), t = t.child, t !== null))
      for (yu(
        t,
        e,
        a,
        l
      ), t = t.sibling; t !== null; )
        yu(
          t,
          e,
          a,
          l
        ), t = t.sibling;
  }
  function Hd(t) {
    var e = t.stateNode, a = t.memoizedProps;
    try {
      for (var l = t.type, n = e.attributes; n.length; )
        e.removeAttributeNode(n[0]);
      ie(e, l, a), e[te] = t, e[he] = a;
    } catch (i) {
      Tt(t, t.return, i);
    }
  }
  var bu = !1, Ee = null;
  function Ud(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (bu = !0);
  }
  var Pe = null;
  function Bd() {
    var t = Pe;
    return Pe = null, t;
  }
  var ve = 0;
  function $l(t, e, a, l, n) {
    return ve = 0, qd(
      t.child,
      e,
      a,
      l,
      n
    );
  }
  function qd(t, e, a, l, n) {
    for (var i = !1; t !== null; ) {
      if (t.tag === 5) {
        var u = t.stateNode;
        if (l !== null) {
          var r = bs(u);
          l.push(r), r.view && (i = !0);
        } else
          i || bs(u).view && (i = !0);
        bu = !0, B0(
          u,
          ve === 0 ? e : e + "_" + ve,
          a
        ), ve++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && n || qd(
        t.child,
        e,
        a,
        l,
        n
      ) && (i = !0));
      t = t.sibling;
    }
    return i;
  }
  function ta(t, e) {
    for (; t !== null; )
      t.tag === 5 ? q0(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || ta(
        t.child,
        e
      )), t = t.sibling;
  }
  function pu(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (pu(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(o(544));
          var a = e.name;
          e = ma(e.default, e.share), e !== "none" && ($l(
            t,
            a,
            e,
            null,
            !1
          ) || ta(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function Ur(t, e) {
    if (t.tag === 30) {
      var a = t.stateNode, l = t.memoizedProps, n = da(l, a), i = ma(
        l.default,
        a.paired ? l.share : l.enter
      );
      i !== "none" ? $l(t, n, i, null, !1) ? (pu(t), a.paired || e || ln(t, l.onEnter)) : ta(t.child, !1) : pu(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Ur(t, e), t = t.sibling;
    else pu(t);
  }
  function Br(t) {
    if (Ee !== null && Ee.size !== 0) {
      var e = Ee;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var a = t.memoizedProps, l = a.name;
              if (l != null && l !== "auto") {
                var n = e.get(l);
                if (n !== void 0) {
                  var i = ma(
                    a.default,
                    a.share
                  );
                  if (i !== "none" && ($l(
                    t,
                    l,
                    i,
                    null,
                    !1
                  ) ? (i = t.stateNode, n.paired = i, i.paired = n, ln(t, a.onShare)) : ta(t.child, !1)), e.delete(l), e.size === 0) break;
                }
              }
            }
            Br(t);
          }
          t = t.sibling;
        }
    }
  }
  function qr(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, a = da(e, t.stateNode), l = Ee !== null ? Ee.get(a) : void 0, n = ma(
        e.default,
        l !== void 0 ? e.share : e.exit
      );
      n !== "none" && ($l(t, a, n, null, !1) ? l !== void 0 ? (n = t.stateNode, l.paired = n, n.paired = l, Ee.delete(a), ln(t, e.onShare)) : ln(t, e.onExit) : ta(t.child, !1)), Ee !== null && Br(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        qr(t), t = t.sibling;
    else
      Ee !== null && Br(t);
  }
  function Vd(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, a = da(e, t.stateNode);
        e = ma(e.default, e.update), t.flags &= -5, e !== "none" && $l(
          t,
          a,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && Vd(t);
      t = t.sibling;
    }
  }
  function Vr(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, ta(t.child, !1));
          }
          Vr(t);
        }
        t = t.sibling;
      }
  }
  function xu(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, ta(t.child, !1), Vr(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        xu(t), t = t.sibling;
    else Vr(t);
  }
  function Yd(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? ta(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && Yd(t), t = t.sibling;
  }
  function Yr(t, e, a, l, n, i, u) {
    for (var r = !1; e !== null; ) {
      if (e.tag === 5) {
        var f = e.stateNode;
        if (i !== null && ve < i.length) {
          var p = i[ve], S = bs(f);
          (p.view || S.view) && (r = !0);
          var E;
          if (E = (t.flags & 4) === 0)
            if (S.clip) E = !0;
            else {
              E = p.rect;
              var y = S.rect;
              E = E.y !== y.y || E.x !== y.x || E.height !== y.height || E.width !== y.width;
            }
          E && (t.flags |= 4), S.abs ? S = !p.abs : (p = p.rect, S = S.rect, S = p.height !== S.height || p.width !== S.width), S && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && B0(
          f,
          ve === 0 ? a : a + "_" + ve,
          n
        ), r && (t.flags & 4) !== 0 || (Pe === null && (Pe = []), Pe.push(
          f,
          ve === 0 ? l : l + "_" + ve,
          e.memoizedProps
        )), ve++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && u ? t.flags |= e.flags & 32 : Yr(
        t,
        e.child,
        a,
        l,
        n,
        i,
        u
      ) && (r = !0));
      e = e.sibling;
    }
    return r;
  }
  function Ld(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var a = t.memoizedProps, l = t.stateNode, n = da(a, l), i = ma(a.default, a.update), u;
        u = t.memoizedState, t.memoizedState = null, l = t;
        var r = t.child;
        ve = 0, n = Yr(
          l,
          r,
          n,
          n,
          i,
          u,
          !1
        ), (t.flags & 4) !== 0 && n && ln(t, a.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && Ld(t);
      t = t.sibling;
    }
  }
  var Wt = !1, St = !1, ea = !1, Lr = !1, Gd = typeof WeakSet == "function" ? WeakSet : Set, It = null, aa = !1, Jn = !1, wu = !1, Gr = !1;
  function q1(t, e, a) {
    if (t = t.containerInfo, ms = hn, t = Zo(t), jc(t)) {
      if ("selectionStart" in t)
        var l = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          l = (l = t.ownerDocument) && l.defaultView || window;
          var n = l.getSelection && l.getSelection();
          if (n && n.rangeCount !== 0) {
            l = n.anchorNode;
            var i = n.anchorOffset, u = n.focusNode;
            n = n.focusOffset;
            try {
              l.nodeType, u.nodeType;
            } catch {
              l = null;
              break t;
            }
            var r = 0, f = -1, p = -1, S = 0, E = 0, y = t, w = null;
            e: for (; ; ) {
              for (var U; y !== l || i !== 0 && y.nodeType !== 3 || (f = r + i), y !== u || n !== 0 && y.nodeType !== 3 || (p = r + n), y.nodeType === 3 && (r += y.nodeValue.length), (U = y.firstChild) !== null; )
                w = y, y = U;
              for (; ; ) {
                if (y === t) break e;
                if (w === l && ++S === i && (f = r), w === u && ++E === n && (p = r), (U = y.nextSibling) !== null) break;
                y = w, w = y.parentNode;
              }
              y = U;
            }
            l = f === -1 || p === -1 ? null : { start: f, end: p };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (hs = { focusedElem: t, selectionRange: l }, hn = !1, a = (a & 335544064) === a, It = e, e = a ? 9270 : 1024; It !== null; ) {
      if (t = It, a && (l = t.deletions, l !== null))
        for (i = 0; i < l.length; i++)
          a && qr(l[i]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        a && Ud(t), Su(a);
      else {
        if (t.tag === 22) {
          if (l = t.alternate, t.memoizedState !== null) {
            l !== null && l.memoizedState === null && a && qr(l), Su(a);
            continue;
          } else if (l !== null && l.memoizedState !== null) {
            a && Ud(t), Su(a);
            continue;
          }
        }
        l = t.child, (t.subtreeFlags & e) !== 0 && l !== null ? (l.return = t, It = l) : (a && Vd(t), Su(a));
      }
    }
    Ee = null;
  }
  function Su(t) {
    for (; It !== null; ) {
      var e = It, a = t, l = e.alternate, n = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && l !== null) {
            a = void 0, n = l.memoizedProps, l = l.memoizedState;
            var i = e.stateNode;
            try {
              var u = yl(
                e.type,
                n
              );
              a = i.getSnapshotBeforeUpdate(
                u,
                l
              ), i.__reactInternalSnapshotBeforeUpdate = a;
            } catch (r) {
              Tt(e, e.return, r);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (l = e.stateNode.containerInfo, a = l.nodeType, a === 9)
              ws(l);
            else if (a === 1)
              switch (l.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  ws(l);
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
          a && l !== null && (a = da(
            l.memoizedProps,
            l.stateNode
          ), n = e.memoizedProps, n = ma(n.default, n.update), n !== "none" && $l(
            l,
            a,
            n,
            l.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((n & 1024) !== 0) throw Error(o(163));
      }
      if (l = e.sibling, l !== null) {
        l.return = e.return, It = l;
        break;
      }
      It = e.return;
    }
  }
  function Qd(t, e, a) {
    var l = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        la(t, a), l & 4 && kn(5, a);
        break;
      case 1:
        if (la(t, a), l & 4)
          if (t = a.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (u) {
              Tt(a, a.return, u);
            }
          else {
            var n = yl(
              a.type,
              e.memoizedProps
            );
            e = e.memoizedState;
            try {
              t.componentDidUpdate(
                n,
                e,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (u) {
              Tt(
                a,
                a.return,
                u
              );
            }
          }
        l & 64 && Od(a), l & 512 && Ie(a, a.return);
        break;
      case 3:
        if (la(t, a), l & 64 && (t = a.updateQueue, t !== null)) {
          if (e = null, a.child !== null)
            switch (a.child.tag) {
              case 27:
              case 5:
                e = a.child.stateNode;
                break;
              case 1:
                e = a.child.stateNode;
            }
          try {
            xf(t, e);
          } catch (u) {
            Tt(a, a.return, u);
          }
        }
        break;
      case 27:
        e === null && l & 4 && Hd(a);
      case 26:
      case 5:
        la(t, a), e === null && l & 4 && Mr(a), l & 512 && Ie(a, a.return);
        break;
      case 12:
        la(t, a);
        break;
      case 31:
        la(t, a), l & 4 && Kd(t, a);
        break;
      case 13:
        la(t, a), l & 4 && Jd(t, a), l & 64 && (t = a.memoizedState, t !== null && (t = t.dehydrated, t !== null && (a = F1.bind(
          null,
          a
        ), Og(t, a))));
        break;
      case 22:
        if (l = a.memoizedState !== null || Wt, !l) {
          var i = e !== null && e.memoizedState !== null || St;
          e = Wt, n = St, Wt = l, (St = i) && !n ? (l = 2, (a.subtreeFlags & 8772) !== 0 && (l |= 1), Xe(
            t,
            a,
            l
          )) : la(t, a), Wt = e, St = n;
        }
        break;
      case 30:
        la(t, a), l & 512 && Ie(a, a.return);
        break;
      case 7:
        l & 512 && Ie(a, a.return);
      default:
        la(t, a);
    }
  }
  function Qr(t, e) {
    for (t = t.child; t !== null; )
      Xd(t, e), t = t.sibling;
  }
  function Xd(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var a = t.stateNode;
          if (e) {
            var l = a.style;
            typeof l.setProperty == "function" ? l.setProperty("display", "none", "important") : l.display = "none";
          } else {
            var n = t.stateNode, i = t.memoizedProps.style, u = i != null && i.hasOwnProperty("display") ? i.display : null;
            n.style.display = u == null || typeof u == "boolean" ? "" : ("" + u).trim();
          }
        } catch (f) {
          Tt(t, t.return, f);
        }
        Xr(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, pt = !0;
        } catch (f) {
          Tt(t, t.return, f);
        }
        break;
      case 18:
        try {
          var r = t.stateNode;
          e ? U0(r, !0) : U0(t.stateNode, !1);
        } catch (f) {
          Tt(t, t.return, f);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Qr(t, e);
        break;
      default:
        Qr(t, e);
    }
  }
  function Xr(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var a = t, l = e;
          switch (a.tag) {
            case 4:
              Xd(a, l);
              break t;
            case 22:
              a.memoizedState === null && Xr(a, l);
              break t;
            default:
              Xr(a, l);
          }
        }
        t = t.sibling;
      }
  }
  function Zd(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, Zd(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Ei(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Ut = null, ye = !1;
  function Ge(t, e, a) {
    for (a = a.child; a !== null; )
      kd(t, e, a), a = a.sibling;
  }
  function kd(t, e, a) {
    if (Se && typeof Se.onCommitFiberUnmount == "function")
      try {
        Se.onCommitFiberUnmount(yn, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        St || ne(a, e), Ge(
          t,
          e,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && !St && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        St || ne(a, e), Kn(a);
        var l = Ut, n = ye;
        Ka(a.type) && (Ut = a.stateNode, ye = !1), Ge(
          t,
          e,
          a
        ), F0(
          a.stateNode,
          a.type,
          a.memoizedProps
        ), Ut = l, ye = n;
        break;
      case 5:
        St || ne(a, e), Kn(a);
      case 6:
        if (a.tag === 6 && Kn(a), l = Ut, n = ye, Ut = null, Ge(
          t,
          e,
          a
        ), Ut = l, ye = n, Ut !== null)
          if (ye)
            try {
              (Ut.nodeType === 9 ? Ut.body : Ut.nodeName === "HTML" ? Ut.ownerDocument.body : Ut).removeChild(a.stateNode), pt = !0;
            } catch (i) {
              Tt(
                a,
                e,
                i
              );
            }
          else
            try {
              Ut.removeChild(a.stateNode), pt = !0;
            } catch (i) {
              Tt(
                a,
                e,
                i
              );
            }
        break;
      case 18:
        Ut !== null && (ye ? (t = Ut, H0(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          a.stateNode
        ), gn(t)) : H0(Ut, a.stateNode));
        break;
      case 4:
        l = Ut, n = ye, Ut = a.stateNode.containerInfo, ye = !0, Ge(
          t,
          e,
          a
        ), Ut = l, ye = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Ya(2, a, e), St || Ya(4, a, e), Ge(
          t,
          e,
          a
        );
        break;
      case 1:
        St || (ne(a, e), l = a.stateNode, typeof l.componentWillUnmount == "function" && Md(
          a,
          e,
          l
        )), Ge(
          t,
          e,
          a
        );
        break;
      case 21:
        Ge(
          t,
          e,
          a
        );
        break;
      case 22:
        St = (l = St) || a.memoizedState !== null, Ge(
          t,
          e,
          a
        ), St = l;
        break;
      case 30:
        ne(a, e), Ge(
          t,
          e,
          a
        );
        break;
      case 7:
        St || ne(a, e), Ge(
          t,
          e,
          a
        );
        break;
      default:
        Ge(
          t,
          e,
          a
        );
    }
  }
  function Kd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        gn(t);
      } catch (a) {
        Tt(e, e.return, a);
      }
    }
  }
  function Jd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        gn(t);
      } catch (a) {
        Tt(e, e.return, a);
      }
  }
  function V1(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new Gd()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new Gd()), e;
      default:
        throw Error(o(435, t.tag));
    }
  }
  function Nu(t, e) {
    var a = V1(t);
    e.forEach(function(l) {
      if (!a.has(l)) {
        a.add(l);
        var n = W1.bind(null, t, l);
        l.then(n, n);
      }
    });
  }
  function fe(t, e, a) {
    var l = e.deletions;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var i = l[n], u = t, r = e, f = r;
        t: for (; f !== null; ) {
          switch (f.tag) {
            case 27:
              if (Ka(f.type)) {
                Ut = f.stateNode, ye = !1;
                break t;
              }
              break;
            case 5:
              Ut = f.stateNode, ye = !1;
              break t;
            case 3:
            case 4:
              Ut = f.stateNode.containerInfo, ye = !0;
              break t;
          }
          f = f.return;
        }
        if (Ut === null) throw Error(o(160));
        kd(u, r, i), Ut = null, ye = !1, u = i.alternate, u !== null && (u.return = null), i.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        $d(e, t, a), e = e.sibling;
  }
  var Qe = null;
  function $d(t, e, a) {
    var l = t.alternate, n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (n & 4 && (l = t.updateQueue, l = l !== null ? l.events : null, l !== null))
          for (var i = 0; i < l.length; i++) {
            var u = l[i];
            u.ref.impl = u.nextImpl;
          }
        fe(e, t, a), de(t), n & 4 && (Ya(3, t, t.return), kn(3, t), Ya(5, t, t.return));
        break;
      case 1:
        fe(e, t, a), de(t), n & 512 && (St || l === null || ne(l, l.return)), n & 64 && Wt && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (a = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = a === null ? e : a.concat(e))));
        break;
      case 26:
        if (i = Qe, fe(e, t, a), de(t), n & 512 && (St || l === null || ne(l, l.return)), n & 4)
          if (n = l !== null ? l.memoizedState : null, a = t.memoizedState, l === null)
            if (a === null)
              if (t.stateNode === null)
                if (Wt)
                  t.stateNode = M0(
                    t.type,
                    t.memoizedProps,
                    e.containerInfo,
                    t
                  );
                else {
                  t: {
                    e = t.type, a = t.memoizedProps, n = i.ownerDocument || i;
                    e: switch (e) {
                      case "title":
                        l = n.getElementsByTagName("title")[0], (!l || l[xn] || l[te] || l.namespaceURI === "http://www.w3.org/2000/svg" || l.hasAttribute("itemprop")) && (l = n.createElement(e), n.head.insertBefore(
                          l,
                          n.querySelector("head > title")
                        )), ie(l, e, a), l[te] = t, $t(l), e = l;
                        break t;
                      case "link":
                        if (i = am(
                          "link",
                          "href",
                          n
                        ).get(e + (a.href || ""))) {
                          for (u = 0; u < i.length; u++)
                            if (l = i[u], l.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && l.getAttribute("rel") === (a.rel == null ? null : a.rel) && l.getAttribute("title") === (a.title == null ? null : a.title) && l.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                              i.splice(u, 1);
                              break e;
                            }
                        }
                        l = n.createElement(e), ie(l, e, a), n.head.appendChild(l);
                        break;
                      case "meta":
                        if (i = am(
                          "meta",
                          "content",
                          n
                        ).get(e + (a.content || ""))) {
                          for (u = 0; u < i.length; u++)
                            if (l = i[u], l.getAttribute("content") === (a.content == null ? null : "" + a.content) && l.getAttribute("name") === (a.name == null ? null : a.name) && l.getAttribute("property") === (a.property == null ? null : a.property) && l.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && l.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                              i.splice(u, 1);
                              break e;
                            }
                        }
                        l = n.createElement(e), ie(l, e, a), n.head.appendChild(l);
                        break;
                      default:
                        throw Error(o(468, e));
                    }
                    l[te] = t, $t(l), e = l;
                  }
                  t.stateNode = e;
                }
              else
                Wt || js(i, t.type, t.stateNode);
            else
              t.stateNode = em(
                i,
                a,
                t.memoizedProps
              );
          else
            n !== a ? (n === null ? (e = l.stateNode, e === null || St || e.parentNode.removeChild(e)) : n.count--, a === null ? Wt || js(i, t.type, t.stateNode) : em(i, a, t.memoizedProps)) : a === null && t.stateNode !== null && Dr(
              t,
              t.memoizedProps,
              l.memoizedProps
            );
        break;
      case 27:
        fe(e, t, a), de(t), n & 512 && (St || l === null || ne(l, l.return)), l !== null && n & 4 && Dr(
          t,
          t.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (i = ea, ea = !1, fe(e, t, a), ea = i, de(t), n & 512 && (St || l === null || ne(l, l.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Ol(e, ""), pt = !0;
          } catch (S) {
            Tt(t, t.return, S);
          }
        }
        n & 4 && t.stateNode != null && (e = t.memoizedProps, Dr(
          t,
          e,
          l !== null ? l.memoizedProps : e
        )), n & 1024 && (Lr = !0);
        break;
      case 6:
        if (fe(e, t, a), de(t), n & 4) {
          if (t.stateNode === null)
            throw Error(o(162));
          e = t.memoizedProps, a = t.stateNode;
          try {
            a.nodeValue = e, pt = !0;
          } catch (S) {
            Tt(t, t.return, S);
          }
        }
        break;
      case 3:
        if (pt = !1, qu = null, i = Qe, Qe = li(e.containerInfo), fe(e, t, a), Qe = i, de(t), n & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            gn(e.containerInfo);
          } catch (S) {
            Tt(t, t.return, S);
          }
        Lr && (Lr = !1, Fd(t)), pt = !1;
        break;
      case 4:
        n = ea, ea = Wt, l = go(), i = Qe, Qe = li(
          t.stateNode.containerInfo
        ), fe(e, t, a), de(t), Qe = i, pt && Jn && (wu = !0), pt = l, ea = n;
        break;
      case 12:
        fe(e, t, a), de(t);
        break;
      case 31:
        fe(e, t, a), de(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Nu(t, e)));
        break;
      case 13:
        fe(e, t, a), de(t), t.child.flags & 8192 && t.memoizedState !== null != (l !== null && l.memoizedState !== null) && (zu = we()), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Nu(t, e)));
        break;
      case 22:
        i = t.memoizedState !== null, u = l !== null && l.memoizedState !== null;
        var r = Wt, f = St, p = ea;
        Wt = r || i, ea = p || i, St = f || u, fe(e, t, a), St = f, ea = p, Wt = r, de(t), n & 8192 && (e = t.stateNode, e._visibility = i ? e._visibility & -2 : e._visibility | 1, !i || l === null || u || Wt || St || (e = u || St, a = Wt, l = St, Wt = i || Wt, St = e, La(t, 2), Wt = a, St = l), !i && ea || Qr(t, i)), n & 4 && (e = t.updateQueue, e !== null && (a = e.retryQueue, a !== null && (e.retryQueue = null, Nu(t, a))));
        break;
      case 19:
        fe(e, t, a), de(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Nu(t, e)));
        break;
      case 30:
        n & 512 && (St || l === null || ne(l, l.return)), n = go(), i = Jn, u = (a & 335544064) === a, r = t.memoizedProps, Jn = u && ma(
          r.default,
          r.update
        ) !== "none", fe(e, t, a), de(t), u && l !== null && pt && (t.flags |= 4), Jn = i, pt = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (St || l === null || ne(l, l.return)), l && l.stateNode !== null && (l.stateNode._fragmentFiber = t);
      default:
        fe(e, t, a), de(t);
    }
  }
  function de(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var a, l = t.return; l !== null; ) {
          if (Rd(l)) {
            a = l;
            break;
          }
          l = l.return;
        }
        l = null;
        for (var n = t.return; n !== null; ) {
          if (Or(n)) {
            var i = n.stateNode;
            l === null ? l = [i] : l.push(i);
          }
          if (Ar(n)) break;
          n = n.return;
        }
        var u = l;
        if (a == null) throw Error(o(160));
        switch (a.tag) {
          case 27:
            var r = a.stateNode, f = Rr(t);
            yu(
              t,
              f,
              r,
              u
            );
            break;
          case 5:
            var p = a.stateNode;
            a.flags & 32 && (Ol(p, ""), a.flags &= -33);
            var S = Rr(t);
            yu(
              t,
              S,
              p,
              u
            );
            break;
          case 3:
          case 4:
            var E = a.stateNode.containerInfo, y = Rr(t);
            Hr(
              t,
              y,
              E,
              u
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (w) {
        Tt(t, t.return, w);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function Fd(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        Fd(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, hn = !0, e.reset(), hn = !1), t = t.sibling;
      }
  }
  function Fl(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        Wd(e, t), e = e.sibling;
    else Ld(e);
  }
  function Wd(t, e) {
    var a = t.alternate;
    if (a === null) Ur(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (Gr = aa = !1, Bd(), Fl(e, t), !aa && !wu) {
            if (t = Pe, t !== null)
              for (var l = 0; l < t.length; l += 3) {
                a = t[l];
                var n = t[l + 1];
                q0(a, t[l + 2]), a = a.ownerDocument.documentElement, a !== null && a.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + n + ")"
                  }
                );
              }
            t = e.containerInfo, t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "" && (t.style.viewTransitionName = "none", t.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), t.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Gr = !0;
          }
          Pe = null;
          break;
        case 5:
          Fl(e, t);
          break;
        case 4:
          l = aa, aa = !1, Fl(e, t), aa && (wu = !0), aa = l;
          break;
        case 22:
          t.memoizedState === null && (a.memoizedState !== null ? Ur(t, !1) : Fl(e, t));
          break;
        case 30:
          l = aa, n = Bd(), aa = !1, Fl(e, t), aa && (t.flags |= 4);
          var i = t.memoizedProps, u = t.stateNode;
          e = da(i, u), u = da(a.memoizedProps, u);
          var r = ma(i.default, i.update);
          r === "none" ? e = !1 : (i = a.memoizedState, a.memoizedState = null, a = t.child, ve = 0, e = Yr(
            t,
            a,
            e,
            u,
            r,
            i,
            !0
          ), ve !== (i === null ? 0 : i.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (ln(
            t,
            t.memoizedProps.onUpdate
          ), Pe = n) : n !== null && (n.push.apply(n, Pe), Pe = n), aa = (t.flags & 32) !== 0 ? !0 : l;
          break;
        default:
          Fl(e, t);
      }
  }
  function la(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        Qd(t, e.alternate, e), e = e.sibling;
  }
  function La(t, e) {
    for (t = t.child; t !== null; ) {
      var a = t, l = e;
      switch (a.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ya(4, a, a.return), La(
            a,
            l
          );
          break;
        case 1:
          ne(a, a.return);
          var n = a.stateNode;
          typeof n.componentWillUnmount == "function" && Md(
            a,
            a.return,
            n
          ), La(
            a,
            l
          );
          break;
        case 27:
          (l & 2) !== 0 && F0(
            a.stateNode,
            a.type,
            a.memoizedProps
          );
        case 5:
          ne(a, a.return), a.tag !== 5 && a.tag !== 27 || Kn(a), La(
            a,
            l
          );
          break;
        case 6:
          Kn(a);
          break;
        case 26:
          ne(a, a.return), n = a.stateNode, a.memoizedState !== null || n === null || St || n.parentNode.removeChild(n), La(
            a,
            l
          );
          break;
        case 22:
          a.memoizedState === null && La(
            a,
            l
          );
          break;
        case 30:
          ne(a, a.return), La(
            a,
            l
          );
          break;
        case 7:
          ne(a, a.return);
        default:
          La(
            a,
            l
          );
      }
      t = t.sibling;
    }
  }
  function Xe(t, e, a) {
    for (a = (e.subtreeFlags & 8772) !== 0 ? a : a & -2, e = e.child; e !== null; ) {
      var l = e.alternate, n = t, i = e, u = i.flags, r = (a & 1) !== 0;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Xe(
            n,
            i,
            a
          ), kn(4, i);
          break;
        case 1:
          if (Xe(
            n,
            i,
            a
          ), l = i, n = l.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (S) {
              Tt(l, l.return, S);
            }
          if (l = i, n = l.updateQueue, n !== null) {
            var f = l.stateNode;
            try {
              var p = n.shared.hiddenCallbacks;
              if (p !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < p.length; n++)
                  pf(p[n], f);
            } catch (S) {
              Tt(l, l.return, S);
            }
          }
          r && u & 64 && Od(i), Ie(i, i.return);
          break;
        case 27:
          (a & 2) !== 0 && Hd(i);
        case 5:
          i.tag !== 5 && i.tag !== 27 || Dd(i), Xe(
            n,
            i,
            a
          ), r && l === null && u & 4 && Mr(i), Ie(i, i.return);
          break;
        case 6:
          Dd(i);
          break;
        case 26:
          f = i.stateNode, i.memoizedState !== null || f === null || Wt || js(
            li(f.ownerDocument),
            i.type,
            f
          ), Xe(
            n,
            i,
            a
          ), r && l === null && u & 4 && Mr(i), Ie(i, i.return);
          break;
        case 12:
          Xe(
            n,
            i,
            a
          );
          break;
        case 31:
          Xe(
            n,
            i,
            a
          ), r && u & 4 && Kd(n, i);
          break;
        case 13:
          Xe(
            n,
            i,
            a
          ), r && u & 4 && Jd(n, i);
          break;
        case 22:
          i.memoizedState === null && Xe(
            n,
            i,
            a
          ), Ie(i, i.return);
          break;
        case 30:
          Xe(
            n,
            i,
            a
          ), Ie(i, i.return);
          break;
        case 7:
          Ie(i, i.return);
        default:
          Xe(
            n,
            i,
            a
          );
      }
      e = e.sibling;
    }
  }
  function Zr(t, e) {
    var a = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== a && (t != null && t.refCount++, a != null && Dn(a));
  }
  function kr(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Dn(t));
  }
  function qe(t, e, a, l) {
    var n = (a & 335544064) === a;
    if (e.subtreeFlags & (n ? 10262 : 10256))
      for (e = e.child; e !== null; )
        Id(
          t,
          e,
          a,
          l
        ), e = e.sibling;
    else n && Yd(e);
  }
  function Id(t, e, a, l) {
    var n = (a & 335544064) === a;
    n && e.alternate === null && e.return !== null && e.return.alternate !== null && xu(e);
    var i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        qe(
          t,
          e,
          a,
          l
        ), i & 2048 && kn(9, e);
        break;
      case 1:
        qe(
          t,
          e,
          a,
          l
        );
        break;
      case 3:
        qe(
          t,
          e,
          a,
          l
        ), n && Gr && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), i & 2048 && (i = null, e.alternate !== null && (i = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== i && (e.refCount++, i != null && Dn(i)));
        break;
      case 12:
        if (i & 2048) {
          qe(
            t,
            e,
            a,
            l
          ), i = e.stateNode;
          try {
            var u = e.memoizedProps, r = u.id, f = u.onPostCommit;
            typeof f == "function" && f(
              r,
              e.alternate === null ? "mount" : "update",
              i.passiveEffectDuration,
              -0
            );
          } catch (p) {
            Tt(e, e.return, p);
          }
        } else
          qe(
            t,
            e,
            a,
            l
          );
        break;
      case 31:
        qe(
          t,
          e,
          a,
          l
        );
        break;
      case 13:
        qe(
          t,
          e,
          a,
          l
        );
        break;
      case 23:
        break;
      case 22:
        u = e.stateNode, r = e.alternate, e.memoizedState !== null ? (n && r !== null && r.memoizedState === null && xu(r), u._visibility & 2 ? qe(
          t,
          e,
          a,
          l
        ) : $n(
          t,
          e
        )) : (n && r !== null && r.memoizedState !== null && xu(e), u._visibility & 2 ? qe(
          t,
          e,
          a,
          l
        ) : (u._visibility |= 2, Wl(
          t,
          e,
          a,
          l,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), i & 2048 && Zr(r, e);
        break;
      case 24:
        qe(
          t,
          e,
          a,
          l
        ), i & 2048 && kr(e.alternate, e);
        break;
      case 30:
        n && (i = e.alternate, i !== null && (ta(i.child, !0), ta(e.child, !0))), qe(
          t,
          e,
          a,
          l
        );
        break;
      default:
        qe(
          t,
          e,
          a,
          l
        );
    }
  }
  function Wl(t, e, a, l, n) {
    for (n = n && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var i = t, u = e, r = a, f = l, p = u.flags;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Wl(
            i,
            u,
            r,
            f,
            n
          ), kn(8, u);
          break;
        case 23:
          break;
        case 22:
          var S = u.stateNode;
          u.memoizedState !== null ? S._visibility & 2 ? Wl(
            i,
            u,
            r,
            f,
            n
          ) : $n(
            i,
            u
          ) : (S._visibility |= 2, Wl(
            i,
            u,
            r,
            f,
            n
          )), n && p & 2048 && Zr(
            u.alternate,
            u
          );
          break;
        case 24:
          Wl(
            i,
            u,
            r,
            f,
            n
          ), n && p & 2048 && kr(u.alternate, u);
          break;
        default:
          Wl(
            i,
            u,
            r,
            f,
            n
          );
      }
      e = e.sibling;
    }
  }
  function $n(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var a = t, l = e, n = l.flags;
        switch (l.tag) {
          case 22:
            $n(a, l), n & 2048 && Zr(
              l.alternate,
              l
            );
            break;
          case 24:
            $n(a, l), n & 2048 && kr(l.alternate, l);
            break;
          default:
            $n(a, l);
        }
        e = e.sibling;
      }
  }
  var bl = 8192;
  function pl(t, e, a) {
    if (t.subtreeFlags & bl)
      for (t = t.child; t !== null; )
        Pd(
          t,
          e,
          a
        ), t = t.sibling;
  }
  function Pd(t, e, a) {
    switch (t.tag) {
      case 26:
        pl(
          t,
          e,
          a
        ), t.flags & bl && (t.memoizedState !== null ? Zg(
          a,
          Qe,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && um(a, t)));
        break;
      case 5:
        pl(
          t,
          e,
          a
        ), t.flags & bl && (t = t.stateNode, (e & 335544128) === e && um(a, t));
        break;
      case 3:
      case 4:
        var l = Qe;
        Qe = li(t.stateNode.containerInfo), pl(
          t,
          e,
          a
        ), Qe = l;
        break;
      case 22:
        t.memoizedState === null && (l = t.alternate, l !== null && l.memoizedState !== null ? (l = bl, bl = 16777216, pl(
          t,
          e,
          a
        ), bl = l) : pl(
          t,
          e,
          a
        ));
        break;
      case 30:
        if ((t.flags & bl) !== 0 && (l = t.memoizedProps.name, l != null && l !== "auto")) {
          var n = t.stateNode;
          n.paired = null, Ee === null && (Ee = /* @__PURE__ */ new Map()), Ee.set(l, n);
        }
        pl(
          t,
          e,
          a
        );
        break;
      default:
        pl(
          t,
          e,
          a
        );
    }
  }
  function t0(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function Fn(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var a = 0; a < e.length; a++) {
          var l = e[a];
          It = l, a0(
            l,
            t
          );
        }
      t0(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        e0(t), t = t.sibling;
  }
  function e0(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Fn(t), t.flags & 2048 && Ya(9, t, t.return);
        break;
      case 3:
        Fn(t);
        break;
      case 12:
        Fn(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, _u(t)) : Fn(t);
        break;
      default:
        Fn(t);
    }
  }
  function _u(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var a = 0; a < e.length; a++) {
          var l = e[a];
          It = l, a0(
            l,
            t
          );
        }
      t0(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          Ya(8, e, e.return), _u(e);
          break;
        case 22:
          a = e.stateNode, a._visibility & 2 && (a._visibility &= -3, _u(e));
          break;
        default:
          _u(e);
      }
      t = t.sibling;
    }
  }
  function a0(t, e) {
    for (; It !== null; ) {
      var a = It;
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          Ya(8, a, e);
          break;
        case 23:
        case 22:
          if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
            var l = a.memoizedState.cachePool.pool;
            l != null && l.refCount++;
          }
          break;
        case 24:
          Dn(a.memoizedState.cache);
      }
      if (l = a.child, l !== null) l.return = a, It = l;
      else
        t: for (a = t; It !== null; ) {
          l = It;
          var n = l.sibling, i = l.return;
          if (Zd(l), l === a) {
            It = null;
            break t;
          }
          if (n !== null) {
            n.return = i, It = n;
            break t;
          }
          It = i;
        }
    }
  }
  var Y1 = {
    getCacheForType: function(t) {
      var e = ee(Gt), a = e.data.get(t);
      return a === void 0 && (a = t(), e.data.set(t, a)), a;
    },
    cacheSignal: function() {
      return ee(Gt).controller.signal;
    }
  }, L1 = typeof WeakMap == "function" ? WeakMap : Map, wt = 0, At = null, ut = null, ot = 0, _t = 0, je = null, Ga = !1, Il = !1, Kr = !1, Sa = 0, Yt = 0, Qa = 0, xl = 0, Tu = 0, Ce = 0, Pl = 0, Wn = null, be = null, Jr = !1, zu = 0, l0 = 0, Eu = 1 / 0, ju = null, Xa = null, qt = 0, Ze = null, wl = null, na = 0, $r = 0, Fr = null, n0 = null, tn = null, en = null, an = null, In = 0, Cu = null;
  function Ae() {
    return (wt & 2) !== 0 && ot !== 0 ? ot & -ot : Y.T !== null ? us() : io();
  }
  function i0() {
    if (Ce === 0)
      if ((ot & 536870912) === 0 || nt) {
        var t = Ni;
        Ni <<= 1, (Ni & 3932160) === 0 && (Ni = 262144), Ce = t;
      } else Ce = 536870912;
    return t = ae.current, t !== null && (t.flags |= 32), Ce;
  }
  function ln(t, e) {
    if (e != null) {
      var a = t.stateNode, l = a.ref;
      l === null && (l = a.ref = V0(
        da(t.memoizedProps, a)
      )), en === null && (en = []), en.push(e.bind(null, l));
    }
  }
  function pe(t, e, a) {
    (t === At && (_t === 2 || _t === 9) || t.cancelPendingCommit !== null) && (nn(t, 0), Za(
      t,
      ot,
      Ce,
      !1
    )), pn(t, a), ((wt & 2) === 0 || t !== At) && (t === At && ((wt & 2) === 0 && (xl |= a), Yt === 4 && Za(
      t,
      ot,
      Ce,
      !1
    )), ia(t));
  }
  function u0(t, e, a) {
    if ((wt & 6) !== 0) throw Error(o(327));
    var l = !a && (e & 127) === 0 && (e & t.expiredLanes) === 0 || bn(t, e), n = l ? X1(t, e) : Ir(t, e, !0), i = l;
    do {
      if (n === 0) {
        Il && !l && Za(t, e, 0, !1);
        break;
      } else {
        if (a = t.current.alternate, i && !G1(a)) {
          n = Ir(t, e, !1), i = !1;
          continue;
        }
        if (n === 2) {
          if (i = e, t.errorRecoveryDisabledLanes & i)
            var u = 0;
          else
            u = t.pendingLanes & -536870913, u = u !== 0 ? u : u & 536870912 ? 536870912 : 0;
          if (u !== 0) {
            e = u;
            t: {
              var r = t;
              n = Wn;
              var f = r.current.memoizedState.isDehydrated;
              if (f && (nn(r, u).flags |= 256), u = Ir(
                r,
                u,
                !1
              ), u !== 2 && u !== 6) {
                if (Kr && !f) {
                  r.errorRecoveryDisabledLanes |= i, xl |= i, n = 4;
                  break t;
                }
                i = be, be = n, i !== null && (be === null ? be = i : be.push.apply(
                  be,
                  i
                ));
              }
              n = u;
            }
            if (i = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          nn(t, 0), Za(t, e, 0, !0);
          break;
        }
        t: {
          switch (l = t, i = n, i) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              Za(
                l,
                e,
                Ce,
                !Ga
              );
              break t;
            case 2:
              be = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((e & 62914560) === e && (n = zu + 300 - we(), 10 < n)) {
            if (Za(
              l,
              e,
              Ce,
              !Ga
            ), Ti(l, 0, !0) !== 0) break t;
            na = e, l.timeoutHandle = ys(
              c0.bind(
                null,
                l,
                a,
                be,
                ju,
                Jr,
                e,
                Ce,
                xl,
                Pl,
                Ga,
                i,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break t;
          }
          c0(
            l,
            a,
            be,
            ju,
            Jr,
            e,
            Ce,
            xl,
            Pl,
            Ga,
            i,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    ia(t);
  }
  function c0(t, e, a, l, n, i, u, r, f, p, S, E, y, w) {
    t.timeoutHandle = -1;
    var U = e.subtreeFlags, V = (i & 335544064) === i;
    if (E = null, (V || U & 8192 || (U & 16785408) === 16785408) && (E = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: $e
    }, Ee = null, Pd(
      e,
      i,
      E
    ), V && (U = E, V = t.containerInfo, V = (V.nodeType === 9 ? V : V.ownerDocument).__reactViewTransition, V != null && (U.count++, U.waitingForViewTransition = !0, U = ui.bind(U), V.finished.then(U, U))), U = (i & 62914560) === i ? zu - we() : (i & 4194048) === i ? l0 - we() : 0, U = kg(
      E,
      U
    ), U !== null)) {
      na = i, t.cancelPendingCommit = U(
        g0.bind(
          null,
          t,
          e,
          i,
          a,
          l,
          n,
          u,
          r,
          f,
          p,
          S,
          E,
          null,
          y,
          w
        )
      ), Za(t, i, u, !p);
      return;
    }
    g0(
      t,
      e,
      i,
      a,
      l,
      n,
      u,
      r,
      f,
      p,
      S,
      E
    );
  }
  function G1(t) {
    for (var e = t; ; ) {
      var a = e.tag;
      if ((a === 0 || a === 11 || a === 15) && e.flags & 16384 && (a = e.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var l = 0; l < a.length; l++) {
          var n = a[l], i = n.getSnapshot;
          n = n.value;
          try {
            if (!Te(i(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (a = e.child, e.subtreeFlags & 16384 && a !== null)
        a.return = e, e = a;
      else {
        if (e === t) break;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    }
    return !0;
  }
  function Za(t, e, a, l) {
    e = to(t, e), e &= ~Tu, e &= ~xl, t.suspendedLanes |= e, t.pingedLanes &= ~e, l && (t.warmLanes |= e), l = t.expirationTimes;
    for (var n = e; 0 < n; ) {
      var i = 31 - Ne(n), u = 1 << i;
      l[i] = -1, n &= ~u;
    }
    a !== 0 && ao(t, a, e);
  }
  function Au() {
    return (wt & 6) === 0 ? (Pn(0), !1) : !0;
  }
  function Wr() {
    if (ut !== null) {
      if (_t === 0)
        var t = ut.return;
      else
        t = ut, va = rl = null, ir(t), Xl = null, Un = 0, t = ut;
      for (; t !== null; )
        Ad(t.alternate, t), t = t.return;
      ut = null;
    }
  }
  function nn(t, e) {
    var a = t.timeoutHandle;
    return a !== -1 && (t.timeoutHandle = -1, dg(a)), a = t.cancelPendingCommit, a !== null && (t.cancelPendingCommit = null, a()), na = 0, Wr(), At = t, ut = a = ha(t.current, null), ot = e, _t = 0, je = null, Ga = !1, Il = bn(t, e), Kr = !1, Pl = Ce = Tu = xl = Qa = Yt = 0, be = Wn = null, Jr = !1, Sa = to(t, e), qi(), a;
  }
  function r0(t, e) {
    et = null, Y.H = su, e === Ql || e === $i ? (e = gf(), _t = 3) : e === kc ? (e = gf(), _t = 4) : _t = e === xr ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, je = e, ut === null && (Yt = 1, ou(
      t,
      Re(e, t.current)
    ));
  }
  function s0() {
    var t = ae.current;
    return t === null ? !0 : (ot & 4194048) === ot ? ce === null : (ot & 62914560) === ot || (ot & 536870912) !== 0 ? t === ce : !1;
  }
  function o0() {
    var t = Y.H;
    return Y.H = su, t === null ? su : t;
  }
  function f0() {
    var t = Y.A;
    return Y.A = Y1, t;
  }
  function Ou() {
    Yt = 4, Ga || (ot & 4194048) !== ot && ae.current !== null || (Il = !0), (Qa & 134217727) === 0 && (xl & 134217727) === 0 || At === null || Za(
      At,
      ot,
      Ce,
      !1
    );
  }
  function Ir(t, e, a) {
    var l = wt;
    wt |= 2;
    var n = o0(), i = f0();
    (At !== t || ot !== e) && (ju = null, nn(t, e)), e = !1;
    var u = Yt;
    t: do
      try {
        if (_t !== 0 && ut !== null) {
          var r = ut, f = je;
          switch (_t) {
            case 8:
              Wr(), u = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              ae.current === null && (e = !0);
              var p = _t;
              if (_t = 0, je = null, un(t, r, f, p), a && Il) {
                u = 0;
                break t;
              }
              break;
            default:
              p = _t, _t = 0, je = null, un(t, r, f, p);
          }
        }
        Q1(), u = Yt;
        break;
      } catch (S) {
        r0(t, S);
      }
    while (!0);
    return e && t.shellSuspendCounter++, va = rl = null, wt = l, Y.H = n, Y.A = i, ut === null && (At = null, ot = 0, qi()), u;
  }
  function Q1() {
    for (; ut !== null; ) d0(ut);
  }
  function X1(t, e) {
    var a = wt;
    wt |= 2;
    var l = o0(), n = f0();
    At !== t || ot !== e ? (ju = null, Eu = we() + 500, nn(t, e)) : Il = bn(
      t,
      e
    );
    t: do
      try {
        if (_t !== 0 && ut !== null) {
          e = ut;
          var i = je;
          e: switch (_t) {
            case 1:
              _t = 0, je = null, un(t, e, i, 1);
              break;
            case 2:
            case 9:
              if (mf(i)) {
                _t = 0, je = null, m0(e);
                break;
              }
              e = function() {
                _t !== 2 && _t !== 9 || At !== t || (_t = 7), ia(t);
              }, i.then(e, e);
              break t;
            case 3:
              _t = 7;
              break t;
            case 4:
              _t = 5;
              break t;
            case 7:
              mf(i) ? (_t = 0, je = null, m0(e)) : (_t = 0, je = null, un(t, e, i, 7));
              break;
            case 5:
              var u = null;
              switch (ut.tag) {
                case 26:
                  u = ut.memoizedState;
                case 5:
                case 27:
                  var r = ut;
                  if (u ? nm(u) : r.stateNode.complete) {
                    _t = 0, je = null;
                    var f = r.sibling;
                    if (f !== null) ut = f;
                    else {
                      var p = r.return;
                      p !== null ? (ut = p, Mu(p)) : ut = null;
                    }
                    break e;
                  }
              }
              _t = 0, je = null, un(t, e, i, 5);
              break;
            case 6:
              _t = 0, je = null, un(t, e, i, 6);
              break;
            case 8:
              Wr(), Yt = 6;
              break t;
            default:
              throw Error(o(462));
          }
        }
        Z1();
        break;
      } catch (S) {
        r0(t, S);
      }
    while (!0);
    return va = rl = null, Y.H = l, Y.A = n, wt = a, ut !== null ? 0 : (At = null, ot = 0, qi(), Yt);
  }
  function Z1() {
    for (; ut !== null && !rh(); )
      d0(ut);
  }
  function d0(t) {
    var e = jd(t.alternate, t, Sa);
    t.memoizedProps = t.pendingProps, e === null ? Mu(t) : ut = e;
  }
  function m0(t) {
    var e = t, a = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = wd(
          a,
          e,
          e.pendingProps,
          e.type,
          void 0,
          ot
        );
        break;
      case 11:
        e = wd(
          a,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          ot
        );
        break;
      case 5:
        ir(e);
        var l = e;
        l === Ft && (nt ? (Xi(l), l.tag === 5 && l.stateNode != null && (Dt = l.stateNode)) : (Xi(l), nt = !0));
      default:
        Ad(a, e), e = ut = ef(e, Sa), e = jd(a, e, Sa);
    }
    t.memoizedProps = t.pendingProps, e === null ? Mu(t) : ut = e;
  }
  function un(t, e, a, l) {
    va = rl = null, ir(e), Xl = null, Un = 0;
    var n = e.return;
    try {
      if (M1(
        t,
        n,
        e,
        a,
        ot
      )) {
        Yt = 1, ou(
          t,
          Re(a, t.current)
        ), ut = null;
        return;
      }
    } catch (i) {
      if (n !== null) throw ut = n, i;
      Yt = 1, ou(
        t,
        Re(a, t.current)
      ), ut = null;
      return;
    }
    e.flags & 32768 ? (nt || l === 1 ? t = !0 : Il || (ot & 536870912) !== 0 ? t = !1 : (Ga = t = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = ae.current, l !== null && l.tag === 13 && (l.flags |= 16384))), h0(e, t)) : Mu(e);
  }
  function Mu(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        h0(
          e,
          Ga
        );
        return;
      }
      t = e.return;
      var a = U1(
        e.alternate,
        e,
        Sa
      );
      if (a !== null) {
        ut = a;
        return;
      }
      if (e = e.sibling, e !== null) {
        ut = e;
        return;
      }
      ut = e = t;
    } while (e !== null);
    Yt === 0 && (Yt = 5);
  }
  function h0(t, e) {
    do {
      var a = B1(t.alternate, t);
      if (a !== null) {
        a.flags &= 32767, ut = a;
        return;
      }
      if (a = t.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !e && (t = t.sibling, t !== null)) {
        ut = t;
        return;
      }
      ut = t = a;
    } while (t !== null);
    Yt = 6, ut = null;
  }
  function g0(t, e, a, l, n, i, u, r, f, p, S, E) {
    t.cancelPendingCommit = null;
    do
      Du();
    while (qt !== 0);
    if ((wt & 6) !== 0) throw Error(o(327));
    if (e !== null) {
      if (e === t.current) throw Error(o(177));
      t === At && (ut = At = null, ot = 0), wl = e, Ze = t, na = a, Fr = n, n0 = l, k1(
        t,
        e,
        a,
        u,
        r,
        f,
        E
      );
    }
  }
  function k1(t, e, a, l, n, i, u) {
    var r = e.lanes | e.childLanes;
    if ($r = r, r |= Dc, bh(
      t,
      a,
      r,
      l,
      n,
      i
    ), en = null, (a & 335544064) === a ? (an = x1(t), l = 10262) : (an = null, l = 10256), (e.subtreeFlags & l) !== 0 || (e.flags & l) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, I1(wi, function() {
      return as(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), bu = !1, l = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || l) {
      l = Y.T, Y.T = null, n = I.p, I.p = 2, i = wt, wt |= 4;
      try {
        q1(t, e, a);
      } finally {
        wt = i, I.p = n, Y.T = l;
      }
    }
    qt = 1, bu ? tn = bg(
      u,
      t.containerInfo,
      an,
      Pr,
      ts,
      J1,
      es,
      as,
      K1
    ) : (Pr(), ts(), es());
  }
  function K1(t) {
    if (qt !== 0) {
      var e = Ze.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function J1() {
    qt === 3 && (qt = 0, Wd(wl, Ze), qt = 4);
  }
  function Pr() {
    if (qt === 1) {
      qt = 0;
      var t = Ze, e = wl, a = na, l = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || l) {
        l = Y.T, Y.T = null;
        var n = I.p;
        I.p = 2;
        var i = wt;
        wt |= 4;
        try {
          Jn = wu = !1, $d(e, t, a), a = hs;
          var u = Zo(t.containerInfo), r = a.focusedElem, f = a.selectionRange;
          if (u !== r && r && r.ownerDocument && Xo(
            r.ownerDocument.documentElement,
            r
          )) {
            if (f !== null && jc(r)) {
              var p = f.start, S = f.end;
              if (S === void 0 && (S = p), "selectionStart" in r)
                r.selectionStart = p, r.selectionEnd = Math.min(
                  S,
                  r.value.length
                );
              else {
                var E = r.ownerDocument || document, y = E && E.defaultView || window;
                if (y.getSelection) {
                  var w = y.getSelection(), U = r.textContent.length, V = Math.min(f.start, U), at = f.end === void 0 ? V : Math.min(f.end, U);
                  !w.extend && V > at && (u = at, at = V, V = u);
                  var b = Qo(
                    r,
                    V
                  ), h = Qo(
                    r,
                    at
                  );
                  if (b && h && (w.rangeCount !== 1 || w.anchorNode !== b.node || w.anchorOffset !== b.offset || w.focusNode !== h.node || w.focusOffset !== h.offset)) {
                    var x = E.createRange();
                    x.setStart(b.node, b.offset), w.removeAllRanges(), V > at ? (w.addRange(x), w.extend(h.node, h.offset)) : (x.setEnd(h.node, h.offset), w.addRange(x));
                  }
                }
              }
            }
            for (E = [], w = r; w = w.parentNode; )
              w.nodeType === 1 && E.push({
                element: w,
                left: w.scrollLeft,
                top: w.scrollTop
              });
            for (typeof r.focus == "function" && r.focus(), r = 0; r < E.length; r++) {
              var z = E[r];
              z.element.scrollLeft = z.left, z.element.scrollTop = z.top;
            }
          }
          hn = !!ms, hs = ms = null;
        } finally {
          wt = i, I.p = n, Y.T = l;
        }
      }
      t.current = e, qt = 2;
    }
  }
  function ts() {
    if (qt === 2) {
      qt = 0;
      var t = Ze, e = wl, a = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || a) {
        a = Y.T, Y.T = null;
        var l = I.p;
        I.p = 2;
        var n = wt;
        wt |= 4;
        try {
          Qd(t, e.alternate, e);
        } finally {
          wt = n, I.p = l, Y.T = a;
        }
      }
      qt = 3;
    }
  }
  function es() {
    if (qt === 4 || qt === 3) {
      qt = 0;
      var t = tn;
      tn = null, sh();
      var e = Ze, a = wl, l = na, n = n0, i = (l & 335544064) === l ? 10262 : 10256;
      if ((a.subtreeFlags & i) !== 0 || (a.flags & i) !== 0 ? qt = 5 : (qt = 0, wl = Ze = null, v0(e, e.pendingLanes)), i = e.pendingLanes, i === 0 && (Xa = null), oc(l), a = a.stateNode, Se && typeof Se.onCommitFiberRoot == "function")
        try {
          Se.onCommitFiberRoot(
            yn,
            a,
            void 0,
            (a.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        a = Y.T, i = I.p, I.p = 2, Y.T = null;
        try {
          for (var u = e.onRecoverableError, r = 0; r < n.length; r++) {
            var f = n[r];
            u(f.value, {
              componentStack: f.stack
            });
          }
        } finally {
          Y.T = a, I.p = i;
        }
      }
      if (n = en, u = an, an = null, n !== null && (en = null, u === null && (u = []), t !== null))
        for (f = 0; f < n.length; f++)
          a = (0, n[f])(
            u
          ), a !== void 0 && t.finished.finally(a);
      (na & 3) !== 0 && Du(), ia(e), i = e.pendingLanes, (l & 261930) !== 0 && (i & 42) !== 0 ? e === Cu ? In++ : (In = 0, Cu = e) : (In = 0, Cu = null), Pn(0);
    }
  }
  function v0(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Dn(e)));
  }
  function Du() {
    return tn !== null && (tn.skipTransition(), tn = null), Pr(), ts(), es(), as();
  }
  function as() {
    if (qt !== 5) return !1;
    var t = Ze, e = $r;
    $r = 0;
    var a = oc(na), l = Y.T, n = I.p;
    try {
      I.p = 32 > a ? 32 : a, Y.T = null, a = Fr, Fr = null;
      var i = Ze, u = na;
      if (qt = 0, wl = Ze = null, na = 0, (wt & 6) !== 0) throw Error(o(331));
      var r = wt;
      if (wt |= 4, e0(i.current), Id(
        i,
        i.current,
        u,
        a
      ), wt = r, Pn(0, !1), Se && typeof Se.onPostCommitFiberRoot == "function")
        try {
          Se.onPostCommitFiberRoot(yn, i);
        } catch {
        }
      return !0;
    } finally {
      I.p = n, Y.T = l, v0(t, e);
    }
  }
  function y0(t, e, a) {
    e = Re(a, e), e = pr(t.stateNode, e, 2), t = Ua(t, e, 2), t !== null && (pn(t, 2), ia(t));
  }
  function Tt(t, e, a) {
    if (t.tag === 3)
      y0(t, t, a);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          y0(
            e,
            t,
            a
          );
          break;
        } else if (e.tag === 1) {
          var l = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Xa === null || !Xa.has(l))) {
            t = Re(a, t), a = md(2), l = Ua(e, a, 2), l !== null && (hd(
              a,
              l,
              e,
              t
            ), pn(l, 2), ia(l));
            break;
          }
        }
        e = e.return;
      }
  }
  function ls(t, e, a) {
    var l = t.pingCache;
    if (l === null) {
      l = t.pingCache = new L1();
      var n = /* @__PURE__ */ new Set();
      l.set(e, n);
    } else
      n = l.get(e), n === void 0 && (n = /* @__PURE__ */ new Set(), l.set(e, n));
    n.has(a) || (Kr = !0, n.add(a), t = $1.bind(null, t, e, a), e.then(t, t));
  }
  function $1(t, e, a) {
    var l = t.pingCache;
    l !== null && l.delete(e), t.pingedLanes |= t.suspendedLanes & a, t.warmLanes &= ~a, At === t && (ot & a) === a && ((Yt === 4 || Yt === 3 && (ot & 62914560) === ot && 300 > we() - zu) && (wt & 2) === 0 ? nn(t, 0) : Tu |= a, Pl === ot && (Pl = 0)), ia(t);
  }
  function b0(t, e) {
    e === 0 && (e = eo()), t = il(t, e), t !== null && (pn(t, e), ia(t));
  }
  function F1(t) {
    var e = t.memoizedState, a = 0;
    e !== null && (a = e.retryLane), b0(t, a);
  }
  function W1(t, e) {
    var a = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var l = t.stateNode, n = t.memoizedState;
        n !== null && (a = n.retryLane);
        break;
      case 19:
        l = t.stateNode;
        break;
      case 22:
        l = t.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    l !== null && l.delete(e), b0(t, a);
  }
  function I1(t, e) {
    return uc(t, e);
  }
  var cn = null, rn = null, ns = !1, Ru = !1, is = !1, ka = 0;
  function ia(t) {
    t !== rn && t.next === null && (rn === null ? cn = rn = t : rn = rn.next = t), Ru = !0, ns || (ns = !0, tg());
  }
  function Pn(t, e) {
    if (!is && Ru) {
      is = !0;
      do
        for (var a = !1, l = cn; l !== null; ) {
          if (t !== 0) {
            var n = l.pendingLanes;
            if (n === 0) var i = 0;
            else {
              var u = l.suspendedLanes, r = l.pingedLanes;
              i = (1 << 31 - Ne(42 | t) + 1) - 1, i &= n & ~(u & ~r), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (a = !0, S0(l, i));
          } else
            i = ot, i = Ti(
              l,
              l === At ? i : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (i & 3) === 0 || bn(l, i) || (a = !0, S0(l, i));
          l = l.next;
        }
      while (a);
      is = !1;
    }
  }
  function P1() {
    p0();
  }
  function p0() {
    Ru = ns = !1;
    var t = 0;
    ka !== 0 && fg() && (t = ka);
    for (var e = we(), a = null, l = cn; l !== null; ) {
      var n = l.next, i = x0(l, e);
      i === 0 ? (l.next = null, a === null ? cn = n : a.next = n, n === null && (rn = a)) : (a = l, (t !== 0 || (i & 3) !== 0) && (Ru = !0)), l = n;
    }
    qt !== 0 && qt !== 5 || Pn(t), ka !== 0 && (ka = 0);
  }
  function x0(t, e) {
    for (var a = t.suspendedLanes, l = t.pingedLanes, n = t.expirationTimes, i = t.pendingLanes & -62914561; 0 < i; ) {
      var u = 31 - Ne(i), r = 1 << u, f = n[u];
      f === -1 ? ((r & a) === 0 || (r & l) !== 0) && (n[u] = yh(r, e)) : f <= e && (t.expiredLanes |= r), i &= ~r;
    }
    if (e = At, a = ot, a = Ti(
      t,
      t === e ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), l = t.callbackNode, a === 0 || t === e && (_t === 2 || _t === 9) || t.cancelPendingCommit !== null)
      return l !== null && l !== null && cc(l), t.callbackNode = null, t.callbackPriority = 0;
    if ((a & 3) === 0 || bn(t, a)) {
      if (e = a & -a, e === t.callbackPriority) return e;
      switch (l !== null && cc(l), oc(a)) {
        case 2:
        case 8:
          a = Is;
          break;
        case 32:
          a = wi;
          break;
        case 268435456:
          a = Ps;
          break;
        default:
          a = wi;
      }
      return l = w0.bind(null, t), a = uc(a, l), t.callbackPriority = e, t.callbackNode = a, e;
    }
    return l !== null && l !== null && cc(l), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function w0(t, e) {
    if (qt !== 0 && qt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var a = t.callbackNode;
    if (Du() && t.callbackNode !== a)
      return null;
    var l = ot;
    return l = Ti(
      t,
      t === At ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), l === 0 ? null : (u0(t, l, e), x0(t, we()), t.callbackNode != null && t.callbackNode === a ? w0.bind(null, t) : null);
  }
  function S0(t, e) {
    if (Du()) return null;
    u0(t, e, !0);
  }
  function tg() {
    mg(function() {
      (wt & 6) !== 0 ? uc(
        Ws,
        P1
      ) : p0();
    });
  }
  function us() {
    if (ka === 0) {
      var t = fl;
      t === 0 && (t = Si, Si <<= 1, (Si & 261888) === 0 && (Si = 256)), ka = t;
    }
    return ka;
  }
  function N0(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Ai(t);
  }
  function eg(t, e, a, l, n) {
    if (e === "submit" && a && a.stateNode === n) {
      var i = N0(
        (n[he] || null).action
      ), u = l.submitter;
      u && (e = (e = u[he] || null) ? N0(e.formAction) : u.getAttribute("formAction"), e !== null && (i = e, u = null));
      var r = new Ri(
        "action",
        "action",
        null,
        l,
        n
      );
      t.push({
        event: r,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (l.defaultPrevented) {
                if (ka !== 0) {
                  var f = new FormData(n, u);
                  hr(
                    a,
                    {
                      pending: !0,
                      data: f,
                      method: n.method,
                      action: i
                    },
                    null,
                    f
                  );
                }
              } else
                typeof i == "function" && (r.preventDefault(), f = new FormData(n, u), hr(
                  a,
                  {
                    pending: !0,
                    data: f,
                    method: n.method,
                    action: i
                  },
                  i,
                  f
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var cs = 0; cs < Mc.length; cs++) {
    var rs = Mc[cs], ag = rs.toLowerCase(), lg = rs[0].toUpperCase() + rs.slice(1);
    Le(
      ag,
      "on" + lg
    );
  }
  Le(Jo, "onAnimationEnd"), Le($o, "onAnimationIteration"), Le(Fo, "onAnimationStart"), Le("dblclick", "onDoubleClick"), Le("focusin", "onFocus"), Le("focusout", "onBlur"), Le(d1, "onTransitionRun"), Le(m1, "onTransitionStart"), Le(h1, "onTransitionCancel"), Le(Wo, "onTransitionEnd"), Cl("onMouseEnter", ["mouseout", "mouseover"]), Cl("onMouseLeave", ["mouseout", "mouseover"]), Cl("onPointerEnter", ["pointerout", "pointerover"]), Cl("onPointerLeave", ["pointerout", "pointerover"]), al(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), al(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), al("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), al(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), al(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), al(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var ti = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), ng = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ti)
  );
  function _0(t, e) {
    e = (e & 4) !== 0;
    for (var a = 0; a < t.length; a++) {
      var l = t[a], n = l.event;
      l = l.listeners;
      t: {
        var i = void 0;
        if (e)
          for (var u = l.length - 1; 0 <= u; u--) {
            var r = l[u], f = r.instance, p = r.currentTarget;
            if (r = r.listener, f !== i && n.isPropagationStopped())
              break t;
            i = r, n.currentTarget = p;
            try {
              i(n);
            } catch (S) {
              Bi(S);
            }
            n.currentTarget = null, i = f;
          }
        else
          for (u = 0; u < l.length; u++) {
            if (r = l[u], f = r.instance, p = r.currentTarget, r = r.listener, f !== i && n.isPropagationStopped())
              break t;
            i = r, n.currentTarget = p;
            try {
              i(n);
            } catch (S) {
              Bi(S);
            }
            n.currentTarget = null, i = f;
          }
      }
    }
  }
  function ct(t, e) {
    var a = e[co];
    a === void 0 && (a = e[co] = /* @__PURE__ */ new Set());
    var l = t + "__bubble";
    a.has(l) || (T0(e, t, 2, !1), a.add(l));
  }
  function ss(t, e, a) {
    var l = 0;
    e && (l |= 4), T0(
      a,
      t,
      l,
      e
    );
  }
  var Hu = "_reactListening" + Math.random().toString(36).slice(2);
  function os(t) {
    if (!t[Hu]) {
      t[Hu] = !0, oo.forEach(function(a) {
        a !== "selectionchange" && (ng.has(a) || ss(a, !1, t), ss(a, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Hu] || (e[Hu] = !0, ss("selectionchange", !1, e));
    }
  }
  function T0(t, e, a, l) {
    switch (hm(e)) {
      case 2:
        var n = Fg;
        break;
      case 8:
        n = Wg;
        break;
      default:
        n = As;
    }
    a = n.bind(
      null,
      e,
      a,
      t
    ), n = void 0, !bc || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (n = !0), l ? n !== void 0 ? t.addEventListener(e, a, {
      capture: !0,
      passive: n
    }) : t.addEventListener(e, a, !0) : n !== void 0 ? t.addEventListener(e, a, {
      passive: n
    }) : t.addEventListener(e, a, !1);
  }
  function fs(t, e, a, l, n) {
    var i = l;
    if ((e & 1) === 0 && (e & 2) === 0 && l !== null)
      t: for (; ; ) {
        if (l === null) return;
        var u = l.tag;
        if (u === 3 || u === 4) {
          var r = l.stateNode.containerInfo;
          if (r === n) break;
          if (u === 4)
            for (u = l.return; u !== null; ) {
              var f = u.tag;
              if ((f === 3 || f === 4) && u.stateNode.containerInfo === n)
                return;
              u = u.return;
            }
          for (; r !== null; ) {
            if (u = el(r), u === null) return;
            if (f = u.tag, f === 5 || f === 6 || f === 26 || f === 27) {
              l = i = u;
              continue t;
            }
            r = r.parentNode;
          }
        }
        l = l.return;
      }
    _o(function() {
      var p = i, S = vc(a), E = [];
      t: {
        var y = Io.get(t);
        if (y !== void 0) {
          var w = Ri, U = t;
          switch (t) {
            case "keypress":
              if (Mi(a) === 0) break t;
            case "keydown":
            case "keyup":
              w = Gh;
              break;
            case "focusin":
              U = "focus", w = Sc;
              break;
            case "focusout":
              U = "blur", w = Sc;
              break;
            case "beforeblur":
            case "afterblur":
              w = Sc;
              break;
            case "click":
              if (a.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              w = Eo;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              w = Ah;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              w = Kh;
              break;
            case Jo:
            case $o:
            case Fo:
              w = Dh;
              break;
            case Wo:
              w = $h;
              break;
            case "scroll":
            case "scrollend":
              w = jh;
              break;
            case "wheel":
              w = Wh;
              break;
            case "copy":
            case "cut":
            case "paste":
              w = Hh;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              w = Co;
              break;
            case "submit":
              w = Zh;
              break;
            case "toggle":
            case "beforetoggle":
              w = Ph;
          }
          var V = (e & 4) !== 0, at = !V && (t === "scroll" || t === "scrollend"), b = V ? y !== null ? y + "Capture" : null : y;
          V = [];
          for (var h = p, x; h !== null; ) {
            var z = h;
            if (x = z.stateNode, z = z.tag, z !== 5 && z !== 26 && z !== 27 || x === null || b === null || (z = Sn(h, b), z != null && V.push(
              ei(h, z, x)
            )), at) break;
            h = h.return;
          }
          0 < V.length && (y = new w(
            y,
            U,
            null,
            a,
            S
          ), E.push({ event: y, listeners: V }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (w = t === "mouseover" || t === "pointerover", y = t === "mouseout" || t === "pointerout", w && a !== gc && (U = a.relatedTarget || a.fromElement) && (el(U) || U[zl]))
            break t;
          (y || w) && (U = S.window === S ? S : (w = S.ownerDocument) ? w.defaultView || w.parentWindow : window, y ? (w = a.relatedTarget || a.toElement, y = p, w = w ? el(w) : null, w !== null && (at = N(w), V = w.tag, w !== at || V !== 5 && V !== 27 && V !== 6) && (w = null)) : (y = null, w = p), y !== w && (V = Eo, z = "onMouseLeave", b = "onMouseEnter", h = "mouse", (t === "pointerout" || t === "pointerover") && (V = Co, z = "onPointerLeave", b = "onPointerEnter", h = "pointer"), at = y == null ? U : wn(y), x = w == null ? U : wn(w), U = new V(
            z,
            h + "leave",
            y,
            a,
            S
          ), U.target = at, U.relatedTarget = x, z = null, el(S) === p && (V = new V(
            b,
            h + "enter",
            w,
            a,
            S
          ), V.target = x, V.relatedTarget = at, z = V), at = z, V = y && w ? Ht(
            y,
            w,
            ig
          ) : null, y !== null && z0(
            E,
            U,
            y,
            V,
            !1
          ), w !== null && at !== null && z0(
            E,
            at,
            w,
            V,
            !0
          )));
        }
        t: {
          if (y = p ? wn(p) : window, w = y.nodeName && y.nodeName.toLowerCase(), w === "select" || w === "input" && y.type === "file")
            var q = Bo;
          else if (Ho(y))
            if (qo)
              q = s1;
            else {
              q = c1;
              var ft = u1;
            }
          else
            w = y.nodeName, !w || w.toLowerCase() !== "input" || y.type !== "checkbox" && y.type !== "radio" ? p && hc(p.elementType) && (q = Bo) : q = r1;
          if (q && (q = q(t, p))) {
            Uo(
              E,
              q,
              a,
              S
            );
            break t;
          }
          ft && ft(t, y, p);
        }
        switch (ft = p ? wn(p) : window, t) {
          case "focusin":
            (Ho(ft) || ft.contentEditable === "true") && (Hl = ft, Cc = p, An = null);
            break;
          case "focusout":
            An = Cc = Hl = null;
            break;
          case "mousedown":
            Ac = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ac = !1, ko(E, a, S);
            break;
          case "selectionchange":
            if (f1) break;
          case "keydown":
          case "keyup":
            ko(E, a, S);
        }
        var L;
        if (_c)
          t: {
            switch (t) {
              case "compositionstart":
                var $ = "onCompositionStart";
                break t;
              case "compositionend":
                $ = "onCompositionEnd";
                break t;
              case "compositionupdate":
                $ = "onCompositionUpdate";
                break t;
            }
            $ = void 0;
          }
        else
          Rl ? Do(t, a) && ($ = "onCompositionEnd") : t === "keydown" && a.keyCode === 229 && ($ = "onCompositionStart");
        $ && (Ao && a.locale !== "ko" && (Rl || $ !== "onCompositionStart" ? $ === "onCompositionEnd" && Rl && (L = To()) : (Ea = S, pc = "value" in Ea ? Ea.value : Ea.textContent, Rl = !0)), ft = Uu(p, $), 0 < ft.length && ($ = new jo(
          $,
          t,
          null,
          a,
          S
        ), E.push({ event: $, listeners: ft }), L ? $.data = L : (L = Ro(a), L !== null && ($.data = L)))), (L = e1 ? a1(t, a) : l1(t, a)) && ($ = Uu(p, "onBeforeInput"), 0 < $.length && (ft = new jo(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          S
        ), E.push({
          event: ft,
          listeners: $
        }), ft.data = L)), eg(
          E,
          t,
          p,
          a,
          S
        );
      }
      _0(E, e);
    });
  }
  function ei(t, e, a) {
    return {
      instance: t,
      listener: e,
      currentTarget: a
    };
  }
  function Uu(t, e) {
    for (var a = e + "Capture", l = []; t !== null; ) {
      var n = t, i = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || i === null || (n = Sn(t, a), n != null && l.unshift(
        ei(t, n, i)
      ), n = Sn(t, e), n != null && l.push(
        ei(t, n, i)
      )), t.tag === 3) return l;
      t = t.return;
    }
    return [];
  }
  function ig(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function z0(t, e, a, l, n) {
    for (var i = e._reactName, u = []; a !== null && a !== l; ) {
      var r = a, f = r.alternate, p = r.stateNode;
      if (r = r.tag, f !== null && f === l) break;
      r !== 5 && r !== 26 && r !== 27 || p === null || (f = p, n ? (p = Sn(a, i), p != null && u.unshift(
        ei(a, p, f)
      )) : n || (p = Sn(a, i), p != null && u.push(
        ei(a, p, f)
      ))), a = a.return;
    }
    u.length !== 0 && t.push({ event: e, listeners: u });
  }
  var ug = /\r\n?/g, cg = /\u0000|\uFFFD/g;
  function E0(t) {
    return (typeof t == "string" ? t : "" + t).replace(ug, `
`).replace(cg, "");
  }
  function j0(t, e) {
    return e = E0(e), E0(t) === e;
  }
  function zt(t, e, a, l, n, i) {
    switch (a) {
      case "children":
        if (typeof l == "string")
          e === "body" || e === "textarea" && l === "" || Ol(t, l);
        else if (typeof l == "number" || typeof l == "bigint")
          e !== "body" && Ol(t, "" + l);
        else return;
        break;
      case "className":
        Ci(t, "class", l);
        break;
      case "tabIndex":
        Ci(t, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Ci(t, a, l);
        break;
      case "style":
        So(t, l, i);
        return;
      case "data":
        if (e !== "object") {
          Ci(t, "data", l);
          break;
        }
      case "src":
      case "href":
        if (l === "" && (e !== "a" || a !== "href")) {
          t.removeAttribute(a);
          break;
        }
        if (l == null || typeof l == "function" || typeof l == "symbol" || typeof l == "boolean") {
          t.removeAttribute(a);
          break;
        }
        l = Ai(l), t.setAttribute(a, l);
        break;
      case "action":
      case "formAction":
        if (typeof l == "function") {
          t.setAttribute(
            a,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof i == "function" && (a === "formAction" ? (e !== "input" && zt(t, e, "name", n.name, n, null), zt(
            t,
            e,
            "formEncType",
            n.formEncType,
            n,
            null
          ), zt(
            t,
            e,
            "formMethod",
            n.formMethod,
            n,
            null
          ), zt(
            t,
            e,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (zt(t, e, "encType", n.encType, n, null), zt(t, e, "method", n.method, n, null), zt(t, e, "target", n.target, n, null)));
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          t.removeAttribute(a);
          break;
        }
        l = Ai(l), t.setAttribute(a, l);
        break;
      case "onClick":
        l != null && (t.onclick = $e);
        return;
      case "onScroll":
        l != null && ct("scroll", t);
        return;
      case "onScrollEnd":
        l != null && ct("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(o(61));
          if (a = l.__html, a != null) {
            if (n.children != null) throw Error(o(60));
            i?.__html !== a && (t.innerHTML = a);
          }
        }
        break;
      case "multiple":
        t.multiple = l && typeof l != "function" && typeof l != "symbol";
        break;
      case "muted":
        t.muted = l && typeof l != "function" && typeof l != "symbol";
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
          t.removeAttribute("xlink:href");
          break;
        }
        a = Ai(l), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          a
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
        l != null && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(a, l) : t.removeAttribute(a);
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
        l && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(a, "") : t.removeAttribute(a);
        break;
      case "capture":
      case "download":
        l === !0 ? t.setAttribute(a, "") : l !== !1 && l != null && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(a, l) : t.removeAttribute(a);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        l != null && typeof l != "function" && typeof l != "symbol" && !isNaN(l) && 1 <= l ? t.setAttribute(a, l) : t.removeAttribute(a);
        break;
      case "rowSpan":
      case "start":
        l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l) ? t.removeAttribute(a) : t.setAttribute(a, l);
        break;
      case "popover":
        ct("beforetoggle", t), ct("toggle", t), ji(t, "popover", l);
        break;
      case "xlinkActuate":
        oa(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        oa(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        oa(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        oa(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        oa(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        oa(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        oa(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        oa(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        oa(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        ji(t, "is", l);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N")
          a = zh.get(a) || a, ji(t, a, l);
        else return;
    }
    pt = !0;
  }
  function ds(t, e, a, l, n, i) {
    switch (a) {
      case "style":
        So(t, l, i);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(o(61));
          if (a = l.__html, a != null) {
            if (n.children != null) throw Error(o(60));
            i?.__html !== a && (t.innerHTML = a);
          }
        }
        break;
      case "children":
        if (typeof l == "string") Ol(t, l);
        else if (typeof l == "number" || typeof l == "bigint")
          Ol(t, "" + l);
        else return;
        break;
      case "onScroll":
        l != null && ct("scroll", t);
        return;
      case "onScrollEnd":
        l != null && ct("scrollend", t);
        return;
      case "onClick":
        l != null && (t.onclick = $e);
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
        if (!fo.hasOwnProperty(a))
          t: {
            if (a[0] === "o" && a[1] === "n" && (n = a.endsWith("Capture"), i = a.slice(2, n ? a.length - 7 : void 0), e = t[he] || null, e = e != null ? e[a] : null, typeof e == "function" && t.removeEventListener(i, e, n), typeof l == "function")) {
              typeof e != "function" && e !== null && (a in t ? t[a] = null : t.hasAttribute(a) && t.removeAttribute(a)), t.addEventListener(i, l, n);
              break t;
            }
            pt = !0, a in t ? t[a] = l : l === !0 ? t.setAttribute(a, "") : ji(t, a, l);
          }
        return;
    }
    pt = !0;
  }
  function ie(t, e, a) {
    switch (e) {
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
        ct("error", t), ct("load", t);
        var l = !1, n = !1, i;
        for (i in a)
          if (a.hasOwnProperty(i)) {
            var u = a[i];
            if (u != null)
              switch (i) {
                case "src":
                  l = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, e));
                default:
                  zt(t, e, i, u, a, null);
              }
          }
        n && zt(t, e, "srcSet", a.srcSet, a, null), l && zt(t, e, "src", a.src, a, null);
        return;
      case "input":
        ct("invalid", t);
        var r = i = u = n = null, f = null, p = null;
        for (l in a)
          if (a.hasOwnProperty(l)) {
            var S = a[l];
            if (S != null)
              switch (l) {
                case "name":
                  n = S;
                  break;
                case "type":
                  u = S;
                  break;
                case "checked":
                  f = S;
                  break;
                case "defaultChecked":
                  p = S;
                  break;
                case "value":
                  i = S;
                  break;
                case "defaultValue":
                  r = S;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (S != null)
                    throw Error(o(137, e));
                  break;
                default:
                  zt(t, e, l, S, a, null);
              }
          }
        bo(
          t,
          i,
          r,
          f,
          p,
          u,
          n,
          !1
        );
        return;
      case "select":
        ct("invalid", t), l = u = i = null;
        for (n in a)
          if (a.hasOwnProperty(n) && (r = a[n], r != null))
            switch (n) {
              case "value":
                i = r;
                break;
              case "defaultValue":
                u = r;
                break;
              case "multiple":
                l = r;
              default:
                zt(t, e, n, r, a, null);
            }
        e = i, a = u, t.multiple = !!l, e != null ? Al(t, !!l, e, !1) : a != null && Al(t, !!l, a, !0);
        return;
      case "textarea":
        ct("invalid", t), i = n = l = null;
        for (u in a)
          if (a.hasOwnProperty(u) && (r = a[u], r != null))
            switch (u) {
              case "value":
                l = r;
                break;
              case "defaultValue":
                n = r;
                break;
              case "children":
                i = r;
                break;
              case "dangerouslySetInnerHTML":
                if (r != null) throw Error(o(91));
                break;
              default:
                zt(t, e, u, r, a, null);
            }
        xo(t, l, n, i);
        return;
      case "option":
        for (f in a)
          if (a.hasOwnProperty(f) && (l = a[f], l != null))
            switch (f) {
              case "selected":
                t.selected = l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                zt(t, e, f, l, a, null);
            }
        return;
      case "dialog":
        ct("beforetoggle", t), ct("toggle", t), ct("cancel", t), ct("close", t);
        break;
      case "iframe":
      case "object":
        ct("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < ti.length; l++)
          ct(ti[l], t);
        break;
      case "image":
        ct("error", t), ct("load", t);
        break;
      case "details":
        ct("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        ct("error", t), ct("load", t);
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
        for (p in a)
          if (a.hasOwnProperty(p) && (l = a[p], l != null))
            switch (p) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, e));
              default:
                zt(t, e, p, l, a, null);
            }
        return;
      default:
        if (hc(e)) {
          for (S in a)
            a.hasOwnProperty(S) && (l = a[S], l !== void 0 && ds(
              t,
              e,
              S,
              l,
              a,
              void 0
            ));
          return;
        }
    }
    for (r in a)
      a.hasOwnProperty(r) && (l = a[r], l != null && zt(t, e, r, l, a, null));
  }
  var rg = {};
  function sg(t, e, a, l) {
    switch (e) {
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
        var n = null, i = null, u = null, r = null, f = null, p = null, S = null;
        for (w in a) {
          var E = a[w];
          if (a.hasOwnProperty(w) && E != null)
            switch (w) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                f = E;
              default:
                l.hasOwnProperty(w) || zt(t, e, w, null, l, E);
            }
        }
        for (var y in l) {
          var w = l[y];
          if (E = a[y], l.hasOwnProperty(y) && (w != null || E != null))
            switch (y) {
              case "type":
                w !== E && (pt = !0), i = w;
                break;
              case "name":
                w !== E && (pt = !0), n = w;
                break;
              case "checked":
                w !== E && (pt = !0), p = w;
                break;
              case "defaultChecked":
                w !== E && (pt = !0), S = w;
                break;
              case "value":
                w !== E && (pt = !0), u = w;
                break;
              case "defaultValue":
                w !== E && (pt = !0), r = w;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (w != null)
                  throw Error(o(137, e));
                break;
              default:
                w !== E && zt(
                  t,
                  e,
                  y,
                  w,
                  l,
                  E
                );
            }
        }
        dc(
          t,
          u,
          r,
          f,
          p,
          S,
          i,
          n
        );
        return;
      case "select":
        w = u = r = y = null;
        for (i in a)
          if (f = a[i], a.hasOwnProperty(i) && f != null)
            switch (i) {
              case "value":
                break;
              case "multiple":
                w = f;
              default:
                l.hasOwnProperty(i) || zt(
                  t,
                  e,
                  i,
                  null,
                  l,
                  f
                );
            }
        for (n in l)
          if (i = l[n], f = a[n], l.hasOwnProperty(n) && (i != null || f != null))
            switch (n) {
              case "value":
                i !== f && (pt = !0), y = i;
                break;
              case "defaultValue":
                i !== f && (pt = !0), r = i;
                break;
              case "multiple":
                i !== f && (pt = !0), u = i;
              default:
                i !== f && zt(
                  t,
                  e,
                  n,
                  i,
                  l,
                  f
                );
            }
        e = r, a = u, l = w, y != null ? Al(t, !!a, y, !1) : !!l != !!a && (e != null ? Al(t, !!a, e, !0) : Al(t, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        w = y = null;
        for (r in a)
          if (n = a[r], a.hasOwnProperty(r) && n != null && !l.hasOwnProperty(r))
            switch (r) {
              case "value":
                break;
              case "children":
                break;
              default:
                zt(t, e, r, null, l, n);
            }
        for (u in l)
          if (n = l[u], i = a[u], l.hasOwnProperty(u) && (n != null || i != null))
            switch (u) {
              case "value":
                n !== i && (pt = !0), y = n;
                break;
              case "defaultValue":
                n !== i && (pt = !0), w = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(o(91));
                break;
              default:
                n !== i && zt(t, e, u, n, l, i);
            }
        po(t, y, w);
        return;
      case "option":
        for (var U in a)
          if (y = a[U], a.hasOwnProperty(U) && y != null && !l.hasOwnProperty(U))
            switch (U) {
              case "selected":
                t.selected = !1;
                break;
              default:
                zt(
                  t,
                  e,
                  U,
                  null,
                  l,
                  y
                );
            }
        for (f in l)
          if (y = l[f], w = a[f], l.hasOwnProperty(f) && y !== w && (y != null || w != null))
            switch (f) {
              case "selected":
                y !== w && (pt = !0), t.selected = y && typeof y != "function" && typeof y != "symbol";
                break;
              default:
                zt(
                  t,
                  e,
                  f,
                  y,
                  l,
                  w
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
        for (var V in a)
          y = a[V], a.hasOwnProperty(V) && y != null && !l.hasOwnProperty(V) && zt(t, e, V, null, l, y);
        for (p in l)
          if (y = l[p], w = a[p], l.hasOwnProperty(p) && y !== w && (y != null || w != null))
            switch (p) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (y != null)
                  throw Error(o(137, e));
                break;
              default:
                zt(
                  t,
                  e,
                  p,
                  y,
                  l,
                  w
                );
            }
        return;
      default:
        if (hc(e)) {
          for (var at in a)
            y = a[at], a.hasOwnProperty(at) && y !== void 0 && !l.hasOwnProperty(at) && ds(
              t,
              e,
              at,
              void 0,
              l,
              y
            );
          for (S in l)
            y = l[S], w = a[S], !l.hasOwnProperty(S) || y === w || y === void 0 && w === void 0 || ds(
              t,
              e,
              S,
              y,
              l,
              w
            );
          return;
        }
    }
    for (var b in a)
      y = a[b], a.hasOwnProperty(b) && y != null && !l.hasOwnProperty(b) && zt(t, e, b, null, l, y);
    for (E in l)
      y = l[E], w = a[E], !l.hasOwnProperty(E) || y === w || y == null && w == null || zt(t, e, E, y, l, w);
  }
  function C0(t) {
    switch (t) {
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
  function og() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, a = performance.getEntriesByType("resource"), l = 0; l < a.length; l++) {
        var n = a[l], i = n.transferSize, u = n.initiatorType, r = n.duration;
        if (i && r && C0(u)) {
          for (u = 0, r = n.responseEnd, l += 1; l < a.length; l++) {
            var f = a[l], p = f.startTime;
            if (p > r) break;
            var S = f.transferSize, E = f.initiatorType;
            S && C0(E) && (f = f.responseEnd, u += S * (f < r ? 1 : (r - p) / (f - p)));
          }
          if (--l, e += 8 * (i + u) / (n.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var ms = null, hs = null;
  function ai(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function A0(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function O0(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function M0(t, e, a, l) {
    return a = ai(
      a
    ).createElement(t), a[te] = l, a[he] = e, ie(a, t, e), $t(a), a;
  }
  function gs(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var vs = null;
  function fg() {
    var t = window.event;
    return t && t.type === "popstate" ? t === vs ? !1 : (vs = t, !0) : (vs = null, !1);
  }
  var ys = typeof setTimeout == "function" ? setTimeout : void 0, dg = typeof clearTimeout == "function" ? clearTimeout : void 0, D0 = typeof Promise == "function" ? Promise : void 0, R0 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : ys, mg = typeof queueMicrotask == "function" ? queueMicrotask : typeof D0 < "u" ? function(t) {
    return D0.resolve(null).then(t).catch(hg);
  } : ys;
  function hg(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Ka(t) {
    return t === "head";
  }
  function H0(t, e) {
    var a = e, l = 0;
    do {
      var n = a.nextSibling;
      if (t.removeChild(a), n && n.nodeType === 8)
        if (a = n.data, a === "/$" || a === "/&") {
          if (l === 0) {
            t.removeChild(n), gn(e);
            return;
          }
          l--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          l++;
        else if (a === "html")
          Ts(
            t.ownerDocument.documentElement
          );
        else if (a === "head") {
          a = t.ownerDocument.head, Ts(a);
          for (var i = a.firstChild; i; ) {
            var u = i.nextSibling, r = i.nodeName;
            i[xn] || r === "SCRIPT" || r === "STYLE" || r === "LINK" && i.rel.toLowerCase() === "stylesheet" || a.removeChild(i), i = u;
          }
        } else
          a === "body" && Ts(t.ownerDocument.body);
      a = n;
    } while (a);
    gn(e);
  }
  function U0(t, e) {
    var a = t;
    t = 0;
    do {
      var l = a.nextSibling;
      if (a.nodeType === 1 ? e ? (a._stashedDisplay = a.style.display, a.style.display = "none") : (a.style.display = a._stashedDisplay || "", a.getAttribute("style") === "" && a.removeAttribute("style")) : a.nodeType === 3 && (e ? (a._stashedText = a.nodeValue, a.nodeValue = "") : a.nodeValue = a._stashedText || ""), l && l.nodeType === 8)
        if (a = l.data, a === "/$") {
          if (t === 0) break;
          t--;
        } else
          a !== "$" && a !== "$?" && a !== "$~" && a !== "$!" || t++;
      a = l;
    } while (a);
  }
  function B0(t, e, a) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, a != null && (t.style.viewTransitionClass = a), a = getComputedStyle(t), a.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var l = 1;
      else
        for (var n = l = 0; n < e.length; n++) {
          var i = e[n];
          0 < i.width && 0 < i.height && l++;
        }
      l === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + a.paddingTop, t.marginBottom = "-" + a.paddingBottom);
    }
  }
  function q0(t, e) {
    t = t.style, e = e.style;
    var a = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), a = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (a = e.display, t.display = a == null || typeof a == "boolean" ? "" : a, a = e.margin, a != null ? t.margin = a : (a = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = a == null || typeof a == "boolean" ? "" : a, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function gg(t, e, a) {
    return a = a.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= a.innerHeight && t.left <= a.innerWidth
    };
  }
  function bs(t) {
    var e = t.getBoundingClientRect(), a = getComputedStyle(t);
    return gg(e, a, t);
  }
  function vg(t) {
    return t.documentElement.clientHeight;
  }
  function yg(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function bg(t, e, a, l, n, i, u, r, f) {
    var p = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var S = p.startViewTransition({
        update: function() {
          var y = p.defaultView, w = y.navigation && y.navigation.transition, U = p.fonts.status;
          l();
          var V = [];
          if (U === "loaded" && (vg(p), p.fonts.status === "loading" && V.push(p.fonts.ready)), U = V.length, t !== null)
            for (var at = t.suspenseyImages, b = 0, h = 0; h < at.length; h++) {
              var x = at[h];
              if (!x.complete) {
                var z = x.getBoundingClientRect();
                if (0 < z.bottom && 0 < z.right && z.top < y.innerHeight && z.left < y.innerWidth) {
                  if (b += im(x), b > Vu) {
                    V.length = U;
                    break;
                  }
                  x = new Promise(
                    yg.bind(x)
                  ), V.push(x);
                }
              }
            }
          if (0 < V.length)
            return y = Promise.race([
              Promise.all(V),
              new Promise(function(q) {
                return setTimeout(q, 500);
              })
            ]).then(n, n), (w ? Promise.allSettled([w.finished, y]) : y).then(i, i);
          if (n(), w)
            return w.finished.then(
              i,
              i
            );
          i();
        },
        types: a
      });
      p.__reactViewTransition = S;
      var E = [];
      return S.ready.then(
        function() {
          for (var y = p.documentElement.getAnimations({
            subtree: !0
          }), w = 0; w < y.length; w++) {
            var U = y[w], V = U.effect, at = V.pseudoElement;
            if (at != null && at.startsWith("::view-transition")) {
              E.push(U), U = V.getKeyframes();
              for (var b = at = void 0, h = !0, x = 0; x < U.length; x++) {
                var z = U[x], q = z.width;
                if (at === void 0) at = q;
                else if (at !== q) {
                  h = !1;
                  break;
                }
                if (q = z.height, b === void 0) b = q;
                else if (b !== q) {
                  h = !1;
                  break;
                }
                delete z.width, delete z.height, z.transform === "none" && delete z.transform;
              }
              h && at !== void 0 && b !== void 0 && (V.setKeyframes(U), h = getComputedStyle(
                V.target,
                V.pseudoElement
              ), h.width !== at || h.height !== b) && (h = U[0], h.width = at, h.height = b, h = U[U.length - 1], h.width = at, h.height = b, V.setKeyframes(U));
            }
          }
          u();
        },
        function(y) {
          p.__reactViewTransition === S && (p.__reactViewTransition = null);
          try {
            if (typeof y == "object" && y !== null)
              switch (y.name) {
                case "InvalidStateError":
                  (y.message === "View transition was skipped because document visibility state is hidden." || y.message === "Skipping view transition because document visibility state has become hidden." || y.message === "Skipping view transition because viewport size changed." || y.message === "Transition was aborted because of invalid state") && (y = null);
              }
            y !== null && f(y);
          } finally {
            l(), n(), u();
          }
        }
      ), S.finished.finally(function() {
        for (var y = 0; y < E.length; y++)
          E[y].cancel();
        p.__reactViewTransition === S && (p.__reactViewTransition = null), r();
      }), S;
    } catch {
      return l(), n(), u(), null;
    }
  }
  function Sl(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  Sl.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : K({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, Sl.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, a = t.getAnimations({ subtree: !0 }), l = [], n = 0; n < a.length; n++) {
      var i = a[n].effect;
      i !== null && i.target === t && i.pseudoElement === e && l.push(a[n]);
    }
    return l;
  }, Sl.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function V0(t) {
    return {
      name: t,
      group: new Sl("group", t),
      imagePair: new Sl("image-pair", t),
      old: new Sl("old", t),
      new: new Sl("new", t)
    };
  }
  function Oe(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Oe.prototype.addEventListener = function(t, e, a) {
    var l = null, n = null;
    if (!(a != null && typeof a != "boolean" && (l = a.signal || null, l !== null && l.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var i = this._eventListeners;
      if (L0(i, t, e, a) === -1) {
        var u = this, r = e;
        a != null && typeof a != "boolean" && a.once === !0 && (r = function(f) {
          u.removeEventListener(
            t,
            e,
            a
          ), typeof e == "function" ? e.call(this, f) : e.handleEvent(f);
        }), l !== null && (n = u.removeEventListener.bind(
          u,
          t,
          e,
          a
        ), l.addEventListener("abort", n, { once: !0 }), n = l.removeEventListener.bind(l, "abort", n)), l = sn(a), i.push({
          type: t,
          listener: e,
          optionsOrUseCapture: a,
          attachedListener: r,
          cleanup: n
        }), m(
          this._fragmentFiber.child,
          !1,
          pg,
          t,
          r,
          l
        );
      }
      this._eventListeners = i;
    }
  };
  function pg(t, e, a, l) {
    return F(t).addEventListener(
      e,
      a,
      l
    ), !1;
  }
  Oe.prototype.removeEventListener = function(t, e, a) {
    var l = this._eventListeners;
    if (l !== null && (e = L0(
      l,
      t,
      e,
      a
    ), e !== -1)) {
      var n = l[e];
      a = n.attachedListener;
      var i = n.cleanup;
      n = sn(n.optionsOrUseCapture), m(
        this._fragmentFiber.child,
        !1,
        xg,
        t,
        a,
        n
      ), l.splice(e, 1), i !== null && i();
    }
  };
  function xg(t, e, a, l) {
    return F(t).removeEventListener(
      e,
      a,
      l
    ), !1;
  }
  function sn(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function Y0(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function L0(t, e, a, l) {
    if (t.length === 0) return -1;
    l = Y0(l);
    for (var n = 0; n < t.length; n++) {
      var i = t[n];
      if (i.type === e && i.listener === a && Y0(i.optionsOrUseCapture) === l)
        return n;
    }
    return -1;
  }
  Oe.prototype.dispatchEvent = function(t) {
    var e = j(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = F(e);
    var a = this._eventListeners;
    if (a !== null && 0 < a.length || !t.bubbles) {
      var l = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (a)
        for (var n = 0; n < a.length; n++) {
          var i = a[n];
          l.addEventListener(
            i.type,
            i.attachedListener,
            sn(i.optionsOrUseCapture)
          );
        }
      if (e.appendChild(l), t = l.dispatchEvent(t), a)
        for (n = 0; n < a.length; n++)
          i = a[n], l.removeEventListener(
            i.type,
            i.attachedListener,
            sn(i.optionsOrUseCapture)
          );
      return e.removeChild(l), t;
    }
    return e.dispatchEvent(t);
  }, Oe.prototype.focus = function(t) {
    m(
      this._fragmentFiber.child,
      !0,
      G0,
      t,
      void 0,
      void 0
    );
  };
  function G0(t, e) {
    return t.tag === 6 ? !1 : (t = F(t), Mg(t, e));
  }
  Oe.prototype.focusLast = function(t) {
    var e = [];
    m(
      this._fragmentFiber.child,
      !0,
      ps,
      e,
      void 0,
      void 0
    );
    for (var a = e.length - 1; 0 <= a && !G0(e[a], t); a--) ;
  };
  function ps(t, e) {
    return e.push(t), !1;
  }
  Oe.prototype.blur = function() {
    var t = j(
      this._fragmentFiber
    );
    t !== null && (t = F(t), t = ai(t).activeElement, t !== null && m(
      this._fragmentFiber.child,
      !1,
      wg,
      t,
      void 0,
      void 0
    ));
  };
  function wg(t, e) {
    return t.tag === 6 ? !1 : (t = F(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Oe.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), m(
      this._fragmentFiber.child,
      !1,
      Sg,
      t,
      void 0,
      void 0
    );
  };
  function Sg(t, e) {
    return t.tag === 6 || (t = F(t), e.observe(t)), !1;
  }
  Oe.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), m(
        this._fragmentFiber.child,
        !1,
        Ng,
        t,
        void 0,
        void 0
      );
      for (var a = e = 0; a < ke.length; a++) {
        var l = ke[a];
        l.fragmentInstance === this && l.observer === t ? t.unobserve(l.instance) : ke[e++] = l;
      }
      ke.length = e;
    }
  };
  function Ng(t, e) {
    return t.tag === 6 || (t = F(t), e.unobserve(t)), !1;
  }
  var ke = [], xs = !1;
  function _g(t, e, a) {
    ke.push({
      fragmentInstance: t,
      observer: e,
      instance: a
    }), xs || (xs = !0, Dg(function() {
      xs = !1;
      var l = ke;
      ke = [];
      for (var n = 0; n < l.length; n++) {
        var i = l[n];
        i.observer.unobserve(i.instance);
      }
    }));
  }
  Oe.prototype.getClientRects = function() {
    var t = [];
    return m(
      this._fragmentFiber.child,
      !1,
      Tg,
      t,
      void 0,
      void 0
    ), t;
  };
  function Tg(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var a = t.ownerDocument.createRange();
      a.selectNodeContents(t), e.push.apply(e, a.getClientRects());
    } else
      t = F(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  Oe.prototype.getRootNode = function(t) {
    var e = j(
      this._fragmentFiber
    );
    return e === null ? this : F(e).getRootNode(t);
  }, Oe.prototype.compareDocumentPosition = function(t) {
    var e = j(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var a = [];
    m(
      this._fragmentFiber.child,
      !1,
      ps,
      a,
      void 0,
      void 0
    );
    var l = F(e);
    if (a.length === 0) {
      if (a = l, H(this._fragmentFiber)) {
        t: {
          for (e = this._fragmentFiber.return; e !== null; ) {
            if (e.tag === 4) {
              e = e.stateNode.containerInfo;
              break t;
            }
            if (e.tag === 3 || e.tag === 5 || e.tag === 27)
              break;
            e = e.return;
          }
          e = null;
        }
        e != null && (a = e);
      }
      e = this._fragmentFiber;
      var n = l = a.compareDocumentPosition(t);
      return a === t ? n = Node.DOCUMENT_POSITION_CONTAINS : l & Node.DOCUMENT_POSITION_CONTAINED_BY && (a = Q(e)[1], a === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (t = F(a).compareDocumentPosition(
        t
      ), n = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = F(a[0]), n = F(a[a.length - 1]);
    var i = H(this._fragmentFiber) ? e.parentElement : l;
    if (i == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    l = i.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, i = i.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var u = e.compareDocumentPosition(t), r = n.compareDocumentPosition(t), f = u & Node.DOCUMENT_POSITION_CONTAINED_BY || r & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return r = l && i && u & Node.DOCUMENT_POSITION_FOLLOWING && r & Node.DOCUMENT_POSITION_PRECEDING, e = l && e === t || i && n === t || f || r ? Node.DOCUMENT_POSITION_CONTAINED_BY : !l && e === t || !i && n === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : u, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || zg(
      e,
      this._fragmentFiber,
      a[0],
      a[a.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function zg(t, e, a, l, n) {
    var i = el(n);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (a = !!i)
        t: {
          for (; i !== null; ) {
            if (i.tag === 7 && (i === e || i.alternate === e)) {
              a = !0;
              break t;
            }
            i = i.return;
          }
          a = !1;
        }
      return a;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (i === null)
        return i = n.ownerDocument, n === i || n === i.documentElement || n === i.body;
      t: {
        for (i = e, e = j(e); i !== null; ) {
          if (!(i.tag !== 5 && i.tag !== 3 && i.tag !== 27 || i !== e && i.alternate !== e)) {
            i = !0;
            break t;
          }
          i = i.return;
        }
        i = !1;
      }
      return i;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!i) && !(e = i === a) && (e = Ht(
      a,
      i,
      jt
    ), e === null ? e = !1 : (m(
      e,
      !0,
      Kt,
      i,
      a
    ), i = st, st = null, e = i !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!i) && !(e = i === l) && (e = Ht(
      l,
      i,
      jt
    ), e === null ? e = !1 : (m(
      e,
      !0,
      Ot,
      i,
      l
    ), i = st, ht = st = null, e = i !== null)), e) : !1;
  }
  function Q0(t, e) {
    var a = t.ownerDocument.createRange();
    a.selectNodeContents(t), t = a.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Oe.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(o(566));
    var e = [];
    m(
      this._fragmentFiber.child,
      !1,
      ps,
      e,
      void 0,
      void 0
    );
    var a = t !== !1;
    if (e.length === 0) {
      var l = Q(
        this._fragmentFiber
      );
      if (l = a ? l[1] || l[0] || j(this._fragmentFiber) : l[0] || l[1], l === null) return;
      if (l.tag === 6) {
        t = F(l), Q0(t, a);
        return;
      }
      if (l = F(l), l.nodeType !== 9) {
        if (l.nodeType === 11) {
          a = "host" in l ? l.host : null, a !== null && a.scrollIntoView(t);
          return;
        }
        l.scrollIntoView(t);
      }
    }
    for (l = a ? e.length - 1 : 0; l !== (a ? -1 : e.length); ) {
      var n = e[l];
      n.tag === 6 ? (n = F(n), Q0(n, a)) : F(n).scrollIntoView(t), l += a ? -1 : 1;
    }
  };
  function Eg(t, e) {
    return t = F(t), X0(t, e), !1;
  }
  function X0(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function Z0(t, e) {
    var a = e._eventListeners;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var n = a[l];
        t.addEventListener(
          n.type,
          n.attachedListener,
          sn(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (a = e._observers, a !== null && a.forEach(function(i) {
      for (var u = 0, r = 0; r < ke.length; r++) {
        var f = ke[r];
        (f.fragmentInstance !== e || f.observer !== i || f.instance !== t) && (ke[u++] = f);
      }
      ke.length = u, i.observe(t);
    }), X0(t, e));
  }
  function jg(t, e) {
    var a = e._eventListeners;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var n = a[l];
        t.removeEventListener(
          n.type,
          n.attachedListener,
          sn(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (a = e._observers, a !== null && a.forEach(function(i) {
      typeof i.rootMargin == "string" ? _g(
        e,
        i,
        t
      ) : i.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function ws(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var a = e;
      switch (e = e.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          ws(a), Ei(a);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (a.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(a);
    }
  }
  function Cg(t, e, a, l) {
    for (; t.nodeType === 1; ) {
      var n = a;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!l && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (l) {
        if (!t[xn])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (i = t.getAttribute("rel"), i === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (i !== n.rel || t.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || t.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (i = t.getAttribute("src"), (i !== (n.src == null ? null : n.src) || t.getAttribute("type") !== (n.type == null ? null : n.type) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && i && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var i = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && t.getAttribute("name") === i)
          return t;
      } else return t;
      if (t = Ve(t.nextSibling), t === null) break;
    }
    return null;
  }
  function Ag(t, e, a) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !a || (t = Ve(t.nextSibling), t === null)) return null;
    return t;
  }
  function k0(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Ve(t.nextSibling), t === null)) return null;
    return t;
  }
  function Ss(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Ns(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function Og(t, e) {
    var a = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || a.readyState !== "loading")
      e();
    else {
      var l = function() {
        e(), a.removeEventListener("DOMContentLoaded", l);
      };
      a.addEventListener("DOMContentLoaded", l), t._reactRetry = l;
    }
  }
  function Ve(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (e = t.data, e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&" || e === "F!" || e === "F")
          break;
        if (e === "/$" || e === "/&") return null;
      }
    }
    return t;
  }
  var _s = null;
  function K0(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var a = t.data;
        if (a === "/$" || a === "/&") {
          if (e === 0)
            return Ve(t.nextSibling);
          e--;
        } else
          a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function J0(t) {
    t = t.previousSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var a = t.data;
        if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
          if (e === 0) return t;
          e--;
        } else a !== "/$" && a !== "/&" || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function Mg(t, e) {
    function a() {
      l = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var l = !1;
    try {
      t.ownerDocument.addEventListener("focus", a, !0), (t.focus || HTMLElement.prototype.focus).call(t, e);
    } finally {
      t.ownerDocument.removeEventListener("focus", a, !0);
    }
    return l;
  }
  function Dg(t) {
    R0(function() {
      R0(function(e) {
        return t(e);
      });
    });
  }
  function $0(t, e, a) {
    switch (e = ai(a), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(o(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(o(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(o(454));
        return t;
      default:
        throw Error(o(451));
    }
  }
  function F0(t, e, a) {
    for (var l in a) {
      var n = a[l];
      a.hasOwnProperty(l) && n != null && zt(t, e, l, null, rg, n);
    }
    a.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === $e && (t.onclick = null), Ei(t);
  }
  function Ts(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Ei(t);
  }
  var Ye = /* @__PURE__ */ new Map(), W0 = /* @__PURE__ */ new Set();
  function li(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Na = I.d;
  I.d = {
    f: Rg,
    r: Hg,
    D: Ug,
    C: Bg,
    L: qg,
    m: Vg,
    X: Lg,
    S: Yg,
    M: Gg
  };
  function Rg() {
    var t = Na.f(), e = Au();
    return t || e;
  }
  function Hg(t) {
    var e = El(t);
    e !== null && e.tag === 5 && e.type === "form" ? Pf(e) : Na.r(t);
  }
  var on = typeof document > "u" ? null : document;
  function I0(t, e, a) {
    var l = on;
    if (l && typeof e == "string" && e) {
      var n = Me(e);
      n = 'link[rel="' + t + '"][href="' + n + '"]', typeof a == "string" && (n += '[crossorigin="' + a + '"]'), W0.has(n) || (W0.add(n), t = { rel: t, crossOrigin: a, href: e }, l.querySelector(n) === null && (e = l.createElement("link"), ie(e, "link", t), $t(e), l.head.appendChild(e)));
    }
  }
  function Ug(t) {
    Na.D(t), I0("dns-prefetch", t, null);
  }
  function Bg(t, e) {
    Na.C(t, e), I0("preconnect", t, e);
  }
  function qg(t, e, a) {
    Na.L(t, e, a);
    var l = on;
    if (l && t && e) {
      var n = 'link[rel="preload"][as="' + Me(e) + '"]';
      e === "image" && a && a.imageSrcSet ? (n += '[imagesrcset="' + Me(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (n += '[imagesizes="' + Me(
        a.imageSizes
      ) + '"]')) : n += '[href="' + Me(t) + '"]';
      var i = n;
      switch (e) {
        case "style":
          i = fn(t);
          break;
        case "script":
          i = dn(t);
      }
      if (!(Ye.has(i) || (t = K(
        {
          rel: "preload",
          href: e === "image" && a && a.imageSrcSet ? void 0 : t,
          as: e
        },
        a
      ), Ye.set(i, t), l.querySelector(n) !== null || e === "style" && l.querySelector(ni(i)) || e === "script" && l.querySelector(ii(i))))) {
        var u = l.createElement("link");
        ie(u, "link", t), e === "style" && (u[zi] = !0, u.onload = u.onerror = function() {
          so(u);
        }), $t(u), l.head.appendChild(u);
      }
    }
  }
  function Vg(t, e) {
    Na.m(t, e);
    var a = on;
    if (a && t) {
      var l = e && typeof e.as == "string" ? e.as : "script", n = 'link[rel="modulepreload"][as="' + Me(l) + '"][href="' + Me(t) + '"]', i = n;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = dn(t);
      }
      if (!Ye.has(i) && (t = K({ rel: "modulepreload", href: t }, e), Ye.set(i, t), a.querySelector(n) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(ii(i)))
              return;
        }
        l = a.createElement("link"), ie(l, "link", t), $t(l), a.head.appendChild(l);
      }
    }
  }
  function Yg(t, e, a) {
    Na.S(t, e, a);
    var l = on;
    if (l && t) {
      var n = jl(l).hoistableStyles, i = fn(t);
      e = e || "default";
      var u = n.get(i);
      if (!u) {
        var r = { loading: 0, preload: null };
        if (u = l.querySelector(
          ni(i)
        ))
          r.loading = 5;
        else {
          t = K(
            { rel: "stylesheet", href: t, "data-precedence": e },
            a
          ), (a = Ye.get(i)) && zs(t, a);
          var f = u = l.createElement("link");
          $t(f), ie(f, "link", t), f._p = new Promise(function(p, S) {
            f.onload = p, f.onerror = S;
          }), f.addEventListener("load", function() {
            r.loading |= 1;
          }), f.addEventListener("error", function() {
            r.loading |= 2;
          }), r.loading |= 4, Bu(u, e, l);
        }
        u = {
          type: "stylesheet",
          instance: u,
          count: 1,
          state: r
        }, n.set(i, u);
      }
    }
  }
  function Lg(t, e) {
    Na.X(t, e);
    var a = on;
    if (a && t) {
      var l = jl(a).hoistableScripts, n = dn(t), i = l.get(n);
      i || (i = a.querySelector(ii(n)), i || (t = K({ src: t, async: !0 }, e), (e = Ye.get(n)) && Es(t, e), i = a.createElement("script"), $t(i), ie(i, "link", t), a.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, l.set(n, i));
    }
  }
  function Gg(t, e) {
    Na.M(t, e);
    var a = on;
    if (a && t) {
      var l = jl(a).hoistableScripts, n = dn(t), i = l.get(n);
      i || (i = a.querySelector(ii(n)), i || (t = K({ src: t, async: !0, type: "module" }, e), (e = Ye.get(n)) && Es(t, e), i = a.createElement("script"), $t(i), ie(i, "link", t), a.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, l.set(n, i));
    }
  }
  function P0(t, e, a, l) {
    var n = (n = _a.current) ? li(n) : null;
    if (!n) throw Error(o(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (a = fn(a.href), e = jl(
          n
        ).hoistableStyles, l = e.get(a), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(a, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          t = fn(a.href);
          var i = jl(
            n
          ).hoistableStyles, u = i.get(t);
          if (u || (n = n.ownerDocument || n, u = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, i.set(t, u), (i = n.querySelector(
            ni(t)
          )) ? i._p || (u.instance = i, u.state.loading = 5) : (i = Ye.get(t), i || (i = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, Ye.set(t, i)), Qg(
            n,
            t,
            i,
            u.state
          ))), e && l === null)
            throw Error(o(528, ""));
          return u;
        }
        if (e && l !== null)
          throw Error(o(529, ""));
        return null;
      case "script":
        return e = a.async, a = a.src, typeof a == "string" && e && typeof e != "function" && typeof e != "symbol" ? (a = dn(a), e = jl(
          n
        ).hoistableScripts, l = e.get(a), l || (l = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, e.set(a, l)), l) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(o(444, t));
    }
  }
  function fn(t) {
    return 'href="' + Me(t) + '"';
  }
  function ni(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function tm(t) {
    return K({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function Qg(t, e, a, l) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[zi] !== !0) {
        l.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[zi] = !0, e.onload = e.onerror = so.bind(null, e), ie(e, "link", a), $t(e), t.head.appendChild(e);
    l.preload = e, e.addEventListener("load", function() {
      return l.loading |= 1;
    }), e.addEventListener("error", function() {
      return l.loading |= 2;
    });
  }
  function dn(t) {
    return '[src="' + Me(t) + '"]';
  }
  function ii(t) {
    return "script[async]" + t;
  }
  function em(t, e, a) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var l = t.querySelector(
            'style[data-href~="' + Me(a.href) + '"]'
          );
          if (l)
            return e.instance = l, $t(l), l;
          var n = K({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return l = (t.ownerDocument || t).createElement(
            "style"
          ), $t(l), ie(l, "style", n), Bu(l, a.precedence, t), e.instance = l;
        case "stylesheet":
          n = fn(a.href);
          var i = t.querySelector(
            ni(n)
          );
          if (i)
            return e.state.loading |= 4, e.instance = i, $t(i), i;
          l = tm(a), (n = Ye.get(n)) && zs(l, n), i = (t.ownerDocument || t).createElement("link"), $t(i);
          var u = i;
          return u._p = new Promise(function(r, f) {
            u.onload = r, u.onerror = f;
          }), ie(i, "link", l), e.state.loading |= 4, Bu(i, a.precedence, t), e.instance = i;
        case "script":
          return i = dn(a.src), (n = t.querySelector(
            ii(i)
          )) ? (e.instance = n, $t(n), n) : (l = a, (n = Ye.get(i)) && (l = K({}, a), Es(l, n)), t = t.ownerDocument || t, n = t.createElement("script"), $t(n), ie(n, "link", l), t.head.appendChild(n), e.instance = n);
        case "void":
          return null;
        default:
          throw Error(o(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (l = e.instance, e.state.loading |= 4, Bu(l, a.precedence, t));
    return e.instance;
  }
  function Bu(t, e, a) {
    for (var l = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = l.length ? l[l.length - 1] : null, i = n, u = 0; u < l.length; u++) {
      var r = l[u];
      if (r.dataset.precedence === e) i = r;
      else if (i !== n) break;
    }
    i ? i.parentNode.insertBefore(t, i.nextSibling) : (e = a.nodeType === 9 ? a.head : a, e.insertBefore(t, e.firstChild));
  }
  function zs(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function Es(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var qu = null;
  function am(t, e, a) {
    if (qu === null) {
      var l = /* @__PURE__ */ new Map(), n = qu = /* @__PURE__ */ new Map();
      n.set(a, l);
    } else
      n = qu, l = n.get(a), l || (l = /* @__PURE__ */ new Map(), n.set(a, l));
    if (l.has(t)) return l;
    for (l.set(t, null), a = a.getElementsByTagName(t), n = 0; n < a.length; n++) {
      var i = a[n];
      if (!(i[xn] || i[te] || t === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
        var u = i.getAttribute(e) || "";
        u = t + u;
        var r = l.get(u);
        r ? r.push(i) : l.set(u, [i]);
      }
    }
    return l;
  }
  function js(t, e, a) {
    t = t.ownerDocument || t, t.head.insertBefore(
      a,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function Xg(t, e, a) {
    if (a === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof e.precedence != "string" || typeof e.href != "string" || e.href === "")
          break;
        return !0;
      case "link":
        if (typeof e.rel != "string" || typeof e.href != "string" || e.href === "" || e.onLoad || e.onError)
          break;
        switch (e.rel) {
          case "stylesheet":
            return t = e.disabled, typeof e.precedence == "string" && t == null;
          default:
            return !0;
        }
      case "script":
        if (e.async && typeof e.async != "function" && typeof e.async != "symbol" && !e.onLoad && !e.onError && e.src && typeof e.src == "string")
          return !0;
    }
    return !1;
  }
  function lm(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function nm(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function im(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function um(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += im(e), t.suspenseyImages.push(e)), t = Kg.bind(t), e.decode().then(t, t));
  }
  function Zg(t, e, a, l) {
    if (a.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var n = fn(l.href), i = e.querySelector(
          ni(n)
        );
        if (i) {
          e = i._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = ui.bind(t), e.then(t, t)), a.state.loading |= 4, a.instance = i, $t(i);
          return;
        }
        i = e.ownerDocument || e, l = tm(l), (n = Ye.get(n)) && zs(l, n), i = i.createElement("link"), $t(i);
        var u = i;
        u._p = new Promise(function(r, f) {
          u.onload = r, u.onerror = f;
        }), ie(i, "link", l), a.instance = i;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(a, e), (e = a.state.preload) && (a.state.loading & 3) === 0 && (t.count++, a = ui.bind(t), e.addEventListener("load", a), e.addEventListener("error", a));
    }
  }
  var Vu = 0;
  function kg(t, e) {
    return t.stylesheets && t.count === 0 && Lu(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(a) {
      var l = setTimeout(function() {
        if (t.stylesheets && Lu(t, t.stylesheets), t.unsuspend) {
          var i = t.unsuspend;
          t.unsuspend = null, i();
        }
      }, 6e4 + e);
      0 < t.imgBytes && Vu === 0 && (Vu = 62500 * og());
      var n = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Lu(t, t.stylesheets), t.unsuspend)) {
            var i = t.unsuspend;
            t.unsuspend = null, i();
          }
        },
        (t.imgBytes > Vu ? 50 : 800) + e
      );
      return t.unsuspend = a, function() {
        t.unsuspend = null, clearTimeout(l), clearTimeout(n);
      };
    } : null;
  }
  function cm(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Lu(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function ui() {
    this.count--, cm(this);
  }
  function Kg() {
    this.imgCount--, cm(this);
  }
  var Yu = null;
  function Lu(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Yu = /* @__PURE__ */ new Map(), e.forEach(Jg, t), Yu = null, ui.call(t));
  }
  function Jg(t, e) {
    if (!(e.state.loading & 4)) {
      var a = Yu.get(t);
      if (a) var l = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), Yu.set(t, a);
        for (var n = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), i = 0; i < n.length; i++) {
          var u = n[i];
          (u.nodeName === "LINK" || u.getAttribute("media") !== "not all") && (a.set(u.dataset.precedence, u), l = u);
        }
        l && a.set(null, l);
      }
      n = e.instance, u = n.getAttribute("data-precedence"), i = a.get(u) || l, i === l && a.set(null, n), a.set(u, n), this.count++, l = ui.bind(this), n.addEventListener("load", l), n.addEventListener("error", l), i ? i.parentNode.insertBefore(n, i.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(n, t.firstChild)), e.state.loading |= 4;
    }
  }
  var mn = {
    $$typeof: dt,
    Provider: null,
    Consumer: null,
    _currentValue: ra,
    _currentValue2: ra,
    _threadCount: 0
  };
  function $g(t, e, a, l, n, i, u, r, f) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = rc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = rc(0), this.hiddenUpdates = rc(null), this.identifierPrefix = l, this.onUncaughtError = n, this.onCaughtError = i, this.onRecoverableError = u, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = f, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function rm(t, e, a, l, n, i, u, r, f, p, S, E) {
    return t = new $g(
      t,
      e,
      a,
      u,
      f,
      p,
      S,
      E,
      r
    ), e = 1, i === !0 && (e |= 24), i = ge(3, null, null, e), t.current = i, i.stateNode = t, e = Qc(), e.refCount++, t.pooledCache = e, e.refCount++, i.memoizedState = {
      element: l,
      isDehydrated: a,
      cache: e
    }, Kc(i), t;
  }
  function sm(t) {
    return t ? (t = ql, t) : ql;
  }
  function om(t, e, a, l, n, i) {
    n = sm(n), l.context === null ? l.context = n : l.pendingContext = n, l = Ha(e), l.payload = { element: a }, i = i === void 0 ? null : i, i !== null && (l.callback = i), a = Ua(t, l, e), a !== null && (pe(a, t, e), Bn(a, t, e));
  }
  function fm(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var a = t.retryLane;
      t.retryLane = a !== 0 && a < e ? a : e;
    }
  }
  function Cs(t, e) {
    fm(t, e), (t = t.alternate) && fm(t, e);
  }
  function dm(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = il(t, 67108864);
      e !== null && pe(e, t, 67108864), Cs(t, 67108864);
    }
  }
  function mm(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Ae();
      e = sc(e);
      var a = il(t, e);
      a !== null && pe(a, t, e), Cs(t, e);
    }
  }
  var hn = !0;
  function Fg(t, e, a, l) {
    var n = Y.T;
    Y.T = null;
    var i = I.p;
    try {
      I.p = 2, As(t, e, a, l);
    } finally {
      I.p = i, Y.T = n;
    }
  }
  function Wg(t, e, a, l) {
    var n = Y.T;
    Y.T = null;
    var i = I.p;
    try {
      I.p = 8, As(t, e, a, l);
    } finally {
      I.p = i, Y.T = n;
    }
  }
  function As(t, e, a, l) {
    if (hn) {
      var n = Os(l);
      if (n === null)
        fs(
          t,
          e,
          l,
          Gu,
          a
        ), gm(t, l);
      else if (Pg(
        n,
        t,
        e,
        a,
        l
      ))
        l.stopPropagation();
      else if (gm(t, l), e & 4 && -1 < Ig.indexOf(t)) {
        for (; n !== null; ) {
          var i = El(n);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var u = tl(i.pendingLanes);
                  if (u !== 0) {
                    var r = i;
                    for (r.pendingLanes |= 2, r.entangledLanes |= 2; u; ) {
                      var f = 1 << 31 - Ne(u);
                      r.entanglements[1] |= f, u &= ~f;
                    }
                    ia(i), (wt & 6) === 0 && (Eu = we() + 500, Pn(0));
                  }
                }
                break;
              case 31:
              case 13:
                r = il(i, 2), r !== null && pe(r, i, 2), Au(), Cs(i, 2);
            }
          if (i = Os(l), i === null && fs(
            t,
            e,
            l,
            Gu,
            a
          ), i === n) break;
          n = i;
        }
        n !== null && l.stopPropagation();
      } else
        fs(
          t,
          e,
          l,
          null,
          a
        );
    }
  }
  function Os(t) {
    return t = vc(t), Ms(t);
  }
  var Gu = null;
  function Ms(t) {
    if (Gu = null, t = el(t), t !== null) {
      var e = N(t);
      if (e === null) t = null;
      else {
        var a = e.tag;
        if (a === 13) {
          if (t = C(e), t !== null) return t;
          t = null;
        } else if (a === 31) {
          if (t = R(e), t !== null) return t;
          t = null;
        } else if (a === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return Gu = t, null;
  }
  function hm(t) {
    switch (t) {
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
        switch (oh()) {
          case Ws:
            return 2;
          case Is:
            return 8;
          case wi:
          case fh:
            return 32;
          case Ps:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Ds = !1, Ja = null, $a = null, Fa = null, ci = /* @__PURE__ */ new Map(), ri = /* @__PURE__ */ new Map(), Wa = [], Ig = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function gm(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        Ja = null;
        break;
      case "dragenter":
      case "dragleave":
        $a = null;
        break;
      case "mouseover":
      case "mouseout":
        Fa = null;
        break;
      case "pointerover":
      case "pointerout":
        ci.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        ri.delete(e.pointerId);
    }
  }
  function si(t, e, a, l, n, i) {
    return t === null || t.nativeEvent !== i ? (t = {
      blockedOn: e,
      domEventName: a,
      eventSystemFlags: l,
      nativeEvent: i,
      targetContainers: [n]
    }, e !== null && (e = El(e), e !== null && dm(e)), t) : (t.eventSystemFlags |= l, e = t.targetContainers, n !== null && e.indexOf(n) === -1 && e.push(n), t);
  }
  function Pg(t, e, a, l, n) {
    switch (e) {
      case "focusin":
        return Ja = si(
          Ja,
          t,
          e,
          a,
          l,
          n
        ), !0;
      case "dragenter":
        return $a = si(
          $a,
          t,
          e,
          a,
          l,
          n
        ), !0;
      case "mouseover":
        return Fa = si(
          Fa,
          t,
          e,
          a,
          l,
          n
        ), !0;
      case "pointerover":
        var i = n.pointerId;
        return ci.set(
          i,
          si(
            ci.get(i) || null,
            t,
            e,
            a,
            l,
            n
          )
        ), !0;
      case "gotpointercapture":
        return i = n.pointerId, ri.set(
          i,
          si(
            ri.get(i) || null,
            t,
            e,
            a,
            l,
            n
          )
        ), !0;
    }
    return !1;
  }
  function vm(t) {
    var e = el(t.target);
    if (e !== null) {
      var a = N(e);
      if (a !== null) {
        if (e = a.tag, e === 13) {
          if (e = C(a), e !== null) {
            t.blockedOn = e, uo(t.priority, function() {
              mm(a);
            });
            return;
          }
        } else if (e === 31) {
          if (e = R(a), e !== null) {
            t.blockedOn = e, uo(t.priority, function() {
              mm(a);
            });
            return;
          }
        } else if (e === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function Qu(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var a = Os(t.nativeEvent);
      if (a === null) {
        a = t.nativeEvent;
        var l = new a.constructor(
          a.type,
          a
        );
        gc = l, a.target.dispatchEvent(l), gc = null;
      } else
        return e = El(a), e !== null && dm(e), t.blockedOn = a, !1;
      e.shift();
    }
    return !0;
  }
  function ym(t, e, a) {
    Qu(t) && a.delete(e);
  }
  function tv() {
    Ds = !1, Ja !== null && Qu(Ja) && (Ja = null), $a !== null && Qu($a) && ($a = null), Fa !== null && Qu(Fa) && (Fa = null), ci.forEach(ym), ri.forEach(ym);
  }
  function Xu(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Ds || (Ds = !0, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      tv
    )));
  }
  var Zu = null;
  function bm(t) {
    Zu !== t && (Zu = t, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      function() {
        Zu === t && (Zu = null);
        for (var e = 0; e < t.length; e += 3) {
          var a = t[e], l = t[e + 1], n = t[e + 2];
          if (typeof l != "function") {
            if (Ms(l || a) === null)
              continue;
            break;
          }
          var i = El(a);
          i !== null && (t.splice(e, 3), e -= 3, hr(
            i,
            {
              pending: !0,
              data: n,
              method: a.method,
              action: l
            },
            l,
            n
          ));
        }
      }
    ));
  }
  function gn(t) {
    function e(f) {
      return Xu(f, t);
    }
    Ja !== null && Xu(Ja, t), $a !== null && Xu($a, t), Fa !== null && Xu(Fa, t), ci.forEach(e), ri.forEach(e);
    for (var a = 0; a < Wa.length; a++) {
      var l = Wa[a];
      l.blockedOn === t && (l.blockedOn = null);
    }
    for (; 0 < Wa.length && (a = Wa[0], a.blockedOn === null); )
      vm(a), a.blockedOn === null && Wa.shift();
    if (a = (t.ownerDocument || t).$$reactFormReplay, a != null)
      for (l = 0; l < a.length; l += 3) {
        var n = a[l], i = a[l + 1], u = n[he] || null;
        if (typeof i == "function")
          u || bm(a);
        else if (u) {
          var r = null;
          if (i && i.hasAttribute("formAction")) {
            if (n = i, u = i[he] || null)
              r = u.formAction;
            else if (Ms(n) !== null) continue;
          } else r = u.action;
          typeof r == "function" ? a[l + 1] = r : (a.splice(l, 3), l -= 3), bm(a);
        }
      }
  }
  function pm() {
    function t(i) {
      i.canIntercept && i.info === "react-transition" && i.intercept({
        handler: function() {
          return new Promise(function(u) {
            return n = u;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function e() {
      n !== null && (n(), n = null), l || setTimeout(a, 20);
    }
    function a() {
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
      var l = !1, n = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(a, 100), function() {
        l = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), n !== null && (n(), n = null);
      };
    }
  }
  function Rs(t) {
    this._internalRoot = t;
  }
  ku.prototype.render = Rs.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(o(409));
    var a = e.current, l = Ae();
    om(a, l, t, e, null, null);
  }, ku.prototype.unmount = Rs.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      om(t.current, 2, null, t, null, null), Au(), e[zl] = null;
    }
  };
  function ku(t) {
    this._internalRoot = t;
  }
  ku.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = io();
      t = { blockedOn: null, target: t, priority: e };
      for (var a = 0; a < Wa.length && e !== 0 && e < Wa[a].priority; a++) ;
      Wa.splice(a, 0, t), a === 0 && vm(t);
    }
  };
  var xm = g.version;
  if (xm !== "19.3.1")
    throw Error(
      o(
        527,
        xm,
        "19.3.1"
      )
    );
  I.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(o(188)) : (t = Object.keys(t).join(","), Error(o(268, t)));
    return t = A(e), t = t !== null ? T(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var ev = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: Y,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ku = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ku.isDisabled && Ku.supportsFiber)
      try {
        yn = Ku.inject(
          ev
        ), Se = Ku;
      } catch {
      }
  }
  return fi.createRoot = function(t, e) {
    if (!_(t)) throw Error(o(299));
    var a = !1, l = "", n = sd, i = od, u = fd;
    return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (l = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (u = e.onRecoverableError)), e = rm(
      t,
      1,
      !1,
      null,
      null,
      a,
      l,
      null,
      n,
      i,
      u,
      pm
    ), t[zl] = e.current, os(t), new Rs(e);
  }, fi.hydrateRoot = function(t, e, a) {
    if (!_(t)) throw Error(o(299));
    var l = !1, n = "", i = sd, u = od, r = fd, f = null;
    return a != null && (a.unstable_strictMode === !0 && (l = !0), a.identifierPrefix !== void 0 && (n = a.identifierPrefix), a.onUncaughtError !== void 0 && (i = a.onUncaughtError), a.onCaughtError !== void 0 && (u = a.onCaughtError), a.onRecoverableError !== void 0 && (r = a.onRecoverableError), a.formState !== void 0 && (f = a.formState)), e = rm(
      t,
      1,
      !0,
      e,
      a ?? null,
      l,
      n,
      f,
      i,
      u,
      r,
      pm
    ), e.context = sm(null), a = e.current, l = Ae(), l = sc(l), n = Ha(l), n.callback = null, Ua(a, n, l), a = l, e.current.lanes = a, pn(e, a), ia(e), t[zl] = e.current, os(t), new ku(e);
  }, fi.version = "19.3.1", fi;
}
var Am;
function fv() {
  if (Am) return Us.exports;
  Am = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (g) {
        console.error(g);
      }
  }
  return s(), Us.exports = ov(), Us.exports;
}
var dv = fv(), k = Zs();
const $u = /* @__PURE__ */ lv(k), Lm = k.createContext(null);
function mv() {
  return k.useContext(Lm) ?? void 0;
}
const hv = ({ container: s, children: g }) => /* @__PURE__ */ c.jsx(Lm.Provider, { value: s, children: g });
class gv extends k.Component {
  constructor() {
    super(...arguments), this.state = {
      hasError: !1,
      error: null
    }, this.handleRetry = () => {
      this.setState({ hasError: !1, error: null });
    };
  }
  static getDerivedStateFromError(g) {
    return { hasError: !0, error: g };
  }
  componentDidCatch(g, d) {
    console.error(
      `[OpenHVAC] React render exception caught in <${this.props.name || "HassComponent"}>:`,
      g,
      d
    );
  }
  render() {
    if (this.state.hasError) {
      const g = this.props.name || "OpenHVAC Component", d = this.state.error?.message || "An unexpected rendering error occurred.";
      return /* @__PURE__ */ c.jsxs("div", { className: "p-4 rounded-xl border border-rose-500/30 bg-rose-950/40 text-rose-200 text-xs font-sans space-y-3 m-2 select-none", children: [
        /* @__PURE__ */ c.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2 font-semibold text-rose-400", children: [
            /* @__PURE__ */ c.jsx("span", { className: "text-sm", children: "⚠️" }),
            /* @__PURE__ */ c.jsxs("span", { children: [
              g,
              " Render Failure"
            ] })
          ] }),
          /* @__PURE__ */ c.jsx(
            "button",
            {
              onClick: this.handleRetry,
              className: "px-2.5 py-1 text-[11px] font-medium rounded-md bg-rose-500/20 hover:bg-rose-500/30 active:bg-rose-500/40 text-rose-300 border border-rose-500/30 transition-colors",
              children: "Retry Render"
            }
          )
        ] }),
        /* @__PURE__ */ c.jsx("p", { className: "font-mono text-[11px] text-rose-300/80 bg-rose-950/60 p-2 rounded border border-rose-900/50 break-all", children: d }),
        /* @__PURE__ */ c.jsx("p", { className: "text-[10px] text-rose-400/60", children: "The rest of your Home Assistant dashboard remains active. If this error persists, inspect your browser console logs for the full trace." })
      ] });
    }
    return this.props.children;
  }
}
function vv(s) {
  const g = new CSSStyleSheet();
  try {
    g.replaceSync(s);
  } catch (d) {
    console.warn("[HassBridge] Failed to construct CSSStyleSheet synchronously:", d);
  }
  return g;
}
function yv(s, g, d) {
  if ("adoptedStyleSheets" in s && Array.isArray(s.adoptedStyleSheets))
    s.adoptedStyleSheets = [...s.adoptedStyleSheets, g];
  else {
    const o = document.createElement("style");
    o.textContent = d, s.appendChild(o);
  }
}
function Gm(s) {
  const { component: g, styles: d, onHassChange: o, cardSize: _ = 4, getStubConfig: N } = s, C = vv(d);
  class R extends HTMLElement {
    constructor() {
      super(), this._shadowRoot = this.attachShadow({ mode: "open" }), yv(this._shadowRoot, C, d), this._appContainer = document.createElement("div"), this._appContainer.className = "ha-react-app-root w-full min-h-full dark", this._portalContainer = document.createElement("div"), this._portalContainer.className = "ha-react-portal-root dark", this._shadowRoot.appendChild(this._appContainer), this._shadowRoot.appendChild(this._portalContainer);
    }
    // --- Home Assistant Card Lifecycle ---
    setConfig(A) {
      this._config = A, this._render();
    }
    getCardSize() {
      return typeof _ == "function" && this._config ? _(this._config) : typeof _ == "number" ? _ : 4;
    }
    static getStubConfig(A, T) {
      return N ? N(A, T) : {};
    }
    // --- Home Assistant Panel & Card State Sync ---
    set hass(A) {
      this._hass = A, this._syncTheme(), o && o(A), this._render();
    }
    set narrow(A) {
      this._narrow = A, this._render();
    }
    set panel(A) {
      this._panel = A, this._render();
    }
    // --- Web Component Mount / Unmount ---
    connectedCallback() {
      this._root || (this._root = dv.createRoot(this._appContainer)), this._syncTheme(), this._render();
    }
    disconnectedCallback() {
      this._root && (this._root.unmount(), this._root = void 0);
    }
    _syncTheme() {
      this._hass?.themes?.darkMode !== !1 ? (this._appContainer.classList.add("dark"), this._portalContainer.classList.add("dark"), this._appContainer.classList.remove("light"), this._portalContainer.classList.remove("light")) : (this._appContainer.classList.remove("dark"), this._portalContainer.classList.remove("dark"), this._appContainer.classList.add("light"), this._portalContainer.classList.add("light"));
    }
    _render() {
      if (!this._root) return;
      const A = {
        hass: this._hass,
        config: this._config,
        narrow: this._narrow,
        panel: this._panel
      }, T = g.displayName || g.name || "OpenHVAC";
      this._root.render(
        /* @__PURE__ */ c.jsx(gv, { name: T, children: /* @__PURE__ */ c.jsx(hv, { container: this._portalContainer, children: /* @__PURE__ */ c.jsx(g, { ...A }) }) })
      );
    }
  }
  return R;
}
const Om = (s) => {
  let g;
  const d = /* @__PURE__ */ new Set(), o = (A, T) => {
    const m = typeof A == "function" ? A(g) : A;
    if (!Object.is(m, g)) {
      const j = g;
      g = T ?? (typeof m != "object" || m === null) ? m : Object.assign({}, g, m), d.forEach((H) => H(g, j));
    }
  }, _ = () => g, R = { setState: o, getState: _, getInitialState: () => O, subscribe: (A) => (d.add(A), () => d.delete(A)) }, O = g = s(o, _, R);
  return R;
}, bv = ((s) => s ? Om(s) : Om), pv = (s) => s;
function xv(s, g = pv) {
  const d = $u.useSyncExternalStore(
    s.subscribe,
    $u.useCallback(() => g(s.getState()), [s, g]),
    () => g(s.getInitialState())
  );
  return $u.useDebugValue(d), d;
}
const Mm = (s) => {
  const g = bv(s), d = (o) => xv(g, o);
  return Object.assign(d, g), d;
}, wv = ((s) => s ? Mm(s) : Mm);
async function ua(s, g) {
  if (!s?.connection) return null;
  try {
    return await s.connection.sendMessagePromise(g);
  } catch (d) {
    return console.error(`WebSocket RPC failed [${g.type}]:`, d), null;
  }
}
function Ju(s, g, d) {
  const o = { ...g }, _ = { ...d };
  for (const N of s)
    o[N.node_id] || (o[N.node_id] = N.brand), _[N.node_id] || (_[N.node_id] = N.latest_version || N.installed_version);
  return { brands: o, versions: _ };
}
const re = wv((s, g) => ({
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
  setHass: (d) => {
    s({ hass: d });
  },
  setSearchQuery: (d) => s({ searchQuery: d }),
  setFilterStatus: (d) => s({ filterStatus: d }),
  toggleAccordion: (d) => {
    const { expandedNodes: o, fleetNodes: _, probeNode: N } = g(), C = new Set(o);
    if (C.has(d))
      C.delete(d);
    else {
      C.add(d);
      const R = _.find((O) => O.node_id === d);
      R && N(R.entry_id);
    }
    s({ expandedNodes: C });
  },
  expandAll: () => {
    const { fleetNodes: d } = g();
    s({ expandedNodes: new Set(d.map((o) => o.node_id)) });
  },
  collapseAll: () => {
    s({ expandedNodes: /* @__PURE__ */ new Set() });
  },
  setActiveModal: (d, o = null) => {
    s({ activeModal: { type: d, node: o } });
  },
  setSelectedBrand: (d, o) => {
    s((_) => ({
      selectedBrands: { ..._.selectedBrands, [d]: o }
    }));
  },
  setSelectedVersion: (d, o) => {
    s((_) => ({
      selectedVersions: { ..._.selectedVersions, [d]: o }
    }));
  },
  subscribeFleet: async () => {
    const { hass: d, fetchFleet: o } = g();
    if (!d?.connection) return () => {
    };
    s({ isLoading: !0 });
    try {
      return await d.connection.subscribeMessage(
        (N) => {
          if (N && typeof N == "object" && "event" in N) {
            const A = N.event, T = N.data;
            if (A === "snapshot") {
              const m = T?.managed_nodes || N.managed_nodes || [], j = T?.unmanaged_candidates || N.unmanaged_candidates || [], H = T?.summary || N.summary || null;
              s((Q) => {
                const { brands: rt, versions: F } = Ju(
                  m,
                  Q.selectedBrands,
                  Q.selectedVersions
                );
                return {
                  fleetNodes: m,
                  unmanagedCandidates: j,
                  fleetSummary: H || Q.fleetSummary,
                  isLoading: !1,
                  selectedBrands: rt,
                  selectedVersions: F
                };
              });
              return;
            }
            if (A === "ota_progress" && T) {
              s((m) => ({
                fleetNodes: m.fleetNodes.map(
                  (j) => j.node_id === T.node_id || j.entry_id === T.entry_id ? {
                    ...j,
                    ota_in_progress: T.in_progress,
                    ota_progress: T.progress,
                    status_message: T.status
                  } : j
                )
              }));
              return;
            }
            if (A === "node_status" && T) {
              s((m) => ({
                fleetNodes: m.fleetNodes.map(
                  (j) => j.node_id === T.node_id || j.entry_id === T.entry_id ? {
                    ...j,
                    is_online: T.is_online,
                    latency_ms: T.latency_ms ?? j.latency_ms
                  } : j
                )
              }));
              return;
            }
            if (A === "node_registered" && T?.node) {
              const m = T.node;
              s((j) => {
                const Q = j.fleetNodes.some((st) => st.node_id === m.node_id) ? j.fleetNodes.map((st) => st.node_id === m.node_id ? m : st) : [...j.fleetNodes, m], { brands: rt, versions: F } = Ju(
                  Q,
                  j.selectedBrands,
                  j.selectedVersions
                );
                return {
                  fleetNodes: Q,
                  selectedBrands: rt,
                  selectedVersions: F
                };
              });
              return;
            }
            if (A === "node_unregistered" && T) {
              s((m) => ({
                fleetNodes: m.fleetNodes.filter(
                  (j) => j.node_id !== T.node_id && j.entry_id !== T.entry_id
                )
              }));
              return;
            }
            if (A === "node_updated" && T?.node) {
              const m = T.node;
              s((j) => ({
                fleetNodes: j.fleetNodes.map(
                  (H) => H.node_id === m.node_id ? m : H
                )
              }));
              return;
            }
            if (A === "candidates_updated" && T) {
              s({ unmanagedCandidates: T.candidates || [] });
              return;
            }
          }
          const C = N?.managed_nodes || [], R = N?.unmanaged_candidates || [], O = N?.summary || null;
          s((A) => {
            const { brands: T, versions: m } = Ju(
              C,
              A.selectedBrands,
              A.selectedVersions
            );
            return {
              fleetNodes: C,
              unmanagedCandidates: R,
              fleetSummary: O || A.fleetSummary,
              isLoading: !1,
              selectedBrands: T,
              selectedVersions: m
            };
          });
        },
        { type: "linkerlabs/fleet/subscribe" }
      );
    } catch (_) {
      return console.warn("WebSocket subscription fallback to polling:", _), await o(), () => {
      };
    }
  },
  fetchFleet: async (d = !1) => {
    const { hass: o } = g();
    d || s({ isLoading: !0 });
    const _ = await ua(o, {
      type: "linkerlabs/fleet/get_devices"
    });
    if (!_) {
      s({ isLoading: !1 });
      return;
    }
    const N = _.managed_nodes || [], C = _.unmanaged_candidates || [], R = _.summary || null;
    s((O) => {
      const { brands: A, versions: T } = Ju(
        N,
        O.selectedBrands,
        O.selectedVersions
      );
      return {
        fleetNodes: N,
        unmanagedCandidates: C,
        fleetSummary: R || O.fleetSummary,
        isLoading: !1,
        selectedBrands: A,
        selectedVersions: T
      };
    });
  },
  refreshFleet: async () => {
    s({ isRefreshing: !0 }), await ua(g().hass, { type: "linkerlabs/fleet/refresh" }), s({ isRefreshing: !1 });
  },
  probeNode: async (d) => {
    const o = { type: "linkerlabs/fleet/probe_node" };
    d && (o.entry_id = d), await ua(g().hass, o);
  },
  flashNode: async (d) => {
    const { hass: o, selectedBrands: _, selectedVersions: N } = g();
    if (!o?.connection) return;
    const C = _[d.node_id] || d.brand, R = N[d.node_id] || d.latest_version;
    s((O) => ({
      submitting: { ...O.submitting, [d.node_id]: !0 },
      errors: { ...O.errors, [d.node_id]: "" }
    }));
    try {
      await o.connection.sendMessagePromise({
        type: "linkerlabs/fleet/flash_node",
        entry_id: d.entry_id,
        target_brand: C,
        target_version: R
      });
    } catch (O) {
      const A = O instanceof Error ? O.message : String(O);
      s((T) => ({
        errors: { ...T.errors, [d.node_id]: A }
      }));
    } finally {
      s((O) => ({
        submitting: { ...O.submitting, [d.node_id]: !1 }
      }));
    }
  },
  flashEntity: async (d, o, _) => {
    const { hass: N } = g();
    if (N) {
      s((C) => ({
        submitting: { ...C.submitting, [d]: !0 },
        errors: { ...C.errors, [d]: "" }
      }));
      try {
        await N.callService("linkerlabs", "flash_firmware", {
          entity_id: d,
          target_brand: o,
          target_version: _
        });
      } catch (C) {
        const R = C instanceof Error ? C.message : String(C);
        s((O) => ({
          errors: { ...O.errors, [d]: R }
        }));
      } finally {
        s((C) => ({
          submitting: { ...C.submitting, [d]: !1 }
        }));
      }
    }
  },
  restartNode: async (d) => (await ua(g().hass, {
    type: "linkerlabs/fleet/restart_node",
    entry_id: d
  }))?.success ?? !1,
  rollbackNode: async (d) => (await ua(g().hass, {
    type: "linkerlabs/fleet/rollback_node",
    entry_id: d
  }))?.success ?? !1,
  cancelFlash: async (d) => (await ua(g().hass, {
    type: "linkerlabs/fleet/cancel_flash",
    entry_id: d
  }))?.success ?? !1,
  adoptCandidate: async (d) => (await ua(g().hass, {
    type: "linkerlabs/fleet/adopt_node",
    candidate_id: d
  }))?.success ?? !1,
  batchFlash: async (d, o, _) => {
    const N = { type: "linkerlabs/fleet/batch_flash" };
    d && (N.target_version = d), o && (N.target_brand = o), _ && _.length > 0 && (N.node_ids = _), await ua(g().hass, N);
  },
  getReleaseNotes: async (d) => {
    const { hass: o, changelogCache: _ } = g(), N = d || "latest";
    if (_[N])
      return _[N];
    const C = { type: "linkerlabs/fleet/get_release_notes" };
    d && (C.version = d);
    const R = await ua(o, C);
    return R?.release_notes && s((O) => ({
      changelogCache: { ...O.changelogCache, [N]: R.release_notes }
    })), R?.release_notes ?? null;
  },
  subscribeTerminal: async (d, o, _, N) => {
    const { hass: C } = g();
    if (!C?.connection) return () => {
    };
    try {
      return await C.connection.subscribeMessage(
        (O) => {
          O?.type === "line" && O.line ? o(O.line) : O?.type === "history" && Array.isArray(O.history) ? _?.(O.history) : O?.type === "state" && O.state && N?.(O.state, O.detail);
        },
        {
          type: "linkerlabs/terminal/subscribe",
          entry_id: d
        }
      );
    } catch (R) {
      const O = R instanceof Error ? R.message : String(R);
      return N?.("error", O), () => {
      };
    }
  },
  sendTerminalData: async (d, o) => (await ua(g().hass, {
    type: "linkerlabs/terminal/send",
    entry_id: d,
    data: o
  }))?.success ?? !1
}));
function Qm(s) {
  var g, d, o = "";
  if (typeof s == "string" || typeof s == "number") o += s;
  else if (typeof s == "object") if (Array.isArray(s)) {
    var _ = s.length;
    for (g = 0; g < _; g++) s[g] && (d = Qm(s[g])) && (o && (o += " "), o += d);
  } else for (d in s) s[d] && (o && (o += " "), o += d);
  return o;
}
function Xm() {
  for (var s, g, d = 0, o = "", _ = arguments.length; d < _; d++) (s = arguments[d]) && (g = Qm(s)) && (o && (o += " "), o += g);
  return o;
}
const Dm = (s) => typeof s == "boolean" ? `${s}` : s === 0 ? "0" : s, Rm = Xm, Zm = (s, g) => (d) => {
  var o;
  if (g?.variants == null) return Rm(s, d?.class, d?.className);
  const { variants: _, defaultVariants: N } = g, C = Object.keys(_).map((A) => {
    const T = d?.[A], m = N?.[A];
    if (T === null) return null;
    const j = Dm(T) || Dm(m);
    return _[A][j];
  }), R = d && Object.entries(d).reduce((A, T) => {
    let [m, j] = T;
    return j === void 0 || (A[m] = j), A;
  }, {}), O = g == null || (o = g.compoundVariants) === null || o === void 0 ? void 0 : o.reduce((A, T) => {
    let { class: m, className: j, ...H } = T;
    return Object.entries(H).every((Q) => {
      let [rt, F] = Q;
      return Array.isArray(F) ? F.includes({
        ...N,
        ...R
      }[rt]) : {
        ...N,
        ...R
      }[rt] === F;
    }) ? [
      ...A,
      m,
      j
    ] : A;
  }, []);
  return Rm(s, C, O, d?.class, d?.className);
};
function me(...s) {
  return Xm(s);
}
const Sv = Zm(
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
), kt = k.forwardRef(
  ({ className: s, variant: g, size: d, ...o }, _) => /* @__PURE__ */ c.jsx(
    "button",
    {
      className: me(Sv({ variant: g, size: d, className: s })),
      ref: _,
      ...o
    }
  )
);
kt.displayName = "Button";
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Nv = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), km = (...s) => s.filter((g, d, o) => !!g && g.trim() !== "" && o.indexOf(g) === d).join(" ").trim();
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var _v = {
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
const Tv = k.forwardRef(
  ({
    color: s = "currentColor",
    size: g = 24,
    strokeWidth: d = 2,
    absoluteStrokeWidth: o,
    className: _ = "",
    children: N,
    iconNode: C,
    ...R
  }, O) => k.createElement(
    "svg",
    {
      ref: O,
      ..._v,
      width: g,
      height: g,
      stroke: s,
      strokeWidth: o ? Number(d) * 24 / Number(g) : d,
      className: km("lucide", _),
      ...R
    },
    [
      ...C.map(([A, T]) => k.createElement(A, T)),
      ...Array.isArray(N) ? N : [N]
    ]
  )
);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vt = (s, g) => {
  const d = k.forwardRef(
    ({ className: o, ..._ }, N) => k.createElement(Tv, {
      ref: N,
      iconNode: g,
      className: km(`lucide-${Nv(s)}`, o),
      ..._
    })
  );
  return d.displayName = `${s}`, d;
};
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zv = [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
], Km = vt("Activity", zv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ev = [
  ["path", { d: "M12 5v14", key: "s699le" }],
  ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
], jv = vt("ArrowDown", Ev);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Cv = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m4.9 4.9 14.2 14.2", key: "1m5liu" }]
], Av = vt("Ban", Cv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ov = [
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
], Mv = vt("Cable", Ov);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Dv = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], vi = vt("Check", Dv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Rv = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], ks = vt("ChevronDown", Rv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Hv = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]], Uv = vt("ChevronUp", Hv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Bv = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
], qv = vt("CircleAlert", Bv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Vv = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], Yv = vt("CircleCheck", Vv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Lv = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]], Hm = vt("Circle", Lv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Gv = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
], Qv = vt("Clock", Gv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xv = [
  ["path", { d: "M12 13v8", key: "1l5pq0" }],
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "m8 17 4-4 4 4", key: "1quai1" }]
], Zv = vt("CloudUpload", Xv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const kv = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
], Kv = vt("Copy", kv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Jv = [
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
], Iu = vt("Cpu", Jv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $v = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
], Jm = vt("FileText", $v);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fv = [
  ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
  ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
], Wv = vt("Gauge", Fv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Iv = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
], Pv = vt("History", Iv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ty = [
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
], $m = vt("Layers", ty);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ey = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]], Nl = vt("LoaderCircle", ey);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ay = [
  ["path", { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9", key: "1vaf9d" }],
  ["path", { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5", key: "u1ii0m" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ["path", { d: "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5", key: "1j5fej" }],
  ["path", { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19", key: "10b0cb" }]
], Um = vt("Radio", ay);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ly = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], ny = vt("RefreshCw", ly);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const iy = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], Ks = vt("RotateCcw", iy);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const uy = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
], cy = vt("Search", uy);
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
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
], sy = vt("Send", ry);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const oy = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], Bm = vt("ShieldCheck", oy);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fy = [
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
], Fm = vt("Sparkles", fy);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const dy = [
  ["polyline", { points: "4 17 10 11 4 5", key: "akl6gq" }],
  ["line", { x1: "12", x2: "20", y1: "19", y2: "19", key: "q2wloq" }]
], Ls = vt("Terminal", dy);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const my = [
  ["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]
], hy = vt("Thermometer", my);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gy = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
], vy = vt("Trash2", gy);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yy = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
], Wm = vt("TriangleAlert", yy);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const by = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
], py = vt("Wifi", by);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xy = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], wy = vt("X", xy);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Sy = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
], Im = vt("Zap", Sy), Ny = ({ candidates: s }) => {
  const g = re((R) => R.adoptCandidate), [d, o] = k.useState(null), [_, N] = k.useState(/* @__PURE__ */ new Set());
  if (!s || s.length === 0) return null;
  const C = async (R) => {
    o(R.entry_id);
    try {
      await g(R.entry_id) && N((A) => /* @__PURE__ */ new Set([...A, R.entry_id]));
    } finally {
      o(null);
    }
  };
  return /* @__PURE__ */ c.jsx("div", { className: "mb-6 space-y-2", children: s.map((R) => {
    const O = d === R.entry_id, A = _.has(R.entry_id);
    return /* @__PURE__ */ c.jsxs(
      "div",
      {
        className: "rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3",
        children: [
          /* @__PURE__ */ c.jsxs("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ c.jsx("div", { className: "p-2 rounded-lg bg-amber-500/20 text-amber-400 shrink-0", children: /* @__PURE__ */ c.jsx(Im, { className: "h-4 w-4" }) }),
            /* @__PURE__ */ c.jsxs("div", { children: [
              /* @__PURE__ */ c.jsxs("div", { className: "text-sm font-semibold text-amber-300 flex items-center gap-2", children: [
                /* @__PURE__ */ c.jsxs("span", { children: [
                  "Unmanaged Controller Detected: ",
                  R.title
                ] }),
                /* @__PURE__ */ c.jsx("span", { className: "font-mono text-xs px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-200", children: R.brand.toUpperCase() })
              ] }),
              /* @__PURE__ */ c.jsxs("div", { className: "text-xs text-amber-200/80 mt-0.5", children: [
                "Host: ",
                /* @__PURE__ */ c.jsx("span", { className: "font-mono text-amber-100", children: R.host }),
                " • MAC:",
                " ",
                /* @__PURE__ */ c.jsx("span", { className: "font-mono text-amber-100", children: R.mac }),
                ". Ready for LinkerLabs supervisor adoption."
              ] })
            ] })
          ] }),
          /* @__PURE__ */ c.jsxs(
            kt,
            {
              size: "sm",
              disabled: O || A,
              onClick: () => C(R),
              className: "text-xs bg-amber-600 hover:bg-amber-500 text-white shrink-0 font-medium flex items-center gap-1.5 self-start sm:self-center",
              children: [
                O ? /* @__PURE__ */ c.jsx(Nl, { className: "h-3.5 w-3.5 animate-spin" }) : A ? /* @__PURE__ */ c.jsx(vi, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
                /* @__PURE__ */ c.jsx("span", { children: A ? "Adopted" : O ? "Adopting..." : "Adopt into LinkerLabs" })
              ]
            }
          )
        ]
      },
      R.entry_id
    );
  }) });
};
function _y(s) {
  if (s == null || s === "") return "N/A";
  const g = typeof s == "number" ? s : parseInt(String(s), 10);
  if (isNaN(g)) return String(s);
  const d = Math.floor(g / 3600), o = Math.floor(g % 3600 / 60);
  return d > 24 ? `${Math.floor(d / 24)}d ${d % 24}h` : `${d}h ${o}m`;
}
function Ty(s) {
  return {
    mitsubishi: "Mitsubishi Electric (CN105)",
    daikin: "Daikin (S21)",
    midea: "Midea / Carrier / Pioneer",
    panasonic: "Panasonic (CZ-TACG1)",
    hisense: "Hisense (UART)"
  }[s.toLowerCase()] || s.toUpperCase();
}
function zy(s) {
  if (s == null || s === "")
    return { bars: 0, label: "Unknown", raw: "N/A", color: "text-slate-500" };
  const g = String(s), d = typeof s == "number" ? s : parseInt(g, 10);
  return isNaN(d) ? { bars: 0, label: g, raw: g, color: "text-slate-500" } : d >= -60 ? { bars: 4, label: `${d} dBm (Excellent)`, raw: `${d} dBm`, color: "text-emerald-400" } : d >= -70 ? { bars: 3, label: `${d} dBm (Good)`, raw: `${d} dBm`, color: "text-emerald-400" } : d >= -80 ? { bars: 2, label: `${d} dBm (Fair)`, raw: `${d} dBm`, color: "text-amber-400" } : { bars: 1, label: `${d} dBm (Weak)`, raw: `${d} dBm`, color: "text-rose-400" };
}
function Ey(s) {
  if (s == null || s === "")
    return { status: "normal", label: "N/A", volts: null, badgeClass: "text-slate-400" };
  const g = typeof s == "number" ? s : parseFloat(String(s));
  return isNaN(g) ? { status: "normal", label: String(s), volts: null, badgeClass: "text-slate-400" } : g >= 3.15 && g <= 3.45 ? { status: "normal", label: `${g.toFixed(2)}V`, volts: g, badgeClass: "text-emerald-400" } : g >= 3 && g <= 3.6 ? { status: "warning", label: `${g.toFixed(2)}V (Marginal)`, volts: g, badgeClass: "text-amber-400" } : { status: "critical", label: `${g.toFixed(2)}V (Fault)`, volts: g, badgeClass: "text-rose-400 font-bold" };
}
const Pm = k.forwardRef(
  ({ className: s, value: g = 0, ...d }, o) => /* @__PURE__ */ c.jsx(
    "div",
    {
      ref: o,
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": g,
      className: me(
        "relative h-2.5 w-full overflow-hidden rounded-full bg-slate-800/80 border border-slate-700/50",
        s
      ),
      ...d,
      children: /* @__PURE__ */ c.jsx(
        "div",
        {
          className: "h-full bg-gradient-to-r from-sky-500 to-blue-600 transition-all duration-300",
          style: { width: `${Math.min(Math.max(g || 0, 0), 100)}%` }
        }
      )
    }
  )
);
Pm.displayName = "Progress";
const yi = k.createContext({
  open: !1,
  setOpen: () => {
  }
}), qm = ({ value: s, onValueChange: g, disabled: d, children: o }) => {
  const [_, N] = k.useState(!1);
  return /* @__PURE__ */ c.jsx(
    yi.Provider,
    {
      value: {
        value: s,
        onValueChange: g,
        open: _,
        setOpen: N,
        disabled: d
      },
      children: /* @__PURE__ */ c.jsx("div", { className: "relative w-full", children: o })
    }
  );
}, Vm = ({ placeholder: s }) => {
  const { value: g } = k.useContext(yi);
  return /* @__PURE__ */ c.jsx("span", { className: "truncate block font-medium", children: g || s || "Select option..." });
}, Gs = k.forwardRef(({ className: s, children: g, ...d }, o) => {
  const { open: _, setOpen: N, disabled: C } = k.useContext(yi);
  return /* @__PURE__ */ c.jsxs(
    "button",
    {
      ref: o,
      type: "button",
      disabled: C,
      onClick: () => !C && N(!_),
      className: me(
        "flex h-10 w-full items-center justify-between rounded-lg border border-[var(--ha-card-border,rgba(255,255,255,0.15))] bg-[var(--ha-card,#111827)] px-3.5 py-2 text-sm text-[var(--ha-text-primary,#f3f4f6)] shadow-sm placeholder:text-[var(--ha-text-secondary,#9ca3af)]/60 focus:outline-none focus:ring-1 focus:ring-sky-500 disabled:cursor-not-allowed disabled:opacity-50",
        s
      ),
      ...d,
      children: [
        /* @__PURE__ */ c.jsx("div", { className: "flex-1 text-left truncate", children: g }),
        /* @__PURE__ */ c.jsx(
          ks,
          {
            className: me(
              "h-4 w-4 opacity-60 ml-2 shrink-0 transition-transform duration-150",
              _ && "rotate-180"
            )
          }
        )
      ]
    }
  );
});
Gs.displayName = "SelectTrigger";
const Qs = k.forwardRef(({ className: s, children: g, ...d }, o) => {
  const { open: _, setOpen: N } = k.useContext(yi), C = k.useRef(null);
  return k.useEffect(() => {
    if (!_) return;
    const R = (A) => {
      const T = A.composedPath();
      if (C.current && !T.includes(C.current)) {
        const m = C.current.parentElement;
        (!m || !T.includes(m)) && N(!1);
      }
    }, O = (A) => {
      A.key === "Escape" && N(!1);
    };
    return window.addEventListener("pointerdown", R), window.addEventListener("keydown", O), () => {
      window.removeEventListener("pointerdown", R), window.removeEventListener("keydown", O);
    };
  }, [_, N]), _ ? /* @__PURE__ */ c.jsx(
    "div",
    {
      ref: (R) => {
        C.current = R, typeof o == "function" ? o(R) : o && (o.current = R);
      },
      className: me(
        "absolute top-full left-0 mt-1.5 z-50 w-full min-w-[8rem] max-h-64 overflow-y-auto rounded-lg border border-[var(--ha-card-border,rgba(255,255,255,0.18))] bg-[var(--ha-card,#111827)] text-[var(--ha-text-primary,#f3f4f6)] shadow-2xl p-1.5 animate-in fade-in zoom-in-95 duration-100",
        s
      ),
      ...d,
      children: g
    }
  ) : null;
});
Qs.displayName = "SelectContent";
const jy = k.forwardRef(({ className: s, ...g }, d) => /* @__PURE__ */ c.jsx(
  "div",
  {
    ref: d,
    className: me(
      "px-3 py-1.5 text-xs font-semibold text-[var(--ha-text-secondary,#9ca3af)]",
      s
    ),
    ...g
  }
));
jy.displayName = "SelectLabel";
const Xs = k.forwardRef(({ className: s, children: g, value: d, ...o }, _) => {
  const { value: N, onValueChange: C, setOpen: R } = k.useContext(yi), O = N === d;
  return /* @__PURE__ */ c.jsxs(
    "div",
    {
      ref: _,
      role: "option",
      "aria-selected": O,
      onClick: () => {
        C?.(d), R(!1);
      },
      className: me(
        "relative flex w-full cursor-pointer select-none items-center rounded-md py-2 pl-3 pr-8 text-sm outline-none hover:bg-slate-800 hover:text-white transition-colors",
        O && "bg-slate-800 text-sky-400 font-semibold",
        s
      ),
      ...o,
      children: [
        /* @__PURE__ */ c.jsx("span", { className: "truncate", children: g }),
        O && /* @__PURE__ */ c.jsx("span", { className: "absolute right-2.5 flex h-4 w-4 items-center justify-center", children: /* @__PURE__ */ c.jsx(vi, { className: "h-4 w-4 text-sky-400" }) })
      ]
    }
  );
});
Xs.displayName = "SelectItem";
const Cy = k.forwardRef(({ className: s, ...g }, d) => /* @__PURE__ */ c.jsx(
  "div",
  {
    ref: d,
    className: me("-mx-1 my-1 h-px bg-[var(--ha-card-border,rgba(255,255,255,0.1))]", s),
    ...g
  }
));
Cy.displayName = "SelectSeparator";
const th = ({
  currentBrand: s,
  currentVersion: g,
  latestVersion: d,
  availableBrands: o,
  availableVersions: _,
  isOnline: N,
  isFlashing: C,
  progress: R,
  statusMessage: O,
  selectedBrand: A,
  selectedVersion: T,
  isSubmitting: m,
  errorMessage: j,
  onBrandChange: H,
  onVersionChange: Q,
  onFlash: rt,
  buttonLabel: F,
  compact: st = !1
}) => {
  const ht = A.toLowerCase() === s.toLowerCase() && T.toLowerCase() === g.toLowerCase(), Kt = o.length > 0 ? o : [s], Ot = _.length > 0 ? _ : [g];
  return /* @__PURE__ */ c.jsxs("div", { className: "space-y-3.5 font-sans", children: [
    !st && /* @__PURE__ */ c.jsxs("div", { className: "text-sm font-semibold text-[var(--ha-text-secondary,#9ca3af)] flex items-center gap-2 mb-1.5", children: [
      /* @__PURE__ */ c.jsx(Iu, { className: "h-4 w-4 text-sky-400" }),
      /* @__PURE__ */ c.jsx("span", { children: "Firmware Lifecycle & Differential Flashing" })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("label", { className: "text-xs font-semibold text-[var(--ha-text-secondary,#9ca3af)] mb-1.5 block", children: "HVAC Protocol Engine" }),
        /* @__PURE__ */ c.jsxs(
          qm,
          {
            value: A,
            disabled: C || m,
            onValueChange: H,
            children: [
              /* @__PURE__ */ c.jsx(Gs, { children: /* @__PURE__ */ c.jsx(Vm, { placeholder: "Select HVAC brand" }) }),
              /* @__PURE__ */ c.jsx(Qs, { children: Kt.map((jt) => /* @__PURE__ */ c.jsx(Xs, { value: jt, children: Ty(jt) }, jt)) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("label", { className: "text-xs font-semibold text-[var(--ha-text-secondary,#9ca3af)] mb-1.5 block", children: "Target Release" }),
        /* @__PURE__ */ c.jsxs(
          qm,
          {
            value: T,
            disabled: C || m,
            onValueChange: Q,
            children: [
              /* @__PURE__ */ c.jsx(Gs, { children: /* @__PURE__ */ c.jsx(Vm, { placeholder: "Select release" }) }),
              /* @__PURE__ */ c.jsx(Qs, { children: Ot.map((jt) => /* @__PURE__ */ c.jsxs(Xs, { value: jt, children: [
                jt,
                " ",
                jt === d ? "(Latest)" : ""
              ] }, jt)) })
            ]
          }
        )
      ] })
    ] }),
    C ? /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-sky-500/30 p-3.5 space-y-2.5", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "flex items-center justify-between text-sm font-medium text-sky-300", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ c.jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-sky-400 animate-ping" }),
          /* @__PURE__ */ c.jsx("span", { children: O || "Streaming binary over LAN..." })
        ] }),
        /* @__PURE__ */ c.jsxs("span", { className: "font-mono font-semibold", children: [
          Math.round(R),
          "%"
        ] })
      ] }),
      /* @__PURE__ */ c.jsx(Pm, { value: R, className: "h-2.5" })
    ] }) : /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-3 pt-1", children: [
      /* @__PURE__ */ c.jsxs(
        kt,
        {
          size: "sm",
          onClick: rt,
          disabled: !N || m,
          className: "h-10 px-4 text-sm font-medium bg-sky-600 hover:bg-sky-500 text-white flex items-center gap-2 shadow-sm",
          children: [
            /* @__PURE__ */ c.jsx(Zv, { className: "h-4 w-4" }),
            /* @__PURE__ */ c.jsx("span", { children: m ? "Initiating OTA..." : F || (ht ? "Re-flash Selected Firmware" : "Flash Differential Firmware") })
          ]
        }
      ),
      /* @__PURE__ */ c.jsx("span", { className: "text-xs font-mono text-[var(--ha-text-secondary,#9ca3af)] hidden sm:inline", children: "Port 3232 Direct LAN Push" })
    ] }),
    j && /* @__PURE__ */ c.jsxs("div", { className: "p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm flex items-center gap-2", children: [
      /* @__PURE__ */ c.jsx(qv, { className: "h-4 w-4 shrink-0 text-rose-400" }),
      /* @__PURE__ */ c.jsx("span", { children: j })
    ] })
  ] });
};
function Ay(s, g) {
  const o = re((_) => _.hass);
  return k.useMemo(() => {
    const _ = Object.values(s.diagnostics || {}), N = (B) => {
      const it = _.find(B);
      if (!it) return null;
      const tt = o?.states?.[it.entity_id];
      return tt && tt.state !== "unavailable" && tt.state !== "unknown" ? tt.state : it.state || null;
    }, C = N((B) => B.entity_id.includes("supply_voltage") || B.entity_id.includes("voltage")), O = N((B) => B.entity_id.includes("power_supply_fault")) === "on", A = Ey(C), T = N(
      (B) => B.entity_id.includes("bus_cable_disconnected") || B.entity_id.includes("silent")
    ), m = N((B) => B.entity_id.includes("bus_polarity")), j = N((B) => B.entity_id.includes("bus_protocol_port")) || "UART2 (CN105/S21)", H = T === "on", Q = m === "on", rt = !H && !Q, F = N((B) => B.entity_id.includes("reset_reason")) || "Power-on / Normal", st = N((B) => B.entity_id.includes("boot_count")) || "1", ht = s.active_slot || "ota_0", Kt = N((B) => B.entity_id.includes("outdoor_temperature")), Ot = N((B) => B.entity_id.includes("compressor_frequency")), jt = N((B) => B.entity_id.includes("wifi_signal") || B.entity_id.includes("wifi")), Ht = zy(jt), K = N((B) => B.entity_id.includes("uptime")), lt = _y(K), Ct = [];
    return O && Ct.push("24VAC / 3V3 Rail Power Fault Detected"), H && Ct.push("HVAC Comm Cable Disconnected or Silent"), Q && Ct.push("HVAC UART Bus Polarity Reversed"), {
      voltage: {
        raw: C ? `${C} V` : "3.30 V",
        volts: A.volts,
        isFault: O,
        health: A
      },
      bus: {
        cableDisconnected: H,
        polarityReversed: Q,
        port: j,
        isHealthy: rt
      },
      silicon: {
        resetReason: F,
        bootCount: st,
        activeSlot: ht
      },
      hvac: {
        outdoorTemp: Kt ? `${Kt}°C` : null,
        compressorHz: Ot ? `${Ot} Hz` : null
      },
      network: {
        wifiSignal: Ht,
        uptime: lt,
        host: s.host,
        port: s.ota_port
      },
      hasAlert: Ct.length > 0,
      alertMessages: Ct
    };
  }, [s, o]);
}
const Oy = ({
  node: s
}) => {
  const g = Ay(s), { voltage: d, bus: o, silicon: _, hvac: N, network: C, hasAlert: R, alertMessages: O } = g;
  return /* @__PURE__ */ c.jsxs("div", { className: "space-y-4", children: [
    R && /* @__PURE__ */ c.jsxs("div", { className: "p-3.5 rounded-lg border border-rose-500/30 bg-rose-500/10 text-rose-300 text-sm flex flex-wrap gap-4 items-center", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2 font-semibold text-rose-400", children: [
        /* @__PURE__ */ c.jsx(Wm, { className: "h-4 w-4" }),
        /* @__PURE__ */ c.jsx("span", { children: "Hardware Diagnostics Alert:" })
      ] }),
      O.map((A, T) => /* @__PURE__ */ c.jsxs("span", { children: [
        "• ",
        A
      ] }, T))
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 text-sm", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx(Um, { className: "h-3.5 w-3.5 text-sky-400" }),
          " LAN Socket"
        ] }),
        /* @__PURE__ */ c.jsxs("span", { className: "font-mono text-[var(--ha-text-primary,#f3f4f6)] font-semibold text-sm mt-1 block truncate", children: [
          C.host,
          ":",
          C.port
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx($m, { className: "h-3.5 w-3.5 text-sky-400" }),
          " Boot Slot"
        ] }),
        /* @__PURE__ */ c.jsxs("span", { className: "font-mono text-sky-400 font-semibold text-sm mt-1 block", children: [
          _.activeSlot,
          " ",
          /* @__PURE__ */ c.jsx("span", { className: "text-xs text-[var(--ha-text-secondary,#9ca3af)] font-normal", children: "(Ping-Pong)" })
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx(
            Im,
            {
              className: `h-3.5 w-3.5 ${d.isFault ? "text-rose-400" : "text-emerald-400"}`
            }
          ),
          " ",
          "3V3 Rail Voltage"
        ] }),
        /* @__PURE__ */ c.jsxs("span", { className: "font-mono text-[var(--ha-text-primary,#f3f4f6)] font-semibold text-sm mt-1 flex items-center gap-2", children: [
          d.raw,
          /* @__PURE__ */ c.jsx(
            "span",
            {
              className: `text-xs px-1.5 py-0.5 rounded font-sans font-medium ${d.isFault ? "bg-rose-500/20 text-rose-300" : "bg-emerald-500/10 text-emerald-400"}`,
              children: d.health.label
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx(
            Mv,
            {
              className: `h-3.5 w-3.5 ${o.isHealthy ? "text-emerald-400" : "text-rose-400"}`
            }
          ),
          " ",
          "HVAC Bus Cable"
        ] }),
        /* @__PURE__ */ c.jsx("span", { className: "text-[var(--ha-text-primary,#f3f4f6)] font-semibold text-sm mt-1 flex items-center gap-1", children: o.cableDisconnected ? /* @__PURE__ */ c.jsx("span", { className: "text-rose-400", children: "Disconnected" }) : o.polarityReversed ? /* @__PURE__ */ c.jsx("span", { className: "text-amber-400", children: "Polarity Inverted" }) : /* @__PURE__ */ c.jsxs("span", { className: "text-emerald-400 flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx(Bm, { className: "h-3.5 w-3.5" }),
          o.port ? `Active (${o.port})` : "Active"
        ] }) })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx(py, { className: `h-3.5 w-3.5 ${C.wifiSignal.color}` }),
          " Wi-Fi RSSI"
        ] }),
        /* @__PURE__ */ c.jsx(
          "span",
          {
            className: `font-mono font-semibold text-sm mt-1 block ${C.wifiSignal.color}`,
            children: C.wifiSignal.label
          }
        )
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx(Qv, { className: "h-3.5 w-3.5 text-[var(--ha-text-secondary,#9ca3af)]" }),
          " Uptime"
        ] }),
        /* @__PURE__ */ c.jsx("span", { className: "text-[var(--ha-text-primary,#f3f4f6)] font-semibold text-sm mt-1 block truncate", children: C.uptime })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx(Ks, { className: "h-3.5 w-3.5 text-[var(--ha-text-secondary,#9ca3af)]" }),
          " Reset Reason"
        ] }),
        /* @__PURE__ */ c.jsx("span", { className: "text-[var(--ha-text-primary,#f3f4f6)] font-semibold text-sm mt-1 block truncate", children: _.resetReason })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx(Km, { className: "h-3.5 w-3.5 text-[var(--ha-text-secondary,#9ca3af)]" }),
          " Boot Counter"
        ] }),
        /* @__PURE__ */ c.jsxs("span", { className: "font-mono text-[var(--ha-text-primary,#f3f4f6)] font-semibold text-sm mt-1 block", children: [
          "#",
          _.bootCount
        ] })
      ] }),
      N.outdoorTemp && /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx(hy, { className: "h-3.5 w-3.5 text-sky-400" }),
          " Outdoor Temp"
        ] }),
        /* @__PURE__ */ c.jsx("span", { className: "font-mono text-[var(--ha-text-primary,#f3f4f6)] font-semibold text-sm mt-1 block", children: N.outdoorTemp })
      ] }),
      N.compressorHz && /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx(Wv, { className: "h-3.5 w-3.5 text-amber-400" }),
          " Compressor"
        ] }),
        /* @__PURE__ */ c.jsx("span", { className: "font-mono text-[var(--ha-text-primary,#f3f4f6)] font-semibold text-sm mt-1 block", children: N.compressorHz })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx(Bm, { className: "h-3.5 w-3.5 text-emerald-400" }),
          " Factory Calibration"
        ] }),
        /* @__PURE__ */ c.jsx("span", { className: "font-mono text-emerald-400 font-semibold text-sm mt-1 block truncate", children: "0xf000 (Locked)" })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx(Um, { className: "h-3.5 w-3.5 text-[var(--ha-text-secondary,#9ca3af)]" }),
          " Hardware MAC"
        ] }),
        /* @__PURE__ */ c.jsx("span", { className: "font-mono text-[var(--ha-text-primary,#f3f4f6)] font-semibold text-sm mt-1 block truncate", children: s.mac })
      ] })
    ] })
  ] });
}, My = Zm(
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
function Pu({ className: s, variant: g, ...d }) {
  return /* @__PURE__ */ c.jsx("div", { className: me(My({ variant: g }), s), ...d });
}
const eh = ({ isOnline: s, className: g = "" }) => /* @__PURE__ */ c.jsx("div", { className: `relative flex items-center justify-center shrink-0 ${g}`, children: s ? /* @__PURE__ */ c.jsxs("span", { className: "relative flex h-2.5 w-2.5", children: [
  /* @__PURE__ */ c.jsx("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" }),
  /* @__PURE__ */ c.jsx("span", { className: "relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" })
] }) : /* @__PURE__ */ c.jsx("span", { className: "inline-flex rounded-full h-2.5 w-2.5 bg-rose-500" }) }), Dy = ({ isOnline: s, showLabel: g = !0, className: d = "" }) => /* @__PURE__ */ c.jsxs(
  "div",
  {
    className: `inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium border ${s ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400" : "border-rose-500/20 bg-rose-500/10 text-rose-400"} ${d}`,
    children: [
      /* @__PURE__ */ c.jsx(eh, { isOnline: s }),
      g && /* @__PURE__ */ c.jsx("span", { className: "font-sans text-[11px] font-medium", children: s ? "Online" : "Offline" })
    ]
  }
), ah = ({ brand: s, className: g = "" }) => /* @__PURE__ */ c.jsx(Pu, { variant: "brand", className: g, children: s.toUpperCase() }), lh = ({ version: s, hasUpdate: g = !1, className: d = "" }) => /* @__PURE__ */ c.jsxs(
  Pu,
  {
    variant: g ? "version" : "outline",
    className: `${g ? "border-amber-500/40 text-amber-300 font-semibold" : "border-slate-700/60 text-slate-300"} ${d}`,
    children: [
      g && /* @__PURE__ */ c.jsx(Fm, { className: "h-2.5 w-2.5 mr-1 text-amber-400" }),
      "v",
      s,
      g && " (Update)"
    ]
  }
), nh = ({ slot: s, className: g = "" }) => /* @__PURE__ */ c.jsxs(Pu, { variant: "slot", className: g, children: [
  /* @__PURE__ */ c.jsx($m, { className: "h-2.5 w-2.5 mr-1" }),
  s
] }), Ry = ({ progress: s, className: g = "" }) => /* @__PURE__ */ c.jsx(
  Pu,
  {
    variant: "flashing",
    className: `flex items-center gap-1.5 animate-pulse ${g}`,
    children: /* @__PURE__ */ c.jsxs("span", { children: [
      "Flashing ",
      Math.round(s),
      "%"
    ] })
  }
), Hy = ({ rev: s, className: g = "" }) => /* @__PURE__ */ c.jsx(
  "span",
  {
    className: `text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700/60 ${g}`,
    children: s
  }
), Uy = ({
  node: s,
  isExpanded: g,
  selectedBrand: d,
  selectedVersion: o,
  isSubmitting: _,
  errorMessage: N,
  onToggle: C,
  onBrandChange: R,
  onVersionChange: O,
  onFlash: A
}) => {
  const T = re((Q) => Q.setActiveModal), m = re((Q) => Q.cancelFlash), j = s.is_online !== !1, H = !!s.latest_version && s.latest_version !== s.installed_version;
  return /* @__PURE__ */ c.jsxs(
    "div",
    {
      className: `rounded-xl border border-[var(--ha-card-border,rgba(255,255,255,0.12))] bg-[var(--ha-card,#111827)] shadow-sm transition-all mb-4 ${g ? "overflow-visible" : "overflow-hidden"}`,
      children: [
        /* @__PURE__ */ c.jsxs(
          "div",
          {
            onClick: () => C(s.node_id),
            className: "flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-4.5 cursor-pointer hover:bg-slate-800/30 transition-colors gap-3 select-none",
            children: [
              /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-3.5 min-w-0", children: [
                /* @__PURE__ */ c.jsx(
                  "div",
                  {
                    className: `p-2 rounded-lg border transition-transform duration-200 shrink-0 ${g ? "bg-slate-800 border-slate-700 rotate-180" : "bg-slate-900 border-[var(--ha-card-border,rgba(255,255,255,0.12))]"}`,
                    children: /* @__PURE__ */ c.jsx(ks, { className: "h-4 w-4 text-[var(--ha-text-secondary,#9ca3af)]" })
                  }
                ),
                /* @__PURE__ */ c.jsx(eh, { isOnline: j }),
                /* @__PURE__ */ c.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ c.jsxs("div", { className: "text-base font-semibold text-[var(--ha-text-primary,#f3f4f6)] flex items-center gap-2 truncate", children: [
                    /* @__PURE__ */ c.jsx("span", { className: "truncate", children: s.name || "OpenHVAC" }),
                    s.serial_number && /* @__PURE__ */ c.jsxs("span", { className: "font-mono text-sm text-[var(--ha-text-secondary,#9ca3af)] font-normal", children: [
                      "• SN: ",
                      s.serial_number
                    ] })
                  ] }),
                  /* @__PURE__ */ c.jsxs("div", { className: "flex flex-wrap items-center gap-2 text-sm text-[var(--ha-text-secondary,#9ca3af)] mt-0.5 font-mono", children: [
                    /* @__PURE__ */ c.jsx("span", { className: "text-[var(--ha-text-primary,#f3f4f6)] font-sans", children: s.area || "Unassigned" }),
                    /* @__PURE__ */ c.jsx("span", { children: "•" }),
                    /* @__PURE__ */ c.jsxs(
                      "span",
                      {
                        className: j ? "text-[var(--ha-text-secondary,#9ca3af)]" : "text-rose-400 font-semibold",
                        children: [
                          s.host,
                          !j && " (Offline)"
                        ]
                      }
                    )
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ c.jsxs("div", { className: "flex flex-wrap items-center gap-2 sm:self-center self-start shrink-0", children: [
                s.ota_in_progress && /* @__PURE__ */ c.jsx(Ry, { progress: s.ota_progress }),
                /* @__PURE__ */ c.jsx(ah, { brand: s.brand }),
                /* @__PURE__ */ c.jsx(nh, { slot: s.active_slot }),
                /* @__PURE__ */ c.jsx(
                  lh,
                  {
                    version: s.installed_version,
                    hasUpdate: H
                  }
                )
              ] })
            ]
          }
        ),
        g && /* @__PURE__ */ c.jsxs("div", { className: "p-4 sm:p-5 pt-3 border-t border-[var(--ha-card-border,rgba(255,255,255,0.12))] bg-[var(--ha-bg,#0b0f19)]/60 space-y-5 overflow-visible animate-in fade-in-50 duration-150", children: [
          /* @__PURE__ */ c.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2.5 pb-3 border-b border-[var(--ha-card-border,rgba(255,255,255,0.1))]", children: [
            /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2.5", children: [
              /* @__PURE__ */ c.jsxs(
                kt,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (Q) => {
                    Q.stopPropagation(), T("restart", s);
                  },
                  className: "h-9 px-3 text-sm border-[var(--ha-card-border,rgba(255,255,255,0.15))] bg-[var(--ha-card,#111827)] text-[var(--ha-text-primary,#f3f4f6)] hover:bg-slate-800 flex items-center gap-2",
                  children: [
                    /* @__PURE__ */ c.jsx(Ks, { className: "h-4 w-4 text-amber-400" }),
                    /* @__PURE__ */ c.jsx("span", { children: "Restart" })
                  ]
                }
              ),
              /* @__PURE__ */ c.jsxs(
                kt,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (Q) => {
                    Q.stopPropagation(), T("rollback", s);
                  },
                  className: "h-9 px-3 text-sm border-[var(--ha-card-border,rgba(255,255,255,0.15))] bg-[var(--ha-card,#111827)] text-[var(--ha-text-primary,#f3f4f6)] hover:bg-slate-800 flex items-center gap-2",
                  children: [
                    /* @__PURE__ */ c.jsx(Pv, { className: "h-4 w-4 text-sky-400" }),
                    /* @__PURE__ */ c.jsx("span", { children: "Slot Rollback" })
                  ]
                }
              ),
              /* @__PURE__ */ c.jsxs(
                kt,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (Q) => {
                    Q.stopPropagation(), T("changelog", s);
                  },
                  className: "h-9 px-3 text-sm border-[var(--ha-card-border,rgba(255,255,255,0.15))] bg-[var(--ha-card,#111827)] text-[var(--ha-text-primary,#f3f4f6)] hover:bg-slate-800 flex items-center gap-2",
                  children: [
                    /* @__PURE__ */ c.jsx(Jm, { className: "h-4 w-4 text-[var(--ha-text-secondary,#9ca3af)]" }),
                    /* @__PURE__ */ c.jsx("span", { children: "Changelog" })
                  ]
                }
              ),
              /* @__PURE__ */ c.jsxs(
                kt,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (Q) => {
                    Q.stopPropagation(), T("terminal", s);
                  },
                  className: "h-9 px-3 text-sm border-[var(--ha-card-border,rgba(255,255,255,0.15))] bg-[var(--ha-card,#111827)] text-[var(--ha-text-primary,#f3f4f6)] hover:bg-slate-800 flex items-center gap-2",
                  title: "Open live on-demand diagnostic stream and bus sniffer",
                  children: [
                    /* @__PURE__ */ c.jsx(Ls, { className: "h-4 w-4 text-emerald-400" }),
                    /* @__PURE__ */ c.jsx("span", { children: "Live Terminal" })
                  ]
                }
              )
            ] }),
            s.ota_in_progress && /* @__PURE__ */ c.jsxs(
              kt,
              {
                variant: "destructive",
                size: "sm",
                onClick: (Q) => {
                  Q.stopPropagation(), m(s.entry_id);
                },
                className: "h-9 px-3 text-sm bg-rose-600/20 text-rose-300 border border-rose-500/30 hover:bg-rose-600/40 flex items-center gap-1.5",
                children: [
                  /* @__PURE__ */ c.jsx(Av, { className: "h-4 w-4" }),
                  /* @__PURE__ */ c.jsx("span", { children: "Cancel OTA" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ c.jsxs("div", { children: [
            /* @__PURE__ */ c.jsxs("div", { className: "text-sm font-semibold text-[var(--ha-text-secondary,#9ca3af)] flex items-center gap-2 mb-3", children: [
              /* @__PURE__ */ c.jsx(Km, { className: "h-4 w-4 text-sky-400" }),
              /* @__PURE__ */ c.jsx("span", { children: "Hardware & Bus Diagnostics" })
            ] }),
            /* @__PURE__ */ c.jsx(Oy, { node: s })
          ] }),
          /* @__PURE__ */ c.jsx("div", { className: "pt-3 border-t border-[var(--ha-card-border,rgba(255,255,255,0.1))] overflow-visible", children: /* @__PURE__ */ c.jsx(
            th,
            {
              id: s.node_id,
              currentBrand: s.brand,
              currentVersion: s.installed_version,
              latestVersion: s.latest_version,
              availableBrands: s.available_brands || [s.brand],
              availableVersions: s.available_versions || [s.installed_version],
              isOnline: j,
              isFlashing: s.ota_in_progress,
              progress: s.ota_progress,
              statusMessage: s.status_message,
              selectedBrand: d,
              selectedVersion: o,
              isSubmitting: _,
              errorMessage: N,
              onBrandChange: (Q) => R(s.node_id, Q),
              onVersionChange: (Q) => O(s.node_id, Q),
              onFlash: () => A(s)
            }
          ) })
        ] })
      ]
    }
  );
};
var By = Ym();
const Js = k.createContext({}), Fu = ({ open: s, onOpenChange: g, children: d }) => /* @__PURE__ */ c.jsx(Js.Provider, { value: { open: s, onOpenChange: g }, children: d }), ih = k.forwardRef(({ className: s, ...g }, d) => {
  const { onOpenChange: o } = k.useContext(Js);
  return /* @__PURE__ */ c.jsx(
    "div",
    {
      ref: d,
      onClick: () => o?.(!1),
      className: me(
        "fixed inset-0 z-50 bg-black/80 backdrop-blur-xs transition-opacity animate-in fade-in duration-150",
        s
      ),
      ...g
    }
  );
});
ih.displayName = "DialogOverlay";
const di = k.forwardRef(({ className: s, children: g, ...d }, o) => {
  const { open: _, onOpenChange: N } = k.useContext(Js), C = mv();
  if (k.useEffect(() => {
    if (!_) return;
    const O = (A) => {
      A.key === "Escape" && N?.(!1);
    };
    return window.addEventListener("keydown", O), () => window.removeEventListener("keydown", O);
  }, [_, N]), !_) return null;
  const R = /* @__PURE__ */ c.jsxs("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4", children: [
    /* @__PURE__ */ c.jsx(ih, {}),
    /* @__PURE__ */ c.jsxs(
      "div",
      {
        ref: o,
        role: "dialog",
        "aria-modal": "true",
        className: me(
          "relative z-50 grid w-full max-w-lg gap-4 border border-slate-800 bg-slate-900 p-6 shadow-2xl rounded-xl animate-in zoom-in-95 fade-in duration-150",
          s
        ),
        ...d,
        children: [
          g,
          /* @__PURE__ */ c.jsxs(
            "button",
            {
              onClick: () => N?.(!1),
              className: "absolute right-4 top-4 rounded-sm text-slate-400 hover:text-white transition-opacity focus:outline-none",
              children: [
                /* @__PURE__ */ c.jsx(wy, { className: "h-4 w-4" }),
                /* @__PURE__ */ c.jsx("span", { className: "sr-only", children: "Close" })
              ]
            }
          )
        ]
      }
    )
  ] });
  return C ? By.createPortal(R, C) : R;
});
di.displayName = "DialogContent";
const mi = ({
  className: s,
  ...g
}) => /* @__PURE__ */ c.jsx(
  "div",
  {
    className: me(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      s
    ),
    ...g
  }
);
mi.displayName = "DialogHeader";
const Wu = ({
  className: s,
  ...g
}) => /* @__PURE__ */ c.jsx(
  "div",
  {
    className: me(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      s
    ),
    ...g
  }
);
Wu.displayName = "DialogFooter";
const hi = k.forwardRef(({ className: s, ...g }, d) => /* @__PURE__ */ c.jsx(
  "h2",
  {
    ref: d,
    className: me(
      "text-lg font-semibold leading-none tracking-tight text-foreground",
      s
    ),
    ...g
  }
));
hi.displayName = "DialogTitle";
const gi = k.forwardRef(({ className: s, ...g }, d) => /* @__PURE__ */ c.jsx(
  "p",
  {
    ref: d,
    className: me("text-sm text-muted-foreground", s),
    ...g
  }
));
gi.displayName = "DialogDescription";
const qy = () => {
  const { activeModal: s, setActiveModal: g, restartNode: d, rollbackNode: o, getReleaseNotes: _ } = re(), [N, C] = k.useState(!1), [R, O] = k.useState(null), [A, T] = k.useState(!1), m = s.node, j = s.type !== null && m !== null;
  k.useEffect(() => {
    if (s.type === "changelog" && m) {
      C(!0);
      const F = m.latest_version || m.installed_version;
      _(F).then((st) => {
        O(st || "No release notes available for this version.");
      }).finally(() => C(!1));
    } else
      O(null), T(!1);
  }, [s.type, m, _]);
  const H = () => {
    N || (g(null), T(!1));
  }, Q = async () => {
    if (m) {
      C(!0);
      try {
        await d(m.entry_id), T(!0), setTimeout(() => H(), 1200);
      } finally {
        C(!1);
      }
    }
  }, rt = async () => {
    if (m) {
      C(!0);
      try {
        await o(m.entry_id), T(!0), setTimeout(() => H(), 1200);
      } finally {
        C(!1);
      }
    }
  };
  return !j || !m ? null : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    s.type === "restart" && /* @__PURE__ */ c.jsx(Fu, { open: !0, onOpenChange: H, children: /* @__PURE__ */ c.jsxs(di, { className: "max-w-md bg-slate-900 border-slate-800 text-slate-100", children: [
      /* @__PURE__ */ c.jsxs(mi, { children: [
        /* @__PURE__ */ c.jsx("div", { className: "h-10 w-10 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center mb-2", children: /* @__PURE__ */ c.jsx(Ks, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ c.jsxs(hi, { className: "text-base text-white", children: [
          "Restart Controller (",
          m.mac_suffix,
          ")?"
        ] }),
        /* @__PURE__ */ c.jsxs(gi, { className: "text-xs text-slate-400 pt-1", children: [
          "This triggers a software reboot of ",
          /* @__PURE__ */ c.jsx("strong", { children: m.name }),
          " on IP ",
          m.host,
          ". HVAC communication will momentarily pause and resume in ~5 seconds."
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs(Wu, { className: "mt-4 gap-2", children: [
        /* @__PURE__ */ c.jsx(
          kt,
          {
            variant: "outline",
            size: "sm",
            disabled: N,
            onClick: H,
            className: "text-xs border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ c.jsxs(
          kt,
          {
            size: "sm",
            disabled: N || A,
            onClick: Q,
            className: "text-xs bg-amber-600 hover:bg-amber-500 text-white font-medium flex items-center gap-1.5",
            children: [
              N ? /* @__PURE__ */ c.jsx(Nl, { className: "h-3.5 w-3.5 animate-spin" }) : A ? /* @__PURE__ */ c.jsx(vi, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
              /* @__PURE__ */ c.jsx("span", { children: A ? "Rebooting..." : "Confirm Restart" })
            ]
          }
        )
      ] })
    ] }) }),
    s.type === "rollback" && /* @__PURE__ */ c.jsx(Fu, { open: !0, onOpenChange: H, children: /* @__PURE__ */ c.jsxs(di, { className: "max-w-md bg-slate-900 border-slate-800 text-slate-100", children: [
      /* @__PURE__ */ c.jsxs(mi, { children: [
        /* @__PURE__ */ c.jsx("div", { className: "h-10 w-10 rounded-full bg-rose-500/10 text-rose-400 flex items-center justify-center mb-2", children: /* @__PURE__ */ c.jsx(Wm, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ c.jsx(hi, { className: "text-base text-white", children: "Rollback Active Boot Partition?" }),
        /* @__PURE__ */ c.jsxs(gi, { className: "text-xs text-slate-400 pt-1", children: [
          "The controller will immediately toggle its active partition from",
          " ",
          /* @__PURE__ */ c.jsx("span", { className: "font-mono text-sky-300 font-semibold", children: m.active_slot }),
          " to the alternate slot",
          " ",
          /* @__PURE__ */ c.jsx("span", { className: "font-mono text-sky-300 font-semibold", children: m.active_slot === "ota_0" ? "ota_1" : "ota_0" }),
          ". Use this if a recent firmware or brand change resulted in communication errors."
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs(Wu, { className: "mt-4 gap-2", children: [
        /* @__PURE__ */ c.jsx(
          kt,
          {
            variant: "outline",
            size: "sm",
            disabled: N,
            onClick: H,
            className: "text-xs border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ c.jsxs(
          kt,
          {
            size: "sm",
            disabled: N || A,
            onClick: rt,
            className: "text-xs bg-rose-600 hover:bg-rose-500 text-white font-medium flex items-center gap-1.5",
            children: [
              N ? /* @__PURE__ */ c.jsx(Nl, { className: "h-3.5 w-3.5 animate-spin" }) : A ? /* @__PURE__ */ c.jsx(vi, { className: "h-3.5 w-3.5" }) : null,
              /* @__PURE__ */ c.jsx("span", { children: A ? "Partition Toggled" : "Execute Rollback" })
            ]
          }
        )
      ] })
    ] }) }),
    s.type === "changelog" && /* @__PURE__ */ c.jsx(Fu, { open: !0, onOpenChange: H, children: /* @__PURE__ */ c.jsxs(di, { className: "max-w-xl bg-slate-900 border-slate-800 text-slate-100 max-h-[80vh] flex flex-col", children: [
      /* @__PURE__ */ c.jsxs(mi, { children: [
        /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ c.jsx(Jm, { className: "h-5 w-5 text-sky-400" }),
          /* @__PURE__ */ c.jsxs(hi, { className: "text-base text-white", children: [
            "Firmware Changelog — ",
            m.latest_version || m.installed_version
          ] })
        ] }),
        /* @__PURE__ */ c.jsx(gi, { className: "text-xs text-slate-400", children: "Official release notes and differential update summary from GitHub Releases." })
      ] }),
      /* @__PURE__ */ c.jsx("div", { className: "flex-1 overflow-y-auto my-3 p-3.5 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed select-text", children: N ? /* @__PURE__ */ c.jsxs("div", { className: "flex items-center justify-center p-8 gap-2 text-slate-400", children: [
        /* @__PURE__ */ c.jsx(Nl, { className: "h-4 w-4 animate-spin text-sky-400" }),
        /* @__PURE__ */ c.jsx("span", { children: "Loading release notes..." })
      ] }) : R }),
      /* @__PURE__ */ c.jsx(Wu, { children: /* @__PURE__ */ c.jsx(
        kt,
        {
          variant: "outline",
          size: "sm",
          onClick: H,
          className: "text-xs border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700",
          children: "Close"
        }
      ) })
    ] }) })
  ] });
}, Vy = () => {
  const { activeModal: s, setActiveModal: g, subscribeTerminal: d, sendTerminalData: o } = re(), _ = s.type === "terminal" ? s.node : null, N = s.type === "terminal" && _ !== null, [C, R] = k.useState([]), [O, A] = k.useState("connecting"), [T, m] = k.useState(""), [j, H] = k.useState(!0), [Q, rt] = k.useState(!1), [F, st] = k.useState(""), [ht, Kt] = k.useState(!1), Ot = k.useRef(null);
  k.useEffect(() => {
    if (!N || !_) return;
    R([]), A("connecting"), m("");
    let B, it = !0;
    return d(
      _.entry_id,
      (tt) => {
        it && R((Bt) => [...Bt.slice(-499), tt]);
      },
      (tt) => {
        it && R(tt);
      },
      (tt, Bt) => {
        it && (A(
          tt
        ), Bt && m(Bt));
      }
    ).then((tt) => {
      it ? B = tt : tt();
    }), () => {
      it = !1, B && B();
    };
  }, [N, _, d]), k.useEffect(() => {
    j && Ot.current && (Ot.current.scrollTop = Ot.current.scrollHeight);
  }, [C, j]);
  const jt = () => {
    if (!Ot.current) return;
    const { scrollTop: B, scrollHeight: it, clientHeight: tt } = Ot.current, Bt = it - B - tt < 40;
    Bt !== j && H(Bt);
  }, Ht = () => {
    g(null);
  }, K = () => {
    if (C.length === 0) return;
    const B = C.map((it) => `[${it.timestamp}] ${it.text}`).join(`
`);
    navigator.clipboard.writeText(B), rt(!0), setTimeout(() => rt(!1), 2e3);
  }, lt = () => {
    R([]);
  }, Ct = k.useCallback(
    async (B) => {
      const it = (B ?? F).trim();
      if (!(!it || !_ || ht)) {
        Kt(!0);
        try {
          const tt = (/* @__PURE__ */ new Date()).toTimeString().split(" ")[0] + ".000";
          R((Bt) => [
            ...Bt.slice(-499),
            { timestamp: tt, text: `> ${it}`, level: "tx" }
          ]), await o(_.entry_id, it), B || st("");
        } finally {
          Kt(!1);
        }
      }
    },
    [F, _, ht, o]
  );
  return !N || !_ ? null : /* @__PURE__ */ c.jsx(Fu, { open: !0, onOpenChange: Ht, children: /* @__PURE__ */ c.jsxs(di, { className: "max-w-4xl max-h-[92vh] flex flex-col p-4 sm:p-6 bg-slate-950 border border-slate-800 text-slate-100 rounded-xl shadow-2xl", children: [
    /* @__PURE__ */ c.jsx(mi, { className: "border-b border-slate-800 pb-3", children: /* @__PURE__ */ c.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ c.jsx("div", { className: "h-9 w-9 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center", children: /* @__PURE__ */ c.jsx(Ls, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsxs(hi, { className: "text-base text-white font-semibold flex items-center gap-2", children: [
            /* @__PURE__ */ c.jsx("span", { children: "Diagnostic Stream" }),
            /* @__PURE__ */ c.jsxs("span", { className: "font-mono text-xs font-normal text-slate-400", children: [
              "(",
              _.name || "OpenHVAC",
              " • ",
              _.host,
              ":8888)"
            ] })
          ] }),
          /* @__PURE__ */ c.jsx(gi, { className: "text-xs text-slate-400 mt-0.5", children: "On-demand raw diagnostic TCP stream and RS-485/UART bus monitor" })
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2 pr-6", children: [
        /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono border border-slate-800 bg-slate-900", children: [
          O === "connected" && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
            /* @__PURE__ */ c.jsxs("span", { className: "relative flex h-2 w-2", children: [
              /* @__PURE__ */ c.jsx("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" }),
              /* @__PURE__ */ c.jsx("span", { className: "relative inline-flex rounded-full h-2 w-2 bg-emerald-500" })
            ] }),
            /* @__PURE__ */ c.jsx("span", { className: "text-emerald-400", children: "Online (8888)" })
          ] }),
          O === "connecting" && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
            /* @__PURE__ */ c.jsx(Nl, { className: "h-3 w-3 animate-spin text-amber-400" }),
            /* @__PURE__ */ c.jsx("span", { className: "text-amber-400", children: "Connecting..." })
          ] }),
          O === "disconnected" && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
            /* @__PURE__ */ c.jsx(Hm, { className: "h-2 w-2 text-slate-500" }),
            /* @__PURE__ */ c.jsx("span", { className: "text-slate-400", children: "Disconnected" })
          ] }),
          O === "error" && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
            /* @__PURE__ */ c.jsx(Hm, { className: "h-2 w-2 text-rose-500" }),
            /* @__PURE__ */ c.jsx("span", { className: "text-rose-400", title: T, children: "Error" })
          ] })
        ] }),
        /* @__PURE__ */ c.jsx(
          kt,
          {
            variant: "outline",
            size: "sm",
            onClick: K,
            disabled: C.length === 0,
            className: "h-8 px-2.5 text-xs border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800 flex items-center gap-1.5",
            title: "Copy console logs to clipboard",
            children: Q ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
              /* @__PURE__ */ c.jsx(vi, { className: "h-3.5 w-3.5 text-emerald-400" }),
              /* @__PURE__ */ c.jsx("span", { className: "text-emerald-400", children: "Copied" })
            ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
              /* @__PURE__ */ c.jsx(Kv, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ c.jsx("span", { children: "Copy" })
            ] })
          }
        ),
        /* @__PURE__ */ c.jsxs(
          kt,
          {
            variant: "outline",
            size: "sm",
            onClick: lt,
            disabled: C.length === 0,
            className: "h-8 px-2.5 text-xs border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800 flex items-center gap-1.5",
            title: "Clear terminal buffer",
            children: [
              /* @__PURE__ */ c.jsx(vy, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ c.jsx("span", { children: "Clear" })
            ]
          }
        ),
        /* @__PURE__ */ c.jsxs(
          kt,
          {
            variant: "outline",
            size: "sm",
            onClick: () => H((B) => !B),
            className: `h-8 px-2.5 text-xs border-slate-800 flex items-center gap-1.5 ${j ? "bg-slate-800 text-sky-400 border-sky-500/30" : "bg-slate-900 text-slate-400 hover:bg-slate-800"}`,
            title: "Toggle sticky auto-scroll",
            children: [
              /* @__PURE__ */ c.jsx(jv, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ c.jsx("span", { children: j ? "Follow ON" : "Follow OFF" })
            ]
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ c.jsx(
      "div",
      {
        ref: Ot,
        onScroll: jt,
        className: "my-3 flex-1 overflow-y-auto max-h-[58vh] min-h-[360px] bg-[#070a10] border border-slate-800/80 rounded-lg p-3 font-mono text-xs leading-relaxed select-text shadow-inner",
        children: C.length === 0 ? /* @__PURE__ */ c.jsx("div", { className: "h-full flex flex-col items-center justify-center text-slate-500 py-16", children: O === "connecting" ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          /* @__PURE__ */ c.jsx(Nl, { className: "h-6 w-6 animate-spin text-amber-400 mb-2" }),
          /* @__PURE__ */ c.jsxs("p", { children: [
            "Connecting to ",
            _.host,
            ":8888..."
          ] }),
          /* @__PURE__ */ c.jsx("p", { className: "text-[11px] text-slate-600 mt-1", children: "Opening raw TCP diagnostic stream socket on demand" })
        ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          /* @__PURE__ */ c.jsx(Ls, { className: "h-8 w-8 text-slate-600 mb-2" }),
          /* @__PURE__ */ c.jsx("p", { children: "Stream connected. Awaiting HVAC frames or telemetry..." })
        ] }) }) : /* @__PURE__ */ c.jsx("div", { className: "space-y-0.5", children: C.map((B, it) => {
          let tt = "text-slate-300";
          return B.level === "rx" ? tt = "text-emerald-400" : B.level === "tx" ? tt = "text-cyan-400" : B.level === "error" ? tt = "text-rose-400 font-semibold" : B.level === "warn" ? tt = "text-amber-400" : B.level === "system" && (tt = "text-purple-400"), /* @__PURE__ */ c.jsxs(
            "div",
            {
              className: "flex items-start gap-2 py-0.5 hover:bg-slate-900/50 rounded px-1",
              children: [
                /* @__PURE__ */ c.jsx("span", { className: "text-slate-600 select-none shrink-0 font-mono text-[11px]", children: B.timestamp }),
                /* @__PURE__ */ c.jsx("span", { className: `break-all ${tt}`, children: B.text })
              ]
            },
            it
          );
        }) })
      }
    ),
    /* @__PURE__ */ c.jsxs("div", { className: "pt-2 border-t border-slate-800 space-y-2", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2 text-xs", children: [
        /* @__PURE__ */ c.jsx("span", { className: "text-slate-500 select-none", children: "Quick commands:" }),
        /* @__PURE__ */ c.jsx(
          "button",
          {
            type: "button",
            onClick: () => Ct("status"),
            className: "px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 font-mono text-[11px] transition-colors",
            children: "status"
          }
        ),
        /* @__PURE__ */ c.jsx(
          "button",
          {
            type: "button",
            onClick: () => Ct("reboot"),
            className: "px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 font-mono text-[11px] transition-colors",
            children: "reboot"
          }
        ),
        /* @__PURE__ */ c.jsx(
          "button",
          {
            type: "button",
            onClick: () => Ct("info"),
            className: "px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 font-mono text-[11px] transition-colors",
            children: "info"
          }
        )
      ] }),
      /* @__PURE__ */ c.jsxs(
        "form",
        {
          onSubmit: (B) => {
            B.preventDefault(), Ct();
          },
          className: "flex items-center gap-2",
          children: [
            /* @__PURE__ */ c.jsxs("div", { className: "relative flex-1", children: [
              /* @__PURE__ */ c.jsx("span", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 font-mono text-sm select-none", children: ">" }),
              /* @__PURE__ */ c.jsx(
                "input",
                {
                  type: "text",
                  value: F,
                  onChange: (B) => st(B.target.value),
                  placeholder: "Type command or packet bytes (e.g. status) and press Enter...",
                  disabled: O !== "connected" || ht,
                  className: "w-full pl-7 pr-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 disabled:opacity-50"
                }
              )
            ] }),
            /* @__PURE__ */ c.jsxs(
              kt,
              {
                type: "submit",
                size: "sm",
                disabled: O !== "connected" || !F.trim() || ht,
                className: "h-9 px-4 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium rounded-lg flex items-center gap-1.5",
                children: [
                  ht ? /* @__PURE__ */ c.jsx(Nl, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ c.jsx(sy, { className: "h-3.5 w-3.5" }),
                  /* @__PURE__ */ c.jsx("span", { children: "Send" })
                ]
              }
            )
          ]
        }
      )
    ] })
  ] }) });
}, Yy = () => {
  const {
    hass: s,
    fleetNodes: g,
    unmanagedCandidates: d,
    isRefreshing: o,
    expandedNodes: _,
    searchQuery: N,
    filterStatus: C,
    selectedBrands: R,
    selectedVersions: O,
    submitting: A,
    errors: T,
    setSearchQuery: m,
    setFilterStatus: j,
    expandAll: H,
    collapseAll: Q,
    subscribeFleet: rt,
    refreshFleet: F,
    probeNode: st,
    toggleAccordion: ht,
    setSelectedBrand: Kt,
    setSelectedVersion: Ot,
    flashNode: jt,
    batchFlash: Ht
  } = re(), K = k.useRef(null);
  k.useEffect(() => {
    let J;
    return rt().then((dt) => {
      J = dt;
    }), st(), () => {
      J && J();
    };
  }, [rt, st]), k.useEffect(() => {
    if (K.current) {
      K.current.innerHTML = "";
      const J = document.createElement("ha-menu-button");
      s && (J.hass = s), K.current.appendChild(J);
    }
  }, [s]);
  const lt = k.useMemo(() => {
    const J = N.toLowerCase().trim();
    return g.filter((dt) => {
      if (C === "online" && dt.is_online === !1 || C === "offline" && dt.is_online !== !1 || C === "outdated" && (!dt.latest_version || dt.latest_version === dt.installed_version))
        return !1;
      if (J) {
        const M = (dt.name || "").toLowerCase().includes(J), G = (dt.area || "").toLowerCase().includes(J), W = (dt.host || "").toLowerCase().includes(J), Nt = (dt.mac || "").toLowerCase().includes(J), yt = (dt.brand || "").toLowerCase().includes(J), xe = (dt.mac_suffix || "").toLowerCase().includes(J);
        return M || G || W || Nt || yt || xe;
      }
      return !0;
    });
  }, [g, N, C]), Ct = g.length, B = g.filter((J) => J.is_online !== !1).length, it = Ct - B, tt = g.filter(
    (J) => J.latest_version && J.latest_version !== J.installed_version
  ).length, Bt = g.length > 0 && _.size === g.length;
  return /* @__PURE__ */ c.jsxs("div", { className: "min-h-full flex flex-col bg-[var(--ha-bg,#0b0f19)] text-[var(--ha-text-primary,#f3f4f6)] font-sans selection:bg-sky-500/30", children: [
    /* @__PURE__ */ c.jsx(qy, {}),
    /* @__PURE__ */ c.jsx(Vy, {}),
    /* @__PURE__ */ c.jsxs("header", { className: "flex items-center justify-between border-b border-[var(--ha-card-border,rgba(255,255,255,0.12))] bg-[var(--ha-card,#111827)] px-4 sm:px-6 py-4 shadow-sm", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-3.5", children: [
        /* @__PURE__ */ c.jsx(
          "div",
          {
            ref: K,
            className: "flex items-center md:hidden"
          }
        ),
        /* @__PURE__ */ c.jsx("div", { className: "h-10 w-10 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0", children: /* @__PURE__ */ c.jsx(Iu, { className: "h-6 w-6" }) }),
        /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsx("h1", { className: "text-lg sm:text-xl font-bold text-[var(--ha-text-primary,#f3f4f6)] tracking-tight", children: "LinkerLabs Firmware Supervisory" }),
          /* @__PURE__ */ c.jsx("p", { className: "text-sm text-[var(--ha-text-secondary,#9ca3af)] hidden sm:block", children: "OpenHVAC controller fleet & differential firmware manager" })
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2.5", children: [
        tt > 0 && /* @__PURE__ */ c.jsxs(
          kt,
          {
            size: "sm",
            onClick: () => Ht(),
            className: "hidden md:flex text-sm bg-amber-600 hover:bg-amber-500 text-white font-medium items-center gap-2 h-9 px-3.5",
            children: [
              /* @__PURE__ */ c.jsx(Fm, { className: "h-4 w-4" }),
              /* @__PURE__ */ c.jsxs("span", { children: [
                "Update All (",
                tt,
                ")"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ c.jsxs(
          kt,
          {
            variant: "outline",
            size: "sm",
            disabled: o,
            onClick: () => F(),
            className: "flex items-center gap-2 text-sm border-[var(--ha-card-border,rgba(255,255,255,0.15))] bg-[var(--ha-card,#111827)] text-[var(--ha-text-primary,#f3f4f6)] hover:bg-slate-800 h-9 px-3.5",
            children: [
              /* @__PURE__ */ c.jsx(
                ny,
                {
                  className: `h-4 w-4 text-sky-400 ${o ? "animate-spin" : ""}`
                }
              ),
              /* @__PURE__ */ c.jsx("span", { className: "hidden sm:inline", children: o ? "Checking Fleet..." : "Refresh" })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ c.jsxs("main", { className: "flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6 space-y-5 pb-32", children: [
      /* @__PURE__ */ c.jsx(Ny, { candidates: d }),
      /* @__PURE__ */ c.jsxs("div", { className: "flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[var(--ha-card,#111827)] p-3.5 rounded-xl border border-[var(--ha-card-border,rgba(255,255,255,0.12))]", children: [
        /* @__PURE__ */ c.jsxs("div", { className: "relative flex-1 min-w-[220px]", children: [
          /* @__PURE__ */ c.jsx(cy, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--ha-text-secondary,#9ca3af)]" }),
          /* @__PURE__ */ c.jsx(
            "input",
            {
              type: "text",
              value: N,
              onChange: (J) => m(J.target.value),
              placeholder: "Search controllers...",
              className: "w-full pl-10 pr-3.5 py-2 text-sm bg-[var(--ha-bg,#0b0f19)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] rounded-lg text-[var(--ha-text-primary,#f3f4f6)] placeholder:text-[var(--ha-text-secondary,#9ca3af)]/60 focus:outline-none focus:border-sky-500/50"
            }
          )
        ] }),
        /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 select-none", children: [
          [
            { id: "all", label: "All", count: Ct },
            { id: "outdated", label: "Updates", count: tt },
            { id: "online", label: "Online", count: B },
            { id: "offline", label: "Offline", count: it }
          ].map((J) => /* @__PURE__ */ c.jsxs(
            "button",
            {
              onClick: () => j(J.id),
              className: `px-3 py-1.5 text-sm rounded-lg font-medium transition-colors flex items-center gap-2 shrink-0 ${C === J.id ? "bg-sky-500 text-white shadow-sm" : "bg-[var(--ha-bg,#0b0f19)] text-[var(--ha-text-secondary,#9ca3af)] hover:text-white border border-[var(--ha-card-border,rgba(255,255,255,0.12))]"}`,
              children: [
                /* @__PURE__ */ c.jsx("span", { children: J.label }),
                /* @__PURE__ */ c.jsx(
                  "span",
                  {
                    className: `text-xs px-2 py-0.5 rounded-full ${C === J.id ? "bg-white/20 text-white font-semibold" : "bg-slate-800 text-slate-300"}`,
                    children: J.count
                  }
                )
              ]
            },
            J.id
          )),
          /* @__PURE__ */ c.jsx("div", { className: "h-5 w-px bg-[var(--ha-card-border,rgba(255,255,255,0.12))] mx-1 shrink-0" }),
          /* @__PURE__ */ c.jsx(
            kt,
            {
              variant: "outline",
              size: "sm",
              onClick: Bt ? Q : H,
              className: "h-8 px-2.5 text-xs border-[var(--ha-card-border,rgba(255,255,255,0.12))] bg-[var(--ha-bg,#0b0f19)] text-[var(--ha-text-secondary,#9ca3af)] hover:text-white shrink-0 flex items-center gap-1.5",
              children: Bt ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
                /* @__PURE__ */ c.jsx(Uv, { className: "h-4 w-4" }),
                /* @__PURE__ */ c.jsx("span", { className: "hidden md:inline", children: "Collapse" })
              ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
                /* @__PURE__ */ c.jsx(ks, { className: "h-4 w-4" }),
                /* @__PURE__ */ c.jsx("span", { className: "hidden md:inline", children: "Expand" })
              ] })
            }
          )
        ] })
      ] }),
      lt.length === 0 ? /* @__PURE__ */ c.jsxs("div", { className: "text-center py-16 border border-dashed border-[var(--ha-card-border,rgba(255,255,255,0.12))] rounded-xl bg-[var(--ha-card,#111827)]/40 p-8", children: [
        /* @__PURE__ */ c.jsx(Iu, { className: "h-10 w-10 text-[var(--ha-text-secondary,#9ca3af)] mx-auto mb-3 opacity-50" }),
        /* @__PURE__ */ c.jsx("p", { className: "text-base font-medium text-[var(--ha-text-primary,#f3f4f6)]", children: "No matching OpenHVAC controllers found" }),
        /* @__PURE__ */ c.jsx("p", { className: "text-sm text-[var(--ha-text-secondary,#9ca3af)] mt-1", children: "Try adjusting your search query or filter status." })
      ] }) : /* @__PURE__ */ c.jsx("div", { className: "space-y-4", children: lt.map((J) => /* @__PURE__ */ c.jsx(
        Uy,
        {
          node: J,
          isExpanded: _.has(J.node_id),
          selectedBrand: R[J.node_id] || J.brand,
          selectedVersion: O[J.node_id] || J.latest_version || J.installed_version,
          isSubmitting: !!A[J.node_id],
          errorMessage: T[J.node_id],
          onToggle: ht,
          onBrandChange: Kt,
          onVersionChange: Ot,
          onFlash: jt
        },
        J.node_id
      )) })
    ] })
  ] });
}, uh = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}.container{width:100%}@media(min-width:640px){.container{max-width:640px}}@media(min-width:768px){.container{max-width:768px}}@media(min-width:1024px){.container{max-width:1024px}}@media(min-width:1280px){.container{max-width:1280px}}@media(min-width:1536px){.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.sticky{position:sticky}.inset-0{inset:0}.left-0{left:0}.left-3{left:.75rem}.left-3\\.5{left:.875rem}.right-2\\.5{right:.625rem}.right-4{right:1rem}.top-1\\/2{top:50%}.top-4{top:1rem}.top-full{top:100%}.z-50{z-index:50}.m-0{margin:0}.m-2{margin:.5rem}.-mx-1{margin-left:-.25rem;margin-right:-.25rem}.mx-1{margin-left:.25rem;margin-right:.25rem}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.my-3{margin-top:.75rem;margin-bottom:.75rem}.mb-1\\.5{margin-bottom:.375rem}.mb-2{margin-bottom:.5rem}.mb-3{margin-bottom:.75rem}.mb-4{margin-bottom:1rem}.mb-6{margin-bottom:1.5rem}.ml-2{margin-left:.5rem}.ml-3{margin-left:.75rem}.mr-1{margin-right:.25rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-1\\.5{margin-top:.375rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.block{display:block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.h-10{height:2.5rem}.h-2{height:.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-6{height:1.5rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-full{height:100%}.h-px{height:1px}.max-h-64{max-height:16rem}.max-h-\\[58vh\\]{max-height:58vh}.max-h-\\[80vh\\]{max-height:80vh}.max-h-\\[92vh\\]{max-height:92vh}.min-h-\\[360px\\]{min-height:360px}.min-h-full{min-height:100%}.min-h-screen{min-height:100vh}.w-10{width:2.5rem}.w-2{width:.5rem}.w-2\\.5{width:.625rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-5{width:1.25rem}.w-6{width:1.5rem}.w-8{width:2rem}.w-9{width:2.25rem}.w-full{width:100%}.w-px{width:1px}.min-w-0{min-width:0px}.min-w-\\[220px\\]{min-width:220px}.min-w-\\[8rem\\]{min-width:8rem}.max-w-4xl{max-width:56rem}.max-w-6xl{max-width:72rem}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-xl{max-width:36rem}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-180{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes ping{75%,to{transform:scale(2);opacity:0}}.animate-ping{animation:ping 1s cubic-bezier(0,0,.2,1) infinite}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-pointer{cursor:pointer}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.select-text{-webkit-user-select:text;-moz-user-select:text;user-select:text}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-center{align-items:center}.items-stretch{align-items:stretch}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-3\\.5{gap:.875rem}.gap-4{gap:1rem}.space-y-0\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.125rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.125rem * var(--tw-space-y-reverse))}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-2\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.625rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.625rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-3\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.875rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.875rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.self-start{align-self:flex-start}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.whitespace-pre-wrap{white-space:pre-wrap}.break-all{word-break:break-all}.rounded{border-radius:.25rem}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:var(--radius)}.rounded-md{border-radius:calc(var(--radius) - 2px)}.rounded-sm{border-radius:calc(var(--radius) - 4px)}.rounded-xl{border-radius:.75rem}.border{border-width:1px}.border-b{border-bottom-width:1px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-\\[var\\(--ha-card-border\\,rgba\\(255\\,255\\,255\\,0\\.1\\)\\)\\]{border-color:var(--ha-card-border,rgba(255,255,255,.1))}.border-\\[var\\(--ha-card-border\\,rgba\\(255\\,255\\,255\\,0\\.12\\)\\)\\]{border-color:var(--ha-card-border,rgba(255,255,255,.12))}.border-\\[var\\(--ha-card-border\\,rgba\\(255\\,255\\,255\\,0\\.15\\)\\)\\]{border-color:var(--ha-card-border,rgba(255,255,255,.15))}.border-\\[var\\(--ha-card-border\\,rgba\\(255\\,255\\,255\\,0\\.18\\)\\)\\]{border-color:var(--ha-card-border,rgba(255,255,255,.18))}.border-amber-500\\/30{border-color:#f59e0b4d}.border-amber-500\\/40{border-color:#f59e0b66}.border-border{border-color:hsl(var(--border))}.border-cyan-500\\/30{border-color:#06b6d44d}.border-emerald-500\\/20{border-color:#10b98133}.border-emerald-500\\/30{border-color:#10b9814d}.border-indigo-500\\/30{border-color:#6366f14d}.border-rose-500\\/20{border-color:#f43f5e33}.border-rose-500\\/30{border-color:#f43f5e4d}.border-rose-900\\/50{border-color:#88133780}.border-sky-500\\/30{border-color:#0ea5e94d}.border-sky-500\\/40{border-color:#0ea5e966}.border-slate-700{--tw-border-opacity: 1;border-color:rgb(51 65 85 / var(--tw-border-opacity, 1))}.border-slate-700\\/50{border-color:#33415580}.border-slate-700\\/60{border-color:#33415599}.border-slate-800{--tw-border-opacity: 1;border-color:rgb(30 41 59 / var(--tw-border-opacity, 1))}.border-slate-800\\/80{border-color:#1e293bcc}.border-transparent{border-color:transparent}.bg-\\[\\#070a10\\]{--tw-bg-opacity: 1;background-color:rgb(7 10 16 / var(--tw-bg-opacity, 1))}.bg-\\[var\\(--ha-bg\\,\\#0b0f19\\)\\]{background-color:var(--ha-bg,#0b0f19)}.bg-\\[var\\(--ha-card\\,\\#111827\\)\\]{background-color:var(--ha-card,#111827)}.bg-\\[var\\(--ha-card-border\\,rgba\\(255\\,255\\,255\\,0\\.1\\)\\)\\]{background-color:var(--ha-card-border,rgba(255,255,255,.1))}.bg-\\[var\\(--ha-card-border\\,rgba\\(255\\,255\\,255\\,0\\.12\\)\\)\\]{background-color:var(--ha-card-border,rgba(255,255,255,.12))}.bg-amber-500\\/10{background-color:#f59e0b1a}.bg-amber-500\\/20{background-color:#f59e0b33}.bg-amber-600{--tw-bg-opacity: 1;background-color:rgb(217 119 6 / var(--tw-bg-opacity, 1))}.bg-black\\/80{background-color:#000c}.bg-card{background-color:hsl(var(--card))}.bg-cyan-500\\/10{background-color:#06b6d41a}.bg-destructive{background-color:hsl(var(--destructive))}.bg-emerald-400{--tw-bg-opacity: 1;background-color:rgb(52 211 153 / var(--tw-bg-opacity, 1))}.bg-emerald-500{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.bg-emerald-500\\/10{background-color:#10b9811a}.bg-emerald-600{--tw-bg-opacity: 1;background-color:rgb(5 150 105 / var(--tw-bg-opacity, 1))}.bg-indigo-500\\/10{background-color:#6366f11a}.bg-primary{background-color:hsl(var(--primary))}.bg-rose-500{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.bg-rose-500\\/10{background-color:#f43f5e1a}.bg-rose-500\\/20{background-color:#f43f5e33}.bg-rose-600{--tw-bg-opacity: 1;background-color:rgb(225 29 72 / var(--tw-bg-opacity, 1))}.bg-rose-600\\/20{background-color:#e11d4833}.bg-rose-950\\/40{background-color:#4c051966}.bg-rose-950\\/60{background-color:#4c051999}.bg-secondary{background-color:hsl(var(--secondary))}.bg-sky-400{--tw-bg-opacity: 1;background-color:rgb(56 189 248 / var(--tw-bg-opacity, 1))}.bg-sky-500{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.bg-sky-500\\/10{background-color:#0ea5e91a}.bg-sky-500\\/15{background-color:#0ea5e926}.bg-sky-600{--tw-bg-opacity: 1;background-color:rgb(2 132 199 / var(--tw-bg-opacity, 1))}.bg-slate-800{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.bg-slate-800\\/80{background-color:#1e293bcc}.bg-slate-900{--tw-bg-opacity: 1;background-color:rgb(15 23 42 / var(--tw-bg-opacity, 1))}.bg-slate-900\\/90{background-color:#0f172ae6}.bg-slate-950{--tw-bg-opacity: 1;background-color:rgb(2 6 23 / var(--tw-bg-opacity, 1))}.bg-transparent{background-color:transparent}.bg-white\\/20{background-color:#fff3}.bg-gradient-to-r{background-image:linear-gradient(to right,var(--tw-gradient-stops))}.from-sky-500{--tw-gradient-from: #0ea5e9 var(--tw-gradient-from-position);--tw-gradient-to: rgb(14 165 233 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.to-blue-600{--tw-gradient-to: #2563eb var(--tw-gradient-to-position)}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1\\.5{padding:.375rem}.p-2{padding:.5rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-6{padding:1.5rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-3\\.5{padding-left:.875rem;padding-right:.875rem}.px-4{padding-left:1rem;padding-right:1rem}.px-8{padding-left:2rem;padding-right:2rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-16{padding-top:4rem;padding-bottom:4rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-4{padding-top:1rem;padding-bottom:1rem}.pb-1{padding-bottom:.25rem}.pb-3{padding-bottom:.75rem}.pb-32{padding-bottom:8rem}.pl-10{padding-left:2.5rem}.pl-3{padding-left:.75rem}.pl-7{padding-left:1.75rem}.pr-3{padding-right:.75rem}.pr-3\\.5{padding-right:.875rem}.pr-6{padding-right:1.5rem}.pr-8{padding-right:2rem}.pt-0{padding-top:0}.pt-1{padding-top:.25rem}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.text-left{text-align:left}.text-center{text-align:center}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.font-sans{font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-base{font-size:1rem;line-height:1.5rem}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xs{font-size:.75rem;line-height:1rem}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.leading-none{line-height:1}.leading-relaxed{line-height:1.625}.tracking-tight{letter-spacing:-.025em}.tracking-wider{letter-spacing:.05em}.text-\\[var\\(--ha-text-primary\\,\\#f3f4f6\\)\\]{color:var(--ha-text-primary,#f3f4f6)}.text-\\[var\\(--ha-text-secondary\\,\\#9ca3af\\)\\]{color:var(--ha-text-secondary,#9ca3af)}.text-amber-100{--tw-text-opacity: 1;color:rgb(254 243 199 / var(--tw-text-opacity, 1))}.text-amber-200{--tw-text-opacity: 1;color:rgb(253 230 138 / var(--tw-text-opacity, 1))}.text-amber-200\\/80{color:#fde68acc}.text-amber-300{--tw-text-opacity: 1;color:rgb(252 211 77 / var(--tw-text-opacity, 1))}.text-amber-400{--tw-text-opacity: 1;color:rgb(251 191 36 / var(--tw-text-opacity, 1))}.text-card-foreground{color:hsl(var(--card-foreground))}.text-cyan-400{--tw-text-opacity: 1;color:rgb(34 211 238 / var(--tw-text-opacity, 1))}.text-destructive-foreground{color:hsl(var(--destructive-foreground))}.text-emerald-300{--tw-text-opacity: 1;color:rgb(110 231 183 / var(--tw-text-opacity, 1))}.text-emerald-400{--tw-text-opacity: 1;color:rgb(52 211 153 / var(--tw-text-opacity, 1))}.text-foreground{color:hsl(var(--foreground))}.text-indigo-300{--tw-text-opacity: 1;color:rgb(165 180 252 / var(--tw-text-opacity, 1))}.text-muted-foreground{color:hsl(var(--muted-foreground))}.text-primary{color:hsl(var(--primary))}.text-primary-foreground{color:hsl(var(--primary-foreground))}.text-purple-400{--tw-text-opacity: 1;color:rgb(192 132 252 / var(--tw-text-opacity, 1))}.text-rose-200{--tw-text-opacity: 1;color:rgb(254 205 211 / var(--tw-text-opacity, 1))}.text-rose-300{--tw-text-opacity: 1;color:rgb(253 164 175 / var(--tw-text-opacity, 1))}.text-rose-300\\/80{color:#fda4afcc}.text-rose-400{--tw-text-opacity: 1;color:rgb(251 113 133 / var(--tw-text-opacity, 1))}.text-rose-400\\/60{color:#fb718599}.text-rose-500{--tw-text-opacity: 1;color:rgb(244 63 94 / var(--tw-text-opacity, 1))}.text-secondary-foreground{color:hsl(var(--secondary-foreground))}.text-sky-300{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.text-sky-400{--tw-text-opacity: 1;color:rgb(56 189 248 / var(--tw-text-opacity, 1))}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-300{--tw-text-opacity: 1;color:rgb(203 213 225 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-slate-600{--tw-text-opacity: 1;color:rgb(71 85 105 / var(--tw-text-opacity, 1))}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline-offset-4{text-underline-offset:4px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-75{opacity:.75}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-inner{--tw-shadow: inset 0 2px 4px 0 rgb(0 0 0 / .05);--tw-shadow-colored: inset 0 2px 4px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-100{transition-duration:.1s}.duration-150{transition-duration:.15s}.duration-200{transition-duration:.2s}.duration-300{transition-duration:.3s}@keyframes enter{0%{opacity:var(--tw-enter-opacity, 1);transform:translate3d(var(--tw-enter-translate-x, 0),var(--tw-enter-translate-y, 0),0) scale3d(var(--tw-enter-scale, 1),var(--tw-enter-scale, 1),var(--tw-enter-scale, 1)) rotate(var(--tw-enter-rotate, 0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity, 1);transform:translate3d(var(--tw-exit-translate-x, 0),var(--tw-exit-translate-y, 0),0) scale3d(var(--tw-exit-scale, 1),var(--tw-exit-scale, 1),var(--tw-exit-scale, 1)) rotate(var(--tw-exit-rotate, 0))}}.animate-in{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.fade-in{--tw-enter-opacity: 0}.fade-in-50{--tw-enter-opacity: .5}.zoom-in-95{--tw-enter-scale: .95}.duration-100{animation-duration:.1s}.duration-150{animation-duration:.15s}.duration-200{animation-duration:.2s}.duration-300{animation-duration:.3s}:host{display:block;height:100%;box-sizing:border-box;overflow-y:auto;-webkit-overflow-scrolling:touch}:host,:root,.openhvac-scope{--radius: .5rem;--ha-bg: var(--primary-background-color, #0b0f19);--ha-card: var(--card-background-color, var(--ha-card-background, #111827));--ha-card-subtle: var(--secondary-background-color, #1a2234);--ha-card-border: var(--divider-color, rgba(255, 255, 255, .12));--ha-primary: var(--primary-color, #0284c7);--ha-text-primary: var(--primary-text-color, #f3f4f6);--ha-text-secondary: var(--secondary-text-color, #9ca3af);--ha-success: var(--success-color, #10b981);--ha-warning: var(--warning-color, #f59e0b);--ha-error: var(--error-color, #ef4444);font-size:14px;line-height:1.5;font-family:var(--ha-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif);color:var(--ha-text-primary);background-color:var(--ha-bg)}.ha-react-app-root{min-height:100%;width:100%;box-sizing:border-box}*,*:before,*:after{box-sizing:border-box}::-webkit-scrollbar{width:6px;height:6px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#ffffff26;border-radius:3px}::-webkit-scrollbar-thumb:hover{background:#ffffff4d}.selection\\:bg-sky-500 *::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500 *::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30 *::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30 *::selection{background-color:#0ea5e94d}.selection\\:text-white *::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white *::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:bg-sky-500::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30::selection{background-color:#0ea5e94d}.selection\\:text-white::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.placeholder\\:text-slate-600::-moz-placeholder{--tw-text-opacity: 1;color:rgb(71 85 105 / var(--tw-text-opacity, 1))}.placeholder\\:text-slate-600::placeholder{--tw-text-opacity: 1;color:rgb(71 85 105 / var(--tw-text-opacity, 1))}.hover\\:bg-accent:hover{background-color:hsl(var(--accent))}.hover\\:bg-amber-500:hover{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.hover\\:bg-destructive\\/80:hover{background-color:hsl(var(--destructive) / .8)}.hover\\:bg-destructive\\/90:hover{background-color:hsl(var(--destructive) / .9)}.hover\\:bg-emerald-500:hover{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.hover\\:bg-primary\\/80:hover{background-color:hsl(var(--primary) / .8)}.hover\\:bg-primary\\/90:hover{background-color:hsl(var(--primary) / .9)}.hover\\:bg-rose-500:hover{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.hover\\:bg-rose-500\\/30:hover{background-color:#f43f5e4d}.hover\\:bg-rose-600\\/40:hover{background-color:#e11d4866}.hover\\:bg-secondary\\/80:hover{background-color:hsl(var(--secondary) / .8)}.hover\\:bg-sky-500:hover{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-700:hover{--tw-bg-opacity: 1;background-color:rgb(51 65 85 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-800:hover{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-800\\/30:hover{background-color:#1e293b4d}.hover\\:bg-slate-800\\/40:hover{background-color:#1e293b66}.hover\\:bg-slate-900\\/50:hover{background-color:#0f172a80}.hover\\:from-sky-400:hover{--tw-gradient-from: #38bdf8 var(--tw-gradient-from-position);--tw-gradient-to: rgb(56 189 248 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.hover\\:to-blue-500:hover{--tw-gradient-to: #3b82f6 var(--tw-gradient-to-position)}.hover\\:text-accent-foreground:hover{color:hsl(var(--accent-foreground))}.hover\\:text-white:hover{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:underline:hover{text-decoration-line:underline}.focus\\:border-emerald-500\\/50:focus{border-color:#10b98180}.focus\\:border-sky-500\\/50:focus{border-color:#0ea5e980}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-1:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-emerald-500\\/30:focus{--tw-ring-color: rgb(16 185 129 / .3)}.focus\\:ring-ring:focus{--tw-ring-color: hsl(var(--ring))}.focus\\:ring-sky-500:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(14 165 233 / var(--tw-ring-opacity, 1))}.focus\\:ring-offset-2:focus{--tw-ring-offset-width: 2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-1:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-color: hsl(var(--ring))}.active\\:bg-rose-500\\/40:active{background-color:#f43f5e66}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-50:disabled{opacity:.5}@media(min-width:640px){.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:items-center{align-items:center}.sm\\:justify-end{justify-content:flex-end}.sm\\:space-x-2>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(.5rem * var(--tw-space-x-reverse));margin-left:calc(.5rem * calc(1 - var(--tw-space-x-reverse)))}.sm\\:self-center{align-self:center}.sm\\:p-5{padding:1.25rem}.sm\\:p-6{padding:1.5rem}.sm\\:px-6{padding-left:1.5rem;padding-right:1.5rem}.sm\\:pb-0{padding-bottom:0}.sm\\:text-left{text-align:left}.sm\\:text-xl{font-size:1.25rem;line-height:1.75rem}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:hidden{display:none}.md\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}}@media(min-width:1024px){.lg\\:grid-cols-6{grid-template-columns:repeat(6,minmax(0,1fr))}}', Ly = Gm({
  component: Yy,
  styles: uh,
  onHassChange: (s) => re.getState().setHass(s)
}), Gy = ({
  hass: s,
  config: g
}) => {
  const d = re((M) => M.hass), o = re((M) => M.selectedBrands), _ = re((M) => M.selectedVersions), N = re((M) => M.submitting), C = re((M) => M.errors), R = re((M) => M.setSelectedBrand), O = re((M) => M.setSelectedVersion), A = re((M) => M.flashEntity), T = s || d, m = $u.useMemo(() => {
    if (g?.entity) return g.entity;
    if (T?.states) {
      const M = Object.keys(T.states).find(
        (G) => G.startsWith("update.linkerlabs_") || G.startsWith("update.") && G.includes("openhvac")
      );
      return M || Object.keys(T.states).find((G) => G.startsWith("update."));
    }
  }, [g?.entity, T?.states]), j = m ? T?.states[m] : void 0, H = j?.attributes || {}, Q = !!(j && j.state !== "unavailable"), rt = Math.min(Math.max(H.update_percentage ?? 0, 0), 100), F = !!(H.in_progress || m && N[m]), st = (H.current_brand || "mitsubishi").toLowerCase(), ht = H.installed_version || (j?.state !== "off" && j?.state !== "on" && j?.state !== "unavailable" ? j?.state : "v1.0.0") || "v1.0.0", Kt = H.hw_revision || "Rev 1.0", Ot = H.active_partition || "ota_0", jt = H.status_message || `Flashing target partition (${rt}%)...`, Ht = H.available_brands && H.available_brands.length > 0 ? H.available_brands : ["mitsubishi", "daikin", "panasonic", "hisense", "midea"], K = H.available_versions && H.available_versions.length > 0 ? H.available_versions : [ht, H.latest_version].filter(Boolean);
  if (k.useEffect(() => {
    if (m) {
      if (!o[m] && Ht.length > 0) {
        const M = Ht.includes(st) ? st : Ht[0];
        R(m, M);
      }
      if (!_[m] && K.length > 0) {
        const M = H.latest_version || ht;
        O(m, M);
      }
    }
  }, [
    m,
    o,
    _,
    Ht,
    K,
    st,
    ht,
    H.latest_version,
    R,
    O
  ]), !T || !m)
    return /* @__PURE__ */ c.jsx("div", { className: "p-4 text-xs text-[var(--ha-text-secondary,#9ca3af)]", children: "Searching for OpenHVAC firmware entities..." });
  if (!j)
    return /* @__PURE__ */ c.jsxs("div", { className: "p-4 text-xs text-rose-400", children: [
      "Entity ",
      /* @__PURE__ */ c.jsx("strong", { children: m }),
      " not found in Home Assistant."
    ] });
  const lt = o[m] || st, Ct = _[m] || H.latest_version || ht, B = !!N[m], it = C[m], tt = g?.title || H.device_name || (H.mac_suffix ? `OpenHVAC — ${H.mac_suffix}` : "OpenHVAC"), Bt = [
    H.serial_number ? `SN: ${H.serial_number}` : "Firmware Manager",
    H.area ? `Area: ${H.area}` : null,
    H.ip_address ? H.ip_address : null
  ].filter(Boolean), J = () => {
    A(m, lt, Ct);
  }, dt = !!H.latest_version && H.latest_version !== ht;
  return /* @__PURE__ */ c.jsxs("div", { className: "rounded-xl border border-[var(--ha-card-border,rgba(255,255,255,0.12))] bg-[var(--ha-card,#111827)] text-[var(--ha-text-primary,#f3f4f6)] shadow-sm p-4 space-y-4 font-sans select-none", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ c.jsx("div", { className: "h-8 w-8 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0", children: /* @__PURE__ */ c.jsx(Iu, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsx("h3", { className: "text-sm font-semibold text-[var(--ha-text-primary,#f3f4f6)] tracking-tight", children: tt }),
          /* @__PURE__ */ c.jsx("p", { className: "text-[11px] text-[var(--ha-text-secondary,#9ca3af)]", children: Bt.join(" • ") })
        ] })
      ] }),
      /* @__PURE__ */ c.jsx(Hy, { rev: Kt })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
      H.mac_suffix && /* @__PURE__ */ c.jsxs("span", { className: "text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700/60", children: [
        "SN: ",
        H.mac_suffix
      ] }),
      /* @__PURE__ */ c.jsx(Dy, { isOnline: Q }),
      /* @__PURE__ */ c.jsx(ah, { brand: st }),
      /* @__PURE__ */ c.jsx(nh, { slot: Ot }),
      /* @__PURE__ */ c.jsx(lh, { version: ht, hasUpdate: dt }),
      /* @__PURE__ */ c.jsxs("span", { className: "text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1 font-medium", children: [
        /* @__PURE__ */ c.jsx(Yv, { className: "h-3 w-3" }),
        " CRC-32 OK"
      ] })
    ] }),
    /* @__PURE__ */ c.jsx(
      th,
      {
        id: m,
        currentBrand: st,
        currentVersion: ht,
        latestVersion: H.latest_version,
        availableBrands: Ht,
        availableVersions: K,
        isOnline: Q,
        isFlashing: F,
        progress: rt,
        statusMessage: jt,
        selectedBrand: lt,
        selectedVersion: Ct,
        isSubmitting: B,
        errorMessage: it,
        onBrandChange: (M) => R(m, M),
        onVersionChange: (M) => O(m, M),
        onFlash: J,
        buttonLabel: "Flash Engine via LAN",
        compact: !0
      }
    )
  ] });
}, Qy = Gm({
  component: Gy,
  styles: uh,
  cardSize: 4,
  getStubConfig: (s, g) => {
    if (g && g.length > 0) {
      const d = g.find(
        (o) => o.includes("firmware") || o.startsWith("update.")
      );
      if (d) return { entity: d };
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
  customElements.get("openhvac-card") || customElements.define("openhvac-card", Qy);
} catch {
}
try {
  customElements.get("openhvac-panel") || customElements.define("openhvac-panel", Ly);
} catch {
}
window.customCards = window.customCards || [];
window.customCards.some((s) => s.type === "openhvac-card") || window.customCards.push({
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
  gv as HassErrorBoundary,
  Qy as OpenHVACCard,
  Ly as OpenHVACPanel,
  Lm as PortalContext,
  hv as PortalProvider,
  yv as adoptStylesheet,
  vv as createAdoptedStylesheet,
  Gm as createHassElement,
  mv as usePortalContainer
};
