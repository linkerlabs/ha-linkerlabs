function iv(s) {
  return s && s.__esModule && Object.prototype.hasOwnProperty.call(s, "default") ? s.default : s;
}
var Rs = { exports: {} }, oi = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Sm;
function uv() {
  if (Sm) return oi;
  Sm = 1;
  var s = Symbol.for("react.transitional.element"), m = Symbol.for("react.fragment");
  function d(o, N, _) {
    var A = null;
    if (_ !== void 0 && (A = "" + _), N.key !== void 0 && (A = "" + N.key), "key" in N) {
      _ = {};
      for (var R in N)
        R !== "key" && (_[R] = N[R]);
    } else _ = N;
    return N = _.ref, {
      $$typeof: s,
      type: o,
      key: A,
      ref: N !== void 0 ? N : null,
      props: _
    };
  }
  return oi.Fragment = m, oi.jsx = d, oi.jsxs = d, oi;
}
var Nm;
function cv() {
  return Nm || (Nm = 1, Rs.exports = uv()), Rs.exports;
}
var c = cv(), Hs = { exports: {} }, fi = {}, Us = { exports: {} }, Bs = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var _m;
function rv() {
  return _m || (_m = 1, (function(s) {
    function m(M, Q) {
      var $ = M.length;
      M.push(Q);
      t: for (; 0 < $; ) {
        var Nt = $ - 1 >>> 1, yt = M[Nt];
        if (0 < N(yt, Q))
          M[Nt] = Q, M[$] = yt, $ = Nt;
        else break t;
      }
    }
    function d(M) {
      return M.length === 0 ? null : M[0];
    }
    function o(M) {
      if (M.length === 0) return null;
      var Q = M[0], $ = M.pop();
      if ($ !== Q) {
        M[0] = $;
        t: for (var Nt = 0, yt = M.length, xe = yt >>> 1; Nt < xe; ) {
          var ca = 2 * (Nt + 1) - 1, Pa = M[ca], v = ca + 1, D = M[v];
          if (0 > N(Pa, $))
            v < yt && 0 > N(D, Pa) ? (M[Nt] = D, M[v] = $, Nt = v) : (M[Nt] = Pa, M[ca] = $, Nt = ca);
          else if (v < yt && 0 > N(D, $))
            M[Nt] = D, M[v] = $, Nt = v;
          else break t;
        }
      }
      return Q;
    }
    function N(M, Q) {
      var $ = M.sortIndex - Q.sortIndex;
      return $ !== 0 ? $ : M.id - Q.id;
    }
    if (s.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var _ = performance;
      s.unstable_now = function() {
        return _.now();
      };
    } else {
      var A = Date, R = A.now();
      s.unstable_now = function() {
        return A.now() - R;
      };
    }
    var O = [], C = [], T = 1, g = null, j = 3, U = !1, G = !1, ut = !1, J = !1, dt = typeof setTimeout == "function" ? setTimeout : null, ht = typeof clearTimeout == "function" ? clearTimeout : null, kt = typeof setImmediate < "u" ? setImmediate : null;
    function Ot(M) {
      for (var Q = d(C); Q !== null; ) {
        if (Q.callback === null) o(C);
        else if (Q.startTime <= M)
          o(C), Q.sortIndex = Q.expirationTime, m(O, Q);
        else break;
        Q = d(C);
      }
    }
    function jt(M) {
      if (ut = !1, Ot(M), !G)
        if (d(O) !== null)
          G = !0, Ht || (Ht = !0, P());
        else {
          var Q = d(C);
          Q !== null && nt(jt, Q.startTime - M);
        }
    }
    var Ht = !1, F = -1, lt = 5, Ct = -1;
    function B() {
      return J ? !0 : !(s.unstable_now() - Ct < lt);
    }
    function ct() {
      if (J = !1, Ht) {
        var M = s.unstable_now();
        Ct = M;
        var Q = !0;
        try {
          t: {
            G = !1, ut && (ut = !1, ht(F), F = -1), U = !0;
            var $ = j;
            try {
              e: {
                for (Ot(M), g = d(O); g !== null && !(g.expirationTime > M && B()); ) {
                  var Nt = g.callback;
                  if (typeof Nt == "function") {
                    g.callback = null, j = g.priorityLevel;
                    var yt = Nt(
                      g.expirationTime <= M
                    );
                    if (M = s.unstable_now(), typeof yt == "function") {
                      g.callback = yt, Ot(M), Q = !0;
                      break e;
                    }
                    g === d(O) && o(O), Ot(M);
                  } else o(O);
                  g = d(O);
                }
                if (g !== null) Q = !0;
                else {
                  var xe = d(C);
                  xe !== null && nt(
                    jt,
                    xe.startTime - M
                  ), Q = !1;
                }
              }
              break t;
            } finally {
              g = null, j = $, U = !1;
            }
            Q = void 0;
          }
        } finally {
          Q ? P() : Ht = !1;
        }
      }
    }
    var P;
    if (typeof kt == "function")
      P = function() {
        kt(ct);
      };
    else if (typeof MessageChannel < "u") {
      var Bt = new MessageChannel(), tt = Bt.port2;
      Bt.port1.onmessage = ct, P = function() {
        tt.postMessage(null);
      };
    } else
      P = function() {
        dt(ct, 0);
      };
    function nt(M, Q) {
      F = dt(function() {
        M(s.unstable_now());
      }, Q);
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
          var Q = 3;
          break;
        default:
          Q = j;
      }
      var $ = j;
      j = Q;
      try {
        return M();
      } finally {
        j = $;
      }
    }, s.unstable_requestPaint = function() {
      J = !0;
    }, s.unstable_runWithPriority = function(M, Q) {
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
      var $ = j;
      j = M;
      try {
        return Q();
      } finally {
        j = $;
      }
    }, s.unstable_scheduleCallback = function(M, Q, $) {
      var Nt = s.unstable_now();
      switch (typeof $ == "object" && $ !== null ? ($ = $.delay, $ = typeof $ == "number" && 0 < $ ? Nt + $ : Nt) : $ = Nt, M) {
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
      return yt = $ + yt, M = {
        id: T++,
        callback: Q,
        priorityLevel: M,
        startTime: $,
        expirationTime: yt,
        sortIndex: -1
      }, $ > Nt ? (M.sortIndex = $, m(C, M), d(O) === null && M === d(C) && (ut ? (ht(F), F = -1) : ut = !0, nt(jt, $ - Nt))) : (M.sortIndex = yt, m(O, M), G || U || (G = !0, Ht || (Ht = !0, P()))), M;
    }, s.unstable_shouldYield = B, s.unstable_wrapCallback = function(M) {
      var Q = j;
      return function() {
        var $ = j;
        j = Q;
        try {
          return M.apply(this, arguments);
        } finally {
          j = $;
        }
      };
    };
  })(Bs)), Bs;
}
var Tm;
function sv() {
  return Tm || (Tm = 1, Us.exports = rv()), Us.exports;
}
var qs = { exports: {} }, I = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var zm;
function ov() {
  if (zm) return I;
  zm = 1;
  var s = Symbol.for("react.transitional.element"), m = Symbol.for("react.portal"), d = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), N = Symbol.for("react.profiler"), _ = Symbol.for("react.consumer"), A = Symbol.for("react.context"), R = Symbol.for("react.forward_ref"), O = Symbol.for("react.suspense"), C = Symbol.for("react.memo"), T = Symbol.for("react.lazy"), g = Symbol.for("react.activity"), j = Symbol.for("react.view_transition"), U = Symbol.iterator;
  function G(v) {
    return v === null || typeof v != "object" ? null : (v = U && v[U] || v["@@iterator"], typeof v == "function" ? v : null);
  }
  var ut = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, J = Object.assign, dt = {};
  function ht(v, D, Z) {
    this.props = v, this.context = D, this.refs = dt, this.updater = Z || ut;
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
  function kt() {
  }
  kt.prototype = ht.prototype;
  function Ot(v, D, Z) {
    this.props = v, this.context = D, this.refs = dt, this.updater = Z || ut;
  }
  var jt = Ot.prototype = new kt();
  jt.constructor = Ot, J(jt, ht.prototype), jt.isPureReactComponent = !0;
  var Ht = Array.isArray;
  function F() {
  }
  var lt = { H: null, A: null, T: null, S: null }, Ct = Object.prototype.hasOwnProperty;
  function B(v, D, Z) {
    var k = Z.ref;
    return {
      $$typeof: s,
      type: v,
      key: D,
      ref: k !== void 0 ? k : null,
      props: Z
    };
  }
  function ct(v, D) {
    return B(v.type, D, v.props);
  }
  function P(v) {
    return typeof v == "object" && v !== null && v.$$typeof === s;
  }
  function Bt(v) {
    var D = { "=": "=0", ":": "=2" };
    return "$" + v.replace(/[=:]/g, function(Z) {
      return D[Z];
    });
  }
  var tt = /\/+/g;
  function nt(v, D) {
    return typeof v == "object" && v !== null && v.key != null ? Bt("" + v.key) : D.toString(36);
  }
  function M(v) {
    switch (v.status) {
      case "fulfilled":
        return v.value;
      case "rejected":
        throw v.reason;
      default:
        switch (typeof v.status == "string" ? v.then(F, F) : (v.status = "pending", v.then(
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
  function Q(v, D, Z, k, gt) {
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
            case m:
              xt = !0;
              break;
            case T:
              return xt = v._init, Q(
                xt(v._payload),
                D,
                Z,
                k,
                gt
              );
          }
      }
    if (xt)
      return gt = gt(v), xt = k === "" ? "." + nt(v, 0) : k, Ht(gt) ? (Z = "", xt != null && (Z = xt.replace(tt, "$&/") + "/"), Q(gt, D, Z, "", function(ra) {
        return ra;
      })) : gt != null && (P(gt) && (gt = ct(
        gt,
        Z + (gt.key == null || v && v.key === gt.key ? "" : ("" + gt.key).replace(
          tt,
          "$&/"
        ) + "/") + xt
      )), D.push(gt)), 1;
    xt = 0;
    var Y = k === "" ? "." : k + ":";
    if (Ht(v))
      for (var W = 0; W < v.length; W++)
        k = v[W], bt = Y + nt(k, W), xt += Q(
          k,
          D,
          Z,
          bt,
          gt
        );
    else if (W = G(v), typeof W == "function")
      for (v = W.call(v), W = 0; !(k = v.next()).done; )
        k = k.value, bt = Y + nt(k, W++), xt += Q(
          k,
          D,
          Z,
          bt,
          gt
        );
    else if (bt === "object") {
      if (typeof v.then == "function")
        return Q(
          M(v),
          D,
          Z,
          k,
          gt
        );
      throw D = String(v), Error(
        "Objects are not valid as a React child (found: " + (D === "[object Object]" ? "object with keys {" + Object.keys(v).join(", ") + "}" : D) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return xt;
  }
  function $(v, D, Z) {
    if (v == null) return v;
    var k = [], gt = 0;
    return Q(v, k, "", "", function(bt) {
      return D.call(Z, bt, gt++);
    }), k;
  }
  function Nt(v) {
    if (v._status === -1) {
      var D = v._result, Z = D();
      Z.then(
        function(k) {
          (v._status === 0 || v._status === -1) && (v._status = 1, v._result = k, Z.status === void 0 && (Z.status = "fulfilled", Z.value = k));
        },
        function(k) {
          (v._status === 0 || v._status === -1) && (v._status = 2, v._result = k, Z.status === void 0 && (Z.status = "rejected", Z.reason = k));
        }
      ), v._status === -1 && (v._status = 0, v._result = Z);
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
    var D = lt.T, Z = {};
    Z.types = D !== null ? D.types : null, lt.T = Z;
    try {
      var k = v(), gt = lt.S;
      gt !== null && gt(Z, k), typeof k == "object" && k !== null && typeof k.then == "function" && k.then(F, yt);
    } catch (bt) {
      yt(bt);
    } finally {
      D !== null && Z.types !== null && (D.types = Z.types), lt.T = D;
    }
  }
  function ca(v) {
    var D = lt.T;
    if (D !== null) {
      var Z = D.types;
      Z === null ? D.types = [v] : Z.indexOf(v) === -1 && Z.push(v);
    } else xe(ca.bind(null, v));
  }
  var Pa = {
    map: $,
    forEach: function(v, D, Z) {
      $(
        v,
        function() {
          D.apply(this, arguments);
        },
        Z
      );
    },
    count: function(v) {
      var D = 0;
      return $(v, function() {
        D++;
      }), D;
    },
    toArray: function(v) {
      return $(v, function(D) {
        return D;
      }) || [];
    },
    only: function(v) {
      if (!P(v))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return v;
    }
  };
  return I.Activity = g, I.Children = Pa, I.Component = ht, I.Fragment = d, I.Profiler = N, I.PureComponent = Ot, I.StrictMode = o, I.Suspense = O, I.ViewTransition = j, I.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = lt, I.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(v) {
      return lt.H.useMemoCache(v);
    }
  }, I.addTransitionType = ca, I.cache = function(v) {
    return function() {
      return v.apply(null, arguments);
    };
  }, I.cacheSignal = function() {
    return null;
  }, I.cloneElement = function(v, D, Z) {
    if (v == null)
      throw Error(
        "The argument must be a React element, but you passed " + v + "."
      );
    var k = J({}, v.props), gt = v.key;
    if (D != null)
      for (bt in D.key !== void 0 && (gt = "" + D.key), D)
        !Ct.call(D, bt) || bt === "key" || bt === "__self" || bt === "__source" || bt === "ref" && D.ref === void 0 || (k[bt] = D[bt]);
    var bt = arguments.length - 2;
    if (bt === 1) k.children = Z;
    else if (1 < bt) {
      for (var xt = Array(bt), Y = 0; Y < bt; Y++)
        xt[Y] = arguments[Y + 2];
      k.children = xt;
    }
    return B(v.type, gt, k);
  }, I.createContext = function(v) {
    return v = {
      $$typeof: A,
      _currentValue: v,
      _currentValue2: v,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, v.Provider = v, v.Consumer = {
      $$typeof: _,
      _context: v
    }, v;
  }, I.createElement = function(v, D, Z) {
    var k, gt = {}, bt = null;
    if (D != null)
      for (k in D.key !== void 0 && (bt = "" + D.key), D)
        Ct.call(D, k) && k !== "key" && k !== "__self" && k !== "__source" && (gt[k] = D[k]);
    var xt = arguments.length - 2;
    if (xt === 1) gt.children = Z;
    else if (1 < xt) {
      for (var Y = Array(xt), W = 0; W < xt; W++)
        Y[W] = arguments[W + 2];
      gt.children = Y;
    }
    if (v && v.defaultProps)
      for (k in xt = v.defaultProps, xt)
        gt[k] === void 0 && (gt[k] = xt[k]);
    return B(v, bt, gt);
  }, I.createRef = function() {
    return { current: null };
  }, I.forwardRef = function(v) {
    return { $$typeof: R, render: v };
  }, I.isValidElement = P, I.lazy = function(v) {
    return {
      $$typeof: T,
      _payload: { _status: -1, _result: v },
      _init: Nt
    };
  }, I.memo = function(v, D) {
    return {
      $$typeof: C,
      type: v,
      compare: D === void 0 ? null : D
    };
  }, I.startTransition = xe, I.unstable_useCacheRefresh = function() {
    return lt.H.useCacheRefresh();
  }, I.use = function(v) {
    return lt.H.use(v);
  }, I.useActionState = function(v, D, Z) {
    return lt.H.useActionState(v, D, Z);
  }, I.useCallback = function(v, D) {
    return lt.H.useCallback(v, D);
  }, I.useContext = function(v) {
    return lt.H.useContext(v);
  }, I.useDebugValue = function() {
  }, I.useDeferredValue = function(v, D) {
    return lt.H.useDeferredValue(v, D);
  }, I.useEffect = function(v, D) {
    return lt.H.useEffect(v, D);
  }, I.useEffectEvent = function(v) {
    return lt.H.useEffectEvent(v);
  }, I.useId = function() {
    return lt.H.useId();
  }, I.useImperativeHandle = function(v, D, Z) {
    return lt.H.useImperativeHandle(v, D, Z);
  }, I.useInsertionEffect = function(v, D) {
    return lt.H.useInsertionEffect(v, D);
  }, I.useLayoutEffect = function(v, D) {
    return lt.H.useLayoutEffect(v, D);
  }, I.useMemo = function(v, D) {
    return lt.H.useMemo(v, D);
  }, I.useOptimistic = function(v, D) {
    return lt.H.useOptimistic(v, D);
  }, I.useReducer = function(v, D, Z) {
    return lt.H.useReducer(v, D, Z);
  }, I.useRef = function(v) {
    return lt.H.useRef(v);
  }, I.useState = function(v) {
    return lt.H.useState(v);
  }, I.useSyncExternalStore = function(v, D, Z) {
    return lt.H.useSyncExternalStore(
      v,
      D,
      Z
    );
  }, I.useTransition = function() {
    return lt.H.useTransition();
  }, I.version = "19.3.1", I;
}
var Em;
function Xs() {
  return Em || (Em = 1, qs.exports = ov()), qs.exports;
}
var Vs = { exports: {} }, ue = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var jm;
function fv() {
  if (jm) return ue;
  jm = 1;
  var s = Xs();
  function m(T) {
    var g = "https://react.dev/errors/" + T;
    if (1 < arguments.length) {
      g += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var j = 2; j < arguments.length; j++)
        g += "&args[]=" + encodeURIComponent(arguments[j]);
    }
    return "Minified React error #" + T + "; visit " + g + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function d() {
  }
  var o = {
    d: {
      f: d,
      r: function() {
        throw Error(m(522));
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
  }, N = Symbol.for("react.portal"), _ = Symbol.for("react.recoverable"), A = Symbol.for("react.optimistic_key");
  function R(T, g, j) {
    var U = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: N,
      key: U == null ? null : U === A ? A : "" + U,
      children: T,
      containerInfo: g,
      implementation: j
    };
  }
  var O = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function C(T, g) {
    if (T === "font") return "";
    if (typeof g == "string")
      return g === "use-credentials" ? g : "";
  }
  return ue.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, ue.browser = function(T) {
    return { $$typeof: _, _reason: T };
  }, ue.createPortal = function(T, g) {
    var j = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!g || g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11)
      throw Error(m(299));
    return R(T, g, null, j);
  }, ue.flushSync = function(T) {
    var g = O.T, j = o.p;
    try {
      if (O.T = null, o.p = 2, T) return T();
    } finally {
      O.T = g, o.p = j, o.d.f();
    }
  }, ue.preconnect = function(T, g) {
    typeof T == "string" && (g ? (g = g.crossOrigin, g = typeof g == "string" ? g === "use-credentials" ? g : "" : void 0) : g = null, o.d.C(T, g));
  }, ue.prefetchDNS = function(T) {
    typeof T == "string" && o.d.D(T);
  }, ue.preinit = function(T, g) {
    if (typeof T == "string" && g && typeof g.as == "string") {
      var j = g.as, U = C(j, g.crossOrigin), G = typeof g.integrity == "string" ? g.integrity : void 0, ut = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
      j === "style" ? o.d.S(
        T,
        typeof g.precedence == "string" ? g.precedence : void 0,
        {
          crossOrigin: U,
          integrity: G,
          fetchPriority: ut
        }
      ) : j === "script" && o.d.X(T, {
        crossOrigin: U,
        integrity: G,
        fetchPriority: ut,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0
      });
    }
  }, ue.preinitModule = function(T, g) {
    if (typeof T == "string")
      if (typeof g == "object" && g !== null) {
        if (g.as == null || g.as === "script") {
          var j = C(
            g.as,
            g.crossOrigin
          );
          o.d.M(T, {
            crossOrigin: j,
            integrity: typeof g.integrity == "string" ? g.integrity : void 0,
            nonce: typeof g.nonce == "string" ? g.nonce : void 0,
            fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0
          });
        }
      } else g == null && o.d.M(T);
  }, ue.preload = function(T, g) {
    if (typeof T == "string" && typeof g == "object" && g !== null && typeof g.as == "string") {
      var j = g.as, U = C(j, g.crossOrigin);
      o.d.L(T, j, {
        crossOrigin: U,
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
  }, ue.preloadModule = function(T, g) {
    if (typeof T == "string")
      if (g) {
        var j = C(g.as, g.crossOrigin);
        o.d.m(T, {
          as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
          crossOrigin: j,
          integrity: typeof g.integrity == "string" ? g.integrity : void 0,
          nonce: typeof g.nonce == "string" ? g.nonce : void 0,
          fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0
        });
      } else o.d.m(T);
  }, ue.requestFormReset = function(T) {
    o.d.r(T);
  }, ue.unstable_batchedUpdates = function(T, g) {
    return T(g);
  }, ue.useFormState = function(T, g, j) {
    return O.H.useFormState(T, g, j);
  }, ue.useFormStatus = function() {
    return O.H.useHostTransitionStatus();
  }, ue.version = "19.3.1", ue;
}
var Cm;
function Gm() {
  if (Cm) return Vs.exports;
  Cm = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (m) {
        console.error(m);
      }
  }
  return s(), Vs.exports = fv(), Vs.exports;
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
var Am;
function dv() {
  if (Am) return fi;
  Am = 1;
  var s = sv(), m = Xs(), d = Gm();
  function o(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var a = 2; a < arguments.length; a++)
        e += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function N(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function _(t) {
    for (var e = t, a = e; a && !a.alternate; )
      e = a, (e.flags & 4098) !== 0 && (t = e.return), a = e.return;
    for (; e.return; ) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function A(t) {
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
    if (_(t) !== t)
      throw Error(o(188));
  }
  function C(t) {
    var e = t.alternate;
    if (!e) {
      if (e = _(t), e === null) throw Error(o(188));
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
  function g(t, e, a, l, n, i) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && a(t, l, n, i) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && g(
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
  function U(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function G(t) {
    var e = [null, null], a = j(t);
    return a === null || ut(
      e,
      t,
      a.child,
      { foundSelf: !1 }
    ), e;
  }
  function ut(t, e, a, l) {
    for (; a !== null; ) {
      if (a === e) l.foundSelf = !0;
      else if (a.tag === 5 || a.tag === 27 || a.tag === 6) {
        if (l.foundSelf) return t[1] = a, !0;
        t[0] = a;
      } else if ((a.tag !== 22 || a.memoizedState === null) && ut(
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
  function J(t) {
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
  var dt = null, ht = null;
  function kt(t, e, a) {
    return t === a ? !0 : t === e ? (dt = t, !0) : !1;
  }
  function Ot(t, e, a) {
    return t === a ? (ht = t, !1) : t === e ? (ht !== null && (dt = t), !0) : !1;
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
  var F = Object.assign, lt = Symbol.for("react.element"), Ct = Symbol.for("react.transitional.element"), B = Symbol.for("react.portal"), ct = Symbol.for("react.fragment"), P = Symbol.for("react.strict_mode"), Bt = Symbol.for("react.profiler"), tt = Symbol.for("react.consumer"), nt = Symbol.for("react.context"), M = Symbol.for("react.forward_ref"), Q = Symbol.for("react.suspense"), $ = Symbol.for("react.suspense_list"), Nt = Symbol.for("react.memo"), yt = Symbol.for("react.lazy"), xe = Symbol.for("react.activity"), ca = Symbol.for("react.legacy_hidden"), Pa = Symbol.for("react.memo_cache_sentinel"), v = Symbol.for("react.view_transition"), D = Symbol.for("react.recoverable"), Z = Symbol.iterator;
  function k(t) {
    return t === null || typeof t != "object" ? null : (t = Z && t[Z] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var gt = Symbol.for("react.client.reference");
  function bt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === gt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case ct:
        return "Fragment";
      case Bt:
        return "Profiler";
      case P:
        return "StrictMode";
      case Q:
        return "Suspense";
      case $:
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
        case nt:
          return t.displayName || "Context";
        case tt:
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
  var xt = Array.isArray, Y = m.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, W = d.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ra = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Pu = [], Nl = -1;
  function Ke(t) {
    return { current: t };
  }
  function Pt(t) {
    0 > Nl || (t.current = Pu[Nl], Pu[Nl] = null, Nl--);
  }
  function Mt(t, e) {
    Nl++, Pu[Nl] = t.current, t.current = e;
  }
  var Je = Ke(null), vn = Ke(null), _a = Ke(null), mi = Ke(null);
  function hi(t, e) {
    switch (Mt(_a, e), Mt(vn, t), Mt(Je, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? O0(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = O0(e), t = M0(e, t);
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
  function _l() {
    Pt(Je), Pt(vn), Pt(_a);
  }
  function tc(t) {
    var e = t.memoizedState;
    e !== null && (dn._currentValue = e.memoizedState, Mt(mi, t)), e = Je.current;
    var a = M0(e, t.type);
    e !== a && (Mt(vn, t), Mt(Je, a));
  }
  function gi(t) {
    vn.current === t && (Pt(Je), Pt(vn)), mi.current === t && (Pt(mi), dn._currentValue = ra);
  }
  var ec, Fs;
  function Ta(t) {
    if (ec === void 0)
      try {
        throw Error();
      } catch (a) {
        var e = a.stack.trim().match(/\n( *(at )?)/);
        ec = e && e[1] || "", Fs = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + ec + t + Fs;
  }
  var ac = !1;
  function lc(t, e) {
    if (!t || ac) return "";
    ac = !0;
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
                } catch (H) {
                  var y = H;
                }
                Reflect.construct(t, [], E);
              } else {
                try {
                  E.call();
                } catch (H) {
                  y = H;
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
              } catch (H) {
                y = H;
              }
              (E = t()) && typeof E.catch == "function" && E.catch(function() {
              });
            }
          } catch (H) {
            if (H && y && typeof H.stack == "string")
              return [H.stack, y.stack];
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
      ac = !1, Error.prepareStackTrace = a;
    }
    return (a = t ? t.displayName || t.name : "") ? Ta(a) : "";
  }
  function sh(t, e) {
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
        return lc(t.type, !1);
      case 11:
        return lc(t.type.render, !1);
      case 1:
        return lc(t.type, !0);
      case 31:
        return Ta("Activity");
      case 30:
        return Ta("ViewTransition");
      default:
        return "";
    }
  }
  function Ws(t) {
    try {
      var e = "", a = null;
      do
        e += sh(t, a), a = t, t = t.return;
      while (t);
      return e;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var nc = Object.prototype.hasOwnProperty, ic = s.unstable_scheduleCallback, uc = s.unstable_cancelCallback, oh = s.unstable_shouldYield, fh = s.unstable_requestPaint, we = s.unstable_now, dh = s.unstable_getCurrentPriorityLevel, Is = s.unstable_ImmediatePriority, Ps = s.unstable_UserBlockingPriority, vi = s.unstable_NormalPriority, mh = s.unstable_LowPriority, to = s.unstable_IdlePriority, hh = s.log, gh = s.unstable_setDisableYieldValue, yn = null, Se = null;
  function za(t) {
    if (typeof hh == "function" && gh(t), Se && typeof Se.setStrictMode == "function")
      try {
        Se.setStrictMode(yn, t);
      } catch {
      }
  }
  var Ne = Math.clz32 ? Math.clz32 : bh, vh = Math.log, yh = Math.LN2;
  function bh(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (vh(t) / yh | 0) | 0;
  }
  var yi = 256, bi = 262144, pi = 4194304;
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
  function xi(t, e, a) {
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
  function eo(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var a = t.entangledLanes;
    if (a !== 0)
      for (t = t.entanglements, a &= e; 0 < a; ) {
        var l = 31 - Ne(a), n = 1 << l;
        e |= t[l], a &= ~n;
      }
    return e;
  }
  function ph(t, e) {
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
  function ao() {
    var t = pi;
    return pi <<= 1, (pi & 62914560) === 0 && (pi = 4194304), t;
  }
  function cc(t) {
    for (var e = [], a = 0; 31 > a; a++) e.push(t);
    return e;
  }
  function pn(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function xh(t, e, a, l, n, i) {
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
    l !== 0 && lo(t, l, 0), i !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= i & ~(u & ~e));
  }
  function lo(t, e, a) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var l = 31 - Ne(e);
    t.entangledLanes |= e, t.entanglements[l] = t.entanglements[l] | 1073741824 | a & 261930;
  }
  function no(t, e) {
    var a = t.entangledLanes |= e;
    for (t = t.entanglements; a; ) {
      var l = 31 - Ne(a), n = 1 << l;
      n & e | t[l] & e && (t[l] |= e), a &= ~n;
    }
  }
  function io(t, e) {
    var a = e & -e;
    return a = (a & 42) !== 0 ? 1 : rc(a), (a & (t.suspendedLanes | e)) !== 0 ? 0 : a;
  }
  function rc(t) {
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
  function sc(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function uo() {
    var t = W.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : gm(t.type));
  }
  function co(t, e) {
    var a = W.p;
    try {
      return W.p = t, e();
    } finally {
      W.p = a;
    }
  }
  var sa = Math.random().toString(36).slice(2), te = "__reactFiber$" + sa, he = "__reactProps$" + sa, Tl = "__reactContainer$" + sa, ro = "__reactEvents$" + sa, wh = "__reactListeners$" + sa, Sh = "__reactHandles$" + sa, so = "__reactResources$" + sa, xn = "__reactMarker$" + sa, wi = "__reactLoad$" + sa;
  function Si(t) {
    delete t[te], delete t[he], delete t[wh], delete t[Sh];
  }
  function el(t) {
    var e;
    if (e = t[te]) return e;
    for (var a = t.parentNode; a; ) {
      if (e = a[Tl] || a[te]) {
        if (a = e.alternate, e.child !== null || a !== null && a.child !== null)
          for (t = $0(t); t !== null; ) {
            if (a = t[te]) return a;
            t = $0(t);
          }
        return e;
      }
      t = a, a = t.parentNode;
    }
    return null;
  }
  function zl(t) {
    if (t = t[te] || t[Tl]) {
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
  function El(t) {
    var e = t[so];
    return e || (e = t[so] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function Jt(t) {
    t[xn] = !0;
  }
  function oo(t) {
    t[wi] = void 0;
  }
  var fo = /* @__PURE__ */ new Set(), mo = {};
  function al(t, e) {
    jl(t, e), jl(t + "Capture", e);
  }
  function jl(t, e) {
    for (mo[t] = e, t = 0; t < e.length; t++)
      fo.add(e[t]);
  }
  var Nh = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), ho = {}, go = {};
  function _h(t) {
    return nc.call(go, t) ? !0 : nc.call(ho, t) ? !1 : Nh.test(t) ? go[t] = !0 : (ho[t] = !0, !1);
  }
  var pt = !1;
  function vo() {
    var t = pt;
    return pt = !1, t;
  }
  function Ni(t, e, a) {
    if (_h(e))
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
  function _i(t, e, a) {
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
  function yo(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function Th(t, e, a) {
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
  function oc(t) {
    if (!t._valueTracker) {
      var e = yo(t) ? "checked" : "value";
      t._valueTracker = Th(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function bo(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var a = e.getValue(), l = "";
    return t && (l = yo(t) ? t.checked ? "true" : "false" : t.value), t = l, t !== a ? (e.setValue(t), !0) : !1;
  }
  var zh = /[\n"\\]/g;
  function Me(t) {
    return t.replace(
      zh,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function fc(t, e, a, l, n, i, u, r) {
    t.name = "", u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" ? t.type = u : t.removeAttribute("type"), e != null ? u === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + _e(e)) : t.value !== "" + _e(e) && (t.value = "" + _e(e)) : u !== "submit" && u !== "reset" || t.removeAttribute("value"), e != null ? u === "number" && t.value == e ? dc(t, _e(t.value)) : dc(t, _e(e)) : a != null ? dc(t, _e(a)) : l != null && t.removeAttribute("value"), n == null && i != null && (t.defaultChecked = !!i), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), r != null && typeof r != "function" && typeof r != "symbol" && typeof r != "boolean" ? t.name = "" + _e(r) : t.removeAttribute("name");
  }
  function po(t, e, a, l, n, i, u, r) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.type = i), e != null || a != null) {
      if (!(i !== "submit" && i !== "reset" || e != null)) {
        oc(t);
        return;
      }
      a = a != null ? "" + _e(a) : "", e = e != null ? "" + _e(e) : a, r || e === t.value || (t.value = e), t.defaultValue = e;
    }
    l = l ?? n, l = typeof l != "function" && typeof l != "symbol" && !!l, t.checked = r ? t.checked : !!l, t.defaultChecked = !!l, u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.name = u), oc(t);
  }
  function dc(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function Cl(t, e, a, l) {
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
  function xo(t, e, a) {
    if (e != null && (e = "" + _e(e), e !== t.value && (t.value = e), a == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = a != null ? "" + _e(a) : "";
  }
  function wo(t, e, a, l) {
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
    a = _e(e), t.defaultValue = a, l = t.textContent, l === a && l !== "" && l !== null && (t.value = l), oc(t);
  }
  function Al(t, e) {
    if (e) {
      var a = t.firstChild;
      if (a && a === t.lastChild && a.nodeType === 3) {
        a.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var Eh = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function So(t, e, a) {
    var l = e.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? l ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : l ? t.setProperty(e, a) : typeof a != "number" || a === 0 || Eh.has(e) ? e === "float" ? t.cssFloat = a : t[e] = ("" + a).trim() : t[e] = a + "px";
  }
  function No(t, e, a) {
    if (e != null && typeof e != "object")
      throw Error(o(62));
    if (t = t.style, a != null) {
      for (var l in a)
        !a.hasOwnProperty(l) || e != null && e.hasOwnProperty(l) || (l.indexOf("--") === 0 ? t.setProperty(l, "") : l === "float" ? t.cssFloat = "" : t[l] = "", pt = !0);
      for (var n in e)
        l = e[n], e.hasOwnProperty(n) && a[n] !== l && (So(t, n, l), pt = !0);
    } else
      for (var i in e)
        e.hasOwnProperty(i) && So(t, i, e[i]);
  }
  function mc(t) {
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
  var jh = /* @__PURE__ */ new Map([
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
  ]), Ch = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ti(t) {
    return Ch.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function $e() {
  }
  var hc = null;
  function gc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Ol = null, Ml = null;
  function _o(t) {
    var e = zl(t);
    if (e && (t = e.stateNode)) {
      var a = t[he] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (fc(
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
                fc(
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
              l = a[e], l.form === t.form && bo(l);
          }
          break t;
        case "textarea":
          xo(t, a.value, a.defaultValue);
          break t;
        case "select":
          e = a.value, e != null && Cl(t, !!a.multiple, e, !1);
      }
    }
  }
  var vc = !1;
  function To(t, e, a) {
    if (vc) return t(e, a);
    vc = !0;
    try {
      var l = t(e);
      return l;
    } finally {
      if (vc = !1, (Ol !== null || Ml !== null) && (Tu(), Ol && (e = Ol, t = Ml, Ml = Ol = null, _o(e), t)))
        for (e = 0; e < t.length; e++) _o(t[e]);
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
  var fa = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), yc = !1;
  if (fa)
    try {
      var Nn = {};
      Object.defineProperty(Nn, "passive", {
        get: function() {
          yc = !0;
        }
      }), window.addEventListener("test", Nn, Nn), window.removeEventListener("test", Nn, Nn);
    } catch {
      yc = !1;
    }
  var Ea = null, bc = null, zi = null;
  function zo() {
    if (zi) return zi;
    var t, e = bc, a = e.length, l, n = "value" in Ea ? Ea.value : Ea.textContent, i = n.length;
    for (t = 0; t < a && e[t] === n[t]; t++) ;
    var u = a - t;
    for (l = 1; l <= u && e[a - l] === n[i - l]; l++) ;
    return zi = n.slice(t, 1 < l ? 1 - l : void 0);
  }
  function Ei(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function ji() {
    return !0;
  }
  function Eo() {
    return !1;
  }
  function se(t) {
    function e(a, l, n, i, u) {
      this._reactName = a, this._targetInst = n, this.type = l, this.nativeEvent = i, this.target = u, this.currentTarget = null;
      for (var r in t)
        t.hasOwnProperty(r) && (a = t[r], this[r] = a ? a(i) : i[r]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? ji : Eo, this.isPropagationStopped = Eo, this;
    }
    return F(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = ji);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = ji);
      },
      persist: function() {
      },
      isPersistent: ji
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
  }, Ci = se(ja), _n = F({}, ja, { view: 0, detail: 0 }), Ah = se(_n), pc, xc, Tn, Ai = F({}, _n, {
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
    getModifierState: Sc,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== Tn && (Tn && t.type === "mousemove" ? (pc = t.screenX - Tn.screenX, xc = t.screenY - Tn.screenY) : xc = pc = 0, Tn = t), pc);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : xc;
    }
  }), jo = se(Ai), Oh = F({}, Ai, { dataTransfer: 0 }), Mh = se(Oh), Dh = F({}, _n, { relatedTarget: 0 }), wc = se(Dh), Rh = F({}, ja, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Hh = se(Rh), Uh = F({}, ja, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), Bh = se(Uh), qh = F({}, ja, { data: 0 }), Co = se(qh), Vh = {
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
  }, Yh = {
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
  }, Lh = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Gh(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = Lh[t]) ? !!e[t] : !1;
  }
  function Sc() {
    return Gh;
  }
  var Qh = F({}, _n, {
    key: function(t) {
      if (t.key) {
        var e = Vh[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Ei(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? Yh[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Sc,
    charCode: function(t) {
      return t.type === "keypress" ? Ei(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? Ei(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), Xh = se(Qh), Zh = F({}, Ai, {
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
  }), Ao = se(Zh), kh = F({}, ja, { submitter: 0 }), Kh = se(kh), Jh = F({}, _n, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Sc
  }), $h = se(Jh), Fh = F({}, ja, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Wh = se(Fh), Ih = F({}, Ai, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Ph = se(Ih), t1 = F({}, ja, {
    newState: 0,
    oldState: 0,
    source: 0
  }), e1 = se(t1), a1 = [9, 13, 27, 32], Nc = fa && "CompositionEvent" in window, zn = null;
  fa && "documentMode" in document && (zn = document.documentMode);
  var l1 = fa && "TextEvent" in window && !zn, Oo = fa && (!Nc || zn && 8 < zn && 11 >= zn), Mo = " ", Do = !1;
  function Ro(t, e) {
    switch (t) {
      case "keyup":
        return a1.indexOf(e.keyCode) !== -1;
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
  function Ho(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Dl = !1;
  function n1(t, e) {
    switch (t) {
      case "compositionend":
        return Ho(e);
      case "keypress":
        return e.which !== 32 ? null : (Do = !0, Mo);
      case "textInput":
        return t = e.data, t === Mo && Do ? null : t;
      default:
        return null;
    }
  }
  function i1(t, e) {
    if (Dl)
      return t === "compositionend" || !Nc && Ro(t, e) ? (t = zo(), zi = bc = Ea = null, Dl = !1, t) : null;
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
        return Oo && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var u1 = {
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
  function Uo(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!u1[t.type] : e === "textarea";
  }
  function Bo(t, e, a, l) {
    Ol ? Ml ? Ml.push(l) : Ml = [l] : Ol = l, e = Ou(e, "onChange"), 0 < e.length && (a = new Ci(
      "onChange",
      "change",
      null,
      a,
      l
    ), t.push({ event: a, listeners: e }));
  }
  var En = null, jn = null;
  function c1(t) {
    T0(t, 0);
  }
  function Oi(t) {
    var e = wn(t);
    if (bo(e)) return t;
  }
  function qo(t, e) {
    if (t === "change") return e;
  }
  var Vo = !1;
  if (fa) {
    var _c;
    if (fa) {
      var Tc = "oninput" in document;
      if (!Tc) {
        var Yo = document.createElement("div");
        Yo.setAttribute("oninput", "return;"), Tc = typeof Yo.oninput == "function";
      }
      _c = Tc;
    } else _c = !1;
    Vo = _c && (!document.documentMode || 9 < document.documentMode);
  }
  function Lo() {
    En && (En.detachEvent("onpropertychange", Go), jn = En = null);
  }
  function Go(t) {
    if (t.propertyName === "value" && Oi(jn)) {
      var e = [];
      Bo(
        e,
        jn,
        t,
        gc(t)
      ), To(c1, e);
    }
  }
  function r1(t, e, a) {
    t === "focusin" ? (Lo(), En = e, jn = a, En.attachEvent("onpropertychange", Go)) : t === "focusout" && Lo();
  }
  function s1(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Oi(jn);
  }
  function o1(t, e) {
    if (t === "click") return Oi(e);
  }
  function f1(t, e) {
    if (t === "input" || t === "change")
      return Oi(e);
  }
  function d1(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var Te = typeof Object.is == "function" ? Object.is : d1;
  function Cn(t, e) {
    if (Te(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var a = Object.keys(t), l = Object.keys(e);
    if (a.length !== l.length) return !1;
    for (l = 0; l < a.length; l++) {
      var n = a[l];
      if (!nc.call(e, n) || !Te(t[n], e[n]))
        return !1;
    }
    return !0;
  }
  function zc(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function Qo(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Xo(t, e) {
    var a = Qo(t);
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
      a = Qo(a);
    }
  }
  function Zo(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Zo(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function ko(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = zc(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var a = typeof e.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) t = e.contentWindow;
      else break;
      e = zc(t.document);
    }
    return e;
  }
  function Ec(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var m1 = fa && "documentMode" in document && 11 >= document.documentMode, Rl = null, jc = null, An = null, Cc = !1;
  function Ko(t, e, a) {
    var l = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    Cc || Rl == null || Rl !== zc(l) || (l = Rl, "selectionStart" in l && Ec(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), An && Cn(An, l) || (An = l, l = Ou(jc, "onSelect"), 0 < l.length && (e = new Ci(
      "onSelect",
      "select",
      null,
      e,
      a
    ), t.push({ event: e, listeners: l }), e.target = Rl)));
  }
  function ll(t, e) {
    var a = {};
    return a[t.toLowerCase()] = e.toLowerCase(), a["Webkit" + t] = "webkit" + e, a["Moz" + t] = "moz" + e, a;
  }
  var Hl = {
    animationend: ll("Animation", "AnimationEnd"),
    animationiteration: ll("Animation", "AnimationIteration"),
    animationstart: ll("Animation", "AnimationStart"),
    transitionrun: ll("Transition", "TransitionRun"),
    transitionstart: ll("Transition", "TransitionStart"),
    transitioncancel: ll("Transition", "TransitionCancel"),
    transitionend: ll("Transition", "TransitionEnd")
  }, Ac = {}, Jo = {};
  fa && (Jo = document.createElement("div").style, "AnimationEvent" in window || (delete Hl.animationend.animation, delete Hl.animationiteration.animation, delete Hl.animationstart.animation), "TransitionEvent" in window || delete Hl.transitionend.transition);
  function nl(t) {
    if (Ac[t]) return Ac[t];
    if (!Hl[t]) return t;
    var e = Hl[t], a;
    for (a in e)
      if (e.hasOwnProperty(a) && a in Jo)
        return Ac[t] = e[a];
    return t;
  }
  var $o = nl("animationend"), Fo = nl("animationiteration"), Wo = nl("animationstart"), h1 = nl("transitionrun"), g1 = nl("transitionstart"), v1 = nl("transitioncancel"), Io = nl("transitionend"), Po = /* @__PURE__ */ new Map(), Oc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Oc.push("scrollEnd");
  function Le(t, e) {
    Po.set(t, e), al(e, [t]);
  }
  var y1 = 0;
  function da(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Ze.identifierPrefix;
    var a = y1++;
    return t = "_" + t + "t_" + a.toString(32) + "_", e.autoName = t;
  }
  function tf(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, a = en;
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
    return t = tf(t), e = tf(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var Mi = typeof reportError == "function" ? reportError : function(t) {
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
  }, De = [], Ul = 0, Mc = 0;
  function Di() {
    for (var t = Ul, e = Mc = Ul = 0; e < t; ) {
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
      i !== 0 && ef(a, n, i);
    }
  }
  function Ri(t, e, a, l) {
    De[Ul++] = t, De[Ul++] = e, De[Ul++] = a, De[Ul++] = l, Mc |= l, t.lanes |= l, t = t.alternate, t !== null && (t.lanes |= l);
  }
  function Dc(t, e, a, l) {
    return Ri(t, e, a, l), Hi(t);
  }
  function il(t, e) {
    return Ri(t, null, null, e), Hi(t);
  }
  function ef(t, e, a) {
    t.lanes |= a;
    var l = t.alternate;
    l !== null && (l.lanes |= a);
    for (var n = !1, i = t.return; i !== null; )
      i.childLanes |= a, l = i.alternate, l !== null && (l.childLanes |= a), i.tag === 22 && (t = i.stateNode, t === null || t._visibility & 1 || (n = !0)), t = i, i = i.return;
    return t.tag === 3 ? (i = t.stateNode, n && e !== null && (n = 31 - Ne(a), t = i.hiddenUpdates, l = t[n], l === null ? t[n] = [e] : l.push(e), e.lane = a | 536870912), i) : null;
  }
  function Hi(t) {
    if (50 < In)
      throw In = 0, _u = null, Error(o(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Bl = {};
  function b1(t, e, a, l) {
    this.tag = t, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ge(t, e, a, l) {
    return new b1(t, e, a, l);
  }
  function Rc(t) {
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
  function af(t, e) {
    t.flags &= 1206910978;
    var a = t.alternate;
    return a === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = a.childLanes, t.lanes = a.lanes, t.child = a.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = a.memoizedProps, t.memoizedState = a.memoizedState, t.updateQueue = a.updateQueue, t.type = a.type, e = a.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function Ui(t, e, a, l, n, i) {
    var u = 0;
    if (l = t, typeof l == "function") Rc(l) && (u = 1);
    else if (typeof l == "string")
      u = kg(
        t,
        a,
        Je.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (l) {
        case xe:
          return t = ge(31, a, e, n), t.elementType = xe, t.lanes = i, t;
        case ct:
          return ul(a.children, n, i, e);
        case P:
          u = 8, n |= 24;
          break;
        case Bt:
          return t = ge(12, a, e, n | 2), t.elementType = Bt, t.lanes = i, t;
        case Q:
          return t = ge(13, a, e, n), t.elementType = Q, t.lanes = i, t;
        case $:
          return t = ge(19, a, e, n), t.elementType = $, t.lanes = i, t;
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
              case nt:
                u = 10;
                break t;
              case tt:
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
  function Hc(t, e, a) {
    return t = ge(6, t, null, e), t.lanes = a, t;
  }
  function lf(t) {
    var e = ge(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function Uc(t, e, a) {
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
  var nf = /* @__PURE__ */ new WeakMap();
  function Re(t, e) {
    if (typeof t == "object" && t !== null) {
      var a = nf.get(t);
      return a !== void 0 ? a : (e = {
        value: t,
        source: e,
        stack: Ws(e)
      }, nf.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: Ws(e)
    };
  }
  var ql = [], Vl = 0, Bi = null, On = 0, He = [], Ue = 0, Ca = null, Fe = 1, We = "";
  function ga(t, e) {
    ql[Vl++] = On, ql[Vl++] = Bi, Bi = t, On = e;
  }
  function uf(t, e, a) {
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
  function qi(t) {
    t.return !== null && (ga(t, 1), uf(t, 1, 0));
  }
  function Bc(t) {
    for (; t === Bi; )
      Bi = ql[--Vl], ql[Vl] = null, On = ql[--Vl], ql[Vl] = null;
    for (; t === Ca; )
      Ca = He[--Ue], He[Ue] = null, We = He[--Ue], He[Ue] = null, Fe = He[--Ue], He[Ue] = null;
  }
  function cf(t, e) {
    He[Ue++] = Fe, He[Ue++] = We, He[Ue++] = Ca, Fe = e.id, We = e.overflow, Ca = t;
  }
  var $t = null, Dt = null, it = !1, Aa = null, Be = !1, qc = Error(o(519));
  function Oa(t) {
    var e = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Mn(Re(e, t)), qc;
  }
  function rf(t) {
    var e = t.stateNode, a = t.type, l = t.memoizedProps;
    switch (e[te] = t, e[he] = l, a) {
      case "dialog":
        st("cancel", e), st("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        st("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < ti.length; a++)
          st(ti[a], e);
        break;
      case "source":
        st("error", e);
        break;
      case "img":
      case "image":
      case "link":
        st("error", e), st("load", e);
        break;
      case "details":
        st("toggle", e);
        break;
      case "input":
        st("invalid", e), po(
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
        st("invalid", e);
        break;
      case "textarea":
        st("invalid", e), wo(e, l.value, l.defaultValue, l.children);
    }
    a = l.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || e.textContent === "" + a || l.suppressHydrationWarning === !0 || C0(e.textContent, a) ? (l.popover != null && (st("beforetoggle", e), st("toggle", e)), l.onScroll != null && st("scroll", e), l.onScrollEnd != null && st("scrollend", e), l.onClick != null && (e.onclick = $e), e = !0) : e = !1, e || Oa(t, !0);
  }
  function Vi(t) {
    for ($t = t.return; $t; )
      switch ($t.tag) {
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
          $t = $t.return;
      }
  }
  function Yl(t) {
    if (t !== $t) return !1;
    if (!it) return Vi(t), it = !0, !1;
    var e = t.tag, a;
    if ((a = e !== 3 && e !== 27) && ((a = e === 5) && (a = t.type, a = !(a !== "form" && a !== "button") || hs(t.type, t.memoizedProps)), a = !a), a && Dt && Oa(t), Vi(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      Dt = J0(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      Dt = J0(t);
    } else
      e === 27 ? (e = Dt, Ka(t.type) ? (t = Ns, Ns = null, Dt = t) : Dt = e) : Dt = $t ? Ve(t.stateNode.nextSibling) : null;
    return !0;
  }
  function cl() {
    Dt = $t = null, it = !1;
  }
  function Vc() {
    var t = Aa;
    return t !== null && (be === null ? be = t : be.push.apply(
      be,
      t
    ), Aa = null), t;
  }
  function Mn(t) {
    Aa === null ? Aa = [t] : Aa.push(t);
  }
  var Yc = Ke(null), rl = null, va = null;
  function Ma(t, e, a) {
    Mt(Yc, e._currentValue), e._currentValue = a;
  }
  function ya(t) {
    t._currentValue = Yc.current, Pt(Yc);
  }
  function Yi(t, e, a) {
    for (; t !== null; ) {
      var l = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, l !== null && (l.childLanes |= e)) : l !== null && (l.childLanes & e) !== e && (l.childLanes |= e), t === a) break;
      t = t.return;
    }
  }
  function Lc(t, e, a, l) {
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
              i.lanes |= a, r = i.alternate, r !== null && (r.lanes |= a), Yi(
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
        u.lanes |= a, i = u.alternate, i !== null && (i.lanes |= a), Yi(u, a, t), u = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= a, u = n.alternate, u !== null && (u.lanes |= a), Yi(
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
      } else if (n === mi.current) {
        if (u = n.alternate, u === null) throw Error(o(387));
        u.memoizedState.memoizedState !== n.memoizedState.memoizedState && (t !== null ? t.push(dn) : t = [dn]);
      }
      n = n.return;
    }
    return t !== null && Lc(
      e,
      t,
      a,
      l
    ), e.flags |= 262144, t !== null;
  }
  function Li(t) {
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
    return sf(rl, t);
  }
  function Gi(t, e) {
    return rl === null && ol(t), sf(t, e);
  }
  function sf(t, e) {
    var a = e._currentValue;
    if (e = { context: e, memoizedValue: a, next: null }, va === null) {
      if (t === null) throw Error(o(308));
      va = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else va = va.next = e;
    return a;
  }
  var p1 = typeof AbortController < "u" ? AbortController : function() {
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
  }, x1 = s.unstable_scheduleCallback, w1 = s.unstable_NormalPriority, Gt = {
    $$typeof: nt,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Gc() {
    return {
      controller: new p1(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Dn(t) {
    t.refCount--, t.refCount === 0 && x1(w1, function() {
      t.controller.abort();
    });
  }
  function of(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var a = t.transitionTypes;
      for (a === null && (a = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var l = e[t];
        a.indexOf(l) === -1 && a.push(l);
      }
    }
  }
  var Rn = null;
  function S1(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Hn = null, Qc = 0, fl = 0, Ll = null;
  function N1(t, e) {
    if (Hn === null) {
      var a = Hn = [];
      Qc = 0, fl = is(), Ll = {
        status: "pending",
        value: void 0,
        then: function(l) {
          a.push(l);
        }
      };
    }
    return Qc++, e.then(ff, ff), e;
  }
  function ff() {
    if (--Qc === 0 && (Rn = null, Hn !== null)) {
      Ll !== null && (Ll.status = "fulfilled");
      var t = Hn;
      Hn = null, fl = 0, Ll = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function _1(t, e) {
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
  var df = Y.S;
  Y.S = function(t, e) {
    if (n0 = we(), typeof e == "object" && e !== null && typeof e.then == "function" && N1(t, e), Rn !== null)
      for (var a = un; a !== null; )
        of(a, Rn), a = a.next;
    if (a = t.types, a !== null) {
      for (var l = un; l !== null; )
        of(l, a), l = l.next;
      if (fl !== 0) {
        l = Rn, l === null && (l = Rn = []);
        for (var n = 0; n < a.length; n++) {
          var i = a[n];
          l.indexOf(i) === -1 && l.push(i);
        }
      }
    }
    df !== null && df(t, e);
  };
  var dl = Ke(null);
  function Xc() {
    var t = dl.current;
    return t !== null ? t : At.pooledCache;
  }
  function Qi(t, e) {
    e === null ? Mt(dl, dl.current) : Mt(dl, e.pool);
  }
  function mf() {
    var t = Xc();
    return t === null ? null : { parent: Gt._currentValue, pool: t };
  }
  var Gl = Error(o(460)), Zc = Error(o(474)), Xi = Error(o(542)), Zi = { then: function() {
  } };
  function hf(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function gf(t, e, a) {
    switch (a = t[a], a === void 0 ? t.push(e) : a !== e && (e.then($e, $e), e = a), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, yf(t), t === void 0 && !("reason" in e) ? Error(o(600)) : t;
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
            throw t = e.reason, yf(t), t;
        }
        throw hl = e, Gl;
    }
  }
  function ml(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (a) {
      throw a !== null && typeof a == "object" && typeof a.then == "function" ? (hl = a, Gl) : a;
    }
  }
  var hl = null;
  function vf() {
    if (hl === null) throw Error(o(459));
    var t = hl;
    return hl = null, t;
  }
  function yf(t) {
    if (t === Gl || t === Xi)
      throw Error(o(483));
  }
  var Ql = null, Un = 0;
  function ki(t) {
    var e = Un;
    return Un += 1, Ql === null && (Ql = []), gf(Ql, t, e);
  }
  function Da(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function Ki(t, e) {
    throw e.$$typeof === lt ? Error(o(525)) : (t = Object.prototype.toString.call(e), Error(
      o(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function bf(t) {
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
      return h === null || h.tag !== 6 ? (h = Hc(x, b.mode, z), h.return = b, h) : (h = n(h, x), h.return = b, h);
    }
    function f(b, h, x, z) {
      var q = x.type;
      return q === ct ? (b = S(
        b,
        h,
        x.props.children,
        z,
        x.key
      ), Da(b, x), b) : h !== null && (h.elementType === q || typeof q == "object" && q !== null && q.$$typeof === yt && ml(q) === h.type) ? (h = n(h, x.props), Da(h, x), h.return = b, h) : (h = Ui(
        x.type,
        x.key,
        x.props,
        null,
        b.mode,
        z
      ), Da(h, x), h.return = b, h);
    }
    function p(b, h, x, z) {
      return h === null || h.tag !== 4 || h.stateNode.containerInfo !== x.containerInfo || h.stateNode.implementation !== x.implementation ? (h = Uc(x, b.mode, z), h.return = b, h) : (h = n(h, x.children || []), h.return = b, h);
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
        return h = Hc(
          "" + h,
          b.mode,
          x
        ), h.return = b, h;
      if (typeof h == "object" && h !== null) {
        switch (h.$$typeof) {
          case Ct:
            return x = Ui(
              h.type,
              h.key,
              h.props,
              null,
              b.mode,
              x
            ), Da(x, h), x.return = b, x;
          case B:
            return h = Uc(
              h,
              b.mode,
              x
            ), h.return = b, h;
          case yt:
            return h = ml(h), E(b, h, x);
        }
        if (xt(h) || k(h))
          return h = ul(
            h,
            b.mode,
            x,
            null
          ), h.return = b, h;
        if (typeof h.then == "function")
          return E(b, ki(h), x);
        if (h.$$typeof === nt)
          return E(
            b,
            Gi(b, h),
            x
          );
        Ki(b, h);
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
        if (xt(x) || k(x))
          return q !== null ? null : S(b, h, x, z, null);
        if (typeof x.then == "function")
          return y(
            b,
            h,
            ki(x),
            z
          );
        if (x.$$typeof === nt)
          return y(
            b,
            h,
            Gi(b, x),
            z
          );
        Ki(b, x);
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
        if (xt(z) || k(z))
          return b = b.get(x) || null, S(h, b, z, q, null);
        if (typeof z.then == "function")
          return w(
            b,
            h,
            x,
            ki(z),
            q
          );
        if (z.$$typeof === nt)
          return w(
            b,
            h,
            x,
            Gi(h, z),
            q
          );
        Ki(h, z);
      }
      return null;
    }
    function H(b, h, x, z) {
      for (var q = null, ft = null, L = h, K = h = 0, Zt = null; L !== null && K < x.length; K++) {
        L.index > K ? (Zt = L, L = null) : Zt = L.sibling;
        var mt = y(
          b,
          L,
          x[K],
          z
        );
        if (mt === null) {
          L === null && (L = Zt);
          break;
        }
        t && L && mt.alternate === null && e(b, L), h = i(mt, h, K), ft === null ? q = mt : ft.sibling = mt, ft = mt, L = Zt;
      }
      if (K === x.length)
        return a(b, L), it && ga(b, K), q;
      if (L === null) {
        for (; K < x.length; K++)
          L = E(b, x[K], z), L !== null && (h = i(
            L,
            h,
            K
          ), ft === null ? q = L : ft.sibling = L, ft = L);
        return it && ga(b, K), q;
      }
      for (L = l(L); K < x.length; K++)
        Zt = w(
          L,
          b,
          K,
          x[K],
          z
        ), Zt !== null && (t && (mt = Zt.alternate, mt !== null && L.delete(mt.key === null ? K : mt.key)), h = i(
          Zt,
          h,
          K
        ), ft === null ? q = Zt : ft.sibling = Zt, ft = Zt);
      return t && L.forEach(function(Ia) {
        return e(b, Ia);
      }), it && ga(b, K), q;
    }
    function V(b, h, x, z) {
      if (x == null) throw Error(o(151));
      for (var q = null, ft = null, L = h, K = h = 0, Zt = null, mt = x.next(); L !== null && !mt.done; K++, mt = x.next()) {
        L.index > K ? (Zt = L, L = null) : Zt = L.sibling;
        var Ia = y(b, L, mt.value, z);
        if (Ia === null) {
          L === null && (L = Zt);
          break;
        }
        t && L && Ia.alternate === null && e(b, L), h = i(Ia, h, K), ft === null ? q = Ia : ft.sibling = Ia, ft = Ia, L = Zt;
      }
      if (mt.done)
        return a(b, L), it && ga(b, K), q;
      if (L === null) {
        for (; !mt.done; K++, mt = x.next())
          mt = E(b, mt.value, z), mt !== null && (h = i(mt, h, K), ft === null ? q = mt : ft.sibling = mt, ft = mt);
        return it && ga(b, K), q;
      }
      for (L = l(L); !mt.done; K++, mt = x.next())
        mt = w(L, b, K, mt.value, z), mt !== null && (t && (Zt = mt.alternate, Zt !== null && L.delete(
          Zt.key === null ? K : Zt.key
        )), h = i(mt, h, K), ft === null ? q = mt : ft.sibling = mt, ft = mt);
      return t && L.forEach(function(nv) {
        return e(b, nv);
      }), it && ga(b, K), q;
    }
    function at(b, h, x, z) {
      if (typeof x == "object" && x !== null && x.type === ct && x.key === null && x.props.ref === void 0 && (x = x.props.children), typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case Ct:
            t: {
              for (var q = x.key; h !== null; ) {
                if (h.key === q) {
                  if (q = x.type, q === ct) {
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
              x.type === ct ? (z = ul(
                x.props.children,
                b.mode,
                z,
                x.key
              ), Da(z, x), z.return = b, b = z) : (z = Ui(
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
              z = Uc(x, b.mode, z), z.return = b, b = z;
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
          return H(
            b,
            h,
            x,
            z
          );
        if (k(x)) {
          if (q = k(x), typeof q != "function") throw Error(o(150));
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
            ki(x),
            z
          );
        if (x.$$typeof === nt)
          return at(
            b,
            h,
            Gi(b, x),
            z
          );
        Ki(b, x);
      }
      return typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint" ? (x = "" + x, h !== null && h.tag === 6 ? (a(b, h.sibling), z = n(h, x), z.return = b, b = z) : (a(b, h), z = Hc(x, b.mode, z), z.return = b, b = z), u(b)) : a(b, h);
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
        return Ql = null, q;
      } catch (L) {
        if (L === Gl || L === Xi) throw L;
        var ft = ge(29, L, null, b.mode);
        return ft.lanes = z, ft.return = b, ft;
      } finally {
      }
    };
  }
  var gl = bf(!0), pf = bf(!1), Ra = !1;
  function kc(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Kc(t, e) {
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
      return n === null ? e.next = e : (e.next = n.next, n.next = e), l.pending = e, e = Hi(t), ef(t, null, a), e;
    }
    return Ri(t, l, e, a), Hi(t);
  }
  function Bn(t, e, a) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (a & 4194048) !== 0)) {
      var l = e.lanes;
      l &= t.pendingLanes, a |= l, e.lanes = a, no(t, a);
    }
  }
  function Jc(t, e) {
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
  var $c = !1;
  function qn() {
    if ($c) {
      var t = Ll;
      if (t !== null) throw t;
    }
  }
  function Vn(t, e, a, l) {
    $c = !1;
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
          y !== 0 && y === fl && ($c = !0), S !== null && (S = S.next = {
            lane: 0,
            tag: r.tag,
            payload: r.payload,
            callback: null,
            next: null
          });
          t: {
            var H = t, V = r;
            y = e;
            var at = a;
            switch (V.tag) {
              case 1:
                if (H = V.payload, typeof H == "function") {
                  E = H.call(at, E, y);
                  break t;
                }
                E = H;
                break t;
              case 3:
                H.flags = H.flags & -65537 | 128;
              case 0:
                if (H = V.payload, y = typeof H == "function" ? H.call(at, E, y) : H, y == null) break t;
                E = F({}, E, y);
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
  function xf(t, e) {
    if (typeof t != "function")
      throw Error(o(191, t));
    t.call(e);
  }
  function wf(t, e) {
    var a = t.callbacks;
    if (a !== null)
      for (t.callbacks = null, t = 0; t < a.length; t++)
        xf(a[t], e);
  }
  var Ba = Ke(null), Ji = Ke(0);
  function Sf(t, e) {
    t = Sa, Mt(Ji, t), Mt(Ba, e), Sa = t | e.baseLanes;
  }
  function Fc() {
    Mt(Ji, Sa), Mt(Ba, Ba.current);
  }
  function Wc() {
    Sa = Ji.current, Pt(Ba), Pt(Ji);
  }
  var ae = Ke(null), ce = null;
  function qa(t) {
    var e = t.alternate;
    Mt(le, le.current & 1), Mt(ae, t), ce === null && (e === null || Ba.current !== null || e.memoizedState !== null) && (ce = t);
  }
  function Ic(t) {
    Mt(le, le.current), Mt(ae, t), ce === null && (ce = t);
  }
  function Nf(t) {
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
  function Pc(t) {
    Pt(le), Pt(ae), ce === t && (ce = null);
  }
  function $i(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var a = e.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || ws(a) || Ss(a)))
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
  var ba = 0, et = null, Et = null, Qt = null, Fi = !1, Xl = !1, vl = !1, Wi = 0, Ln = 0, Zl = null, T1 = 0;
  function Vt() {
    throw Error(o(321));
  }
  function tr(t, e) {
    if (e === null) return !1;
    for (var a = 0; a < e.length && a < t.length; a++)
      if (!Te(t[a], e[a])) return !1;
    return !0;
  }
  function er(t, e, a, l, n, i) {
    return ba = i, et = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, Y.H = t === null || t.memoizedState === null ? ud : cd, vl = !1, i = a(l, n), vl = !1, Xl && (i = Tf(
      e,
      a,
      l,
      n
    )), _f(t), i;
  }
  function _f(t) {
    Y.H = nu;
    var e = Et !== null && Et.next !== null;
    if (ba = 0, Qt = Et = et = null, Fi = !1, Ln = 0, Zl = null, e) throw Error(o(300));
    t === null || Xt || (t = t.dependencies, t !== null && Li(t) && (Xt = !0));
  }
  function Tf(t, e, a, l) {
    et = t;
    var n = 0;
    do {
      if (Xl && (Zl = null), Ln = 0, Xl = !1, 25 <= n) throw Error(o(301));
      if (n += 1, Qt = Et = null, t.updateQueue != null) {
        var i = t.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      Y.H = D1, i = e(a, l);
    } while (Xl);
    return i;
  }
  function z1() {
    var t = Y.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Gn(e) : e, t = t.useState()[0], (Et !== null ? Et.memoizedState : null) !== t && (et.flags |= 1024), e;
  }
  function ar() {
    var t = Wi !== 0;
    return Wi = 0, t;
  }
  function lr(t, e, a) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~a;
  }
  function nr(t) {
    if (Fi) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      Fi = !1;
    }
    ba = 0, Qt = Et = et = null, Xl = !1, Ln = Wi = 0, Zl = null;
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
  function Ii() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Gn(t) {
    var e = Ln;
    return Ln += 1, Zl === null && (Zl = []), t = gf(Zl, t, e), e = et, (Qt === null ? e.memoizedState : Qt.next) === null && (e = e.alternate, Y.H = e === null || e.memoizedState === null ? ud : cd), t;
  }
  function Pi(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Gn(t);
      if (t.$$typeof === D) return;
      if (t.$$typeof === nt) return ee(t);
    }
    throw Error(o(438, String(t)));
  }
  function ir(t) {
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
    if (e == null && (e = { data: [], index: 0 }), a === null && (a = Ii(), et.updateQueue = a), a.memoCache = e, a = e.data[e.index], a === void 0)
      for (a = e.data[e.index] = Array(t), l = 0; l < t; l++)
        a[l] = Pa;
    return e.index++, a;
  }
  function pa(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function tu(t) {
    var e = Lt();
    return ur(e, Et, t);
  }
  function ur(t, e, a) {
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
      if (f === null ? u = i : f.next = r, !Te(i, t.memoizedState) && (Xt = !0, S && (a = Ll, a !== null)))
        throw a;
      t.memoizedState = i, t.baseState = u, t.baseQueue = f, l.lastRenderedState = i;
    }
    return n === null && (l.lanes = 0), [t.memoizedState, l.dispatch];
  }
  function cr(t) {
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
  function zf(t, e, a) {
    var l = et, n = Lt(), i = it;
    if (i) {
      if (a === void 0) throw Error(o(407));
      a = a();
    } else a = e();
    var u = !Te(
      (Et || n).memoizedState,
      a
    );
    if (u && (n.memoizedState = a, Xt = !0), n = n.queue, or(Cf.bind(null, l, n, t), [
      t
    ]), t = n.getSnapshot !== e || u || Qt !== null && (Qt.memoizedState.tag & 1) !== 0, kl(
      t ? 9 : 8,
      { destroy: void 0 },
      jf.bind(null, l, n, a, e),
      null
    ), t) {
      if (l.flags |= 2048, At === null) throw Error(o(349));
      i || (ba & 127) !== 0 || Ef(l, e, a);
    }
    return a;
  }
  function Ef(t, e, a) {
    t.flags |= 16384, t = { getSnapshot: e, value: a }, e = et.updateQueue, e === null ? (e = Ii(), et.updateQueue = e, e.stores = [t]) : (a = e.stores, a === null ? e.stores = [t] : a.push(t));
  }
  function jf(t, e, a, l) {
    e.value = a, e.getSnapshot = l, Af(e) && Of(t);
  }
  function Cf(t, e, a) {
    return a(function() {
      Af(e) && Of(t);
    });
  }
  function Af(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var a = e();
      return !Te(t, a);
    } catch {
      return !0;
    }
  }
  function Of(t) {
    var e = il(t, 2);
    e !== null && pe(e, t, 2);
  }
  function rr(t) {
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
  function Mf(t, e, a, l) {
    return t.baseState = a, ur(
      t,
      Et,
      typeof l == "function" ? l : pa
    );
  }
  function E1(t, e, a, l, n) {
    if (lu(t)) throw Error(o(485));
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
      Y.T !== null ? a(!0) : i.isTransition = !1, l(i), a = e.pending, a === null ? (i.next = e.pending = i, Df(e, i)) : (i.next = a.next, e.pending = a.next = i);
    }
  }
  function Df(t, e) {
    var a = e.action, l = e.payload, n = t.state;
    if (e.isTransition) {
      var i = Y.T, u = {};
      u.types = i !== null ? i.types : null, Y.T = u;
      try {
        var r = a(n, l), f = Y.S;
        f !== null && f(u, r), Rf(t, e, r);
      } catch (p) {
        sr(t, e, p);
      } finally {
        i !== null && u.types !== null && (i.types = u.types), Y.T = i;
      }
    } else
      try {
        i = a(n, l), Rf(t, e, i);
      } catch (p) {
        sr(t, e, p);
      }
  }
  function Rf(t, e, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(l) {
        Hf(t, e, l);
      },
      function(l) {
        return sr(t, e, l);
      }
    ) : Hf(t, e, a);
  }
  function Hf(t, e, a) {
    e.status = "fulfilled", e.value = a, Uf(e), t.state = a, e = t.pending, e !== null && (a = e.next, a === e ? t.pending = null : (a = a.next, e.next = a, Df(t, a)));
  }
  function sr(t, e, a) {
    var l = t.pending;
    if (t.pending = null, l !== null) {
      l = l.next;
      do
        e.status = "rejected", e.reason = a, Uf(e), e = e.next;
      while (e !== l);
    }
    t.action = null;
  }
  function Uf(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Bf(t, e) {
    return e;
  }
  function qf(t, e) {
    if (it) {
      var a = At.formState;
      if (a !== null) {
        t: {
          var l = et;
          if (it) {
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
      lastRenderedReducer: Bf,
      lastRenderedState: e
    }, a.queue = l, a = ld.bind(
      null,
      et,
      l
    ), l.dispatch = a, l = rr(!1), i = gr.bind(
      null,
      et,
      !1,
      l.queue
    ), l = oe(), n = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, l.queue = n, a = E1.bind(
      null,
      et,
      n,
      i,
      a
    ), n.dispatch = a, l.memoizedState = t, [e, a, !1];
  }
  function Vf(t) {
    var e = Lt();
    return Yf(e, Et, t);
  }
  function Yf(t, e, a) {
    if (e = ur(
      t,
      e,
      Bf
    )[0], t = tu(pa)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var l = Gn(e);
      } catch (u) {
        throw u === Gl ? Xi : u;
      }
    else l = e;
    e = Lt();
    var n = e.queue, i = n.dispatch;
    return a !== e.memoizedState && (et.flags |= 2048, kl(
      9,
      { destroy: void 0 },
      j1.bind(null, n, a),
      null
    )), [l, i, t];
  }
  function j1(t, e) {
    t.action = e;
  }
  function Lf(t) {
    var e = Lt(), a = Et;
    if (a !== null)
      return Yf(e, a, t);
    Lt(), e = e.memoizedState, a = Lt();
    var l = a.queue.dispatch;
    return a.memoizedState = t, [e, l, !1];
  }
  function kl(t, e, a, l) {
    return t = { tag: t, create: a, deps: l, inst: e, next: null }, e = et.updateQueue, e === null && (e = Ii(), et.updateQueue = e), a = e.lastEffect, a === null ? e.lastEffect = t.next = t : (l = a.next, a.next = t, t.next = l, e.lastEffect = t), t;
  }
  function Gf() {
    return Lt().memoizedState;
  }
  function eu(t, e, a, l) {
    var n = oe();
    et.flags |= t, n.memoizedState = kl(
      1 | e,
      { destroy: void 0 },
      a,
      l === void 0 ? null : l
    );
  }
  function au(t, e, a, l) {
    var n = Lt();
    l = l === void 0 ? null : l;
    var i = n.memoizedState.inst;
    Et !== null && l !== null && tr(l, Et.memoizedState.deps) ? n.memoizedState = kl(e, i, a, l) : (et.flags |= t, n.memoizedState = kl(
      1 | e,
      i,
      a,
      l
    ));
  }
  function Qf(t, e) {
    eu(8390656, 8, t, e);
  }
  function or(t, e) {
    au(2048, 8, t, e);
  }
  function C1(t) {
    et.flags |= 4;
    var e = et.updateQueue;
    if (e === null)
      e = Ii(), et.updateQueue = e, e.events = [t];
    else {
      var a = e.events;
      a === null ? e.events = [t] : a.push(t);
    }
  }
  function Xf(t) {
    var e = Lt().memoizedState;
    return C1({ ref: e, nextImpl: t }), function() {
      if ((wt & 2) !== 0) throw Error(o(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function Zf(t, e) {
    return au(4, 2, t, e);
  }
  function kf(t, e) {
    return au(4, 4, t, e);
  }
  function Kf(t, e) {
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
  function Jf(t, e, a) {
    a = a != null ? a.concat([t]) : null, au(4, 4, Kf.bind(null, e, t), a);
  }
  function fr() {
  }
  function $f(t, e) {
    var a = Lt();
    e = e === void 0 ? null : e;
    var l = a.memoizedState;
    return e !== null && tr(e, l[1]) ? l[0] : (a.memoizedState = [t, e], t);
  }
  function Ff(t, e) {
    var a = Lt();
    e = e === void 0 ? null : e;
    var l = a.memoizedState;
    if (e !== null && tr(e, l[1]))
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
  function dr(t, e, a) {
    return a === void 0 || (ba & 1073741824) !== 0 && (ot & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = a, t = u0(), et.lanes |= t, Qa |= t, a);
  }
  function Wf(t, e, a, l) {
    return Te(a, e) ? a : Ba.current !== null ? (t = dr(t, a, l), Te(t, e) || (Xt = !0), t) : (ba & 106) === 0 || (ba & 1073741824) !== 0 && (ot & 261930) === 0 ? (Xt = !0, t.memoizedState = a) : (t = u0(), et.lanes |= t, Qa |= t, e);
  }
  function If(t, e, a, l, n) {
    var i = W.p;
    W.p = i !== 0 && 8 > i ? i : 8;
    var u = Y.T, r = {};
    r.types = u !== null ? u.types : null, Y.T = r, gr(t, !1, e, a);
    try {
      var f = n(), p = Y.S;
      if (p !== null && p(r, f), f !== null && typeof f == "object" && typeof f.then == "function") {
        var S = _1(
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
      W.p = i, u !== null && r.types !== null && (u.types = r.types), Y.T = u;
    }
  }
  function A1() {
  }
  function mr(t, e, a, l) {
    if (t.tag !== 5) throw Error(o(476));
    var n = Pf(t).queue;
    If(
      t,
      n,
      e,
      ra,
      a === null ? A1 : function() {
        return td(t), a(l);
      }
    );
  }
  function Pf(t) {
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
  function td(t) {
    var e = Pf(t);
    e.next === null && (e = t.alternate.memoizedState), Qn(
      t,
      e.next.queue,
      {},
      Ae()
    );
  }
  function hr() {
    return ee(dn);
  }
  function ed() {
    return Lt().memoizedState;
  }
  function ad() {
    return Lt().memoizedState;
  }
  function O1(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var a = Ae();
          t = Ha(a);
          var l = Ua(e, t, a);
          l !== null && (pe(l, e, a), Bn(l, e, a)), e = { cache: Gc() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function M1(t, e, a) {
    var l = Ae();
    a = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, lu(t) ? nd(e, a) : (a = Dc(t, e, a, l), a !== null && (pe(a, t, l), id(a, e, l)));
  }
  function ld(t, e, a) {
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
    if (lu(t)) nd(e, n);
    else {
      var i = t.alternate;
      if (t.lanes === 0 && (i === null || i.lanes === 0) && (i = e.lastRenderedReducer, i !== null))
        try {
          var u = e.lastRenderedState, r = i(u, a);
          if (n.hasEagerState = !0, n.eagerState = r, Te(r, u))
            return Ri(t, e, n, 0), At === null && Di(), !1;
        } catch {
        } finally {
        }
      if (a = Dc(t, e, n, l), a !== null)
        return pe(a, t, l), id(a, e, l), !0;
    }
    return !1;
  }
  function gr(t, e, a, l) {
    if (l = {
      lane: 2,
      revertLane: is(),
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, lu(t)) {
      if (e) throw Error(o(479));
    } else
      e = Dc(
        t,
        a,
        l,
        2
      ), e !== null && pe(e, t, 2);
  }
  function lu(t) {
    var e = t.alternate;
    return t === et || e !== null && e === et;
  }
  function nd(t, e) {
    Xl = Fi = !0;
    var a = t.pending;
    a === null ? e.next = e : (e.next = a.next, a.next = e), t.pending = e;
  }
  function id(t, e, a) {
    if ((a & 4194048) !== 0) {
      var l = e.lanes;
      l &= t.pendingLanes, a |= l, e.lanes = a, no(t, a);
    }
  }
  var nu = {
    readContext: ee,
    use: Pi,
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
  }, ud = {
    readContext: ee,
    use: Pi,
    useCallback: function(t, e) {
      return oe().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: ee,
    useEffect: Qf,
    useImperativeHandle: function(t, e, a) {
      a = a != null ? a.concat([t]) : null, eu(
        4194308,
        4,
        Kf.bind(null, e, t),
        a
      );
    },
    useLayoutEffect: function(t, e) {
      return eu(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      eu(4, 2, t, e);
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
      }, l.queue = t, t = t.dispatch = M1.bind(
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
      t = rr(t);
      var e = t.queue, a = ld.bind(null, et, e);
      return e.dispatch = a, [t.memoizedState, a];
    },
    useDebugValue: fr,
    useDeferredValue: function(t, e) {
      var a = oe();
      return dr(a, t, e);
    },
    useTransition: function() {
      var t = rr(!1);
      return t = If.bind(
        null,
        et,
        t.queue,
        !0,
        !1
      ), oe().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, a) {
      var l = et, n = oe();
      if (it) {
        if (a === void 0)
          throw Error(o(407));
        a = a();
      } else {
        if (a = e(), At === null)
          throw Error(o(349));
        (ot & 127) !== 0 || Ef(l, e, a);
      }
      n.memoizedState = a;
      var i = { value: a, getSnapshot: e };
      return n.queue = i, Qf(Cf.bind(null, l, i, t), [
        t
      ]), l.flags |= 2048, kl(
        9,
        { destroy: void 0 },
        jf.bind(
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
      if (it) {
        var a = We, l = Fe;
        a = (l & ~(1 << 32 - Ne(l) - 1)).toString(32) + a, e = "_" + e + "R_" + a, a = Wi++, 0 < a && (e += "H" + a.toString(32)), e += "_";
      } else
        a = T1++, e = "_" + e + "r_" + a.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: hr,
    useFormState: qf,
    useActionState: qf,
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
      return e.queue = a, e = gr.bind(
        null,
        et,
        !0,
        a
      ), a.dispatch = e, [t, e];
    },
    useMemoCache: ir,
    useCacheRefresh: function() {
      return oe().memoizedState = O1.bind(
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
  }, cd = {
    readContext: ee,
    use: Pi,
    useCallback: $f,
    useContext: ee,
    useEffect: or,
    useImperativeHandle: Jf,
    useInsertionEffect: Zf,
    useLayoutEffect: kf,
    useMemo: Ff,
    useReducer: tu,
    useRef: Gf,
    useState: function() {
      return tu(pa);
    },
    useDebugValue: fr,
    useDeferredValue: function(t, e) {
      var a = Lt();
      return Wf(
        a,
        Et.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = tu(pa)[0], e = Lt().memoizedState;
      return [
        typeof t == "boolean" ? t : Gn(t),
        e
      ];
    },
    useSyncExternalStore: zf,
    useId: ed,
    useHostTransitionStatus: hr,
    useFormState: Vf,
    useActionState: Vf,
    useOptimistic: function(t, e) {
      var a = Lt();
      return Mf(a, Et, t, e);
    },
    useMemoCache: ir,
    useCacheRefresh: ad,
    useEffectEvent: Xf
  }, D1 = {
    readContext: ee,
    use: Pi,
    useCallback: $f,
    useContext: ee,
    useEffect: or,
    useImperativeHandle: Jf,
    useInsertionEffect: Zf,
    useLayoutEffect: kf,
    useMemo: Ff,
    useReducer: cr,
    useRef: Gf,
    useState: function() {
      return cr(pa);
    },
    useDebugValue: fr,
    useDeferredValue: function(t, e) {
      var a = Lt();
      return Et === null ? dr(a, t, e) : Wf(
        a,
        Et.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = cr(pa)[0], e = Lt().memoizedState;
      return [
        typeof t == "boolean" ? t : Gn(t),
        e
      ];
    },
    useSyncExternalStore: zf,
    useId: ed,
    useHostTransitionStatus: hr,
    useFormState: Lf,
    useActionState: Lf,
    useOptimistic: function(t, e) {
      var a = Lt();
      return Et !== null ? Mf(a, Et, t, e) : (a.baseState = t, [t, a.queue.dispatch]);
    },
    useMemoCache: ir,
    useCacheRefresh: ad,
    useEffectEvent: Xf
  };
  function vr(t, e, a, l) {
    e = t.memoizedState, a = a(l, e), a = a == null ? e : F({}, e, a), t.memoizedState = a, t.lanes === 0 && (t.updateQueue.baseState = a);
  }
  var yr = {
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
  function rd(t, e, a, l, n, i, u) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(l, i, u) : e.prototype && e.prototype.isPureReactComponent ? !Cn(a, l) || !Cn(n, i) : !0;
  }
  function sd(t, e, a, l) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(a, l), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(a, l), e.state !== t && yr.enqueueReplaceState(e, e.state, null);
  }
  function yl(t, e) {
    var a = e;
    if ("ref" in e) {
      a = {};
      for (var l in e)
        l !== "ref" && (a[l] = e[l]);
    }
    if (t = t.defaultProps) {
      a === e && (a = F({}, a));
      for (var n in t)
        a[n] === void 0 && (a[n] = t[n]);
    }
    return a;
  }
  function od(t) {
    Mi(t);
  }
  function fd(t) {
    console.error(t);
  }
  function dd(t) {
    Mi(t);
  }
  function iu(t, e) {
    try {
      var a = t.onUncaughtError;
      a(e.value, { componentStack: e.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function md(t, e, a) {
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
  function br(t, e, a) {
    return a = Ha(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      iu(t, e);
    }, a;
  }
  function hd(t) {
    return t = Ha(t), t.tag = 3, t;
  }
  function gd(t, e, a, l) {
    var n = a.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var i = l.value;
      t.payload = function() {
        return n(i);
      }, t.callback = function() {
        md(e, a, l);
      };
    }
    var u = a.stateNode;
    u !== null && typeof u.componentDidCatch == "function" && (t.callback = function() {
      md(e, a, l), typeof n != "function" && (Xa === null ? Xa = /* @__PURE__ */ new Set([this]) : Xa.add(this));
      var r = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: r !== null ? r : ""
      });
    });
  }
  function R1(t, e, a, l, n) {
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
            return ce === null ? zu() : a.alternate === null && Yt === 0 && (Yt = 3), a.flags &= -257, a.flags |= 65536, a.lanes = n, l === Zi ? a.flags |= 16384 : (e = a.updateQueue, e === null ? a.updateQueue = /* @__PURE__ */ new Set([l]) : e.add(l), as(t, l, n)), !1;
          case 22:
            return a.flags |= 65536, l === Zi ? a.flags |= 16384 : (e = a.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, a.updateQueue = e) : (a = e.retryQueue, a === null ? e.retryQueue = /* @__PURE__ */ new Set([l]) : a.add(l)), as(t, l, n)), !1;
        }
        throw Error(o(435, a.tag));
      }
      return as(t, l, n), zu(), !1;
    }
    if (it)
      return e = ae.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, l !== qc && (t = Error(o(422), { cause: l }), Mn(Re(t, a)))) : (l !== qc && (e = Error(o(423), {
        cause: l
      }), Mn(
        Re(e, a)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, l = Re(l, a), n = br(
        t.stateNode,
        l,
        n
      ), Jc(t, n), Yt !== 4 && (Yt = 2)), !1;
    var i = Error(o(520), { cause: l });
    if (i = Re(i, a), Wn === null ? Wn = [i] : Wn.push(i), Yt !== 4 && (Yt = 2), e === null) return !0;
    l = Re(l, a), a = e;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, t = n & -n, a.lanes |= t, t = br(a.stateNode, l, t), Jc(a, t), !1;
        case 1:
          if (e = a.type, i = a.stateNode, (a.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (Xa === null || !Xa.has(i))))
            return a.flags |= 65536, n &= -n, a.lanes |= n, n = hd(n), gd(
              n,
              t,
              a,
              l
            ), Jc(a, n), !1;
          break;
        case 22:
          if (a.memoizedState !== null)
            return a.flags |= 65536, !1;
      }
      a = a.return;
    } while (a !== null);
    return !1;
  }
  var pr = Error(o(461)), Xt = !1;
  function Kt(t, e, a, l) {
    e.child = t === null ? pf(e, null, a, l) : gl(
      e,
      t.child,
      a,
      l
    );
  }
  function vd(t, e, a, l, n) {
    a = a.render;
    var i = e.ref;
    if ("ref" in l) {
      var u = {};
      for (var r in l)
        r !== "ref" && (u[r] = l[r]);
    } else u = l;
    return ol(e), l = er(
      t,
      e,
      a,
      u,
      i,
      n
    ), r = ar(), t !== null && !Xt ? (lr(t, e, n), xa(t, e, n)) : (it && r && qi(e), e.flags |= 1, Kt(t, e, l, n), e.child);
  }
  function yd(t, e, a, l, n) {
    if (t === null) {
      var i = a.type;
      return typeof i == "function" && !Rc(i) && i.defaultProps === void 0 && a.compare === null ? (e.tag = 15, e.type = i, bd(
        t,
        e,
        i,
        l,
        n
      )) : (t = Ui(
        a.type,
        null,
        l,
        e,
        e.mode,
        n
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (i = t.child, !Er(t, n)) {
      var u = i.memoizedProps;
      if (a = a.compare, a = a !== null ? a : Cn, a(u, l) && t.ref === e.ref)
        return xa(t, e, n);
    }
    return e.flags |= 1, t = ha(i, l), t.ref = e.ref, t.return = e, e.child = t;
  }
  function bd(t, e, a, l, n) {
    if (t !== null) {
      var i = t.memoizedProps;
      if (Cn(i, l) && t.ref === e.ref)
        if (Xt = !1, e.pendingProps = l = i, Er(t, n))
          (t.flags & 131072) !== 0 && (Xt = !0);
        else
          return e.lanes = t.lanes, xa(t, e, n);
    }
    return xr(
      t,
      e,
      a,
      l,
      n
    );
  }
  function pd(t, e, a, l) {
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
        return xd(
          t,
          e,
          i,
          a,
          l
        );
      }
      if ((a & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Qi(
          e,
          i !== null ? i.cachePool : null
        ), i !== null ? Sf(e, i) : Fc(), Nf(e);
      else
        return l = e.lanes = 536870912, xd(
          t,
          e,
          i !== null ? i.baseLanes | a : a,
          a,
          l
        );
    } else
      i !== null ? (Qi(e, i.cachePool), Sf(e, i), Va(), e.memoizedState = null) : (t !== null && Qi(e, null), Fc(), Va());
    return Kt(t, e, n, a), e.child;
  }
  function Xn(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function xd(t, e, a, l, n) {
    var i = Xc();
    return i = i === null ? null : { parent: Gt._currentValue, pool: i }, e.memoizedState = {
      baseLanes: a,
      cachePool: i
    }, t !== null && Qi(e, null), Fc(), Nf(e), t !== null && sl(t, e, l, !0), e.childLanes = n, null;
  }
  function uu(t, e) {
    return e = cu(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function wd(t, e, a) {
    return gl(e, t.child, null, a), t = uu(e, e.pendingProps), t.flags |= 2, ze(e), e.memoizedState = null, t;
  }
  function H1(t, e, a) {
    var l = e.pendingProps, n = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (it) {
        if (l.mode === "hidden")
          return t = uu(e, l), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Xn(null, t);
        if (Ic(e), (t = Dt) ? (t = K0(
          t,
          Be
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Ca !== null ? { id: Fe, overflow: We } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = lf(t), a.return = e, e.child = a, $t = e, Dt = null)) : t = null, t === null) throw Oa(e);
        return e.lanes = 536870912, null;
      }
      return uu(e, l);
    }
    var i = t.memoizedState;
    if (i !== null) {
      var u = i.dehydrated;
      if (Ic(e), n)
        if (e.flags & 256)
          e.flags &= -257, e = wd(
            t,
            e,
            a
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(o(558));
      else if (Xt || sl(t, e, a, !1), n = (a & t.childLanes) !== 0, Xt || n) {
        if (Ba.current === null) {
          if (l = At, l !== null && (u = io(l, a), u !== 0 && u !== i.retryLane))
            throw i.retryLane = u, il(t, u), pe(l, t, u), pr;
          zu();
        }
        e = wd(
          t,
          e,
          a
        );
      } else
        t = i.treeContext, Dt = Ve(u.nextSibling), $t = e, it = !0, Aa = null, Be = !1, t !== null && cf(e, t), e = uu(e, l), e.flags |= 134221824;
      return e;
    }
    return t = ha(t.child, {
      mode: l.mode,
      children: l.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Kl(t, e) {
    var a = e.ref;
    if (a === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof a != "function" && typeof a != "object")
        throw Error(o(284));
      (t === null || t.ref !== a) && (e.flags |= 4194816);
    }
  }
  function xr(t, e, a, l, n) {
    return ol(e), a = er(
      t,
      e,
      a,
      l,
      void 0,
      n
    ), l = ar(), t !== null && !Xt ? (lr(t, e, n), xa(t, e, n)) : (it && l && qi(e), e.flags |= 1, Kt(t, e, a, n), e.child);
  }
  function Sd(t, e, a, l, n, i) {
    return ol(e), e.updateQueue = null, a = Tf(
      e,
      l,
      a,
      n
    ), _f(t), l = ar(), t !== null && !Xt ? (lr(t, e, i), xa(t, e, i)) : (it && l && qi(e), e.flags |= 1, Kt(t, e, a, i), e.child);
  }
  function Nd(t, e, a, l, n) {
    if (ol(e), e.stateNode === null) {
      var i = Bl, u = a.contextType;
      typeof u == "object" && u !== null && (i = ee(u)), i = new a(l, i), e.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = yr, e.stateNode = i, i._reactInternals = e, i = e.stateNode, i.props = l, i.state = e.memoizedState, i.refs = {}, kc(e), u = a.contextType, i.context = typeof u == "object" && u !== null ? ee(u) : Bl, i.state = e.memoizedState, u = a.getDerivedStateFromProps, typeof u == "function" && (vr(
        e,
        a,
        u,
        l
      ), i.state = e.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (u = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), u !== i.state && yr.enqueueReplaceState(i, i.state, null), Vn(e, l, i, n), qn(), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308), l = !0;
    } else if (t === null) {
      i = e.stateNode;
      var r = e.memoizedProps, f = yl(a, r);
      i.props = f;
      var p = i.context, S = a.contextType;
      u = Bl, typeof S == "object" && S !== null && (u = ee(S));
      var E = a.getDerivedStateFromProps;
      S = typeof E == "function" || typeof i.getSnapshotBeforeUpdate == "function", r = e.pendingProps !== r, S || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (r || p !== u) && sd(
        e,
        i,
        l,
        u
      ), Ra = !1;
      var y = e.memoizedState;
      i.state = y, Vn(e, l, i, n), qn(), p = e.memoizedState, r || y !== p || Ra ? (typeof E == "function" && (vr(
        e,
        a,
        E,
        l
      ), p = e.memoizedState), (f = Ra || rd(
        e,
        a,
        f,
        l,
        y,
        p,
        u
      )) ? (S || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = l, e.memoizedState = p), i.props = l, i.state = p, i.context = u, l = f) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), l = !1);
    } else {
      i = e.stateNode, Kc(t, e), u = e.memoizedProps, S = yl(a, u), i.props = S, E = e.pendingProps, y = i.context, p = a.contextType, f = Bl, typeof p == "object" && p !== null && (f = ee(p)), r = a.getDerivedStateFromProps, (p = typeof r == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (u !== E || y !== f) && sd(
        e,
        i,
        l,
        f
      ), Ra = !1, y = e.memoizedState, i.state = y, Vn(e, l, i, n), qn();
      var w = e.memoizedState;
      u !== E || y !== w || Ra || t !== null && t.dependencies !== null && Li(t.dependencies) ? (typeof r == "function" && (vr(
        e,
        a,
        r,
        l
      ), w = e.memoizedState), (S = Ra || rd(
        e,
        a,
        S,
        l,
        y,
        w,
        f
      ) || t !== null && t.dependencies !== null && Li(t.dependencies)) ? (p || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(l, w, f), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        l,
        w,
        f
      )), typeof i.componentDidUpdate == "function" && (e.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || u === t.memoizedProps && y === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || u === t.memoizedProps && y === t.memoizedState || (e.flags |= 1024), e.memoizedProps = l, e.memoizedState = w), i.props = l, i.state = w, i.context = f, l = S) : (typeof i.componentDidUpdate != "function" || u === t.memoizedProps && y === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || u === t.memoizedProps && y === t.memoizedState || (e.flags |= 1024), l = !1);
    }
    return i = l, Kl(t, e), l = (e.flags & 128) !== 0, i || l ? (i = e.stateNode, a = l && typeof a.getDerivedStateFromError != "function" ? null : i.render(), e.flags |= 1, t !== null && l ? (e.child = gl(
      e,
      t.child,
      null,
      n
    ), e.child = gl(
      e,
      null,
      a,
      n
    )) : Kt(t, e, a, n), e.memoizedState = i.state, t = e.child) : t = xa(
      t,
      e,
      n
    ), t;
  }
  function _d(t, e, a, l) {
    return cl(), e.flags |= 256, Kt(t, e, a, l), e.child;
  }
  var wr = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Sr(t) {
    return { baseLanes: t, cachePool: mf() };
  }
  function Nr(t, e, a) {
    return t = t !== null ? t.childLanes & ~a : 0, e && (t |= Ce), t;
  }
  function Td(t, e, a) {
    var l = e.pendingProps, n = !1, i = (e.flags & 128) !== 0, u;
    if ((u = i) || (u = t !== null && t.memoizedState === null ? !1 : (le.current & 2) !== 0), u && (n = !0, e.flags &= -129), u = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (it) {
        if (n ? qa(e) : Va(), (t = Dt) ? (t = K0(
          t,
          Be
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Ca !== null ? { id: Fe, overflow: We } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = lf(t), a.return = e, e.child = a, $t = e, Dt = null)) : t = null, t === null) throw Oa(e);
        return Ss(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return i = l.children, l = l.fallback, n ? (Va(), n = e.mode, i = cu(
        { mode: "hidden", children: i },
        n
      ), l = ul(
        l,
        n,
        a,
        null
      ), i.return = e, l.return = e, i.sibling = l, e.child = i, l = e.child, l.memoizedState = Sr(a), l.childLanes = Nr(
        t,
        u,
        a
      ), e.memoizedState = wr, Xn(null, l)) : (qa(e), _r(e, i));
    }
    var r = t.memoizedState;
    if (r !== null) {
      var f = r.dehydrated;
      if (f !== null)
        return U1(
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
    ), n.flags |= 2), n.return = e, l.return = e, l.sibling = n, e.child = l, Xn(null, l), l = e.child, n = t.child.memoizedState, n === null ? n = Sr(a) : (i = n.cachePool, i !== null ? (r = Gt._currentValue, i = i.parent !== r ? { parent: r, pool: r } : i) : i = mf(), n = {
      baseLanes: n.baseLanes | a,
      cachePool: i
    }), l.memoizedState = n, l.childLanes = Nr(
      t,
      u,
      a
    ), e.memoizedState = wr, Xn(t.child, l)) : (qa(e), a = t.child, t = a.sibling, a = ha(a, {
      mode: "visible",
      children: l.children
    }), a.return = e, a.sibling = null, t !== null && (u = e.deletions, u === null ? (e.deletions = [t], e.flags |= 16) : u.push(t)), e.child = a, e.memoizedState = null, a);
  }
  function _r(t, e) {
    return e = cu(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function cu(t, e) {
    return t = ge(22, t, null, e), t.lanes = 0, t;
  }
  function ru(t, e, a) {
    return gl(e, t.child, null, a), t = _r(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function U1(t, e, a, l, n, i, u, r) {
    if (a)
      return e.flags & 256 ? (qa(e), e.flags &= -257, ru(
        t,
        e,
        r
      )) : e.memoizedState !== null ? (Va(), e.child = t.child, e.flags |= 128, null) : (Va(), i = n.fallback, u = e.mode, n = cu(
        { mode: "visible", children: n.children },
        u
      ), i = ul(
        i,
        u,
        r,
        null
      ), i.flags |= 2, n.return = e, i.return = e, n.sibling = i, e.child = n, gl(e, t.child, null, r), n = e.child, n.memoizedState = Sr(r), n.childLanes = Nr(
        t,
        l,
        r
      ), e.memoizedState = wr, Xn(null, n));
    if (qa(e), Ss(i)) {
      if (l = i.nextSibling && i.nextSibling.dataset, l) var f = l.dgst;
      return l = f, l !== "" && (n = Error(o(419)), n.stack = "", n.digest = l, Mn({ value: n, source: null, stack: null })), ru(
        t,
        e,
        r
      );
    }
    if (Xt || sl(t, e, r, !1), l = (r & t.childLanes) !== 0, Xt || l) {
      if (Ba.current !== null)
        return ru(
          t,
          e,
          r
        );
      if (l = At, l !== null && (n = io(
        l,
        r
      ), n !== 0 && n !== u.retryLane))
        throw u.retryLane = n, il(t, n), pe(l, t, n), pr;
      return ws(i) || zu(), ru(
        t,
        e,
        r
      );
    }
    return ws(i) ? (e.flags |= 192, e.child = t.child, null) : (t = u.treeContext, Dt = Ve(i.nextSibling), $t = e, it = !0, Aa = null, Be = !1, t !== null && cf(e, t), e = _r(
      e,
      n.children
    ), e.flags |= 134221824, e);
  }
  function zd(t, e, a) {
    t.lanes |= e;
    var l = t.alternate;
    l !== null && (l.lanes |= e), Yi(t.return, e, a);
  }
  function Ed(t) {
    for (var e = null; t !== null; ) {
      var a = t.alternate;
      a !== null && $i(a) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function su(t, e, a, l, n, i) {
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
  function Tr(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var a = e.sibling;
      e.sibling = t.child, t.child = e, e = a;
    }
  }
  function zr(t, e, a) {
    var l = e.pendingProps, n = l.revealOrder, i = l.tail;
    l = l.children;
    var u = le.current;
    if (e.flags & 128)
      return Yn(e, u), null;
    var r = (u & 2) !== 0;
    if (r ? (u = u & 1 | 2, e.flags |= 128) : u &= 1, Yn(e, u), n === "backwards" && t !== null ? (Tr(t), Kt(t, e, l, a), Tr(t)) : Kt(t, e, l, a), l = it ? On : 0, !r && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && zd(t, a, e);
        else if (t.tag === 19)
          zd(t, a, e);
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
        a = Ed(e.child), a === null ? (n = e.child, e.child = null) : (n = a.sibling, a.sibling = null, Tr(e)), su(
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
          if (t = n.alternate, t !== null && $i(t) === null) {
            e.child = n;
            break;
          }
          t = n.sibling, n.sibling = a, a = n, n = t;
        }
        su(
          e,
          !0,
          a,
          null,
          i,
          l
        );
        break;
      case "together":
        su(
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
        a = Ed(e.child), a === null ? (n = e.child, e.child = null) : (n = a.sibling, a.sibling = null), su(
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
  function jd(t, e, a) {
    var l = e.pendingProps;
    return Ma(e, e.type, l.value), Kt(t, e, l.children, a), e.child;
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
  function Er(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Li(t)));
  }
  function B1(t, e, a) {
    switch (e.tag) {
      case 3:
        hi(e, e.stateNode.containerInfo), Ma(e, Gt, t.memoizedState.cache), cl();
        break;
      case 27:
      case 5:
        tc(e);
        break;
      case 4:
        hi(e, e.stateNode.containerInfo);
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
          return e.flags |= 128, Ic(e), null;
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
          return l || (a & n) !== 0 ? Td(t, e, a) : (qa(e), t = xa(
            t,
            e,
            a
          ), t !== null ? t.sibling : null);
        }
        qa(e);
        break;
      case 19:
        if (e.flags & 128)
          return zr(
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
            return zr(
              t,
              e,
              a
            );
          e.flags |= 128;
        }
        if (n = e.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Yn(e, le.current), l) break;
        return null;
      case 22:
        return e.lanes = 0, pd(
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
  function Cd(t, e, a) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Xt = !0;
      else {
        if (!Er(t, a) && (e.flags & 128) === 0)
          return Xt = !1, B1(
            t,
            e,
            a
          );
        Xt = (t.flags & 131072) !== 0;
      }
    else
      Xt = !1, it && (e.flags & 1048576) !== 0 && uf(e, On, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var l = e.pendingProps;
          if (t = ml(e.elementType), e.type = t, typeof t == "function")
            Rc(t) ? (l = yl(t, l), e.tag = 1, e = Nd(
              null,
              e,
              t,
              l,
              a
            )) : (e.tag = 0, e = xr(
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
                e.tag = 11, e = vd(
                  null,
                  e,
                  t,
                  l,
                  a
                );
                break t;
              } else if (n === Nt) {
                e.tag = 14, e = yd(
                  null,
                  e,
                  t,
                  l,
                  a
                );
                break t;
              } else if (n === nt) {
                e.tag = 10, e.type = t, e = jd(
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
        return xr(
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
        ), Nd(
          t,
          e,
          l,
          n,
          a
        );
      case 3:
        t: {
          if (hi(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(o(387));
          l = e.pendingProps;
          var i = e.memoizedState;
          n = i.element, Kc(t, e), Vn(e, l, null, a);
          var u = e.memoizedState;
          if (l = u.cache, Ma(e, Gt, l), l !== i.cache && Lc(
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
              e = _d(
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
              ), Mn(n), e = _d(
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
              for (Dt = Ve(t.firstChild), $t = e, it = !0, Aa = null, Be = !0, a = pf(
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
            Kt(t, e, l, a);
          }
          e = e.child;
        }
        return e;
      case 26:
        return Kl(t, e), t === null ? (a = tm(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = a : it || (e.stateNode = D0(
          e.type,
          e.pendingProps,
          _a.current,
          e
        )) : e.memoizedState = tm(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return tc(e), t === null && it && (l = e.stateNode = F0(
          e.type,
          e.pendingProps,
          _a.current
        ), $t = e, Be = !0, n = Dt, Ka(e.type) ? (Ns = n, Dt = Ve(l.firstChild)) : Dt = n), Kt(
          t,
          e,
          e.pendingProps.children,
          a
        ), Kl(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && it && ((n = l = Dt) && (l = Og(
          l,
          e.type,
          e.pendingProps,
          Be
        ), l !== null ? (e.stateNode = l, $t = e, Dt = Ve(l.firstChild), Be = !1, n = !0) : n = !1), n || Oa(e)), tc(e), n = e.type, i = e.pendingProps, u = t !== null ? t.memoizedProps : null, l = i.children, hs(n, i) ? l = null : u !== null && hs(n, u) && (e.flags |= 32), e.memoizedState !== null && (n = er(
          t,
          e,
          z1,
          null,
          null,
          a
        ), dn._currentValue = n), Kl(t, e), Kt(t, e, l, a), e.child;
      case 6:
        return t === null && it && ((t = a = Dt) && (a = Mg(
          a,
          e.pendingProps,
          Be
        ), a !== null ? (e.stateNode = a, $t = e, Dt = null, t = !0) : t = !1), t || Oa(e)), null;
      case 13:
        return Td(t, e, a);
      case 4:
        return hi(
          e,
          e.stateNode.containerInfo
        ), l = e.pendingProps, t === null ? e.child = gl(
          e,
          null,
          l,
          a
        ) : Kt(t, e, l, a), e.child;
      case 11:
        return vd(
          t,
          e,
          e.type,
          e.pendingProps,
          a
        );
      case 7:
        return l = e.pendingProps, Kl(t, e), Kt(t, e, l, a), e.child;
      case 8:
        return Kt(
          t,
          e,
          e.pendingProps.children,
          a
        ), e.child;
      case 12:
        return Kt(
          t,
          e,
          e.pendingProps.children,
          a
        ), e.child;
      case 10:
        return jd(t, e, a);
      case 9:
        return n = e.type._context, l = e.pendingProps.children, ol(e), n = ee(n), l = l(n), e.flags |= 1, Kt(t, e, l, a), e.child;
      case 14:
        return yd(
          t,
          e,
          e.type,
          e.pendingProps,
          a
        );
      case 15:
        return bd(
          t,
          e,
          e.type,
          e.pendingProps,
          a
        );
      case 19:
        return zr(t, e, a);
      case 31:
        return H1(t, e, a);
      case 22:
        return pd(
          t,
          e,
          a,
          e.pendingProps
        );
      case 24:
        return ol(e), l = ee(Gt), t === null ? (n = Xc(), n === null && (n = At, i = Gc(), n.pooledCache = i, i.refCount++, i !== null && (n.pooledCacheLanes |= a), n = i), e.memoizedState = { parent: l, cache: n }, kc(e), Ma(e, Gt, n)) : ((t.lanes & a) !== 0 && (Kc(t, e), Vn(e, null, null, a), qn()), n = t.memoizedState, i = e.memoizedState, n.parent !== l ? (n = { parent: l, cache: l }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), Ma(e, Gt, l)) : (l = i.cache, Ma(e, Gt, l), l !== n.cache && Lc(
          e,
          [Gt],
          a,
          !0
        ))), Kt(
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
        }), l = e.pendingProps, l.name != null && l.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : it && qi(e), t !== null && t.memoizedProps.name !== l.name ? e.flags |= 4194816 : Kl(t, e), Kt(t, e, l.children, a), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(o(156, e.tag));
  }
  function wa(t) {
    t.flags |= 4;
  }
  function jr(t, e, a, l, n) {
    var i;
    if ((i = (t.mode & 32) !== 0) && (i = a === null ? nm(e, l) : nm(e, l) && (l.src !== a.src || l.srcSet !== a.srcSet)), i) {
      if (t.flags |= 16777216, (n & 335544128) === n)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (o0()) t.flags |= 8192;
        else
          throw hl = Zi, Zc;
    } else t.flags &= -16777217;
  }
  function Ad(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !im(e))
      if (o0()) t.flags |= 8192;
      else
        throw hl = Zi, Zc;
  }
  function ou(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? ao() : 536870912, t.lanes |= e, Il |= e);
  }
  function Zn(t, e) {
    if (!it)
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
  function q1(t, e, a) {
    var l = e.pendingProps;
    switch (Bc(e), e.tag) {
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
        return a = e.stateNode, l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), ya(Gt), _l(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (t === null || t.child === null) && (Yl(e) ? wa(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Vc())), Rt(e), null;
      case 26:
        var n = e.type, i = e.memoizedState;
        return t === null ? (wa(e), i !== null ? (Rt(e), Ad(e, i)) : (Rt(e), jr(
          e,
          n,
          null,
          l,
          a
        ))) : i ? i !== t.memoizedState ? (wa(e), Rt(e), Ad(e, i)) : (Rt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== l && wa(e), Rt(e), jr(
          e,
          n,
          t,
          l,
          a
        )), null;
      case 27:
        if (gi(e), a = _a.current, n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== l && wa(e);
        else {
          if (!l) {
            if (e.stateNode === null)
              throw Error(o(166));
            return Rt(e), e.subtreeFlags &= -33554433, null;
          }
          t = Je.current, Yl(e) ? rf(e) : (t = F0(n, l, a), e.stateNode = t, wa(e));
        }
        return Rt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (gi(e), n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== l && wa(e);
        else {
          if (!l) {
            if (e.stateNode === null)
              throw Error(o(166));
            return Rt(e), e.subtreeFlags &= -33554433, null;
          }
          if (i = Je.current, Yl(e))
            rf(e);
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
        return Rt(e), e.subtreeFlags &= -33554433, jr(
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
          if (t = _a.current, Yl(e)) {
            if (t = e.stateNode, a = e.memoizedProps, l = null, n = $t, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  l = n.memoizedProps;
              }
            t[te] = e, t = !!(t.nodeValue === a || l !== null && l.suppressHydrationWarning === !0 || C0(t.nodeValue, a)), t || Oa(e, !0);
          } else
            t = ai(t).createTextNode(
              l
            ), t[te] = e, e.stateNode = t;
        }
        return Rt(e), null;
      case 31:
        if (a = e.memoizedState, t === null || t.memoizedState !== null) {
          if (l = Yl(e), a !== null) {
            if (t === null) {
              if (!l) throw Error(o(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(557));
              t[te] = e;
            } else
              cl(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Rt(e), t = !1;
          } else
            a = Vc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = a), t = !0;
          if (!t)
            return e.flags & 256 ? (ze(e), e) : (ze(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(o(558));
        }
        return Rt(e), null;
      case 13:
        if (l = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (n = Yl(e), l !== null && l.dehydrated !== null) {
            if (t === null) {
              if (!n) throw Error(o(318));
              if (n = e.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(o(317));
              n[te] = e;
            } else
              cl(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Rt(e), n = !1;
          } else
            n = Vc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return e.flags & 256 ? (ze(e), e) : (ze(e), null);
        }
        return ze(e), (e.flags & 128) !== 0 ? (e.lanes = a, e) : (a = l !== null, t = t !== null && t.memoizedState !== null, a && (l = e.child, n = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (n = l.alternate.memoizedState.cachePool.pool), i = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (i = l.memoizedState.cachePool.pool), i !== n && (l.flags |= 2048)), a !== t && a && (e.child.flags |= 8192), ou(e, e.updateQueue), Rt(e), null);
      case 4:
        return _l(), t === null && ss(e.stateNode.containerInfo), e.flags |= 67108864, Rt(e), null;
      case 10:
        return ya(e.type), Rt(e), null;
      case 19:
        if (Pc(e), l = e.memoizedState, l === null) return Rt(e), null;
        if (n = (e.flags & 128) !== 0, i = l.rendering, i === null)
          if (n) Zn(l, !1);
          else {
            if (Yt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (i = $i(t), i !== null) {
                  for (e.flags |= 128, Zn(l, !1), t = i.updateQueue, e.updateQueue = t, ou(e, t), e.subtreeFlags = 0, t = a, a = e.child; a !== null; )
                    af(a, t), a = a.sibling;
                  return Yn(
                    e,
                    le.current & 1 | 2
                  ), it && ga(e, l.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            l.tail !== null && we() > Su && (e.flags |= 128, n = !0, Zn(l, !1), e.lanes = 4194304);
          }
        else {
          if (!n)
            if (t = $i(i), t !== null) {
              if (e.flags |= 128, n = !0, t = t.updateQueue, e.updateQueue = t, ou(e, t), Zn(l, !0), l.tail === null && l.tailMode !== "collapsed" && l.tailMode !== "visible" && !i.alternate && !it)
                return Rt(e), null;
            } else
              2 * we() - l.renderingStartTime > Su && a !== 536870912 && (e.flags |= 128, n = !0, Zn(l, !1), e.lanes = 4194304);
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
          return l.rendering = t, l.tail = t.sibling, l.renderingStartTime = we(), t.sibling = null, i = le.current, i = n ? i & 1 | 2 : i & 1, l.tailMode === "visible" || l.tailMode === "collapsed" || !a || it ? Yn(e, i) : (a = i, Mt(ae, e), Mt(le, a), ce === null && (ce = e)), it && ga(e, l.treeForkCount), t;
        }
        return Rt(e), null;
      case 22:
      case 23:
        return ze(e), Wc(), l = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== l && (e.flags |= 8192) : l && (e.flags |= 8192), l ? (a & 536870912) !== 0 && (e.flags & 128) === 0 && (Rt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Rt(e), a = e.updateQueue, a !== null && ou(e, a.retryQueue), a = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), l = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), l !== a && (e.flags |= 2048), t !== null && Pt(dl), null;
      case 24:
        return a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), ya(Gt), Rt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, Rt(e), null;
    }
    throw Error(o(156, e.tag));
  }
  function V1(t, e) {
    switch (Bc(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return ya(Gt), _l(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return gi(e), null;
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
        return Pc(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return _l(), null;
      case 10:
        return ya(e.type), null;
      case 22:
      case 23:
        return ze(e), Wc(), t !== null && Pt(dl), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return ya(Gt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Od(t, e) {
    switch (Bc(e), e.tag) {
      case 3:
        ya(Gt), _l();
        break;
      case 26:
      case 27:
      case 5:
        gi(e);
        break;
      case 4:
        _l();
        break;
      case 31:
        e.memoizedState !== null && ze(e);
        break;
      case 13:
        ze(e);
        break;
      case 19:
        Pc(e);
        break;
      case 10:
        ya(e.type);
        break;
      case 22:
      case 23:
        ze(e), Wc(), t !== null && Pt(dl);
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
  function Md(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var a = t.stateNode;
      try {
        wf(e, a);
      } catch (l) {
        Tt(t, t.return, l);
      }
    }
  }
  function Dd(t, e, a) {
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
            (n.ref === null || n.ref.name !== i) && (n.ref = Y0(i)), l = n.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var u = new Oe(t);
              g(
                t.child,
                !1,
                Cg,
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
  function fu(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var a = 0; a < e.length; a++)
        k0(
          t.stateNode,
          e[a]
        );
  }
  function Rd(t) {
    for (var e = t.return; e !== null && (Ar(e) && k0(t.stateNode, e.stateNode), !Cr(e)); )
      e = e.return;
  }
  function Kn(t) {
    for (var e = t.return; e !== null && (Ar(e) && Ag(t.stateNode, e.stateNode), !Cr(e)); )
      e = e.return;
  }
  function Cr(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Ar(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Or(t) {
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
  function Mr(t, e, a) {
    try {
      var l = t.stateNode;
      fg(l, t.type, a, e), l[he] = e;
    } catch (n) {
      Tt(t, t.return, n);
    }
  }
  function Hd(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Ka(t.type) || t.tag === 4;
  }
  function Dr(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Hd(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Ka(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Rr(t, e, a, l) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(n, e) : (e = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, e.appendChild(n), a = a._reactRootContainer, a != null || e.onclick !== null || (e.onclick = $e)), fu(t, l), pt = !0;
    else if (n !== 4 && (n === 27 && (fu(t, l), l = null, Ka(t.type) && (a = t.stateNode, e = null)), t = t.child, t !== null))
      for (Rr(
        t,
        e,
        a,
        l
      ), t = t.sibling; t !== null; )
        Rr(
          t,
          e,
          a,
          l
        ), t = t.sibling;
  }
  function du(t, e, a, l) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? a.insertBefore(n, e) : a.appendChild(n), fu(t, l), pt = !0;
    else if (n !== 4 && (n === 27 && (fu(t, l), l = null, Ka(t.type) && (a = t.stateNode)), t = t.child, t !== null))
      for (du(
        t,
        e,
        a,
        l
      ), t = t.sibling; t !== null; )
        du(
          t,
          e,
          a,
          l
        ), t = t.sibling;
  }
  function Ud(t) {
    var e = t.stateNode, a = t.memoizedProps;
    try {
      for (var l = t.type, n = e.attributes; n.length; )
        e.removeAttributeNode(n[0]);
      ie(e, l, a), e[te] = t, e[he] = a;
    } catch (i) {
      Tt(t, t.return, i);
    }
  }
  var mu = !1, Ee = null;
  function Bd(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (mu = !0);
  }
  var Pe = null;
  function qd() {
    var t = Pe;
    return Pe = null, t;
  }
  var ve = 0;
  function Jl(t, e, a, l, n) {
    return ve = 0, Vd(
      t.child,
      e,
      a,
      l,
      n
    );
  }
  function Vd(t, e, a, l, n) {
    for (var i = !1; t !== null; ) {
      if (t.tag === 5) {
        var u = t.stateNode;
        if (l !== null) {
          var r = ys(u);
          l.push(r), r.view && (i = !0);
        } else
          i || ys(u).view && (i = !0);
        mu = !0, q0(
          u,
          ve === 0 ? e : e + "_" + ve,
          a
        ), ve++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && n || Vd(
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
      t.tag === 5 ? V0(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || ta(
        t.child,
        e
      )), t = t.sibling;
  }
  function hu(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (hu(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(o(544));
          var a = e.name;
          e = ma(e.default, e.share), e !== "none" && (Jl(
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
  function Hr(t, e) {
    if (t.tag === 30) {
      var a = t.stateNode, l = t.memoizedProps, n = da(l, a), i = ma(
        l.default,
        a.paired ? l.share : l.enter
      );
      i !== "none" ? Jl(t, n, i, null, !1) ? (hu(t), a.paired || e || an(t, l.onEnter)) : ta(t.child, !1) : hu(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Hr(t, e), t = t.sibling;
    else hu(t);
  }
  function Ur(t) {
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
                  if (i !== "none" && (Jl(
                    t,
                    l,
                    i,
                    null,
                    !1
                  ) ? (i = t.stateNode, n.paired = i, i.paired = n, an(t, a.onShare)) : ta(t.child, !1)), e.delete(l), e.size === 0) break;
                }
              }
            }
            Ur(t);
          }
          t = t.sibling;
        }
    }
  }
  function Br(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, a = da(e, t.stateNode), l = Ee !== null ? Ee.get(a) : void 0, n = ma(
        e.default,
        l !== void 0 ? e.share : e.exit
      );
      n !== "none" && (Jl(t, a, n, null, !1) ? l !== void 0 ? (n = t.stateNode, l.paired = n, n.paired = l, Ee.delete(a), an(t, e.onShare)) : an(t, e.onExit) : ta(t.child, !1)), Ee !== null && Ur(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Br(t), t = t.sibling;
    else
      Ee !== null && Ur(t);
  }
  function Yd(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, a = da(e, t.stateNode);
        e = ma(e.default, e.update), t.flags &= -5, e !== "none" && Jl(
          t,
          a,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && Yd(t);
      t = t.sibling;
    }
  }
  function qr(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, ta(t.child, !1));
          }
          qr(t);
        }
        t = t.sibling;
      }
  }
  function gu(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, ta(t.child, !1), qr(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        gu(t), t = t.sibling;
    else qr(t);
  }
  function Ld(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? ta(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && Ld(t), t = t.sibling;
  }
  function Vr(t, e, a, l, n, i, u) {
    for (var r = !1; e !== null; ) {
      if (e.tag === 5) {
        var f = e.stateNode;
        if (i !== null && ve < i.length) {
          var p = i[ve], S = ys(f);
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
        (t.flags & 4) !== 0 && q0(
          f,
          ve === 0 ? a : a + "_" + ve,
          n
        ), r && (t.flags & 4) !== 0 || (Pe === null && (Pe = []), Pe.push(
          f,
          ve === 0 ? l : l + "_" + ve,
          e.memoizedProps
        )), ve++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && u ? t.flags |= e.flags & 32 : Vr(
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
  function Gd(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var a = t.memoizedProps, l = t.stateNode, n = da(a, l), i = ma(a.default, a.update), u;
        u = t.memoizedState, t.memoizedState = null, l = t;
        var r = t.child;
        ve = 0, n = Vr(
          l,
          r,
          n,
          n,
          i,
          u,
          !1
        ), (t.flags & 4) !== 0 && n && an(t, a.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && Gd(t);
      t = t.sibling;
    }
  }
  var Ft = !1, St = !1, ea = !1, Yr = !1, Qd = typeof WeakSet == "function" ? WeakSet : Set, Wt = null, aa = !1, Jn = !1, vu = !1, Lr = !1;
  function Y1(t, e, a) {
    if (t = t.containerInfo, ds = mn, t = ko(t), Ec(t)) {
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
              for (var H; y !== l || i !== 0 && y.nodeType !== 3 || (f = r + i), y !== u || n !== 0 && y.nodeType !== 3 || (p = r + n), y.nodeType === 3 && (r += y.nodeValue.length), (H = y.firstChild) !== null; )
                w = y, y = H;
              for (; ; ) {
                if (y === t) break e;
                if (w === l && ++S === i && (f = r), w === u && ++E === n && (p = r), (H = y.nextSibling) !== null) break;
                y = w, w = y.parentNode;
              }
              y = H;
            }
            l = f === -1 || p === -1 ? null : { start: f, end: p };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (ms = { focusedElem: t, selectionRange: l }, mn = !1, a = (a & 335544064) === a, Wt = e, e = a ? 9270 : 1024; Wt !== null; ) {
      if (t = Wt, a && (l = t.deletions, l !== null))
        for (i = 0; i < l.length; i++)
          a && Br(l[i]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        a && Bd(t), yu(a);
      else {
        if (t.tag === 22) {
          if (l = t.alternate, t.memoizedState !== null) {
            l !== null && l.memoizedState === null && a && Br(l), yu(a);
            continue;
          } else if (l !== null && l.memoizedState !== null) {
            a && Bd(t), yu(a);
            continue;
          }
        }
        l = t.child, (t.subtreeFlags & e) !== 0 && l !== null ? (l.return = t, Wt = l) : (a && Yd(t), yu(a));
      }
    }
    Ee = null;
  }
  function yu(t) {
    for (; Wt !== null; ) {
      var e = Wt, a = t, l = e.alternate, n = e.flags;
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
              xs(l);
            else if (a === 1)
              switch (l.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  xs(l);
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
          ), n = e.memoizedProps, n = ma(n.default, n.update), n !== "none" && Jl(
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
        l.return = e.return, Wt = l;
        break;
      }
      Wt = e.return;
    }
  }
  function Xd(t, e, a) {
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
        l & 64 && Md(a), l & 512 && Ie(a, a.return);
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
            wf(t, e);
          } catch (u) {
            Tt(a, a.return, u);
          }
        }
        break;
      case 27:
        e === null && l & 4 && Ud(a);
      case 26:
      case 5:
        la(t, a), e === null && l & 4 && Or(a), l & 512 && Ie(a, a.return);
        break;
      case 12:
        la(t, a);
        break;
      case 31:
        la(t, a), l & 4 && Jd(t, a);
        break;
      case 13:
        la(t, a), l & 4 && $d(t, a), l & 64 && (t = a.memoizedState, t !== null && (t = t.dehydrated, t !== null && (a = I1.bind(
          null,
          a
        ), Dg(t, a))));
        break;
      case 22:
        if (l = a.memoizedState !== null || Ft, !l) {
          var i = e !== null && e.memoizedState !== null || St;
          e = Ft, n = St, Ft = l, (St = i) && !n ? (l = 2, (a.subtreeFlags & 8772) !== 0 && (l |= 1), Xe(
            t,
            a,
            l
          )) : la(t, a), Ft = e, St = n;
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
  function Gr(t, e) {
    for (t = t.child; t !== null; )
      Zd(t, e), t = t.sibling;
  }
  function Zd(t, e) {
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
        Qr(t, e);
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
          e ? B0(r, !0) : B0(t.stateNode, !1);
        } catch (f) {
          Tt(t, t.return, f);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Gr(t, e);
        break;
      default:
        Gr(t, e);
    }
  }
  function Qr(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var a = t, l = e;
          switch (a.tag) {
            case 4:
              Zd(a, l);
              break t;
            case 22:
              a.memoizedState === null && Qr(a, l);
              break t;
            default:
              Qr(a, l);
          }
        }
        t = t.sibling;
      }
  }
  function kd(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, kd(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Si(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Ut = null, ye = !1;
  function Ge(t, e, a) {
    for (a = a.child; a !== null; )
      Kd(t, e, a), a = a.sibling;
  }
  function Kd(t, e, a) {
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
        ), W0(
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
        Ut !== null && (ye ? (t = Ut, U0(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          a.stateNode
        ), hn(t)) : U0(Ut, a.stateNode));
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
        St || (ne(a, e), l = a.stateNode, typeof l.componentWillUnmount == "function" && Dd(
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
  function Jd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        hn(t);
      } catch (a) {
        Tt(e, e.return, a);
      }
    }
  }
  function $d(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        hn(t);
      } catch (a) {
        Tt(e, e.return, a);
      }
  }
  function L1(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new Qd()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new Qd()), e;
      default:
        throw Error(o(435, t.tag));
    }
  }
  function bu(t, e) {
    var a = L1(t);
    e.forEach(function(l) {
      if (!a.has(l)) {
        a.add(l);
        var n = P1.bind(null, t, l);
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
        Kd(u, r, i), Ut = null, ye = !1, u = i.alternate, u !== null && (u.return = null), i.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        Fd(e, t, a), e = e.sibling;
  }
  var Qe = null;
  function Fd(t, e, a) {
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
        fe(e, t, a), de(t), n & 512 && (St || l === null || ne(l, l.return)), n & 64 && Ft && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (a = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = a === null ? e : a.concat(e))));
        break;
      case 26:
        if (i = Qe, fe(e, t, a), de(t), n & 512 && (St || l === null || ne(l, l.return)), n & 4)
          if (n = l !== null ? l.memoizedState : null, a = t.memoizedState, l === null)
            if (a === null)
              if (t.stateNode === null)
                if (Ft)
                  t.stateNode = D0(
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
                        )), ie(l, e, a), l[te] = t, Jt(l), e = l;
                        break t;
                      case "link":
                        if (i = lm(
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
                        if (i = lm(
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
                    l[te] = t, Jt(l), e = l;
                  }
                  t.stateNode = e;
                }
              else
                Ft || Es(i, t.type, t.stateNode);
            else
              t.stateNode = am(
                i,
                a,
                t.memoizedProps
              );
          else
            n !== a ? (n === null ? (e = l.stateNode, e === null || St || e.parentNode.removeChild(e)) : n.count--, a === null ? Ft || Es(i, t.type, t.stateNode) : am(i, a, t.memoizedProps)) : a === null && t.stateNode !== null && Mr(
              t,
              t.memoizedProps,
              l.memoizedProps
            );
        break;
      case 27:
        fe(e, t, a), de(t), n & 512 && (St || l === null || ne(l, l.return)), l !== null && n & 4 && Mr(
          t,
          t.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (i = ea, ea = !1, fe(e, t, a), ea = i, de(t), n & 512 && (St || l === null || ne(l, l.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Al(e, ""), pt = !0;
          } catch (S) {
            Tt(t, t.return, S);
          }
        }
        n & 4 && t.stateNode != null && (e = t.memoizedProps, Mr(
          t,
          e,
          l !== null ? l.memoizedProps : e
        )), n & 1024 && (Yr = !0);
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
        if (pt = !1, Du = null, i = Qe, Qe = li(e.containerInfo), fe(e, t, a), Qe = i, de(t), n & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            hn(e.containerInfo);
          } catch (S) {
            Tt(t, t.return, S);
          }
        Yr && (Yr = !1, Wd(t)), pt = !1;
        break;
      case 4:
        n = ea, ea = Ft, l = vo(), i = Qe, Qe = li(
          t.stateNode.containerInfo
        ), fe(e, t, a), de(t), Qe = i, pt && Jn && (vu = !0), pt = l, ea = n;
        break;
      case 12:
        fe(e, t, a), de(t);
        break;
      case 31:
        fe(e, t, a), de(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, bu(t, e)));
        break;
      case 13:
        fe(e, t, a), de(t), t.child.flags & 8192 && t.memoizedState !== null != (l !== null && l.memoizedState !== null) && (wu = we()), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, bu(t, e)));
        break;
      case 22:
        i = t.memoizedState !== null, u = l !== null && l.memoizedState !== null;
        var r = Ft, f = St, p = ea;
        Ft = r || i, ea = p || i, St = f || u, fe(e, t, a), St = f, ea = p, Ft = r, de(t), n & 8192 && (e = t.stateNode, e._visibility = i ? e._visibility & -2 : e._visibility | 1, !i || l === null || u || Ft || St || (e = u || St, a = Ft, l = St, Ft = i || Ft, St = e, La(t, 2), Ft = a, St = l), !i && ea || Gr(t, i)), n & 4 && (e = t.updateQueue, e !== null && (a = e.retryQueue, a !== null && (e.retryQueue = null, bu(t, a))));
        break;
      case 19:
        fe(e, t, a), de(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, bu(t, e)));
        break;
      case 30:
        n & 512 && (St || l === null || ne(l, l.return)), n = vo(), i = Jn, u = (a & 335544064) === a, r = t.memoizedProps, Jn = u && ma(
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
          if (Hd(l)) {
            a = l;
            break;
          }
          l = l.return;
        }
        l = null;
        for (var n = t.return; n !== null; ) {
          if (Ar(n)) {
            var i = n.stateNode;
            l === null ? l = [i] : l.push(i);
          }
          if (Cr(n)) break;
          n = n.return;
        }
        var u = l;
        if (a == null) throw Error(o(160));
        switch (a.tag) {
          case 27:
            var r = a.stateNode, f = Dr(t);
            du(
              t,
              f,
              r,
              u
            );
            break;
          case 5:
            var p = a.stateNode;
            a.flags & 32 && (Al(p, ""), a.flags &= -33);
            var S = Dr(t);
            du(
              t,
              S,
              p,
              u
            );
            break;
          case 3:
          case 4:
            var E = a.stateNode.containerInfo, y = Dr(t);
            Rr(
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
  function Wd(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        Wd(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, mn = !0, e.reset(), mn = !1), t = t.sibling;
      }
  }
  function $l(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        Id(e, t), e = e.sibling;
    else Gd(e);
  }
  function Id(t, e) {
    var a = t.alternate;
    if (a === null) Hr(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (Lr = aa = !1, qd(), $l(e, t), !aa && !vu) {
            if (t = Pe, t !== null)
              for (var l = 0; l < t.length; l += 3) {
                a = t[l];
                var n = t[l + 1];
                V0(a, t[l + 2]), a = a.ownerDocument.documentElement, a !== null && a.animate(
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
            )), Lr = !0;
          }
          Pe = null;
          break;
        case 5:
          $l(e, t);
          break;
        case 4:
          l = aa, aa = !1, $l(e, t), aa && (vu = !0), aa = l;
          break;
        case 22:
          t.memoizedState === null && (a.memoizedState !== null ? Hr(t, !1) : $l(e, t));
          break;
        case 30:
          l = aa, n = qd(), aa = !1, $l(e, t), aa && (t.flags |= 4);
          var i = t.memoizedProps, u = t.stateNode;
          e = da(i, u), u = da(a.memoizedProps, u);
          var r = ma(i.default, i.update);
          r === "none" ? e = !1 : (i = a.memoizedState, a.memoizedState = null, a = t.child, ve = 0, e = Vr(
            t,
            a,
            e,
            u,
            r,
            i,
            !0
          ), ve !== (i === null ? 0 : i.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (an(
            t,
            t.memoizedProps.onUpdate
          ), Pe = n) : n !== null && (n.push.apply(n, Pe), Pe = n), aa = (t.flags & 32) !== 0 ? !0 : l;
          break;
        default:
          $l(e, t);
      }
  }
  function la(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        Xd(t, e.alternate, e), e = e.sibling;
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
          typeof n.componentWillUnmount == "function" && Dd(
            a,
            a.return,
            n
          ), La(
            a,
            l
          );
          break;
        case 27:
          (l & 2) !== 0 && W0(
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
                  xf(p[n], f);
            } catch (S) {
              Tt(l, l.return, S);
            }
          }
          r && u & 64 && Md(i), Ie(i, i.return);
          break;
        case 27:
          (a & 2) !== 0 && Ud(i);
        case 5:
          i.tag !== 5 && i.tag !== 27 || Rd(i), Xe(
            n,
            i,
            a
          ), r && l === null && u & 4 && Or(i), Ie(i, i.return);
          break;
        case 6:
          Rd(i);
          break;
        case 26:
          f = i.stateNode, i.memoizedState !== null || f === null || Ft || Es(
            li(f.ownerDocument),
            i.type,
            f
          ), Xe(
            n,
            i,
            a
          ), r && l === null && u & 4 && Or(i), Ie(i, i.return);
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
          ), r && u & 4 && Jd(n, i);
          break;
        case 13:
          Xe(
            n,
            i,
            a
          ), r && u & 4 && $d(n, i);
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
  function Xr(t, e) {
    var a = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== a && (t != null && t.refCount++, a != null && Dn(a));
  }
  function Zr(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Dn(t));
  }
  function qe(t, e, a, l) {
    var n = (a & 335544064) === a;
    if (e.subtreeFlags & (n ? 10262 : 10256))
      for (e = e.child; e !== null; )
        Pd(
          t,
          e,
          a,
          l
        ), e = e.sibling;
    else n && Ld(e);
  }
  function Pd(t, e, a, l) {
    var n = (a & 335544064) === a;
    n && e.alternate === null && e.return !== null && e.return.alternate !== null && gu(e);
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
        ), n && Lr && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), i & 2048 && (i = null, e.alternate !== null && (i = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== i && (e.refCount++, i != null && Dn(i)));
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
        u = e.stateNode, r = e.alternate, e.memoizedState !== null ? (n && r !== null && r.memoizedState === null && gu(r), u._visibility & 2 ? qe(
          t,
          e,
          a,
          l
        ) : $n(
          t,
          e
        )) : (n && r !== null && r.memoizedState !== null && gu(e), u._visibility & 2 ? qe(
          t,
          e,
          a,
          l
        ) : (u._visibility |= 2, Fl(
          t,
          e,
          a,
          l,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), i & 2048 && Xr(r, e);
        break;
      case 24:
        qe(
          t,
          e,
          a,
          l
        ), i & 2048 && Zr(e.alternate, e);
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
  function Fl(t, e, a, l, n) {
    for (n = n && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var i = t, u = e, r = a, f = l, p = u.flags;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Fl(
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
          u.memoizedState !== null ? S._visibility & 2 ? Fl(
            i,
            u,
            r,
            f,
            n
          ) : $n(
            i,
            u
          ) : (S._visibility |= 2, Fl(
            i,
            u,
            r,
            f,
            n
          )), n && p & 2048 && Xr(
            u.alternate,
            u
          );
          break;
        case 24:
          Fl(
            i,
            u,
            r,
            f,
            n
          ), n && p & 2048 && Zr(u.alternate, u);
          break;
        default:
          Fl(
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
            $n(a, l), n & 2048 && Xr(
              l.alternate,
              l
            );
            break;
          case 24:
            $n(a, l), n & 2048 && Zr(l.alternate, l);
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
        t0(
          t,
          e,
          a
        ), t = t.sibling;
  }
  function t0(t, e, a) {
    switch (t.tag) {
      case 26:
        pl(
          t,
          e,
          a
        ), t.flags & bl && (t.memoizedState !== null ? Kg(
          a,
          Qe,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && cm(a, t)));
        break;
      case 5:
        pl(
          t,
          e,
          a
        ), t.flags & bl && (t = t.stateNode, (e & 335544128) === e && cm(a, t));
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
  function e0(t) {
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
          Wt = l, l0(
            l,
            t
          );
        }
      e0(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        a0(t), t = t.sibling;
  }
  function a0(t) {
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
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, pu(t)) : Fn(t);
        break;
      default:
        Fn(t);
    }
  }
  function pu(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var a = 0; a < e.length; a++) {
          var l = e[a];
          Wt = l, l0(
            l,
            t
          );
        }
      e0(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          Ya(8, e, e.return), pu(e);
          break;
        case 22:
          a = e.stateNode, a._visibility & 2 && (a._visibility &= -3, pu(e));
          break;
        default:
          pu(e);
      }
      t = t.sibling;
    }
  }
  function l0(t, e) {
    for (; Wt !== null; ) {
      var a = Wt;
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
      if (l = a.child, l !== null) l.return = a, Wt = l;
      else
        t: for (a = t; Wt !== null; ) {
          l = Wt;
          var n = l.sibling, i = l.return;
          if (kd(l), l === a) {
            Wt = null;
            break t;
          }
          if (n !== null) {
            n.return = i, Wt = n;
            break t;
          }
          Wt = i;
        }
    }
  }
  var G1 = {
    getCacheForType: function(t) {
      var e = ee(Gt), a = e.data.get(t);
      return a === void 0 && (a = t(), e.data.set(t, a)), a;
    },
    cacheSignal: function() {
      return ee(Gt).controller.signal;
    }
  }, Q1 = typeof WeakMap == "function" ? WeakMap : Map, wt = 0, At = null, rt = null, ot = 0, _t = 0, je = null, Ga = !1, Wl = !1, kr = !1, Sa = 0, Yt = 0, Qa = 0, xl = 0, xu = 0, Ce = 0, Il = 0, Wn = null, be = null, Kr = !1, wu = 0, n0 = 0, Su = 1 / 0, Nu = null, Xa = null, qt = 0, Ze = null, wl = null, na = 0, Jr = 0, $r = null, i0 = null, Pl = null, tn = null, en = null, In = 0, _u = null;
  function Ae() {
    return (wt & 2) !== 0 && ot !== 0 ? ot & -ot : Y.T !== null ? is() : uo();
  }
  function u0() {
    if (Ce === 0)
      if ((ot & 536870912) === 0 || it) {
        var t = bi;
        bi <<= 1, (bi & 3932160) === 0 && (bi = 262144), Ce = t;
      } else Ce = 536870912;
    return t = ae.current, t !== null && (t.flags |= 32), Ce;
  }
  function an(t, e) {
    if (e != null) {
      var a = t.stateNode, l = a.ref;
      l === null && (l = a.ref = Y0(
        da(t.memoizedProps, a)
      )), tn === null && (tn = []), tn.push(e.bind(null, l));
    }
  }
  function pe(t, e, a) {
    (t === At && (_t === 2 || _t === 9) || t.cancelPendingCommit !== null) && (ln(t, 0), Za(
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
  function c0(t, e, a) {
    if ((wt & 6) !== 0) throw Error(o(327));
    var l = !a && (e & 127) === 0 && (e & t.expiredLanes) === 0 || bn(t, e), n = l ? k1(t, e) : Wr(t, e, !0), i = l;
    do {
      if (n === 0) {
        Wl && !l && Za(t, e, 0, !1);
        break;
      } else {
        if (a = t.current.alternate, i && !X1(a)) {
          n = Wr(t, e, !1), i = !1;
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
              if (f && (ln(r, u).flags |= 256), u = Wr(
                r,
                u,
                !1
              ), u !== 2 && u !== 6) {
                if (kr && !f) {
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
          ln(t, 0), Za(t, e, 0, !0);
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
          if ((e & 62914560) === e && (n = wu + 300 - we(), 10 < n)) {
            if (Za(
              l,
              e,
              Ce,
              !Ga
            ), xi(l, 0, !0) !== 0) break t;
            na = e, l.timeoutHandle = vs(
              r0.bind(
                null,
                l,
                a,
                be,
                Nu,
                Kr,
                e,
                Ce,
                xl,
                Il,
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
          r0(
            l,
            a,
            be,
            Nu,
            Kr,
            e,
            Ce,
            xl,
            Il,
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
  function r0(t, e, a, l, n, i, u, r, f, p, S, E, y, w) {
    t.timeoutHandle = -1;
    var H = e.subtreeFlags, V = (i & 335544064) === i;
    if (E = null, (V || H & 8192 || (H & 16785408) === 16785408) && (E = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: $e
    }, Ee = null, t0(
      e,
      i,
      E
    ), V && (H = E, V = t.containerInfo, V = (V.nodeType === 9 ? V : V.ownerDocument).__reactViewTransition, V != null && (H.count++, H.waitingForViewTransition = !0, H = ui.bind(H), V.finished.then(H, H))), H = (i & 62914560) === i ? wu - we() : (i & 4194048) === i ? n0 - we() : 0, H = Jg(
      E,
      H
    ), H !== null)) {
      na = i, t.cancelPendingCommit = H(
        v0.bind(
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
    v0(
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
  function X1(t) {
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
    e = eo(t, e), e &= ~xu, e &= ~xl, t.suspendedLanes |= e, t.pingedLanes &= ~e, l && (t.warmLanes |= e), l = t.expirationTimes;
    for (var n = e; 0 < n; ) {
      var i = 31 - Ne(n), u = 1 << i;
      l[i] = -1, n &= ~u;
    }
    a !== 0 && lo(t, a, e);
  }
  function Tu() {
    return (wt & 6) === 0 ? (Pn(0), !1) : !0;
  }
  function Fr() {
    if (rt !== null) {
      if (_t === 0)
        var t = rt.return;
      else
        t = rt, va = rl = null, nr(t), Ql = null, Un = 0, t = rt;
      for (; t !== null; )
        Od(t.alternate, t), t = t.return;
      rt = null;
    }
  }
  function ln(t, e) {
    var a = t.timeoutHandle;
    return a !== -1 && (t.timeoutHandle = -1, hg(a)), a = t.cancelPendingCommit, a !== null && (t.cancelPendingCommit = null, a()), na = 0, Fr(), At = t, rt = a = ha(t.current, null), ot = e, _t = 0, je = null, Ga = !1, Wl = bn(t, e), kr = !1, Il = Ce = xu = xl = Qa = Yt = 0, be = Wn = null, Kr = !1, Sa = eo(t, e), Di(), a;
  }
  function s0(t, e) {
    et = null, Y.H = nu, e === Gl || e === Xi ? (e = vf(), _t = 3) : e === Zc ? (e = vf(), _t = 4) : _t = e === pr ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, je = e, rt === null && (Yt = 1, iu(
      t,
      Re(e, t.current)
    ));
  }
  function o0() {
    var t = ae.current;
    return t === null ? !0 : (ot & 4194048) === ot ? ce === null : (ot & 62914560) === ot || (ot & 536870912) !== 0 ? t === ce : !1;
  }
  function f0() {
    var t = Y.H;
    return Y.H = nu, t === null ? nu : t;
  }
  function d0() {
    var t = Y.A;
    return Y.A = G1, t;
  }
  function zu() {
    Yt = 4, Ga || (ot & 4194048) !== ot && ae.current !== null || (Wl = !0), (Qa & 134217727) === 0 && (xl & 134217727) === 0 || At === null || Za(
      At,
      ot,
      Ce,
      !1
    );
  }
  function Wr(t, e, a) {
    var l = wt;
    wt |= 2;
    var n = f0(), i = d0();
    (At !== t || ot !== e) && (Nu = null, ln(t, e)), e = !1;
    var u = Yt;
    t: do
      try {
        if (_t !== 0 && rt !== null) {
          var r = rt, f = je;
          switch (_t) {
            case 8:
              Fr(), u = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              ae.current === null && (e = !0);
              var p = _t;
              if (_t = 0, je = null, nn(t, r, f, p), a && Wl) {
                u = 0;
                break t;
              }
              break;
            default:
              p = _t, _t = 0, je = null, nn(t, r, f, p);
          }
        }
        Z1(), u = Yt;
        break;
      } catch (S) {
        s0(t, S);
      }
    while (!0);
    return e && t.shellSuspendCounter++, va = rl = null, wt = l, Y.H = n, Y.A = i, rt === null && (At = null, ot = 0, Di()), u;
  }
  function Z1() {
    for (; rt !== null; ) m0(rt);
  }
  function k1(t, e) {
    var a = wt;
    wt |= 2;
    var l = f0(), n = d0();
    At !== t || ot !== e ? (Nu = null, Su = we() + 500, ln(t, e)) : Wl = bn(
      t,
      e
    );
    t: do
      try {
        if (_t !== 0 && rt !== null) {
          e = rt;
          var i = je;
          e: switch (_t) {
            case 1:
              _t = 0, je = null, nn(t, e, i, 1);
              break;
            case 2:
            case 9:
              if (hf(i)) {
                _t = 0, je = null, h0(e);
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
              hf(i) ? (_t = 0, je = null, h0(e)) : (_t = 0, je = null, nn(t, e, i, 7));
              break;
            case 5:
              var u = null;
              switch (rt.tag) {
                case 26:
                  u = rt.memoizedState;
                case 5:
                case 27:
                  var r = rt;
                  if (u ? im(u) : r.stateNode.complete) {
                    _t = 0, je = null;
                    var f = r.sibling;
                    if (f !== null) rt = f;
                    else {
                      var p = r.return;
                      p !== null ? (rt = p, Eu(p)) : rt = null;
                    }
                    break e;
                  }
              }
              _t = 0, je = null, nn(t, e, i, 5);
              break;
            case 6:
              _t = 0, je = null, nn(t, e, i, 6);
              break;
            case 8:
              Fr(), Yt = 6;
              break t;
            default:
              throw Error(o(462));
          }
        }
        K1();
        break;
      } catch (S) {
        s0(t, S);
      }
    while (!0);
    return va = rl = null, Y.H = l, Y.A = n, wt = a, rt !== null ? 0 : (At = null, ot = 0, Di(), Yt);
  }
  function K1() {
    for (; rt !== null && !oh(); )
      m0(rt);
  }
  function m0(t) {
    var e = Cd(t.alternate, t, Sa);
    t.memoizedProps = t.pendingProps, e === null ? Eu(t) : rt = e;
  }
  function h0(t) {
    var e = t, a = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Sd(
          a,
          e,
          e.pendingProps,
          e.type,
          void 0,
          ot
        );
        break;
      case 11:
        e = Sd(
          a,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          ot
        );
        break;
      case 5:
        nr(e);
        var l = e;
        l === $t && (it ? (Vi(l), l.tag === 5 && l.stateNode != null && (Dt = l.stateNode)) : (Vi(l), it = !0));
      default:
        Od(a, e), e = rt = af(e, Sa), e = Cd(a, e, Sa);
    }
    t.memoizedProps = t.pendingProps, e === null ? Eu(t) : rt = e;
  }
  function nn(t, e, a, l) {
    va = rl = null, nr(e), Ql = null, Un = 0;
    var n = e.return;
    try {
      if (R1(
        t,
        n,
        e,
        a,
        ot
      )) {
        Yt = 1, iu(
          t,
          Re(a, t.current)
        ), rt = null;
        return;
      }
    } catch (i) {
      if (n !== null) throw rt = n, i;
      Yt = 1, iu(
        t,
        Re(a, t.current)
      ), rt = null;
      return;
    }
    e.flags & 32768 ? (it || l === 1 ? t = !0 : Wl || (ot & 536870912) !== 0 ? t = !1 : (Ga = t = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = ae.current, l !== null && l.tag === 13 && (l.flags |= 16384))), g0(e, t)) : Eu(e);
  }
  function Eu(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        g0(
          e,
          Ga
        );
        return;
      }
      t = e.return;
      var a = q1(
        e.alternate,
        e,
        Sa
      );
      if (a !== null) {
        rt = a;
        return;
      }
      if (e = e.sibling, e !== null) {
        rt = e;
        return;
      }
      rt = e = t;
    } while (e !== null);
    Yt === 0 && (Yt = 5);
  }
  function g0(t, e) {
    do {
      var a = V1(t.alternate, t);
      if (a !== null) {
        a.flags &= 32767, rt = a;
        return;
      }
      if (a = t.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !e && (t = t.sibling, t !== null)) {
        rt = t;
        return;
      }
      rt = t = a;
    } while (t !== null);
    Yt = 6, rt = null;
  }
  function v0(t, e, a, l, n, i, u, r, f, p, S, E) {
    t.cancelPendingCommit = null;
    do
      ju();
    while (qt !== 0);
    if ((wt & 6) !== 0) throw Error(o(327));
    if (e !== null) {
      if (e === t.current) throw Error(o(177));
      t === At && (rt = At = null, ot = 0), wl = e, Ze = t, na = a, $r = n, i0 = l, J1(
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
  function J1(t, e, a, l, n, i, u) {
    var r = e.lanes | e.childLanes;
    if (Jr = r, r |= Mc, xh(
      t,
      a,
      r,
      l,
      n,
      i
    ), tn = null, (a & 335544064) === a ? (en = S1(t), l = 10262) : (en = null, l = 10256), (e.subtreeFlags & l) !== 0 || (e.flags & l) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, tg(vi, function() {
      return es(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), mu = !1, l = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || l) {
      l = Y.T, Y.T = null, n = W.p, W.p = 2, i = wt, wt |= 4;
      try {
        Y1(t, e, a);
      } finally {
        wt = i, W.p = n, Y.T = l;
      }
    }
    qt = 1, mu ? Pl = xg(
      u,
      t.containerInfo,
      en,
      Ir,
      Pr,
      F1,
      ts,
      es,
      $1
    ) : (Ir(), Pr(), ts());
  }
  function $1(t) {
    if (qt !== 0) {
      var e = Ze.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function F1() {
    qt === 3 && (qt = 0, Id(wl, Ze), qt = 4);
  }
  function Ir() {
    if (qt === 1) {
      qt = 0;
      var t = Ze, e = wl, a = na, l = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || l) {
        l = Y.T, Y.T = null;
        var n = W.p;
        W.p = 2;
        var i = wt;
        wt |= 4;
        try {
          Jn = vu = !1, Fd(e, t, a), a = ms;
          var u = ko(t.containerInfo), r = a.focusedElem, f = a.selectionRange;
          if (u !== r && r && r.ownerDocument && Zo(
            r.ownerDocument.documentElement,
            r
          )) {
            if (f !== null && Ec(r)) {
              var p = f.start, S = f.end;
              if (S === void 0 && (S = p), "selectionStart" in r)
                r.selectionStart = p, r.selectionEnd = Math.min(
                  S,
                  r.value.length
                );
              else {
                var E = r.ownerDocument || document, y = E && E.defaultView || window;
                if (y.getSelection) {
                  var w = y.getSelection(), H = r.textContent.length, V = Math.min(f.start, H), at = f.end === void 0 ? V : Math.min(f.end, H);
                  !w.extend && V > at && (u = at, at = V, V = u);
                  var b = Xo(
                    r,
                    V
                  ), h = Xo(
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
          mn = !!ds, ms = ds = null;
        } finally {
          wt = i, W.p = n, Y.T = l;
        }
      }
      t.current = e, qt = 2;
    }
  }
  function Pr() {
    if (qt === 2) {
      qt = 0;
      var t = Ze, e = wl, a = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || a) {
        a = Y.T, Y.T = null;
        var l = W.p;
        W.p = 2;
        var n = wt;
        wt |= 4;
        try {
          Xd(t, e.alternate, e);
        } finally {
          wt = n, W.p = l, Y.T = a;
        }
      }
      qt = 3;
    }
  }
  function ts() {
    if (qt === 4 || qt === 3) {
      qt = 0;
      var t = Pl;
      Pl = null, fh();
      var e = Ze, a = wl, l = na, n = i0, i = (l & 335544064) === l ? 10262 : 10256;
      if ((a.subtreeFlags & i) !== 0 || (a.flags & i) !== 0 ? qt = 5 : (qt = 0, wl = Ze = null, y0(e, e.pendingLanes)), i = e.pendingLanes, i === 0 && (Xa = null), sc(l), a = a.stateNode, Se && typeof Se.onCommitFiberRoot == "function")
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
        a = Y.T, i = W.p, W.p = 2, Y.T = null;
        try {
          for (var u = e.onRecoverableError, r = 0; r < n.length; r++) {
            var f = n[r];
            u(f.value, {
              componentStack: f.stack
            });
          }
        } finally {
          Y.T = a, W.p = i;
        }
      }
      if (n = tn, u = en, en = null, n !== null && (tn = null, u === null && (u = []), t !== null))
        for (f = 0; f < n.length; f++)
          a = (0, n[f])(
            u
          ), a !== void 0 && t.finished.finally(a);
      (na & 3) !== 0 && ju(), ia(e), i = e.pendingLanes, (l & 261930) !== 0 && (i & 42) !== 0 ? e === _u ? In++ : (In = 0, _u = e) : (In = 0, _u = null), Pn(0);
    }
  }
  function y0(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Dn(e)));
  }
  function ju() {
    return Pl !== null && (Pl.skipTransition(), Pl = null), Ir(), Pr(), ts(), es();
  }
  function es() {
    if (qt !== 5) return !1;
    var t = Ze, e = Jr;
    Jr = 0;
    var a = sc(na), l = Y.T, n = W.p;
    try {
      W.p = 32 > a ? 32 : a, Y.T = null, a = $r, $r = null;
      var i = Ze, u = na;
      if (qt = 0, wl = Ze = null, na = 0, (wt & 6) !== 0) throw Error(o(331));
      var r = wt;
      if (wt |= 4, a0(i.current), Pd(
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
      W.p = n, Y.T = l, y0(t, e);
    }
  }
  function b0(t, e, a) {
    e = Re(a, e), e = br(t.stateNode, e, 2), t = Ua(t, e, 2), t !== null && (pn(t, 2), ia(t));
  }
  function Tt(t, e, a) {
    if (t.tag === 3)
      b0(t, t, a);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          b0(
            e,
            t,
            a
          );
          break;
        } else if (e.tag === 1) {
          var l = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Xa === null || !Xa.has(l))) {
            t = Re(a, t), a = hd(2), l = Ua(e, a, 2), l !== null && (gd(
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
  function as(t, e, a) {
    var l = t.pingCache;
    if (l === null) {
      l = t.pingCache = new Q1();
      var n = /* @__PURE__ */ new Set();
      l.set(e, n);
    } else
      n = l.get(e), n === void 0 && (n = /* @__PURE__ */ new Set(), l.set(e, n));
    n.has(a) || (kr = !0, n.add(a), t = W1.bind(null, t, e, a), e.then(t, t));
  }
  function W1(t, e, a) {
    var l = t.pingCache;
    l !== null && l.delete(e), t.pingedLanes |= t.suspendedLanes & a, t.warmLanes &= ~a, At === t && (ot & a) === a && ((Yt === 4 || Yt === 3 && (ot & 62914560) === ot && 300 > we() - wu) && (wt & 2) === 0 ? ln(t, 0) : xu |= a, Il === ot && (Il = 0)), ia(t);
  }
  function p0(t, e) {
    e === 0 && (e = ao()), t = il(t, e), t !== null && (pn(t, e), ia(t));
  }
  function I1(t) {
    var e = t.memoizedState, a = 0;
    e !== null && (a = e.retryLane), p0(t, a);
  }
  function P1(t, e) {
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
    l !== null && l.delete(e), p0(t, a);
  }
  function tg(t, e) {
    return ic(t, e);
  }
  var un = null, cn = null, ls = !1, Cu = !1, ns = !1, ka = 0;
  function ia(t) {
    t !== cn && t.next === null && (cn === null ? un = cn = t : cn = cn.next = t), Cu = !0, ls || (ls = !0, ag());
  }
  function Pn(t, e) {
    if (!ns && Cu) {
      ns = !0;
      do
        for (var a = !1, l = un; l !== null; ) {
          if (t !== 0) {
            var n = l.pendingLanes;
            if (n === 0) var i = 0;
            else {
              var u = l.suspendedLanes, r = l.pingedLanes;
              i = (1 << 31 - Ne(42 | t) + 1) - 1, i &= n & ~(u & ~r), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (a = !0, N0(l, i));
          } else
            i = ot, i = xi(
              l,
              l === At ? i : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (i & 3) === 0 || bn(l, i) || (a = !0, N0(l, i));
          l = l.next;
        }
      while (a);
      ns = !1;
    }
  }
  function eg() {
    x0();
  }
  function x0() {
    Cu = ls = !1;
    var t = 0;
    ka !== 0 && mg() && (t = ka);
    for (var e = we(), a = null, l = un; l !== null; ) {
      var n = l.next, i = w0(l, e);
      i === 0 ? (l.next = null, a === null ? un = n : a.next = n, n === null && (cn = a)) : (a = l, (t !== 0 || (i & 3) !== 0) && (Cu = !0)), l = n;
    }
    qt !== 0 && qt !== 5 || Pn(t), ka !== 0 && (ka = 0);
  }
  function w0(t, e) {
    for (var a = t.suspendedLanes, l = t.pingedLanes, n = t.expirationTimes, i = t.pendingLanes & -62914561; 0 < i; ) {
      var u = 31 - Ne(i), r = 1 << u, f = n[u];
      f === -1 ? ((r & a) === 0 || (r & l) !== 0) && (n[u] = ph(r, e)) : f <= e && (t.expiredLanes |= r), i &= ~r;
    }
    if (e = At, a = ot, a = xi(
      t,
      t === e ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), l = t.callbackNode, a === 0 || t === e && (_t === 2 || _t === 9) || t.cancelPendingCommit !== null)
      return l !== null && l !== null && uc(l), t.callbackNode = null, t.callbackPriority = 0;
    if ((a & 3) === 0 || bn(t, a)) {
      if (e = a & -a, e === t.callbackPriority) return e;
      switch (l !== null && uc(l), sc(a)) {
        case 2:
        case 8:
          a = Ps;
          break;
        case 32:
          a = vi;
          break;
        case 268435456:
          a = to;
          break;
        default:
          a = vi;
      }
      return l = S0.bind(null, t), a = ic(a, l), t.callbackPriority = e, t.callbackNode = a, e;
    }
    return l !== null && l !== null && uc(l), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function S0(t, e) {
    if (qt !== 0 && qt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var a = t.callbackNode;
    if (ju() && t.callbackNode !== a)
      return null;
    var l = ot;
    return l = xi(
      t,
      t === At ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), l === 0 ? null : (c0(t, l, e), w0(t, we()), t.callbackNode != null && t.callbackNode === a ? S0.bind(null, t) : null);
  }
  function N0(t, e) {
    if (ju()) return null;
    c0(t, e, !0);
  }
  function ag() {
    gg(function() {
      (wt & 6) !== 0 ? ic(
        Is,
        eg
      ) : x0();
    });
  }
  function is() {
    if (ka === 0) {
      var t = fl;
      t === 0 && (t = yi, yi <<= 1, (yi & 261888) === 0 && (yi = 256)), ka = t;
    }
    return ka;
  }
  function _0(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Ti(t);
  }
  function lg(t, e, a, l, n) {
    if (e === "submit" && a && a.stateNode === n) {
      var i = _0(
        (n[he] || null).action
      ), u = l.submitter;
      u && (e = (e = u[he] || null) ? _0(e.formAction) : u.getAttribute("formAction"), e !== null && (i = e, u = null));
      var r = new Ci(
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
                  mr(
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
                typeof i == "function" && (r.preventDefault(), f = new FormData(n, u), mr(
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
  for (var us = 0; us < Oc.length; us++) {
    var cs = Oc[us], ng = cs.toLowerCase(), ig = cs[0].toUpperCase() + cs.slice(1);
    Le(
      ng,
      "on" + ig
    );
  }
  Le($o, "onAnimationEnd"), Le(Fo, "onAnimationIteration"), Le(Wo, "onAnimationStart"), Le("dblclick", "onDoubleClick"), Le("focusin", "onFocus"), Le("focusout", "onBlur"), Le(h1, "onTransitionRun"), Le(g1, "onTransitionStart"), Le(v1, "onTransitionCancel"), Le(Io, "onTransitionEnd"), jl("onMouseEnter", ["mouseout", "mouseover"]), jl("onMouseLeave", ["mouseout", "mouseover"]), jl("onPointerEnter", ["pointerout", "pointerover"]), jl("onPointerLeave", ["pointerout", "pointerover"]), al(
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
  ), ug = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ti)
  );
  function T0(t, e) {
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
              Mi(S);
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
              Mi(S);
            }
            n.currentTarget = null, i = f;
          }
      }
    }
  }
  function st(t, e) {
    var a = e[ro];
    a === void 0 && (a = e[ro] = /* @__PURE__ */ new Set());
    var l = t + "__bubble";
    a.has(l) || (z0(e, t, 2, !1), a.add(l));
  }
  function rs(t, e, a) {
    var l = 0;
    e && (l |= 4), z0(
      a,
      t,
      l,
      e
    );
  }
  var Au = "_reactListening" + Math.random().toString(36).slice(2);
  function ss(t) {
    if (!t[Au]) {
      t[Au] = !0, fo.forEach(function(a) {
        a !== "selectionchange" && (ug.has(a) || rs(a, !1, t), rs(a, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Au] || (e[Au] = !0, rs("selectionchange", !1, e));
    }
  }
  function z0(t, e, a, l) {
    switch (gm(e)) {
      case 2:
        var n = Ig;
        break;
      case 8:
        n = Pg;
        break;
      default:
        n = Cs;
    }
    a = n.bind(
      null,
      e,
      a,
      t
    ), n = void 0, !yc || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (n = !0), l ? n !== void 0 ? t.addEventListener(e, a, {
      capture: !0,
      passive: n
    }) : t.addEventListener(e, a, !0) : n !== void 0 ? t.addEventListener(e, a, {
      passive: n
    }) : t.addEventListener(e, a, !1);
  }
  function os(t, e, a, l, n) {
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
    To(function() {
      var p = i, S = gc(a), E = [];
      t: {
        var y = Po.get(t);
        if (y !== void 0) {
          var w = Ci, H = t;
          switch (t) {
            case "keypress":
              if (Ei(a) === 0) break t;
            case "keydown":
            case "keyup":
              w = Xh;
              break;
            case "focusin":
              H = "focus", w = wc;
              break;
            case "focusout":
              H = "blur", w = wc;
              break;
            case "beforeblur":
            case "afterblur":
              w = wc;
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
              w = jo;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              w = Mh;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              w = $h;
              break;
            case $o:
            case Fo:
            case Wo:
              w = Hh;
              break;
            case Io:
              w = Wh;
              break;
            case "scroll":
            case "scrollend":
              w = Ah;
              break;
            case "wheel":
              w = Ph;
              break;
            case "copy":
            case "cut":
            case "paste":
              w = Bh;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              w = Ao;
              break;
            case "submit":
              w = Kh;
              break;
            case "toggle":
            case "beforetoggle":
              w = e1;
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
            H,
            null,
            a,
            S
          ), E.push({ event: y, listeners: V }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (w = t === "mouseover" || t === "pointerover", y = t === "mouseout" || t === "pointerout", w && a !== hc && (H = a.relatedTarget || a.fromElement) && (el(H) || H[Tl]))
            break t;
          (y || w) && (H = S.window === S ? S : (w = S.ownerDocument) ? w.defaultView || w.parentWindow : window, y ? (w = a.relatedTarget || a.toElement, y = p, w = w ? el(w) : null, w !== null && (at = _(w), V = w.tag, w !== at || V !== 5 && V !== 27 && V !== 6) && (w = null)) : (y = null, w = p), y !== w && (V = jo, z = "onMouseLeave", b = "onMouseEnter", h = "mouse", (t === "pointerout" || t === "pointerover") && (V = Ao, z = "onPointerLeave", b = "onPointerEnter", h = "pointer"), at = y == null ? H : wn(y), x = w == null ? H : wn(w), H = new V(
            z,
            h + "leave",
            y,
            a,
            S
          ), H.target = at, H.relatedTarget = x, z = null, el(S) === p && (V = new V(
            b,
            h + "enter",
            w,
            a,
            S
          ), V.target = x, V.relatedTarget = at, z = V), at = z, V = y && w ? Ht(
            y,
            w,
            cg
          ) : null, y !== null && E0(
            E,
            H,
            y,
            V,
            !1
          ), w !== null && at !== null && E0(
            E,
            at,
            w,
            V,
            !0
          )));
        }
        t: {
          if (y = p ? wn(p) : window, w = y.nodeName && y.nodeName.toLowerCase(), w === "select" || w === "input" && y.type === "file")
            var q = qo;
          else if (Uo(y))
            if (Vo)
              q = f1;
            else {
              q = s1;
              var ft = r1;
            }
          else
            w = y.nodeName, !w || w.toLowerCase() !== "input" || y.type !== "checkbox" && y.type !== "radio" ? p && mc(p.elementType) && (q = qo) : q = o1;
          if (q && (q = q(t, p))) {
            Bo(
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
            (Uo(ft) || ft.contentEditable === "true") && (Rl = ft, jc = p, An = null);
            break;
          case "focusout":
            An = jc = Rl = null;
            break;
          case "mousedown":
            Cc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Cc = !1, Ko(E, a, S);
            break;
          case "selectionchange":
            if (m1) break;
          case "keydown":
          case "keyup":
            Ko(E, a, S);
        }
        var L;
        if (Nc)
          t: {
            switch (t) {
              case "compositionstart":
                var K = "onCompositionStart";
                break t;
              case "compositionend":
                K = "onCompositionEnd";
                break t;
              case "compositionupdate":
                K = "onCompositionUpdate";
                break t;
            }
            K = void 0;
          }
        else
          Dl ? Ro(t, a) && (K = "onCompositionEnd") : t === "keydown" && a.keyCode === 229 && (K = "onCompositionStart");
        K && (Oo && a.locale !== "ko" && (Dl || K !== "onCompositionStart" ? K === "onCompositionEnd" && Dl && (L = zo()) : (Ea = S, bc = "value" in Ea ? Ea.value : Ea.textContent, Dl = !0)), ft = Ou(p, K), 0 < ft.length && (K = new Co(
          K,
          t,
          null,
          a,
          S
        ), E.push({ event: K, listeners: ft }), L ? K.data = L : (L = Ho(a), L !== null && (K.data = L)))), (L = l1 ? n1(t, a) : i1(t, a)) && (K = Ou(p, "onBeforeInput"), 0 < K.length && (ft = new Co(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          S
        ), E.push({
          event: ft,
          listeners: K
        }), ft.data = L)), lg(
          E,
          t,
          p,
          a,
          S
        );
      }
      T0(E, e);
    });
  }
  function ei(t, e, a) {
    return {
      instance: t,
      listener: e,
      currentTarget: a
    };
  }
  function Ou(t, e) {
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
  function cg(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function E0(t, e, a, l, n) {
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
  var rg = /\r\n?/g, sg = /\u0000|\uFFFD/g;
  function j0(t) {
    return (typeof t == "string" ? t : "" + t).replace(rg, `
`).replace(sg, "");
  }
  function C0(t, e) {
    return e = j0(e), j0(t) === e;
  }
  function zt(t, e, a, l, n, i) {
    switch (a) {
      case "children":
        if (typeof l == "string")
          e === "body" || e === "textarea" && l === "" || Al(t, l);
        else if (typeof l == "number" || typeof l == "bigint")
          e !== "body" && Al(t, "" + l);
        else return;
        break;
      case "className":
        _i(t, "class", l);
        break;
      case "tabIndex":
        _i(t, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        _i(t, a, l);
        break;
      case "style":
        No(t, l, i);
        return;
      case "data":
        if (e !== "object") {
          _i(t, "data", l);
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
        l = Ti(l), t.setAttribute(a, l);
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
        l = Ti(l), t.setAttribute(a, l);
        break;
      case "onClick":
        l != null && (t.onclick = $e);
        return;
      case "onScroll":
        l != null && st("scroll", t);
        return;
      case "onScrollEnd":
        l != null && st("scrollend", t);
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
        a = Ti(l), t.setAttributeNS(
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
        st("beforetoggle", t), st("toggle", t), Ni(t, "popover", l);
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
        Ni(t, "is", l);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N")
          a = jh.get(a) || a, Ni(t, a, l);
        else return;
    }
    pt = !0;
  }
  function fs(t, e, a, l, n, i) {
    switch (a) {
      case "style":
        No(t, l, i);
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
        if (typeof l == "string") Al(t, l);
        else if (typeof l == "number" || typeof l == "bigint")
          Al(t, "" + l);
        else return;
        break;
      case "onScroll":
        l != null && st("scroll", t);
        return;
      case "onScrollEnd":
        l != null && st("scrollend", t);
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
        if (!mo.hasOwnProperty(a))
          t: {
            if (a[0] === "o" && a[1] === "n" && (n = a.endsWith("Capture"), i = a.slice(2, n ? a.length - 7 : void 0), e = t[he] || null, e = e != null ? e[a] : null, typeof e == "function" && t.removeEventListener(i, e, n), typeof l == "function")) {
              typeof e != "function" && e !== null && (a in t ? t[a] = null : t.hasAttribute(a) && t.removeAttribute(a)), t.addEventListener(i, l, n);
              break t;
            }
            pt = !0, a in t ? t[a] = l : l === !0 ? t.setAttribute(a, "") : Ni(t, a, l);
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
        st("error", t), st("load", t);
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
        st("invalid", t);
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
        po(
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
        st("invalid", t), l = u = i = null;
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
        e = i, a = u, t.multiple = !!l, e != null ? Cl(t, !!l, e, !1) : a != null && Cl(t, !!l, a, !0);
        return;
      case "textarea":
        st("invalid", t), i = n = l = null;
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
        wo(t, l, n, i);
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
        st("beforetoggle", t), st("toggle", t), st("cancel", t), st("close", t);
        break;
      case "iframe":
      case "object":
        st("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < ti.length; l++)
          st(ti[l], t);
        break;
      case "image":
        st("error", t), st("load", t);
        break;
      case "details":
        st("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        st("error", t), st("load", t);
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
        if (mc(e)) {
          for (S in a)
            a.hasOwnProperty(S) && (l = a[S], l !== void 0 && fs(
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
  var og = {};
  function fg(t, e, a, l) {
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
        fc(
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
        e = r, a = u, l = w, y != null ? Cl(t, !!a, y, !1) : !!l != !!a && (e != null ? Cl(t, !!a, e, !0) : Cl(t, !!a, a ? [] : "", !1));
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
        xo(t, y, w);
        return;
      case "option":
        for (var H in a)
          if (y = a[H], a.hasOwnProperty(H) && y != null && !l.hasOwnProperty(H))
            switch (H) {
              case "selected":
                t.selected = !1;
                break;
              default:
                zt(
                  t,
                  e,
                  H,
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
        if (mc(e)) {
          for (var at in a)
            y = a[at], a.hasOwnProperty(at) && y !== void 0 && !l.hasOwnProperty(at) && fs(
              t,
              e,
              at,
              void 0,
              l,
              y
            );
          for (S in l)
            y = l[S], w = a[S], !l.hasOwnProperty(S) || y === w || y === void 0 && w === void 0 || fs(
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
  function A0(t) {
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
  function dg() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, a = performance.getEntriesByType("resource"), l = 0; l < a.length; l++) {
        var n = a[l], i = n.transferSize, u = n.initiatorType, r = n.duration;
        if (i && r && A0(u)) {
          for (u = 0, r = n.responseEnd, l += 1; l < a.length; l++) {
            var f = a[l], p = f.startTime;
            if (p > r) break;
            var S = f.transferSize, E = f.initiatorType;
            S && A0(E) && (f = f.responseEnd, u += S * (f < r ? 1 : (r - p) / (f - p)));
          }
          if (--l, e += 8 * (i + u) / (n.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var ds = null, ms = null;
  function ai(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function O0(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function M0(t, e) {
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
  function D0(t, e, a, l) {
    return a = ai(
      a
    ).createElement(t), a[te] = l, a[he] = e, ie(a, t, e), Jt(a), a;
  }
  function hs(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var gs = null;
  function mg() {
    var t = window.event;
    return t && t.type === "popstate" ? t === gs ? !1 : (gs = t, !0) : (gs = null, !1);
  }
  var vs = typeof setTimeout == "function" ? setTimeout : void 0, hg = typeof clearTimeout == "function" ? clearTimeout : void 0, R0 = typeof Promise == "function" ? Promise : void 0, H0 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : vs, gg = typeof queueMicrotask == "function" ? queueMicrotask : typeof R0 < "u" ? function(t) {
    return R0.resolve(null).then(t).catch(vg);
  } : vs;
  function vg(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Ka(t) {
    return t === "head";
  }
  function U0(t, e) {
    var a = e, l = 0;
    do {
      var n = a.nextSibling;
      if (t.removeChild(a), n && n.nodeType === 8)
        if (a = n.data, a === "/$" || a === "/&") {
          if (l === 0) {
            t.removeChild(n), hn(e);
            return;
          }
          l--;
        } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
          l++;
        else if (a === "html")
          _s(
            t.ownerDocument.documentElement
          );
        else if (a === "head") {
          a = t.ownerDocument.head, _s(a);
          for (var i = a.firstChild; i; ) {
            var u = i.nextSibling, r = i.nodeName;
            i[xn] || r === "SCRIPT" || r === "STYLE" || r === "LINK" && i.rel.toLowerCase() === "stylesheet" || a.removeChild(i), i = u;
          }
        } else
          a === "body" && _s(t.ownerDocument.body);
      a = n;
    } while (a);
    hn(e);
  }
  function B0(t, e) {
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
  function q0(t, e, a) {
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
  function V0(t, e) {
    t = t.style, e = e.style;
    var a = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), a = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (a = e.display, t.display = a == null || typeof a == "boolean" ? "" : a, a = e.margin, a != null ? t.margin = a : (a = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = a == null || typeof a == "boolean" ? "" : a, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function yg(t, e, a) {
    return a = a.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= a.innerHeight && t.left <= a.innerWidth
    };
  }
  function ys(t) {
    var e = t.getBoundingClientRect(), a = getComputedStyle(t);
    return yg(e, a, t);
  }
  function bg(t) {
    return t.documentElement.clientHeight;
  }
  function pg(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function xg(t, e, a, l, n, i, u, r, f) {
    var p = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var S = p.startViewTransition({
        update: function() {
          var y = p.defaultView, w = y.navigation && y.navigation.transition, H = p.fonts.status;
          l();
          var V = [];
          if (H === "loaded" && (bg(p), p.fonts.status === "loading" && V.push(p.fonts.ready)), H = V.length, t !== null)
            for (var at = t.suspenseyImages, b = 0, h = 0; h < at.length; h++) {
              var x = at[h];
              if (!x.complete) {
                var z = x.getBoundingClientRect();
                if (0 < z.bottom && 0 < z.right && z.top < y.innerHeight && z.left < y.innerWidth) {
                  if (b += um(x), b > Ru) {
                    V.length = H;
                    break;
                  }
                  x = new Promise(
                    pg.bind(x)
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
            var H = y[w], V = H.effect, at = V.pseudoElement;
            if (at != null && at.startsWith("::view-transition")) {
              E.push(H), H = V.getKeyframes();
              for (var b = at = void 0, h = !0, x = 0; x < H.length; x++) {
                var z = H[x], q = z.width;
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
              h && at !== void 0 && b !== void 0 && (V.setKeyframes(H), h = getComputedStyle(
                V.target,
                V.pseudoElement
              ), h.width !== at || h.height !== b) && (h = H[0], h.width = at, h.height = b, h = H[H.length - 1], h.width = at, h.height = b, V.setKeyframes(H));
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
    return e = typeof e == "number" ? { duration: e } : F({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, Sl.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, a = t.getAnimations({ subtree: !0 }), l = [], n = 0; n < a.length; n++) {
      var i = a[n].effect;
      i !== null && i.target === t && i.pseudoElement === e && l.push(a[n]);
    }
    return l;
  }, Sl.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Y0(t) {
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
      if (G0(i, t, e, a) === -1) {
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
        ), l.addEventListener("abort", n, { once: !0 }), n = l.removeEventListener.bind(l, "abort", n)), l = rn(a), i.push({
          type: t,
          listener: e,
          optionsOrUseCapture: a,
          attachedListener: r,
          cleanup: n
        }), g(
          this._fragmentFiber.child,
          !1,
          wg,
          t,
          r,
          l
        );
      }
      this._eventListeners = i;
    }
  };
  function wg(t, e, a, l) {
    return J(t).addEventListener(
      e,
      a,
      l
    ), !1;
  }
  Oe.prototype.removeEventListener = function(t, e, a) {
    var l = this._eventListeners;
    if (l !== null && (e = G0(
      l,
      t,
      e,
      a
    ), e !== -1)) {
      var n = l[e];
      a = n.attachedListener;
      var i = n.cleanup;
      n = rn(n.optionsOrUseCapture), g(
        this._fragmentFiber.child,
        !1,
        Sg,
        t,
        a,
        n
      ), l.splice(e, 1), i !== null && i();
    }
  };
  function Sg(t, e, a, l) {
    return J(t).removeEventListener(
      e,
      a,
      l
    ), !1;
  }
  function rn(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function L0(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function G0(t, e, a, l) {
    if (t.length === 0) return -1;
    l = L0(l);
    for (var n = 0; n < t.length; n++) {
      var i = t[n];
      if (i.type === e && i.listener === a && L0(i.optionsOrUseCapture) === l)
        return n;
    }
    return -1;
  }
  Oe.prototype.dispatchEvent = function(t) {
    var e = j(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = J(e);
    var a = this._eventListeners;
    if (a !== null && 0 < a.length || !t.bubbles) {
      var l = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (a)
        for (var n = 0; n < a.length; n++) {
          var i = a[n];
          l.addEventListener(
            i.type,
            i.attachedListener,
            rn(i.optionsOrUseCapture)
          );
        }
      if (e.appendChild(l), t = l.dispatchEvent(t), a)
        for (n = 0; n < a.length; n++)
          i = a[n], l.removeEventListener(
            i.type,
            i.attachedListener,
            rn(i.optionsOrUseCapture)
          );
      return e.removeChild(l), t;
    }
    return e.dispatchEvent(t);
  }, Oe.prototype.focus = function(t) {
    g(
      this._fragmentFiber.child,
      !0,
      Q0,
      t,
      void 0,
      void 0
    );
  };
  function Q0(t, e) {
    return t.tag === 6 ? !1 : (t = J(t), Rg(t, e));
  }
  Oe.prototype.focusLast = function(t) {
    var e = [];
    g(
      this._fragmentFiber.child,
      !0,
      bs,
      e,
      void 0,
      void 0
    );
    for (var a = e.length - 1; 0 <= a && !Q0(e[a], t); a--) ;
  };
  function bs(t, e) {
    return e.push(t), !1;
  }
  Oe.prototype.blur = function() {
    var t = j(
      this._fragmentFiber
    );
    t !== null && (t = J(t), t = ai(t).activeElement, t !== null && g(
      this._fragmentFiber.child,
      !1,
      Ng,
      t,
      void 0,
      void 0
    ));
  };
  function Ng(t, e) {
    return t.tag === 6 ? !1 : (t = J(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Oe.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), g(
      this._fragmentFiber.child,
      !1,
      _g,
      t,
      void 0,
      void 0
    );
  };
  function _g(t, e) {
    return t.tag === 6 || (t = J(t), e.observe(t)), !1;
  }
  Oe.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), g(
        this._fragmentFiber.child,
        !1,
        Tg,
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
  function Tg(t, e) {
    return t.tag === 6 || (t = J(t), e.unobserve(t)), !1;
  }
  var ke = [], ps = !1;
  function zg(t, e, a) {
    ke.push({
      fragmentInstance: t,
      observer: e,
      instance: a
    }), ps || (ps = !0, Hg(function() {
      ps = !1;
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
    return g(
      this._fragmentFiber.child,
      !1,
      Eg,
      t,
      void 0,
      void 0
    ), t;
  };
  function Eg(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var a = t.ownerDocument.createRange();
      a.selectNodeContents(t), e.push.apply(e, a.getClientRects());
    } else
      t = J(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  Oe.prototype.getRootNode = function(t) {
    var e = j(
      this._fragmentFiber
    );
    return e === null ? this : J(e).getRootNode(t);
  }, Oe.prototype.compareDocumentPosition = function(t) {
    var e = j(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var a = [];
    g(
      this._fragmentFiber.child,
      !1,
      bs,
      a,
      void 0,
      void 0
    );
    var l = J(e);
    if (a.length === 0) {
      if (a = l, U(this._fragmentFiber)) {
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
      return a === t ? n = Node.DOCUMENT_POSITION_CONTAINS : l & Node.DOCUMENT_POSITION_CONTAINED_BY && (a = G(e)[1], a === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (t = J(a).compareDocumentPosition(
        t
      ), n = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = J(a[0]), n = J(a[a.length - 1]);
    var i = U(this._fragmentFiber) ? e.parentElement : l;
    if (i == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    l = i.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, i = i.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var u = e.compareDocumentPosition(t), r = n.compareDocumentPosition(t), f = u & Node.DOCUMENT_POSITION_CONTAINED_BY || r & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return r = l && i && u & Node.DOCUMENT_POSITION_FOLLOWING && r & Node.DOCUMENT_POSITION_PRECEDING, e = l && e === t || i && n === t || f || r ? Node.DOCUMENT_POSITION_CONTAINED_BY : !l && e === t || !i && n === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : u, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || jg(
      e,
      this._fragmentFiber,
      a[0],
      a[a.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function jg(t, e, a, l, n) {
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
    ), e === null ? e = !1 : (g(
      e,
      !0,
      kt,
      i,
      a
    ), i = dt, dt = null, e = i !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!i) && !(e = i === l) && (e = Ht(
      l,
      i,
      jt
    ), e === null ? e = !1 : (g(
      e,
      !0,
      Ot,
      i,
      l
    ), i = dt, ht = dt = null, e = i !== null)), e) : !1;
  }
  function X0(t, e) {
    var a = t.ownerDocument.createRange();
    a.selectNodeContents(t), t = a.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Oe.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(o(566));
    var e = [];
    g(
      this._fragmentFiber.child,
      !1,
      bs,
      e,
      void 0,
      void 0
    );
    var a = t !== !1;
    if (e.length === 0) {
      var l = G(
        this._fragmentFiber
      );
      if (l = a ? l[1] || l[0] || j(this._fragmentFiber) : l[0] || l[1], l === null) return;
      if (l.tag === 6) {
        t = J(l), X0(t, a);
        return;
      }
      if (l = J(l), l.nodeType !== 9) {
        if (l.nodeType === 11) {
          a = "host" in l ? l.host : null, a !== null && a.scrollIntoView(t);
          return;
        }
        l.scrollIntoView(t);
      }
    }
    for (l = a ? e.length - 1 : 0; l !== (a ? -1 : e.length); ) {
      var n = e[l];
      n.tag === 6 ? (n = J(n), X0(n, a)) : J(n).scrollIntoView(t), l += a ? -1 : 1;
    }
  };
  function Cg(t, e) {
    return t = J(t), Z0(t, e), !1;
  }
  function Z0(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function k0(t, e) {
    var a = e._eventListeners;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var n = a[l];
        t.addEventListener(
          n.type,
          n.attachedListener,
          rn(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (a = e._observers, a !== null && a.forEach(function(i) {
      for (var u = 0, r = 0; r < ke.length; r++) {
        var f = ke[r];
        (f.fragmentInstance !== e || f.observer !== i || f.instance !== t) && (ke[u++] = f);
      }
      ke.length = u, i.observe(t);
    }), Z0(t, e));
  }
  function Ag(t, e) {
    var a = e._eventListeners;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var n = a[l];
        t.removeEventListener(
          n.type,
          n.attachedListener,
          rn(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (a = e._observers, a !== null && a.forEach(function(i) {
      typeof i.rootMargin == "string" ? zg(
        e,
        i,
        t
      ) : i.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function xs(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var a = e;
      switch (e = e.nextSibling, a.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          xs(a), Si(a);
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
  function Og(t, e, a, l) {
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
  function Mg(t, e, a) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !a || (t = Ve(t.nextSibling), t === null)) return null;
    return t;
  }
  function K0(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Ve(t.nextSibling), t === null)) return null;
    return t;
  }
  function ws(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Ss(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function Dg(t, e) {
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
  var Ns = null;
  function J0(t) {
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
  function $0(t) {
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
  function Rg(t, e) {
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
  function Hg(t) {
    H0(function() {
      H0(function(e) {
        return t(e);
      });
    });
  }
  function F0(t, e, a) {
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
  function W0(t, e, a) {
    for (var l in a) {
      var n = a[l];
      a.hasOwnProperty(l) && n != null && zt(t, e, l, null, og, n);
    }
    a.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === $e && (t.onclick = null), Si(t);
  }
  function _s(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Si(t);
  }
  var Ye = /* @__PURE__ */ new Map(), I0 = /* @__PURE__ */ new Set();
  function li(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Na = W.d;
  W.d = {
    f: Ug,
    r: Bg,
    D: qg,
    C: Vg,
    L: Yg,
    m: Lg,
    X: Qg,
    S: Gg,
    M: Xg
  };
  function Ug() {
    var t = Na.f(), e = Tu();
    return t || e;
  }
  function Bg(t) {
    var e = zl(t);
    e !== null && e.tag === 5 && e.type === "form" ? td(e) : Na.r(t);
  }
  var sn = typeof document > "u" ? null : document;
  function P0(t, e, a) {
    var l = sn;
    if (l && typeof e == "string" && e) {
      var n = Me(e);
      n = 'link[rel="' + t + '"][href="' + n + '"]', typeof a == "string" && (n += '[crossorigin="' + a + '"]'), I0.has(n) || (I0.add(n), t = { rel: t, crossOrigin: a, href: e }, l.querySelector(n) === null && (e = l.createElement("link"), ie(e, "link", t), Jt(e), l.head.appendChild(e)));
    }
  }
  function qg(t) {
    Na.D(t), P0("dns-prefetch", t, null);
  }
  function Vg(t, e) {
    Na.C(t, e), P0("preconnect", t, e);
  }
  function Yg(t, e, a) {
    Na.L(t, e, a);
    var l = sn;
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
          i = on(t);
          break;
        case "script":
          i = fn(t);
      }
      if (!(Ye.has(i) || (t = F(
        {
          rel: "preload",
          href: e === "image" && a && a.imageSrcSet ? void 0 : t,
          as: e
        },
        a
      ), Ye.set(i, t), l.querySelector(n) !== null || e === "style" && l.querySelector(ni(i)) || e === "script" && l.querySelector(ii(i))))) {
        var u = l.createElement("link");
        ie(u, "link", t), e === "style" && (u[wi] = !0, u.onload = u.onerror = function() {
          oo(u);
        }), Jt(u), l.head.appendChild(u);
      }
    }
  }
  function Lg(t, e) {
    Na.m(t, e);
    var a = sn;
    if (a && t) {
      var l = e && typeof e.as == "string" ? e.as : "script", n = 'link[rel="modulepreload"][as="' + Me(l) + '"][href="' + Me(t) + '"]', i = n;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = fn(t);
      }
      if (!Ye.has(i) && (t = F({ rel: "modulepreload", href: t }, e), Ye.set(i, t), a.querySelector(n) === null)) {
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
        l = a.createElement("link"), ie(l, "link", t), Jt(l), a.head.appendChild(l);
      }
    }
  }
  function Gg(t, e, a) {
    Na.S(t, e, a);
    var l = sn;
    if (l && t) {
      var n = El(l).hoistableStyles, i = on(t);
      e = e || "default";
      var u = n.get(i);
      if (!u) {
        var r = { loading: 0, preload: null };
        if (u = l.querySelector(
          ni(i)
        ))
          r.loading = 5;
        else {
          t = F(
            { rel: "stylesheet", href: t, "data-precedence": e },
            a
          ), (a = Ye.get(i)) && Ts(t, a);
          var f = u = l.createElement("link");
          Jt(f), ie(f, "link", t), f._p = new Promise(function(p, S) {
            f.onload = p, f.onerror = S;
          }), f.addEventListener("load", function() {
            r.loading |= 1;
          }), f.addEventListener("error", function() {
            r.loading |= 2;
          }), r.loading |= 4, Mu(u, e, l);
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
  function Qg(t, e) {
    Na.X(t, e);
    var a = sn;
    if (a && t) {
      var l = El(a).hoistableScripts, n = fn(t), i = l.get(n);
      i || (i = a.querySelector(ii(n)), i || (t = F({ src: t, async: !0 }, e), (e = Ye.get(n)) && zs(t, e), i = a.createElement("script"), Jt(i), ie(i, "link", t), a.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, l.set(n, i));
    }
  }
  function Xg(t, e) {
    Na.M(t, e);
    var a = sn;
    if (a && t) {
      var l = El(a).hoistableScripts, n = fn(t), i = l.get(n);
      i || (i = a.querySelector(ii(n)), i || (t = F({ src: t, async: !0, type: "module" }, e), (e = Ye.get(n)) && zs(t, e), i = a.createElement("script"), Jt(i), ie(i, "link", t), a.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, l.set(n, i));
    }
  }
  function tm(t, e, a, l) {
    var n = (n = _a.current) ? li(n) : null;
    if (!n) throw Error(o(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof a.precedence == "string" && typeof a.href == "string" ? (a = on(a.href), e = El(
          n
        ).hoistableStyles, l = e.get(a), l || (l = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(a, l)), l) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
          t = on(a.href);
          var i = El(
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
          }, Ye.set(t, i)), Zg(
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
        return e = a.async, a = a.src, typeof a == "string" && e && typeof e != "function" && typeof e != "symbol" ? (a = fn(a), e = El(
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
  function on(t) {
    return 'href="' + Me(t) + '"';
  }
  function ni(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function em(t) {
    return F({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function Zg(t, e, a, l) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[wi] !== !0) {
        l.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[wi] = !0, e.onload = e.onerror = oo.bind(null, e), ie(e, "link", a), Jt(e), t.head.appendChild(e);
    l.preload = e, e.addEventListener("load", function() {
      return l.loading |= 1;
    }), e.addEventListener("error", function() {
      return l.loading |= 2;
    });
  }
  function fn(t) {
    return '[src="' + Me(t) + '"]';
  }
  function ii(t) {
    return "script[async]" + t;
  }
  function am(t, e, a) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var l = t.querySelector(
            'style[data-href~="' + Me(a.href) + '"]'
          );
          if (l)
            return e.instance = l, Jt(l), l;
          var n = F({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return l = (t.ownerDocument || t).createElement(
            "style"
          ), Jt(l), ie(l, "style", n), Mu(l, a.precedence, t), e.instance = l;
        case "stylesheet":
          n = on(a.href);
          var i = t.querySelector(
            ni(n)
          );
          if (i)
            return e.state.loading |= 4, e.instance = i, Jt(i), i;
          l = em(a), (n = Ye.get(n)) && Ts(l, n), i = (t.ownerDocument || t).createElement("link"), Jt(i);
          var u = i;
          return u._p = new Promise(function(r, f) {
            u.onload = r, u.onerror = f;
          }), ie(i, "link", l), e.state.loading |= 4, Mu(i, a.precedence, t), e.instance = i;
        case "script":
          return i = fn(a.src), (n = t.querySelector(
            ii(i)
          )) ? (e.instance = n, Jt(n), n) : (l = a, (n = Ye.get(i)) && (l = F({}, a), zs(l, n)), t = t.ownerDocument || t, n = t.createElement("script"), Jt(n), ie(n, "link", l), t.head.appendChild(n), e.instance = n);
        case "void":
          return null;
        default:
          throw Error(o(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (l = e.instance, e.state.loading |= 4, Mu(l, a.precedence, t));
    return e.instance;
  }
  function Mu(t, e, a) {
    for (var l = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = l.length ? l[l.length - 1] : null, i = n, u = 0; u < l.length; u++) {
      var r = l[u];
      if (r.dataset.precedence === e) i = r;
      else if (i !== n) break;
    }
    i ? i.parentNode.insertBefore(t, i.nextSibling) : (e = a.nodeType === 9 ? a.head : a, e.insertBefore(t, e.firstChild));
  }
  function Ts(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function zs(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var Du = null;
  function lm(t, e, a) {
    if (Du === null) {
      var l = /* @__PURE__ */ new Map(), n = Du = /* @__PURE__ */ new Map();
      n.set(a, l);
    } else
      n = Du, l = n.get(a), l || (l = /* @__PURE__ */ new Map(), n.set(a, l));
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
  function Es(t, e, a) {
    t = t.ownerDocument || t, t.head.insertBefore(
      a,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function kg(t, e, a) {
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
  function nm(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function im(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function um(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function cm(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += um(e), t.suspenseyImages.push(e)), t = $g.bind(t), e.decode().then(t, t));
  }
  function Kg(t, e, a, l) {
    if (a.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var n = on(l.href), i = e.querySelector(
          ni(n)
        );
        if (i) {
          e = i._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = ui.bind(t), e.then(t, t)), a.state.loading |= 4, a.instance = i, Jt(i);
          return;
        }
        i = e.ownerDocument || e, l = em(l), (n = Ye.get(n)) && Ts(l, n), i = i.createElement("link"), Jt(i);
        var u = i;
        u._p = new Promise(function(r, f) {
          u.onload = r, u.onerror = f;
        }), ie(i, "link", l), a.instance = i;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(a, e), (e = a.state.preload) && (a.state.loading & 3) === 0 && (t.count++, a = ui.bind(t), e.addEventListener("load", a), e.addEventListener("error", a));
    }
  }
  var Ru = 0;
  function Jg(t, e) {
    return t.stylesheets && t.count === 0 && Uu(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(a) {
      var l = setTimeout(function() {
        if (t.stylesheets && Uu(t, t.stylesheets), t.unsuspend) {
          var i = t.unsuspend;
          t.unsuspend = null, i();
        }
      }, 6e4 + e);
      0 < t.imgBytes && Ru === 0 && (Ru = 62500 * dg());
      var n = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Uu(t, t.stylesheets), t.unsuspend)) {
            var i = t.unsuspend;
            t.unsuspend = null, i();
          }
        },
        (t.imgBytes > Ru ? 50 : 800) + e
      );
      return t.unsuspend = a, function() {
        t.unsuspend = null, clearTimeout(l), clearTimeout(n);
      };
    } : null;
  }
  function rm(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Uu(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function ui() {
    this.count--, rm(this);
  }
  function $g() {
    this.imgCount--, rm(this);
  }
  var Hu = null;
  function Uu(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Hu = /* @__PURE__ */ new Map(), e.forEach(Fg, t), Hu = null, ui.call(t));
  }
  function Fg(t, e) {
    if (!(e.state.loading & 4)) {
      var a = Hu.get(t);
      if (a) var l = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), Hu.set(t, a);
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
  var dn = {
    $$typeof: nt,
    Provider: null,
    Consumer: null,
    _currentValue: ra,
    _currentValue2: ra,
    _threadCount: 0
  };
  function Wg(t, e, a, l, n, i, u, r, f) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = cc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = cc(0), this.hiddenUpdates = cc(null), this.identifierPrefix = l, this.onUncaughtError = n, this.onCaughtError = i, this.onRecoverableError = u, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = f, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function sm(t, e, a, l, n, i, u, r, f, p, S, E) {
    return t = new Wg(
      t,
      e,
      a,
      u,
      f,
      p,
      S,
      E,
      r
    ), e = 1, i === !0 && (e |= 24), i = ge(3, null, null, e), t.current = i, i.stateNode = t, e = Gc(), e.refCount++, t.pooledCache = e, e.refCount++, i.memoizedState = {
      element: l,
      isDehydrated: a,
      cache: e
    }, kc(i), t;
  }
  function om(t) {
    return t ? (t = Bl, t) : Bl;
  }
  function fm(t, e, a, l, n, i) {
    n = om(n), l.context === null ? l.context = n : l.pendingContext = n, l = Ha(e), l.payload = { element: a }, i = i === void 0 ? null : i, i !== null && (l.callback = i), a = Ua(t, l, e), a !== null && (pe(a, t, e), Bn(a, t, e));
  }
  function dm(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var a = t.retryLane;
      t.retryLane = a !== 0 && a < e ? a : e;
    }
  }
  function js(t, e) {
    dm(t, e), (t = t.alternate) && dm(t, e);
  }
  function mm(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = il(t, 67108864);
      e !== null && pe(e, t, 67108864), js(t, 67108864);
    }
  }
  function hm(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Ae();
      e = rc(e);
      var a = il(t, e);
      a !== null && pe(a, t, e), js(t, e);
    }
  }
  var mn = !0;
  function Ig(t, e, a, l) {
    var n = Y.T;
    Y.T = null;
    var i = W.p;
    try {
      W.p = 2, Cs(t, e, a, l);
    } finally {
      W.p = i, Y.T = n;
    }
  }
  function Pg(t, e, a, l) {
    var n = Y.T;
    Y.T = null;
    var i = W.p;
    try {
      W.p = 8, Cs(t, e, a, l);
    } finally {
      W.p = i, Y.T = n;
    }
  }
  function Cs(t, e, a, l) {
    if (mn) {
      var n = As(l);
      if (n === null)
        os(
          t,
          e,
          l,
          Bu,
          a
        ), vm(t, l);
      else if (ev(
        n,
        t,
        e,
        a,
        l
      ))
        l.stopPropagation();
      else if (vm(t, l), e & 4 && -1 < tv.indexOf(t)) {
        for (; n !== null; ) {
          var i = zl(n);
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
                    ia(i), (wt & 6) === 0 && (Su = we() + 500, Pn(0));
                  }
                }
                break;
              case 31:
              case 13:
                r = il(i, 2), r !== null && pe(r, i, 2), Tu(), js(i, 2);
            }
          if (i = As(l), i === null && os(
            t,
            e,
            l,
            Bu,
            a
          ), i === n) break;
          n = i;
        }
        n !== null && l.stopPropagation();
      } else
        os(
          t,
          e,
          l,
          null,
          a
        );
    }
  }
  function As(t) {
    return t = gc(t), Os(t);
  }
  var Bu = null;
  function Os(t) {
    if (Bu = null, t = el(t), t !== null) {
      var e = _(t);
      if (e === null) t = null;
      else {
        var a = e.tag;
        if (a === 13) {
          if (t = A(e), t !== null) return t;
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
    return Bu = t, null;
  }
  function gm(t) {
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
        switch (dh()) {
          case Is:
            return 2;
          case Ps:
            return 8;
          case vi:
          case mh:
            return 32;
          case to:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Ms = !1, Ja = null, $a = null, Fa = null, ci = /* @__PURE__ */ new Map(), ri = /* @__PURE__ */ new Map(), Wa = [], tv = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function vm(t, e) {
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
    }, e !== null && (e = zl(e), e !== null && mm(e)), t) : (t.eventSystemFlags |= l, e = t.targetContainers, n !== null && e.indexOf(n) === -1 && e.push(n), t);
  }
  function ev(t, e, a, l, n) {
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
  function ym(t) {
    var e = el(t.target);
    if (e !== null) {
      var a = _(e);
      if (a !== null) {
        if (e = a.tag, e === 13) {
          if (e = A(a), e !== null) {
            t.blockedOn = e, co(t.priority, function() {
              hm(a);
            });
            return;
          }
        } else if (e === 31) {
          if (e = R(a), e !== null) {
            t.blockedOn = e, co(t.priority, function() {
              hm(a);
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
  function qu(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var a = As(t.nativeEvent);
      if (a === null) {
        a = t.nativeEvent;
        var l = new a.constructor(
          a.type,
          a
        );
        hc = l, a.target.dispatchEvent(l), hc = null;
      } else
        return e = zl(a), e !== null && mm(e), t.blockedOn = a, !1;
      e.shift();
    }
    return !0;
  }
  function bm(t, e, a) {
    qu(t) && a.delete(e);
  }
  function av() {
    Ms = !1, Ja !== null && qu(Ja) && (Ja = null), $a !== null && qu($a) && ($a = null), Fa !== null && qu(Fa) && (Fa = null), ci.forEach(bm), ri.forEach(bm);
  }
  function Vu(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Ms || (Ms = !0, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      av
    )));
  }
  var Yu = null;
  function pm(t) {
    Yu !== t && (Yu = t, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      function() {
        Yu === t && (Yu = null);
        for (var e = 0; e < t.length; e += 3) {
          var a = t[e], l = t[e + 1], n = t[e + 2];
          if (typeof l != "function") {
            if (Os(l || a) === null)
              continue;
            break;
          }
          var i = zl(a);
          i !== null && (t.splice(e, 3), e -= 3, mr(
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
  function hn(t) {
    function e(f) {
      return Vu(f, t);
    }
    Ja !== null && Vu(Ja, t), $a !== null && Vu($a, t), Fa !== null && Vu(Fa, t), ci.forEach(e), ri.forEach(e);
    for (var a = 0; a < Wa.length; a++) {
      var l = Wa[a];
      l.blockedOn === t && (l.blockedOn = null);
    }
    for (; 0 < Wa.length && (a = Wa[0], a.blockedOn === null); )
      ym(a), a.blockedOn === null && Wa.shift();
    if (a = (t.ownerDocument || t).$$reactFormReplay, a != null)
      for (l = 0; l < a.length; l += 3) {
        var n = a[l], i = a[l + 1], u = n[he] || null;
        if (typeof i == "function")
          u || pm(a);
        else if (u) {
          var r = null;
          if (i && i.hasAttribute("formAction")) {
            if (n = i, u = i[he] || null)
              r = u.formAction;
            else if (Os(n) !== null) continue;
          } else r = u.action;
          typeof r == "function" ? a[l + 1] = r : (a.splice(l, 3), l -= 3), pm(a);
        }
      }
  }
  function xm() {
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
  function Ds(t) {
    this._internalRoot = t;
  }
  Lu.prototype.render = Ds.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(o(409));
    var a = e.current, l = Ae();
    fm(a, l, t, e, null, null);
  }, Lu.prototype.unmount = Ds.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      fm(t.current, 2, null, t, null, null), Tu(), e[Tl] = null;
    }
  };
  function Lu(t) {
    this._internalRoot = t;
  }
  Lu.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = uo();
      t = { blockedOn: null, target: t, priority: e };
      for (var a = 0; a < Wa.length && e !== 0 && e < Wa[a].priority; a++) ;
      Wa.splice(a, 0, t), a === 0 && ym(t);
    }
  };
  var wm = m.version;
  if (wm !== "19.3.1")
    throw Error(
      o(
        527,
        wm,
        "19.3.1"
      )
    );
  W.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(o(188)) : (t = Object.keys(t).join(","), Error(o(268, t)));
    return t = C(e), t = t !== null ? T(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var lv = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: Y,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Gu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Gu.isDisabled && Gu.supportsFiber)
      try {
        yn = Gu.inject(
          lv
        ), Se = Gu;
      } catch {
      }
  }
  return fi.createRoot = function(t, e) {
    if (!N(t)) throw Error(o(299));
    var a = !1, l = "", n = od, i = fd, u = dd;
    return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (l = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (u = e.onRecoverableError)), e = sm(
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
      xm
    ), t[Tl] = e.current, ss(t), new Ds(e);
  }, fi.hydrateRoot = function(t, e, a) {
    if (!N(t)) throw Error(o(299));
    var l = !1, n = "", i = od, u = fd, r = dd, f = null;
    return a != null && (a.unstable_strictMode === !0 && (l = !0), a.identifierPrefix !== void 0 && (n = a.identifierPrefix), a.onUncaughtError !== void 0 && (i = a.onUncaughtError), a.onCaughtError !== void 0 && (u = a.onCaughtError), a.onRecoverableError !== void 0 && (r = a.onRecoverableError), a.formState !== void 0 && (f = a.formState)), e = sm(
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
      xm
    ), e.context = om(null), a = e.current, l = Ae(), l = rc(l), n = Ha(l), n.callback = null, Ua(a, n, l), a = l, e.current.lanes = a, pn(e, a), ia(e), t[Tl] = e.current, ss(t), new Lu(e);
  }, fi.version = "19.3.1", fi;
}
var Om;
function mv() {
  if (Om) return Hs.exports;
  Om = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (m) {
        console.error(m);
      }
  }
  return s(), Hs.exports = dv(), Hs.exports;
}
var hv = mv(), X = Xs();
const Zu = /* @__PURE__ */ iv(X), Qm = X.createContext(null);
function gv() {
  return X.useContext(Qm) ?? void 0;
}
const vv = ({ container: s, children: m }) => /* @__PURE__ */ c.jsx(Qm.Provider, { value: s, children: m });
class yv extends X.Component {
  constructor() {
    super(...arguments), this.state = {
      hasError: !1,
      error: null
    }, this.handleRetry = () => {
      this.setState({ hasError: !1, error: null });
    };
  }
  static getDerivedStateFromError(m) {
    return { hasError: !0, error: m };
  }
  componentDidCatch(m, d) {
    console.error(
      `[OpenHVAC] React render exception caught in <${this.props.name || "HassComponent"}>:`,
      m,
      d
    );
  }
  render() {
    if (this.state.hasError) {
      const m = this.props.name || "OpenHVAC Component", d = this.state.error?.message || "An unexpected rendering error occurred.";
      return /* @__PURE__ */ c.jsxs("div", { className: "p-4 rounded-xl border border-rose-500/30 bg-rose-950/40 text-rose-200 text-xs font-sans space-y-3 m-2 select-none", children: [
        /* @__PURE__ */ c.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2 font-semibold text-rose-400", children: [
            /* @__PURE__ */ c.jsx("span", { className: "text-sm", children: "⚠️" }),
            /* @__PURE__ */ c.jsxs("span", { children: [
              m,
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
function bv(s) {
  const m = new CSSStyleSheet();
  try {
    m.replaceSync(s);
  } catch (d) {
    console.warn("[HassBridge] Failed to construct CSSStyleSheet synchronously:", d);
  }
  return m;
}
function pv(s, m, d) {
  if ("adoptedStyleSheets" in s && Array.isArray(s.adoptedStyleSheets))
    s.adoptedStyleSheets = [...s.adoptedStyleSheets, m];
  else {
    const o = document.createElement("style");
    o.textContent = d, s.appendChild(o);
  }
}
function Xm(s) {
  const { component: m, styles: d, onHassChange: o, cardSize: N = 4, getStubConfig: _ } = s, A = bv(d);
  class R extends HTMLElement {
    constructor() {
      super(), this._shadowRoot = this.attachShadow({ mode: "open" }), pv(this._shadowRoot, A, d), this._appContainer = document.createElement("div"), this._appContainer.className = "ha-react-app-root w-full min-h-full dark", this._portalContainer = document.createElement("div"), this._portalContainer.className = "ha-react-portal-root dark", this._shadowRoot.appendChild(this._appContainer), this._shadowRoot.appendChild(this._portalContainer);
    }
    // --- Home Assistant Card Lifecycle ---
    setConfig(C) {
      this._config = C, this._render();
    }
    getCardSize() {
      return typeof N == "function" && this._config ? N(this._config) : typeof N == "number" ? N : 4;
    }
    static getStubConfig(C, T) {
      return _ ? _(C, T) : {};
    }
    // --- Home Assistant Panel & Card State Sync ---
    set hass(C) {
      this._hass = C, this._syncTheme(), o && o(C), this._render();
    }
    set narrow(C) {
      this._narrow = C, this._render();
    }
    set panel(C) {
      this._panel = C, this._render();
    }
    // --- Web Component Mount / Unmount ---
    connectedCallback() {
      this._root || (this._root = hv.createRoot(this._appContainer)), this._syncTheme(), this._render();
    }
    disconnectedCallback() {
      this._root && (this._root.unmount(), this._root = void 0);
    }
    _syncTheme() {
      this._hass?.themes?.darkMode !== !1 ? (this._appContainer.classList.add("dark"), this._portalContainer.classList.add("dark"), this._appContainer.classList.remove("light"), this._portalContainer.classList.remove("light")) : (this._appContainer.classList.remove("dark"), this._portalContainer.classList.remove("dark"), this._appContainer.classList.add("light"), this._portalContainer.classList.add("light"));
    }
    _render() {
      if (!this._root) return;
      const C = {
        hass: this._hass,
        config: this._config,
        narrow: this._narrow,
        panel: this._panel
      }, T = m.displayName || m.name || "OpenHVAC";
      this._root.render(
        /* @__PURE__ */ c.jsx(yv, { name: T, children: /* @__PURE__ */ c.jsx(vv, { container: this._portalContainer, children: /* @__PURE__ */ c.jsx(m, { ...C }) }) })
      );
    }
  }
  return R;
}
const Mm = (s) => {
  let m;
  const d = /* @__PURE__ */ new Set(), o = (C, T) => {
    const g = typeof C == "function" ? C(m) : C;
    if (!Object.is(g, m)) {
      const j = m;
      m = T ?? (typeof g != "object" || g === null) ? g : Object.assign({}, m, g), d.forEach((U) => U(m, j));
    }
  }, N = () => m, R = { setState: o, getState: N, getInitialState: () => O, subscribe: (C) => (d.add(C), () => d.delete(C)) }, O = m = s(o, N, R);
  return R;
}, xv = ((s) => s ? Mm(s) : Mm), wv = (s) => s;
function Sv(s, m = wv) {
  const d = Zu.useSyncExternalStore(
    s.subscribe,
    Zu.useCallback(() => m(s.getState()), [s, m]),
    () => m(s.getInitialState())
  );
  return Zu.useDebugValue(d), d;
}
const Dm = (s) => {
  const m = xv(s), d = (o) => Sv(m, o);
  return Object.assign(d, m), d;
}, Nv = ((s) => s ? Dm(s) : Dm);
async function ua(s, m) {
  if (!s?.connection) return null;
  try {
    return await s.connection.sendMessagePromise(m);
  } catch (d) {
    return console.error(`WebSocket RPC failed [${m.type}]:`, d), null;
  }
}
function Qu(s, m, d) {
  const o = { ...m }, N = { ...d };
  for (const _ of s)
    o[_.node_id] || (o[_.node_id] = _.brand), N[_.node_id] || (N[_.node_id] = _.latest_version || _.installed_version);
  return { brands: o, versions: N };
}
const re = Nv((s, m) => ({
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
    const { expandedNodes: o, fleetNodes: N, probeNode: _ } = m(), A = new Set(o);
    if (A.has(d))
      A.delete(d);
    else {
      A.add(d);
      const R = N.find((O) => O.node_id === d);
      R && _(R.entry_id);
    }
    s({ expandedNodes: A });
  },
  expandAll: () => {
    const { fleetNodes: d } = m();
    s({ expandedNodes: new Set(d.map((o) => o.node_id)) });
  },
  collapseAll: () => {
    s({ expandedNodes: /* @__PURE__ */ new Set() });
  },
  setActiveModal: (d, o = null) => {
    s({ activeModal: { type: d, node: o } });
  },
  setSelectedBrand: (d, o) => {
    s((N) => ({
      selectedBrands: { ...N.selectedBrands, [d]: o }
    }));
  },
  setSelectedVersion: (d, o) => {
    s((N) => ({
      selectedVersions: { ...N.selectedVersions, [d]: o }
    }));
  },
  subscribeFleet: async () => {
    const { hass: d, fetchFleet: o } = m();
    if (!d?.connection) return () => {
    };
    s({ isLoading: !0 });
    try {
      return await d.connection.subscribeMessage(
        (_) => {
          if (_ && typeof _ == "object" && "event" in _) {
            const C = _.event, T = _.data;
            if (C === "snapshot") {
              const g = T?.managed_nodes || _.managed_nodes || [], j = T?.unmanaged_candidates || _.unmanaged_candidates || [], U = T?.summary || _.summary || null;
              s((G) => {
                const { brands: ut, versions: J } = Qu(
                  g,
                  G.selectedBrands,
                  G.selectedVersions
                );
                return {
                  fleetNodes: g,
                  unmanagedCandidates: j,
                  fleetSummary: U || G.fleetSummary,
                  isLoading: !1,
                  selectedBrands: ut,
                  selectedVersions: J
                };
              });
              return;
            }
            if (C === "ota_progress" && T) {
              s((g) => ({
                fleetNodes: g.fleetNodes.map(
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
            if (C === "node_status" && T) {
              s((g) => ({
                fleetNodes: g.fleetNodes.map(
                  (j) => j.node_id === T.node_id || j.entry_id === T.entry_id ? {
                    ...j,
                    is_online: T.is_online,
                    latency_ms: T.latency_ms ?? j.latency_ms
                  } : j
                )
              }));
              return;
            }
            if (C === "node_registered" && T?.node) {
              const g = T.node;
              s((j) => {
                const G = j.fleetNodes.some((dt) => dt.node_id === g.node_id) ? j.fleetNodes.map((dt) => dt.node_id === g.node_id ? g : dt) : [...j.fleetNodes, g], { brands: ut, versions: J } = Qu(
                  G,
                  j.selectedBrands,
                  j.selectedVersions
                );
                return {
                  fleetNodes: G,
                  selectedBrands: ut,
                  selectedVersions: J
                };
              });
              return;
            }
            if (C === "node_unregistered" && T) {
              s((g) => ({
                fleetNodes: g.fleetNodes.filter(
                  (j) => j.node_id !== T.node_id && j.entry_id !== T.entry_id
                )
              }));
              return;
            }
            if (C === "node_updated" && T?.node) {
              const g = T.node;
              s((j) => ({
                fleetNodes: j.fleetNodes.map(
                  (U) => U.node_id === g.node_id ? g : U
                )
              }));
              return;
            }
            if (C === "candidates_updated" && T) {
              s({ unmanagedCandidates: T.candidates || [] });
              return;
            }
          }
          const A = _?.managed_nodes || [], R = _?.unmanaged_candidates || [], O = _?.summary || null;
          s((C) => {
            const { brands: T, versions: g } = Qu(
              A,
              C.selectedBrands,
              C.selectedVersions
            );
            return {
              fleetNodes: A,
              unmanagedCandidates: R,
              fleetSummary: O || C.fleetSummary,
              isLoading: !1,
              selectedBrands: T,
              selectedVersions: g
            };
          });
        },
        { type: "linkerlabs/fleet/subscribe" }
      );
    } catch (N) {
      return console.warn("WebSocket subscription fallback to polling:", N), await o(), () => {
      };
    }
  },
  fetchFleet: async (d = !1) => {
    const { hass: o } = m();
    d || s({ isLoading: !0 });
    const N = await ua(o, {
      type: "linkerlabs/fleet/get_devices"
    });
    if (!N) {
      s({ isLoading: !1 });
      return;
    }
    const _ = N.managed_nodes || [], A = N.unmanaged_candidates || [], R = N.summary || null;
    s((O) => {
      const { brands: C, versions: T } = Qu(
        _,
        O.selectedBrands,
        O.selectedVersions
      );
      return {
        fleetNodes: _,
        unmanagedCandidates: A,
        fleetSummary: R || O.fleetSummary,
        isLoading: !1,
        selectedBrands: C,
        selectedVersions: T
      };
    });
  },
  refreshFleet: async () => {
    s({ isRefreshing: !0 }), await ua(m().hass, { type: "linkerlabs/fleet/refresh" }), s({ isRefreshing: !1 });
  },
  probeNode: async (d) => {
    const o = { type: "linkerlabs/fleet/probe_node" };
    d && (o.entry_id = d), await ua(m().hass, o);
  },
  flashNode: async (d) => {
    const { hass: o, selectedBrands: N, selectedVersions: _ } = m();
    if (!o?.connection) return;
    const A = N[d.node_id] || d.brand, R = _[d.node_id] || d.latest_version;
    s((O) => ({
      submitting: { ...O.submitting, [d.node_id]: !0 },
      errors: { ...O.errors, [d.node_id]: "" }
    }));
    try {
      await o.connection.sendMessagePromise({
        type: "linkerlabs/fleet/flash_node",
        entry_id: d.entry_id,
        target_brand: A,
        target_version: R
      });
    } catch (O) {
      const C = O instanceof Error ? O.message : String(O);
      s((T) => ({
        errors: { ...T.errors, [d.node_id]: C }
      }));
    } finally {
      s((O) => ({
        submitting: { ...O.submitting, [d.node_id]: !1 }
      }));
    }
  },
  flashEntity: async (d, o, N) => {
    const { hass: _ } = m();
    if (_) {
      s((A) => ({
        submitting: { ...A.submitting, [d]: !0 },
        errors: { ...A.errors, [d]: "" }
      }));
      try {
        await _.callService("linkerlabs", "flash_firmware", {
          entity_id: d,
          target_brand: o,
          target_version: N
        });
      } catch (A) {
        const R = A instanceof Error ? A.message : String(A);
        s((O) => ({
          errors: { ...O.errors, [d]: R }
        }));
      } finally {
        s((A) => ({
          submitting: { ...A.submitting, [d]: !1 }
        }));
      }
    }
  },
  restartNode: async (d) => (await ua(m().hass, {
    type: "linkerlabs/fleet/restart_node",
    entry_id: d
  }))?.success ?? !1,
  rollbackNode: async (d) => (await ua(m().hass, {
    type: "linkerlabs/fleet/rollback_node",
    entry_id: d
  }))?.success ?? !1,
  cancelFlash: async (d) => (await ua(m().hass, {
    type: "linkerlabs/fleet/cancel_flash",
    entry_id: d
  }))?.success ?? !1,
  adoptCandidate: async (d) => (await ua(m().hass, {
    type: "linkerlabs/fleet/adopt_node",
    candidate_id: d
  }))?.success ?? !1,
  batchFlash: async (d, o, N) => {
    const _ = { type: "linkerlabs/fleet/batch_flash" };
    d && (_.target_version = d), o && (_.target_brand = o), N && N.length > 0 && (_.node_ids = N), await ua(m().hass, _);
  },
  getReleaseNotes: async (d) => {
    const { hass: o, changelogCache: N } = m(), _ = d || "latest";
    if (N[_])
      return N[_];
    const A = { type: "linkerlabs/fleet/get_release_notes" };
    d && (A.version = d);
    const R = await ua(o, A);
    return R?.release_notes && s((O) => ({
      changelogCache: { ...O.changelogCache, [_]: R.release_notes }
    })), R?.release_notes ?? null;
  },
  subscribeTerminal: async (d, o, N, _) => {
    const { hass: A } = m();
    if (!A?.connection) return () => {
    };
    try {
      return await A.connection.subscribeMessage(
        (O) => {
          O?.type === "line" && O.line ? o(O.line) : O?.type === "history" && Array.isArray(O.history) ? N?.(O.history) : O?.type === "state" && O.state && _?.(O.state, O.detail);
        },
        {
          type: "linkerlabs/terminal/subscribe",
          entry_id: d
        }
      );
    } catch (R) {
      const O = R instanceof Error ? R.message : String(R);
      return _?.("error", O), () => {
      };
    }
  },
  sendTerminalData: async (d, o) => (await ua(m().hass, {
    type: "linkerlabs/terminal/send",
    entry_id: d,
    data: o
  }))?.success ?? !1
}));
function Zm(s) {
  var m, d, o = "";
  if (typeof s == "string" || typeof s == "number") o += s;
  else if (typeof s == "object") if (Array.isArray(s)) {
    var N = s.length;
    for (m = 0; m < N; m++) s[m] && (d = Zm(s[m])) && (o && (o += " "), o += d);
  } else for (d in s) s[d] && (o && (o += " "), o += d);
  return o;
}
function km() {
  for (var s, m, d = 0, o = "", N = arguments.length; d < N; d++) (s = arguments[d]) && (m = Zm(s)) && (o && (o += " "), o += m);
  return o;
}
const Rm = (s) => typeof s == "boolean" ? `${s}` : s === 0 ? "0" : s, Hm = km, Km = (s, m) => (d) => {
  var o;
  if (m?.variants == null) return Hm(s, d?.class, d?.className);
  const { variants: N, defaultVariants: _ } = m, A = Object.keys(N).map((C) => {
    const T = d?.[C], g = _?.[C];
    if (T === null) return null;
    const j = Rm(T) || Rm(g);
    return N[C][j];
  }), R = d && Object.entries(d).reduce((C, T) => {
    let [g, j] = T;
    return j === void 0 || (C[g] = j), C;
  }, {}), O = m == null || (o = m.compoundVariants) === null || o === void 0 ? void 0 : o.reduce((C, T) => {
    let { class: g, className: j, ...U } = T;
    return Object.entries(U).every((G) => {
      let [ut, J] = G;
      return Array.isArray(J) ? J.includes({
        ..._,
        ...R
      }[ut]) : {
        ..._,
        ...R
      }[ut] === J;
    }) ? [
      ...C,
      g,
      j
    ] : C;
  }, []);
  return Hm(s, A, O, d?.class, d?.className);
};
function me(...s) {
  return km(s);
}
const _v = Km(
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
), It = X.forwardRef(
  ({ className: s, variant: m, size: d, ...o }, N) => /* @__PURE__ */ c.jsx(
    "button",
    {
      className: me(_v({ variant: m, size: d, className: s })),
      ref: N,
      ...o
    }
  )
);
It.displayName = "Button";
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Tv = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Jm = (...s) => s.filter((m, d, o) => !!m && m.trim() !== "" && o.indexOf(m) === d).join(" ").trim();
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var zv = {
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
const Ev = X.forwardRef(
  ({
    color: s = "currentColor",
    size: m = 24,
    strokeWidth: d = 2,
    absoluteStrokeWidth: o,
    className: N = "",
    children: _,
    iconNode: A,
    ...R
  }, O) => X.createElement(
    "svg",
    {
      ref: O,
      ...zv,
      width: m,
      height: m,
      stroke: s,
      strokeWidth: o ? Number(d) * 24 / Number(m) : d,
      className: Jm("lucide", N),
      ...R
    },
    [
      ...A.map(([C, T]) => X.createElement(C, T)),
      ...Array.isArray(_) ? _ : [_]
    ]
  )
);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vt = (s, m) => {
  const d = X.forwardRef(
    ({ className: o, ...N }, _) => X.createElement(Ev, {
      ref: _,
      iconNode: m,
      className: Jm(`lucide-${Tv(s)}`, o),
      ...N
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
const jv = [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
], $m = vt("Activity", jv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Cv = [
  ["path", { d: "M12 5v14", key: "s699le" }],
  ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
], Av = vt("ArrowDown", Cv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ov = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m4.9 4.9 14.2 14.2", key: "1m5liu" }]
], Mv = vt("Ban", Ov);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Dv = [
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
], Rv = vt("Cable", Dv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Hv = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], Ku = vt("Check", Hv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Uv = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], Zs = vt("ChevronDown", Uv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Bv = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]], qv = vt("ChevronUp", Bv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Vv = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
], Yv = vt("CircleAlert", Vv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Lv = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], Gv = vt("CircleCheck", Lv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qv = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]], Um = vt("Circle", Qv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xv = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
], Zv = vt("Clock", Xv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const kv = [
  ["path", { d: "M12 13v8", key: "1l5pq0" }],
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "m8 17 4-4 4 4", key: "1quai1" }]
], Kv = vt("CloudUpload", kv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Jv = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
], $v = vt("Copy", Jv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fv = [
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
], ku = vt("Cpu", Fv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Wv = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
], Fm = vt("FileText", Wv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Iv = [
  ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
  ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
], Pv = vt("Gauge", Iv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ty = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
], ey = vt("History", ty);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ay = [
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
], Wm = vt("Layers", ay);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ly = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]], gn = vt("LoaderCircle", ly);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ny = [
  ["path", { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9", key: "1vaf9d" }],
  ["path", { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5", key: "u1ii0m" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ["path", { d: "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5", key: "1j5fej" }],
  ["path", { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19", key: "10b0cb" }]
], Bm = vt("Radio", ny);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const iy = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], uy = vt("RefreshCw", iy);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const cy = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], ks = vt("RotateCcw", cy);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ry = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
], sy = vt("Search", ry);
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
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
], fy = vt("Send", oy);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const dy = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], qm = vt("ShieldCheck", dy);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const my = [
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
], Im = vt("Sparkles", my);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hy = [
  ["polyline", { points: "4 17 10 11 4 5", key: "akl6gq" }],
  ["line", { x1: "12", x2: "20", y1: "19", y2: "19", key: "q2wloq" }]
], Ys = vt("Terminal", hy);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gy = [
  ["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]
], vy = vt("Thermometer", gy);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yy = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
], by = vt("Trash2", yy);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const py = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
], Pm = vt("TriangleAlert", py);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xy = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
], wy = vt("Wifi", xy);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Sy = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], Ny = vt("X", Sy);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _y = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
], th = vt("Zap", _y), Ty = ({ candidates: s }) => {
  const m = re((R) => R.adoptCandidate), [d, o] = X.useState(null), [N, _] = X.useState(/* @__PURE__ */ new Set());
  if (!s || s.length === 0) return null;
  const A = async (R) => {
    o(R.entry_id);
    try {
      await m(R.entry_id) && _((C) => /* @__PURE__ */ new Set([...C, R.entry_id]));
    } finally {
      o(null);
    }
  };
  return /* @__PURE__ */ c.jsx("div", { className: "mb-6 space-y-2", children: s.map((R) => {
    const O = d === R.entry_id, C = N.has(R.entry_id);
    return /* @__PURE__ */ c.jsxs(
      "div",
      {
        className: "rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3",
        children: [
          /* @__PURE__ */ c.jsxs("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ c.jsx("div", { className: "p-2 rounded-lg bg-amber-500/20 text-amber-400 shrink-0", children: /* @__PURE__ */ c.jsx(th, { className: "h-4 w-4" }) }),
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
            It,
            {
              size: "sm",
              disabled: O || C,
              onClick: () => A(R),
              className: "text-xs bg-amber-600 hover:bg-amber-500 text-white shrink-0 font-medium flex items-center gap-1.5 self-start sm:self-center",
              children: [
                O ? /* @__PURE__ */ c.jsx(gn, { className: "h-3.5 w-3.5 animate-spin" }) : C ? /* @__PURE__ */ c.jsx(Ku, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
                /* @__PURE__ */ c.jsx("span", { children: C ? "Adopted" : O ? "Adopting..." : "Adopt into LinkerLabs" })
              ]
            }
          )
        ]
      },
      R.entry_id
    );
  }) });
};
function zy(s) {
  if (s == null || s === "") return "N/A";
  const m = typeof s == "number" ? s : parseInt(String(s), 10);
  if (isNaN(m)) return String(s);
  const d = Math.floor(m / 3600), o = Math.floor(m % 3600 / 60);
  return d > 24 ? `${Math.floor(d / 24)}d ${d % 24}h` : `${d}h ${o}m`;
}
function Ey(s) {
  return {
    mitsubishi: "Mitsubishi Electric (CN105)",
    daikin: "Daikin (S21)",
    midea: "Midea / Carrier / Pioneer",
    panasonic: "Panasonic (CZ-TACG1)",
    hisense: "Hisense (UART)"
  }[s.toLowerCase()] || s.toUpperCase();
}
function jy(s) {
  if (s == null || s === "")
    return { bars: 0, label: "Unknown", raw: "N/A", color: "text-slate-500" };
  const m = String(s), d = typeof s == "number" ? s : parseInt(m, 10);
  return isNaN(d) ? { bars: 0, label: m, raw: m, color: "text-slate-500" } : d >= -60 ? { bars: 4, label: `${d} dBm (Excellent)`, raw: `${d} dBm`, color: "text-emerald-400" } : d >= -70 ? { bars: 3, label: `${d} dBm (Good)`, raw: `${d} dBm`, color: "text-emerald-400" } : d >= -80 ? { bars: 2, label: `${d} dBm (Fair)`, raw: `${d} dBm`, color: "text-amber-400" } : { bars: 1, label: `${d} dBm (Weak)`, raw: `${d} dBm`, color: "text-rose-400" };
}
function Cy(s) {
  if (s == null || s === "")
    return { status: "normal", label: "N/A", volts: null, badgeClass: "text-slate-400" };
  const m = typeof s == "number" ? s : parseFloat(String(s));
  return isNaN(m) ? { status: "normal", label: String(s), volts: null, badgeClass: "text-slate-400" } : m >= 3.15 && m <= 3.45 ? { status: "normal", label: `${m.toFixed(2)}V`, volts: m, badgeClass: "text-emerald-400" } : m >= 3 && m <= 3.6 ? { status: "warning", label: `${m.toFixed(2)}V (Marginal)`, volts: m, badgeClass: "text-amber-400" } : { status: "critical", label: `${m.toFixed(2)}V (Fault)`, volts: m, badgeClass: "text-rose-400 font-bold" };
}
const eh = X.forwardRef(
  ({ className: s, value: m = 0, ...d }, o) => /* @__PURE__ */ c.jsx(
    "div",
    {
      ref: o,
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": m,
      className: me(
        "relative h-2.5 w-full overflow-hidden rounded-full bg-slate-800/80 border border-slate-700/50",
        s
      ),
      ...d,
      children: /* @__PURE__ */ c.jsx(
        "div",
        {
          className: "h-full bg-gradient-to-r from-sky-500 to-blue-600 transition-all duration-300",
          style: { width: `${Math.min(Math.max(m || 0, 0), 100)}%` }
        }
      )
    }
  )
);
eh.displayName = "Progress";
const di = X.createContext({
  open: !1,
  setOpen: () => {
  }
}), Vm = ({ value: s, onValueChange: m, disabled: d, children: o }) => {
  const [N, _] = X.useState(!1);
  return /* @__PURE__ */ c.jsx(
    di.Provider,
    {
      value: {
        value: s,
        onValueChange: m,
        open: N,
        setOpen: _,
        disabled: d
      },
      children: /* @__PURE__ */ c.jsx("div", { className: "relative w-full", children: o })
    }
  );
}, Ym = ({ placeholder: s }) => {
  const { value: m } = X.useContext(di);
  return /* @__PURE__ */ c.jsx("span", { className: "truncate block font-medium", children: m || s || "Select option..." });
}, Ls = X.forwardRef(({ className: s, children: m, ...d }, o) => {
  const { open: N, setOpen: _, disabled: A } = X.useContext(di);
  return /* @__PURE__ */ c.jsxs(
    "button",
    {
      ref: o,
      type: "button",
      disabled: A,
      onClick: () => !A && _(!N),
      className: me(
        "flex h-10 w-full items-center justify-between rounded-lg border border-[var(--ha-card-border,rgba(255,255,255,0.15))] bg-[var(--ha-card,#111827)] px-3.5 py-2 text-sm text-[var(--ha-text-primary,#f3f4f6)] shadow-sm placeholder:text-[var(--ha-text-secondary,#9ca3af)]/60 focus:outline-none focus:ring-1 focus:ring-sky-500 disabled:cursor-not-allowed disabled:opacity-50",
        s
      ),
      ...d,
      children: [
        /* @__PURE__ */ c.jsx("div", { className: "flex-1 text-left truncate", children: m }),
        /* @__PURE__ */ c.jsx(
          Zs,
          {
            className: me(
              "h-4 w-4 opacity-60 ml-2 shrink-0 transition-transform duration-150",
              N && "rotate-180"
            )
          }
        )
      ]
    }
  );
});
Ls.displayName = "SelectTrigger";
const Gs = X.forwardRef(({ className: s, children: m, ...d }, o) => {
  const { open: N, setOpen: _ } = X.useContext(di), A = X.useRef(null);
  return X.useEffect(() => {
    if (!N) return;
    const R = (C) => {
      const T = C.composedPath();
      if (A.current && !T.includes(A.current)) {
        const g = A.current.parentElement;
        (!g || !T.includes(g)) && _(!1);
      }
    }, O = (C) => {
      C.key === "Escape" && _(!1);
    };
    return window.addEventListener("pointerdown", R), window.addEventListener("keydown", O), () => {
      window.removeEventListener("pointerdown", R), window.removeEventListener("keydown", O);
    };
  }, [N, _]), N ? /* @__PURE__ */ c.jsx(
    "div",
    {
      ref: (R) => {
        A.current = R, typeof o == "function" ? o(R) : o && (o.current = R);
      },
      className: me(
        "absolute top-full left-0 mt-1.5 z-50 w-full min-w-[8rem] max-h-64 overflow-y-auto rounded-lg border border-[var(--ha-card-border,rgba(255,255,255,0.18))] bg-[var(--ha-card,#111827)] text-[var(--ha-text-primary,#f3f4f6)] shadow-2xl p-1.5 animate-in fade-in zoom-in-95 duration-100",
        s
      ),
      ...d,
      children: m
    }
  ) : null;
});
Gs.displayName = "SelectContent";
const Ay = X.forwardRef(({ className: s, ...m }, d) => /* @__PURE__ */ c.jsx(
  "div",
  {
    ref: d,
    className: me(
      "px-3 py-1.5 text-xs font-semibold text-[var(--ha-text-secondary,#9ca3af)]",
      s
    ),
    ...m
  }
));
Ay.displayName = "SelectLabel";
const Qs = X.forwardRef(({ className: s, children: m, value: d, ...o }, N) => {
  const { value: _, onValueChange: A, setOpen: R } = X.useContext(di), O = _ === d;
  return /* @__PURE__ */ c.jsxs(
    "div",
    {
      ref: N,
      role: "option",
      "aria-selected": O,
      onClick: () => {
        A?.(d), R(!1);
      },
      className: me(
        "relative flex w-full cursor-pointer select-none items-center rounded-md py-2 pl-3 pr-8 text-sm outline-none hover:bg-slate-800 hover:text-white transition-colors",
        O && "bg-slate-800 text-sky-400 font-semibold",
        s
      ),
      ...o,
      children: [
        /* @__PURE__ */ c.jsx("span", { className: "truncate", children: m }),
        O && /* @__PURE__ */ c.jsx("span", { className: "absolute right-2.5 flex h-4 w-4 items-center justify-center", children: /* @__PURE__ */ c.jsx(Ku, { className: "h-4 w-4 text-sky-400" }) })
      ]
    }
  );
});
Qs.displayName = "SelectItem";
const Oy = X.forwardRef(({ className: s, ...m }, d) => /* @__PURE__ */ c.jsx(
  "div",
  {
    ref: d,
    className: me("-mx-1 my-1 h-px bg-[var(--ha-card-border,rgba(255,255,255,0.1))]", s),
    ...m
  }
));
Oy.displayName = "SelectSeparator";
const ah = ({
  currentBrand: s,
  currentVersion: m,
  latestVersion: d,
  availableBrands: o,
  availableVersions: N,
  isOnline: _,
  isFlashing: A,
  progress: R,
  statusMessage: O,
  selectedBrand: C,
  selectedVersion: T,
  isSubmitting: g,
  errorMessage: j,
  onBrandChange: U,
  onVersionChange: G,
  onFlash: ut,
  buttonLabel: J,
  compact: dt = !1
}) => {
  const ht = C.toLowerCase() === s.toLowerCase() && T.toLowerCase() === m.toLowerCase(), kt = o.length > 0 ? o : [s], Ot = N.length > 0 ? N : [m];
  return /* @__PURE__ */ c.jsxs("div", { className: "space-y-3.5 font-sans", children: [
    !dt && /* @__PURE__ */ c.jsxs("div", { className: "text-sm font-semibold text-[var(--ha-text-secondary,#9ca3af)] flex items-center gap-2 mb-1.5", children: [
      /* @__PURE__ */ c.jsx(ku, { className: "h-4 w-4 text-sky-400" }),
      /* @__PURE__ */ c.jsx("span", { children: "Firmware Lifecycle & Differential Flashing" })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("label", { className: "text-xs font-semibold text-[var(--ha-text-secondary,#9ca3af)] mb-1.5 block", children: "HVAC Protocol Engine" }),
        /* @__PURE__ */ c.jsxs(
          Vm,
          {
            value: C,
            disabled: A || g,
            onValueChange: U,
            children: [
              /* @__PURE__ */ c.jsx(Ls, { children: /* @__PURE__ */ c.jsx(Ym, { placeholder: "Select HVAC brand" }) }),
              /* @__PURE__ */ c.jsx(Gs, { children: kt.map((jt) => /* @__PURE__ */ c.jsx(Qs, { value: jt, children: Ey(jt) }, jt)) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("label", { className: "text-xs font-semibold text-[var(--ha-text-secondary,#9ca3af)] mb-1.5 block", children: "Target Release" }),
        /* @__PURE__ */ c.jsxs(
          Vm,
          {
            value: T,
            disabled: A || g,
            onValueChange: G,
            children: [
              /* @__PURE__ */ c.jsx(Ls, { children: /* @__PURE__ */ c.jsx(Ym, { placeholder: "Select release" }) }),
              /* @__PURE__ */ c.jsx(Gs, { children: Ot.map((jt) => /* @__PURE__ */ c.jsxs(Qs, { value: jt, children: [
                jt,
                " ",
                jt === d ? "(Latest)" : ""
              ] }, jt)) })
            ]
          }
        )
      ] })
    ] }),
    A ? /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-sky-500/30 p-3.5 space-y-2.5", children: [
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
      /* @__PURE__ */ c.jsx(eh, { value: R, className: "h-2.5" })
    ] }) : /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-3 pt-1", children: [
      /* @__PURE__ */ c.jsxs(
        It,
        {
          size: "sm",
          onClick: ut,
          disabled: !_ || g,
          className: "h-10 px-4 text-sm font-medium bg-sky-600 hover:bg-sky-500 text-white flex items-center gap-2 shadow-sm",
          children: [
            /* @__PURE__ */ c.jsx(Kv, { className: "h-4 w-4" }),
            /* @__PURE__ */ c.jsx("span", { children: g ? "Initiating OTA..." : J || (ht ? "Re-flash Selected Firmware" : "Flash Differential Firmware") })
          ]
        }
      ),
      /* @__PURE__ */ c.jsx("span", { className: "text-xs font-mono text-[var(--ha-text-secondary,#9ca3af)] hidden sm:inline", children: "Port 3232 Direct LAN Push" })
    ] }),
    j && /* @__PURE__ */ c.jsxs("div", { className: "p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm flex items-center gap-2", children: [
      /* @__PURE__ */ c.jsx(Yv, { className: "h-4 w-4 shrink-0 text-rose-400" }),
      /* @__PURE__ */ c.jsx("span", { children: j })
    ] })
  ] });
};
function My(s, m) {
  const o = re((N) => N.hass);
  return X.useMemo(() => {
    const N = Object.values(s.diagnostics || {}), _ = (B) => {
      const ct = N.find(B);
      if (!ct) return null;
      const P = o?.states?.[ct.entity_id];
      return P && P.state !== "unavailable" && P.state !== "unknown" ? P.state : ct.state || null;
    }, A = _((B) => B.entity_id.includes("supply_voltage") || B.entity_id.includes("voltage")), O = _((B) => B.entity_id.includes("power_supply_fault")) === "on", C = Cy(A), T = _(
      (B) => B.entity_id.includes("bus_cable_disconnected") || B.entity_id.includes("silent")
    ), g = _((B) => B.entity_id.includes("bus_polarity")), j = _((B) => B.entity_id.includes("bus_protocol_port")) || "UART2 (CN105/S21)", U = T === "on", G = g === "on", ut = !U && !G, J = _((B) => B.entity_id.includes("reset_reason")) || "Power-on / Normal", dt = _((B) => B.entity_id.includes("boot_count")) || "1", ht = s.active_slot || "ota_0", kt = _((B) => B.entity_id.includes("outdoor_temperature")), Ot = _((B) => B.entity_id.includes("compressor_frequency")), jt = _((B) => B.entity_id.includes("wifi_signal") || B.entity_id.includes("wifi")), Ht = jy(jt), F = _((B) => B.entity_id.includes("uptime")), lt = zy(F), Ct = [];
    return O && Ct.push("24VAC / 3V3 Rail Power Fault Detected"), U && Ct.push("HVAC Comm Cable Disconnected or Silent"), G && Ct.push("HVAC UART Bus Polarity Reversed"), {
      voltage: {
        raw: A ? `${A} V` : "3.30 V",
        volts: C.volts,
        isFault: O,
        health: C
      },
      bus: {
        cableDisconnected: U,
        polarityReversed: G,
        port: j,
        isHealthy: ut
      },
      silicon: {
        resetReason: J,
        bootCount: dt,
        activeSlot: ht
      },
      hvac: {
        outdoorTemp: kt ? `${kt}°C` : null,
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
const Dy = ({
  node: s
}) => {
  const m = My(s), { voltage: d, bus: o, silicon: N, hvac: _, network: A, hasAlert: R, alertMessages: O } = m;
  return /* @__PURE__ */ c.jsxs("div", { className: "space-y-4", children: [
    R && /* @__PURE__ */ c.jsxs("div", { className: "p-3.5 rounded-lg border border-rose-500/30 bg-rose-500/10 text-rose-300 text-sm flex flex-wrap gap-4 items-center", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2 font-semibold text-rose-400", children: [
        /* @__PURE__ */ c.jsx(Pm, { className: "h-4 w-4" }),
        /* @__PURE__ */ c.jsx("span", { children: "Hardware Diagnostics Alert:" })
      ] }),
      O.map((C, T) => /* @__PURE__ */ c.jsxs("span", { children: [
        "• ",
        C
      ] }, T))
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 text-sm", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx(Bm, { className: "h-3.5 w-3.5 text-sky-400" }),
          " LAN Socket"
        ] }),
        /* @__PURE__ */ c.jsxs("span", { className: "font-mono text-[var(--ha-text-primary,#f3f4f6)] font-semibold text-sm mt-1 block truncate", children: [
          A.host,
          ":",
          A.port
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx(Wm, { className: "h-3.5 w-3.5 text-sky-400" }),
          " Boot Slot"
        ] }),
        /* @__PURE__ */ c.jsxs("span", { className: "font-mono text-sky-400 font-semibold text-sm mt-1 block", children: [
          N.activeSlot,
          " ",
          /* @__PURE__ */ c.jsx("span", { className: "text-xs text-[var(--ha-text-secondary,#9ca3af)] font-normal", children: "(Ping-Pong)" })
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx(
            th,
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
            Rv,
            {
              className: `h-3.5 w-3.5 ${o.isHealthy ? "text-emerald-400" : "text-rose-400"}`
            }
          ),
          " ",
          "HVAC Bus Cable"
        ] }),
        /* @__PURE__ */ c.jsx("span", { className: "text-[var(--ha-text-primary,#f3f4f6)] font-semibold text-sm mt-1 flex items-center gap-1", children: o.cableDisconnected ? /* @__PURE__ */ c.jsx("span", { className: "text-rose-400", children: "Disconnected" }) : o.polarityReversed ? /* @__PURE__ */ c.jsx("span", { className: "text-amber-400", children: "Polarity Inverted" }) : /* @__PURE__ */ c.jsxs("span", { className: "text-emerald-400 flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx(qm, { className: "h-3.5 w-3.5" }),
          o.port ? `Active (${o.port})` : "Active"
        ] }) })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx(wy, { className: `h-3.5 w-3.5 ${A.wifiSignal.color}` }),
          " Wi-Fi RSSI"
        ] }),
        /* @__PURE__ */ c.jsx(
          "span",
          {
            className: `font-mono font-semibold text-sm mt-1 block ${A.wifiSignal.color}`,
            children: A.wifiSignal.label
          }
        )
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx(Zv, { className: "h-3.5 w-3.5 text-[var(--ha-text-secondary,#9ca3af)]" }),
          " Uptime"
        ] }),
        /* @__PURE__ */ c.jsx("span", { className: "text-[var(--ha-text-primary,#f3f4f6)] font-semibold text-sm mt-1 block truncate", children: A.uptime })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx(ks, { className: "h-3.5 w-3.5 text-[var(--ha-text-secondary,#9ca3af)]" }),
          " Reset Reason"
        ] }),
        /* @__PURE__ */ c.jsx("span", { className: "text-[var(--ha-text-primary,#f3f4f6)] font-semibold text-sm mt-1 block truncate", children: N.resetReason })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx($m, { className: "h-3.5 w-3.5 text-[var(--ha-text-secondary,#9ca3af)]" }),
          " Boot Counter"
        ] }),
        /* @__PURE__ */ c.jsxs("span", { className: "font-mono text-[var(--ha-text-primary,#f3f4f6)] font-semibold text-sm mt-1 block", children: [
          "#",
          N.bootCount
        ] })
      ] }),
      _.outdoorTemp && /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx(vy, { className: "h-3.5 w-3.5 text-sky-400" }),
          " Outdoor Temp"
        ] }),
        /* @__PURE__ */ c.jsx("span", { className: "font-mono text-[var(--ha-text-primary,#f3f4f6)] font-semibold text-sm mt-1 block", children: _.outdoorTemp })
      ] }),
      _.compressorHz && /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx(Pv, { className: "h-3.5 w-3.5 text-amber-400" }),
          " Compressor"
        ] }),
        /* @__PURE__ */ c.jsx("span", { className: "font-mono text-[var(--ha-text-primary,#f3f4f6)] font-semibold text-sm mt-1 block", children: _.compressorHz })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx(qm, { className: "h-3.5 w-3.5 text-emerald-400" }),
          " Factory Calibration"
        ] }),
        /* @__PURE__ */ c.jsx("span", { className: "font-mono text-emerald-400 font-semibold text-sm mt-1 block truncate", children: "0xf000 (Locked)" })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx(Bm, { className: "h-3.5 w-3.5 text-[var(--ha-text-secondary,#9ca3af)]" }),
          " Hardware MAC"
        ] }),
        /* @__PURE__ */ c.jsx("span", { className: "font-mono text-[var(--ha-text-primary,#f3f4f6)] font-semibold text-sm mt-1 block truncate", children: s.mac })
      ] })
    ] })
  ] });
}, Ry = Km(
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
function Ju({ className: s, variant: m, ...d }) {
  return /* @__PURE__ */ c.jsx("div", { className: me(Ry({ variant: m }), s), ...d });
}
const lh = ({ isOnline: s, className: m = "" }) => /* @__PURE__ */ c.jsx("div", { className: `relative flex items-center justify-center shrink-0 ${m}`, children: s ? /* @__PURE__ */ c.jsxs("span", { className: "relative flex h-2.5 w-2.5", children: [
  /* @__PURE__ */ c.jsx("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" }),
  /* @__PURE__ */ c.jsx("span", { className: "relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" })
] }) : /* @__PURE__ */ c.jsx("span", { className: "inline-flex rounded-full h-2.5 w-2.5 bg-rose-500" }) }), Hy = ({ isOnline: s, showLabel: m = !0, className: d = "" }) => /* @__PURE__ */ c.jsxs(
  "div",
  {
    className: `inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium border ${s ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400" : "border-rose-500/20 bg-rose-500/10 text-rose-400"} ${d}`,
    children: [
      /* @__PURE__ */ c.jsx(lh, { isOnline: s }),
      m && /* @__PURE__ */ c.jsx("span", { className: "font-sans text-[11px] font-medium", children: s ? "Online" : "Offline" })
    ]
  }
), nh = ({ brand: s, className: m = "" }) => /* @__PURE__ */ c.jsx(Ju, { variant: "brand", className: m, children: s.toUpperCase() }), ih = ({ version: s, hasUpdate: m = !1, className: d = "" }) => /* @__PURE__ */ c.jsxs(
  Ju,
  {
    variant: m ? "version" : "outline",
    className: `${m ? "border-amber-500/40 text-amber-300 font-semibold" : "border-slate-700/60 text-slate-300"} ${d}`,
    children: [
      m && /* @__PURE__ */ c.jsx(Im, { className: "h-2.5 w-2.5 mr-1 text-amber-400" }),
      "v",
      s,
      m && " (Update)"
    ]
  }
), uh = ({ slot: s, className: m = "" }) => /* @__PURE__ */ c.jsxs(Ju, { variant: "slot", className: m, children: [
  /* @__PURE__ */ c.jsx(Wm, { className: "h-2.5 w-2.5 mr-1" }),
  s
] }), Uy = ({ progress: s, className: m = "" }) => /* @__PURE__ */ c.jsx(
  Ju,
  {
    variant: "flashing",
    className: `flex items-center gap-1.5 animate-pulse ${m}`,
    children: /* @__PURE__ */ c.jsxs("span", { children: [
      "Flashing ",
      Math.round(s),
      "%"
    ] })
  }
), By = ({ rev: s, className: m = "" }) => /* @__PURE__ */ c.jsx(
  "span",
  {
    className: `text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700/60 ${m}`,
    children: s
  }
), qy = ({
  node: s,
  isExpanded: m,
  selectedBrand: d,
  selectedVersion: o,
  isSubmitting: N,
  errorMessage: _,
  onToggle: A,
  onBrandChange: R,
  onVersionChange: O,
  onFlash: C
}) => {
  const T = re((G) => G.setActiveModal), g = re((G) => G.cancelFlash), j = s.is_online !== !1, U = !!s.latest_version && s.latest_version !== s.installed_version;
  return /* @__PURE__ */ c.jsxs(
    "div",
    {
      className: `rounded-xl border border-[var(--ha-card-border,rgba(255,255,255,0.12))] bg-[var(--ha-card,#111827)] shadow-sm transition-all mb-4 ${m ? "overflow-visible" : "overflow-hidden"}`,
      children: [
        /* @__PURE__ */ c.jsxs(
          "div",
          {
            onClick: () => A(s.node_id),
            className: "flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-4.5 cursor-pointer hover:bg-slate-800/30 transition-colors gap-3 select-none",
            children: [
              /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-3.5 min-w-0", children: [
                /* @__PURE__ */ c.jsx(
                  "div",
                  {
                    className: `p-2 rounded-lg border transition-transform duration-200 shrink-0 ${m ? "bg-slate-800 border-slate-700 rotate-180" : "bg-slate-900 border-[var(--ha-card-border,rgba(255,255,255,0.12))]"}`,
                    children: /* @__PURE__ */ c.jsx(Zs, { className: "h-4 w-4 text-[var(--ha-text-secondary,#9ca3af)]" })
                  }
                ),
                /* @__PURE__ */ c.jsx(lh, { isOnline: j }),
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
                s.ota_in_progress && /* @__PURE__ */ c.jsx(Uy, { progress: s.ota_progress }),
                /* @__PURE__ */ c.jsx(nh, { brand: s.brand }),
                /* @__PURE__ */ c.jsx(uh, { slot: s.active_slot }),
                /* @__PURE__ */ c.jsx(
                  ih,
                  {
                    version: s.installed_version,
                    hasUpdate: U
                  }
                )
              ] })
            ]
          }
        ),
        m && /* @__PURE__ */ c.jsxs("div", { className: "p-4 sm:p-5 pt-3 border-t border-[var(--ha-card-border,rgba(255,255,255,0.12))] bg-[var(--ha-bg,#0b0f19)]/60 space-y-5 overflow-visible animate-in fade-in-50 duration-150", children: [
          /* @__PURE__ */ c.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2.5 pb-3 border-b border-[var(--ha-card-border,rgba(255,255,255,0.1))]", children: [
            /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2.5", children: [
              /* @__PURE__ */ c.jsxs(
                It,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (G) => {
                    G.stopPropagation(), T("restart", s);
                  },
                  className: "h-9 px-3 text-sm border-[var(--ha-card-border,rgba(255,255,255,0.15))] bg-[var(--ha-card,#111827)] text-[var(--ha-text-primary,#f3f4f6)] hover:bg-slate-800 flex items-center gap-2",
                  children: [
                    /* @__PURE__ */ c.jsx(ks, { className: "h-4 w-4 text-amber-400" }),
                    /* @__PURE__ */ c.jsx("span", { children: "Restart" })
                  ]
                }
              ),
              /* @__PURE__ */ c.jsxs(
                It,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (G) => {
                    G.stopPropagation(), T("rollback", s);
                  },
                  className: "h-9 px-3 text-sm border-[var(--ha-card-border,rgba(255,255,255,0.15))] bg-[var(--ha-card,#111827)] text-[var(--ha-text-primary,#f3f4f6)] hover:bg-slate-800 flex items-center gap-2",
                  children: [
                    /* @__PURE__ */ c.jsx(ey, { className: "h-4 w-4 text-sky-400" }),
                    /* @__PURE__ */ c.jsx("span", { children: "Slot Rollback" })
                  ]
                }
              ),
              /* @__PURE__ */ c.jsxs(
                It,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (G) => {
                    G.stopPropagation(), T("changelog", s);
                  },
                  className: "h-9 px-3 text-sm border-[var(--ha-card-border,rgba(255,255,255,0.15))] bg-[var(--ha-card,#111827)] text-[var(--ha-text-primary,#f3f4f6)] hover:bg-slate-800 flex items-center gap-2",
                  children: [
                    /* @__PURE__ */ c.jsx(Fm, { className: "h-4 w-4 text-[var(--ha-text-secondary,#9ca3af)]" }),
                    /* @__PURE__ */ c.jsx("span", { children: "Changelog" })
                  ]
                }
              ),
              /* @__PURE__ */ c.jsxs(
                It,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (G) => {
                    G.stopPropagation(), T("terminal", s);
                  },
                  className: "h-9 px-3 text-sm border-[var(--ha-card-border,rgba(255,255,255,0.15))] bg-[var(--ha-card,#111827)] text-[var(--ha-text-primary,#f3f4f6)] hover:bg-slate-800 flex items-center gap-2",
                  title: "Open live on-demand diagnostic stream and bus sniffer",
                  children: [
                    /* @__PURE__ */ c.jsx(Ys, { className: "h-4 w-4 text-emerald-400" }),
                    /* @__PURE__ */ c.jsx("span", { children: "Live Terminal" })
                  ]
                }
              )
            ] }),
            s.ota_in_progress && /* @__PURE__ */ c.jsxs(
              It,
              {
                variant: "destructive",
                size: "sm",
                onClick: (G) => {
                  G.stopPropagation(), g(s.entry_id);
                },
                className: "h-9 px-3 text-sm bg-rose-600/20 text-rose-300 border border-rose-500/30 hover:bg-rose-600/40 flex items-center gap-1.5",
                children: [
                  /* @__PURE__ */ c.jsx(Mv, { className: "h-4 w-4" }),
                  /* @__PURE__ */ c.jsx("span", { children: "Cancel OTA" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ c.jsxs("div", { children: [
            /* @__PURE__ */ c.jsxs("div", { className: "text-sm font-semibold text-[var(--ha-text-secondary,#9ca3af)] flex items-center gap-2 mb-3", children: [
              /* @__PURE__ */ c.jsx($m, { className: "h-4 w-4 text-sky-400" }),
              /* @__PURE__ */ c.jsx("span", { children: "Hardware & Bus Diagnostics" })
            ] }),
            /* @__PURE__ */ c.jsx(Dy, { node: s })
          ] }),
          /* @__PURE__ */ c.jsx("div", { className: "pt-3 border-t border-[var(--ha-card-border,rgba(255,255,255,0.1))] overflow-visible", children: /* @__PURE__ */ c.jsx(
            ah,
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
              isSubmitting: N,
              errorMessage: _,
              onBrandChange: (G) => R(s.node_id, G),
              onVersionChange: (G) => O(s.node_id, G),
              onFlash: () => C(s)
            }
          ) })
        ] })
      ]
    }
  );
};
var Vy = Gm();
const Ks = X.createContext({}), Js = ({ open: s, onOpenChange: m, children: d }) => /* @__PURE__ */ c.jsx(Ks.Provider, { value: { open: s, onOpenChange: m }, children: d }), ch = X.forwardRef(({ className: s, ...m }, d) => {
  const { onOpenChange: o } = X.useContext(Ks);
  return /* @__PURE__ */ c.jsx(
    "div",
    {
      ref: d,
      onClick: () => o?.(!1),
      className: me(
        "fixed inset-0 z-50 bg-black/80 backdrop-blur-xs transition-opacity animate-in fade-in duration-150",
        s
      ),
      ...m
    }
  );
});
ch.displayName = "DialogOverlay";
const $u = X.forwardRef(({ className: s, children: m, ...d }, o) => {
  const { open: N, onOpenChange: _ } = X.useContext(Ks), A = gv();
  if (X.useEffect(() => {
    if (!N) return;
    const O = (C) => {
      C.key === "Escape" && _?.(!1);
    };
    return window.addEventListener("keydown", O), () => window.removeEventListener("keydown", O);
  }, [N, _]), !N) return null;
  const R = /* @__PURE__ */ c.jsxs("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4", children: [
    /* @__PURE__ */ c.jsx(ch, {}),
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
          m,
          /* @__PURE__ */ c.jsxs(
            "button",
            {
              onClick: () => _?.(!1),
              className: "absolute right-4 top-4 rounded-sm text-slate-400 hover:text-white transition-opacity focus:outline-none",
              children: [
                /* @__PURE__ */ c.jsx(Ny, { className: "h-4 w-4" }),
                /* @__PURE__ */ c.jsx("span", { className: "sr-only", children: "Close" })
              ]
            }
          )
        ]
      }
    )
  ] });
  return A ? Vy.createPortal(R, A) : R;
});
$u.displayName = "DialogContent";
const Fu = ({
  className: s,
  ...m
}) => /* @__PURE__ */ c.jsx(
  "div",
  {
    className: me(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      s
    ),
    ...m
  }
);
Fu.displayName = "DialogHeader";
const $s = ({
  className: s,
  ...m
}) => /* @__PURE__ */ c.jsx(
  "div",
  {
    className: me(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      s
    ),
    ...m
  }
);
$s.displayName = "DialogFooter";
const Wu = X.forwardRef(({ className: s, ...m }, d) => /* @__PURE__ */ c.jsx(
  "h2",
  {
    ref: d,
    className: me(
      "text-lg font-semibold leading-none tracking-tight text-foreground",
      s
    ),
    ...m
  }
));
Wu.displayName = "DialogTitle";
const Iu = X.forwardRef(({ className: s, ...m }, d) => /* @__PURE__ */ c.jsx(
  "p",
  {
    ref: d,
    className: me("text-sm text-muted-foreground", s),
    ...m
  }
));
Iu.displayName = "DialogDescription";
const Lm = ({
  open: s,
  onClose: m,
  title: d,
  description: o,
  icon: N,
  iconContainerClass: _ = "bg-amber-500/10 text-amber-400 border border-amber-500/20",
  confirmLabel: A,
  confirmingLabel: R,
  confirmedLabel: O,
  confirmButtonClass: C = "bg-amber-600 hover:bg-amber-500 text-white",
  onConfirm: T
}) => {
  const [g, j] = X.useState(!1), [U, G] = X.useState(!1), ut = () => {
    g || (G(!1), m());
  }, J = async () => {
    j(!0);
    try {
      await T(), G(!0), setTimeout(() => {
        ut();
      }, 1200);
    } finally {
      j(!1);
    }
  };
  return /* @__PURE__ */ c.jsx(Js, { open: s, onOpenChange: ut, children: /* @__PURE__ */ c.jsxs($u, { className: "max-w-md bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] text-[var(--ha-text-primary,#f3f4f6)] rounded-xl shadow-2xl", children: [
    /* @__PURE__ */ c.jsxs(Fu, { children: [
      /* @__PURE__ */ c.jsx(
        "div",
        {
          className: `h-10 w-10 rounded-xl flex items-center justify-center mb-2 ${_}`,
          children: N
        }
      ),
      /* @__PURE__ */ c.jsx(Wu, { className: "text-base font-semibold text-[var(--ha-text-primary,#f3f4f6)]", children: d }),
      /* @__PURE__ */ c.jsx(Iu, { className: "text-xs text-[var(--ha-text-secondary,#9ca3af)] pt-1 leading-relaxed", children: o })
    ] }),
    /* @__PURE__ */ c.jsxs($s, { className: "mt-4 gap-2", children: [
      /* @__PURE__ */ c.jsx(
        It,
        {
          variant: "outline",
          size: "sm",
          disabled: g,
          onClick: ut,
          className: "text-xs border-[var(--ha-card-border,rgba(255,255,255,0.15))] bg-[var(--ha-bg,#0b0f19)] text-[var(--ha-text-secondary,#9ca3af)] hover:text-white",
          children: "Cancel"
        }
      ),
      /* @__PURE__ */ c.jsxs(
        It,
        {
          size: "sm",
          disabled: g || U,
          onClick: J,
          className: `text-xs font-medium flex items-center gap-1.5 transition-colors ${C}`,
          children: [
            g ? /* @__PURE__ */ c.jsx(gn, { className: "h-3.5 w-3.5 animate-spin" }) : U ? /* @__PURE__ */ c.jsx(Ku, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
            /* @__PURE__ */ c.jsx("span", { children: U ? O : g ? R : A })
          ]
        }
      )
    ] })
  ] }) });
}, Yy = () => {
  const {
    activeModal: s,
    setActiveModal: m,
    restartNode: d,
    rollbackNode: o,
    getReleaseNotes: N
  } = re(), [_, A] = X.useState(!1), [R, O] = X.useState(null), C = s.node, T = s.type !== null && C !== null;
  X.useEffect(() => {
    if (s.type === "changelog" && C) {
      A(!0);
      const j = C.latest_version || C.installed_version;
      N(j).then((U) => {
        O(
          U || "No release notes available for this version."
        );
      }).finally(() => A(!1));
    } else
      O(null);
  }, [s.type, C, N]);
  const g = () => {
    m(null);
  };
  return !T || !C ? null : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(
      Lm,
      {
        open: s.type === "restart",
        onClose: g,
        icon: /* @__PURE__ */ c.jsx(ks, { className: "h-5 w-5" }),
        iconContainerClass: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
        title: `Restart Controller (${C.mac_suffix})?`,
        description: /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          "This triggers a software reboot of ",
          /* @__PURE__ */ c.jsx("strong", { children: C.name }),
          " on IP",
          " ",
          C.host,
          ". HVAC communication will momentarily pause and resume in ~5 seconds."
        ] }),
        confirmLabel: "Confirm Restart",
        confirmingLabel: "Rebooting...",
        confirmedLabel: "Reboot Signal Sent",
        confirmButtonClass: "bg-amber-600 hover:bg-amber-500 text-white",
        onConfirm: async () => {
          await d(C.entry_id);
        }
      }
    ),
    /* @__PURE__ */ c.jsx(
      Lm,
      {
        open: s.type === "rollback",
        onClose: g,
        icon: /* @__PURE__ */ c.jsx(Pm, { className: "h-5 w-5" }),
        iconContainerClass: "bg-rose-500/10 text-rose-400 border border-rose-500/20",
        title: "Rollback Active Boot Partition?",
        description: /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          "The controller will immediately toggle its active partition from",
          " ",
          /* @__PURE__ */ c.jsx("span", { className: "font-mono text-sky-400 font-semibold", children: C.active_slot }),
          " ",
          "to the alternate slot",
          " ",
          /* @__PURE__ */ c.jsx("span", { className: "font-mono text-sky-400 font-semibold", children: C.active_slot === "ota_0" ? "ota_1" : "ota_0" }),
          ". Use this if a recent firmware or brand change resulted in communication errors."
        ] }),
        confirmLabel: "Execute Rollback",
        confirmingLabel: "Toggling Slot...",
        confirmedLabel: "Partition Toggled",
        confirmButtonClass: "bg-rose-600 hover:bg-rose-500 text-white",
        onConfirm: async () => {
          await o(C.entry_id);
        }
      }
    ),
    s.type === "changelog" && /* @__PURE__ */ c.jsx(Js, { open: !0, onOpenChange: g, children: /* @__PURE__ */ c.jsxs($u, { className: "max-w-xl bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] text-[var(--ha-text-primary,#f3f4f6)] max-h-[80vh] flex flex-col rounded-xl shadow-2xl", children: [
      /* @__PURE__ */ c.jsxs(Fu, { children: [
        /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ c.jsx(Fm, { className: "h-5 w-5 text-sky-400" }),
          /* @__PURE__ */ c.jsxs(Wu, { className: "text-base text-[var(--ha-text-primary,#f3f4f6)] font-semibold", children: [
            "Firmware Changelog —",
            " ",
            C.latest_version || C.installed_version
          ] })
        ] }),
        /* @__PURE__ */ c.jsx(Iu, { className: "text-xs text-[var(--ha-text-secondary,#9ca3af)] mt-1", children: "Official release notes and differential update summary from GitHub Releases." })
      ] }),
      /* @__PURE__ */ c.jsx("div", { className: "flex-1 overflow-y-auto my-3 p-3.5 rounded-lg bg-[var(--ha-bg,#0b0f19)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] font-mono text-xs text-[var(--ha-text-primary,#f3f4f6)] whitespace-pre-wrap leading-relaxed select-text shadow-inner", children: _ ? /* @__PURE__ */ c.jsxs("div", { className: "flex items-center justify-center p-8 gap-2 text-[var(--ha-text-secondary,#9ca3af)]", children: [
        /* @__PURE__ */ c.jsx(gn, { className: "h-4 w-4 animate-spin text-sky-400" }),
        /* @__PURE__ */ c.jsx("span", { children: "Loading release notes..." })
      ] }) : R }),
      /* @__PURE__ */ c.jsx($s, { children: /* @__PURE__ */ c.jsx(
        It,
        {
          variant: "outline",
          size: "sm",
          onClick: g,
          className: "text-xs border-[var(--ha-card-border,rgba(255,255,255,0.15))] bg-[var(--ha-bg,#0b0f19)] text-[var(--ha-text-secondary,#9ca3af)] hover:text-white",
          children: "Close"
        }
      ) })
    ] }) })
  ] });
};
function Ly(s = /* @__PURE__ */ new Date()) {
  const m = (d, o = 2) => String(d).padStart(o, "0");
  return `${m(s.getHours())}:${m(s.getMinutes())}:${m(s.getSeconds())}.${m(s.getMilliseconds(), 3)}`;
}
const Gy = () => {
  const { activeModal: s, setActiveModal: m, subscribeTerminal: d, sendTerminalData: o } = re(), N = s.type === "terminal" ? s.node : null, _ = s.type === "terminal" && N !== null, [A, R] = X.useState([]), [O, C] = X.useState("connecting"), [T, g] = X.useState(""), [j, U] = X.useState(!0), [G, ut] = X.useState(!1), [J, dt] = X.useState(""), [ht, kt] = X.useState(!1), Ot = X.useRef(null);
  X.useEffect(() => {
    if (!_ || !N) return;
    R([]), C("connecting"), g("");
    let B, ct = !0;
    return d(
      N.entry_id,
      (P) => {
        ct && R((Bt) => [...Bt.slice(-499), P]);
      },
      (P) => {
        ct && R(P);
      },
      (P, Bt) => {
        ct && (C(
          P
        ), Bt && g(Bt));
      }
    ).then((P) => {
      ct ? B = P : P();
    }), () => {
      ct = !1, B && B();
    };
  }, [_, N, d]), X.useEffect(() => {
    j && Ot.current && (Ot.current.scrollTop = Ot.current.scrollHeight);
  }, [A, j]);
  const jt = () => {
    if (!Ot.current) return;
    const { scrollTop: B, scrollHeight: ct, clientHeight: P } = Ot.current, Bt = ct - B - P < 40;
    Bt !== j && U(Bt);
  }, Ht = () => {
    m(null);
  }, F = () => {
    if (A.length === 0) return;
    const B = A.map((ct) => `[${ct.timestamp}] ${ct.text}`).join(`
`);
    navigator.clipboard.writeText(B), ut(!0), setTimeout(() => ut(!1), 2e3);
  }, lt = () => {
    R([]);
  }, Ct = X.useCallback(
    async (B) => {
      const ct = (B ?? J).trim();
      if (!(!ct || !N || ht)) {
        kt(!0);
        try {
          const P = Ly();
          R((Bt) => [
            ...Bt.slice(-499),
            { timestamp: P, text: `> ${ct}`, level: "tx" }
          ]), await o(N.entry_id, ct), B || dt("");
        } finally {
          kt(!1);
        }
      }
    },
    [J, N, ht, o]
  );
  return !_ || !N ? null : /* @__PURE__ */ c.jsx(Js, { open: !0, onOpenChange: Ht, children: /* @__PURE__ */ c.jsxs($u, { className: "max-w-4xl max-h-[92vh] flex flex-col p-4 sm:p-6 bg-slate-950 border border-slate-800 text-slate-100 rounded-xl shadow-2xl", children: [
    /* @__PURE__ */ c.jsx(Fu, { className: "border-b border-slate-800 pb-3", children: /* @__PURE__ */ c.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ c.jsx("div", { className: "h-9 w-9 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center", children: /* @__PURE__ */ c.jsx(Ys, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsxs(Wu, { className: "text-base text-white font-semibold flex items-center gap-2", children: [
            /* @__PURE__ */ c.jsx("span", { children: "Diagnostic Stream" }),
            /* @__PURE__ */ c.jsxs("span", { className: "font-mono text-xs font-normal text-slate-400", children: [
              "(",
              N.name || "OpenHVAC",
              " • ",
              N.host,
              ":8888)"
            ] })
          ] }),
          /* @__PURE__ */ c.jsx(Iu, { className: "text-xs text-slate-400 mt-0.5", children: "On-demand raw diagnostic TCP stream and RS-485/UART bus monitor" })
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
            /* @__PURE__ */ c.jsx(gn, { className: "h-3 w-3 animate-spin text-amber-400" }),
            /* @__PURE__ */ c.jsx("span", { className: "text-amber-400", children: "Connecting..." })
          ] }),
          O === "disconnected" && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
            /* @__PURE__ */ c.jsx(Um, { className: "h-2 w-2 text-slate-500" }),
            /* @__PURE__ */ c.jsx("span", { className: "text-slate-400", children: "Disconnected" })
          ] }),
          O === "error" && /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
            /* @__PURE__ */ c.jsx(Um, { className: "h-2 w-2 text-rose-500" }),
            /* @__PURE__ */ c.jsx("span", { className: "text-rose-400", title: T, children: "Error" })
          ] })
        ] }),
        /* @__PURE__ */ c.jsx(
          It,
          {
            variant: "outline",
            size: "sm",
            onClick: F,
            disabled: A.length === 0,
            className: "h-8 px-2.5 text-xs border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800 flex items-center gap-1.5",
            title: "Copy console logs to clipboard",
            children: G ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
              /* @__PURE__ */ c.jsx(Ku, { className: "h-3.5 w-3.5 text-emerald-400" }),
              /* @__PURE__ */ c.jsx("span", { className: "text-emerald-400", children: "Copied" })
            ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
              /* @__PURE__ */ c.jsx($v, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ c.jsx("span", { children: "Copy" })
            ] })
          }
        ),
        /* @__PURE__ */ c.jsxs(
          It,
          {
            variant: "outline",
            size: "sm",
            onClick: lt,
            disabled: A.length === 0,
            className: "h-8 px-2.5 text-xs border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800 flex items-center gap-1.5",
            title: "Clear terminal buffer",
            children: [
              /* @__PURE__ */ c.jsx(by, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ c.jsx("span", { children: "Clear" })
            ]
          }
        ),
        /* @__PURE__ */ c.jsxs(
          It,
          {
            variant: "outline",
            size: "sm",
            onClick: () => U((B) => !B),
            className: `h-8 px-2.5 text-xs border-slate-800 flex items-center gap-1.5 ${j ? "bg-slate-800 text-sky-400 border-sky-500/30" : "bg-slate-900 text-slate-400 hover:bg-slate-800"}`,
            title: "Toggle sticky auto-scroll",
            children: [
              /* @__PURE__ */ c.jsx(Av, { className: "h-3.5 w-3.5" }),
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
        children: A.length === 0 ? /* @__PURE__ */ c.jsx("div", { className: "h-full flex flex-col items-center justify-center text-slate-500 py-16", children: O === "connecting" ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          /* @__PURE__ */ c.jsx(gn, { className: "h-6 w-6 animate-spin text-amber-400 mb-2" }),
          /* @__PURE__ */ c.jsxs("p", { children: [
            "Connecting to ",
            N.host,
            ":8888..."
          ] }),
          /* @__PURE__ */ c.jsx("p", { className: "text-[11px] text-slate-600 mt-1", children: "Opening raw TCP diagnostic stream socket on demand" })
        ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
          /* @__PURE__ */ c.jsx(Ys, { className: "h-8 w-8 text-slate-600 mb-2" }),
          /* @__PURE__ */ c.jsx("p", { children: "Stream connected. Awaiting HVAC frames or telemetry..." })
        ] }) }) : /* @__PURE__ */ c.jsx("div", { className: "space-y-0.5", children: A.map((B, ct) => {
          let P = "text-slate-300";
          return B.level === "rx" ? P = "text-emerald-400" : B.level === "tx" ? P = "text-cyan-400" : B.level === "error" ? P = "text-rose-400 font-semibold" : B.level === "warn" ? P = "text-amber-400" : B.level === "system" && (P = "text-purple-400"), /* @__PURE__ */ c.jsxs(
            "div",
            {
              className: "flex items-start gap-2 py-0.5 hover:bg-slate-900/50 rounded px-1",
              children: [
                /* @__PURE__ */ c.jsx("span", { className: "text-slate-600 select-none shrink-0 font-mono text-[11px]", children: B.timestamp }),
                /* @__PURE__ */ c.jsx("span", { className: `break-all ${P}`, children: B.text })
              ]
            },
            ct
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
                  value: J,
                  onChange: (B) => dt(B.target.value),
                  placeholder: "Type command or packet bytes (e.g. status) and press Enter...",
                  disabled: O !== "connected" || ht,
                  className: "w-full pl-7 pr-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 disabled:opacity-50"
                }
              )
            ] }),
            /* @__PURE__ */ c.jsxs(
              It,
              {
                type: "submit",
                size: "sm",
                disabled: O !== "connected" || !J.trim() || ht,
                className: "h-9 px-4 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium rounded-lg flex items-center gap-1.5",
                children: [
                  ht ? /* @__PURE__ */ c.jsx(gn, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ c.jsx(fy, { className: "h-3.5 w-3.5" }),
                  /* @__PURE__ */ c.jsx("span", { children: "Send" })
                ]
              }
            )
          ]
        }
      )
    ] })
  ] }) });
}, Xu = ({
  id: s,
  label: m,
  count: d,
  active: o,
  onClick: N
}) => /* @__PURE__ */ c.jsxs(
  "button",
  {
    onClick: () => N(s),
    className: `px-3 py-1.5 text-sm rounded-lg font-medium transition-colors flex items-center gap-2 shrink-0 select-none ${o ? "bg-sky-500 text-white shadow-sm" : "bg-[var(--ha-bg,#0b0f19)] text-[var(--ha-text-secondary,#9ca3af)] hover:text-white border border-[var(--ha-card-border,rgba(255,255,255,0.12))]"}`,
    children: [
      /* @__PURE__ */ c.jsx("span", { children: m }),
      /* @__PURE__ */ c.jsx(
        "span",
        {
          className: `text-xs px-2 py-0.5 rounded-full ${o ? "bg-white/20 text-white font-semibold" : "bg-slate-800 text-slate-300"}`,
          children: d
        }
      )
    ]
  }
), Qy = () => {
  const {
    hass: s,
    fleetNodes: m,
    unmanagedCandidates: d,
    isRefreshing: o,
    expandedNodes: N,
    searchQuery: _,
    filterStatus: A,
    selectedBrands: R,
    selectedVersions: O,
    submitting: C,
    errors: T,
    setSearchQuery: g,
    setFilterStatus: j,
    expandAll: U,
    collapseAll: G,
    subscribeFleet: ut,
    refreshFleet: J,
    probeNode: dt,
    toggleAccordion: ht,
    setSelectedBrand: kt,
    setSelectedVersion: Ot,
    flashNode: jt,
    batchFlash: Ht
  } = re(), F = X.useRef(null);
  X.useEffect(() => {
    let tt;
    return ut().then((nt) => {
      tt = nt;
    }), dt(), () => {
      tt && tt();
    };
  }, [ut, dt]), X.useEffect(() => {
    const tt = F.current;
    if (!tt) return;
    let nt = tt.querySelector("ha-menu-button");
    nt || (nt = document.createElement("ha-menu-button"), tt.appendChild(nt)), s && (nt.hass = s);
  }, [s]);
  const lt = X.useMemo(() => {
    const tt = _.toLowerCase().trim();
    return m.filter((nt) => {
      if (A === "online" && nt.is_online === !1 || A === "offline" && nt.is_online !== !1 || A === "outdated" && (!nt.latest_version || nt.latest_version === nt.installed_version))
        return !1;
      if (tt) {
        const M = (nt.name || "").toLowerCase().includes(tt), Q = (nt.area || "").toLowerCase().includes(tt), $ = (nt.host || "").toLowerCase().includes(tt), Nt = (nt.mac || "").toLowerCase().includes(tt), yt = (nt.brand || "").toLowerCase().includes(tt), xe = (nt.mac_suffix || "").toLowerCase().includes(tt);
        return M || Q || $ || Nt || yt || xe;
      }
      return !0;
    });
  }, [m, _, A]), Ct = m.length, B = m.filter((tt) => tt.is_online !== !1).length, ct = Ct - B, P = m.filter(
    (tt) => tt.latest_version && tt.latest_version !== tt.installed_version
  ).length, Bt = m.length > 0 && N.size === m.length;
  return /* @__PURE__ */ c.jsxs("div", { className: "min-h-full flex flex-col bg-[var(--ha-bg,#0b0f19)] text-[var(--ha-text-primary,#f3f4f6)] font-sans selection:bg-sky-500/30", children: [
    /* @__PURE__ */ c.jsx(Yy, {}),
    /* @__PURE__ */ c.jsx(Gy, {}),
    /* @__PURE__ */ c.jsxs("header", { className: "flex items-center justify-between border-b border-[var(--ha-card-border,rgba(255,255,255,0.12))] bg-[var(--ha-card,#111827)] px-4 sm:px-6 py-4 shadow-sm", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-3.5", children: [
        /* @__PURE__ */ c.jsx(
          "div",
          {
            ref: F,
            className: "flex items-center md:hidden"
          }
        ),
        /* @__PURE__ */ c.jsx("div", { className: "h-10 w-10 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0", children: /* @__PURE__ */ c.jsx(ku, { className: "h-6 w-6" }) }),
        /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsx("h1", { className: "text-lg sm:text-xl font-bold text-[var(--ha-text-primary,#f3f4f6)] tracking-tight", children: "LinkerLabs Firmware Supervisory" }),
          /* @__PURE__ */ c.jsx("p", { className: "text-sm text-[var(--ha-text-secondary,#9ca3af)] hidden sm:block", children: "OpenHVAC controller fleet & differential firmware manager" })
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2.5", children: [
        P > 0 && /* @__PURE__ */ c.jsxs(
          It,
          {
            size: "sm",
            onClick: () => Ht(),
            className: "hidden md:flex text-sm bg-amber-600 hover:bg-amber-500 text-white font-medium items-center gap-2 h-9 px-3.5",
            children: [
              /* @__PURE__ */ c.jsx(Im, { className: "h-4 w-4" }),
              /* @__PURE__ */ c.jsxs("span", { children: [
                "Update All (",
                P,
                ")"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ c.jsxs(
          It,
          {
            variant: "outline",
            size: "sm",
            disabled: o,
            onClick: () => J(),
            className: "flex items-center gap-2 text-sm border-[var(--ha-card-border,rgba(255,255,255,0.15))] bg-[var(--ha-card,#111827)] text-[var(--ha-text-primary,#f3f4f6)] hover:bg-slate-800 h-9 px-3.5",
            children: [
              /* @__PURE__ */ c.jsx(
                uy,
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
      /* @__PURE__ */ c.jsx(Ty, { candidates: d }),
      /* @__PURE__ */ c.jsxs("div", { className: "flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[var(--ha-card,#111827)] p-3.5 rounded-xl border border-[var(--ha-card-border,rgba(255,255,255,0.12))]", children: [
        /* @__PURE__ */ c.jsxs("div", { className: "relative flex-1 min-w-[220px]", children: [
          /* @__PURE__ */ c.jsx(sy, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--ha-text-secondary,#9ca3af)]" }),
          /* @__PURE__ */ c.jsx(
            "input",
            {
              type: "text",
              value: _,
              onChange: (tt) => g(tt.target.value),
              placeholder: "Search controllers...",
              className: "w-full pl-10 pr-3.5 py-2 text-sm bg-[var(--ha-bg,#0b0f19)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] rounded-lg text-[var(--ha-text-primary,#f3f4f6)] placeholder:text-[var(--ha-text-secondary,#9ca3af)]/60 focus:outline-none focus:border-sky-500/50"
            }
          )
        ] }),
        /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 select-none", children: [
          /* @__PURE__ */ c.jsx(
            Xu,
            {
              id: "all",
              label: "All",
              count: Ct,
              active: A === "all",
              onClick: j
            }
          ),
          /* @__PURE__ */ c.jsx(
            Xu,
            {
              id: "outdated",
              label: "Updates",
              count: P,
              active: A === "outdated",
              onClick: j
            }
          ),
          /* @__PURE__ */ c.jsx(
            Xu,
            {
              id: "online",
              label: "Online",
              count: B,
              active: A === "online",
              onClick: j
            }
          ),
          /* @__PURE__ */ c.jsx(
            Xu,
            {
              id: "offline",
              label: "Offline",
              count: ct,
              active: A === "offline",
              onClick: j
            }
          ),
          /* @__PURE__ */ c.jsx("div", { className: "h-5 w-px bg-[var(--ha-card-border,rgba(255,255,255,0.12))] mx-1 shrink-0" }),
          /* @__PURE__ */ c.jsx(
            It,
            {
              variant: "outline",
              size: "sm",
              onClick: Bt ? G : U,
              className: "h-8 px-2.5 text-xs border-[var(--ha-card-border,rgba(255,255,255,0.12))] bg-[var(--ha-bg,#0b0f19)] text-[var(--ha-text-secondary,#9ca3af)] hover:text-white shrink-0 flex items-center gap-1.5",
              children: Bt ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
                /* @__PURE__ */ c.jsx(qv, { className: "h-4 w-4" }),
                /* @__PURE__ */ c.jsx("span", { className: "hidden md:inline", children: "Collapse" })
              ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
                /* @__PURE__ */ c.jsx(Zs, { className: "h-4 w-4" }),
                /* @__PURE__ */ c.jsx("span", { className: "hidden md:inline", children: "Expand" })
              ] })
            }
          )
        ] })
      ] }),
      lt.length === 0 ? /* @__PURE__ */ c.jsxs("div", { className: "text-center py-16 border border-dashed border-[var(--ha-card-border,rgba(255,255,255,0.12))] rounded-xl bg-[var(--ha-card,#111827)]/40 p-8", children: [
        /* @__PURE__ */ c.jsx(ku, { className: "h-10 w-10 text-[var(--ha-text-secondary,#9ca3af)] mx-auto mb-3 opacity-50" }),
        /* @__PURE__ */ c.jsx("p", { className: "text-base font-medium text-[var(--ha-text-primary,#f3f4f6)]", children: "No matching OpenHVAC controllers found" }),
        /* @__PURE__ */ c.jsx("p", { className: "text-sm text-[var(--ha-text-secondary,#9ca3af)] mt-1", children: "Try adjusting your search query or filter status." })
      ] }) : /* @__PURE__ */ c.jsx("div", { className: "space-y-4", children: lt.map((tt) => /* @__PURE__ */ c.jsx(
        qy,
        {
          node: tt,
          isExpanded: N.has(tt.node_id),
          selectedBrand: R[tt.node_id] || tt.brand,
          selectedVersion: O[tt.node_id] || tt.latest_version || tt.installed_version,
          isSubmitting: !!C[tt.node_id],
          errorMessage: T[tt.node_id],
          onToggle: ht,
          onBrandChange: kt,
          onVersionChange: Ot,
          onFlash: jt
        },
        tt.node_id
      )) })
    ] })
  ] });
}, rh = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}.\\!container{width:100%!important}.container{width:100%}@media(min-width:640px){.\\!container{max-width:640px!important}.container{max-width:640px}}@media(min-width:768px){.\\!container{max-width:768px!important}.container{max-width:768px}}@media(min-width:1024px){.\\!container{max-width:1024px!important}.container{max-width:1024px}}@media(min-width:1280px){.\\!container{max-width:1280px!important}.container{max-width:1280px}}@media(min-width:1536px){.\\!container{max-width:1536px!important}.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.sticky{position:sticky}.inset-0{inset:0}.left-0{left:0}.left-3{left:.75rem}.left-3\\.5{left:.875rem}.right-2\\.5{right:.625rem}.right-4{right:1rem}.top-1\\/2{top:50%}.top-4{top:1rem}.top-full{top:100%}.z-50{z-index:50}.m-0{margin:0}.m-2{margin:.5rem}.-mx-1{margin-left:-.25rem;margin-right:-.25rem}.mx-1{margin-left:.25rem;margin-right:.25rem}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.my-3{margin-top:.75rem;margin-bottom:.75rem}.mb-1\\.5{margin-bottom:.375rem}.mb-2{margin-bottom:.5rem}.mb-3{margin-bottom:.75rem}.mb-4{margin-bottom:1rem}.mb-6{margin-bottom:1.5rem}.ml-2{margin-left:.5rem}.ml-3{margin-left:.75rem}.mr-1{margin-right:.25rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-1\\.5{margin-top:.375rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.block{display:block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.h-10{height:2.5rem}.h-2{height:.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-6{height:1.5rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-full{height:100%}.h-px{height:1px}.max-h-64{max-height:16rem}.max-h-\\[58vh\\]{max-height:58vh}.max-h-\\[80vh\\]{max-height:80vh}.max-h-\\[92vh\\]{max-height:92vh}.min-h-\\[360px\\]{min-height:360px}.min-h-full{min-height:100%}.min-h-screen{min-height:100vh}.w-10{width:2.5rem}.w-2{width:.5rem}.w-2\\.5{width:.625rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-5{width:1.25rem}.w-6{width:1.5rem}.w-8{width:2rem}.w-9{width:2.25rem}.w-full{width:100%}.w-px{width:1px}.min-w-0{min-width:0px}.min-w-\\[220px\\]{min-width:220px}.min-w-\\[8rem\\]{min-width:8rem}.max-w-4xl{max-width:56rem}.max-w-6xl{max-width:72rem}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-xl{max-width:36rem}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-180{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes ping{75%,to{transform:scale(2);opacity:0}}.animate-ping{animation:ping 1s cubic-bezier(0,0,.2,1) infinite}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-pointer{cursor:pointer}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.select-text{-webkit-user-select:text;-moz-user-select:text;user-select:text}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-center{align-items:center}.items-stretch{align-items:stretch}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-3\\.5{gap:.875rem}.gap-4{gap:1rem}.space-y-0\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.125rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.125rem * var(--tw-space-y-reverse))}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-2\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.625rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.625rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-3\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.875rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.875rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.self-start{align-self:flex-start}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.whitespace-pre-wrap{white-space:pre-wrap}.break-all{word-break:break-all}.rounded{border-radius:.25rem}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:var(--radius)}.rounded-md{border-radius:calc(var(--radius) - 2px)}.rounded-sm{border-radius:calc(var(--radius) - 4px)}.rounded-xl{border-radius:.75rem}.border{border-width:1px}.border-b{border-bottom-width:1px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-\\[var\\(--ha-card-border\\,rgba\\(255\\,255\\,255\\,0\\.1\\)\\)\\]{border-color:var(--ha-card-border,rgba(255,255,255,.1))}.border-\\[var\\(--ha-card-border\\,rgba\\(255\\,255\\,255\\,0\\.12\\)\\)\\]{border-color:var(--ha-card-border,rgba(255,255,255,.12))}.border-\\[var\\(--ha-card-border\\,rgba\\(255\\,255\\,255\\,0\\.15\\)\\)\\]{border-color:var(--ha-card-border,rgba(255,255,255,.15))}.border-\\[var\\(--ha-card-border\\,rgba\\(255\\,255\\,255\\,0\\.18\\)\\)\\]{border-color:var(--ha-card-border,rgba(255,255,255,.18))}.border-amber-500\\/20{border-color:#f59e0b33}.border-amber-500\\/30{border-color:#f59e0b4d}.border-amber-500\\/40{border-color:#f59e0b66}.border-border{border-color:hsl(var(--border))}.border-cyan-500\\/30{border-color:#06b6d44d}.border-emerald-500\\/20{border-color:#10b98133}.border-emerald-500\\/30{border-color:#10b9814d}.border-indigo-500\\/30{border-color:#6366f14d}.border-rose-500\\/20{border-color:#f43f5e33}.border-rose-500\\/30{border-color:#f43f5e4d}.border-rose-900\\/50{border-color:#88133780}.border-sky-500\\/30{border-color:#0ea5e94d}.border-sky-500\\/40{border-color:#0ea5e966}.border-slate-700{--tw-border-opacity: 1;border-color:rgb(51 65 85 / var(--tw-border-opacity, 1))}.border-slate-700\\/50{border-color:#33415580}.border-slate-700\\/60{border-color:#33415599}.border-slate-800{--tw-border-opacity: 1;border-color:rgb(30 41 59 / var(--tw-border-opacity, 1))}.border-slate-800\\/80{border-color:#1e293bcc}.border-transparent{border-color:transparent}.bg-\\[\\#070a10\\]{--tw-bg-opacity: 1;background-color:rgb(7 10 16 / var(--tw-bg-opacity, 1))}.bg-\\[var\\(--ha-bg\\,\\#0b0f19\\)\\]{background-color:var(--ha-bg,#0b0f19)}.bg-\\[var\\(--ha-card\\,\\#111827\\)\\]{background-color:var(--ha-card,#111827)}.bg-\\[var\\(--ha-card-border\\,rgba\\(255\\,255\\,255\\,0\\.1\\)\\)\\]{background-color:var(--ha-card-border,rgba(255,255,255,.1))}.bg-\\[var\\(--ha-card-border\\,rgba\\(255\\,255\\,255\\,0\\.12\\)\\)\\]{background-color:var(--ha-card-border,rgba(255,255,255,.12))}.bg-amber-500\\/10{background-color:#f59e0b1a}.bg-amber-500\\/20{background-color:#f59e0b33}.bg-amber-600{--tw-bg-opacity: 1;background-color:rgb(217 119 6 / var(--tw-bg-opacity, 1))}.bg-black\\/80{background-color:#000c}.bg-card{background-color:hsl(var(--card))}.bg-cyan-500\\/10{background-color:#06b6d41a}.bg-destructive{background-color:hsl(var(--destructive))}.bg-emerald-400{--tw-bg-opacity: 1;background-color:rgb(52 211 153 / var(--tw-bg-opacity, 1))}.bg-emerald-500{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.bg-emerald-500\\/10{background-color:#10b9811a}.bg-emerald-600{--tw-bg-opacity: 1;background-color:rgb(5 150 105 / var(--tw-bg-opacity, 1))}.bg-indigo-500\\/10{background-color:#6366f11a}.bg-primary{background-color:hsl(var(--primary))}.bg-rose-500{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.bg-rose-500\\/10{background-color:#f43f5e1a}.bg-rose-500\\/20{background-color:#f43f5e33}.bg-rose-600{--tw-bg-opacity: 1;background-color:rgb(225 29 72 / var(--tw-bg-opacity, 1))}.bg-rose-600\\/20{background-color:#e11d4833}.bg-rose-950\\/40{background-color:#4c051966}.bg-rose-950\\/60{background-color:#4c051999}.bg-secondary{background-color:hsl(var(--secondary))}.bg-sky-400{--tw-bg-opacity: 1;background-color:rgb(56 189 248 / var(--tw-bg-opacity, 1))}.bg-sky-500{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.bg-sky-500\\/10{background-color:#0ea5e91a}.bg-sky-500\\/15{background-color:#0ea5e926}.bg-sky-600{--tw-bg-opacity: 1;background-color:rgb(2 132 199 / var(--tw-bg-opacity, 1))}.bg-slate-800{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.bg-slate-800\\/80{background-color:#1e293bcc}.bg-slate-900{--tw-bg-opacity: 1;background-color:rgb(15 23 42 / var(--tw-bg-opacity, 1))}.bg-slate-900\\/90{background-color:#0f172ae6}.bg-slate-950{--tw-bg-opacity: 1;background-color:rgb(2 6 23 / var(--tw-bg-opacity, 1))}.bg-transparent{background-color:transparent}.bg-white\\/20{background-color:#fff3}.bg-gradient-to-r{background-image:linear-gradient(to right,var(--tw-gradient-stops))}.from-sky-500{--tw-gradient-from: #0ea5e9 var(--tw-gradient-from-position);--tw-gradient-to: rgb(14 165 233 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.to-blue-600{--tw-gradient-to: #2563eb var(--tw-gradient-to-position)}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1\\.5{padding:.375rem}.p-2{padding:.5rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-6{padding:1.5rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-3\\.5{padding-left:.875rem;padding-right:.875rem}.px-4{padding-left:1rem;padding-right:1rem}.px-8{padding-left:2rem;padding-right:2rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-16{padding-top:4rem;padding-bottom:4rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-4{padding-top:1rem;padding-bottom:1rem}.pb-1{padding-bottom:.25rem}.pb-3{padding-bottom:.75rem}.pb-32{padding-bottom:8rem}.pl-10{padding-left:2.5rem}.pl-3{padding-left:.75rem}.pl-7{padding-left:1.75rem}.pr-3{padding-right:.75rem}.pr-3\\.5{padding-right:.875rem}.pr-6{padding-right:1.5rem}.pr-8{padding-right:2rem}.pt-0{padding-top:0}.pt-1{padding-top:.25rem}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.text-left{text-align:left}.text-center{text-align:center}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.font-sans{font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-base{font-size:1rem;line-height:1.5rem}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xs{font-size:.75rem;line-height:1rem}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.leading-none{line-height:1}.leading-relaxed{line-height:1.625}.tracking-tight{letter-spacing:-.025em}.tracking-wider{letter-spacing:.05em}.text-\\[var\\(--ha-text-primary\\,\\#f3f4f6\\)\\]{color:var(--ha-text-primary,#f3f4f6)}.text-\\[var\\(--ha-text-secondary\\,\\#9ca3af\\)\\]{color:var(--ha-text-secondary,#9ca3af)}.text-amber-100{--tw-text-opacity: 1;color:rgb(254 243 199 / var(--tw-text-opacity, 1))}.text-amber-200{--tw-text-opacity: 1;color:rgb(253 230 138 / var(--tw-text-opacity, 1))}.text-amber-200\\/80{color:#fde68acc}.text-amber-300{--tw-text-opacity: 1;color:rgb(252 211 77 / var(--tw-text-opacity, 1))}.text-amber-400{--tw-text-opacity: 1;color:rgb(251 191 36 / var(--tw-text-opacity, 1))}.text-card-foreground{color:hsl(var(--card-foreground))}.text-cyan-400{--tw-text-opacity: 1;color:rgb(34 211 238 / var(--tw-text-opacity, 1))}.text-destructive-foreground{color:hsl(var(--destructive-foreground))}.text-emerald-300{--tw-text-opacity: 1;color:rgb(110 231 183 / var(--tw-text-opacity, 1))}.text-emerald-400{--tw-text-opacity: 1;color:rgb(52 211 153 / var(--tw-text-opacity, 1))}.text-foreground{color:hsl(var(--foreground))}.text-indigo-300{--tw-text-opacity: 1;color:rgb(165 180 252 / var(--tw-text-opacity, 1))}.text-muted-foreground{color:hsl(var(--muted-foreground))}.text-primary{color:hsl(var(--primary))}.text-primary-foreground{color:hsl(var(--primary-foreground))}.text-purple-400{--tw-text-opacity: 1;color:rgb(192 132 252 / var(--tw-text-opacity, 1))}.text-rose-200{--tw-text-opacity: 1;color:rgb(254 205 211 / var(--tw-text-opacity, 1))}.text-rose-300{--tw-text-opacity: 1;color:rgb(253 164 175 / var(--tw-text-opacity, 1))}.text-rose-300\\/80{color:#fda4afcc}.text-rose-400{--tw-text-opacity: 1;color:rgb(251 113 133 / var(--tw-text-opacity, 1))}.text-rose-400\\/60{color:#fb718599}.text-rose-500{--tw-text-opacity: 1;color:rgb(244 63 94 / var(--tw-text-opacity, 1))}.text-secondary-foreground{color:hsl(var(--secondary-foreground))}.text-sky-300{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.text-sky-400{--tw-text-opacity: 1;color:rgb(56 189 248 / var(--tw-text-opacity, 1))}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-300{--tw-text-opacity: 1;color:rgb(203 213 225 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-slate-600{--tw-text-opacity: 1;color:rgb(71 85 105 / var(--tw-text-opacity, 1))}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline-offset-4{text-underline-offset:4px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-75{opacity:.75}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-inner{--tw-shadow: inset 0 2px 4px 0 rgb(0 0 0 / .05);--tw-shadow-colored: inset 0 2px 4px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-100{transition-duration:.1s}.duration-150{transition-duration:.15s}.duration-200{transition-duration:.2s}.duration-300{transition-duration:.3s}@keyframes enter{0%{opacity:var(--tw-enter-opacity, 1);transform:translate3d(var(--tw-enter-translate-x, 0),var(--tw-enter-translate-y, 0),0) scale3d(var(--tw-enter-scale, 1),var(--tw-enter-scale, 1),var(--tw-enter-scale, 1)) rotate(var(--tw-enter-rotate, 0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity, 1);transform:translate3d(var(--tw-exit-translate-x, 0),var(--tw-exit-translate-y, 0),0) scale3d(var(--tw-exit-scale, 1),var(--tw-exit-scale, 1),var(--tw-exit-scale, 1)) rotate(var(--tw-exit-rotate, 0))}}.animate-in{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.fade-in{--tw-enter-opacity: 0}.fade-in-50{--tw-enter-opacity: .5}.zoom-in-95{--tw-enter-scale: .95}.duration-100{animation-duration:.1s}.duration-150{animation-duration:.15s}.duration-200{animation-duration:.2s}.duration-300{animation-duration:.3s}:host{display:block;height:100%;box-sizing:border-box;overflow-y:auto;-webkit-overflow-scrolling:touch}:host,:root,.openhvac-scope{--radius: .5rem;--ha-bg: var(--primary-background-color, #0b0f19);--ha-card: var(--card-background-color, var(--ha-card-background, #111827));--ha-card-subtle: var(--secondary-background-color, #1a2234);--ha-card-border: var(--divider-color, rgba(255, 255, 255, .12));--ha-primary: var(--primary-color, #0284c7);--ha-text-primary: var(--primary-text-color, #f3f4f6);--ha-text-secondary: var(--secondary-text-color, #9ca3af);--ha-success: var(--success-color, #10b981);--ha-warning: var(--warning-color, #f59e0b);--ha-error: var(--error-color, #ef4444);font-size:14px;line-height:1.5;font-family:var(--ha-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif);color:var(--ha-text-primary);background-color:var(--ha-bg)}.ha-react-app-root{min-height:100%;width:100%;box-sizing:border-box}*,*:before,*:after{box-sizing:border-box}::-webkit-scrollbar{width:6px;height:6px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#ffffff26;border-radius:3px}::-webkit-scrollbar-thumb:hover{background:#ffffff4d}.selection\\:bg-sky-500 *::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500 *::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30 *::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30 *::selection{background-color:#0ea5e94d}.selection\\:text-white *::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white *::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:bg-sky-500::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30::selection{background-color:#0ea5e94d}.selection\\:text-white::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.placeholder\\:text-slate-600::-moz-placeholder{--tw-text-opacity: 1;color:rgb(71 85 105 / var(--tw-text-opacity, 1))}.placeholder\\:text-slate-600::placeholder{--tw-text-opacity: 1;color:rgb(71 85 105 / var(--tw-text-opacity, 1))}.hover\\:bg-accent:hover{background-color:hsl(var(--accent))}.hover\\:bg-amber-500:hover{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.hover\\:bg-destructive\\/80:hover{background-color:hsl(var(--destructive) / .8)}.hover\\:bg-destructive\\/90:hover{background-color:hsl(var(--destructive) / .9)}.hover\\:bg-emerald-500:hover{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.hover\\:bg-primary\\/80:hover{background-color:hsl(var(--primary) / .8)}.hover\\:bg-primary\\/90:hover{background-color:hsl(var(--primary) / .9)}.hover\\:bg-rose-500:hover{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.hover\\:bg-rose-500\\/30:hover{background-color:#f43f5e4d}.hover\\:bg-rose-600\\/40:hover{background-color:#e11d4866}.hover\\:bg-secondary\\/80:hover{background-color:hsl(var(--secondary) / .8)}.hover\\:bg-sky-500:hover{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-700:hover{--tw-bg-opacity: 1;background-color:rgb(51 65 85 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-800:hover{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-800\\/30:hover{background-color:#1e293b4d}.hover\\:bg-slate-800\\/40:hover{background-color:#1e293b66}.hover\\:bg-slate-900\\/50:hover{background-color:#0f172a80}.hover\\:from-sky-400:hover{--tw-gradient-from: #38bdf8 var(--tw-gradient-from-position);--tw-gradient-to: rgb(56 189 248 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.hover\\:to-blue-500:hover{--tw-gradient-to: #3b82f6 var(--tw-gradient-to-position)}.hover\\:text-accent-foreground:hover{color:hsl(var(--accent-foreground))}.hover\\:text-white:hover{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:underline:hover{text-decoration-line:underline}.focus\\:border-emerald-500\\/50:focus{border-color:#10b98180}.focus\\:border-sky-500\\/50:focus{border-color:#0ea5e980}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-1:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-emerald-500\\/30:focus{--tw-ring-color: rgb(16 185 129 / .3)}.focus\\:ring-ring:focus{--tw-ring-color: hsl(var(--ring))}.focus\\:ring-sky-500:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(14 165 233 / var(--tw-ring-opacity, 1))}.focus\\:ring-offset-2:focus{--tw-ring-offset-width: 2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-1:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-color: hsl(var(--ring))}.active\\:bg-rose-500\\/40:active{background-color:#f43f5e66}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-50:disabled{opacity:.5}@media(min-width:640px){.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:items-center{align-items:center}.sm\\:justify-end{justify-content:flex-end}.sm\\:space-x-2>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(.5rem * var(--tw-space-x-reverse));margin-left:calc(.5rem * calc(1 - var(--tw-space-x-reverse)))}.sm\\:self-center{align-self:center}.sm\\:p-5{padding:1.25rem}.sm\\:p-6{padding:1.5rem}.sm\\:px-6{padding-left:1.5rem;padding-right:1.5rem}.sm\\:pb-0{padding-bottom:0}.sm\\:text-left{text-align:left}.sm\\:text-xl{font-size:1.25rem;line-height:1.75rem}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:hidden{display:none}.md\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}}@media(min-width:1024px){.lg\\:grid-cols-6{grid-template-columns:repeat(6,minmax(0,1fr))}}', Xy = Xm({
  component: Qy,
  styles: rh,
  onHassChange: (s) => re.getState().setHass(s)
}), Zy = ({
  hass: s,
  config: m
}) => {
  const d = re((M) => M.hass), o = re((M) => M.selectedBrands), N = re((M) => M.selectedVersions), _ = re((M) => M.submitting), A = re((M) => M.errors), R = re((M) => M.setSelectedBrand), O = re((M) => M.setSelectedVersion), C = re((M) => M.flashEntity), T = s || d, g = Zu.useMemo(() => {
    if (m?.entity) return m.entity;
    if (T?.states) {
      const M = Object.keys(T.states).find(
        (Q) => Q.startsWith("update.linkerlabs_") || Q.startsWith("update.") && Q.includes("openhvac")
      );
      return M || Object.keys(T.states).find((Q) => Q.startsWith("update."));
    }
  }, [m?.entity, T?.states]), j = g ? T?.states[g] : void 0, U = j?.attributes || {}, G = !!(j && j.state !== "unavailable"), ut = Math.min(Math.max(U.update_percentage ?? 0, 0), 100), J = !!(U.in_progress || g && _[g]), dt = (U.current_brand || "mitsubishi").toLowerCase(), ht = U.installed_version || (j?.state !== "off" && j?.state !== "on" && j?.state !== "unavailable" ? j?.state : "v1.0.0") || "v1.0.0", kt = U.hw_revision || "Rev 1.0", Ot = U.active_partition || "ota_0", jt = U.status_message || `Flashing target partition (${ut}%)...`, Ht = U.available_brands && U.available_brands.length > 0 ? U.available_brands : ["mitsubishi", "daikin", "panasonic", "hisense", "midea"], F = U.available_versions && U.available_versions.length > 0 ? U.available_versions : [ht, U.latest_version].filter(Boolean);
  if (X.useEffect(() => {
    if (g) {
      if (!o[g] && Ht.length > 0) {
        const M = Ht.includes(dt) ? dt : Ht[0];
        R(g, M);
      }
      if (!N[g] && F.length > 0) {
        const M = U.latest_version || ht;
        O(g, M);
      }
    }
  }, [
    g,
    o,
    N,
    Ht,
    F,
    dt,
    ht,
    U.latest_version,
    R,
    O
  ]), !T || !g)
    return /* @__PURE__ */ c.jsx("div", { className: "p-4 text-xs text-[var(--ha-text-secondary,#9ca3af)]", children: "Searching for OpenHVAC firmware entities..." });
  if (!j)
    return /* @__PURE__ */ c.jsxs("div", { className: "p-4 text-xs text-rose-400", children: [
      "Entity ",
      /* @__PURE__ */ c.jsx("strong", { children: g }),
      " not found in Home Assistant."
    ] });
  const lt = o[g] || dt, Ct = N[g] || U.latest_version || ht, B = !!_[g], ct = A[g], P = m?.title || U.device_name || (U.mac_suffix ? `OpenHVAC — ${U.mac_suffix}` : "OpenHVAC"), Bt = [
    U.serial_number ? `SN: ${U.serial_number}` : "Firmware Manager",
    U.area ? `Area: ${U.area}` : null,
    U.ip_address ? U.ip_address : null
  ].filter(Boolean), tt = () => {
    C(g, lt, Ct);
  }, nt = !!U.latest_version && U.latest_version !== ht;
  return /* @__PURE__ */ c.jsxs("div", { className: "rounded-xl border border-[var(--ha-card-border,rgba(255,255,255,0.12))] bg-[var(--ha-card,#111827)] text-[var(--ha-text-primary,#f3f4f6)] shadow-sm p-4 space-y-4 font-sans select-none", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ c.jsx("div", { className: "h-8 w-8 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0", children: /* @__PURE__ */ c.jsx(ku, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsx("h3", { className: "text-sm font-semibold text-[var(--ha-text-primary,#f3f4f6)] tracking-tight", children: P }),
          /* @__PURE__ */ c.jsx("p", { className: "text-[11px] text-[var(--ha-text-secondary,#9ca3af)]", children: Bt.join(" • ") })
        ] })
      ] }),
      /* @__PURE__ */ c.jsx(By, { rev: kt })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
      U.mac_suffix && /* @__PURE__ */ c.jsxs("span", { className: "text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700/60", children: [
        "SN: ",
        U.mac_suffix
      ] }),
      /* @__PURE__ */ c.jsx(Hy, { isOnline: G }),
      /* @__PURE__ */ c.jsx(nh, { brand: dt }),
      /* @__PURE__ */ c.jsx(uh, { slot: Ot }),
      /* @__PURE__ */ c.jsx(ih, { version: ht, hasUpdate: nt }),
      /* @__PURE__ */ c.jsxs("span", { className: "text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1 font-medium", children: [
        /* @__PURE__ */ c.jsx(Gv, { className: "h-3 w-3" }),
        " CRC-32 OK"
      ] })
    ] }),
    /* @__PURE__ */ c.jsx(
      ah,
      {
        id: g,
        currentBrand: dt,
        currentVersion: ht,
        latestVersion: U.latest_version,
        availableBrands: Ht,
        availableVersions: F,
        isOnline: G,
        isFlashing: J,
        progress: ut,
        statusMessage: jt,
        selectedBrand: lt,
        selectedVersion: Ct,
        isSubmitting: B,
        errorMessage: ct,
        onBrandChange: (M) => R(g, M),
        onVersionChange: (M) => O(g, M),
        onFlash: tt,
        buttonLabel: "Flash Engine via LAN",
        compact: !0
      }
    )
  ] });
}, ky = Xm({
  component: Zy,
  styles: rh,
  cardSize: 4,
  getStubConfig: (s, m) => {
    if (m && m.length > 0) {
      const d = m.find(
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
  customElements.get("openhvac-card") || customElements.define("openhvac-card", ky);
} catch {
}
try {
  customElements.get("openhvac-panel") || customElements.define("openhvac-panel", Xy);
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
  yv as HassErrorBoundary,
  ky as OpenHVACCard,
  Xy as OpenHVACPanel,
  Qm as PortalContext,
  vv as PortalProvider,
  pv as adoptStylesheet,
  bv as createAdoptedStylesheet,
  Xm as createHassElement,
  gv as usePortalContainer
};
