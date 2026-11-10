function iv(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var Rr = { exports: {} }, oi = {};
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
  var r = Symbol.for("react.transitional.element"), m = Symbol.for("react.fragment");
  function d(o, N, _) {
    var A = null;
    if (_ !== void 0 && (A = "" + _), N.key !== void 0 && (A = "" + N.key), "key" in N) {
      _ = {};
      for (var R in N)
        R !== "key" && (_[R] = N[R]);
    } else _ = N;
    return N = _.ref, {
      $$typeof: r,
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
  return Nm || (Nm = 1, Rr.exports = uv()), Rr.exports;
}
var c = cv(), Hr = { exports: {} }, fi = {}, Ur = { exports: {} }, Br = {};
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
function sv() {
  return _m || (_m = 1, (function(r) {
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
          var cl = 2 * (Nt + 1) - 1, Pl = M[cl], v = cl + 1, D = M[v];
          if (0 > N(Pl, $))
            v < yt && 0 > N(D, Pl) ? (M[Nt] = D, M[v] = $, Nt = v) : (M[Nt] = Pl, M[cl] = $, Nt = cl);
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
    if (r.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var _ = performance;
      r.unstable_now = function() {
        return _.now();
      };
    } else {
      var A = Date, R = A.now();
      r.unstable_now = function() {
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
    var Ht = !1, F = -1, at = 5, Ct = -1;
    function B() {
      return J ? !0 : !(r.unstable_now() - Ct < at);
    }
    function ct() {
      if (J = !1, Ht) {
        var M = r.unstable_now();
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
                    if (M = r.unstable_now(), typeof yt == "function") {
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
        M(r.unstable_now());
      }, Q);
    }
    r.unstable_IdlePriority = 5, r.unstable_ImmediatePriority = 1, r.unstable_LowPriority = 4, r.unstable_NormalPriority = 3, r.unstable_Profiling = null, r.unstable_UserBlockingPriority = 2, r.unstable_cancelCallback = function(M) {
      M.callback = null;
    }, r.unstable_forceFrameRate = function(M) {
      0 > M || 125 < M ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : at = 0 < M ? Math.floor(1e3 / M) : 5;
    }, r.unstable_getCurrentPriorityLevel = function() {
      return j;
    }, r.unstable_next = function(M) {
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
    }, r.unstable_requestPaint = function() {
      J = !0;
    }, r.unstable_runWithPriority = function(M, Q) {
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
    }, r.unstable_scheduleCallback = function(M, Q, $) {
      var Nt = r.unstable_now();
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
    }, r.unstable_shouldYield = B, r.unstable_wrapCallback = function(M) {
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
  })(Br)), Br;
}
var Tm;
function rv() {
  return Tm || (Tm = 1, Ur.exports = sv()), Ur.exports;
}
var qr = { exports: {} }, I = {};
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
  var r = Symbol.for("react.transitional.element"), m = Symbol.for("react.portal"), d = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), N = Symbol.for("react.profiler"), _ = Symbol.for("react.consumer"), A = Symbol.for("react.context"), R = Symbol.for("react.forward_ref"), O = Symbol.for("react.suspense"), C = Symbol.for("react.memo"), T = Symbol.for("react.lazy"), g = Symbol.for("react.activity"), j = Symbol.for("react.view_transition"), U = Symbol.iterator;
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
  var at = { H: null, A: null, T: null, S: null }, Ct = Object.prototype.hasOwnProperty;
  function B(v, D, Z) {
    var k = Z.ref;
    return {
      $$typeof: r,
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
    return typeof v == "object" && v !== null && v.$$typeof === r;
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
            case r:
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
      return gt = gt(v), xt = k === "" ? "." + nt(v, 0) : k, Ht(gt) ? (Z = "", xt != null && (Z = xt.replace(tt, "$&/") + "/"), Q(gt, D, Z, "", function(sl) {
        return sl;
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
    var D = at.T, Z = {};
    Z.types = D !== null ? D.types : null, at.T = Z;
    try {
      var k = v(), gt = at.S;
      gt !== null && gt(Z, k), typeof k == "object" && k !== null && typeof k.then == "function" && k.then(F, yt);
    } catch (bt) {
      yt(bt);
    } finally {
      D !== null && Z.types !== null && (D.types = Z.types), at.T = D;
    }
  }
  function cl(v) {
    var D = at.T;
    if (D !== null) {
      var Z = D.types;
      Z === null ? D.types = [v] : Z.indexOf(v) === -1 && Z.push(v);
    } else xe(cl.bind(null, v));
  }
  var Pl = {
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
  return I.Activity = g, I.Children = Pl, I.Component = ht, I.Fragment = d, I.Profiler = N, I.PureComponent = Ot, I.StrictMode = o, I.Suspense = O, I.ViewTransition = j, I.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = at, I.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(v) {
      return at.H.useMemoCache(v);
    }
  }, I.addTransitionType = cl, I.cache = function(v) {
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
    return at.H.useCacheRefresh();
  }, I.use = function(v) {
    return at.H.use(v);
  }, I.useActionState = function(v, D, Z) {
    return at.H.useActionState(v, D, Z);
  }, I.useCallback = function(v, D) {
    return at.H.useCallback(v, D);
  }, I.useContext = function(v) {
    return at.H.useContext(v);
  }, I.useDebugValue = function() {
  }, I.useDeferredValue = function(v, D) {
    return at.H.useDeferredValue(v, D);
  }, I.useEffect = function(v, D) {
    return at.H.useEffect(v, D);
  }, I.useEffectEvent = function(v) {
    return at.H.useEffectEvent(v);
  }, I.useId = function() {
    return at.H.useId();
  }, I.useImperativeHandle = function(v, D, Z) {
    return at.H.useImperativeHandle(v, D, Z);
  }, I.useInsertionEffect = function(v, D) {
    return at.H.useInsertionEffect(v, D);
  }, I.useLayoutEffect = function(v, D) {
    return at.H.useLayoutEffect(v, D);
  }, I.useMemo = function(v, D) {
    return at.H.useMemo(v, D);
  }, I.useOptimistic = function(v, D) {
    return at.H.useOptimistic(v, D);
  }, I.useReducer = function(v, D, Z) {
    return at.H.useReducer(v, D, Z);
  }, I.useRef = function(v) {
    return at.H.useRef(v);
  }, I.useState = function(v) {
    return at.H.useState(v);
  }, I.useSyncExternalStore = function(v, D, Z) {
    return at.H.useSyncExternalStore(
      v,
      D,
      Z
    );
  }, I.useTransition = function() {
    return at.H.useTransition();
  }, I.version = "19.3.1", I;
}
var Em;
function Xr() {
  return Em || (Em = 1, qr.exports = ov()), qr.exports;
}
var Vr = { exports: {} }, ue = {};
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
  var r = Xr();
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
  var O = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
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
  if (Cm) return Vr.exports;
  Cm = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (m) {
        console.error(m);
      }
  }
  return r(), Vr.exports = fv(), Vr.exports;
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
  var r = rv(), m = Xr(), d = Gm();
  function o(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        e += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function N(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function _(t) {
    for (var e = t, l = e; l && !l.alternate; )
      e = l, (e.flags & 4098) !== 0 && (t = e.return), l = e.return;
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
    for (var l = t, a = e; ; ) {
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
          if (i === l) return O(n), t;
          if (i === a) return O(n), e;
          i = i.sibling;
        }
        throw Error(o(188));
      }
      if (l.return !== a.return) l = n, a = i;
      else {
        for (var u = !1, s = n.child; s; ) {
          if (s === l) {
            u = !0, l = n, a = i;
            break;
          }
          if (s === a) {
            u = !0, a = n, l = i;
            break;
          }
          s = s.sibling;
        }
        if (!u) {
          for (s = i.child; s; ) {
            if (s === l) {
              u = !0, l = i, a = n;
              break;
            }
            if (s === a) {
              u = !0, a = i, l = n;
              break;
            }
            s = s.sibling;
          }
          if (!u) throw Error(o(189));
        }
      }
      if (l.alternate !== a) throw Error(o(190));
    }
    if (l.tag !== 3) throw Error(o(188));
    return l.stateNode.current === l ? t : e;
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
  function g(t, e, l, a, n, i) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && l(t, a, n, i) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && g(
        t.child,
        e,
        l,
        a,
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
    var e = [null, null], l = j(t);
    return l === null || ut(
      e,
      t,
      l.child,
      { foundSelf: !1 }
    ), e;
  }
  function ut(t, e, l, a) {
    for (; l !== null; ) {
      if (l === e) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return t[1] = l, !0;
        t[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && ut(
        t,
        e,
        l.child,
        a
      ))
        return !0;
      l = l.sibling;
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
  function kt(t, e, l) {
    return t === l ? !0 : t === e ? (dt = t, !0) : !1;
  }
  function Ot(t, e, l) {
    return t === l ? (ht = t, !1) : t === e ? (ht !== null && (dt = t), !0) : !1;
  }
  function jt(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function Ht(t, e, l) {
    for (var a = 0, n = t; n; n = l(n)) a++;
    n = 0;
    for (var i = e; i; i = l(i)) n++;
    for (; 0 < a - n; ) t = l(t), a--;
    for (; 0 < n - a; ) e = l(e), n--;
    for (; a--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = l(t), e = l(e);
    }
    return null;
  }
  var F = Object.assign, at = Symbol.for("react.element"), Ct = Symbol.for("react.transitional.element"), B = Symbol.for("react.portal"), ct = Symbol.for("react.fragment"), P = Symbol.for("react.strict_mode"), Bt = Symbol.for("react.profiler"), tt = Symbol.for("react.consumer"), nt = Symbol.for("react.context"), M = Symbol.for("react.forward_ref"), Q = Symbol.for("react.suspense"), $ = Symbol.for("react.suspense_list"), Nt = Symbol.for("react.memo"), yt = Symbol.for("react.lazy"), xe = Symbol.for("react.activity"), cl = Symbol.for("react.legacy_hidden"), Pl = Symbol.for("react.memo_cache_sentinel"), v = Symbol.for("react.view_transition"), D = Symbol.for("react.recoverable"), Z = Symbol.iterator;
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
  var xt = Array.isArray, Y = m.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, W = d.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, sl = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Pu = [], Na = -1;
  function Ke(t) {
    return { current: t };
  }
  function Pt(t) {
    0 > Na || (t.current = Pu[Na], Pu[Na] = null, Na--);
  }
  function Mt(t, e) {
    Na++, Pu[Na] = t.current, t.current = e;
  }
  var Je = Ke(null), vn = Ke(null), _l = Ke(null), mi = Ke(null);
  function hi(t, e) {
    switch (Mt(_l, e), Mt(vn, t), Mt(Je, null), e.nodeType) {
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
  function _a() {
    Pt(Je), Pt(vn), Pt(_l);
  }
  function tc(t) {
    var e = t.memoizedState;
    e !== null && (dn._currentValue = e.memoizedState, Mt(mi, t)), e = Je.current;
    var l = M0(e, t.type);
    e !== l && (Mt(vn, t), Mt(Je, l));
  }
  function gi(t) {
    vn.current === t && (Pt(Je), Pt(vn)), mi.current === t && (Pt(mi), dn._currentValue = sl);
  }
  var ec, Fr;
  function Tl(t) {
    if (ec === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        ec = e && e[1] || "", Fr = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + ec + t + Fr;
  }
  var lc = !1;
  function ac(t, e) {
    if (!t || lc) return "";
    lc = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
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
      var i = a.DetermineComponentFrameRoot(), u = i[0], s = i[1];
      if (u && s) {
        var f = u.split(`
`), p = s.split(`
`);
        for (n = a = 0; a < f.length && !f[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; n < p.length && !p[n].includes(
          "DetermineComponentFrameRoot"
        ); )
          n++;
        if (a === f.length || n === p.length)
          for (a = f.length - 1, n = p.length - 1; 1 <= a && 0 <= n && f[a] !== p[n]; )
            n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (f[a] !== p[n]) {
            if (a !== 1 || n !== 1)
              do
                if (a--, n--, 0 > n || f[a] !== p[n]) {
                  var S = `
` + f[a].replace(" at new ", " at ");
                  return t.displayName && S.includes("<anonymous>") && (S = S.replace("<anonymous>", t.displayName)), S;
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      lc = !1, Error.prepareStackTrace = l;
    }
    return (l = t ? t.displayName || t.name : "") ? Tl(l) : "";
  }
  function rh(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Tl(t.type);
      case 16:
        return Tl("Lazy");
      case 13:
        return t.child !== e && e !== null ? Tl("Suspense Fallback") : Tl("Suspense");
      case 19:
        return Tl("SuspenseList");
      case 0:
      case 15:
        return ac(t.type, !1);
      case 11:
        return ac(t.type.render, !1);
      case 1:
        return ac(t.type, !0);
      case 31:
        return Tl("Activity");
      case 30:
        return Tl("ViewTransition");
      default:
        return "";
    }
  }
  function Wr(t) {
    try {
      var e = "", l = null;
      do
        e += rh(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var nc = Object.prototype.hasOwnProperty, ic = r.unstable_scheduleCallback, uc = r.unstable_cancelCallback, oh = r.unstable_shouldYield, fh = r.unstable_requestPaint, we = r.unstable_now, dh = r.unstable_getCurrentPriorityLevel, Ir = r.unstable_ImmediatePriority, Pr = r.unstable_UserBlockingPriority, vi = r.unstable_NormalPriority, mh = r.unstable_LowPriority, to = r.unstable_IdlePriority, hh = r.log, gh = r.unstable_setDisableYieldValue, yn = null, Se = null;
  function zl(t) {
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
  function ta(t) {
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
  function xi(t, e, l) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var n = 0, i = t.suspendedLanes, u = t.pingedLanes;
    t = t.warmLanes;
    var s = a & 134217727;
    return s !== 0 ? (a = s & ~i, a !== 0 ? n = ta(a) : (u &= s, u !== 0 ? n = ta(u) : l || (l = s & ~t, l !== 0 && (n = ta(l))))) : (s = a & ~i, s !== 0 ? n = ta(s) : u !== 0 ? n = ta(u) : l || (l = a & ~t, l !== 0 && (n = ta(l)))), n === 0 ? 0 : e !== 0 && e !== n && (e & i) === 0 && (i = n & -n, l = e & -e, i >= l || i === 32 && (l & 4194048) !== 0) ? e : n;
  }
  function bn(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function eo(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l; ) {
        var a = 31 - Ne(l), n = 1 << a;
        e |= t[a], l &= ~n;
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
  function lo() {
    var t = pi;
    return pi <<= 1, (pi & 62914560) === 0 && (pi = 4194304), t;
  }
  function cc(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function pn(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function xh(t, e, l, a, n, i) {
    var u = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var s = t.entanglements, f = t.expirationTimes, p = t.hiddenUpdates;
    for (l = u & ~l; 0 < l; ) {
      var S = 31 - Ne(l), E = 1 << S;
      s[S] = 0, f[S] = -1;
      var y = p[S];
      if (y !== null)
        for (p[S] = null, S = 0; S < y.length; S++) {
          var w = y[S];
          w !== null && (w.lane &= -536870913);
        }
      l &= ~E;
    }
    a !== 0 && ao(t, a, 0), i !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= i & ~(u & ~e));
  }
  function ao(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - Ne(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | l & 261930;
  }
  function no(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var a = 31 - Ne(l), n = 1 << a;
      n & e | t[a] & e && (t[a] |= e), l &= ~n;
    }
  }
  function io(t, e) {
    var l = e & -e;
    return l = (l & 42) !== 0 ? 1 : sc(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l;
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
  function rc(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function uo() {
    var t = W.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : gm(t.type));
  }
  function co(t, e) {
    var l = W.p;
    try {
      return W.p = t, e();
    } finally {
      W.p = l;
    }
  }
  var rl = Math.random().toString(36).slice(2), te = "__reactFiber$" + rl, he = "__reactProps$" + rl, Ta = "__reactContainer$" + rl, so = "__reactEvents$" + rl, wh = "__reactListeners$" + rl, Sh = "__reactHandles$" + rl, ro = "__reactResources$" + rl, xn = "__reactMarker$" + rl, wi = "__reactLoad$" + rl;
  function Si(t) {
    delete t[te], delete t[he], delete t[wh], delete t[Sh];
  }
  function ea(t) {
    var e;
    if (e = t[te]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[Ta] || l[te]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = $0(t); t !== null; ) {
            if (l = t[te]) return l;
            t = $0(t);
          }
        return e;
      }
      t = l, l = t.parentNode;
    }
    return null;
  }
  function za(t) {
    if (t = t[te] || t[Ta]) {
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
  function Ea(t) {
    var e = t[ro];
    return e || (e = t[ro] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function Jt(t) {
    t[xn] = !0;
  }
  function oo(t) {
    t[wi] = void 0;
  }
  var fo = /* @__PURE__ */ new Set(), mo = {};
  function la(t, e) {
    ja(t, e), ja(t + "Capture", e);
  }
  function ja(t, e) {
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
  function Ni(t, e, l) {
    if (_h(e))
      if (l === null) t.removeAttribute(e);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var a = e.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, l);
      }
  }
  function _i(t, e, l) {
    if (l === null) t.removeAttribute(e);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, l);
    }
  }
  function ol(t, e, l, a) {
    if (a === null) t.removeAttribute(l);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttributeNS(e, l, a);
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
  function Th(t, e, l) {
    var a = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var n = a.get, i = a.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(u) {
          l = "" + u, i.call(this, u);
        }
      }), Object.defineProperty(t, e, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(u) {
          l = "" + u;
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
    var l = e.getValue(), a = "";
    return t && (a = yo(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== l ? (e.setValue(t), !0) : !1;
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
  function fc(t, e, l, a, n, i, u, s) {
    t.name = "", u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" ? t.type = u : t.removeAttribute("type"), e != null ? u === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + _e(e)) : t.value !== "" + _e(e) && (t.value = "" + _e(e)) : u !== "submit" && u !== "reset" || t.removeAttribute("value"), e != null ? u === "number" && t.value == e ? dc(t, _e(t.value)) : dc(t, _e(e)) : l != null ? dc(t, _e(l)) : a != null && t.removeAttribute("value"), n == null && i != null && (t.defaultChecked = !!i), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? t.name = "" + _e(s) : t.removeAttribute("name");
  }
  function po(t, e, l, a, n, i, u, s) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.type = i), e != null || l != null) {
      if (!(i !== "submit" && i !== "reset" || e != null)) {
        oc(t);
        return;
      }
      l = l != null ? "" + _e(l) : "", e = e != null ? "" + _e(e) : l, s || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = s ? t.checked : !!a, t.defaultChecked = !!a, u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.name = u), oc(t);
  }
  function dc(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function Ca(t, e, l, a) {
    if (t = t.options, e) {
      e = {};
      for (var n = 0; n < l.length; n++)
        e["$" + l[n]] = !0;
      for (l = 0; l < t.length; l++)
        n = e.hasOwnProperty("$" + t[l].value), t[l].selected !== n && (t[l].selected = n), n && a && (t[l].defaultSelected = !0);
    } else {
      for (l = "" + _e(l), e = null, n = 0; n < t.length; n++) {
        if (t[n].value === l) {
          t[n].selected = !0, a && (t[n].defaultSelected = !0);
          return;
        }
        e !== null || t[n].disabled || (e = t[n]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function xo(t, e, l) {
    if (e != null && (e = "" + _e(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + _e(l) : "";
  }
  function wo(t, e, l, a) {
    if (e == null) {
      if (a != null) {
        if (l != null) throw Error(o(92));
        if (xt(a)) {
          if (1 < a.length) throw Error(o(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), e = l;
    }
    l = _e(e), t.defaultValue = l, a = t.textContent, a === l && a !== "" && a !== null && (t.value = a), oc(t);
  }
  function Aa(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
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
  function So(t, e, l) {
    var a = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, l) : typeof l != "number" || l === 0 || Eh.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function No(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(o(62));
    if (t = t.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", pt = !0);
      for (var n in e)
        a = e[n], e.hasOwnProperty(n) && l[n] !== a && (So(t, n, a), pt = !0);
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
  var Oa = null, Ma = null;
  function _o(t) {
    var e = za(t);
    if (e && (t = e.stateNode)) {
      var l = t[he] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (fc(
            t,
            l.value,
            l.defaultValue,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name
          ), e = l.name, l.type === "radio" && e != null) {
            for (l = t; l.parentNode; ) l = l.parentNode;
            for (l = l.querySelectorAll(
              'input[name="' + Me(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < l.length; e++) {
              var a = l[e];
              if (a !== t && a.form === t.form) {
                var n = a[he] || null;
                if (!n) throw Error(o(90));
                fc(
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
            for (e = 0; e < l.length; e++)
              a = l[e], a.form === t.form && bo(a);
          }
          break t;
        case "textarea":
          xo(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && Ca(t, !!l.multiple, e, !1);
      }
    }
  }
  var vc = !1;
  function To(t, e, l) {
    if (vc) return t(e, l);
    vc = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (vc = !1, (Oa !== null || Ma !== null) && (Tu(), Oa && (e = Oa, t = Ma, Ma = Oa = null, _o(e), t)))
        for (e = 0; e < t.length; e++) _o(t[e]);
    }
  }
  function Sn(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var a = l[he] || null;
    if (a === null) return null;
    l = a[e];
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
        (a = !a.disabled) || (t = t.type, a = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !a;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (l && typeof l != "function")
      throw Error(
        o(231, e, typeof l)
      );
    return l;
  }
  var fl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), yc = !1;
  if (fl)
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
  var El = null, bc = null, zi = null;
  function zo() {
    if (zi) return zi;
    var t, e = bc, l = e.length, a, n = "value" in El ? El.value : El.textContent, i = n.length;
    for (t = 0; t < l && e[t] === n[t]; t++) ;
    var u = l - t;
    for (a = 1; a <= u && e[l - a] === n[i - a]; a++) ;
    return zi = n.slice(t, 1 < a ? 1 - a : void 0);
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
  function re(t) {
    function e(l, a, n, i, u) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = i, this.target = u, this.currentTarget = null;
      for (var s in t)
        t.hasOwnProperty(s) && (l = t[s], this[s] = l ? l(i) : i[s]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? ji : Eo, this.isPropagationStopped = Eo, this;
    }
    return F(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = ji);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = ji);
      },
      persist: function() {
      },
      isPersistent: ji
    }), e;
  }
  var jl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Ci = re(jl), _n = F({}, jl, { view: 0, detail: 0 }), Ah = re(_n), pc, xc, Tn, Ai = F({}, _n, {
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
  }), jo = re(Ai), Oh = F({}, Ai, { dataTransfer: 0 }), Mh = re(Oh), Dh = F({}, _n, { relatedTarget: 0 }), wc = re(Dh), Rh = F({}, jl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Hh = re(Rh), Uh = F({}, jl, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), Bh = re(Uh), qh = F({}, jl, { data: 0 }), Co = re(qh), Vh = {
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
  }), Xh = re(Qh), Zh = F({}, Ai, {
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
  }), Ao = re(Zh), kh = F({}, jl, { submitter: 0 }), Kh = re(kh), Jh = F({}, _n, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Sc
  }), $h = re(Jh), Fh = F({}, jl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Wh = re(Fh), Ih = F({}, Ai, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Ph = re(Ih), tg = F({}, jl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), eg = re(tg), lg = [9, 13, 27, 32], Nc = fl && "CompositionEvent" in window, zn = null;
  fl && "documentMode" in document && (zn = document.documentMode);
  var ag = fl && "TextEvent" in window && !zn, Oo = fl && (!Nc || zn && 8 < zn && 11 >= zn), Mo = " ", Do = !1;
  function Ro(t, e) {
    switch (t) {
      case "keyup":
        return lg.indexOf(e.keyCode) !== -1;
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
  var Da = !1;
  function ng(t, e) {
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
  function ig(t, e) {
    if (Da)
      return t === "compositionend" || !Nc && Ro(t, e) ? (t = zo(), zi = bc = El = null, Da = !1, t) : null;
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
  var ug = {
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
    return e === "input" ? !!ug[t.type] : e === "textarea";
  }
  function Bo(t, e, l, a) {
    Oa ? Ma ? Ma.push(a) : Ma = [a] : Oa = a, e = Ou(e, "onChange"), 0 < e.length && (l = new Ci(
      "onChange",
      "change",
      null,
      l,
      a
    ), t.push({ event: l, listeners: e }));
  }
  var En = null, jn = null;
  function cg(t) {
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
  if (fl) {
    var _c;
    if (fl) {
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
      ), To(cg, e);
    }
  }
  function sg(t, e, l) {
    t === "focusin" ? (Lo(), En = e, jn = l, En.attachEvent("onpropertychange", Go)) : t === "focusout" && Lo();
  }
  function rg(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Oi(jn);
  }
  function og(t, e) {
    if (t === "click") return Oi(e);
  }
  function fg(t, e) {
    if (t === "input" || t === "change")
      return Oi(e);
  }
  function dg(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var Te = typeof Object.is == "function" ? Object.is : dg;
  function Cn(t, e) {
    if (Te(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), a = Object.keys(e);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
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
    var l = Qo(t);
    t = 0;
    for (var a; l; ) {
      if (l.nodeType === 3) {
        if (a = t + l.textContent.length, t <= e && a >= e)
          return { node: l, offset: e - t };
        t = a;
      }
      t: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break t;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = Qo(l);
    }
  }
  function Zo(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Zo(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function ko(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = zc(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = zc(t.document);
    }
    return e;
  }
  function Ec(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var mg = fl && "documentMode" in document && 11 >= document.documentMode, Ra = null, jc = null, An = null, Cc = !1;
  function Ko(t, e, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Cc || Ra == null || Ra !== zc(a) || (a = Ra, "selectionStart" in a && Ec(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), An && Cn(An, a) || (An = a, a = Ou(jc, "onSelect"), 0 < a.length && (e = new Ci(
      "onSelect",
      "select",
      null,
      e,
      l
    ), t.push({ event: e, listeners: a }), e.target = Ra)));
  }
  function aa(t, e) {
    var l = {};
    return l[t.toLowerCase()] = e.toLowerCase(), l["Webkit" + t] = "webkit" + e, l["Moz" + t] = "moz" + e, l;
  }
  var Ha = {
    animationend: aa("Animation", "AnimationEnd"),
    animationiteration: aa("Animation", "AnimationIteration"),
    animationstart: aa("Animation", "AnimationStart"),
    transitionrun: aa("Transition", "TransitionRun"),
    transitionstart: aa("Transition", "TransitionStart"),
    transitioncancel: aa("Transition", "TransitionCancel"),
    transitionend: aa("Transition", "TransitionEnd")
  }, Ac = {}, Jo = {};
  fl && (Jo = document.createElement("div").style, "AnimationEvent" in window || (delete Ha.animationend.animation, delete Ha.animationiteration.animation, delete Ha.animationstart.animation), "TransitionEvent" in window || delete Ha.transitionend.transition);
  function na(t) {
    if (Ac[t]) return Ac[t];
    if (!Ha[t]) return t;
    var e = Ha[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in Jo)
        return Ac[t] = e[l];
    return t;
  }
  var $o = na("animationend"), Fo = na("animationiteration"), Wo = na("animationstart"), hg = na("transitionrun"), gg = na("transitionstart"), vg = na("transitioncancel"), Io = na("transitionend"), Po = /* @__PURE__ */ new Map(), Oc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Oc.push("scrollEnd");
  function Le(t, e) {
    Po.set(t, e), la(e, [t]);
  }
  var yg = 0;
  function dl(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Ze.identifierPrefix;
    var l = yg++;
    return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t;
  }
  function tf(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, l = en;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = t[l[a]];
        if (n != null) {
          if (n === "none") return "none";
          e = e == null ? n : e + (" " + n);
        }
      }
    return e ?? t.default;
  }
  function ml(t, e) {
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
  }, De = [], Ua = 0, Mc = 0;
  function Di() {
    for (var t = Ua, e = Mc = Ua = 0; e < t; ) {
      var l = De[e];
      De[e++] = null;
      var a = De[e];
      De[e++] = null;
      var n = De[e];
      De[e++] = null;
      var i = De[e];
      if (De[e++] = null, a !== null && n !== null) {
        var u = a.pending;
        u === null ? n.next = n : (n.next = u.next, u.next = n), a.pending = n;
      }
      i !== 0 && ef(l, n, i);
    }
  }
  function Ri(t, e, l, a) {
    De[Ua++] = t, De[Ua++] = e, De[Ua++] = l, De[Ua++] = a, Mc |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function Dc(t, e, l, a) {
    return Ri(t, e, l, a), Hi(t);
  }
  function ia(t, e) {
    return Ri(t, null, null, e), Hi(t);
  }
  function ef(t, e, l) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, i = t.return; i !== null; )
      i.childLanes |= l, a = i.alternate, a !== null && (a.childLanes |= l), i.tag === 22 && (t = i.stateNode, t === null || t._visibility & 1 || (n = !0)), t = i, i = i.return;
    return t.tag === 3 ? (i = t.stateNode, n && e !== null && (n = 31 - Ne(l), t = i.hiddenUpdates, a = t[n], a === null ? t[n] = [e] : a.push(e), e.lane = l | 536870912), i) : null;
  }
  function Hi(t) {
    if (50 < In)
      throw In = 0, _u = null, Error(o(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Ba = {};
  function bg(t, e, l, a) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ge(t, e, l, a) {
    return new bg(t, e, l, a);
  }
  function Rc(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function hl(t, e) {
    var l = t.alternate;
    return l === null ? (l = ge(
      t.tag,
      e,
      t.key,
      t.mode
    ), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 1206910976, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l;
  }
  function lf(t, e) {
    t.flags &= 1206910978;
    var l = t.alternate;
    return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function Ui(t, e, l, a, n, i) {
    var u = 0;
    if (a = t, typeof a == "function") Rc(a) && (u = 1);
    else if (typeof a == "string")
      u = k1(
        t,
        l,
        Je.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case xe:
          return t = ge(31, l, e, n), t.elementType = xe, t.lanes = i, t;
        case ct:
          return ua(l.children, n, i, e);
        case P:
          u = 8, n |= 24;
          break;
        case Bt:
          return t = ge(12, l, e, n | 2), t.elementType = Bt, t.lanes = i, t;
        case Q:
          return t = ge(13, l, e, n), t.elementType = Q, t.lanes = i, t;
        case $:
          return t = ge(19, l, e, n), t.elementType = $, t.lanes = i, t;
        case cl:
        case v:
          return t = n | 32, t = ge(30, l, e, t), t.elementType = v, t.lanes = i, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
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
                u = 16, a = null;
                break t;
            }
          u = 29, l = Error(
            o(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = ge(u, l, e, n), e.elementType = t, e.type = a, e.lanes = i, e;
  }
  function ua(t, e, l, a) {
    return t = ge(7, t, a, e), t.lanes = l, t;
  }
  function Hc(t, e, l) {
    return t = ge(6, t, null, e), t.lanes = l, t;
  }
  function af(t) {
    var e = ge(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function Uc(t, e, l) {
    return e = ge(
      4,
      t.children !== null ? t.children : [],
      t.key,
      e
    ), e.lanes = l, e.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, e;
  }
  var nf = /* @__PURE__ */ new WeakMap();
  function Re(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = nf.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: Wr(e)
      }, nf.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: Wr(e)
    };
  }
  var qa = [], Va = 0, Bi = null, On = 0, He = [], Ue = 0, Cl = null, Fe = 1, We = "";
  function gl(t, e) {
    qa[Va++] = On, qa[Va++] = Bi, Bi = t, On = e;
  }
  function uf(t, e, l) {
    He[Ue++] = Fe, He[Ue++] = We, He[Ue++] = Cl, Cl = t;
    var a = Fe;
    t = We;
    var n = 32 - Ne(a) - 1;
    a &= ~(1 << n), l += 1;
    var i = 32 - Ne(e) + n;
    if (30 < i) {
      var u = n - n % 5;
      i = (a & (1 << u) - 1).toString(32), a >>= u, n -= u, Fe = 1 << 32 - Ne(e) + n | l << n | a, We = i + t;
    } else
      Fe = 1 << i | l << n | a, We = t;
  }
  function qi(t) {
    t.return !== null && (gl(t, 1), uf(t, 1, 0));
  }
  function Bc(t) {
    for (; t === Bi; )
      Bi = qa[--Va], qa[Va] = null, On = qa[--Va], qa[Va] = null;
    for (; t === Cl; )
      Cl = He[--Ue], He[Ue] = null, We = He[--Ue], He[Ue] = null, Fe = He[--Ue], He[Ue] = null;
  }
  function cf(t, e) {
    He[Ue++] = Fe, He[Ue++] = We, He[Ue++] = Cl, Fe = e.id, We = e.overflow, Cl = t;
  }
  var $t = null, Dt = null, it = !1, Al = null, Be = !1, qc = Error(o(519));
  function Ol(t) {
    var e = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Mn(Re(e, t)), qc;
  }
  function sf(t) {
    var e = t.stateNode, l = t.type, a = t.memoizedProps;
    switch (e[te] = t, e[he] = a, l) {
      case "dialog":
        rt("cancel", e), rt("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        rt("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < ti.length; l++)
          rt(ti[l], e);
        break;
      case "source":
        rt("error", e);
        break;
      case "img":
      case "image":
      case "link":
        rt("error", e), rt("load", e);
        break;
      case "details":
        rt("toggle", e);
        break;
      case "input":
        rt("invalid", e), po(
          e,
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
        rt("invalid", e);
        break;
      case "textarea":
        rt("invalid", e), wo(e, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || a.suppressHydrationWarning === !0 || C0(e.textContent, l) ? (a.popover != null && (rt("beforetoggle", e), rt("toggle", e)), a.onScroll != null && rt("scroll", e), a.onScrollEnd != null && rt("scrollend", e), a.onClick != null && (e.onclick = $e), e = !0) : e = !1, e || Ol(t, !0);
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
  function Ya(t) {
    if (t !== $t) return !1;
    if (!it) return Vi(t), it = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || hr(t.type, t.memoizedProps)), l = !l), l && Dt && Ol(t), Vi(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      Dt = J0(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      Dt = J0(t);
    } else
      e === 27 ? (e = Dt, Kl(t.type) ? (t = Nr, Nr = null, Dt = t) : Dt = e) : Dt = $t ? Ve(t.stateNode.nextSibling) : null;
    return !0;
  }
  function ca() {
    Dt = $t = null, it = !1;
  }
  function Vc() {
    var t = Al;
    return t !== null && (be === null ? be = t : be.push.apply(
      be,
      t
    ), Al = null), t;
  }
  function Mn(t) {
    Al === null ? Al = [t] : Al.push(t);
  }
  var Yc = Ke(null), sa = null, vl = null;
  function Ml(t, e, l) {
    Mt(Yc, e._currentValue), e._currentValue = l;
  }
  function yl(t) {
    t._currentValue = Yc.current, Pt(Yc);
  }
  function Yi(t, e, l) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e), t === l) break;
      t = t.return;
    }
  }
  function Lc(t, e, l, a) {
    var n = t.child;
    for (n !== null && (n.return = t); n !== null; ) {
      var i = n.dependencies;
      if (i !== null) {
        var u = n.child;
        i = i.firstContext;
        t: for (; i !== null; ) {
          var s = i;
          i = n;
          for (var f = 0; f < e.length; f++)
            if (s.context === e[f]) {
              i.lanes |= l, s = i.alternate, s !== null && (s.lanes |= l), Yi(
                i.return,
                l,
                t
              ), a || (u = null);
              break t;
            }
          i = s.next;
        }
      } else if (n.tag === 18) {
        if (u = n.return, u === null) throw Error(o(341));
        u.lanes |= l, i = u.alternate, i !== null && (i.lanes |= l), Yi(u, l, t), u = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= l, u = n.alternate, u !== null && (u.lanes |= l), Yi(
          n.return,
          l,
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
  function ra(t, e, l, a) {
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
          var s = n.type;
          Te(n.pendingProps.value, u.value) || (t !== null ? t.push(s) : t = [s]);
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
      l,
      a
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
  function oa(t) {
    sa = t, vl = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function ee(t) {
    return rf(sa, t);
  }
  function Gi(t, e) {
    return sa === null && oa(t), rf(t, e);
  }
  function rf(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, vl === null) {
      if (t === null) throw Error(o(308));
      vl = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else vl = vl.next = e;
    return l;
  }
  var pg = typeof AbortController < "u" ? AbortController : function() {
    var t = [], e = this.signal = {
      aborted: !1,
      addEventListener: function(l, a) {
        t.push(a);
      }
    };
    this.abort = function() {
      e.aborted = !0, t.forEach(function(l) {
        return l();
      });
    };
  }, xg = r.unstable_scheduleCallback, wg = r.unstable_NormalPriority, Gt = {
    $$typeof: nt,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Gc() {
    return {
      controller: new pg(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Dn(t) {
    t.refCount--, t.refCount === 0 && xg(wg, function() {
      t.controller.abort();
    });
  }
  function of(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var l = t.transitionTypes;
      for (l === null && (l = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var a = e[t];
        l.indexOf(a) === -1 && l.push(a);
      }
    }
  }
  var Rn = null;
  function Sg(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Hn = null, Qc = 0, fa = 0, La = null;
  function Ng(t, e) {
    if (Hn === null) {
      var l = Hn = [];
      Qc = 0, fa = ir(), La = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return Qc++, e.then(ff, ff), e;
  }
  function ff() {
    if (--Qc === 0 && (Rn = null, Hn !== null)) {
      La !== null && (La.status = "fulfilled");
      var t = Hn;
      Hn = null, fa = 0, La = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function _g(t, e) {
    var l = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(n) {
        l.push(n);
      }
    };
    return t.then(
      function() {
        a.status = "fulfilled", a.value = e;
        for (var n = 0; n < l.length; n++) (0, l[n])(e);
      },
      function(n) {
        for (a.status = "rejected", a.reason = n, n = 0; n < l.length; n++)
          (0, l[n])(void 0);
      }
    ), a;
  }
  var df = Y.S;
  Y.S = function(t, e) {
    if (n0 = we(), typeof e == "object" && e !== null && typeof e.then == "function" && Ng(t, e), Rn !== null)
      for (var l = un; l !== null; )
        of(l, Rn), l = l.next;
    if (l = t.types, l !== null) {
      for (var a = un; a !== null; )
        of(a, l), a = a.next;
      if (fa !== 0) {
        a = Rn, a === null && (a = Rn = []);
        for (var n = 0; n < l.length; n++) {
          var i = l[n];
          a.indexOf(i) === -1 && a.push(i);
        }
      }
    }
    df !== null && df(t, e);
  };
  var da = Ke(null);
  function Xc() {
    var t = da.current;
    return t !== null ? t : At.pooledCache;
  }
  function Qi(t, e) {
    e === null ? Mt(da, da.current) : Mt(da, e.pool);
  }
  function mf() {
    var t = Xc();
    return t === null ? null : { parent: Gt._currentValue, pool: t };
  }
  var Ga = Error(o(460)), Zc = Error(o(474)), Xi = Error(o(542)), Zi = { then: function() {
  } };
  function hf(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function gf(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then($e, $e), e = l), e.status) {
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
            function(a) {
              if (e.status === "pending") {
                var n = e;
                n.status = "fulfilled", n.value = a;
              }
            },
            function(a) {
              if (e.status === "pending") {
                var n = e;
                n.status = "rejected", n.reason = a;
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
        throw ha = e, Ga;
    }
  }
  function ma(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (ha = l, Ga) : l;
    }
  }
  var ha = null;
  function vf() {
    if (ha === null) throw Error(o(459));
    var t = ha;
    return ha = null, t;
  }
  function yf(t) {
    if (t === Ga || t === Xi)
      throw Error(o(483));
  }
  var Qa = null, Un = 0;
  function ki(t) {
    var e = Un;
    return Un += 1, Qa === null && (Qa = []), gf(Qa, t, e);
  }
  function Dl(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function Ki(t, e) {
    throw e.$$typeof === at ? Error(o(525)) : (t = Object.prototype.toString.call(e), Error(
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
    function l(b, h) {
      if (!t) return null;
      for (; h !== null; )
        e(b, h), h = h.sibling;
      return null;
    }
    function a(b) {
      for (var h = /* @__PURE__ */ new Map(); b !== null; )
        b.key === null ? h.set(b.index, b) : h.set(b.key, b), b = b.sibling;
      return h;
    }
    function n(b, h) {
      return b = hl(b, h), b.index = 0, b.sibling = null, b;
    }
    function i(b, h, x) {
      return b.index = x, t ? (x = b.alternate, x !== null ? (x = x.index, x < h ? (b.flags |= 2, h) : x) : (b.flags |= 134217730, h)) : (b.flags |= 1048576, h);
    }
    function u(b) {
      return t && b.alternate === null && (b.flags |= 134217730), b;
    }
    function s(b, h, x, z) {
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
      ), Dl(b, x), b) : h !== null && (h.elementType === q || typeof q == "object" && q !== null && q.$$typeof === yt && ma(q) === h.type) ? (h = n(h, x.props), Dl(h, x), h.return = b, h) : (h = Ui(
        x.type,
        x.key,
        x.props,
        null,
        b.mode,
        z
      ), Dl(h, x), h.return = b, h);
    }
    function p(b, h, x, z) {
      return h === null || h.tag !== 4 || h.stateNode.containerInfo !== x.containerInfo || h.stateNode.implementation !== x.implementation ? (h = Uc(x, b.mode, z), h.return = b, h) : (h = n(h, x.children || []), h.return = b, h);
    }
    function S(b, h, x, z, q) {
      return h === null || h.tag !== 7 ? (h = ua(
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
            ), Dl(x, h), x.return = b, x;
          case B:
            return h = Uc(
              h,
              b.mode,
              x
            ), h.return = b, h;
          case yt:
            return h = ma(h), E(b, h, x);
        }
        if (xt(h) || k(h))
          return h = ua(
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
        return q !== null ? null : s(b, h, "" + x, z);
      if (typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case Ct:
            return x.key === q ? f(b, h, x, z) : null;
          case B:
            return x.key === q ? p(b, h, x, z) : null;
          case yt:
            return x = ma(x), y(b, h, x, z);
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
        return b = b.get(x) || null, s(h, b, "" + z, q);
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
            return z = ma(z), w(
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
        return l(b, L), it && gl(b, K), q;
      if (L === null) {
        for (; K < x.length; K++)
          L = E(b, x[K], z), L !== null && (h = i(
            L,
            h,
            K
          ), ft === null ? q = L : ft.sibling = L, ft = L);
        return it && gl(b, K), q;
      }
      for (L = a(L); K < x.length; K++)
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
      return t && L.forEach(function(Il) {
        return e(b, Il);
      }), it && gl(b, K), q;
    }
    function V(b, h, x, z) {
      if (x == null) throw Error(o(151));
      for (var q = null, ft = null, L = h, K = h = 0, Zt = null, mt = x.next(); L !== null && !mt.done; K++, mt = x.next()) {
        L.index > K ? (Zt = L, L = null) : Zt = L.sibling;
        var Il = y(b, L, mt.value, z);
        if (Il === null) {
          L === null && (L = Zt);
          break;
        }
        t && L && Il.alternate === null && e(b, L), h = i(Il, h, K), ft === null ? q = Il : ft.sibling = Il, ft = Il, L = Zt;
      }
      if (mt.done)
        return l(b, L), it && gl(b, K), q;
      if (L === null) {
        for (; !mt.done; K++, mt = x.next())
          mt = E(b, mt.value, z), mt !== null && (h = i(mt, h, K), ft === null ? q = mt : ft.sibling = mt, ft = mt);
        return it && gl(b, K), q;
      }
      for (L = a(L); !mt.done; K++, mt = x.next())
        mt = w(L, b, K, mt.value, z), mt !== null && (t && (Zt = mt.alternate, Zt !== null && L.delete(
          Zt.key === null ? K : Zt.key
        )), h = i(mt, h, K), ft === null ? q = mt : ft.sibling = mt, ft = mt);
      return t && L.forEach(function(nv) {
        return e(b, nv);
      }), it && gl(b, K), q;
    }
    function lt(b, h, x, z) {
      if (typeof x == "object" && x !== null && x.type === ct && x.key === null && x.props.ref === void 0 && (x = x.props.children), typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case Ct:
            t: {
              for (var q = x.key; h !== null; ) {
                if (h.key === q) {
                  if (q = x.type, q === ct) {
                    if (h.tag === 7) {
                      l(
                        b,
                        h.sibling
                      ), z = n(
                        h,
                        x.props.children
                      ), Dl(z, x), z.return = b, b = z;
                      break t;
                    }
                  } else if (h.elementType === q || typeof q == "object" && q !== null && q.$$typeof === yt && ma(q) === h.type) {
                    l(
                      b,
                      h.sibling
                    ), z = n(h, x.props), Dl(z, x), z.return = b, b = z;
                    break t;
                  }
                  l(b, h);
                  break;
                } else e(b, h);
                h = h.sibling;
              }
              x.type === ct ? (z = ua(
                x.props.children,
                b.mode,
                z,
                x.key
              ), Dl(z, x), z.return = b, b = z) : (z = Ui(
                x.type,
                x.key,
                x.props,
                null,
                b.mode,
                z
              ), Dl(z, x), z.return = b, b = z);
            }
            return u(b);
          case B:
            t: {
              for (q = x.key; h !== null; ) {
                if (h.key === q)
                  if (h.tag === 4 && h.stateNode.containerInfo === x.containerInfo && h.stateNode.implementation === x.implementation) {
                    l(
                      b,
                      h.sibling
                    ), z = n(h, x.children || []), z.return = b, b = z;
                    break t;
                  } else {
                    l(b, h);
                    break;
                  }
                else e(b, h);
                h = h.sibling;
              }
              z = Uc(x, b.mode, z), z.return = b, b = z;
            }
            return u(b);
          case yt:
            return x = ma(x), lt(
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
          return lt(
            b,
            h,
            ki(x),
            z
          );
        if (x.$$typeof === nt)
          return lt(
            b,
            h,
            Gi(b, x),
            z
          );
        Ki(b, x);
      }
      return typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint" ? (x = "" + x, h !== null && h.tag === 6 ? (l(b, h.sibling), z = n(h, x), z.return = b, b = z) : (l(b, h), z = Hc(x, b.mode, z), z.return = b, b = z), u(b)) : l(b, h);
    }
    return function(b, h, x, z) {
      try {
        Un = 0;
        var q = lt(
          b,
          h,
          x,
          z
        );
        return Qa = null, q;
      } catch (L) {
        if (L === Ga || L === Xi) throw L;
        var ft = ge(29, L, null, b.mode);
        return ft.lanes = z, ft.return = b, ft;
      } finally {
      }
    };
  }
  var ga = bf(!0), pf = bf(!1), Rl = !1;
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
  function Hl(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Ul(t, e, l) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (wt & 2) !== 0) {
      var n = a.pending;
      return n === null ? e.next = e : (e.next = n.next, n.next = e), a.pending = e, e = Hi(t), ef(t, null, l), e;
    }
    return Ri(t, a, e, l), Hi(t);
  }
  function Bn(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, no(t, l);
    }
  }
  function Jc(t, e) {
    var l = t.updateQueue, a = t.alternate;
    if (a !== null && (a = a.updateQueue, l === a)) {
      var n = null, i = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var u = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          i === null ? n = i = u : i = i.next = u, l = l.next;
        } while (l !== null);
        i === null ? n = i = e : i = i.next = e;
      } else n = i = e;
      l = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: i,
        shared: a.shared,
        callbacks: a.callbacks
      }, t.updateQueue = l;
      return;
    }
    t = l.lastBaseUpdate, t === null ? l.firstBaseUpdate = e : t.next = e, l.lastBaseUpdate = e;
  }
  var $c = !1;
  function qn() {
    if ($c) {
      var t = La;
      if (t !== null) throw t;
    }
  }
  function Vn(t, e, l, a) {
    $c = !1;
    var n = t.updateQueue;
    Rl = !1;
    var i = n.firstBaseUpdate, u = n.lastBaseUpdate, s = n.shared.pending;
    if (s !== null) {
      n.shared.pending = null;
      var f = s, p = f.next;
      f.next = null, u === null ? i = p : u.next = p, u = f;
      var S = t.alternate;
      S !== null && (S = S.updateQueue, s = S.lastBaseUpdate, s !== u && (s === null ? S.firstBaseUpdate = p : s.next = p, S.lastBaseUpdate = f));
    }
    if (i !== null) {
      var E = n.baseState;
      u = 0, S = p = f = null, s = i;
      do {
        var y = s.lane & -536870913, w = y !== s.lane;
        if (w ? (ot & y) === y : (a & y) === y) {
          y !== 0 && y === fa && ($c = !0), S !== null && (S = S.next = {
            lane: 0,
            tag: s.tag,
            payload: s.payload,
            callback: null,
            next: null
          });
          t: {
            var H = t, V = s;
            y = e;
            var lt = l;
            switch (V.tag) {
              case 1:
                if (H = V.payload, typeof H == "function") {
                  E = H.call(lt, E, y);
                  break t;
                }
                E = H;
                break t;
              case 3:
                H.flags = H.flags & -65537 | 128;
              case 0:
                if (H = V.payload, y = typeof H == "function" ? H.call(lt, E, y) : H, y == null) break t;
                E = F({}, E, y);
                break t;
              case 2:
                Rl = !0;
            }
          }
          y = s.callback, y !== null && (t.flags |= 64, w && (t.flags |= 8192), w = n.callbacks, w === null ? n.callbacks = [y] : w.push(y));
        } else
          w = {
            lane: y,
            tag: s.tag,
            payload: s.payload,
            callback: s.callback,
            next: null
          }, S === null ? (p = S = w, f = E) : S = S.next = w, u |= y;
        if (s = s.next, s === null) {
          if (s = n.shared.pending, s === null)
            break;
          w = s, s = w.next, w.next = null, n.lastBaseUpdate = w, n.shared.pending = null;
        }
      } while (!0);
      S === null && (f = E), n.baseState = f, n.firstBaseUpdate = p, n.lastBaseUpdate = S, i === null && (n.shared.lanes = 0), Ql |= u, t.lanes = u, t.memoizedState = E;
    }
  }
  function xf(t, e) {
    if (typeof t != "function")
      throw Error(o(191, t));
    t.call(e);
  }
  function wf(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        xf(l[t], e);
  }
  var Bl = Ke(null), Ji = Ke(0);
  function Sf(t, e) {
    t = Sl, Mt(Ji, t), Mt(Bl, e), Sl = t | e.baseLanes;
  }
  function Fc() {
    Mt(Ji, Sl), Mt(Bl, Bl.current);
  }
  function Wc() {
    Sl = Ji.current, Pt(Bl), Pt(Ji);
  }
  var le = Ke(null), ce = null;
  function ql(t) {
    var e = t.alternate;
    Mt(ae, ae.current & 1), Mt(le, t), ce === null && (e === null || Bl.current !== null || e.memoizedState !== null) && (ce = t);
  }
  function Ic(t) {
    Mt(ae, ae.current), Mt(le, t), ce === null && (ce = t);
  }
  function Nf(t) {
    t.tag === 22 ? (Mt(ae, ae.current), Mt(le, t), ce === null && (ce = t)) : Vl();
  }
  function Vl() {
    Mt(ae, ae.current), Mt(le, le.current);
  }
  function ze(t) {
    Pt(le), ce === t && (ce = null), Pt(ae);
  }
  var ae = Ke(0);
  function Yn(t, e) {
    Mt(le, le.current), Mt(ae, e);
  }
  function Pc(t) {
    Pt(ae), Pt(le), ce === t && (ce = null);
  }
  function $i(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || wr(l) || Sr(l)))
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
  var bl = 0, et = null, Et = null, Qt = null, Fi = !1, Xa = !1, va = !1, Wi = 0, Ln = 0, Za = null, Tg = 0;
  function Vt() {
    throw Error(o(321));
  }
  function ts(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!Te(t[l], e[l])) return !1;
    return !0;
  }
  function es(t, e, l, a, n, i) {
    return bl = i, et = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, Y.H = t === null || t.memoizedState === null ? ud : cd, va = !1, i = l(a, n), va = !1, Xa && (i = Tf(
      e,
      l,
      a,
      n
    )), _f(t), i;
  }
  function _f(t) {
    Y.H = nu;
    var e = Et !== null && Et.next !== null;
    if (bl = 0, Qt = Et = et = null, Fi = !1, Ln = 0, Za = null, e) throw Error(o(300));
    t === null || Xt || (t = t.dependencies, t !== null && Li(t) && (Xt = !0));
  }
  function Tf(t, e, l, a) {
    et = t;
    var n = 0;
    do {
      if (Xa && (Za = null), Ln = 0, Xa = !1, 25 <= n) throw Error(o(301));
      if (n += 1, Qt = Et = null, t.updateQueue != null) {
        var i = t.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      Y.H = Dg, i = e(l, a);
    } while (Xa);
    return i;
  }
  function zg() {
    var t = Y.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Gn(e) : e, t = t.useState()[0], (Et !== null ? Et.memoizedState : null) !== t && (et.flags |= 1024), e;
  }
  function ls() {
    var t = Wi !== 0;
    return Wi = 0, t;
  }
  function as(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function ns(t) {
    if (Fi) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      Fi = !1;
    }
    bl = 0, Qt = Et = et = null, Xa = !1, Ln = Wi = 0, Za = null;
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
    return Ln += 1, Za === null && (Za = []), t = gf(Za, t, e), e = et, (Qt === null ? e.memoizedState : Qt.next) === null && (e = e.alternate, Y.H = e === null || e.memoizedState === null ? ud : cd), t;
  }
  function Pi(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Gn(t);
      if (t.$$typeof === D) return;
      if (t.$$typeof === nt) return ee(t);
    }
    throw Error(o(438, String(t)));
  }
  function is(t) {
    var e = null, l = et.updateQueue;
    if (l !== null && (e = l.memoCache), e == null) {
      var a = et.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (e = {
        data: a.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = Ii(), et.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), a = 0; a < t; a++)
        l[a] = Pl;
    return e.index++, l;
  }
  function pl(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function tu(t) {
    var e = Lt();
    return us(e, Et, t);
  }
  function us(t, e, l) {
    var a = t.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = l;
    var n = t.baseQueue, i = a.pending;
    if (i !== null) {
      if (n !== null) {
        var u = n.next;
        n.next = i.next, i.next = u;
      }
      e.baseQueue = n = i, a.pending = null;
    }
    if (i = t.baseState, n === null) t.memoizedState = i;
    else {
      e = n.next;
      var s = u = null, f = null, p = e, S = !1;
      do {
        var E = p.lane & -536870913;
        if (E !== p.lane ? (ot & E) === E : (bl & E) === E) {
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
            }), E === fa && (S = !0);
          else if ((bl & y) === y) {
            p = p.next, y === fa && (S = !0);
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
            }, f === null ? (s = f = E, u = i) : f = f.next = E, et.lanes |= y, Ql |= y;
          E = p.action, va && l(i, E), i = p.hasEagerState ? p.eagerState : l(i, E);
        } else
          y = {
            lane: E,
            revertLane: p.revertLane,
            gesture: p.gesture,
            action: p.action,
            hasEagerState: p.hasEagerState,
            eagerState: p.eagerState,
            next: null
          }, f === null ? (s = f = y, u = i) : f = f.next = y, et.lanes |= E, Ql |= E;
        p = p.next;
      } while (p !== null && p !== e);
      if (f === null ? u = i : f.next = s, !Te(i, t.memoizedState) && (Xt = !0, S && (l = La, l !== null)))
        throw l;
      t.memoizedState = i, t.baseState = u, t.baseQueue = f, a.lastRenderedState = i;
    }
    return n === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function cs(t) {
    var e = Lt(), l = e.queue;
    if (l === null) throw Error(o(311));
    l.lastRenderedReducer = t;
    var a = l.dispatch, n = l.pending, i = e.memoizedState;
    if (n !== null) {
      l.pending = null;
      var u = n = n.next;
      do
        i = t(i, u.action), u = u.next;
      while (u !== n);
      Te(i, e.memoizedState) || (Xt = !0), e.memoizedState = i, e.baseQueue === null && (e.baseState = i), l.lastRenderedState = i;
    }
    return [i, a];
  }
  function zf(t, e, l) {
    var a = et, n = Lt(), i = it;
    if (i) {
      if (l === void 0) throw Error(o(407));
      l = l();
    } else l = e();
    var u = !Te(
      (Et || n).memoizedState,
      l
    );
    if (u && (n.memoizedState = l, Xt = !0), n = n.queue, os(Cf.bind(null, a, n, t), [
      t
    ]), t = n.getSnapshot !== e || u || Qt !== null && (Qt.memoizedState.tag & 1) !== 0, ka(
      t ? 9 : 8,
      { destroy: void 0 },
      jf.bind(null, a, n, l, e),
      null
    ), t) {
      if (a.flags |= 2048, At === null) throw Error(o(349));
      i || (bl & 127) !== 0 || Ef(a, e, l);
    }
    return l;
  }
  function Ef(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = et.updateQueue, e === null ? (e = Ii(), et.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function jf(t, e, l, a) {
    e.value = l, e.getSnapshot = a, Af(e) && Of(t);
  }
  function Cf(t, e, l) {
    return l(function() {
      Af(e) && Of(t);
    });
  }
  function Af(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !Te(t, l);
    } catch {
      return !0;
    }
  }
  function Of(t) {
    var e = ia(t, 2);
    e !== null && pe(e, t, 2);
  }
  function ss(t) {
    var e = oe();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), va) {
        zl(!0);
        try {
          l();
        } finally {
          zl(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: pl,
      lastRenderedState: t
    }, e;
  }
  function Mf(t, e, l, a) {
    return t.baseState = l, us(
      t,
      Et,
      typeof a == "function" ? a : pl
    );
  }
  function Eg(t, e, l, a, n) {
    if (au(t)) throw Error(o(485));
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
      Y.T !== null ? l(!0) : i.isTransition = !1, a(i), l = e.pending, l === null ? (i.next = e.pending = i, Df(e, i)) : (i.next = l.next, e.pending = l.next = i);
    }
  }
  function Df(t, e) {
    var l = e.action, a = e.payload, n = t.state;
    if (e.isTransition) {
      var i = Y.T, u = {};
      u.types = i !== null ? i.types : null, Y.T = u;
      try {
        var s = l(n, a), f = Y.S;
        f !== null && f(u, s), Rf(t, e, s);
      } catch (p) {
        rs(t, e, p);
      } finally {
        i !== null && u.types !== null && (i.types = u.types), Y.T = i;
      }
    } else
      try {
        i = l(n, a), Rf(t, e, i);
      } catch (p) {
        rs(t, e, p);
      }
  }
  function Rf(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        Hf(t, e, a);
      },
      function(a) {
        return rs(t, e, a);
      }
    ) : Hf(t, e, l);
  }
  function Hf(t, e, l) {
    e.status = "fulfilled", e.value = l, Uf(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, Df(t, l)));
  }
  function rs(t, e, l) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = l, Uf(e), e = e.next;
      while (e !== a);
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
      var l = At.formState;
      if (l !== null) {
        t: {
          var a = et;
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
                ), a = n.data === "F!";
                break t;
              }
            }
            Ol(a);
          }
          a = !1;
        }
        a && (e = l[0]);
      }
    }
    return l = oe(), l.memoizedState = l.baseState = e, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Bf,
      lastRenderedState: e
    }, l.queue = a, l = ad.bind(
      null,
      et,
      a
    ), a.dispatch = l, a = ss(!1), i = gs.bind(
      null,
      et,
      !1,
      a.queue
    ), a = oe(), n = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = n, l = Eg.bind(
      null,
      et,
      n,
      i,
      l
    ), n.dispatch = l, a.memoizedState = t, [e, l, !1];
  }
  function Vf(t) {
    var e = Lt();
    return Yf(e, Et, t);
  }
  function Yf(t, e, l) {
    if (e = us(
      t,
      e,
      Bf
    )[0], t = tu(pl)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = Gn(e);
      } catch (u) {
        throw u === Ga ? Xi : u;
      }
    else a = e;
    e = Lt();
    var n = e.queue, i = n.dispatch;
    return l !== e.memoizedState && (et.flags |= 2048, ka(
      9,
      { destroy: void 0 },
      jg.bind(null, n, l),
      null
    )), [a, i, t];
  }
  function jg(t, e) {
    t.action = e;
  }
  function Lf(t) {
    var e = Lt(), l = Et;
    if (l !== null)
      return Yf(e, l, t);
    Lt(), e = e.memoizedState, l = Lt();
    var a = l.queue.dispatch;
    return l.memoizedState = t, [e, a, !1];
  }
  function ka(t, e, l, a) {
    return t = { tag: t, create: l, deps: a, inst: e, next: null }, e = et.updateQueue, e === null && (e = Ii(), et.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (a = l.next, l.next = t, t.next = a, e.lastEffect = t), t;
  }
  function Gf() {
    return Lt().memoizedState;
  }
  function eu(t, e, l, a) {
    var n = oe();
    et.flags |= t, n.memoizedState = ka(
      1 | e,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function lu(t, e, l, a) {
    var n = Lt();
    a = a === void 0 ? null : a;
    var i = n.memoizedState.inst;
    Et !== null && a !== null && ts(a, Et.memoizedState.deps) ? n.memoizedState = ka(e, i, l, a) : (et.flags |= t, n.memoizedState = ka(
      1 | e,
      i,
      l,
      a
    ));
  }
  function Qf(t, e) {
    eu(8390656, 8, t, e);
  }
  function os(t, e) {
    lu(2048, 8, t, e);
  }
  function Cg(t) {
    et.flags |= 4;
    var e = et.updateQueue;
    if (e === null)
      e = Ii(), et.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function Xf(t) {
    var e = Lt().memoizedState;
    return Cg({ ref: e, nextImpl: t }), function() {
      if ((wt & 2) !== 0) throw Error(o(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function Zf(t, e) {
    return lu(4, 2, t, e);
  }
  function kf(t, e) {
    return lu(4, 4, t, e);
  }
  function Kf(t, e) {
    if (typeof e == "function") {
      t = t();
      var l = e(t);
      return function() {
        typeof l == "function" ? l() : e(null);
      };
    }
    if (e != null)
      return t = t(), e.current = t, function() {
        e.current = null;
      };
  }
  function Jf(t, e, l) {
    l = l != null ? l.concat([t]) : null, lu(4, 4, Kf.bind(null, e, t), l);
  }
  function fs() {
  }
  function $f(t, e) {
    var l = Lt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    return e !== null && ts(e, a[1]) ? a[0] : (l.memoizedState = [t, e], t);
  }
  function Ff(t, e) {
    var l = Lt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    if (e !== null && ts(e, a[1]))
      return a[0];
    if (a = t(), va) {
      zl(!0);
      try {
        t();
      } finally {
        zl(!1);
      }
    }
    return l.memoizedState = [a, e], a;
  }
  function ds(t, e, l) {
    return l === void 0 || (bl & 1073741824) !== 0 && (ot & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = u0(), et.lanes |= t, Ql |= t, l);
  }
  function Wf(t, e, l, a) {
    return Te(l, e) ? l : Bl.current !== null ? (t = ds(t, l, a), Te(t, e) || (Xt = !0), t) : (bl & 106) === 0 || (bl & 1073741824) !== 0 && (ot & 261930) === 0 ? (Xt = !0, t.memoizedState = l) : (t = u0(), et.lanes |= t, Ql |= t, e);
  }
  function If(t, e, l, a, n) {
    var i = W.p;
    W.p = i !== 0 && 8 > i ? i : 8;
    var u = Y.T, s = {};
    s.types = u !== null ? u.types : null, Y.T = s, gs(t, !1, e, l);
    try {
      var f = n(), p = Y.S;
      if (p !== null && p(s, f), f !== null && typeof f == "object" && typeof f.then == "function") {
        var S = _g(
          f,
          a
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
          a,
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
      W.p = i, u !== null && s.types !== null && (u.types = s.types), Y.T = u;
    }
  }
  function Ag() {
  }
  function ms(t, e, l, a) {
    if (t.tag !== 5) throw Error(o(476));
    var n = Pf(t).queue;
    If(
      t,
      n,
      e,
      sl,
      l === null ? Ag : function() {
        return td(t), l(a);
      }
    );
  }
  function Pf(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: sl,
      baseState: sl,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: pl,
        lastRenderedState: sl
      },
      next: null
    };
    var l = {};
    return e.next = {
      memoizedState: l,
      baseState: l,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: pl,
        lastRenderedState: l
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
  function hs() {
    return ee(dn);
  }
  function ed() {
    return Lt().memoizedState;
  }
  function ld() {
    return Lt().memoizedState;
  }
  function Og(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = Ae();
          t = Hl(l);
          var a = Ul(e, t, l);
          a !== null && (pe(a, e, l), Bn(a, e, l)), e = { cache: Gc() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function Mg(t, e, l) {
    var a = Ae();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, au(t) ? nd(e, l) : (l = Dc(t, e, l, a), l !== null && (pe(l, t, a), id(l, e, a)));
  }
  function ad(t, e, l) {
    var a = Ae();
    Qn(t, e, l, a);
  }
  function Qn(t, e, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (au(t)) nd(e, n);
    else {
      var i = t.alternate;
      if (t.lanes === 0 && (i === null || i.lanes === 0) && (i = e.lastRenderedReducer, i !== null))
        try {
          var u = e.lastRenderedState, s = i(u, l);
          if (n.hasEagerState = !0, n.eagerState = s, Te(s, u))
            return Ri(t, e, n, 0), At === null && Di(), !1;
        } catch {
        } finally {
        }
      if (l = Dc(t, e, n, a), l !== null)
        return pe(l, t, a), id(l, e, a), !0;
    }
    return !1;
  }
  function gs(t, e, l, a) {
    if (a = {
      lane: 2,
      revertLane: ir(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, au(t)) {
      if (e) throw Error(o(479));
    } else
      e = Dc(
        t,
        l,
        a,
        2
      ), e !== null && pe(e, t, 2);
  }
  function au(t) {
    var e = t.alternate;
    return t === et || e !== null && e === et;
  }
  function nd(t, e) {
    Xa = Fi = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function id(t, e, l) {
    if ((l & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, no(t, l);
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
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, eu(
        4194308,
        4,
        Kf.bind(null, e, t),
        l
      );
    },
    useLayoutEffect: function(t, e) {
      return eu(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      eu(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var l = oe();
      e = e === void 0 ? null : e;
      var a = t();
      if (va) {
        zl(!0);
        try {
          t();
        } finally {
          zl(!1);
        }
      }
      return l.memoizedState = [a, e], a;
    },
    useReducer: function(t, e, l) {
      var a = oe();
      if (l !== void 0) {
        var n = l(e);
        if (va) {
          zl(!0);
          try {
            l(e);
          } finally {
            zl(!1);
          }
        }
      } else n = e;
      return a.memoizedState = a.baseState = n, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: n
      }, a.queue = t, t = t.dispatch = Mg.bind(
        null,
        et,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var e = oe();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = ss(t);
      var e = t.queue, l = ad.bind(null, et, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: fs,
    useDeferredValue: function(t, e) {
      var l = oe();
      return ds(l, t, e);
    },
    useTransition: function() {
      var t = ss(!1);
      return t = If.bind(
        null,
        et,
        t.queue,
        !0,
        !1
      ), oe().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var a = et, n = oe();
      if (it) {
        if (l === void 0)
          throw Error(o(407));
        l = l();
      } else {
        if (l = e(), At === null)
          throw Error(o(349));
        (ot & 127) !== 0 || Ef(a, e, l);
      }
      n.memoizedState = l;
      var i = { value: l, getSnapshot: e };
      return n.queue = i, Qf(Cf.bind(null, a, i, t), [
        t
      ]), a.flags |= 2048, ka(
        9,
        { destroy: void 0 },
        jf.bind(
          null,
          a,
          i,
          l,
          e
        ),
        null
      ), l;
    },
    useId: function() {
      var t = oe(), e = At.identifierPrefix;
      if (it) {
        var l = We, a = Fe;
        l = (a & ~(1 << 32 - Ne(a) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = Wi++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = Tg++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: hs,
    useFormState: qf,
    useActionState: qf,
    useOptimistic: function(t) {
      var e = oe();
      e.memoizedState = e.baseState = t;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = l, e = gs.bind(
        null,
        et,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: is,
    useCacheRefresh: function() {
      return oe().memoizedState = Og.bind(
        null,
        et
      );
    },
    useEffectEvent: function(t) {
      var e = oe(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((wt & 2) !== 0)
          throw Error(o(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, cd = {
    readContext: ee,
    use: Pi,
    useCallback: $f,
    useContext: ee,
    useEffect: os,
    useImperativeHandle: Jf,
    useInsertionEffect: Zf,
    useLayoutEffect: kf,
    useMemo: Ff,
    useReducer: tu,
    useRef: Gf,
    useState: function() {
      return tu(pl);
    },
    useDebugValue: fs,
    useDeferredValue: function(t, e) {
      var l = Lt();
      return Wf(
        l,
        Et.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = tu(pl)[0], e = Lt().memoizedState;
      return [
        typeof t == "boolean" ? t : Gn(t),
        e
      ];
    },
    useSyncExternalStore: zf,
    useId: ed,
    useHostTransitionStatus: hs,
    useFormState: Vf,
    useActionState: Vf,
    useOptimistic: function(t, e) {
      var l = Lt();
      return Mf(l, Et, t, e);
    },
    useMemoCache: is,
    useCacheRefresh: ld,
    useEffectEvent: Xf
  }, Dg = {
    readContext: ee,
    use: Pi,
    useCallback: $f,
    useContext: ee,
    useEffect: os,
    useImperativeHandle: Jf,
    useInsertionEffect: Zf,
    useLayoutEffect: kf,
    useMemo: Ff,
    useReducer: cs,
    useRef: Gf,
    useState: function() {
      return cs(pl);
    },
    useDebugValue: fs,
    useDeferredValue: function(t, e) {
      var l = Lt();
      return Et === null ? ds(l, t, e) : Wf(
        l,
        Et.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = cs(pl)[0], e = Lt().memoizedState;
      return [
        typeof t == "boolean" ? t : Gn(t),
        e
      ];
    },
    useSyncExternalStore: zf,
    useId: ed,
    useHostTransitionStatus: hs,
    useFormState: Lf,
    useActionState: Lf,
    useOptimistic: function(t, e) {
      var l = Lt();
      return Et !== null ? Mf(l, Et, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: is,
    useCacheRefresh: ld,
    useEffectEvent: Xf
  };
  function vs(t, e, l, a) {
    e = t.memoizedState, l = l(a, e), l = l == null ? e : F({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var ys = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var a = Ae(), n = Hl(a);
      n.payload = e, l != null && (n.callback = l), e = Ul(t, n, a), e !== null && (pe(e, t, a), Bn(e, t, a));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var a = Ae(), n = Hl(a);
      n.tag = 1, n.payload = e, l != null && (n.callback = l), e = Ul(t, n, a), e !== null && (pe(e, t, a), Bn(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = Ae(), a = Hl(l);
      a.tag = 2, e != null && (a.callback = e), e = Ul(t, a, l), e !== null && (pe(e, t, l), Bn(e, t, l));
    }
  };
  function sd(t, e, l, a, n, i, u) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, i, u) : e.prototype && e.prototype.isPureReactComponent ? !Cn(l, a) || !Cn(n, i) : !0;
  }
  function rd(t, e, l, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, a), e.state !== t && ys.enqueueReplaceState(e, e.state, null);
  }
  function ya(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var a in e)
        a !== "ref" && (l[a] = e[a]);
    }
    if (t = t.defaultProps) {
      l === e && (l = F({}, l));
      for (var n in t)
        l[n] === void 0 && (l[n] = t[n]);
    }
    return l;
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
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function md(t, e, l) {
    try {
      var a = t.onCaughtError;
      a(l.value, {
        componentStack: l.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null
      });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function bs(t, e, l) {
    return l = Hl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      iu(t, e);
    }, l;
  }
  function hd(t) {
    return t = Hl(t), t.tag = 3, t;
  }
  function gd(t, e, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var i = a.value;
      t.payload = function() {
        return n(i);
      }, t.callback = function() {
        md(e, l, a);
      };
    }
    var u = l.stateNode;
    u !== null && typeof u.componentDidCatch == "function" && (t.callback = function() {
      md(e, l, a), typeof n != "function" && (Xl === null ? Xl = /* @__PURE__ */ new Set([this]) : Xl.add(this));
      var s = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: s !== null ? s : ""
      });
    });
  }
  function Rg(t, e, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (e = l.alternate, e !== null && ra(
        e,
        l,
        n,
        !0
      ), l = le.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return ce === null ? zu() : l.alternate === null && Yt === 0 && (Yt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === Zi ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), lr(t, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === Zi ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), lr(t, a, n)), !1;
        }
        throw Error(o(435, l.tag));
      }
      return lr(t, a, n), zu(), !1;
    }
    if (it)
      return e = le.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, a !== qc && (t = Error(o(422), { cause: a }), Mn(Re(t, l)))) : (a !== qc && (e = Error(o(423), {
        cause: a
      }), Mn(
        Re(e, l)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, a = Re(a, l), n = bs(
        t.stateNode,
        a,
        n
      ), Jc(t, n), Yt !== 4 && (Yt = 2)), !1;
    var i = Error(o(520), { cause: a });
    if (i = Re(i, l), Wn === null ? Wn = [i] : Wn.push(i), Yt !== 4 && (Yt = 2), e === null) return !0;
    a = Re(a, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = n & -n, l.lanes |= t, t = bs(l.stateNode, a, t), Jc(l, t), !1;
        case 1:
          if (e = l.type, i = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (Xl === null || !Xl.has(i))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = hd(n), gd(
              n,
              t,
              l,
              a
            ), Jc(l, n), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var ps = Error(o(461)), Xt = !1;
  function Kt(t, e, l, a) {
    e.child = t === null ? pf(e, null, l, a) : ga(
      e,
      t.child,
      l,
      a
    );
  }
  function vd(t, e, l, a, n) {
    l = l.render;
    var i = e.ref;
    if ("ref" in a) {
      var u = {};
      for (var s in a)
        s !== "ref" && (u[s] = a[s]);
    } else u = a;
    return oa(e), a = es(
      t,
      e,
      l,
      u,
      i,
      n
    ), s = ls(), t !== null && !Xt ? (as(t, e, n), xl(t, e, n)) : (it && s && qi(e), e.flags |= 1, Kt(t, e, a, n), e.child);
  }
  function yd(t, e, l, a, n) {
    if (t === null) {
      var i = l.type;
      return typeof i == "function" && !Rc(i) && i.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = i, bd(
        t,
        e,
        i,
        a,
        n
      )) : (t = Ui(
        l.type,
        null,
        a,
        e,
        e.mode,
        n
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (i = t.child, !Es(t, n)) {
      var u = i.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Cn, l(u, a) && t.ref === e.ref)
        return xl(t, e, n);
    }
    return e.flags |= 1, t = hl(i, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function bd(t, e, l, a, n) {
    if (t !== null) {
      var i = t.memoizedProps;
      if (Cn(i, a) && t.ref === e.ref)
        if (Xt = !1, e.pendingProps = a = i, Es(t, n))
          (t.flags & 131072) !== 0 && (Xt = !0);
        else
          return e.lanes = t.lanes, xl(t, e, n);
    }
    return xs(
      t,
      e,
      l,
      a,
      n
    );
  }
  function pd(t, e, l, a) {
    var n = a.children, i = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (i = i !== null ? i.baseLanes | l : l, t !== null) {
          for (a = e.child = t.child, n = 0; a !== null; )
            n = n | a.lanes | a.childLanes, a = a.sibling;
          a = n & ~i;
        } else a = 0, e.child = null;
        return xd(
          t,
          e,
          i,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Qi(
          e,
          i !== null ? i.cachePool : null
        ), i !== null ? Sf(e, i) : Fc(), Nf(e);
      else
        return a = e.lanes = 536870912, xd(
          t,
          e,
          i !== null ? i.baseLanes | l : l,
          l,
          a
        );
    } else
      i !== null ? (Qi(e, i.cachePool), Sf(e, i), Vl(), e.memoizedState = null) : (t !== null && Qi(e, null), Fc(), Vl());
    return Kt(t, e, n, l), e.child;
  }
  function Xn(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function xd(t, e, l, a, n) {
    var i = Xc();
    return i = i === null ? null : { parent: Gt._currentValue, pool: i }, e.memoizedState = {
      baseLanes: l,
      cachePool: i
    }, t !== null && Qi(e, null), Fc(), Nf(e), t !== null && ra(t, e, a, !0), e.childLanes = n, null;
  }
  function uu(t, e) {
    return e = cu(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function wd(t, e, l) {
    return ga(e, t.child, null, l), t = uu(e, e.pendingProps), t.flags |= 2, ze(e), e.memoizedState = null, t;
  }
  function Hg(t, e, l) {
    var a = e.pendingProps, n = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (it) {
        if (a.mode === "hidden")
          return t = uu(e, a), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Xn(null, t);
        if (Ic(e), (t = Dt) ? (t = K0(
          t,
          Be
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Cl !== null ? { id: Fe, overflow: We } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = af(t), l.return = e, e.child = l, $t = e, Dt = null)) : t = null, t === null) throw Ol(e);
        return e.lanes = 536870912, null;
      }
      return uu(e, a);
    }
    var i = t.memoizedState;
    if (i !== null) {
      var u = i.dehydrated;
      if (Ic(e), n)
        if (e.flags & 256)
          e.flags &= -257, e = wd(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(o(558));
      else if (Xt || ra(t, e, l, !1), n = (l & t.childLanes) !== 0, Xt || n) {
        if (Bl.current === null) {
          if (a = At, a !== null && (u = io(a, l), u !== 0 && u !== i.retryLane))
            throw i.retryLane = u, ia(t, u), pe(a, t, u), ps;
          zu();
        }
        e = wd(
          t,
          e,
          l
        );
      } else
        t = i.treeContext, Dt = Ve(u.nextSibling), $t = e, it = !0, Al = null, Be = !1, t !== null && cf(e, t), e = uu(e, a), e.flags |= 134221824;
      return e;
    }
    return t = hl(t.child, {
      mode: a.mode,
      children: a.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Ka(t, e) {
    var l = e.ref;
    if (l === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(o(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function xs(t, e, l, a, n) {
    return oa(e), l = es(
      t,
      e,
      l,
      a,
      void 0,
      n
    ), a = ls(), t !== null && !Xt ? (as(t, e, n), xl(t, e, n)) : (it && a && qi(e), e.flags |= 1, Kt(t, e, l, n), e.child);
  }
  function Sd(t, e, l, a, n, i) {
    return oa(e), e.updateQueue = null, l = Tf(
      e,
      a,
      l,
      n
    ), _f(t), a = ls(), t !== null && !Xt ? (as(t, e, i), xl(t, e, i)) : (it && a && qi(e), e.flags |= 1, Kt(t, e, l, i), e.child);
  }
  function Nd(t, e, l, a, n) {
    if (oa(e), e.stateNode === null) {
      var i = Ba, u = l.contextType;
      typeof u == "object" && u !== null && (i = ee(u)), i = new l(a, i), e.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = ys, e.stateNode = i, i._reactInternals = e, i = e.stateNode, i.props = a, i.state = e.memoizedState, i.refs = {}, kc(e), u = l.contextType, i.context = typeof u == "object" && u !== null ? ee(u) : Ba, i.state = e.memoizedState, u = l.getDerivedStateFromProps, typeof u == "function" && (vs(
        e,
        l,
        u,
        a
      ), i.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (u = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), u !== i.state && ys.enqueueReplaceState(i, i.state, null), Vn(e, a, i, n), qn(), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      i = e.stateNode;
      var s = e.memoizedProps, f = ya(l, s);
      i.props = f;
      var p = i.context, S = l.contextType;
      u = Ba, typeof S == "object" && S !== null && (u = ee(S));
      var E = l.getDerivedStateFromProps;
      S = typeof E == "function" || typeof i.getSnapshotBeforeUpdate == "function", s = e.pendingProps !== s, S || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s || p !== u) && rd(
        e,
        i,
        a,
        u
      ), Rl = !1;
      var y = e.memoizedState;
      i.state = y, Vn(e, a, i, n), qn(), p = e.memoizedState, s || y !== p || Rl ? (typeof E == "function" && (vs(
        e,
        l,
        E,
        a
      ), p = e.memoizedState), (f = Rl || sd(
        e,
        l,
        f,
        a,
        y,
        p,
        u
      )) ? (S || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = p), i.props = a, i.state = p, i.context = u, a = f) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      i = e.stateNode, Kc(t, e), u = e.memoizedProps, S = ya(l, u), i.props = S, E = e.pendingProps, y = i.context, p = l.contextType, f = Ba, typeof p == "object" && p !== null && (f = ee(p)), s = l.getDerivedStateFromProps, (p = typeof s == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (u !== E || y !== f) && rd(
        e,
        i,
        a,
        f
      ), Rl = !1, y = e.memoizedState, i.state = y, Vn(e, a, i, n), qn();
      var w = e.memoizedState;
      u !== E || y !== w || Rl || t !== null && t.dependencies !== null && Li(t.dependencies) ? (typeof s == "function" && (vs(
        e,
        l,
        s,
        a
      ), w = e.memoizedState), (S = Rl || sd(
        e,
        l,
        S,
        a,
        y,
        w,
        f
      ) || t !== null && t.dependencies !== null && Li(t.dependencies)) ? (p || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(a, w, f), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        a,
        w,
        f
      )), typeof i.componentDidUpdate == "function" && (e.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || u === t.memoizedProps && y === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || u === t.memoizedProps && y === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = w), i.props = a, i.state = w, i.context = f, a = S) : (typeof i.componentDidUpdate != "function" || u === t.memoizedProps && y === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || u === t.memoizedProps && y === t.memoizedState || (e.flags |= 1024), a = !1);
    }
    return i = a, Ka(t, e), a = (e.flags & 128) !== 0, i || a ? (i = e.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : i.render(), e.flags |= 1, t !== null && a ? (e.child = ga(
      e,
      t.child,
      null,
      n
    ), e.child = ga(
      e,
      null,
      l,
      n
    )) : Kt(t, e, l, n), e.memoizedState = i.state, t = e.child) : t = xl(
      t,
      e,
      n
    ), t;
  }
  function _d(t, e, l, a) {
    return ca(), e.flags |= 256, Kt(t, e, l, a), e.child;
  }
  var ws = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Ss(t) {
    return { baseLanes: t, cachePool: mf() };
  }
  function Ns(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= Ce), t;
  }
  function Td(t, e, l) {
    var a = e.pendingProps, n = !1, i = (e.flags & 128) !== 0, u;
    if ((u = i) || (u = t !== null && t.memoizedState === null ? !1 : (ae.current & 2) !== 0), u && (n = !0, e.flags &= -129), u = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (it) {
        if (n ? ql(e) : Vl(), (t = Dt) ? (t = K0(
          t,
          Be
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Cl !== null ? { id: Fe, overflow: We } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = af(t), l.return = e, e.child = l, $t = e, Dt = null)) : t = null, t === null) throw Ol(e);
        return Sr(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return i = a.children, a = a.fallback, n ? (Vl(), n = e.mode, i = cu(
        { mode: "hidden", children: i },
        n
      ), a = ua(
        a,
        n,
        l,
        null
      ), i.return = e, a.return = e, i.sibling = a, e.child = i, a = e.child, a.memoizedState = Ss(l), a.childLanes = Ns(
        t,
        u,
        l
      ), e.memoizedState = ws, Xn(null, a)) : (ql(e), _s(e, i));
    }
    var s = t.memoizedState;
    if (s !== null) {
      var f = s.dehydrated;
      if (f !== null)
        return Ug(
          t,
          e,
          i,
          u,
          a,
          f,
          s,
          l
        );
    }
    return n ? (Vl(), n = a.fallback, i = e.mode, s = t.child, f = s.sibling, a = hl(s, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = s.subtreeFlags & 1206910976, f !== null ? n = hl(f, n) : (n = ua(
      n,
      i,
      l,
      null
    ), n.flags |= 2), n.return = e, a.return = e, a.sibling = n, e.child = a, Xn(null, a), a = e.child, n = t.child.memoizedState, n === null ? n = Ss(l) : (i = n.cachePool, i !== null ? (s = Gt._currentValue, i = i.parent !== s ? { parent: s, pool: s } : i) : i = mf(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: i
    }), a.memoizedState = n, a.childLanes = Ns(
      t,
      u,
      l
    ), e.memoizedState = ws, Xn(t.child, a)) : (ql(e), l = t.child, t = l.sibling, l = hl(l, {
      mode: "visible",
      children: a.children
    }), l.return = e, l.sibling = null, t !== null && (u = e.deletions, u === null ? (e.deletions = [t], e.flags |= 16) : u.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function _s(t, e) {
    return e = cu(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function cu(t, e) {
    return t = ge(22, t, null, e), t.lanes = 0, t;
  }
  function su(t, e, l) {
    return ga(e, t.child, null, l), t = _s(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function Ug(t, e, l, a, n, i, u, s) {
    if (l)
      return e.flags & 256 ? (ql(e), e.flags &= -257, su(
        t,
        e,
        s
      )) : e.memoizedState !== null ? (Vl(), e.child = t.child, e.flags |= 128, null) : (Vl(), i = n.fallback, u = e.mode, n = cu(
        { mode: "visible", children: n.children },
        u
      ), i = ua(
        i,
        u,
        s,
        null
      ), i.flags |= 2, n.return = e, i.return = e, n.sibling = i, e.child = n, ga(e, t.child, null, s), n = e.child, n.memoizedState = Ss(s), n.childLanes = Ns(
        t,
        a,
        s
      ), e.memoizedState = ws, Xn(null, n));
    if (ql(e), Sr(i)) {
      if (a = i.nextSibling && i.nextSibling.dataset, a) var f = a.dgst;
      return a = f, a !== "" && (n = Error(o(419)), n.stack = "", n.digest = a, Mn({ value: n, source: null, stack: null })), su(
        t,
        e,
        s
      );
    }
    if (Xt || ra(t, e, s, !1), a = (s & t.childLanes) !== 0, Xt || a) {
      if (Bl.current !== null)
        return su(
          t,
          e,
          s
        );
      if (a = At, a !== null && (n = io(
        a,
        s
      ), n !== 0 && n !== u.retryLane))
        throw u.retryLane = n, ia(t, n), pe(a, t, n), ps;
      return wr(i) || zu(), su(
        t,
        e,
        s
      );
    }
    return wr(i) ? (e.flags |= 192, e.child = t.child, null) : (t = u.treeContext, Dt = Ve(i.nextSibling), $t = e, it = !0, Al = null, Be = !1, t !== null && cf(e, t), e = _s(
      e,
      n.children
    ), e.flags |= 134221824, e);
  }
  function zd(t, e, l) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), Yi(t.return, e, l);
  }
  function Ed(t) {
    for (var e = null; t !== null; ) {
      var l = t.alternate;
      l !== null && $i(l) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function ru(t, e, l, a, n, i) {
    var u = t.memoizedState;
    u === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: l,
      tailMode: n,
      treeForkCount: i
    } : (u.isBackwards = e, u.rendering = null, u.renderingStartTime = 0, u.last = a, u.tail = l, u.tailMode = n, u.treeForkCount = i);
  }
  function Ts(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var l = e.sibling;
      e.sibling = t.child, t.child = e, e = l;
    }
  }
  function zs(t, e, l) {
    var a = e.pendingProps, n = a.revealOrder, i = a.tail;
    a = a.children;
    var u = ae.current;
    if (e.flags & 128)
      return Yn(e, u), null;
    var s = (u & 2) !== 0;
    if (s ? (u = u & 1 | 2, e.flags |= 128) : u &= 1, Yn(e, u), n === "backwards" && t !== null ? (Ts(t), Kt(t, e, a, l), Ts(t)) : Kt(t, e, a, l), a = it ? On : 0, !s && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && zd(t, l, e);
        else if (t.tag === 19)
          zd(t, l, e);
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
        l = Ed(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null, Ts(e)), ru(
          e,
          !0,
          n,
          null,
          i,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, n = e.child, e.child = null; n !== null; ) {
          if (t = n.alternate, t !== null && $i(t) === null) {
            e.child = n;
            break;
          }
          t = n.sibling, n.sibling = l, l = n, n = t;
        }
        ru(
          e,
          !0,
          l,
          null,
          i,
          a
        );
        break;
      case "together":
        ru(
          e,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        e.memoizedState = null;
        break;
      default:
        l = Ed(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null), ru(
          e,
          !1,
          n,
          l,
          i,
          a
        );
    }
    return e.child;
  }
  function jd(t, e, l) {
    var a = e.pendingProps;
    return Ml(e, e.type, a.value), Kt(t, e, a.children, l), e.child;
  }
  function xl(t, e, l) {
    if (t !== null && (e.dependencies = t.dependencies), Ql |= e.lanes, (l & e.childLanes) === 0)
      if (t !== null) {
        if (ra(
          t,
          e,
          l,
          !1
        ), (l & e.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && e.child !== t.child)
      throw Error(o(153));
    if (e.child !== null) {
      for (t = e.child, l = hl(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
        t = t.sibling, l = l.sibling = hl(t, t.pendingProps), l.return = e;
      l.sibling = null;
    }
    return e.child;
  }
  function Es(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Li(t)));
  }
  function Bg(t, e, l) {
    switch (e.tag) {
      case 3:
        hi(e, e.stateNode.containerInfo), Ml(e, Gt, t.memoizedState.cache), ca();
        break;
      case 27:
      case 5:
        tc(e);
        break;
      case 4:
        hi(e, e.stateNode.containerInfo);
        break;
      case 10:
        Ml(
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
        var a = e.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return ql(e), e.flags |= 128, null;
          a = ra(
            t,
            e,
            l,
            !1
          );
          var n = e.child.childLanes;
          return a || (l & n) !== 0 ? Td(t, e, l) : (ql(e), t = xl(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        }
        ql(e);
        break;
      case 19:
        if (e.flags & 128)
          return zs(
            t,
            e,
            l
          );
        if (n = (t.flags & 128) !== 0, a = (l & e.childLanes) !== 0, a || (ra(
          t,
          e,
          l,
          !1
        ), a = (l & e.childLanes) !== 0), n) {
          if (a)
            return zs(
              t,
              e,
              l
            );
          e.flags |= 128;
        }
        if (n = e.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Yn(e, ae.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, pd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        Ml(e, Gt, t.memoizedState.cache);
    }
    return xl(t, e, l);
  }
  function Cd(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Xt = !0;
      else {
        if (!Es(t, l) && (e.flags & 128) === 0)
          return Xt = !1, Bg(
            t,
            e,
            l
          );
        Xt = (t.flags & 131072) !== 0;
      }
    else
      Xt = !1, it && (e.flags & 1048576) !== 0 && uf(e, On, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = ma(e.elementType), e.type = t, typeof t == "function")
            Rc(t) ? (a = ya(t, a), e.tag = 1, e = Nd(
              null,
              e,
              t,
              a,
              l
            )) : (e.tag = 0, e = xs(
              null,
              e,
              t,
              a,
              l
            ));
          else {
            if (t != null) {
              var n = t.$$typeof;
              if (n === M) {
                e.tag = 11, e = vd(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === Nt) {
                e.tag = 14, e = yd(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === nt) {
                e.tag = 10, e.type = t, e = jd(
                  null,
                  e,
                  l
                );
                break t;
              }
            }
            throw e = bt(t) || t, Error(o(306, e, ""));
          }
        }
        return e;
      case 0:
        return xs(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 1:
        return a = e.type, n = ya(
          a,
          e.pendingProps
        ), Nd(
          t,
          e,
          a,
          n,
          l
        );
      case 3:
        t: {
          if (hi(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(o(387));
          a = e.pendingProps;
          var i = e.memoizedState;
          n = i.element, Kc(t, e), Vn(e, a, null, l);
          var u = e.memoizedState;
          if (a = u.cache, Ml(e, Gt, a), a !== i.cache && Lc(
            e,
            [Gt],
            l,
            !0
          ), qn(), a = u.element, i.isDehydrated)
            if (i = {
              element: a,
              isDehydrated: !1,
              cache: u.cache
            }, e.updateQueue.baseState = i, e.memoizedState = i, e.flags & 256) {
              e = _d(
                t,
                e,
                a,
                l
              );
              break t;
            } else if (a !== n) {
              n = Re(
                Error(o(424)),
                e
              ), Mn(n), e = _d(
                t,
                e,
                a,
                l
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
              for (Dt = Ve(t.firstChild), $t = e, it = !0, Al = null, Be = !0, l = pf(
                e,
                null,
                a,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
            }
          else {
            if (ca(), a === n) {
              e = xl(
                t,
                e,
                l
              );
              break t;
            }
            Kt(t, e, a, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return Ka(t, e), t === null ? (l = tm(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : it || (e.stateNode = D0(
          e.type,
          e.pendingProps,
          _l.current,
          e
        )) : e.memoizedState = tm(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return tc(e), t === null && it && (a = e.stateNode = F0(
          e.type,
          e.pendingProps,
          _l.current
        ), $t = e, Be = !0, n = Dt, Kl(e.type) ? (Nr = n, Dt = Ve(a.firstChild)) : Dt = n), Kt(
          t,
          e,
          e.pendingProps.children,
          l
        ), Ka(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && it && ((n = a = Dt) && (a = O1(
          a,
          e.type,
          e.pendingProps,
          Be
        ), a !== null ? (e.stateNode = a, $t = e, Dt = Ve(a.firstChild), Be = !1, n = !0) : n = !1), n || Ol(e)), tc(e), n = e.type, i = e.pendingProps, u = t !== null ? t.memoizedProps : null, a = i.children, hr(n, i) ? a = null : u !== null && hr(n, u) && (e.flags |= 32), e.memoizedState !== null && (n = es(
          t,
          e,
          zg,
          null,
          null,
          l
        ), dn._currentValue = n), Ka(t, e), Kt(t, e, a, l), e.child;
      case 6:
        return t === null && it && ((t = l = Dt) && (l = M1(
          l,
          e.pendingProps,
          Be
        ), l !== null ? (e.stateNode = l, $t = e, Dt = null, t = !0) : t = !1), t || Ol(e)), null;
      case 13:
        return Td(t, e, l);
      case 4:
        return hi(
          e,
          e.stateNode.containerInfo
        ), a = e.pendingProps, t === null ? e.child = ga(
          e,
          null,
          a,
          l
        ) : Kt(t, e, a, l), e.child;
      case 11:
        return vd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return a = e.pendingProps, Ka(t, e), Kt(t, e, a, l), e.child;
      case 8:
        return Kt(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 12:
        return Kt(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 10:
        return jd(t, e, l);
      case 9:
        return n = e.type._context, a = e.pendingProps.children, oa(e), n = ee(n), a = a(n), e.flags |= 1, Kt(t, e, a, l), e.child;
      case 14:
        return yd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return bd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return zs(t, e, l);
      case 31:
        return Hg(t, e, l);
      case 22:
        return pd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return oa(e), a = ee(Gt), t === null ? (n = Xc(), n === null && (n = At, i = Gc(), n.pooledCache = i, i.refCount++, i !== null && (n.pooledCacheLanes |= l), n = i), e.memoizedState = { parent: a, cache: n }, kc(e), Ml(e, Gt, n)) : ((t.lanes & l) !== 0 && (Kc(t, e), Vn(e, null, null, l), qn()), n = t.memoizedState, i = e.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), Ml(e, Gt, a)) : (a = i.cache, Ml(e, Gt, a), a !== n.cache && Lc(
          e,
          [Gt],
          l,
          !0
        ))), Kt(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 30:
        return e.stateNode === null && (e.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = e.pendingProps, a.name != null && a.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : it && qi(e), t !== null && t.memoizedProps.name !== a.name ? e.flags |= 4194816 : Ka(t, e), Kt(t, e, a.children, l), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(o(156, e.tag));
  }
  function wl(t) {
    t.flags |= 4;
  }
  function js(t, e, l, a, n) {
    var i;
    if ((i = (t.mode & 32) !== 0) && (i = l === null ? nm(e, a) : nm(e, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), i) {
      if (t.flags |= 16777216, (n & 335544128) === n)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (o0()) t.flags |= 8192;
        else
          throw ha = Zi, Zc;
    } else t.flags &= -16777217;
  }
  function Ad(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !im(e))
      if (o0()) t.flags |= 8192;
      else
        throw ha = Zi, Zc;
  }
  function ou(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? lo() : 536870912, t.lanes |= e, Ia |= e);
  }
  function Zn(t, e) {
    if (!it)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var l = t.tail, a = null; l !== null; )
            l.alternate !== null && (a = l), l = l.sibling;
          a === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (e = t.tail, l = null; e !== null; )
            e.alternate !== null && (l = e), e = e.sibling;
          l === null ? t.tail = null : l.sibling = null;
      }
  }
  function Rt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, l = 0, a = 0;
    if (e)
      for (var n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags & 1206910976, a |= n.flags & 1206910976, n.return = t, n = n.sibling;
    else
      for (n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = t, n = n.sibling;
    return t.subtreeFlags |= a, t.childLanes = l, e;
  }
  function qg(t, e, l) {
    var a = e.pendingProps;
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
        return l = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), yl(Gt), _a(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (Ya(e) ? wl(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Vc())), Rt(e), null;
      case 26:
        var n = e.type, i = e.memoizedState;
        return t === null ? (wl(e), i !== null ? (Rt(e), Ad(e, i)) : (Rt(e), js(
          e,
          n,
          null,
          a,
          l
        ))) : i ? i !== t.memoizedState ? (wl(e), Rt(e), Ad(e, i)) : (Rt(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && wl(e), Rt(e), js(
          e,
          n,
          t,
          a,
          l
        )), null;
      case 27:
        if (gi(e), l = _l.current, n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && wl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(o(166));
            return Rt(e), e.subtreeFlags &= -33554433, null;
          }
          t = Je.current, Ya(e) ? sf(e) : (t = F0(n, a, l), e.stateNode = t, wl(e));
        }
        return Rt(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (gi(e), n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && wl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(o(166));
            return Rt(e), e.subtreeFlags &= -33554433, null;
          }
          if (i = Je.current, Ya(e))
            sf(e);
          else {
            var u = li(
              _l.current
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
                    i = typeof a.is == "string" ? u.createElement("select", {
                      is: a.is
                    }) : u.createElement("select"), a.multiple ? i.multiple = !0 : a.size && (i.size = a.size);
                    break;
                  default:
                    i = typeof a.is == "string" ? u.createElement(n, { is: a.is }) : u.createElement(n);
                }
            }
            i[te] = e, i[he] = a;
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
            t: switch (ie(i, n, a), n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break t;
              case "img":
                a = !0;
                break t;
              default:
                a = !1;
            }
            a && wl(e);
          }
        }
        return Rt(e), e.subtreeFlags &= -33554433, js(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          l
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== a && wl(e);
        else {
          if (typeof a != "string" && e.stateNode === null)
            throw Error(o(166));
          if (t = _l.current, Ya(e)) {
            if (t = e.stateNode, l = e.memoizedProps, a = null, n = $t, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            t[te] = e, t = !!(t.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || C0(t.nodeValue, l)), t || Ol(e, !0);
          } else
            t = li(t).createTextNode(
              a
            ), t[te] = e, e.stateNode = t;
        }
        return Rt(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = Ya(e), l !== null) {
            if (t === null) {
              if (!a) throw Error(o(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(557));
              t[te] = e;
            } else
              ca(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Rt(e), t = !1;
          } else
            l = Vc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (ze(e), e) : (ze(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(o(558));
        }
        return Rt(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (n = Ya(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!n) throw Error(o(318));
              if (n = e.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(o(317));
              n[te] = e;
            } else
              ca(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Rt(e), n = !1;
          } else
            n = Vc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return e.flags & 256 ? (ze(e), e) : (ze(e), null);
        }
        return ze(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = a !== null, t = t !== null && t.memoizedState !== null, l && (a = e.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), i = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (i = a.memoizedState.cachePool.pool), i !== n && (a.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), ou(e, e.updateQueue), Rt(e), null);
      case 4:
        return _a(), t === null && rr(e.stateNode.containerInfo), e.flags |= 67108864, Rt(e), null;
      case 10:
        return yl(e.type), Rt(e), null;
      case 19:
        if (Pc(e), a = e.memoizedState, a === null) return Rt(e), null;
        if (n = (e.flags & 128) !== 0, i = a.rendering, i === null)
          if (n) Zn(a, !1);
          else {
            if (Yt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (i = $i(t), i !== null) {
                  for (e.flags |= 128, Zn(a, !1), t = i.updateQueue, e.updateQueue = t, ou(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    lf(l, t), l = l.sibling;
                  return Yn(
                    e,
                    ae.current & 1 | 2
                  ), it && gl(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && we() > Su && (e.flags |= 128, n = !0, Zn(a, !1), e.lanes = 4194304);
          }
        else {
          if (!n)
            if (t = $i(i), t !== null) {
              if (e.flags |= 128, n = !0, t = t.updateQueue, e.updateQueue = t, ou(e, t), Zn(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !i.alternate && !it)
                return Rt(e), null;
            } else
              2 * we() - a.renderingStartTime > Su && l !== 536870912 && (e.flags |= 128, n = !0, Zn(a, !1), e.lanes = 4194304);
          a.isBackwards ? (i.sibling = e.child, e.child = i) : (t = a.last, t !== null ? t.sibling = i : e.child = i, a.last = i);
        }
        if (a.tail !== null) {
          t = a.tail;
          t: {
            for (l = t; l !== null; ) {
              if (l.alternate !== null) {
                l = !1;
                break t;
              }
              l = l.sibling;
            }
            l = !0;
          }
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = we(), t.sibling = null, i = ae.current, i = n ? i & 1 | 2 : i & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || it ? Yn(e, i) : (l = i, Mt(le, e), Mt(ae, l), ce === null && (ce = e)), it && gl(e, a.treeForkCount), t;
        }
        return Rt(e), null;
      case 22:
      case 23:
        return ze(e), Wc(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (Rt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Rt(e), l = e.updateQueue, l !== null && ou(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== l && (e.flags |= 2048), t !== null && Pt(da), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), yl(Gt), Rt(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, Rt(e), null;
    }
    throw Error(o(156, e.tag));
  }
  function Vg(t, e) {
    switch (Bc(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return yl(Gt), _a(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return gi(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (ze(e), e.alternate === null)
            throw Error(o(340));
          ca();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (ze(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(o(340));
          ca();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return Pc(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return _a(), null;
      case 10:
        return yl(e.type), null;
      case 22:
      case 23:
        return ze(e), Wc(), t !== null && Pt(da), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return yl(Gt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Od(t, e) {
    switch (Bc(e), e.tag) {
      case 3:
        yl(Gt), _a();
        break;
      case 26:
      case 27:
      case 5:
        gi(e);
        break;
      case 4:
        _a();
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
        yl(e.type);
        break;
      case 22:
      case 23:
        ze(e), Wc(), t !== null && Pt(da);
        break;
      case 24:
        yl(Gt);
    }
  }
  function kn(t, e) {
    try {
      var l = e.updateQueue, a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & t) === t) {
            a = void 0;
            var i = l.create, u = l.inst;
            a = i(), u.destroy = a;
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (s) {
      Tt(e, e.return, s);
    }
  }
  function Yl(t, e, l) {
    try {
      var a = e.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var i = n.next;
        a = i;
        do {
          if ((a.tag & t) === t) {
            var u = a.inst, s = u.destroy;
            if (s !== void 0) {
              u.destroy = void 0, n = e;
              var f = l, p = s;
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
          a = a.next;
        } while (a !== i);
      }
    } catch (S) {
      Tt(e, e.return, S);
    }
  }
  function Md(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        wf(e, l);
      } catch (a) {
        Tt(t, t.return, a);
      }
    }
  }
  function Dd(t, e, l) {
    l.props = ya(
      t.type,
      t.memoizedProps
    ), l.state = t.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      Tt(t, e, a);
    }
  }
  function Ie(t, e) {
    try {
      var l = t.ref;
      if (l !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var a = t.stateNode;
            break;
          case 30:
            var n = t.stateNode, i = dl(t.memoizedProps, n);
            (n.ref === null || n.ref.name !== i) && (n.ref = Y0(i)), a = n.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var u = new Oe(t);
              g(
                t.child,
                !1,
                C1,
                u,
                void 0,
                void 0
              ), t.stateNode = u;
            }
            a = t.stateNode;
            break;
          default:
            a = t.stateNode;
        }
        typeof l == "function" ? t.refCleanup = l(a) : l.current = a;
      }
    } catch (s) {
      Tt(t, e, s);
    }
  }
  function ne(t, e) {
    var l = t.ref, a = t.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          Tt(t, e, n);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          Tt(t, e, n);
        }
      else l.current = null;
  }
  function fu(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var l = 0; l < e.length; l++)
        k0(
          t.stateNode,
          e[l]
        );
  }
  function Rd(t) {
    for (var e = t.return; e !== null && (As(e) && k0(t.stateNode, e.stateNode), !Cs(e)); )
      e = e.return;
  }
  function Kn(t) {
    for (var e = t.return; e !== null && (As(e) && A1(t.stateNode, e.stateNode), !Cs(e)); )
      e = e.return;
  }
  function Cs(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function As(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Os(t) {
    var e = t.type, l = t.memoizedProps, a = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && a.focus();
          break t;
        case "img":
          l.src ? a.src = l.src : l.srcSet && (a.srcset = l.srcSet);
      }
    } catch (n) {
      Tt(t, t.return, n);
    }
  }
  function Ms(t, e, l) {
    try {
      var a = t.stateNode;
      f1(a, t.type, l, e), a[he] = e;
    } catch (n) {
      Tt(t, t.return, n);
    }
  }
  function Hd(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Kl(t.type) || t.tag === 4;
  }
  function Ds(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Hd(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Kl(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Rs(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(n), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = $e)), fu(t, a), pt = !0;
    else if (n !== 4 && (n === 27 && (fu(t, a), a = null, Kl(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
      for (Rs(
        t,
        e,
        l,
        a
      ), t = t.sibling; t !== null; )
        Rs(
          t,
          e,
          l,
          a
        ), t = t.sibling;
  }
  function du(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? l.insertBefore(n, e) : l.appendChild(n), fu(t, a), pt = !0;
    else if (n !== 4 && (n === 27 && (fu(t, a), a = null, Kl(t.type) && (l = t.stateNode)), t = t.child, t !== null))
      for (du(
        t,
        e,
        l,
        a
      ), t = t.sibling; t !== null; )
        du(
          t,
          e,
          l,
          a
        ), t = t.sibling;
  }
  function Ud(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var a = t.type, n = e.attributes; n.length; )
        e.removeAttributeNode(n[0]);
      ie(e, a, l), e[te] = t, e[he] = l;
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
  function Ja(t, e, l, a, n) {
    return ve = 0, Vd(
      t.child,
      e,
      l,
      a,
      n
    );
  }
  function Vd(t, e, l, a, n) {
    for (var i = !1; t !== null; ) {
      if (t.tag === 5) {
        var u = t.stateNode;
        if (a !== null) {
          var s = yr(u);
          a.push(s), s.view && (i = !0);
        } else
          i || yr(u).view && (i = !0);
        mu = !0, q0(
          u,
          ve === 0 ? e : e + "_" + ve,
          l
        ), ve++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && n || Vd(
        t.child,
        e,
        l,
        a,
        n
      ) && (i = !0));
      t = t.sibling;
    }
    return i;
  }
  function tl(t, e) {
    for (; t !== null; )
      t.tag === 5 ? V0(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || tl(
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
          var l = e.name;
          e = ml(e.default, e.share), e !== "none" && (Ja(
            t,
            l,
            e,
            null,
            !1
          ) || tl(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function Hs(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode, a = t.memoizedProps, n = dl(a, l), i = ml(
        a.default,
        l.paired ? a.share : a.enter
      );
      i !== "none" ? Ja(t, n, i, null, !1) ? (hu(t), l.paired || e || ln(t, a.onEnter)) : tl(t.child, !1) : hu(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Hs(t, e), t = t.sibling;
    else hu(t);
  }
  function Us(t) {
    if (Ee !== null && Ee.size !== 0) {
      var e = Ee;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var l = t.memoizedProps, a = l.name;
              if (a != null && a !== "auto") {
                var n = e.get(a);
                if (n !== void 0) {
                  var i = ml(
                    l.default,
                    l.share
                  );
                  if (i !== "none" && (Ja(
                    t,
                    a,
                    i,
                    null,
                    !1
                  ) ? (i = t.stateNode, n.paired = i, i.paired = n, ln(t, l.onShare)) : tl(t.child, !1)), e.delete(a), e.size === 0) break;
                }
              }
            }
            Us(t);
          }
          t = t.sibling;
        }
    }
  }
  function Bs(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, l = dl(e, t.stateNode), a = Ee !== null ? Ee.get(l) : void 0, n = ml(
        e.default,
        a !== void 0 ? e.share : e.exit
      );
      n !== "none" && (Ja(t, l, n, null, !1) ? a !== void 0 ? (n = t.stateNode, a.paired = n, n.paired = a, Ee.delete(l), ln(t, e.onShare)) : ln(t, e.onExit) : tl(t.child, !1)), Ee !== null && Us(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Bs(t), t = t.sibling;
    else
      Ee !== null && Us(t);
  }
  function Yd(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, l = dl(e, t.stateNode);
        e = ml(e.default, e.update), t.flags &= -5, e !== "none" && Ja(
          t,
          l,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && Yd(t);
      t = t.sibling;
    }
  }
  function qs(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, tl(t.child, !1));
          }
          qs(t);
        }
        t = t.sibling;
      }
  }
  function gu(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, tl(t.child, !1), qs(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        gu(t), t = t.sibling;
    else qs(t);
  }
  function Ld(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? tl(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && Ld(t), t = t.sibling;
  }
  function Vs(t, e, l, a, n, i, u) {
    for (var s = !1; e !== null; ) {
      if (e.tag === 5) {
        var f = e.stateNode;
        if (i !== null && ve < i.length) {
          var p = i[ve], S = yr(f);
          (p.view || S.view) && (s = !0);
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
          ve === 0 ? l : l + "_" + ve,
          n
        ), s && (t.flags & 4) !== 0 || (Pe === null && (Pe = []), Pe.push(
          f,
          ve === 0 ? a : a + "_" + ve,
          e.memoizedProps
        )), ve++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && u ? t.flags |= e.flags & 32 : Vs(
        t,
        e.child,
        l,
        a,
        n,
        i,
        u
      ) && (s = !0));
      e = e.sibling;
    }
    return s;
  }
  function Gd(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, a = t.stateNode, n = dl(l, a), i = ml(l.default, l.update), u;
        u = t.memoizedState, t.memoizedState = null, a = t;
        var s = t.child;
        ve = 0, n = Vs(
          a,
          s,
          n,
          n,
          i,
          u,
          !1
        ), (t.flags & 4) !== 0 && n && ln(t, l.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && Gd(t);
      t = t.sibling;
    }
  }
  var Ft = !1, St = !1, el = !1, Ys = !1, Qd = typeof WeakSet == "function" ? WeakSet : Set, Wt = null, ll = !1, Jn = !1, vu = !1, Ls = !1;
  function Yg(t, e, l) {
    if (t = t.containerInfo, dr = mn, t = ko(t), Ec(t)) {
      if ("selectionStart" in t)
        var a = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          a = (a = t.ownerDocument) && a.defaultView || window;
          var n = a.getSelection && a.getSelection();
          if (n && n.rangeCount !== 0) {
            a = n.anchorNode;
            var i = n.anchorOffset, u = n.focusNode;
            n = n.focusOffset;
            try {
              a.nodeType, u.nodeType;
            } catch {
              a = null;
              break t;
            }
            var s = 0, f = -1, p = -1, S = 0, E = 0, y = t, w = null;
            e: for (; ; ) {
              for (var H; y !== a || i !== 0 && y.nodeType !== 3 || (f = s + i), y !== u || n !== 0 && y.nodeType !== 3 || (p = s + n), y.nodeType === 3 && (s += y.nodeValue.length), (H = y.firstChild) !== null; )
                w = y, y = H;
              for (; ; ) {
                if (y === t) break e;
                if (w === a && ++S === i && (f = s), w === u && ++E === n && (p = s), (H = y.nextSibling) !== null) break;
                y = w, w = y.parentNode;
              }
              y = H;
            }
            a = f === -1 || p === -1 ? null : { start: f, end: p };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (mr = { focusedElem: t, selectionRange: a }, mn = !1, l = (l & 335544064) === l, Wt = e, e = l ? 9270 : 1024; Wt !== null; ) {
      if (t = Wt, l && (a = t.deletions, a !== null))
        for (i = 0; i < a.length; i++)
          l && Bs(a[i]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        l && Bd(t), yu(l);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && Bs(a), yu(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && Bd(t), yu(l);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & e) !== 0 && a !== null ? (a.return = t, Wt = a) : (l && Yd(t), yu(l));
      }
    }
    Ee = null;
  }
  function yu(t) {
    for (; Wt !== null; ) {
      var e = Wt, l = t, a = e.alternate, n = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && a !== null) {
            l = void 0, n = a.memoizedProps, a = a.memoizedState;
            var i = e.stateNode;
            try {
              var u = ya(
                e.type,
                n
              );
              l = i.getSnapshotBeforeUpdate(
                u,
                a
              ), i.__reactInternalSnapshotBeforeUpdate = l;
            } catch (s) {
              Tt(e, e.return, s);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (a = e.stateNode.containerInfo, l = a.nodeType, l === 9)
              xr(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  xr(a);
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
          l && a !== null && (l = dl(
            a.memoizedProps,
            a.stateNode
          ), n = e.memoizedProps, n = ml(n.default, n.update), n !== "none" && Ja(
            a,
            l,
            n,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((n & 1024) !== 0) throw Error(o(163));
      }
      if (a = e.sibling, a !== null) {
        a.return = e.return, Wt = a;
        break;
      }
      Wt = e.return;
    }
  }
  function Xd(t, e, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        al(t, l), a & 4 && kn(5, l);
        break;
      case 1:
        if (al(t, l), a & 4)
          if (t = l.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (u) {
              Tt(l, l.return, u);
            }
          else {
            var n = ya(
              l.type,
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
                l,
                l.return,
                u
              );
            }
          }
        a & 64 && Md(l), a & 512 && Ie(l, l.return);
        break;
      case 3:
        if (al(t, l), a & 64 && (t = l.updateQueue, t !== null)) {
          if (e = null, l.child !== null)
            switch (l.child.tag) {
              case 27:
              case 5:
                e = l.child.stateNode;
                break;
              case 1:
                e = l.child.stateNode;
            }
          try {
            wf(t, e);
          } catch (u) {
            Tt(l, l.return, u);
          }
        }
        break;
      case 27:
        e === null && a & 4 && Ud(l);
      case 26:
      case 5:
        al(t, l), e === null && a & 4 && Os(l), a & 512 && Ie(l, l.return);
        break;
      case 12:
        al(t, l);
        break;
      case 31:
        al(t, l), a & 4 && Jd(t, l);
        break;
      case 13:
        al(t, l), a & 4 && $d(t, l), a & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = Ig.bind(
          null,
          l
        ), D1(t, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || Ft, !a) {
          var i = e !== null && e.memoizedState !== null || St;
          e = Ft, n = St, Ft = a, (St = i) && !n ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), Xe(
            t,
            l,
            a
          )) : al(t, l), Ft = e, St = n;
        }
        break;
      case 30:
        al(t, l), a & 512 && Ie(l, l.return);
        break;
      case 7:
        a & 512 && Ie(l, l.return);
      default:
        al(t, l);
    }
  }
  function Gs(t, e) {
    for (t = t.child; t !== null; )
      Zd(t, e), t = t.sibling;
  }
  function Zd(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var l = t.stateNode;
          if (e) {
            var a = l.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var n = t.stateNode, i = t.memoizedProps.style, u = i != null && i.hasOwnProperty("display") ? i.display : null;
            n.style.display = u == null || typeof u == "boolean" ? "" : ("" + u).trim();
          }
        } catch (f) {
          Tt(t, t.return, f);
        }
        Qs(t, e);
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
          var s = t.stateNode;
          e ? B0(s, !0) : B0(t.stateNode, !1);
        } catch (f) {
          Tt(t, t.return, f);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Gs(t, e);
        break;
      default:
        Gs(t, e);
    }
  }
  function Qs(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var l = t, a = e;
          switch (l.tag) {
            case 4:
              Zd(l, a);
              break t;
            case 22:
              l.memoizedState === null && Qs(l, a);
              break t;
            default:
              Qs(l, a);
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
  function Ge(t, e, l) {
    for (l = l.child; l !== null; )
      Kd(t, e, l), l = l.sibling;
  }
  function Kd(t, e, l) {
    if (Se && typeof Se.onCommitFiberUnmount == "function")
      try {
        Se.onCommitFiberUnmount(yn, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        St || ne(l, e), Ge(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !St && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        St || ne(l, e), Kn(l);
        var a = Ut, n = ye;
        Kl(l.type) && (Ut = l.stateNode, ye = !1), Ge(
          t,
          e,
          l
        ), W0(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Ut = a, ye = n;
        break;
      case 5:
        St || ne(l, e), Kn(l);
      case 6:
        if (l.tag === 6 && Kn(l), a = Ut, n = ye, Ut = null, Ge(
          t,
          e,
          l
        ), Ut = a, ye = n, Ut !== null)
          if (ye)
            try {
              (Ut.nodeType === 9 ? Ut.body : Ut.nodeName === "HTML" ? Ut.ownerDocument.body : Ut).removeChild(l.stateNode), pt = !0;
            } catch (i) {
              Tt(
                l,
                e,
                i
              );
            }
          else
            try {
              Ut.removeChild(l.stateNode), pt = !0;
            } catch (i) {
              Tt(
                l,
                e,
                i
              );
            }
        break;
      case 18:
        Ut !== null && (ye ? (t = Ut, U0(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), hn(t)) : U0(Ut, l.stateNode));
        break;
      case 4:
        a = Ut, n = ye, Ut = l.stateNode.containerInfo, ye = !0, Ge(
          t,
          e,
          l
        ), Ut = a, ye = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Yl(2, l, e), St || Yl(4, l, e), Ge(
          t,
          e,
          l
        );
        break;
      case 1:
        St || (ne(l, e), a = l.stateNode, typeof a.componentWillUnmount == "function" && Dd(
          l,
          e,
          a
        )), Ge(
          t,
          e,
          l
        );
        break;
      case 21:
        Ge(
          t,
          e,
          l
        );
        break;
      case 22:
        St = (a = St) || l.memoizedState !== null, Ge(
          t,
          e,
          l
        ), St = a;
        break;
      case 30:
        ne(l, e), Ge(
          t,
          e,
          l
        );
        break;
      case 7:
        St || ne(l, e), Ge(
          t,
          e,
          l
        );
        break;
      default:
        Ge(
          t,
          e,
          l
        );
    }
  }
  function Jd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        hn(t);
      } catch (l) {
        Tt(e, e.return, l);
      }
    }
  }
  function $d(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        hn(t);
      } catch (l) {
        Tt(e, e.return, l);
      }
  }
  function Lg(t) {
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
    var l = Lg(t);
    e.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = Pg.bind(null, t, a);
        a.then(n, n);
      }
    });
  }
  function fe(t, e, l) {
    var a = e.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var i = a[n], u = t, s = e, f = s;
        t: for (; f !== null; ) {
          switch (f.tag) {
            case 27:
              if (Kl(f.type)) {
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
        Kd(u, s, i), Ut = null, ye = !1, u = i.alternate, u !== null && (u.return = null), i.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        Fd(e, t, l), e = e.sibling;
  }
  var Qe = null;
  function Fd(t, e, l) {
    var a = t.alternate, n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (n & 4 && (a = t.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var i = 0; i < a.length; i++) {
            var u = a[i];
            u.ref.impl = u.nextImpl;
          }
        fe(e, t, l), de(t), n & 4 && (Yl(3, t, t.return), kn(3, t), Yl(5, t, t.return));
        break;
      case 1:
        fe(e, t, l), de(t), n & 512 && (St || a === null || ne(a, a.return)), n & 64 && Ft && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (i = Qe, fe(e, t, l), de(t), n & 512 && (St || a === null || ne(a, a.return)), n & 4)
          if (n = a !== null ? a.memoizedState : null, l = t.memoizedState, a === null)
            if (l === null)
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
                    e = t.type, l = t.memoizedProps, n = i.ownerDocument || i;
                    e: switch (e) {
                      case "title":
                        a = n.getElementsByTagName("title")[0], (!a || a[xn] || a[te] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(e), n.head.insertBefore(
                          a,
                          n.querySelector("head > title")
                        )), ie(a, e, l), a[te] = t, Jt(a), e = a;
                        break t;
                      case "link":
                        if (i = am(
                          "link",
                          "href",
                          n
                        ).get(e + (l.href || ""))) {
                          for (u = 0; u < i.length; u++)
                            if (a = i[u], a.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && a.getAttribute("rel") === (l.rel == null ? null : l.rel) && a.getAttribute("title") === (l.title == null ? null : l.title) && a.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              i.splice(u, 1);
                              break e;
                            }
                        }
                        a = n.createElement(e), ie(a, e, l), n.head.appendChild(a);
                        break;
                      case "meta":
                        if (i = am(
                          "meta",
                          "content",
                          n
                        ).get(e + (l.content || ""))) {
                          for (u = 0; u < i.length; u++)
                            if (a = i[u], a.getAttribute("content") === (l.content == null ? null : "" + l.content) && a.getAttribute("name") === (l.name == null ? null : l.name) && a.getAttribute("property") === (l.property == null ? null : l.property) && a.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && a.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              i.splice(u, 1);
                              break e;
                            }
                        }
                        a = n.createElement(e), ie(a, e, l), n.head.appendChild(a);
                        break;
                      default:
                        throw Error(o(468, e));
                    }
                    a[te] = t, Jt(a), e = a;
                  }
                  t.stateNode = e;
                }
              else
                Ft || Er(i, t.type, t.stateNode);
            else
              t.stateNode = lm(
                i,
                l,
                t.memoizedProps
              );
          else
            n !== l ? (n === null ? (e = a.stateNode, e === null || St || e.parentNode.removeChild(e)) : n.count--, l === null ? Ft || Er(i, t.type, t.stateNode) : lm(i, l, t.memoizedProps)) : l === null && t.stateNode !== null && Ms(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        fe(e, t, l), de(t), n & 512 && (St || a === null || ne(a, a.return)), a !== null && n & 4 && Ms(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (i = el, el = !1, fe(e, t, l), el = i, de(t), n & 512 && (St || a === null || ne(a, a.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Aa(e, ""), pt = !0;
          } catch (S) {
            Tt(t, t.return, S);
          }
        }
        n & 4 && t.stateNode != null && (e = t.memoizedProps, Ms(
          t,
          e,
          a !== null ? a.memoizedProps : e
        )), n & 1024 && (Ys = !0);
        break;
      case 6:
        if (fe(e, t, l), de(t), n & 4) {
          if (t.stateNode === null)
            throw Error(o(162));
          e = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = e, pt = !0;
          } catch (S) {
            Tt(t, t.return, S);
          }
        }
        break;
      case 3:
        if (pt = !1, Du = null, i = Qe, Qe = ai(e.containerInfo), fe(e, t, l), Qe = i, de(t), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            hn(e.containerInfo);
          } catch (S) {
            Tt(t, t.return, S);
          }
        Ys && (Ys = !1, Wd(t)), pt = !1;
        break;
      case 4:
        n = el, el = Ft, a = vo(), i = Qe, Qe = ai(
          t.stateNode.containerInfo
        ), fe(e, t, l), de(t), Qe = i, pt && Jn && (vu = !0), pt = a, el = n;
        break;
      case 12:
        fe(e, t, l), de(t);
        break;
      case 31:
        fe(e, t, l), de(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, bu(t, e)));
        break;
      case 13:
        fe(e, t, l), de(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (wu = we()), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, bu(t, e)));
        break;
      case 22:
        i = t.memoizedState !== null, u = a !== null && a.memoizedState !== null;
        var s = Ft, f = St, p = el;
        Ft = s || i, el = p || i, St = f || u, fe(e, t, l), St = f, el = p, Ft = s, de(t), n & 8192 && (e = t.stateNode, e._visibility = i ? e._visibility & -2 : e._visibility | 1, !i || a === null || u || Ft || St || (e = u || St, l = Ft, a = St, Ft = i || Ft, St = e, Ll(t, 2), Ft = l, St = a), !i && el || Gs(t, i)), n & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, bu(t, l))));
        break;
      case 19:
        fe(e, t, l), de(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, bu(t, e)));
        break;
      case 30:
        n & 512 && (St || a === null || ne(a, a.return)), n = vo(), i = Jn, u = (l & 335544064) === l, s = t.memoizedProps, Jn = u && ml(
          s.default,
          s.update
        ) !== "none", fe(e, t, l), de(t), u && a !== null && pt && (t.flags |= 4), Jn = i, pt = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (St || a === null || ne(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        fe(e, t, l), de(t);
    }
  }
  function de(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, a = t.return; a !== null; ) {
          if (Hd(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = t.return; n !== null; ) {
          if (As(n)) {
            var i = n.stateNode;
            a === null ? a = [i] : a.push(i);
          }
          if (Cs(n)) break;
          n = n.return;
        }
        var u = a;
        if (l == null) throw Error(o(160));
        switch (l.tag) {
          case 27:
            var s = l.stateNode, f = Ds(t);
            du(
              t,
              f,
              s,
              u
            );
            break;
          case 5:
            var p = l.stateNode;
            l.flags & 32 && (Aa(p, ""), l.flags &= -33);
            var S = Ds(t);
            du(
              t,
              S,
              p,
              u
            );
            break;
          case 3:
          case 4:
            var E = l.stateNode.containerInfo, y = Ds(t);
            Rs(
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
  function $a(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        Id(e, t), e = e.sibling;
    else Gd(e);
  }
  function Id(t, e) {
    var l = t.alternate;
    if (l === null) Hs(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (Ls = ll = !1, qd(), $a(e, t), !ll && !vu) {
            if (t = Pe, t !== null)
              for (var a = 0; a < t.length; a += 3) {
                l = t[a];
                var n = t[a + 1];
                V0(l, t[a + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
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
            )), Ls = !0;
          }
          Pe = null;
          break;
        case 5:
          $a(e, t);
          break;
        case 4:
          a = ll, ll = !1, $a(e, t), ll && (vu = !0), ll = a;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? Hs(t, !1) : $a(e, t));
          break;
        case 30:
          a = ll, n = qd(), ll = !1, $a(e, t), ll && (t.flags |= 4);
          var i = t.memoizedProps, u = t.stateNode;
          e = dl(i, u), u = dl(l.memoizedProps, u);
          var s = ml(i.default, i.update);
          s === "none" ? e = !1 : (i = l.memoizedState, l.memoizedState = null, l = t.child, ve = 0, e = Vs(
            t,
            l,
            e,
            u,
            s,
            i,
            !0
          ), ve !== (i === null ? 0 : i.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (ln(
            t,
            t.memoizedProps.onUpdate
          ), Pe = n) : n !== null && (n.push.apply(n, Pe), Pe = n), ll = (t.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          $a(e, t);
      }
  }
  function al(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        Xd(t, e.alternate, e), e = e.sibling;
  }
  function Ll(t, e) {
    for (t = t.child; t !== null; ) {
      var l = t, a = e;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Yl(4, l, l.return), Ll(
            l,
            a
          );
          break;
        case 1:
          ne(l, l.return);
          var n = l.stateNode;
          typeof n.componentWillUnmount == "function" && Dd(
            l,
            l.return,
            n
          ), Ll(
            l,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && W0(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          ne(l, l.return), l.tag !== 5 && l.tag !== 27 || Kn(l), Ll(
            l,
            a
          );
          break;
        case 6:
          Kn(l);
          break;
        case 26:
          ne(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || St || n.parentNode.removeChild(n), Ll(
            l,
            a
          );
          break;
        case 22:
          l.memoizedState === null && Ll(
            l,
            a
          );
          break;
        case 30:
          ne(l, l.return), Ll(
            l,
            a
          );
          break;
        case 7:
          ne(l, l.return);
        default:
          Ll(
            l,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Xe(t, e, l) {
    for (l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child; e !== null; ) {
      var a = e.alternate, n = t, i = e, u = i.flags, s = (l & 1) !== 0;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Xe(
            n,
            i,
            l
          ), kn(4, i);
          break;
        case 1:
          if (Xe(
            n,
            i,
            l
          ), a = i, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (S) {
              Tt(a, a.return, S);
            }
          if (a = i, n = a.updateQueue, n !== null) {
            var f = a.stateNode;
            try {
              var p = n.shared.hiddenCallbacks;
              if (p !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < p.length; n++)
                  xf(p[n], f);
            } catch (S) {
              Tt(a, a.return, S);
            }
          }
          s && u & 64 && Md(i), Ie(i, i.return);
          break;
        case 27:
          (l & 2) !== 0 && Ud(i);
        case 5:
          i.tag !== 5 && i.tag !== 27 || Rd(i), Xe(
            n,
            i,
            l
          ), s && a === null && u & 4 && Os(i), Ie(i, i.return);
          break;
        case 6:
          Rd(i);
          break;
        case 26:
          f = i.stateNode, i.memoizedState !== null || f === null || Ft || Er(
            ai(f.ownerDocument),
            i.type,
            f
          ), Xe(
            n,
            i,
            l
          ), s && a === null && u & 4 && Os(i), Ie(i, i.return);
          break;
        case 12:
          Xe(
            n,
            i,
            l
          );
          break;
        case 31:
          Xe(
            n,
            i,
            l
          ), s && u & 4 && Jd(n, i);
          break;
        case 13:
          Xe(
            n,
            i,
            l
          ), s && u & 4 && $d(n, i);
          break;
        case 22:
          i.memoizedState === null && Xe(
            n,
            i,
            l
          ), Ie(i, i.return);
          break;
        case 30:
          Xe(
            n,
            i,
            l
          ), Ie(i, i.return);
          break;
        case 7:
          Ie(i, i.return);
        default:
          Xe(
            n,
            i,
            l
          );
      }
      e = e.sibling;
    }
  }
  function Xs(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && Dn(l));
  }
  function Zs(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Dn(t));
  }
  function qe(t, e, l, a) {
    var n = (l & 335544064) === l;
    if (e.subtreeFlags & (n ? 10262 : 10256))
      for (e = e.child; e !== null; )
        Pd(
          t,
          e,
          l,
          a
        ), e = e.sibling;
    else n && Ld(e);
  }
  function Pd(t, e, l, a) {
    var n = (l & 335544064) === l;
    n && e.alternate === null && e.return !== null && e.return.alternate !== null && gu(e);
    var i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        qe(
          t,
          e,
          l,
          a
        ), i & 2048 && kn(9, e);
        break;
      case 1:
        qe(
          t,
          e,
          l,
          a
        );
        break;
      case 3:
        qe(
          t,
          e,
          l,
          a
        ), n && Ls && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), i & 2048 && (i = null, e.alternate !== null && (i = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== i && (e.refCount++, i != null && Dn(i)));
        break;
      case 12:
        if (i & 2048) {
          qe(
            t,
            e,
            l,
            a
          ), i = e.stateNode;
          try {
            var u = e.memoizedProps, s = u.id, f = u.onPostCommit;
            typeof f == "function" && f(
              s,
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
            l,
            a
          );
        break;
      case 31:
        qe(
          t,
          e,
          l,
          a
        );
        break;
      case 13:
        qe(
          t,
          e,
          l,
          a
        );
        break;
      case 23:
        break;
      case 22:
        u = e.stateNode, s = e.alternate, e.memoizedState !== null ? (n && s !== null && s.memoizedState === null && gu(s), u._visibility & 2 ? qe(
          t,
          e,
          l,
          a
        ) : $n(
          t,
          e
        )) : (n && s !== null && s.memoizedState !== null && gu(e), u._visibility & 2 ? qe(
          t,
          e,
          l,
          a
        ) : (u._visibility |= 2, Fa(
          t,
          e,
          l,
          a,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), i & 2048 && Xs(s, e);
        break;
      case 24:
        qe(
          t,
          e,
          l,
          a
        ), i & 2048 && Zs(e.alternate, e);
        break;
      case 30:
        n && (i = e.alternate, i !== null && (tl(i.child, !0), tl(e.child, !0))), qe(
          t,
          e,
          l,
          a
        );
        break;
      default:
        qe(
          t,
          e,
          l,
          a
        );
    }
  }
  function Fa(t, e, l, a, n) {
    for (n = n && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var i = t, u = e, s = l, f = a, p = u.flags;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Fa(
            i,
            u,
            s,
            f,
            n
          ), kn(8, u);
          break;
        case 23:
          break;
        case 22:
          var S = u.stateNode;
          u.memoizedState !== null ? S._visibility & 2 ? Fa(
            i,
            u,
            s,
            f,
            n
          ) : $n(
            i,
            u
          ) : (S._visibility |= 2, Fa(
            i,
            u,
            s,
            f,
            n
          )), n && p & 2048 && Xs(
            u.alternate,
            u
          );
          break;
        case 24:
          Fa(
            i,
            u,
            s,
            f,
            n
          ), n && p & 2048 && Zs(u.alternate, u);
          break;
        default:
          Fa(
            i,
            u,
            s,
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
        var l = t, a = e, n = a.flags;
        switch (a.tag) {
          case 22:
            $n(l, a), n & 2048 && Xs(
              a.alternate,
              a
            );
            break;
          case 24:
            $n(l, a), n & 2048 && Zs(a.alternate, a);
            break;
          default:
            $n(l, a);
        }
        e = e.sibling;
      }
  }
  var ba = 8192;
  function pa(t, e, l) {
    if (t.subtreeFlags & ba)
      for (t = t.child; t !== null; )
        t0(
          t,
          e,
          l
        ), t = t.sibling;
  }
  function t0(t, e, l) {
    switch (t.tag) {
      case 26:
        pa(
          t,
          e,
          l
        ), t.flags & ba && (t.memoizedState !== null ? K1(
          l,
          Qe,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && cm(l, t)));
        break;
      case 5:
        pa(
          t,
          e,
          l
        ), t.flags & ba && (t = t.stateNode, (e & 335544128) === e && cm(l, t));
        break;
      case 3:
      case 4:
        var a = Qe;
        Qe = ai(t.stateNode.containerInfo), pa(
          t,
          e,
          l
        ), Qe = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = ba, ba = 16777216, pa(
          t,
          e,
          l
        ), ba = a) : pa(
          t,
          e,
          l
        ));
        break;
      case 30:
        if ((t.flags & ba) !== 0 && (a = t.memoizedProps.name, a != null && a !== "auto")) {
          var n = t.stateNode;
          n.paired = null, Ee === null && (Ee = /* @__PURE__ */ new Map()), Ee.set(a, n);
        }
        pa(
          t,
          e,
          l
        );
        break;
      default:
        pa(
          t,
          e,
          l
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
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          Wt = a, a0(
            a,
            t
          );
        }
      e0(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        l0(t), t = t.sibling;
  }
  function l0(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Fn(t), t.flags & 2048 && Yl(9, t, t.return);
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
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          Wt = a, a0(
            a,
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
          Yl(8, e, e.return), pu(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, pu(e));
          break;
        default:
          pu(e);
      }
      t = t.sibling;
    }
  }
  function a0(t, e) {
    for (; Wt !== null; ) {
      var l = Wt;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Yl(8, l, e);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Dn(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, Wt = a;
      else
        t: for (l = t; Wt !== null; ) {
          a = Wt;
          var n = a.sibling, i = a.return;
          if (kd(a), a === l) {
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
  var Gg = {
    getCacheForType: function(t) {
      var e = ee(Gt), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return ee(Gt).controller.signal;
    }
  }, Qg = typeof WeakMap == "function" ? WeakMap : Map, wt = 0, At = null, st = null, ot = 0, _t = 0, je = null, Gl = !1, Wa = !1, ks = !1, Sl = 0, Yt = 0, Ql = 0, xa = 0, xu = 0, Ce = 0, Ia = 0, Wn = null, be = null, Ks = !1, wu = 0, n0 = 0, Su = 1 / 0, Nu = null, Xl = null, qt = 0, Ze = null, wa = null, nl = 0, Js = 0, $s = null, i0 = null, Pa = null, tn = null, en = null, In = 0, _u = null;
  function Ae() {
    return (wt & 2) !== 0 && ot !== 0 ? ot & -ot : Y.T !== null ? ir() : uo();
  }
  function u0() {
    if (Ce === 0)
      if ((ot & 536870912) === 0 || it) {
        var t = bi;
        bi <<= 1, (bi & 3932160) === 0 && (bi = 262144), Ce = t;
      } else Ce = 536870912;
    return t = le.current, t !== null && (t.flags |= 32), Ce;
  }
  function ln(t, e) {
    if (e != null) {
      var l = t.stateNode, a = l.ref;
      a === null && (a = l.ref = Y0(
        dl(t.memoizedProps, l)
      )), tn === null && (tn = []), tn.push(e.bind(null, a));
    }
  }
  function pe(t, e, l) {
    (t === At && (_t === 2 || _t === 9) || t.cancelPendingCommit !== null) && (an(t, 0), Zl(
      t,
      ot,
      Ce,
      !1
    )), pn(t, l), ((wt & 2) === 0 || t !== At) && (t === At && ((wt & 2) === 0 && (xa |= l), Yt === 4 && Zl(
      t,
      ot,
      Ce,
      !1
    )), il(t));
  }
  function c0(t, e, l) {
    if ((wt & 6) !== 0) throw Error(o(327));
    var a = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || bn(t, e), n = a ? kg(t, e) : Ws(t, e, !0), i = a;
    do {
      if (n === 0) {
        Wa && !a && Zl(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, i && !Xg(l)) {
          n = Ws(t, e, !1), i = !1;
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
              var s = t;
              n = Wn;
              var f = s.current.memoizedState.isDehydrated;
              if (f && (an(s, u).flags |= 256), u = Ws(
                s,
                u,
                !1
              ), u !== 2 && u !== 6) {
                if (ks && !f) {
                  s.errorRecoveryDisabledLanes |= i, xa |= i, n = 4;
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
          an(t, 0), Zl(t, e, 0, !0);
          break;
        }
        t: {
          switch (a = t, i = n, i) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              Zl(
                a,
                e,
                Ce,
                !Gl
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
            if (Zl(
              a,
              e,
              Ce,
              !Gl
            ), xi(a, 0, !0) !== 0) break t;
            nl = e, a.timeoutHandle = vr(
              s0.bind(
                null,
                a,
                l,
                be,
                Nu,
                Ks,
                e,
                Ce,
                xa,
                Ia,
                Gl,
                i,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break t;
          }
          s0(
            a,
            l,
            be,
            Nu,
            Ks,
            e,
            Ce,
            xa,
            Ia,
            Gl,
            i,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    il(t);
  }
  function s0(t, e, l, a, n, i, u, s, f, p, S, E, y, w) {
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
    ), V && (H = E, V = t.containerInfo, V = (V.nodeType === 9 ? V : V.ownerDocument).__reactViewTransition, V != null && (H.count++, H.waitingForViewTransition = !0, H = ui.bind(H), V.finished.then(H, H))), H = (i & 62914560) === i ? wu - we() : (i & 4194048) === i ? n0 - we() : 0, H = J1(
      E,
      H
    ), H !== null)) {
      nl = i, t.cancelPendingCommit = H(
        v0.bind(
          null,
          t,
          e,
          i,
          l,
          a,
          n,
          u,
          s,
          f,
          p,
          S,
          E,
          null,
          y,
          w
        )
      ), Zl(t, i, u, !p);
      return;
    }
    v0(
      t,
      e,
      i,
      l,
      a,
      n,
      u,
      s,
      f,
      p,
      S,
      E
    );
  }
  function Xg(t) {
    for (var e = t; ; ) {
      var l = e.tag;
      if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var n = l[a], i = n.getSnapshot;
          n = n.value;
          try {
            if (!Te(i(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (l = e.child, e.subtreeFlags & 16384 && l !== null)
        l.return = e, e = l;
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
  function Zl(t, e, l, a) {
    e = eo(t, e), e &= ~xu, e &= ~xa, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var n = e; 0 < n; ) {
      var i = 31 - Ne(n), u = 1 << i;
      a[i] = -1, n &= ~u;
    }
    l !== 0 && ao(t, l, e);
  }
  function Tu() {
    return (wt & 6) === 0 ? (Pn(0), !1) : !0;
  }
  function Fs() {
    if (st !== null) {
      if (_t === 0)
        var t = st.return;
      else
        t = st, vl = sa = null, ns(t), Qa = null, Un = 0, t = st;
      for (; t !== null; )
        Od(t.alternate, t), t = t.return;
      st = null;
    }
  }
  function an(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, h1(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), nl = 0, Fs(), At = t, st = l = hl(t.current, null), ot = e, _t = 0, je = null, Gl = !1, Wa = bn(t, e), ks = !1, Ia = Ce = xu = xa = Ql = Yt = 0, be = Wn = null, Ks = !1, Sl = eo(t, e), Di(), l;
  }
  function r0(t, e) {
    et = null, Y.H = nu, e === Ga || e === Xi ? (e = vf(), _t = 3) : e === Zc ? (e = vf(), _t = 4) : _t = e === ps ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, je = e, st === null && (Yt = 1, iu(
      t,
      Re(e, t.current)
    ));
  }
  function o0() {
    var t = le.current;
    return t === null ? !0 : (ot & 4194048) === ot ? ce === null : (ot & 62914560) === ot || (ot & 536870912) !== 0 ? t === ce : !1;
  }
  function f0() {
    var t = Y.H;
    return Y.H = nu, t === null ? nu : t;
  }
  function d0() {
    var t = Y.A;
    return Y.A = Gg, t;
  }
  function zu() {
    Yt = 4, Gl || (ot & 4194048) !== ot && le.current !== null || (Wa = !0), (Ql & 134217727) === 0 && (xa & 134217727) === 0 || At === null || Zl(
      At,
      ot,
      Ce,
      !1
    );
  }
  function Ws(t, e, l) {
    var a = wt;
    wt |= 2;
    var n = f0(), i = d0();
    (At !== t || ot !== e) && (Nu = null, an(t, e)), e = !1;
    var u = Yt;
    t: do
      try {
        if (_t !== 0 && st !== null) {
          var s = st, f = je;
          switch (_t) {
            case 8:
              Fs(), u = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              le.current === null && (e = !0);
              var p = _t;
              if (_t = 0, je = null, nn(t, s, f, p), l && Wa) {
                u = 0;
                break t;
              }
              break;
            default:
              p = _t, _t = 0, je = null, nn(t, s, f, p);
          }
        }
        Zg(), u = Yt;
        break;
      } catch (S) {
        r0(t, S);
      }
    while (!0);
    return e && t.shellSuspendCounter++, vl = sa = null, wt = a, Y.H = n, Y.A = i, st === null && (At = null, ot = 0, Di()), u;
  }
  function Zg() {
    for (; st !== null; ) m0(st);
  }
  function kg(t, e) {
    var l = wt;
    wt |= 2;
    var a = f0(), n = d0();
    At !== t || ot !== e ? (Nu = null, Su = we() + 500, an(t, e)) : Wa = bn(
      t,
      e
    );
    t: do
      try {
        if (_t !== 0 && st !== null) {
          e = st;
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
                _t !== 2 && _t !== 9 || At !== t || (_t = 7), il(t);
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
              switch (st.tag) {
                case 26:
                  u = st.memoizedState;
                case 5:
                case 27:
                  var s = st;
                  if (u ? im(u) : s.stateNode.complete) {
                    _t = 0, je = null;
                    var f = s.sibling;
                    if (f !== null) st = f;
                    else {
                      var p = s.return;
                      p !== null ? (st = p, Eu(p)) : st = null;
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
              Fs(), Yt = 6;
              break t;
            default:
              throw Error(o(462));
          }
        }
        Kg();
        break;
      } catch (S) {
        r0(t, S);
      }
    while (!0);
    return vl = sa = null, Y.H = a, Y.A = n, wt = l, st !== null ? 0 : (At = null, ot = 0, Di(), Yt);
  }
  function Kg() {
    for (; st !== null && !oh(); )
      m0(st);
  }
  function m0(t) {
    var e = Cd(t.alternate, t, Sl);
    t.memoizedProps = t.pendingProps, e === null ? Eu(t) : st = e;
  }
  function h0(t) {
    var e = t, l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = Sd(
          l,
          e,
          e.pendingProps,
          e.type,
          void 0,
          ot
        );
        break;
      case 11:
        e = Sd(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          ot
        );
        break;
      case 5:
        ns(e);
        var a = e;
        a === $t && (it ? (Vi(a), a.tag === 5 && a.stateNode != null && (Dt = a.stateNode)) : (Vi(a), it = !0));
      default:
        Od(l, e), e = st = lf(e, Sl), e = Cd(l, e, Sl);
    }
    t.memoizedProps = t.pendingProps, e === null ? Eu(t) : st = e;
  }
  function nn(t, e, l, a) {
    vl = sa = null, ns(e), Qa = null, Un = 0;
    var n = e.return;
    try {
      if (Rg(
        t,
        n,
        e,
        l,
        ot
      )) {
        Yt = 1, iu(
          t,
          Re(l, t.current)
        ), st = null;
        return;
      }
    } catch (i) {
      if (n !== null) throw st = n, i;
      Yt = 1, iu(
        t,
        Re(l, t.current)
      ), st = null;
      return;
    }
    e.flags & 32768 ? (it || a === 1 ? t = !0 : Wa || (ot & 536870912) !== 0 ? t = !1 : (Gl = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = le.current, a !== null && a.tag === 13 && (a.flags |= 16384))), g0(e, t)) : Eu(e);
  }
  function Eu(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        g0(
          e,
          Gl
        );
        return;
      }
      t = e.return;
      var l = qg(
        e.alternate,
        e,
        Sl
      );
      if (l !== null) {
        st = l;
        return;
      }
      if (e = e.sibling, e !== null) {
        st = e;
        return;
      }
      st = e = t;
    } while (e !== null);
    Yt === 0 && (Yt = 5);
  }
  function g0(t, e) {
    do {
      var l = Vg(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, st = l;
        return;
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        st = t;
        return;
      }
      st = t = l;
    } while (t !== null);
    Yt = 6, st = null;
  }
  function v0(t, e, l, a, n, i, u, s, f, p, S, E) {
    t.cancelPendingCommit = null;
    do
      ju();
    while (qt !== 0);
    if ((wt & 6) !== 0) throw Error(o(327));
    if (e !== null) {
      if (e === t.current) throw Error(o(177));
      t === At && (st = At = null, ot = 0), wa = e, Ze = t, nl = l, $s = n, i0 = a, Jg(
        t,
        e,
        l,
        u,
        s,
        f,
        E
      );
    }
  }
  function Jg(t, e, l, a, n, i, u) {
    var s = e.lanes | e.childLanes;
    if (Js = s, s |= Mc, xh(
      t,
      l,
      s,
      a,
      n,
      i
    ), tn = null, (l & 335544064) === l ? (en = Sg(t), a = 10262) : (en = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, t1(vi, function() {
      return er(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), mu = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = Y.T, Y.T = null, n = W.p, W.p = 2, i = wt, wt |= 4;
      try {
        Yg(t, e, l);
      } finally {
        wt = i, W.p = n, Y.T = a;
      }
    }
    qt = 1, mu ? Pa = x1(
      u,
      t.containerInfo,
      en,
      Is,
      Ps,
      Fg,
      tr,
      er,
      $g
    ) : (Is(), Ps(), tr());
  }
  function $g(t) {
    if (qt !== 0) {
      var e = Ze.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function Fg() {
    qt === 3 && (qt = 0, Id(wa, Ze), qt = 4);
  }
  function Is() {
    if (qt === 1) {
      qt = 0;
      var t = Ze, e = wa, l = nl, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = Y.T, Y.T = null;
        var n = W.p;
        W.p = 2;
        var i = wt;
        wt |= 4;
        try {
          Jn = vu = !1, Fd(e, t, l), l = mr;
          var u = ko(t.containerInfo), s = l.focusedElem, f = l.selectionRange;
          if (u !== s && s && s.ownerDocument && Zo(
            s.ownerDocument.documentElement,
            s
          )) {
            if (f !== null && Ec(s)) {
              var p = f.start, S = f.end;
              if (S === void 0 && (S = p), "selectionStart" in s)
                s.selectionStart = p, s.selectionEnd = Math.min(
                  S,
                  s.value.length
                );
              else {
                var E = s.ownerDocument || document, y = E && E.defaultView || window;
                if (y.getSelection) {
                  var w = y.getSelection(), H = s.textContent.length, V = Math.min(f.start, H), lt = f.end === void 0 ? V : Math.min(f.end, H);
                  !w.extend && V > lt && (u = lt, lt = V, V = u);
                  var b = Xo(
                    s,
                    V
                  ), h = Xo(
                    s,
                    lt
                  );
                  if (b && h && (w.rangeCount !== 1 || w.anchorNode !== b.node || w.anchorOffset !== b.offset || w.focusNode !== h.node || w.focusOffset !== h.offset)) {
                    var x = E.createRange();
                    x.setStart(b.node, b.offset), w.removeAllRanges(), V > lt ? (w.addRange(x), w.extend(h.node, h.offset)) : (x.setEnd(h.node, h.offset), w.addRange(x));
                  }
                }
              }
            }
            for (E = [], w = s; w = w.parentNode; )
              w.nodeType === 1 && E.push({
                element: w,
                left: w.scrollLeft,
                top: w.scrollTop
              });
            for (typeof s.focus == "function" && s.focus(), s = 0; s < E.length; s++) {
              var z = E[s];
              z.element.scrollLeft = z.left, z.element.scrollTop = z.top;
            }
          }
          mn = !!dr, mr = dr = null;
        } finally {
          wt = i, W.p = n, Y.T = a;
        }
      }
      t.current = e, qt = 2;
    }
  }
  function Ps() {
    if (qt === 2) {
      qt = 0;
      var t = Ze, e = wa, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = Y.T, Y.T = null;
        var a = W.p;
        W.p = 2;
        var n = wt;
        wt |= 4;
        try {
          Xd(t, e.alternate, e);
        } finally {
          wt = n, W.p = a, Y.T = l;
        }
      }
      qt = 3;
    }
  }
  function tr() {
    if (qt === 4 || qt === 3) {
      qt = 0;
      var t = Pa;
      Pa = null, fh();
      var e = Ze, l = wa, a = nl, n = i0, i = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & i) !== 0 || (l.flags & i) !== 0 ? qt = 5 : (qt = 0, wa = Ze = null, y0(e, e.pendingLanes)), i = e.pendingLanes, i === 0 && (Xl = null), rc(a), l = l.stateNode, Se && typeof Se.onCommitFiberRoot == "function")
        try {
          Se.onCommitFiberRoot(
            yn,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = Y.T, i = W.p, W.p = 2, Y.T = null;
        try {
          for (var u = e.onRecoverableError, s = 0; s < n.length; s++) {
            var f = n[s];
            u(f.value, {
              componentStack: f.stack
            });
          }
        } finally {
          Y.T = l, W.p = i;
        }
      }
      if (n = tn, u = en, en = null, n !== null && (tn = null, u === null && (u = []), t !== null))
        for (f = 0; f < n.length; f++)
          l = (0, n[f])(
            u
          ), l !== void 0 && t.finished.finally(l);
      (nl & 3) !== 0 && ju(), il(e), i = e.pendingLanes, (a & 261930) !== 0 && (i & 42) !== 0 ? e === _u ? In++ : (In = 0, _u = e) : (In = 0, _u = null), Pn(0);
    }
  }
  function y0(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Dn(e)));
  }
  function ju() {
    return Pa !== null && (Pa.skipTransition(), Pa = null), Is(), Ps(), tr(), er();
  }
  function er() {
    if (qt !== 5) return !1;
    var t = Ze, e = Js;
    Js = 0;
    var l = rc(nl), a = Y.T, n = W.p;
    try {
      W.p = 32 > l ? 32 : l, Y.T = null, l = $s, $s = null;
      var i = Ze, u = nl;
      if (qt = 0, wa = Ze = null, nl = 0, (wt & 6) !== 0) throw Error(o(331));
      var s = wt;
      if (wt |= 4, l0(i.current), Pd(
        i,
        i.current,
        u,
        l
      ), wt = s, Pn(0, !1), Se && typeof Se.onPostCommitFiberRoot == "function")
        try {
          Se.onPostCommitFiberRoot(yn, i);
        } catch {
        }
      return !0;
    } finally {
      W.p = n, Y.T = a, y0(t, e);
    }
  }
  function b0(t, e, l) {
    e = Re(l, e), e = bs(t.stateNode, e, 2), t = Ul(t, e, 2), t !== null && (pn(t, 2), il(t));
  }
  function Tt(t, e, l) {
    if (t.tag === 3)
      b0(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          b0(
            e,
            t,
            l
          );
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Xl === null || !Xl.has(a))) {
            t = Re(l, t), l = hd(2), a = Ul(e, l, 2), a !== null && (gd(
              l,
              a,
              e,
              t
            ), pn(a, 2), il(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function lr(t, e, l) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new Qg();
      var n = /* @__PURE__ */ new Set();
      a.set(e, n);
    } else
      n = a.get(e), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(e, n));
    n.has(l) || (ks = !0, n.add(l), t = Wg.bind(null, t, e, l), e.then(t, t));
  }
  function Wg(t, e, l) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, At === t && (ot & l) === l && ((Yt === 4 || Yt === 3 && (ot & 62914560) === ot && 300 > we() - wu) && (wt & 2) === 0 ? an(t, 0) : xu |= l, Ia === ot && (Ia = 0)), il(t);
  }
  function p0(t, e) {
    e === 0 && (e = lo()), t = ia(t, e), t !== null && (pn(t, e), il(t));
  }
  function Ig(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), p0(t, l);
  }
  function Pg(t, e) {
    var l = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var a = t.stateNode, n = t.memoizedState;
        n !== null && (l = n.retryLane);
        break;
      case 19:
        a = t.stateNode;
        break;
      case 22:
        a = t.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    a !== null && a.delete(e), p0(t, l);
  }
  function t1(t, e) {
    return ic(t, e);
  }
  var un = null, cn = null, ar = !1, Cu = !1, nr = !1, kl = 0;
  function il(t) {
    t !== cn && t.next === null && (cn === null ? un = cn = t : cn = cn.next = t), Cu = !0, ar || (ar = !0, l1());
  }
  function Pn(t, e) {
    if (!nr && Cu) {
      nr = !0;
      do
        for (var l = !1, a = un; a !== null; ) {
          if (t !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var i = 0;
            else {
              var u = a.suspendedLanes, s = a.pingedLanes;
              i = (1 << 31 - Ne(42 | t) + 1) - 1, i &= n & ~(u & ~s), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (l = !0, N0(a, i));
          } else
            i = ot, i = xi(
              a,
              a === At ? i : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (i & 3) === 0 || bn(a, i) || (l = !0, N0(a, i));
          a = a.next;
        }
      while (l);
      nr = !1;
    }
  }
  function e1() {
    x0();
  }
  function x0() {
    Cu = ar = !1;
    var t = 0;
    kl !== 0 && m1() && (t = kl);
    for (var e = we(), l = null, a = un; a !== null; ) {
      var n = a.next, i = w0(a, e);
      i === 0 ? (a.next = null, l === null ? un = n : l.next = n, n === null && (cn = l)) : (l = a, (t !== 0 || (i & 3) !== 0) && (Cu = !0)), a = n;
    }
    qt !== 0 && qt !== 5 || Pn(t), kl !== 0 && (kl = 0);
  }
  function w0(t, e) {
    for (var l = t.suspendedLanes, a = t.pingedLanes, n = t.expirationTimes, i = t.pendingLanes & -62914561; 0 < i; ) {
      var u = 31 - Ne(i), s = 1 << u, f = n[u];
      f === -1 ? ((s & l) === 0 || (s & a) !== 0) && (n[u] = ph(s, e)) : f <= e && (t.expiredLanes |= s), i &= ~s;
    }
    if (e = At, l = ot, l = xi(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, l === 0 || t === e && (_t === 2 || _t === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && uc(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || bn(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (a !== null && uc(a), rc(l)) {
        case 2:
        case 8:
          l = Pr;
          break;
        case 32:
          l = vi;
          break;
        case 268435456:
          l = to;
          break;
        default:
          l = vi;
      }
      return a = S0.bind(null, t), l = ic(l, a), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return a !== null && a !== null && uc(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function S0(t, e) {
    if (qt !== 0 && qt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (ju() && t.callbackNode !== l)
      return null;
    var a = ot;
    return a = xi(
      t,
      t === At ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (c0(t, a, e), w0(t, we()), t.callbackNode != null && t.callbackNode === l ? S0.bind(null, t) : null);
  }
  function N0(t, e) {
    if (ju()) return null;
    c0(t, e, !0);
  }
  function l1() {
    g1(function() {
      (wt & 6) !== 0 ? ic(
        Ir,
        e1
      ) : x0();
    });
  }
  function ir() {
    if (kl === 0) {
      var t = fa;
      t === 0 && (t = yi, yi <<= 1, (yi & 261888) === 0 && (yi = 256)), kl = t;
    }
    return kl;
  }
  function _0(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Ti(t);
  }
  function a1(t, e, l, a, n) {
    if (e === "submit" && l && l.stateNode === n) {
      var i = _0(
        (n[he] || null).action
      ), u = a.submitter;
      u && (e = (e = u[he] || null) ? _0(e.formAction) : u.getAttribute("formAction"), e !== null && (i = e, u = null));
      var s = new Ci(
        "action",
        "action",
        null,
        a,
        n
      );
      t.push({
        event: s,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (kl !== 0) {
                  var f = new FormData(n, u);
                  ms(
                    l,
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
                typeof i == "function" && (s.preventDefault(), f = new FormData(n, u), ms(
                  l,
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
  for (var ur = 0; ur < Oc.length; ur++) {
    var cr = Oc[ur], n1 = cr.toLowerCase(), i1 = cr[0].toUpperCase() + cr.slice(1);
    Le(
      n1,
      "on" + i1
    );
  }
  Le($o, "onAnimationEnd"), Le(Fo, "onAnimationIteration"), Le(Wo, "onAnimationStart"), Le("dblclick", "onDoubleClick"), Le("focusin", "onFocus"), Le("focusout", "onBlur"), Le(hg, "onTransitionRun"), Le(gg, "onTransitionStart"), Le(vg, "onTransitionCancel"), Le(Io, "onTransitionEnd"), ja("onMouseEnter", ["mouseout", "mouseover"]), ja("onMouseLeave", ["mouseout", "mouseover"]), ja("onPointerEnter", ["pointerout", "pointerover"]), ja("onPointerLeave", ["pointerout", "pointerover"]), la(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), la(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), la("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), la(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), la(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), la(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var ti = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), u1 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ti)
  );
  function T0(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var a = t[l], n = a.event;
      a = a.listeners;
      t: {
        var i = void 0;
        if (e)
          for (var u = a.length - 1; 0 <= u; u--) {
            var s = a[u], f = s.instance, p = s.currentTarget;
            if (s = s.listener, f !== i && n.isPropagationStopped())
              break t;
            i = s, n.currentTarget = p;
            try {
              i(n);
            } catch (S) {
              Mi(S);
            }
            n.currentTarget = null, i = f;
          }
        else
          for (u = 0; u < a.length; u++) {
            if (s = a[u], f = s.instance, p = s.currentTarget, s = s.listener, f !== i && n.isPropagationStopped())
              break t;
            i = s, n.currentTarget = p;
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
  function rt(t, e) {
    var l = e[so];
    l === void 0 && (l = e[so] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    l.has(a) || (z0(e, t, 2, !1), l.add(a));
  }
  function sr(t, e, l) {
    var a = 0;
    e && (a |= 4), z0(
      l,
      t,
      a,
      e
    );
  }
  var Au = "_reactListening" + Math.random().toString(36).slice(2);
  function rr(t) {
    if (!t[Au]) {
      t[Au] = !0, fo.forEach(function(l) {
        l !== "selectionchange" && (u1.has(l) || sr(l, !1, t), sr(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Au] || (e[Au] = !0, sr("selectionchange", !1, e));
    }
  }
  function z0(t, e, l, a) {
    switch (gm(e)) {
      case 2:
        var n = I1;
        break;
      case 8:
        n = P1;
        break;
      default:
        n = Cr;
    }
    l = n.bind(
      null,
      e,
      l,
      t
    ), n = void 0, !yc || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (n = !0), a ? n !== void 0 ? t.addEventListener(e, l, {
      capture: !0,
      passive: n
    }) : t.addEventListener(e, l, !0) : n !== void 0 ? t.addEventListener(e, l, {
      passive: n
    }) : t.addEventListener(e, l, !1);
  }
  function or(t, e, l, a, n) {
    var i = a;
    if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
      t: for (; ; ) {
        if (a === null) return;
        var u = a.tag;
        if (u === 3 || u === 4) {
          var s = a.stateNode.containerInfo;
          if (s === n) break;
          if (u === 4)
            for (u = a.return; u !== null; ) {
              var f = u.tag;
              if ((f === 3 || f === 4) && u.stateNode.containerInfo === n)
                return;
              u = u.return;
            }
          for (; s !== null; ) {
            if (u = ea(s), u === null) return;
            if (f = u.tag, f === 5 || f === 6 || f === 26 || f === 27) {
              a = i = u;
              continue t;
            }
            s = s.parentNode;
          }
        }
        a = a.return;
      }
    To(function() {
      var p = i, S = gc(l), E = [];
      t: {
        var y = Po.get(t);
        if (y !== void 0) {
          var w = Ci, H = t;
          switch (t) {
            case "keypress":
              if (Ei(l) === 0) break t;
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
              if (l.button === 2) break t;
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
              w = eg;
          }
          var V = (e & 4) !== 0, lt = !V && (t === "scroll" || t === "scrollend"), b = V ? y !== null ? y + "Capture" : null : y;
          V = [];
          for (var h = p, x; h !== null; ) {
            var z = h;
            if (x = z.stateNode, z = z.tag, z !== 5 && z !== 26 && z !== 27 || x === null || b === null || (z = Sn(h, b), z != null && V.push(
              ei(h, z, x)
            )), lt) break;
            h = h.return;
          }
          0 < V.length && (y = new w(
            y,
            H,
            null,
            l,
            S
          ), E.push({ event: y, listeners: V }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (w = t === "mouseover" || t === "pointerover", y = t === "mouseout" || t === "pointerout", w && l !== hc && (H = l.relatedTarget || l.fromElement) && (ea(H) || H[Ta]))
            break t;
          (y || w) && (H = S.window === S ? S : (w = S.ownerDocument) ? w.defaultView || w.parentWindow : window, y ? (w = l.relatedTarget || l.toElement, y = p, w = w ? ea(w) : null, w !== null && (lt = _(w), V = w.tag, w !== lt || V !== 5 && V !== 27 && V !== 6) && (w = null)) : (y = null, w = p), y !== w && (V = jo, z = "onMouseLeave", b = "onMouseEnter", h = "mouse", (t === "pointerout" || t === "pointerover") && (V = Ao, z = "onPointerLeave", b = "onPointerEnter", h = "pointer"), lt = y == null ? H : wn(y), x = w == null ? H : wn(w), H = new V(
            z,
            h + "leave",
            y,
            l,
            S
          ), H.target = lt, H.relatedTarget = x, z = null, ea(S) === p && (V = new V(
            b,
            h + "enter",
            w,
            l,
            S
          ), V.target = x, V.relatedTarget = lt, z = V), lt = z, V = y && w ? Ht(
            y,
            w,
            c1
          ) : null, y !== null && E0(
            E,
            H,
            y,
            V,
            !1
          ), w !== null && lt !== null && E0(
            E,
            lt,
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
              q = fg;
            else {
              q = rg;
              var ft = sg;
            }
          else
            w = y.nodeName, !w || w.toLowerCase() !== "input" || y.type !== "checkbox" && y.type !== "radio" ? p && mc(p.elementType) && (q = qo) : q = og;
          if (q && (q = q(t, p))) {
            Bo(
              E,
              q,
              l,
              S
            );
            break t;
          }
          ft && ft(t, y, p);
        }
        switch (ft = p ? wn(p) : window, t) {
          case "focusin":
            (Uo(ft) || ft.contentEditable === "true") && (Ra = ft, jc = p, An = null);
            break;
          case "focusout":
            An = jc = Ra = null;
            break;
          case "mousedown":
            Cc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Cc = !1, Ko(E, l, S);
            break;
          case "selectionchange":
            if (mg) break;
          case "keydown":
          case "keyup":
            Ko(E, l, S);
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
          Da ? Ro(t, l) && (K = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (K = "onCompositionStart");
        K && (Oo && l.locale !== "ko" && (Da || K !== "onCompositionStart" ? K === "onCompositionEnd" && Da && (L = zo()) : (El = S, bc = "value" in El ? El.value : El.textContent, Da = !0)), ft = Ou(p, K), 0 < ft.length && (K = new Co(
          K,
          t,
          null,
          l,
          S
        ), E.push({ event: K, listeners: ft }), L ? K.data = L : (L = Ho(l), L !== null && (K.data = L)))), (L = ag ? ng(t, l) : ig(t, l)) && (K = Ou(p, "onBeforeInput"), 0 < K.length && (ft = new Co(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          S
        ), E.push({
          event: ft,
          listeners: K
        }), ft.data = L)), a1(
          E,
          t,
          p,
          l,
          S
        );
      }
      T0(E, e);
    });
  }
  function ei(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function Ou(t, e) {
    for (var l = e + "Capture", a = []; t !== null; ) {
      var n = t, i = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || i === null || (n = Sn(t, l), n != null && a.unshift(
        ei(t, n, i)
      ), n = Sn(t, e), n != null && a.push(
        ei(t, n, i)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function c1(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function E0(t, e, l, a, n) {
    for (var i = e._reactName, u = []; l !== null && l !== a; ) {
      var s = l, f = s.alternate, p = s.stateNode;
      if (s = s.tag, f !== null && f === a) break;
      s !== 5 && s !== 26 && s !== 27 || p === null || (f = p, n ? (p = Sn(l, i), p != null && u.unshift(
        ei(l, p, f)
      )) : n || (p = Sn(l, i), p != null && u.push(
        ei(l, p, f)
      ))), l = l.return;
    }
    u.length !== 0 && t.push({ event: e, listeners: u });
  }
  var s1 = /\r\n?/g, r1 = /\u0000|\uFFFD/g;
  function j0(t) {
    return (typeof t == "string" ? t : "" + t).replace(s1, `
`).replace(r1, "");
  }
  function C0(t, e) {
    return e = j0(e), j0(t) === e;
  }
  function zt(t, e, l, a, n, i) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          e === "body" || e === "textarea" && a === "" || Aa(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          e !== "body" && Aa(t, "" + a);
        else return;
        break;
      case "className":
        _i(t, "class", a);
        break;
      case "tabIndex":
        _i(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        _i(t, l, a);
        break;
      case "style":
        No(t, a, i);
        return;
      case "data":
        if (e !== "object") {
          _i(t, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (e !== "a" || l !== "href")) {
          t.removeAttribute(l);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(l);
          break;
        }
        a = Ti(a), t.setAttribute(l, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          t.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof i == "function" && (l === "formAction" ? (e !== "input" && zt(t, e, "name", n.name, n, null), zt(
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
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(l);
          break;
        }
        a = Ti(a), t.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (t.onclick = $e);
        return;
      case "onScroll":
        a != null && rt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && rt("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(o(60));
            i?.__html !== l && (t.innerHTML = l);
          }
        }
        break;
      case "multiple":
        t.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        t.muted = a && typeof a != "function" && typeof a != "symbol";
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
          t.removeAttribute("xlink:href");
          break;
        }
        l = Ti(a), t.setAttributeNS(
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
        a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, a) : t.removeAttribute(l);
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
        a && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, "") : t.removeAttribute(l);
        break;
      case "capture":
      case "download":
        a === !0 ? t.setAttribute(l, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(l, a) : t.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? t.setAttribute(l, a) : t.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? t.removeAttribute(l) : t.setAttribute(l, a);
        break;
      case "popover":
        rt("beforetoggle", t), rt("toggle", t), Ni(t, "popover", a);
        break;
      case "xlinkActuate":
        ol(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        ol(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        ol(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        ol(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        ol(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        ol(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        ol(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        ol(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        ol(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Ni(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = jh.get(l) || l, Ni(t, l, a);
        else return;
    }
    pt = !0;
  }
  function fr(t, e, l, a, n, i) {
    switch (l) {
      case "style":
        No(t, a, i);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(o(60));
            i?.__html !== l && (t.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Aa(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Aa(t, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && rt("scroll", t);
        return;
      case "onScrollEnd":
        a != null && rt("scrollend", t);
        return;
      case "onClick":
        a != null && (t.onclick = $e);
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
        if (!mo.hasOwnProperty(l))
          t: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), i = l.slice(2, n ? l.length - 7 : void 0), e = t[he] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(i, e, n), typeof a == "function")) {
              typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(i, a, n);
              break t;
            }
            pt = !0, l in t ? t[l] = a : a === !0 ? t.setAttribute(l, "") : Ni(t, l, a);
          }
        return;
    }
    pt = !0;
  }
  function ie(t, e, l) {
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
        rt("error", t), rt("load", t);
        var a = !1, n = !1, i;
        for (i in l)
          if (l.hasOwnProperty(i)) {
            var u = l[i];
            if (u != null)
              switch (i) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, e));
                default:
                  zt(t, e, i, u, l, null);
              }
          }
        n && zt(t, e, "srcSet", l.srcSet, l, null), a && zt(t, e, "src", l.src, l, null);
        return;
      case "input":
        rt("invalid", t);
        var s = i = u = n = null, f = null, p = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var S = l[a];
            if (S != null)
              switch (a) {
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
                  s = S;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (S != null)
                    throw Error(o(137, e));
                  break;
                default:
                  zt(t, e, a, S, l, null);
              }
          }
        po(
          t,
          i,
          s,
          f,
          p,
          u,
          n,
          !1
        );
        return;
      case "select":
        rt("invalid", t), a = u = i = null;
        for (n in l)
          if (l.hasOwnProperty(n) && (s = l[n], s != null))
            switch (n) {
              case "value":
                i = s;
                break;
              case "defaultValue":
                u = s;
                break;
              case "multiple":
                a = s;
              default:
                zt(t, e, n, s, l, null);
            }
        e = i, l = u, t.multiple = !!a, e != null ? Ca(t, !!a, e, !1) : l != null && Ca(t, !!a, l, !0);
        return;
      case "textarea":
        rt("invalid", t), i = n = a = null;
        for (u in l)
          if (l.hasOwnProperty(u) && (s = l[u], s != null))
            switch (u) {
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
                if (s != null) throw Error(o(91));
                break;
              default:
                zt(t, e, u, s, l, null);
            }
        wo(t, a, n, i);
        return;
      case "option":
        for (f in l)
          if (l.hasOwnProperty(f) && (a = l[f], a != null))
            switch (f) {
              case "selected":
                t.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                zt(t, e, f, a, l, null);
            }
        return;
      case "dialog":
        rt("beforetoggle", t), rt("toggle", t), rt("cancel", t), rt("close", t);
        break;
      case "iframe":
      case "object":
        rt("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < ti.length; a++)
          rt(ti[a], t);
        break;
      case "image":
        rt("error", t), rt("load", t);
        break;
      case "details":
        rt("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        rt("error", t), rt("load", t);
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
        for (p in l)
          if (l.hasOwnProperty(p) && (a = l[p], a != null))
            switch (p) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, e));
              default:
                zt(t, e, p, a, l, null);
            }
        return;
      default:
        if (mc(e)) {
          for (S in l)
            l.hasOwnProperty(S) && (a = l[S], a !== void 0 && fr(
              t,
              e,
              S,
              a,
              l,
              void 0
            ));
          return;
        }
    }
    for (s in l)
      l.hasOwnProperty(s) && (a = l[s], a != null && zt(t, e, s, a, l, null));
  }
  var o1 = {};
  function f1(t, e, l, a) {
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
        var n = null, i = null, u = null, s = null, f = null, p = null, S = null;
        for (w in l) {
          var E = l[w];
          if (l.hasOwnProperty(w) && E != null)
            switch (w) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                f = E;
              default:
                a.hasOwnProperty(w) || zt(t, e, w, null, a, E);
            }
        }
        for (var y in a) {
          var w = a[y];
          if (E = l[y], a.hasOwnProperty(y) && (w != null || E != null))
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
                w !== E && (pt = !0), s = w;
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
                  a,
                  E
                );
            }
        }
        fc(
          t,
          u,
          s,
          f,
          p,
          S,
          i,
          n
        );
        return;
      case "select":
        w = u = s = y = null;
        for (i in l)
          if (f = l[i], l.hasOwnProperty(i) && f != null)
            switch (i) {
              case "value":
                break;
              case "multiple":
                w = f;
              default:
                a.hasOwnProperty(i) || zt(
                  t,
                  e,
                  i,
                  null,
                  a,
                  f
                );
            }
        for (n in a)
          if (i = a[n], f = l[n], a.hasOwnProperty(n) && (i != null || f != null))
            switch (n) {
              case "value":
                i !== f && (pt = !0), y = i;
                break;
              case "defaultValue":
                i !== f && (pt = !0), s = i;
                break;
              case "multiple":
                i !== f && (pt = !0), u = i;
              default:
                i !== f && zt(
                  t,
                  e,
                  n,
                  i,
                  a,
                  f
                );
            }
        e = s, l = u, a = w, y != null ? Ca(t, !!l, y, !1) : !!a != !!l && (e != null ? Ca(t, !!l, e, !0) : Ca(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        w = y = null;
        for (s in l)
          if (n = l[s], l.hasOwnProperty(s) && n != null && !a.hasOwnProperty(s))
            switch (s) {
              case "value":
                break;
              case "children":
                break;
              default:
                zt(t, e, s, null, a, n);
            }
        for (u in a)
          if (n = a[u], i = l[u], a.hasOwnProperty(u) && (n != null || i != null))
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
                n !== i && zt(t, e, u, n, a, i);
            }
        xo(t, y, w);
        return;
      case "option":
        for (var H in l)
          if (y = l[H], l.hasOwnProperty(H) && y != null && !a.hasOwnProperty(H))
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
                  a,
                  y
                );
            }
        for (f in a)
          if (y = a[f], w = l[f], a.hasOwnProperty(f) && y !== w && (y != null || w != null))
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
                  a,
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
        for (var V in l)
          y = l[V], l.hasOwnProperty(V) && y != null && !a.hasOwnProperty(V) && zt(t, e, V, null, a, y);
        for (p in a)
          if (y = a[p], w = l[p], a.hasOwnProperty(p) && y !== w && (y != null || w != null))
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
                  a,
                  w
                );
            }
        return;
      default:
        if (mc(e)) {
          for (var lt in l)
            y = l[lt], l.hasOwnProperty(lt) && y !== void 0 && !a.hasOwnProperty(lt) && fr(
              t,
              e,
              lt,
              void 0,
              a,
              y
            );
          for (S in a)
            y = a[S], w = l[S], !a.hasOwnProperty(S) || y === w || y === void 0 && w === void 0 || fr(
              t,
              e,
              S,
              y,
              a,
              w
            );
          return;
        }
    }
    for (var b in l)
      y = l[b], l.hasOwnProperty(b) && y != null && !a.hasOwnProperty(b) && zt(t, e, b, null, a, y);
    for (E in a)
      y = a[E], w = l[E], !a.hasOwnProperty(E) || y === w || y == null && w == null || zt(t, e, E, y, a, w);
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
  function d1() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], i = n.transferSize, u = n.initiatorType, s = n.duration;
        if (i && s && A0(u)) {
          for (u = 0, s = n.responseEnd, a += 1; a < l.length; a++) {
            var f = l[a], p = f.startTime;
            if (p > s) break;
            var S = f.transferSize, E = f.initiatorType;
            S && A0(E) && (f = f.responseEnd, u += S * (f < s ? 1 : (s - p) / (f - p)));
          }
          if (--a, e += 8 * (i + u) / (n.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var dr = null, mr = null;
  function li(t) {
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
  function D0(t, e, l, a) {
    return l = li(
      l
    ).createElement(t), l[te] = a, l[he] = e, ie(l, t, e), Jt(l), l;
  }
  function hr(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var gr = null;
  function m1() {
    var t = window.event;
    return t && t.type === "popstate" ? t === gr ? !1 : (gr = t, !0) : (gr = null, !1);
  }
  var vr = typeof setTimeout == "function" ? setTimeout : void 0, h1 = typeof clearTimeout == "function" ? clearTimeout : void 0, R0 = typeof Promise == "function" ? Promise : void 0, H0 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : vr, g1 = typeof queueMicrotask == "function" ? queueMicrotask : typeof R0 < "u" ? function(t) {
    return R0.resolve(null).then(t).catch(v1);
  } : vr;
  function v1(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Kl(t) {
    return t === "head";
  }
  function U0(t, e) {
    var l = e, a = 0;
    do {
      var n = l.nextSibling;
      if (t.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (a === 0) {
            t.removeChild(n), hn(e);
            return;
          }
          a--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          a++;
        else if (l === "html")
          _r(
            t.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = t.ownerDocument.head, _r(l);
          for (var i = l.firstChild; i; ) {
            var u = i.nextSibling, s = i.nodeName;
            i[xn] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && i.rel.toLowerCase() === "stylesheet" || l.removeChild(i), i = u;
          }
        } else
          l === "body" && _r(t.ownerDocument.body);
      l = n;
    } while (l);
    hn(e);
  }
  function B0(t, e) {
    var l = t;
    t = 0;
    do {
      var a = l.nextSibling;
      if (l.nodeType === 1 ? e ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (e ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), a && a.nodeType === 8)
        if (l = a.data, l === "/$") {
          if (t === 0) break;
          t--;
        } else
          l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || t++;
      l = a;
    } while (l);
  }
  function q0(t, e, l) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, l != null && (t.style.viewTransitionClass = l), l = getComputedStyle(t), l.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var a = 1;
      else
        for (var n = a = 0; n < e.length; n++) {
          var i = e[n];
          0 < i.width && 0 < i.height && a++;
        }
      a === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + l.paddingTop, t.marginBottom = "-" + l.paddingBottom);
    }
  }
  function V0(t, e) {
    t = t.style, e = e.style;
    var l = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (l = e.display, t.display = l == null || typeof l == "boolean" ? "" : l, l = e.margin, l != null ? t.margin = l : (l = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = l == null || typeof l == "boolean" ? "" : l, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function y1(t, e, l) {
    return l = l.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
    };
  }
  function yr(t) {
    var e = t.getBoundingClientRect(), l = getComputedStyle(t);
    return y1(e, l, t);
  }
  function b1(t) {
    return t.documentElement.clientHeight;
  }
  function p1(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function x1(t, e, l, a, n, i, u, s, f) {
    var p = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var S = p.startViewTransition({
        update: function() {
          var y = p.defaultView, w = y.navigation && y.navigation.transition, H = p.fonts.status;
          a();
          var V = [];
          if (H === "loaded" && (b1(p), p.fonts.status === "loading" && V.push(p.fonts.ready)), H = V.length, t !== null)
            for (var lt = t.suspenseyImages, b = 0, h = 0; h < lt.length; h++) {
              var x = lt[h];
              if (!x.complete) {
                var z = x.getBoundingClientRect();
                if (0 < z.bottom && 0 < z.right && z.top < y.innerHeight && z.left < y.innerWidth) {
                  if (b += um(x), b > Ru) {
                    V.length = H;
                    break;
                  }
                  x = new Promise(
                    p1.bind(x)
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
        types: l
      });
      p.__reactViewTransition = S;
      var E = [];
      return S.ready.then(
        function() {
          for (var y = p.documentElement.getAnimations({
            subtree: !0
          }), w = 0; w < y.length; w++) {
            var H = y[w], V = H.effect, lt = V.pseudoElement;
            if (lt != null && lt.startsWith("::view-transition")) {
              E.push(H), H = V.getKeyframes();
              for (var b = lt = void 0, h = !0, x = 0; x < H.length; x++) {
                var z = H[x], q = z.width;
                if (lt === void 0) lt = q;
                else if (lt !== q) {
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
              h && lt !== void 0 && b !== void 0 && (V.setKeyframes(H), h = getComputedStyle(
                V.target,
                V.pseudoElement
              ), h.width !== lt || h.height !== b) && (h = H[0], h.width = lt, h.height = b, h = H[H.length - 1], h.width = lt, h.height = b, V.setKeyframes(H));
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
            a(), n(), u();
          }
        }
      ), S.finished.finally(function() {
        for (var y = 0; y < E.length; y++)
          E[y].cancel();
        p.__reactViewTransition === S && (p.__reactViewTransition = null), s();
      }), S;
    } catch {
      return a(), n(), u(), null;
    }
  }
  function Sa(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  Sa.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : F({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, Sa.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, l = t.getAnimations({ subtree: !0 }), a = [], n = 0; n < l.length; n++) {
      var i = l[n].effect;
      i !== null && i.target === t && i.pseudoElement === e && a.push(l[n]);
    }
    return a;
  }, Sa.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Y0(t) {
    return {
      name: t,
      group: new Sa("group", t),
      imagePair: new Sa("image-pair", t),
      old: new Sa("old", t),
      new: new Sa("new", t)
    };
  }
  function Oe(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Oe.prototype.addEventListener = function(t, e, l) {
    var a = null, n = null;
    if (!(l != null && typeof l != "boolean" && (a = l.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var i = this._eventListeners;
      if (G0(i, t, e, l) === -1) {
        var u = this, s = e;
        l != null && typeof l != "boolean" && l.once === !0 && (s = function(f) {
          u.removeEventListener(
            t,
            e,
            l
          ), typeof e == "function" ? e.call(this, f) : e.handleEvent(f);
        }), a !== null && (n = u.removeEventListener.bind(
          u,
          t,
          e,
          l
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = sn(l), i.push({
          type: t,
          listener: e,
          optionsOrUseCapture: l,
          attachedListener: s,
          cleanup: n
        }), g(
          this._fragmentFiber.child,
          !1,
          w1,
          t,
          s,
          a
        );
      }
      this._eventListeners = i;
    }
  };
  function w1(t, e, l, a) {
    return J(t).addEventListener(
      e,
      l,
      a
    ), !1;
  }
  Oe.prototype.removeEventListener = function(t, e, l) {
    var a = this._eventListeners;
    if (a !== null && (e = G0(
      a,
      t,
      e,
      l
    ), e !== -1)) {
      var n = a[e];
      l = n.attachedListener;
      var i = n.cleanup;
      n = sn(n.optionsOrUseCapture), g(
        this._fragmentFiber.child,
        !1,
        S1,
        t,
        l,
        n
      ), a.splice(e, 1), i !== null && i();
    }
  };
  function S1(t, e, l, a) {
    return J(t).removeEventListener(
      e,
      l,
      a
    ), !1;
  }
  function sn(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function L0(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function G0(t, e, l, a) {
    if (t.length === 0) return -1;
    a = L0(a);
    for (var n = 0; n < t.length; n++) {
      var i = t[n];
      if (i.type === e && i.listener === l && L0(i.optionsOrUseCapture) === a)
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
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !t.bubbles) {
      var a = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (l)
        for (var n = 0; n < l.length; n++) {
          var i = l[n];
          a.addEventListener(
            i.type,
            i.attachedListener,
            sn(i.optionsOrUseCapture)
          );
        }
      if (e.appendChild(a), t = a.dispatchEvent(t), l)
        for (n = 0; n < l.length; n++)
          i = l[n], a.removeEventListener(
            i.type,
            i.attachedListener,
            sn(i.optionsOrUseCapture)
          );
      return e.removeChild(a), t;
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
    return t.tag === 6 ? !1 : (t = J(t), R1(t, e));
  }
  Oe.prototype.focusLast = function(t) {
    var e = [];
    g(
      this._fragmentFiber.child,
      !0,
      br,
      e,
      void 0,
      void 0
    );
    for (var l = e.length - 1; 0 <= l && !Q0(e[l], t); l--) ;
  };
  function br(t, e) {
    return e.push(t), !1;
  }
  Oe.prototype.blur = function() {
    var t = j(
      this._fragmentFiber
    );
    t !== null && (t = J(t), t = li(t).activeElement, t !== null && g(
      this._fragmentFiber.child,
      !1,
      N1,
      t,
      void 0,
      void 0
    ));
  };
  function N1(t, e) {
    return t.tag === 6 ? !1 : (t = J(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Oe.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), g(
      this._fragmentFiber.child,
      !1,
      _1,
      t,
      void 0,
      void 0
    );
  };
  function _1(t, e) {
    return t.tag === 6 || (t = J(t), e.observe(t)), !1;
  }
  Oe.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), g(
        this._fragmentFiber.child,
        !1,
        T1,
        t,
        void 0,
        void 0
      );
      for (var l = e = 0; l < ke.length; l++) {
        var a = ke[l];
        a.fragmentInstance === this && a.observer === t ? t.unobserve(a.instance) : ke[e++] = a;
      }
      ke.length = e;
    }
  };
  function T1(t, e) {
    return t.tag === 6 || (t = J(t), e.unobserve(t)), !1;
  }
  var ke = [], pr = !1;
  function z1(t, e, l) {
    ke.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), pr || (pr = !0, H1(function() {
      pr = !1;
      var a = ke;
      ke = [];
      for (var n = 0; n < a.length; n++) {
        var i = a[n];
        i.observer.unobserve(i.instance);
      }
    }));
  }
  Oe.prototype.getClientRects = function() {
    var t = [];
    return g(
      this._fragmentFiber.child,
      !1,
      E1,
      t,
      void 0,
      void 0
    ), t;
  };
  function E1(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      l.selectNodeContents(t), e.push.apply(e, l.getClientRects());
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
    var l = [];
    g(
      this._fragmentFiber.child,
      !1,
      br,
      l,
      void 0,
      void 0
    );
    var a = J(e);
    if (l.length === 0) {
      if (l = a, U(this._fragmentFiber)) {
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
        e != null && (l = e);
      }
      e = this._fragmentFiber;
      var n = a = l.compareDocumentPosition(t);
      return l === t ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = G(e)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (t = J(l).compareDocumentPosition(
        t
      ), n = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = J(l[0]), n = J(l[l.length - 1]);
    var i = U(this._fragmentFiber) ? e.parentElement : a;
    if (i == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = i.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, i = i.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var u = e.compareDocumentPosition(t), s = n.compareDocumentPosition(t), f = u & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return s = a && i && u & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, e = a && e === t || i && n === t || f || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && e === t || !i && n === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : u, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || j1(
      e,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function j1(t, e, l, a, n) {
    var i = ea(n);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (l = !!i)
        t: {
          for (; i !== null; ) {
            if (i.tag === 7 && (i === e || i.alternate === e)) {
              l = !0;
              break t;
            }
            i = i.return;
          }
          l = !1;
        }
      return l;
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
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!i) && !(e = i === l) && (e = Ht(
      l,
      i,
      jt
    ), e === null ? e = !1 : (g(
      e,
      !0,
      kt,
      i,
      l
    ), i = dt, dt = null, e = i !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!i) && !(e = i === a) && (e = Ht(
      a,
      i,
      jt
    ), e === null ? e = !1 : (g(
      e,
      !0,
      Ot,
      i,
      a
    ), i = dt, ht = dt = null, e = i !== null)), e) : !1;
  }
  function X0(t, e) {
    var l = t.ownerDocument.createRange();
    l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(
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
      br,
      e,
      void 0,
      void 0
    );
    var l = t !== !1;
    if (e.length === 0) {
      var a = G(
        this._fragmentFiber
      );
      if (a = l ? a[1] || a[0] || j(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        t = J(a), X0(t, l);
        return;
      }
      if (a = J(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          l = "host" in a ? a.host : null, l !== null && l.scrollIntoView(t);
          return;
        }
        a.scrollIntoView(t);
      }
    }
    for (a = l ? e.length - 1 : 0; a !== (l ? -1 : e.length); ) {
      var n = e[a];
      n.tag === 6 ? (n = J(n), X0(n, l)) : J(n).scrollIntoView(t), a += l ? -1 : 1;
    }
  };
  function C1(t, e) {
    return t = J(t), Z0(t, e), !1;
  }
  function Z0(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function k0(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        t.addEventListener(
          n.type,
          n.attachedListener,
          sn(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(i) {
      for (var u = 0, s = 0; s < ke.length; s++) {
        var f = ke[s];
        (f.fragmentInstance !== e || f.observer !== i || f.instance !== t) && (ke[u++] = f);
      }
      ke.length = u, i.observe(t);
    }), Z0(t, e));
  }
  function A1(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        t.removeEventListener(
          n.type,
          n.attachedListener,
          sn(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(i) {
      typeof i.rootMargin == "string" ? z1(
        e,
        i,
        t
      ) : i.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function xr(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          xr(l), Si(l);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(l);
    }
  }
  function O1(t, e, l, a) {
    for (; t.nodeType === 1; ) {
      var n = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (a) {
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
  function M1(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = Ve(t.nextSibling), t === null)) return null;
    return t;
  }
  function K0(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Ve(t.nextSibling), t === null)) return null;
    return t;
  }
  function wr(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Sr(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function D1(t, e) {
    var l = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || l.readyState !== "loading")
      e();
    else {
      var a = function() {
        e(), l.removeEventListener("DOMContentLoaded", a);
      };
      l.addEventListener("DOMContentLoaded", a), t._reactRetry = a;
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
  var Nr = null;
  function J0(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "/$" || l === "/&") {
          if (e === 0)
            return Ve(t.nextSibling);
          e--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function $0(t) {
    t = t.previousSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (e === 0) return t;
          e--;
        } else l !== "/$" && l !== "/&" || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function R1(t, e) {
    function l() {
      a = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var a = !1;
    try {
      t.ownerDocument.addEventListener("focus", l, !0), (t.focus || HTMLElement.prototype.focus).call(t, e);
    } finally {
      t.ownerDocument.removeEventListener("focus", l, !0);
    }
    return a;
  }
  function H1(t) {
    H0(function() {
      H0(function(e) {
        return t(e);
      });
    });
  }
  function F0(t, e, l) {
    switch (e = li(l), t) {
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
  function W0(t, e, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && zt(t, e, a, null, o1, n);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === $e && (t.onclick = null), Si(t);
  }
  function _r(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Si(t);
  }
  var Ye = /* @__PURE__ */ new Map(), I0 = /* @__PURE__ */ new Set();
  function ai(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Nl = W.d;
  W.d = {
    f: U1,
    r: B1,
    D: q1,
    C: V1,
    L: Y1,
    m: L1,
    X: Q1,
    S: G1,
    M: X1
  };
  function U1() {
    var t = Nl.f(), e = Tu();
    return t || e;
  }
  function B1(t) {
    var e = za(t);
    e !== null && e.tag === 5 && e.type === "form" ? td(e) : Nl.r(t);
  }
  var rn = typeof document > "u" ? null : document;
  function P0(t, e, l) {
    var a = rn;
    if (a && typeof e == "string" && e) {
      var n = Me(e);
      n = 'link[rel="' + t + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), I0.has(n) || (I0.add(n), t = { rel: t, crossOrigin: l, href: e }, a.querySelector(n) === null && (e = a.createElement("link"), ie(e, "link", t), Jt(e), a.head.appendChild(e)));
    }
  }
  function q1(t) {
    Nl.D(t), P0("dns-prefetch", t, null);
  }
  function V1(t, e) {
    Nl.C(t, e), P0("preconnect", t, e);
  }
  function Y1(t, e, l) {
    Nl.L(t, e, l);
    var a = rn;
    if (a && t && e) {
      var n = 'link[rel="preload"][as="' + Me(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + Me(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + Me(
        l.imageSizes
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
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), Ye.set(i, t), a.querySelector(n) !== null || e === "style" && a.querySelector(ni(i)) || e === "script" && a.querySelector(ii(i))))) {
        var u = a.createElement("link");
        ie(u, "link", t), e === "style" && (u[wi] = !0, u.onload = u.onerror = function() {
          oo(u);
        }), Jt(u), a.head.appendChild(u);
      }
    }
  }
  function L1(t, e) {
    Nl.m(t, e);
    var l = rn;
    if (l && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", n = 'link[rel="modulepreload"][as="' + Me(a) + '"][href="' + Me(t) + '"]', i = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = fn(t);
      }
      if (!Ye.has(i) && (t = F({ rel: "modulepreload", href: t }, e), Ye.set(i, t), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(ii(i)))
              return;
        }
        a = l.createElement("link"), ie(a, "link", t), Jt(a), l.head.appendChild(a);
      }
    }
  }
  function G1(t, e, l) {
    Nl.S(t, e, l);
    var a = rn;
    if (a && t) {
      var n = Ea(a).hoistableStyles, i = on(t);
      e = e || "default";
      var u = n.get(i);
      if (!u) {
        var s = { loading: 0, preload: null };
        if (u = a.querySelector(
          ni(i)
        ))
          s.loading = 5;
        else {
          t = F(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = Ye.get(i)) && Tr(t, l);
          var f = u = a.createElement("link");
          Jt(f), ie(f, "link", t), f._p = new Promise(function(p, S) {
            f.onload = p, f.onerror = S;
          }), f.addEventListener("load", function() {
            s.loading |= 1;
          }), f.addEventListener("error", function() {
            s.loading |= 2;
          }), s.loading |= 4, Mu(u, e, a);
        }
        u = {
          type: "stylesheet",
          instance: u,
          count: 1,
          state: s
        }, n.set(i, u);
      }
    }
  }
  function Q1(t, e) {
    Nl.X(t, e);
    var l = rn;
    if (l && t) {
      var a = Ea(l).hoistableScripts, n = fn(t), i = a.get(n);
      i || (i = l.querySelector(ii(n)), i || (t = F({ src: t, async: !0 }, e), (e = Ye.get(n)) && zr(t, e), i = l.createElement("script"), Jt(i), ie(i, "link", t), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(n, i));
    }
  }
  function X1(t, e) {
    Nl.M(t, e);
    var l = rn;
    if (l && t) {
      var a = Ea(l).hoistableScripts, n = fn(t), i = a.get(n);
      i || (i = l.querySelector(ii(n)), i || (t = F({ src: t, async: !0, type: "module" }, e), (e = Ye.get(n)) && zr(t, e), i = l.createElement("script"), Jt(i), ie(i, "link", t), l.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(n, i));
    }
  }
  function tm(t, e, l, a) {
    var n = (n = _l.current) ? ai(n) : null;
    if (!n) throw Error(o(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = on(l.href), e = Ea(
          n
        ).hoistableStyles, a = e.get(l), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          t = on(l.href);
          var i = Ea(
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
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Ye.set(t, i)), Z1(
            n,
            t,
            i,
            u.state
          ))), e && a === null)
            throw Error(o(528, ""));
          return u;
        }
        if (e && a !== null)
          throw Error(o(529, ""));
        return null;
      case "script":
        return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (l = fn(l), e = Ea(
          n
        ).hoistableScripts, a = e.get(l), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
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
  function Z1(t, e, l, a) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[wi] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[wi] = !0, e.onload = e.onerror = oo.bind(null, e), ie(e, "link", l), Jt(e), t.head.appendChild(e);
    a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function fn(t) {
    return '[src="' + Me(t) + '"]';
  }
  function ii(t) {
    return "script[async]" + t;
  }
  function lm(t, e, l) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + Me(l.href) + '"]'
          );
          if (a)
            return e.instance = a, Jt(a), a;
          var n = F({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), Jt(a), ie(a, "style", n), Mu(a, l.precedence, t), e.instance = a;
        case "stylesheet":
          n = on(l.href);
          var i = t.querySelector(
            ni(n)
          );
          if (i)
            return e.state.loading |= 4, e.instance = i, Jt(i), i;
          a = em(l), (n = Ye.get(n)) && Tr(a, n), i = (t.ownerDocument || t).createElement("link"), Jt(i);
          var u = i;
          return u._p = new Promise(function(s, f) {
            u.onload = s, u.onerror = f;
          }), ie(i, "link", a), e.state.loading |= 4, Mu(i, l.precedence, t), e.instance = i;
        case "script":
          return i = fn(l.src), (n = t.querySelector(
            ii(i)
          )) ? (e.instance = n, Jt(n), n) : (a = l, (n = Ye.get(i)) && (a = F({}, l), zr(a, n)), t = t.ownerDocument || t, n = t.createElement("script"), Jt(n), ie(n, "link", a), t.head.appendChild(n), e.instance = n);
        case "void":
          return null;
        default:
          throw Error(o(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, Mu(a, l.precedence, t));
    return e.instance;
  }
  function Mu(t, e, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, i = n, u = 0; u < a.length; u++) {
      var s = a[u];
      if (s.dataset.precedence === e) i = s;
      else if (i !== n) break;
    }
    i ? i.parentNode.insertBefore(t, i.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild));
  }
  function Tr(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function zr(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var Du = null;
  function am(t, e, l) {
    if (Du === null) {
      var a = /* @__PURE__ */ new Map(), n = Du = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = Du, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(t)) return a;
    for (a.set(t, null), l = l.getElementsByTagName(t), n = 0; n < l.length; n++) {
      var i = l[n];
      if (!(i[xn] || i[te] || t === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
        var u = i.getAttribute(e) || "";
        u = t + u;
        var s = a.get(u);
        s ? s.push(i) : a.set(u, [i]);
      }
    }
    return a;
  }
  function Er(t, e, l) {
    t = t.ownerDocument || t, t.head.insertBefore(
      l,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function k1(t, e, l) {
    if (l === 1 || e.itemProp != null) return !1;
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
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += um(e), t.suspenseyImages.push(e)), t = $1.bind(t), e.decode().then(t, t));
  }
  function K1(t, e, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = on(a.href), i = e.querySelector(
          ni(n)
        );
        if (i) {
          e = i._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = ui.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = i, Jt(i);
          return;
        }
        i = e.ownerDocument || e, a = em(a), (n = Ye.get(n)) && Tr(a, n), i = i.createElement("link"), Jt(i);
        var u = i;
        u._p = new Promise(function(s, f) {
          u.onload = s, u.onerror = f;
        }), ie(i, "link", a), l.instance = i;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = ui.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var Ru = 0;
  function J1(t, e) {
    return t.stylesheets && t.count === 0 && Uu(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (t.stylesheets && Uu(t, t.stylesheets), t.unsuspend) {
          var i = t.unsuspend;
          t.unsuspend = null, i();
        }
      }, 6e4 + e);
      0 < t.imgBytes && Ru === 0 && (Ru = 62500 * d1());
      var n = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Uu(t, t.stylesheets), t.unsuspend)) {
            var i = t.unsuspend;
            t.unsuspend = null, i();
          }
        },
        (t.imgBytes > Ru ? 50 : 800) + e
      );
      return t.unsuspend = l, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function sm(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Uu(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function ui() {
    this.count--, sm(this);
  }
  function $1() {
    this.imgCount--, sm(this);
  }
  var Hu = null;
  function Uu(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Hu = /* @__PURE__ */ new Map(), e.forEach(F1, t), Hu = null, ui.call(t));
  }
  function F1(t, e) {
    if (!(e.state.loading & 4)) {
      var l = Hu.get(t);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), Hu.set(t, l);
        for (var n = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), i = 0; i < n.length; i++) {
          var u = n[i];
          (u.nodeName === "LINK" || u.getAttribute("media") !== "not all") && (l.set(u.dataset.precedence, u), a = u);
        }
        a && l.set(null, a);
      }
      n = e.instance, u = n.getAttribute("data-precedence"), i = l.get(u) || a, i === a && l.set(null, n), l.set(u, n), this.count++, a = ui.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), i ? i.parentNode.insertBefore(n, i.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(n, t.firstChild)), e.state.loading |= 4;
    }
  }
  var dn = {
    $$typeof: nt,
    Provider: null,
    Consumer: null,
    _currentValue: sl,
    _currentValue2: sl,
    _threadCount: 0
  };
  function W1(t, e, l, a, n, i, u, s, f) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = cc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = cc(0), this.hiddenUpdates = cc(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = i, this.onRecoverableError = u, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = f, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function rm(t, e, l, a, n, i, u, s, f, p, S, E) {
    return t = new W1(
      t,
      e,
      l,
      u,
      f,
      p,
      S,
      E,
      s
    ), e = 1, i === !0 && (e |= 24), i = ge(3, null, null, e), t.current = i, i.stateNode = t, e = Gc(), e.refCount++, t.pooledCache = e, e.refCount++, i.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: e
    }, kc(i), t;
  }
  function om(t) {
    return t ? (t = Ba, t) : Ba;
  }
  function fm(t, e, l, a, n, i) {
    n = om(n), a.context === null ? a.context = n : a.pendingContext = n, a = Hl(e), a.payload = { element: l }, i = i === void 0 ? null : i, i !== null && (a.callback = i), l = Ul(t, a, e), l !== null && (pe(l, t, e), Bn(l, t, e));
  }
  function dm(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function jr(t, e) {
    dm(t, e), (t = t.alternate) && dm(t, e);
  }
  function mm(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = ia(t, 67108864);
      e !== null && pe(e, t, 67108864), jr(t, 67108864);
    }
  }
  function hm(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Ae();
      e = sc(e);
      var l = ia(t, e);
      l !== null && pe(l, t, e), jr(t, e);
    }
  }
  var mn = !0;
  function I1(t, e, l, a) {
    var n = Y.T;
    Y.T = null;
    var i = W.p;
    try {
      W.p = 2, Cr(t, e, l, a);
    } finally {
      W.p = i, Y.T = n;
    }
  }
  function P1(t, e, l, a) {
    var n = Y.T;
    Y.T = null;
    var i = W.p;
    try {
      W.p = 8, Cr(t, e, l, a);
    } finally {
      W.p = i, Y.T = n;
    }
  }
  function Cr(t, e, l, a) {
    if (mn) {
      var n = Ar(a);
      if (n === null)
        or(
          t,
          e,
          a,
          Bu,
          l
        ), vm(t, a);
      else if (ev(
        n,
        t,
        e,
        l,
        a
      ))
        a.stopPropagation();
      else if (vm(t, a), e & 4 && -1 < tv.indexOf(t)) {
        for (; n !== null; ) {
          var i = za(n);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var u = ta(i.pendingLanes);
                  if (u !== 0) {
                    var s = i;
                    for (s.pendingLanes |= 2, s.entangledLanes |= 2; u; ) {
                      var f = 1 << 31 - Ne(u);
                      s.entanglements[1] |= f, u &= ~f;
                    }
                    il(i), (wt & 6) === 0 && (Su = we() + 500, Pn(0));
                  }
                }
                break;
              case 31:
              case 13:
                s = ia(i, 2), s !== null && pe(s, i, 2), Tu(), jr(i, 2);
            }
          if (i = Ar(a), i === null && or(
            t,
            e,
            a,
            Bu,
            l
          ), i === n) break;
          n = i;
        }
        n !== null && a.stopPropagation();
      } else
        or(
          t,
          e,
          a,
          null,
          l
        );
    }
  }
  function Ar(t) {
    return t = gc(t), Or(t);
  }
  var Bu = null;
  function Or(t) {
    if (Bu = null, t = ea(t), t !== null) {
      var e = _(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = A(e), t !== null) return t;
          t = null;
        } else if (l === 31) {
          if (t = R(e), t !== null) return t;
          t = null;
        } else if (l === 3) {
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
          case Ir:
            return 2;
          case Pr:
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
  var Mr = !1, Jl = null, $l = null, Fl = null, ci = /* @__PURE__ */ new Map(), si = /* @__PURE__ */ new Map(), Wl = [], tv = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function vm(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        Jl = null;
        break;
      case "dragenter":
      case "dragleave":
        $l = null;
        break;
      case "mouseover":
      case "mouseout":
        Fl = null;
        break;
      case "pointerover":
      case "pointerout":
        ci.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        si.delete(e.pointerId);
    }
  }
  function ri(t, e, l, a, n, i) {
    return t === null || t.nativeEvent !== i ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: i,
      targetContainers: [n]
    }, e !== null && (e = za(e), e !== null && mm(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, n !== null && e.indexOf(n) === -1 && e.push(n), t);
  }
  function ev(t, e, l, a, n) {
    switch (e) {
      case "focusin":
        return Jl = ri(
          Jl,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return $l = ri(
          $l,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return Fl = ri(
          Fl,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var i = n.pointerId;
        return ci.set(
          i,
          ri(
            ci.get(i) || null,
            t,
            e,
            l,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return i = n.pointerId, si.set(
          i,
          ri(
            si.get(i) || null,
            t,
            e,
            l,
            a,
            n
          )
        ), !0;
    }
    return !1;
  }
  function ym(t) {
    var e = ea(t.target);
    if (e !== null) {
      var l = _(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = A(l), e !== null) {
            t.blockedOn = e, co(t.priority, function() {
              hm(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = R(l), e !== null) {
            t.blockedOn = e, co(t.priority, function() {
              hm(l);
            });
            return;
          }
        } else if (e === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function qu(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var l = Ar(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        hc = a, l.target.dispatchEvent(a), hc = null;
      } else
        return e = za(l), e !== null && mm(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function bm(t, e, l) {
    qu(t) && l.delete(e);
  }
  function lv() {
    Mr = !1, Jl !== null && qu(Jl) && (Jl = null), $l !== null && qu($l) && ($l = null), Fl !== null && qu(Fl) && (Fl = null), ci.forEach(bm), si.forEach(bm);
  }
  function Vu(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Mr || (Mr = !0, r.unstable_scheduleCallback(
      r.unstable_NormalPriority,
      lv
    )));
  }
  var Yu = null;
  function pm(t) {
    Yu !== t && (Yu = t, r.unstable_scheduleCallback(
      r.unstable_NormalPriority,
      function() {
        Yu === t && (Yu = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], a = t[e + 1], n = t[e + 2];
          if (typeof a != "function") {
            if (Or(a || l) === null)
              continue;
            break;
          }
          var i = za(l);
          i !== null && (t.splice(e, 3), e -= 3, ms(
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
  function hn(t) {
    function e(f) {
      return Vu(f, t);
    }
    Jl !== null && Vu(Jl, t), $l !== null && Vu($l, t), Fl !== null && Vu(Fl, t), ci.forEach(e), si.forEach(e);
    for (var l = 0; l < Wl.length; l++) {
      var a = Wl[l];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < Wl.length && (l = Wl[0], l.blockedOn === null); )
      ym(l), l.blockedOn === null && Wl.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], i = l[a + 1], u = n[he] || null;
        if (typeof i == "function")
          u || pm(l);
        else if (u) {
          var s = null;
          if (i && i.hasAttribute("formAction")) {
            if (n = i, u = i[he] || null)
              s = u.formAction;
            else if (Or(n) !== null) continue;
          } else s = u.action;
          typeof s == "function" ? l[a + 1] = s : (l.splice(a, 3), a -= 3), pm(l);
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
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(l, 100), function() {
        a = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), n !== null && (n(), n = null);
      };
    }
  }
  function Dr(t) {
    this._internalRoot = t;
  }
  Lu.prototype.render = Dr.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(o(409));
    var l = e.current, a = Ae();
    fm(l, a, t, e, null, null);
  }, Lu.prototype.unmount = Dr.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      fm(t.current, 2, null, t, null, null), Tu(), e[Ta] = null;
    }
  };
  function Lu(t) {
    this._internalRoot = t;
  }
  Lu.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = uo();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < Wl.length && e !== 0 && e < Wl[l].priority; l++) ;
      Wl.splice(l, 0, t), l === 0 && ym(t);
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
  var av = {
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
          av
        ), Se = Gu;
      } catch {
      }
  }
  return fi.createRoot = function(t, e) {
    if (!N(t)) throw Error(o(299));
    var l = !1, a = "", n = od, i = fd, u = dd;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (u = e.onRecoverableError)), e = rm(
      t,
      1,
      !1,
      null,
      null,
      l,
      a,
      null,
      n,
      i,
      u,
      xm
    ), t[Ta] = e.current, rr(t), new Dr(e);
  }, fi.hydrateRoot = function(t, e, l) {
    if (!N(t)) throw Error(o(299));
    var a = !1, n = "", i = od, u = fd, s = dd, f = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (i = l.onUncaughtError), l.onCaughtError !== void 0 && (u = l.onCaughtError), l.onRecoverableError !== void 0 && (s = l.onRecoverableError), l.formState !== void 0 && (f = l.formState)), e = rm(
      t,
      1,
      !0,
      e,
      l ?? null,
      a,
      n,
      f,
      i,
      u,
      s,
      xm
    ), e.context = om(null), l = e.current, a = Ae(), a = sc(a), n = Hl(a), n.callback = null, Ul(l, n, a), l = a, e.current.lanes = l, pn(e, l), il(e), t[Ta] = e.current, rr(t), new Lu(e);
  }, fi.version = "19.3.1", fi;
}
var Om;
function mv() {
  if (Om) return Hr.exports;
  Om = 1;
  function r() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r);
      } catch (m) {
        console.error(m);
      }
  }
  return r(), Hr.exports = dv(), Hr.exports;
}
var hv = mv(), X = Xr();
const Zu = /* @__PURE__ */ iv(X), Qm = X.createContext(null);
function gv() {
  return X.useContext(Qm) ?? void 0;
}
const vv = ({ container: r, children: m }) => /* @__PURE__ */ c.jsx(Qm.Provider, { value: r, children: m });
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
function bv(r) {
  const m = new CSSStyleSheet();
  try {
    m.replaceSync(r);
  } catch (d) {
    console.warn("[HassBridge] Failed to construct CSSStyleSheet synchronously:", d);
  }
  return m;
}
function pv(r, m, d) {
  if ("adoptedStyleSheets" in r && Array.isArray(r.adoptedStyleSheets))
    r.adoptedStyleSheets = [...r.adoptedStyleSheets, m];
  else {
    const o = document.createElement("style");
    o.textContent = d, r.appendChild(o);
  }
}
function Xm(r) {
  const { component: m, styles: d, onHassChange: o, cardSize: N = 4, getStubConfig: _ } = r, A = bv(d);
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
const Mm = (r) => {
  let m;
  const d = /* @__PURE__ */ new Set(), o = (C, T) => {
    const g = typeof C == "function" ? C(m) : C;
    if (!Object.is(g, m)) {
      const j = m;
      m = T ?? (typeof g != "object" || g === null) ? g : Object.assign({}, m, g), d.forEach((U) => U(m, j));
    }
  }, N = () => m, R = { setState: o, getState: N, getInitialState: () => O, subscribe: (C) => (d.add(C), () => d.delete(C)) }, O = m = r(o, N, R);
  return R;
}, xv = ((r) => r ? Mm(r) : Mm), wv = (r) => r;
function Sv(r, m = wv) {
  const d = Zu.useSyncExternalStore(
    r.subscribe,
    Zu.useCallback(() => m(r.getState()), [r, m]),
    () => m(r.getInitialState())
  );
  return Zu.useDebugValue(d), d;
}
const Dm = (r) => {
  const m = xv(r), d = (o) => Sv(m, o);
  return Object.assign(d, m), d;
}, Nv = ((r) => r ? Dm(r) : Dm);
async function ul(r, m) {
  if (!r?.connection) return null;
  try {
    return await r.connection.sendMessagePromise(m);
  } catch (d) {
    return console.error(`WebSocket RPC failed [${m.type}]:`, d), null;
  }
}
function Qu(r, m, d) {
  const o = { ...m }, N = { ...d };
  for (const _ of r)
    o[_.node_id] || (o[_.node_id] = _.brand), N[_.node_id] || (N[_.node_id] = _.latest_version || _.installed_version);
  return { brands: o, versions: N };
}
const se = Nv((r, m) => ({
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
    r({ hass: d });
  },
  setSearchQuery: (d) => r({ searchQuery: d }),
  setFilterStatus: (d) => r({ filterStatus: d }),
  toggleAccordion: (d) => {
    const { expandedNodes: o, fleetNodes: N, probeNode: _ } = m(), A = new Set(o);
    if (A.has(d))
      A.delete(d);
    else {
      A.add(d);
      const R = N.find((O) => O.node_id === d);
      R && _(R.entry_id);
    }
    r({ expandedNodes: A });
  },
  expandAll: () => {
    const { fleetNodes: d } = m();
    r({ expandedNodes: new Set(d.map((o) => o.node_id)) });
  },
  collapseAll: () => {
    r({ expandedNodes: /* @__PURE__ */ new Set() });
  },
  setActiveModal: (d, o = null) => {
    r({ activeModal: { type: d, node: o } });
  },
  setSelectedBrand: (d, o) => {
    r((N) => ({
      selectedBrands: { ...N.selectedBrands, [d]: o }
    }));
  },
  setSelectedVersion: (d, o) => {
    r((N) => ({
      selectedVersions: { ...N.selectedVersions, [d]: o }
    }));
  },
  subscribeFleet: async () => {
    const { hass: d, fetchFleet: o } = m();
    if (!d?.connection) return () => {
    };
    r({ isLoading: !0 });
    try {
      return await d.connection.subscribeMessage(
        (_) => {
          if (_ && typeof _ == "object" && "event" in _) {
            const C = _.event, T = _.data;
            if (C === "snapshot") {
              const g = T?.managed_nodes || _.managed_nodes || [], j = T?.unmanaged_candidates || _.unmanaged_candidates || [], U = T?.summary || _.summary || null;
              r((G) => {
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
              r((g) => ({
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
              r((g) => ({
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
              r((j) => {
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
              r((g) => ({
                fleetNodes: g.fleetNodes.filter(
                  (j) => j.node_id !== T.node_id && j.entry_id !== T.entry_id
                )
              }));
              return;
            }
            if (C === "node_updated" && T?.node) {
              const g = T.node;
              r((j) => ({
                fleetNodes: j.fleetNodes.map(
                  (U) => U.node_id === g.node_id ? g : U
                )
              }));
              return;
            }
            if (C === "candidates_updated" && T) {
              r({ unmanagedCandidates: T.candidates || [] });
              return;
            }
          }
          const A = _?.managed_nodes || [], R = _?.unmanaged_candidates || [], O = _?.summary || null;
          r((C) => {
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
    d || r({ isLoading: !0 });
    const N = await ul(o, {
      type: "linkerlabs/fleet/get_devices"
    });
    if (!N) {
      r({ isLoading: !1 });
      return;
    }
    const _ = N.managed_nodes || [], A = N.unmanaged_candidates || [], R = N.summary || null;
    r((O) => {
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
    r({ isRefreshing: !0 }), await ul(m().hass, { type: "linkerlabs/fleet/refresh" }), r({ isRefreshing: !1 });
  },
  probeNode: async (d) => {
    const o = { type: "linkerlabs/fleet/probe_node" };
    d && (o.entry_id = d), await ul(m().hass, o);
  },
  flashNode: async (d) => {
    const { hass: o, selectedBrands: N, selectedVersions: _ } = m();
    if (!o?.connection) return;
    const A = N[d.node_id] || d.brand, R = _[d.node_id] || d.latest_version;
    r((O) => ({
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
      r((T) => ({
        errors: { ...T.errors, [d.node_id]: C }
      }));
    } finally {
      r((O) => ({
        submitting: { ...O.submitting, [d.node_id]: !1 }
      }));
    }
  },
  flashEntity: async (d, o, N) => {
    const { hass: _ } = m();
    if (_) {
      r((A) => ({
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
        r((O) => ({
          errors: { ...O.errors, [d]: R }
        }));
      } finally {
        r((A) => ({
          submitting: { ...A.submitting, [d]: !1 }
        }));
      }
    }
  },
  restartNode: async (d) => (await ul(m().hass, {
    type: "linkerlabs/fleet/restart_node",
    entry_id: d
  }))?.success ?? !1,
  rollbackNode: async (d) => (await ul(m().hass, {
    type: "linkerlabs/fleet/rollback_node",
    entry_id: d
  }))?.success ?? !1,
  cancelFlash: async (d) => (await ul(m().hass, {
    type: "linkerlabs/fleet/cancel_flash",
    entry_id: d
  }))?.success ?? !1,
  adoptCandidate: async (d) => (await ul(m().hass, {
    type: "linkerlabs/fleet/adopt_node",
    candidate_id: d
  }))?.success ?? !1,
  batchFlash: async (d, o, N) => {
    const _ = { type: "linkerlabs/fleet/batch_flash" };
    d && (_.target_version = d), o && (_.target_brand = o), N && N.length > 0 && (_.node_ids = N), await ul(m().hass, _);
  },
  getReleaseNotes: async (d) => {
    const { hass: o, changelogCache: N } = m(), _ = d || "latest";
    if (N[_])
      return N[_];
    const A = { type: "linkerlabs/fleet/get_release_notes" };
    d && (A.version = d);
    const R = await ul(o, A);
    return R?.release_notes && r((O) => ({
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
  sendTerminalData: async (d, o) => (await ul(m().hass, {
    type: "linkerlabs/terminal/send",
    entry_id: d,
    data: o
  }))?.success ?? !1
}));
function Zm(r) {
  var m, d, o = "";
  if (typeof r == "string" || typeof r == "number") o += r;
  else if (typeof r == "object") if (Array.isArray(r)) {
    var N = r.length;
    for (m = 0; m < N; m++) r[m] && (d = Zm(r[m])) && (o && (o += " "), o += d);
  } else for (d in r) r[d] && (o && (o += " "), o += d);
  return o;
}
function km() {
  for (var r, m, d = 0, o = "", N = arguments.length; d < N; d++) (r = arguments[d]) && (m = Zm(r)) && (o && (o += " "), o += m);
  return o;
}
const Rm = (r) => typeof r == "boolean" ? `${r}` : r === 0 ? "0" : r, Hm = km, Km = (r, m) => (d) => {
  var o;
  if (m?.variants == null) return Hm(r, d?.class, d?.className);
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
  return Hm(r, A, O, d?.class, d?.className);
};
function me(...r) {
  return km(r);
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
  ({ className: r, variant: m, size: d, ...o }, N) => /* @__PURE__ */ c.jsx(
    "button",
    {
      className: me(_v({ variant: m, size: d, className: r })),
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
const Tv = (r) => r.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Jm = (...r) => r.filter((m, d, o) => !!m && m.trim() !== "" && o.indexOf(m) === d).join(" ").trim();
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
    color: r = "currentColor",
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
      stroke: r,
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
const vt = (r, m) => {
  const d = X.forwardRef(
    ({ className: o, ...N }, _) => X.createElement(Ev, {
      ref: _,
      iconNode: m,
      className: Jm(`lucide-${Tv(r)}`, o),
      ...N
    })
  );
  return d.displayName = `${r}`, d;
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
const Uv = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], Zr = vt("ChevronDown", Uv);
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
const ly = [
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
], Wm = vt("Layers", ly);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ay = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]], gn = vt("LoaderCircle", ay);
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
], kr = vt("RotateCcw", cy);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const sy = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
], ry = vt("Search", sy);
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
], Yr = vt("Terminal", hy);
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
], th = vt("Zap", _y), Ty = ({ candidates: r }) => {
  const m = se((R) => R.adoptCandidate), [d, o] = X.useState(null), [N, _] = X.useState(/* @__PURE__ */ new Set());
  if (!r || r.length === 0) return null;
  const A = async (R) => {
    o(R.entry_id);
    try {
      await m(R.entry_id) && _((C) => /* @__PURE__ */ new Set([...C, R.entry_id]));
    } finally {
      o(null);
    }
  };
  return /* @__PURE__ */ c.jsx("div", { className: "mb-6 space-y-2", children: r.map((R) => {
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
function zy(r) {
  if (r == null || r === "") return "N/A";
  const m = typeof r == "number" ? r : parseInt(String(r), 10);
  if (isNaN(m)) return String(r);
  const d = Math.floor(m / 3600), o = Math.floor(m % 3600 / 60);
  return d > 24 ? `${Math.floor(d / 24)}d ${d % 24}h` : `${d}h ${o}m`;
}
function Ey(r) {
  return {
    mitsubishi: "Mitsubishi Electric (CN105)",
    daikin: "Daikin (S21)",
    midea: "Midea / Carrier / Pioneer",
    panasonic: "Panasonic (CZ-TACG1)",
    hisense: "Hisense (UART)"
  }[r.toLowerCase()] || r.toUpperCase();
}
function jy(r) {
  if (r == null || r === "")
    return { bars: 0, label: "Unknown", raw: "N/A", color: "text-slate-500" };
  const m = String(r), d = typeof r == "number" ? r : parseInt(m, 10);
  return isNaN(d) ? { bars: 0, label: m, raw: m, color: "text-slate-500" } : d >= -60 ? { bars: 4, label: `${d} dBm (Excellent)`, raw: `${d} dBm`, color: "text-emerald-400" } : d >= -70 ? { bars: 3, label: `${d} dBm (Good)`, raw: `${d} dBm`, color: "text-emerald-400" } : d >= -80 ? { bars: 2, label: `${d} dBm (Fair)`, raw: `${d} dBm`, color: "text-amber-400" } : { bars: 1, label: `${d} dBm (Weak)`, raw: `${d} dBm`, color: "text-rose-400" };
}
function Cy(r) {
  if (r == null || r === "")
    return { status: "normal", label: "N/A", volts: null, badgeClass: "text-slate-400" };
  const m = typeof r == "number" ? r : parseFloat(String(r));
  return isNaN(m) ? { status: "normal", label: String(r), volts: null, badgeClass: "text-slate-400" } : m >= 3.15 && m <= 3.45 ? { status: "normal", label: `${m.toFixed(2)}V`, volts: m, badgeClass: "text-emerald-400" } : m >= 3 && m <= 3.6 ? { status: "warning", label: `${m.toFixed(2)}V (Marginal)`, volts: m, badgeClass: "text-amber-400" } : { status: "critical", label: `${m.toFixed(2)}V (Fault)`, volts: m, badgeClass: "text-rose-400 font-bold" };
}
const eh = X.forwardRef(
  ({ className: r, value: m = 0, ...d }, o) => /* @__PURE__ */ c.jsx(
    "div",
    {
      ref: o,
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": m,
      className: me(
        "relative h-2.5 w-full overflow-hidden rounded-full bg-slate-800/80 border border-slate-700/50",
        r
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
}), Vm = ({ value: r, onValueChange: m, disabled: d, children: o }) => {
  const [N, _] = X.useState(!1);
  return /* @__PURE__ */ c.jsx(
    di.Provider,
    {
      value: {
        value: r,
        onValueChange: m,
        open: N,
        setOpen: _,
        disabled: d
      },
      children: /* @__PURE__ */ c.jsx("div", { className: "relative w-full", children: o })
    }
  );
}, Ym = ({ placeholder: r }) => {
  const { value: m } = X.useContext(di);
  return /* @__PURE__ */ c.jsx("span", { className: "truncate block font-medium", children: m || r || "Select option..." });
}, Lr = X.forwardRef(({ className: r, children: m, ...d }, o) => {
  const { open: N, setOpen: _, disabled: A } = X.useContext(di);
  return /* @__PURE__ */ c.jsxs(
    "button",
    {
      ref: o,
      type: "button",
      disabled: A,
      onClick: () => !A && _(!N),
      className: me(
        "flex h-10 w-full items-center justify-between rounded-lg border border-ha-border bg-ha-card px-3.5 py-2 text-sm text-ha-text shadow-sm placeholder:text-ha-muted/60 focus:outline-none focus:ring-1 focus:ring-sky-500 disabled:cursor-not-allowed disabled:opacity-50",
        r
      ),
      ...d,
      children: [
        /* @__PURE__ */ c.jsx("div", { className: "flex-1 text-left truncate", children: m }),
        /* @__PURE__ */ c.jsx(
          Zr,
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
Lr.displayName = "SelectTrigger";
const Gr = X.forwardRef(({ className: r, children: m, ...d }, o) => {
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
        "absolute top-full left-0 mt-1.5 z-50 w-full min-w-[8rem] max-h-64 overflow-y-auto rounded-lg border border-ha-border bg-ha-card text-ha-text shadow-2xl p-1.5 animate-in fade-in zoom-in-95 duration-100",
        r
      ),
      ...d,
      children: m
    }
  ) : null;
});
Gr.displayName = "SelectContent";
const Ay = X.forwardRef(({ className: r, ...m }, d) => /* @__PURE__ */ c.jsx(
  "div",
  {
    ref: d,
    className: me(
      "px-3 py-1.5 text-xs font-semibold text-ha-muted",
      r
    ),
    ...m
  }
));
Ay.displayName = "SelectLabel";
const Qr = X.forwardRef(({ className: r, children: m, value: d, ...o }, N) => {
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
        r
      ),
      ...o,
      children: [
        /* @__PURE__ */ c.jsx("span", { className: "truncate", children: m }),
        O && /* @__PURE__ */ c.jsx("span", { className: "absolute right-2.5 flex h-4 w-4 items-center justify-center", children: /* @__PURE__ */ c.jsx(Ku, { className: "h-4 w-4 text-sky-400" }) })
      ]
    }
  );
});
Qr.displayName = "SelectItem";
const Oy = X.forwardRef(({ className: r, ...m }, d) => /* @__PURE__ */ c.jsx(
  "div",
  {
    ref: d,
    className: me("-mx-1 my-1 h-px bg-ha-border", r),
    ...m
  }
));
Oy.displayName = "SelectSeparator";
const lh = ({
  currentBrand: r,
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
  const ht = C.toLowerCase() === r.toLowerCase() && T.toLowerCase() === m.toLowerCase(), kt = o.length > 0 ? o : [r], Ot = N.length > 0 ? N : [m];
  return /* @__PURE__ */ c.jsxs("div", { className: "space-y-3.5 font-sans", children: [
    !dt && /* @__PURE__ */ c.jsxs("div", { className: "text-sm font-semibold text-ha-muted flex items-center gap-2 mb-1.5", children: [
      /* @__PURE__ */ c.jsx(ku, { className: "h-4 w-4 text-sky-400" }),
      /* @__PURE__ */ c.jsx("span", { children: "Firmware Lifecycle & Differential Flashing" })
    ] }),
    /* @__PURE__ */ c.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("label", { className: "text-xs font-semibold text-ha-muted mb-1.5 block", children: "HVAC Protocol Engine" }),
        /* @__PURE__ */ c.jsxs(
          Vm,
          {
            value: C,
            disabled: A || g,
            onValueChange: U,
            children: [
              /* @__PURE__ */ c.jsx(Lr, { children: /* @__PURE__ */ c.jsx(Ym, { placeholder: "Select HVAC brand" }) }),
              /* @__PURE__ */ c.jsx(Gr, { children: kt.map((jt) => /* @__PURE__ */ c.jsx(Qr, { value: jt, children: Ey(jt) }, jt)) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ c.jsxs("div", { children: [
        /* @__PURE__ */ c.jsx("label", { className: "text-xs font-semibold text-ha-muted mb-1.5 block", children: "Target Release" }),
        /* @__PURE__ */ c.jsxs(
          Vm,
          {
            value: T,
            disabled: A || g,
            onValueChange: G,
            children: [
              /* @__PURE__ */ c.jsx(Lr, { children: /* @__PURE__ */ c.jsx(Ym, { placeholder: "Select release" }) }),
              /* @__PURE__ */ c.jsx(Gr, { children: Ot.map((jt) => /* @__PURE__ */ c.jsxs(Qr, { value: jt, children: [
                jt,
                " ",
                jt === d ? "(Latest)" : ""
              ] }, jt)) })
            ]
          }
        )
      ] })
    ] }),
    A ? /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-ha-card border border-sky-500/30 p-3.5 space-y-2.5", children: [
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
      /* @__PURE__ */ c.jsx("span", { className: "text-xs font-mono text-ha-muted hidden sm:inline", children: "Port 3232 Direct LAN Push" })
    ] }),
    j && /* @__PURE__ */ c.jsxs("div", { className: "p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm flex items-center gap-2", children: [
      /* @__PURE__ */ c.jsx(Yv, { className: "h-4 w-4 shrink-0 text-rose-400" }),
      /* @__PURE__ */ c.jsx("span", { children: j })
    ] })
  ] });
};
function My(r, m) {
  const o = se((N) => N.hass);
  return X.useMemo(() => {
    const N = Object.values(r.diagnostics || {}), _ = (B) => {
      const ct = N.find(B);
      if (!ct) return null;
      const P = o?.states?.[ct.entity_id];
      return P && P.state !== "unavailable" && P.state !== "unknown" ? P.state : ct.state || null;
    }, A = _((B) => B.entity_id.includes("supply_voltage") || B.entity_id.includes("voltage")), O = _((B) => B.entity_id.includes("power_supply_fault")) === "on", C = Cy(A), T = _(
      (B) => B.entity_id.includes("bus_cable_disconnected") || B.entity_id.includes("silent")
    ), g = _((B) => B.entity_id.includes("bus_polarity")), j = _((B) => B.entity_id.includes("bus_protocol_port")) || "UART2 (CN105/S21)", U = T === "on", G = g === "on", ut = !U && !G, J = _((B) => B.entity_id.includes("reset_reason")) || "Power-on / Normal", dt = _((B) => B.entity_id.includes("boot_count")) || "1", ht = r.active_slot || "ota_0", kt = _((B) => B.entity_id.includes("outdoor_temperature")), Ot = _((B) => B.entity_id.includes("compressor_frequency")), jt = _((B) => B.entity_id.includes("wifi_signal") || B.entity_id.includes("wifi")), Ht = jy(jt), F = _((B) => B.entity_id.includes("uptime")), at = zy(F), Ct = [];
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
        uptime: at,
        host: r.host,
        port: r.ota_port
      },
      hasAlert: Ct.length > 0,
      alertMessages: Ct
    };
  }, [r, o]);
}
const Dy = ({
  node: r
}) => {
  const m = My(r), { voltage: d, bus: o, silicon: N, hvac: _, network: A, hasAlert: R, alertMessages: O } = m;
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
      /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx(Bm, { className: "h-3.5 w-3.5 text-sky-400" }),
          " LAN Socket"
        ] }),
        /* @__PURE__ */ c.jsxs("span", { className: "font-mono text-ha-text font-semibold text-sm mt-1 block truncate", children: [
          A.host,
          ":",
          A.port
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx(Wm, { className: "h-3.5 w-3.5 text-sky-400" }),
          " Boot Slot"
        ] }),
        /* @__PURE__ */ c.jsxs("span", { className: "font-mono text-sky-400 font-semibold text-sm mt-1 block", children: [
          N.activeSlot,
          " ",
          /* @__PURE__ */ c.jsx("span", { className: "text-xs text-ha-muted font-normal", children: "(Ping-Pong)" })
        ] })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx(
            th,
            {
              className: `h-3.5 w-3.5 ${d.isFault ? "text-rose-400" : "text-emerald-400"}`
            }
          ),
          " ",
          "3V3 Rail Voltage"
        ] }),
        /* @__PURE__ */ c.jsxs("span", { className: "font-mono text-ha-text font-semibold text-sm mt-1 flex items-center gap-2", children: [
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
      /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx(
            Rv,
            {
              className: `h-3.5 w-3.5 ${o.isHealthy ? "text-emerald-400" : "text-rose-400"}`
            }
          ),
          " ",
          "HVAC Bus Cable"
        ] }),
        /* @__PURE__ */ c.jsx("span", { className: "text-ha-text font-semibold text-sm mt-1 flex items-center gap-1", children: o.cableDisconnected ? /* @__PURE__ */ c.jsx("span", { className: "text-rose-400", children: "Disconnected" }) : o.polarityReversed ? /* @__PURE__ */ c.jsx("span", { className: "text-amber-400", children: "Polarity Inverted" }) : /* @__PURE__ */ c.jsxs("span", { className: "text-emerald-400 flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx(qm, { className: "h-3.5 w-3.5" }),
          o.port ? `Active (${o.port})` : "Active"
        ] }) })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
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
      /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx(Zv, { className: "h-3.5 w-3.5 text-ha-muted" }),
          " Uptime"
        ] }),
        /* @__PURE__ */ c.jsx("span", { className: "text-ha-text font-semibold text-sm mt-1 block truncate", children: A.uptime })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx(kr, { className: "h-3.5 w-3.5 text-ha-muted" }),
          " Reset Reason"
        ] }),
        /* @__PURE__ */ c.jsx("span", { className: "text-ha-text font-semibold text-sm mt-1 block truncate", children: N.resetReason })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx($m, { className: "h-3.5 w-3.5 text-ha-muted" }),
          " Boot Counter"
        ] }),
        /* @__PURE__ */ c.jsxs("span", { className: "font-mono text-ha-text font-semibold text-sm mt-1 block", children: [
          "#",
          N.bootCount
        ] })
      ] }),
      _.outdoorTemp && /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx(vy, { className: "h-3.5 w-3.5 text-sky-400" }),
          " Outdoor Temp"
        ] }),
        /* @__PURE__ */ c.jsx("span", { className: "font-mono text-ha-text font-semibold text-sm mt-1 block", children: _.outdoorTemp })
      ] }),
      _.compressorHz && /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx(Pv, { className: "h-3.5 w-3.5 text-amber-400" }),
          " Compressor"
        ] }),
        /* @__PURE__ */ c.jsx("span", { className: "font-mono text-ha-text font-semibold text-sm mt-1 block", children: _.compressorHz })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx(qm, { className: "h-3.5 w-3.5 text-emerald-400" }),
          " Factory Calibration"
        ] }),
        /* @__PURE__ */ c.jsx("span", { className: "font-mono text-emerald-400 font-semibold text-sm mt-1 block truncate", children: "0xf000 (Locked)" })
      ] }),
      /* @__PURE__ */ c.jsxs("div", { className: "rounded-lg bg-ha-card border border-ha-border p-3", children: [
        /* @__PURE__ */ c.jsxs("span", { className: "text-ha-muted text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ c.jsx(Bm, { className: "h-3.5 w-3.5 text-ha-muted" }),
          " Hardware MAC"
        ] }),
        /* @__PURE__ */ c.jsx("span", { className: "font-mono text-ha-text font-semibold text-sm mt-1 block truncate", children: r.mac })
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
function Ju({ className: r, variant: m, ...d }) {
  return /* @__PURE__ */ c.jsx("div", { className: me(Ry({ variant: m }), r), ...d });
}
const ah = ({ isOnline: r, className: m = "" }) => /* @__PURE__ */ c.jsx("div", { className: `relative flex items-center justify-center shrink-0 ${m}`, children: r ? /* @__PURE__ */ c.jsxs("span", { className: "relative flex h-2.5 w-2.5", children: [
  /* @__PURE__ */ c.jsx("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" }),
  /* @__PURE__ */ c.jsx("span", { className: "relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" })
] }) : /* @__PURE__ */ c.jsx("span", { className: "inline-flex rounded-full h-2.5 w-2.5 bg-rose-500" }) }), Hy = ({ isOnline: r, showLabel: m = !0, className: d = "" }) => /* @__PURE__ */ c.jsxs(
  "div",
  {
    className: `inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium border ${r ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400" : "border-rose-500/20 bg-rose-500/10 text-rose-400"} ${d}`,
    children: [
      /* @__PURE__ */ c.jsx(ah, { isOnline: r }),
      m && /* @__PURE__ */ c.jsx("span", { className: "font-sans text-[11px] font-medium", children: r ? "Online" : "Offline" })
    ]
  }
), nh = ({ brand: r, className: m = "" }) => /* @__PURE__ */ c.jsx(Ju, { variant: "brand", className: m, children: r.toUpperCase() }), ih = ({ version: r, hasUpdate: m = !1, className: d = "" }) => /* @__PURE__ */ c.jsxs(
  Ju,
  {
    variant: m ? "version" : "outline",
    className: `${m ? "border-amber-500/40 text-amber-300 font-semibold" : "border-slate-700/60 text-slate-300"} ${d}`,
    children: [
      m && /* @__PURE__ */ c.jsx(Im, { className: "h-2.5 w-2.5 mr-1 text-amber-400" }),
      "v",
      r,
      m && " (Update)"
    ]
  }
), uh = ({ slot: r, className: m = "" }) => /* @__PURE__ */ c.jsxs(Ju, { variant: "slot", className: m, children: [
  /* @__PURE__ */ c.jsx(Wm, { className: "h-2.5 w-2.5 mr-1" }),
  r
] }), Uy = ({ progress: r, className: m = "" }) => /* @__PURE__ */ c.jsx(
  Ju,
  {
    variant: "flashing",
    className: `flex items-center gap-1.5 animate-pulse ${m}`,
    children: /* @__PURE__ */ c.jsxs("span", { children: [
      "Flashing ",
      Math.round(r),
      "%"
    ] })
  }
), By = ({ rev: r, className: m = "" }) => /* @__PURE__ */ c.jsx(
  "span",
  {
    className: `text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700/60 ${m}`,
    children: r
  }
), qy = ({
  node: r,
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
  const T = se((G) => G.setActiveModal), g = se((G) => G.cancelFlash), j = r.is_online !== !1, U = !!r.latest_version && r.latest_version !== r.installed_version;
  return /* @__PURE__ */ c.jsxs(
    "div",
    {
      className: `rounded-xl border border-ha-border bg-ha-card shadow-sm transition-all mb-4 ${m ? "overflow-visible" : "overflow-hidden"}`,
      children: [
        /* @__PURE__ */ c.jsxs(
          "div",
          {
            onClick: () => A(r.node_id),
            className: "flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-4.5 cursor-pointer hover:bg-slate-800/30 transition-colors gap-3 select-none",
            children: [
              /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-3.5 min-w-0", children: [
                /* @__PURE__ */ c.jsx(
                  "div",
                  {
                    className: `p-2 rounded-lg border transition-transform duration-200 shrink-0 ${m ? "bg-slate-800 border-slate-700 rotate-180" : "bg-slate-900 border-ha-border"}`,
                    children: /* @__PURE__ */ c.jsx(Zr, { className: "h-4 w-4 text-ha-muted" })
                  }
                ),
                /* @__PURE__ */ c.jsx(ah, { isOnline: j }),
                /* @__PURE__ */ c.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ c.jsxs("div", { className: "text-base font-semibold text-ha-text flex items-center gap-2 truncate", children: [
                    /* @__PURE__ */ c.jsx("span", { className: "truncate", children: r.name || "OpenHVAC" }),
                    r.serial_number && /* @__PURE__ */ c.jsxs("span", { className: "font-mono text-sm text-ha-muted font-normal", children: [
                      "• SN: ",
                      r.serial_number
                    ] })
                  ] }),
                  /* @__PURE__ */ c.jsxs("div", { className: "flex flex-wrap items-center gap-2 text-sm text-ha-muted mt-0.5 font-mono", children: [
                    /* @__PURE__ */ c.jsx("span", { className: "text-ha-text font-sans", children: r.area || "Unassigned" }),
                    /* @__PURE__ */ c.jsx("span", { children: "•" }),
                    /* @__PURE__ */ c.jsxs(
                      "span",
                      {
                        className: j ? "text-ha-muted" : "text-rose-400 font-semibold",
                        children: [
                          r.host,
                          !j && " (Offline)"
                        ]
                      }
                    )
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ c.jsxs("div", { className: "flex flex-wrap items-center gap-2 sm:self-center self-start shrink-0", children: [
                r.ota_in_progress && /* @__PURE__ */ c.jsx(Uy, { progress: r.ota_progress }),
                /* @__PURE__ */ c.jsx(nh, { brand: r.brand }),
                /* @__PURE__ */ c.jsx(uh, { slot: r.active_slot }),
                /* @__PURE__ */ c.jsx(
                  ih,
                  {
                    version: r.installed_version,
                    hasUpdate: U
                  }
                )
              ] })
            ]
          }
        ),
        m && /* @__PURE__ */ c.jsxs("div", { className: "p-4 sm:p-5 pt-3 border-t border-ha-border bg-ha-bg/60 space-y-5 overflow-visible animate-in fade-in-50 duration-150", children: [
          /* @__PURE__ */ c.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2.5 pb-3 border-b border-ha-border", children: [
            /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2.5", children: [
              /* @__PURE__ */ c.jsxs(
                It,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (G) => {
                    G.stopPropagation(), T("restart", r);
                  },
                  className: "h-9 px-3 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 flex items-center gap-2",
                  children: [
                    /* @__PURE__ */ c.jsx(kr, { className: "h-4 w-4 text-amber-400" }),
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
                    G.stopPropagation(), T("rollback", r);
                  },
                  className: "h-9 px-3 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 flex items-center gap-2",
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
                    G.stopPropagation(), T("changelog", r);
                  },
                  className: "h-9 px-3 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 flex items-center gap-2",
                  children: [
                    /* @__PURE__ */ c.jsx(Fm, { className: "h-4 w-4 text-ha-muted" }),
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
                    G.stopPropagation(), T("terminal", r);
                  },
                  className: "h-9 px-3 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 flex items-center gap-2",
                  title: "Open live on-demand diagnostic stream and bus sniffer",
                  children: [
                    /* @__PURE__ */ c.jsx(Yr, { className: "h-4 w-4 text-emerald-400" }),
                    /* @__PURE__ */ c.jsx("span", { children: "Live Terminal" })
                  ]
                }
              )
            ] }),
            r.ota_in_progress && /* @__PURE__ */ c.jsxs(
              It,
              {
                variant: "destructive",
                size: "sm",
                onClick: (G) => {
                  G.stopPropagation(), g(r.entry_id);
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
            /* @__PURE__ */ c.jsxs("div", { className: "text-sm font-semibold text-ha-muted flex items-center gap-2 mb-3", children: [
              /* @__PURE__ */ c.jsx($m, { className: "h-4 w-4 text-sky-400" }),
              /* @__PURE__ */ c.jsx("span", { children: "Hardware & Bus Diagnostics" })
            ] }),
            /* @__PURE__ */ c.jsx(Dy, { node: r })
          ] }),
          /* @__PURE__ */ c.jsx("div", { className: "pt-3 border-t border-ha-border overflow-visible", children: /* @__PURE__ */ c.jsx(
            lh,
            {
              id: r.node_id,
              currentBrand: r.brand,
              currentVersion: r.installed_version,
              latestVersion: r.latest_version,
              availableBrands: r.available_brands || [r.brand],
              availableVersions: r.available_versions || [r.installed_version],
              isOnline: j,
              isFlashing: r.ota_in_progress,
              progress: r.ota_progress,
              statusMessage: r.status_message,
              selectedBrand: d,
              selectedVersion: o,
              isSubmitting: N,
              errorMessage: _,
              onBrandChange: (G) => R(r.node_id, G),
              onVersionChange: (G) => O(r.node_id, G),
              onFlash: () => C(r)
            }
          ) })
        ] })
      ]
    }
  );
};
var Vy = Gm();
const Kr = X.createContext({}), Jr = ({ open: r, onOpenChange: m, children: d }) => /* @__PURE__ */ c.jsx(Kr.Provider, { value: { open: r, onOpenChange: m }, children: d }), ch = X.forwardRef(({ className: r, ...m }, d) => {
  const { onOpenChange: o } = X.useContext(Kr);
  return /* @__PURE__ */ c.jsx(
    "div",
    {
      ref: d,
      onClick: () => o?.(!1),
      className: me(
        "fixed inset-0 z-50 bg-black/80 backdrop-blur-xs transition-opacity animate-in fade-in duration-150",
        r
      ),
      ...m
    }
  );
});
ch.displayName = "DialogOverlay";
const $u = X.forwardRef(({ className: r, children: m, ...d }, o) => {
  const { open: N, onOpenChange: _ } = X.useContext(Kr), A = gv();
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
          r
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
  className: r,
  ...m
}) => /* @__PURE__ */ c.jsx(
  "div",
  {
    className: me(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      r
    ),
    ...m
  }
);
Fu.displayName = "DialogHeader";
const $r = ({
  className: r,
  ...m
}) => /* @__PURE__ */ c.jsx(
  "div",
  {
    className: me(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      r
    ),
    ...m
  }
);
$r.displayName = "DialogFooter";
const Wu = X.forwardRef(({ className: r, ...m }, d) => /* @__PURE__ */ c.jsx(
  "h2",
  {
    ref: d,
    className: me(
      "text-lg font-semibold leading-none tracking-tight text-foreground",
      r
    ),
    ...m
  }
));
Wu.displayName = "DialogTitle";
const Iu = X.forwardRef(({ className: r, ...m }, d) => /* @__PURE__ */ c.jsx(
  "p",
  {
    ref: d,
    className: me("text-sm text-muted-foreground", r),
    ...m
  }
));
Iu.displayName = "DialogDescription";
const Lm = ({
  open: r,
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
  return /* @__PURE__ */ c.jsx(Jr, { open: r, onOpenChange: ut, children: /* @__PURE__ */ c.jsxs($u, { className: "max-w-md bg-ha-card border border-ha-border text-ha-text rounded-xl shadow-2xl", children: [
    /* @__PURE__ */ c.jsxs(Fu, { children: [
      /* @__PURE__ */ c.jsx(
        "div",
        {
          className: `h-10 w-10 rounded-xl flex items-center justify-center mb-2 ${_}`,
          children: N
        }
      ),
      /* @__PURE__ */ c.jsx(Wu, { className: "text-base font-semibold text-ha-text", children: d }),
      /* @__PURE__ */ c.jsx(Iu, { className: "text-xs text-ha-muted pt-1 leading-relaxed", children: o })
    ] }),
    /* @__PURE__ */ c.jsxs($r, { className: "mt-4 gap-2", children: [
      /* @__PURE__ */ c.jsx(
        It,
        {
          variant: "outline",
          size: "sm",
          disabled: g,
          onClick: ut,
          className: "text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-ha-text",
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
    activeModal: r,
    setActiveModal: m,
    restartNode: d,
    rollbackNode: o,
    getReleaseNotes: N
  } = se(), [_, A] = X.useState(!1), [R, O] = X.useState(null), C = r.node, T = r.type !== null && C !== null;
  X.useEffect(() => {
    if (r.type === "changelog" && C) {
      A(!0);
      const j = C.latest_version || C.installed_version;
      N(j).then((U) => {
        O(
          U || "No release notes available for this version."
        );
      }).finally(() => A(!1));
    } else
      O(null);
  }, [r.type, C, N]);
  const g = () => {
    m(null);
  };
  return !T || !C ? null : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
    /* @__PURE__ */ c.jsx(
      Lm,
      {
        open: r.type === "restart",
        onClose: g,
        icon: /* @__PURE__ */ c.jsx(kr, { className: "h-5 w-5" }),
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
        open: r.type === "rollback",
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
    r.type === "changelog" && /* @__PURE__ */ c.jsx(Jr, { open: !0, onOpenChange: g, children: /* @__PURE__ */ c.jsxs($u, { className: "max-w-xl bg-ha-card border border-ha-border text-ha-text max-h-[80vh] flex flex-col rounded-xl shadow-2xl", children: [
      /* @__PURE__ */ c.jsxs(Fu, { children: [
        /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ c.jsx(Fm, { className: "h-5 w-5 text-sky-400" }),
          /* @__PURE__ */ c.jsxs(Wu, { className: "text-base text-ha-text font-semibold", children: [
            "Firmware Changelog —",
            " ",
            C.latest_version || C.installed_version
          ] })
        ] }),
        /* @__PURE__ */ c.jsx(Iu, { className: "text-xs text-ha-muted mt-1", children: "Official release notes and differential update summary from GitHub Releases." })
      ] }),
      /* @__PURE__ */ c.jsx("div", { className: "flex-1 overflow-y-auto my-3 p-3.5 rounded-lg bg-ha-bg border border-ha-border font-mono text-xs text-ha-text whitespace-pre-wrap leading-relaxed select-text shadow-inner", children: _ ? /* @__PURE__ */ c.jsxs("div", { className: "flex items-center justify-center p-8 gap-2 text-ha-muted", children: [
        /* @__PURE__ */ c.jsx(gn, { className: "h-4 w-4 animate-spin text-sky-400" }),
        /* @__PURE__ */ c.jsx("span", { children: "Loading release notes..." })
      ] }) : R }),
      /* @__PURE__ */ c.jsx($r, { children: /* @__PURE__ */ c.jsx(
        It,
        {
          variant: "outline",
          size: "sm",
          onClick: g,
          className: "text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-ha-text",
          children: "Close"
        }
      ) })
    ] }) })
  ] });
};
function Ly(r = /* @__PURE__ */ new Date()) {
  const m = (d, o = 2) => String(d).padStart(o, "0");
  return `${m(r.getHours())}:${m(r.getMinutes())}:${m(r.getSeconds())}.${m(r.getMilliseconds(), 3)}`;
}
const Gy = () => {
  const { activeModal: r, setActiveModal: m, subscribeTerminal: d, sendTerminalData: o } = se(), N = r.type === "terminal" ? r.node : null, _ = r.type === "terminal" && N !== null, [A, R] = X.useState([]), [O, C] = X.useState("connecting"), [T, g] = X.useState(""), [j, U] = X.useState(!0), [G, ut] = X.useState(!1), [J, dt] = X.useState(""), [ht, kt] = X.useState(!1), Ot = X.useRef(null);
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
  }, at = () => {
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
  return !_ || !N ? null : /* @__PURE__ */ c.jsx(Jr, { open: !0, onOpenChange: Ht, children: /* @__PURE__ */ c.jsxs($u, { className: "max-w-4xl max-h-[92vh] flex flex-col p-4 sm:p-6 bg-slate-950 border border-slate-800 text-slate-100 rounded-xl shadow-2xl", children: [
    /* @__PURE__ */ c.jsx(Fu, { className: "border-b border-slate-800 pb-3", children: /* @__PURE__ */ c.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ c.jsx("div", { className: "h-9 w-9 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center", children: /* @__PURE__ */ c.jsx(Yr, { className: "h-5 w-5" }) }),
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
            onClick: at,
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
          /* @__PURE__ */ c.jsx(Yr, { className: "h-8 w-8 text-slate-600 mb-2" }),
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
  id: r,
  label: m,
  count: d,
  active: o,
  onClick: N
}) => /* @__PURE__ */ c.jsxs(
  "button",
  {
    onClick: () => N(r),
    className: `px-3 py-1.5 text-sm rounded-lg font-medium transition-colors flex items-center gap-2 shrink-0 select-none ${o ? "bg-sky-500 text-white shadow-sm" : "bg-ha-bg text-ha-muted hover:text-ha-text border border-ha-border"}`,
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
    hass: r,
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
  } = se(), F = X.useRef(null);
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
    nt || (nt = document.createElement("ha-menu-button"), tt.appendChild(nt)), r && (nt.hass = r);
  }, [r]);
  const at = X.useMemo(() => {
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
  return /* @__PURE__ */ c.jsxs("div", { className: "min-h-full flex flex-col bg-ha-bg text-ha-text font-sans selection:bg-sky-500/30", children: [
    /* @__PURE__ */ c.jsx(Yy, {}),
    /* @__PURE__ */ c.jsx(Gy, {}),
    /* @__PURE__ */ c.jsxs("header", { className: "flex items-center justify-between border-b border-ha-border bg-ha-card px-4 sm:px-6 py-4 shadow-sm", children: [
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
          /* @__PURE__ */ c.jsx("h1", { className: "text-lg sm:text-xl font-bold text-ha-text tracking-tight", children: "LinkerLabs Firmware Supervisory" }),
          /* @__PURE__ */ c.jsx("p", { className: "text-sm text-ha-muted hidden sm:block", children: "OpenHVAC controller fleet & differential firmware manager" })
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
            className: "flex items-center gap-2 text-sm border-ha-border bg-ha-card text-ha-text hover:bg-slate-800 h-9 px-3.5",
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
      /* @__PURE__ */ c.jsxs("div", { className: "flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-ha-card p-3.5 rounded-xl border border-ha-border", children: [
        /* @__PURE__ */ c.jsxs("div", { className: "relative flex-1 min-w-[220px]", children: [
          /* @__PURE__ */ c.jsx(ry, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ha-muted" }),
          /* @__PURE__ */ c.jsx(
            "input",
            {
              type: "text",
              value: _,
              onChange: (tt) => g(tt.target.value),
              placeholder: "Search controllers...",
              className: "w-full pl-10 pr-3.5 py-2 text-sm bg-ha-bg border border-ha-border rounded-lg text-ha-text placeholder:text-ha-muted/60 focus:outline-none focus:border-sky-500/50"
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
          /* @__PURE__ */ c.jsx("div", { className: "h-5 w-px bg-ha-border mx-1 shrink-0" }),
          /* @__PURE__ */ c.jsx(
            It,
            {
              variant: "outline",
              size: "sm",
              onClick: Bt ? G : U,
              className: "h-8 px-2.5 text-xs border-ha-border bg-ha-bg text-ha-muted hover:text-white shrink-0 flex items-center gap-1.5",
              children: Bt ? /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
                /* @__PURE__ */ c.jsx(qv, { className: "h-4 w-4" }),
                /* @__PURE__ */ c.jsx("span", { className: "hidden md:inline", children: "Collapse" })
              ] }) : /* @__PURE__ */ c.jsxs(c.Fragment, { children: [
                /* @__PURE__ */ c.jsx(Zr, { className: "h-4 w-4" }),
                /* @__PURE__ */ c.jsx("span", { className: "hidden md:inline", children: "Expand" })
              ] })
            }
          )
        ] })
      ] }),
      at.length === 0 ? /* @__PURE__ */ c.jsxs("div", { className: "text-center py-16 border border-dashed border-ha-border rounded-xl bg-ha-card/40 p-8", children: [
        /* @__PURE__ */ c.jsx(ku, { className: "h-10 w-10 text-ha-muted mx-auto mb-3 opacity-50" }),
        /* @__PURE__ */ c.jsx("p", { className: "text-base font-medium text-ha-text", children: "No matching OpenHVAC controllers found" }),
        /* @__PURE__ */ c.jsx("p", { className: "text-sm text-ha-muted mt-1", children: "Try adjusting your search query or filter status." })
      ] }) : /* @__PURE__ */ c.jsx("div", { className: "space-y-4", children: at.map((tt) => /* @__PURE__ */ c.jsx(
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
}, sh = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}.\\!container{width:100%!important}.container{width:100%}@media(min-width:640px){.\\!container{max-width:640px!important}.container{max-width:640px}}@media(min-width:768px){.\\!container{max-width:768px!important}.container{max-width:768px}}@media(min-width:1024px){.\\!container{max-width:1024px!important}.container{max-width:1024px}}@media(min-width:1280px){.\\!container{max-width:1280px!important}.container{max-width:1280px}}@media(min-width:1536px){.\\!container{max-width:1536px!important}.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.sticky{position:sticky}.inset-0{inset:0}.left-0{left:0}.left-3{left:.75rem}.left-3\\.5{left:.875rem}.right-2\\.5{right:.625rem}.right-4{right:1rem}.top-1\\/2{top:50%}.top-4{top:1rem}.top-full{top:100%}.z-50{z-index:50}.m-0{margin:0}.m-2{margin:.5rem}.-mx-1{margin-left:-.25rem;margin-right:-.25rem}.mx-1{margin-left:.25rem;margin-right:.25rem}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.my-3{margin-top:.75rem;margin-bottom:.75rem}.mb-1\\.5{margin-bottom:.375rem}.mb-2{margin-bottom:.5rem}.mb-3{margin-bottom:.75rem}.mb-4{margin-bottom:1rem}.mb-6{margin-bottom:1.5rem}.ml-2{margin-left:.5rem}.ml-3{margin-left:.75rem}.mr-1{margin-right:.25rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-1\\.5{margin-top:.375rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.block{display:block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.h-10{height:2.5rem}.h-2{height:.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-6{height:1.5rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-full{height:100%}.h-px{height:1px}.max-h-64{max-height:16rem}.max-h-\\[58vh\\]{max-height:58vh}.max-h-\\[80vh\\]{max-height:80vh}.max-h-\\[92vh\\]{max-height:92vh}.min-h-\\[360px\\]{min-height:360px}.min-h-full{min-height:100%}.min-h-screen{min-height:100vh}.w-10{width:2.5rem}.w-2{width:.5rem}.w-2\\.5{width:.625rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-5{width:1.25rem}.w-6{width:1.5rem}.w-8{width:2rem}.w-9{width:2.25rem}.w-full{width:100%}.w-px{width:1px}.min-w-0{min-width:0px}.min-w-\\[220px\\]{min-width:220px}.min-w-\\[8rem\\]{min-width:8rem}.max-w-4xl{max-width:56rem}.max-w-6xl{max-width:72rem}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-xl{max-width:36rem}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-180{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes ping{75%,to{transform:scale(2);opacity:0}}.animate-ping{animation:ping 1s cubic-bezier(0,0,.2,1) infinite}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-pointer{cursor:pointer}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.select-text{-webkit-user-select:text;-moz-user-select:text;user-select:text}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-center{align-items:center}.items-stretch{align-items:stretch}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-3\\.5{gap:.875rem}.gap-4{gap:1rem}.space-y-0\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.125rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.125rem * var(--tw-space-y-reverse))}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-2\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.625rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.625rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-3\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.875rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.875rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.self-start{align-self:flex-start}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.whitespace-pre-wrap{white-space:pre-wrap}.break-all{word-break:break-all}.rounded{border-radius:.25rem}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:var(--radius)}.rounded-md{border-radius:calc(var(--radius) - 2px)}.rounded-sm{border-radius:calc(var(--radius) - 4px)}.rounded-xl{border-radius:.75rem}.border{border-width:1px}.border-b{border-bottom-width:1px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-amber-500\\/20{border-color:#f59e0b33}.border-amber-500\\/30{border-color:#f59e0b4d}.border-amber-500\\/40{border-color:#f59e0b66}.border-border{border-color:hsl(var(--border))}.border-cyan-500\\/30{border-color:#06b6d44d}.border-emerald-500\\/20{border-color:#10b98133}.border-emerald-500\\/30{border-color:#10b9814d}.border-ha-border{border-color:var(--ha-card-border)}.border-indigo-500\\/30{border-color:#6366f14d}.border-rose-500\\/20{border-color:#f43f5e33}.border-rose-500\\/30{border-color:#f43f5e4d}.border-rose-900\\/50{border-color:#88133780}.border-sky-500\\/30{border-color:#0ea5e94d}.border-sky-500\\/40{border-color:#0ea5e966}.border-slate-700{--tw-border-opacity: 1;border-color:rgb(51 65 85 / var(--tw-border-opacity, 1))}.border-slate-700\\/50{border-color:#33415580}.border-slate-700\\/60{border-color:#33415599}.border-slate-800{--tw-border-opacity: 1;border-color:rgb(30 41 59 / var(--tw-border-opacity, 1))}.border-slate-800\\/80{border-color:#1e293bcc}.border-transparent{border-color:transparent}.bg-\\[\\#070a10\\]{--tw-bg-opacity: 1;background-color:rgb(7 10 16 / var(--tw-bg-opacity, 1))}.bg-amber-500\\/10{background-color:#f59e0b1a}.bg-amber-500\\/20{background-color:#f59e0b33}.bg-amber-600{--tw-bg-opacity: 1;background-color:rgb(217 119 6 / var(--tw-bg-opacity, 1))}.bg-black\\/80{background-color:#000c}.bg-card{background-color:hsl(var(--card))}.bg-cyan-500\\/10{background-color:#06b6d41a}.bg-destructive{background-color:hsl(var(--destructive))}.bg-emerald-400{--tw-bg-opacity: 1;background-color:rgb(52 211 153 / var(--tw-bg-opacity, 1))}.bg-emerald-500{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.bg-emerald-500\\/10{background-color:#10b9811a}.bg-emerald-600{--tw-bg-opacity: 1;background-color:rgb(5 150 105 / var(--tw-bg-opacity, 1))}.bg-ha-bg{background-color:var(--ha-bg)}.bg-ha-border{background-color:var(--ha-card-border)}.bg-ha-card{background-color:var(--ha-card)}.bg-indigo-500\\/10{background-color:#6366f11a}.bg-primary{background-color:hsl(var(--primary))}.bg-rose-500{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.bg-rose-500\\/10{background-color:#f43f5e1a}.bg-rose-500\\/20{background-color:#f43f5e33}.bg-rose-600{--tw-bg-opacity: 1;background-color:rgb(225 29 72 / var(--tw-bg-opacity, 1))}.bg-rose-600\\/20{background-color:#e11d4833}.bg-rose-950\\/40{background-color:#4c051966}.bg-rose-950\\/60{background-color:#4c051999}.bg-secondary{background-color:hsl(var(--secondary))}.bg-sky-400{--tw-bg-opacity: 1;background-color:rgb(56 189 248 / var(--tw-bg-opacity, 1))}.bg-sky-500{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.bg-sky-500\\/10{background-color:#0ea5e91a}.bg-sky-500\\/15{background-color:#0ea5e926}.bg-sky-600{--tw-bg-opacity: 1;background-color:rgb(2 132 199 / var(--tw-bg-opacity, 1))}.bg-slate-800{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.bg-slate-800\\/80{background-color:#1e293bcc}.bg-slate-900{--tw-bg-opacity: 1;background-color:rgb(15 23 42 / var(--tw-bg-opacity, 1))}.bg-slate-900\\/90{background-color:#0f172ae6}.bg-slate-950{--tw-bg-opacity: 1;background-color:rgb(2 6 23 / var(--tw-bg-opacity, 1))}.bg-transparent{background-color:transparent}.bg-white\\/20{background-color:#fff3}.bg-gradient-to-r{background-image:linear-gradient(to right,var(--tw-gradient-stops))}.from-sky-500{--tw-gradient-from: #0ea5e9 var(--tw-gradient-from-position);--tw-gradient-to: rgb(14 165 233 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.to-blue-600{--tw-gradient-to: #2563eb var(--tw-gradient-to-position)}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1\\.5{padding:.375rem}.p-2{padding:.5rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-6{padding:1.5rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-3\\.5{padding-left:.875rem;padding-right:.875rem}.px-4{padding-left:1rem;padding-right:1rem}.px-8{padding-left:2rem;padding-right:2rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-16{padding-top:4rem;padding-bottom:4rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-4{padding-top:1rem;padding-bottom:1rem}.pb-1{padding-bottom:.25rem}.pb-3{padding-bottom:.75rem}.pb-32{padding-bottom:8rem}.pl-10{padding-left:2.5rem}.pl-3{padding-left:.75rem}.pl-7{padding-left:1.75rem}.pr-3{padding-right:.75rem}.pr-3\\.5{padding-right:.875rem}.pr-6{padding-right:1.5rem}.pr-8{padding-right:2rem}.pt-0{padding-top:0}.pt-1{padding-top:.25rem}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.text-left{text-align:left}.text-center{text-align:center}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.font-sans{font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-base{font-size:1rem;line-height:1.5rem}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xs{font-size:.75rem;line-height:1rem}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.leading-none{line-height:1}.leading-relaxed{line-height:1.625}.tracking-tight{letter-spacing:-.025em}.tracking-wider{letter-spacing:.05em}.text-amber-100{--tw-text-opacity: 1;color:rgb(254 243 199 / var(--tw-text-opacity, 1))}.text-amber-200{--tw-text-opacity: 1;color:rgb(253 230 138 / var(--tw-text-opacity, 1))}.text-amber-200\\/80{color:#fde68acc}.text-amber-300{--tw-text-opacity: 1;color:rgb(252 211 77 / var(--tw-text-opacity, 1))}.text-amber-400{--tw-text-opacity: 1;color:rgb(251 191 36 / var(--tw-text-opacity, 1))}.text-card-foreground{color:hsl(var(--card-foreground))}.text-cyan-400{--tw-text-opacity: 1;color:rgb(34 211 238 / var(--tw-text-opacity, 1))}.text-destructive-foreground{color:hsl(var(--destructive-foreground))}.text-emerald-300{--tw-text-opacity: 1;color:rgb(110 231 183 / var(--tw-text-opacity, 1))}.text-emerald-400{--tw-text-opacity: 1;color:rgb(52 211 153 / var(--tw-text-opacity, 1))}.text-foreground{color:hsl(var(--foreground))}.text-ha-muted{color:var(--ha-text-secondary)}.text-ha-text{color:var(--ha-text-primary)}.text-indigo-300{--tw-text-opacity: 1;color:rgb(165 180 252 / var(--tw-text-opacity, 1))}.text-muted-foreground{color:hsl(var(--muted-foreground))}.text-primary{color:hsl(var(--primary))}.text-primary-foreground{color:hsl(var(--primary-foreground))}.text-purple-400{--tw-text-opacity: 1;color:rgb(192 132 252 / var(--tw-text-opacity, 1))}.text-rose-200{--tw-text-opacity: 1;color:rgb(254 205 211 / var(--tw-text-opacity, 1))}.text-rose-300{--tw-text-opacity: 1;color:rgb(253 164 175 / var(--tw-text-opacity, 1))}.text-rose-300\\/80{color:#fda4afcc}.text-rose-400{--tw-text-opacity: 1;color:rgb(251 113 133 / var(--tw-text-opacity, 1))}.text-rose-400\\/60{color:#fb718599}.text-rose-500{--tw-text-opacity: 1;color:rgb(244 63 94 / var(--tw-text-opacity, 1))}.text-secondary-foreground{color:hsl(var(--secondary-foreground))}.text-sky-300{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.text-sky-400{--tw-text-opacity: 1;color:rgb(56 189 248 / var(--tw-text-opacity, 1))}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-300{--tw-text-opacity: 1;color:rgb(203 213 225 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-slate-600{--tw-text-opacity: 1;color:rgb(71 85 105 / var(--tw-text-opacity, 1))}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline-offset-4{text-underline-offset:4px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-75{opacity:.75}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-inner{--tw-shadow: inset 0 2px 4px 0 rgb(0 0 0 / .05);--tw-shadow-colored: inset 0 2px 4px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-100{transition-duration:.1s}.duration-150{transition-duration:.15s}.duration-200{transition-duration:.2s}.duration-300{transition-duration:.3s}@keyframes enter{0%{opacity:var(--tw-enter-opacity, 1);transform:translate3d(var(--tw-enter-translate-x, 0),var(--tw-enter-translate-y, 0),0) scale3d(var(--tw-enter-scale, 1),var(--tw-enter-scale, 1),var(--tw-enter-scale, 1)) rotate(var(--tw-enter-rotate, 0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity, 1);transform:translate3d(var(--tw-exit-translate-x, 0),var(--tw-exit-translate-y, 0),0) scale3d(var(--tw-exit-scale, 1),var(--tw-exit-scale, 1),var(--tw-exit-scale, 1)) rotate(var(--tw-exit-rotate, 0))}}.animate-in{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.fade-in{--tw-enter-opacity: 0}.fade-in-50{--tw-enter-opacity: .5}.zoom-in-95{--tw-enter-scale: .95}.duration-100{animation-duration:.1s}.duration-150{animation-duration:.15s}.duration-200{animation-duration:.2s}.duration-300{animation-duration:.3s}:host{display:block;height:100%;box-sizing:border-box;overflow-y:auto;-webkit-overflow-scrolling:touch}:host,:root,.openhvac-scope,#ha-portal-root{--radius: .5rem;--ha-bg: var(--primary-background-color, #0b0f19);--ha-card: var(--card-background-color, var(--ha-card-background, #111827));--ha-card-subtle: var(--secondary-background-color, #1a2234);--ha-card-border: var(--divider-color, rgba(255, 255, 255, .12));--ha-primary: var(--primary-color, #0284c7);--ha-text-primary: var(--primary-text-color, #f3f4f6);--ha-text-secondary: var(--secondary-text-color, #9ca3af);--ha-success: var(--success-color, #10b981);--ha-warning: var(--warning-color, #f59e0b);--ha-error: var(--error-color, #ef4444);font-size:14px;line-height:1.5;font-family:var(--ha-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif);color:var(--ha-text-primary);background-color:var(--ha-bg)}.ha-react-app-root{min-height:100%;width:100%;box-sizing:border-box}*,*:before,*:after{box-sizing:border-box}::-webkit-scrollbar{width:6px;height:6px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#ffffff26;border-radius:3px}::-webkit-scrollbar-thumb:hover{background:#ffffff4d}.selection\\:bg-sky-500 *::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500 *::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30 *::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30 *::selection{background-color:#0ea5e94d}.selection\\:text-white *::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white *::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:bg-sky-500::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30::selection{background-color:#0ea5e94d}.selection\\:text-white::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.placeholder\\:text-slate-600::-moz-placeholder{--tw-text-opacity: 1;color:rgb(71 85 105 / var(--tw-text-opacity, 1))}.placeholder\\:text-slate-600::placeholder{--tw-text-opacity: 1;color:rgb(71 85 105 / var(--tw-text-opacity, 1))}.hover\\:bg-accent:hover{background-color:hsl(var(--accent))}.hover\\:bg-amber-500:hover{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.hover\\:bg-destructive\\/80:hover{background-color:hsl(var(--destructive) / .8)}.hover\\:bg-destructive\\/90:hover{background-color:hsl(var(--destructive) / .9)}.hover\\:bg-emerald-500:hover{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.hover\\:bg-primary\\/80:hover{background-color:hsl(var(--primary) / .8)}.hover\\:bg-primary\\/90:hover{background-color:hsl(var(--primary) / .9)}.hover\\:bg-rose-500:hover{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.hover\\:bg-rose-500\\/30:hover{background-color:#f43f5e4d}.hover\\:bg-rose-600\\/40:hover{background-color:#e11d4866}.hover\\:bg-secondary\\/80:hover{background-color:hsl(var(--secondary) / .8)}.hover\\:bg-sky-500:hover{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-700:hover{--tw-bg-opacity: 1;background-color:rgb(51 65 85 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-800:hover{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-800\\/30:hover{background-color:#1e293b4d}.hover\\:bg-slate-800\\/40:hover{background-color:#1e293b66}.hover\\:bg-slate-900\\/50:hover{background-color:#0f172a80}.hover\\:from-sky-400:hover{--tw-gradient-from: #38bdf8 var(--tw-gradient-from-position);--tw-gradient-to: rgb(56 189 248 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.hover\\:to-blue-500:hover{--tw-gradient-to: #3b82f6 var(--tw-gradient-to-position)}.hover\\:text-accent-foreground:hover{color:hsl(var(--accent-foreground))}.hover\\:text-ha-text:hover{color:var(--ha-text-primary)}.hover\\:text-white:hover{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:underline:hover{text-decoration-line:underline}.focus\\:border-emerald-500\\/50:focus{border-color:#10b98180}.focus\\:border-sky-500\\/50:focus{border-color:#0ea5e980}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-1:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-emerald-500\\/30:focus{--tw-ring-color: rgb(16 185 129 / .3)}.focus\\:ring-ring:focus{--tw-ring-color: hsl(var(--ring))}.focus\\:ring-sky-500:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(14 165 233 / var(--tw-ring-opacity, 1))}.focus\\:ring-offset-2:focus{--tw-ring-offset-width: 2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-1:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-color: hsl(var(--ring))}.active\\:bg-rose-500\\/40:active{background-color:#f43f5e66}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-50:disabled{opacity:.5}@media(min-width:640px){.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:items-center{align-items:center}.sm\\:justify-end{justify-content:flex-end}.sm\\:space-x-2>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(.5rem * var(--tw-space-x-reverse));margin-left:calc(.5rem * calc(1 - var(--tw-space-x-reverse)))}.sm\\:self-center{align-self:center}.sm\\:p-5{padding:1.25rem}.sm\\:p-6{padding:1.5rem}.sm\\:px-6{padding-left:1.5rem;padding-right:1.5rem}.sm\\:pb-0{padding-bottom:0}.sm\\:text-left{text-align:left}.sm\\:text-xl{font-size:1.25rem;line-height:1.75rem}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:hidden{display:none}.md\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}}@media(min-width:1024px){.lg\\:grid-cols-6{grid-template-columns:repeat(6,minmax(0,1fr))}}', Xy = Xm({
  component: Qy,
  styles: sh,
  onHassChange: (r) => se.getState().setHass(r)
}), Zy = ({
  hass: r,
  config: m
}) => {
  const d = se((M) => M.hass), o = se((M) => M.selectedBrands), N = se((M) => M.selectedVersions), _ = se((M) => M.submitting), A = se((M) => M.errors), R = se((M) => M.setSelectedBrand), O = se((M) => M.setSelectedVersion), C = se((M) => M.flashEntity), T = r || d, g = Zu.useMemo(() => {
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
    return /* @__PURE__ */ c.jsx("div", { className: "p-4 text-xs text-ha-muted", children: "Searching for OpenHVAC firmware entities..." });
  if (!j)
    return /* @__PURE__ */ c.jsxs("div", { className: "p-4 text-xs text-rose-400", children: [
      "Entity ",
      /* @__PURE__ */ c.jsx("strong", { children: g }),
      " not found in Home Assistant."
    ] });
  const at = o[g] || dt, Ct = N[g] || U.latest_version || ht, B = !!_[g], ct = A[g], P = m?.title || U.device_name || (U.mac_suffix ? `OpenHVAC — ${U.mac_suffix}` : "OpenHVAC"), Bt = [
    U.serial_number ? `SN: ${U.serial_number}` : "Firmware Manager",
    U.area ? `Area: ${U.area}` : null,
    U.ip_address ? U.ip_address : null
  ].filter(Boolean), tt = () => {
    C(g, at, Ct);
  }, nt = !!U.latest_version && U.latest_version !== ht;
  return /* @__PURE__ */ c.jsxs("div", { className: "rounded-xl border border-ha-border bg-ha-card text-ha-text shadow-sm p-4 space-y-4 font-sans select-none", children: [
    /* @__PURE__ */ c.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ c.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ c.jsx("div", { className: "h-8 w-8 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0", children: /* @__PURE__ */ c.jsx(ku, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ c.jsxs("div", { children: [
          /* @__PURE__ */ c.jsx("h3", { className: "text-sm font-semibold text-ha-text tracking-tight", children: P }),
          /* @__PURE__ */ c.jsx("p", { className: "text-[11px] text-ha-muted", children: Bt.join(" • ") })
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
      lh,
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
        selectedBrand: at,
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
  styles: sh,
  cardSize: 4,
  getStubConfig: (r, m) => {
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
