function eg(s) {
  return s && s.__esModule && Object.prototype.hasOwnProperty.call(s, "default") ? s.default : s;
}
var Rs = { exports: {} }, su = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var xm;
function lg() {
  if (xm) return su;
  xm = 1;
  var s = Symbol.for("react.transitional.element"), v = Symbol.for("react.fragment");
  function d(o, E, _) {
    var M = null;
    if (_ !== void 0 && (M = "" + _), E.key !== void 0 && (M = "" + E.key), "key" in E) {
      _ = {};
      for (var D in E)
        D !== "key" && (_[D] = E[D]);
    } else _ = E;
    return E = _.ref, {
      $$typeof: s,
      type: o,
      key: M,
      ref: E !== void 0 ? E : null,
      props: _
    };
  }
  return su.Fragment = v, su.jsx = d, su.jsxs = d, su;
}
var Sm;
function ag() {
  return Sm || (Sm = 1, Rs.exports = lg()), Rs.exports;
}
var r = ag(), Us = { exports: {} }, ou = {}, Hs = { exports: {} }, Bs = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var wm;
function ng() {
  return wm || (wm = 1, (function(s) {
    function v(A, L) {
      var K = A.length;
      A.push(L);
      t: for (; 0 < K; ) {
        var pt = K - 1 >>> 1, mt = A[pt];
        if (0 < E(mt, L))
          A[pt] = L, A[K] = mt, K = pt;
        else break t;
      }
    }
    function d(A) {
      return A.length === 0 ? null : A[0];
    }
    function o(A) {
      if (A.length === 0) return null;
      var L = A[0], K = A.pop();
      if (K !== L) {
        A[0] = K;
        t: for (var pt = 0, mt = A.length, xe = mt >>> 1; pt < xe; ) {
          var il = 2 * (pt + 1) - 1, Pl = A[il], g = il + 1, O = A[g];
          if (0 > E(Pl, K))
            g < mt && 0 > E(O, Pl) ? (A[pt] = O, A[g] = K, pt = g) : (A[pt] = Pl, A[il] = K, pt = il);
          else if (g < mt && 0 > E(O, K))
            A[pt] = O, A[g] = K, pt = g;
          else break t;
        }
      }
      return L;
    }
    function E(A, L) {
      var K = A.sortIndex - L.sortIndex;
      return K !== 0 ? K : A.id - L.id;
    }
    if (s.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var _ = performance;
      s.unstable_now = function() {
        return _.now();
      };
    } else {
      var M = Date, D = M.now();
      s.unstable_now = function() {
        return M.now() - D;
      };
    }
    var R = [], j = [], z = 1, h = null, C = 3, H = !1, Q = !1, ot = !1, W = !1, ft = typeof setTimeout == "function" ? setTimeout : null, _t = typeof clearTimeout == "function" ? clearTimeout : null, ne = typeof setImmediate < "u" ? setImmediate : null;
    function Qt(A) {
      for (var L = d(j); L !== null; ) {
        if (L.callback === null) o(j);
        else if (L.startTime <= A)
          o(j), L.sortIndex = L.expirationTime, v(R, L);
        else break;
        L = d(j);
      }
    }
    function jt(A) {
      if (ot = !1, Qt(A), !Q)
        if (d(R) !== null)
          Q = !0, Dt || (Dt = !0, Ot());
        else {
          var L = d(j);
          L !== null && rt(jt, L.startTime - A);
        }
    }
    var Dt = !1, J = -1, lt = 5, Ut = -1;
    function I() {
      return W ? !0 : !(s.unstable_now() - Ut < lt);
    }
    function Vt() {
      if (W = !1, Dt) {
        var A = s.unstable_now();
        Ut = A;
        var L = !0;
        try {
          t: {
            Q = !1, ot && (ot = !1, _t(J), J = -1), H = !0;
            var K = C;
            try {
              e: {
                for (Qt(A), h = d(R); h !== null && !(h.expirationTime > A && I()); ) {
                  var pt = h.callback;
                  if (typeof pt == "function") {
                    h.callback = null, C = h.priorityLevel;
                    var mt = pt(
                      h.expirationTime <= A
                    );
                    if (A = s.unstable_now(), typeof mt == "function") {
                      h.callback = mt, Qt(A), L = !0;
                      break e;
                    }
                    h === d(R) && o(R), Qt(A);
                  } else o(R);
                  h = d(R);
                }
                if (h !== null) L = !0;
                else {
                  var xe = d(j);
                  xe !== null && rt(
                    jt,
                    xe.startTime - A
                  ), L = !1;
                }
              }
              break t;
            } finally {
              h = null, C = K, H = !1;
            }
            L = void 0;
          }
        } finally {
          L ? Ot() : Dt = !1;
        }
      }
    }
    var Ot;
    if (typeof ne == "function")
      Ot = function() {
        ne(Vt);
      };
    else if (typeof MessageChannel < "u") {
      var pe = new MessageChannel(), Z = pe.port2;
      pe.port1.onmessage = Vt, Ot = function() {
        Z.postMessage(null);
      };
    } else
      Ot = function() {
        ft(Vt, 0);
      };
    function rt(A, L) {
      J = ft(function() {
        A(s.unstable_now());
      }, L);
    }
    s.unstable_IdlePriority = 5, s.unstable_ImmediatePriority = 1, s.unstable_LowPriority = 4, s.unstable_NormalPriority = 3, s.unstable_Profiling = null, s.unstable_UserBlockingPriority = 2, s.unstable_cancelCallback = function(A) {
      A.callback = null;
    }, s.unstable_forceFrameRate = function(A) {
      0 > A || 125 < A ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : lt = 0 < A ? Math.floor(1e3 / A) : 5;
    }, s.unstable_getCurrentPriorityLevel = function() {
      return C;
    }, s.unstable_next = function(A) {
      switch (C) {
        case 1:
        case 2:
        case 3:
          var L = 3;
          break;
        default:
          L = C;
      }
      var K = C;
      C = L;
      try {
        return A();
      } finally {
        C = K;
      }
    }, s.unstable_requestPaint = function() {
      W = !0;
    }, s.unstable_runWithPriority = function(A, L) {
      switch (A) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          A = 3;
      }
      var K = C;
      C = A;
      try {
        return L();
      } finally {
        C = K;
      }
    }, s.unstable_scheduleCallback = function(A, L, K) {
      var pt = s.unstable_now();
      switch (typeof K == "object" && K !== null ? (K = K.delay, K = typeof K == "number" && 0 < K ? pt + K : pt) : K = pt, A) {
        case 1:
          var mt = -1;
          break;
        case 2:
          mt = 250;
          break;
        case 5:
          mt = 1073741823;
          break;
        case 4:
          mt = 1e4;
          break;
        default:
          mt = 5e3;
      }
      return mt = K + mt, A = {
        id: z++,
        callback: L,
        priorityLevel: A,
        startTime: K,
        expirationTime: mt,
        sortIndex: -1
      }, K > pt ? (A.sortIndex = K, v(j, A), d(R) === null && A === d(j) && (ot ? (_t(J), J = -1) : ot = !0, rt(jt, K - pt))) : (A.sortIndex = mt, v(R, A), Q || H || (Q = !0, Dt || (Dt = !0, Ot()))), A;
    }, s.unstable_shouldYield = I, s.unstable_wrapCallback = function(A) {
      var L = C;
      return function() {
        var K = C;
        C = L;
        try {
          return A.apply(this, arguments);
        } finally {
          C = K;
        }
      };
    };
  })(Bs)), Bs;
}
var _m;
function ug() {
  return _m || (_m = 1, Hs.exports = ng()), Hs.exports;
}
var qs = { exports: {} }, F = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Nm;
function ig() {
  if (Nm) return F;
  Nm = 1;
  var s = Symbol.for("react.transitional.element"), v = Symbol.for("react.portal"), d = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), E = Symbol.for("react.profiler"), _ = Symbol.for("react.consumer"), M = Symbol.for("react.context"), D = Symbol.for("react.forward_ref"), R = Symbol.for("react.suspense"), j = Symbol.for("react.memo"), z = Symbol.for("react.lazy"), h = Symbol.for("react.activity"), C = Symbol.for("react.view_transition"), H = Symbol.iterator;
  function Q(g) {
    return g === null || typeof g != "object" ? null : (g = H && g[H] || g["@@iterator"], typeof g == "function" ? g : null);
  }
  var ot = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, W = Object.assign, ft = {};
  function _t(g, O, G) {
    this.props = g, this.context = O, this.refs = ft, this.updater = G || ot;
  }
  _t.prototype.isReactComponent = {}, _t.prototype.setState = function(g, O) {
    if (typeof g != "object" && typeof g != "function" && g != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, g, O, "setState");
  }, _t.prototype.forceUpdate = function(g) {
    this.updater.enqueueForceUpdate(this, g, "forceUpdate");
  };
  function ne() {
  }
  ne.prototype = _t.prototype;
  function Qt(g, O, G) {
    this.props = g, this.context = O, this.refs = ft, this.updater = G || ot;
  }
  var jt = Qt.prototype = new ne();
  jt.constructor = Qt, W(jt, _t.prototype), jt.isPureReactComponent = !0;
  var Dt = Array.isArray;
  function J() {
  }
  var lt = { H: null, A: null, T: null, S: null }, Ut = Object.prototype.hasOwnProperty;
  function I(g, O, G) {
    var X = G.ref;
    return {
      $$typeof: s,
      type: g,
      key: O,
      ref: X !== void 0 ? X : null,
      props: G
    };
  }
  function Vt(g, O) {
    return I(g.type, O, g.props);
  }
  function Ot(g) {
    return typeof g == "object" && g !== null && g.$$typeof === s;
  }
  function pe(g) {
    var O = { "=": "=0", ":": "=2" };
    return "$" + g.replace(/[=:]/g, function(G) {
      return O[G];
    });
  }
  var Z = /\/+/g;
  function rt(g, O) {
    return typeof g == "object" && g !== null && g.key != null ? pe("" + g.key) : O.toString(36);
  }
  function A(g) {
    switch (g.status) {
      case "fulfilled":
        return g.value;
      case "rejected":
        throw g.reason;
      default:
        switch (typeof g.status == "string" ? g.then(J, J) : (g.status = "pending", g.then(
          function(O) {
            g.status === "pending" && (g.status = "fulfilled", g.value = O);
          },
          function(O) {
            g.status === "pending" && (g.status = "rejected", g.reason = O);
          }
        )), g.status) {
          case "fulfilled":
            return g.value;
          case "rejected":
            throw g.reason;
        }
    }
    throw g;
  }
  function L(g, O, G, X, dt) {
    var ht = typeof g;
    (ht === "undefined" || ht === "boolean") && (g = null);
    var gt = !1;
    if (g === null) gt = !0;
    else
      switch (ht) {
        case "bigint":
        case "string":
        case "number":
          gt = !0;
          break;
        case "object":
          switch (g.$$typeof) {
            case s:
            case v:
              gt = !0;
              break;
            case z:
              return gt = g._init, L(
                gt(g._payload),
                O,
                G,
                X,
                dt
              );
          }
      }
    if (gt)
      return dt = dt(g), gt = X === "" ? "." + rt(g, 0) : X, Dt(dt) ? (G = "", gt != null && (G = gt.replace(Z, "$&/") + "/"), L(dt, O, G, "", function(cl) {
        return cl;
      })) : dt != null && (Ot(dt) && (dt = Vt(
        dt,
        G + (dt.key == null || g && g.key === dt.key ? "" : ("" + dt.key).replace(
          Z,
          "$&/"
        ) + "/") + gt
      )), O.push(dt)), 1;
    gt = 0;
    var V = X === "" ? "." : X + ":";
    if (Dt(g))
      for (var $ = 0; $ < g.length; $++)
        X = g[$], ht = V + rt(X, $), gt += L(
          X,
          O,
          G,
          ht,
          dt
        );
    else if ($ = Q(g), typeof $ == "function")
      for (g = $.call(g), $ = 0; !(X = g.next()).done; )
        X = X.value, ht = V + rt(X, $++), gt += L(
          X,
          O,
          G,
          ht,
          dt
        );
    else if (ht === "object") {
      if (typeof g.then == "function")
        return L(
          A(g),
          O,
          G,
          X,
          dt
        );
      throw O = String(g), Error(
        "Objects are not valid as a React child (found: " + (O === "[object Object]" ? "object with keys {" + Object.keys(g).join(", ") + "}" : O) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return gt;
  }
  function K(g, O, G) {
    if (g == null) return g;
    var X = [], dt = 0;
    return L(g, X, "", "", function(ht) {
      return O.call(G, ht, dt++);
    }), X;
  }
  function pt(g) {
    if (g._status === -1) {
      var O = g._result, G = O();
      G.then(
        function(X) {
          (g._status === 0 || g._status === -1) && (g._status = 1, g._result = X, G.status === void 0 && (G.status = "fulfilled", G.value = X));
        },
        function(X) {
          (g._status === 0 || g._status === -1) && (g._status = 2, g._result = X, G.status === void 0 && (G.status = "rejected", G.reason = X));
        }
      ), g._status === -1 && (g._status = 0, g._result = G);
    }
    if (g._status === 1) return g._result.default;
    throw g._result;
  }
  var mt = typeof reportError == "function" ? reportError : function(g) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var O = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof g == "object" && g !== null && typeof g.message == "string" ? String(g.message) : String(g),
        error: g
      });
      if (!window.dispatchEvent(O)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", g);
      return;
    }
    console.error(g);
  };
  function xe(g) {
    var O = lt.T, G = {};
    G.types = O !== null ? O.types : null, lt.T = G;
    try {
      var X = g(), dt = lt.S;
      dt !== null && dt(G, X), typeof X == "object" && X !== null && typeof X.then == "function" && X.then(J, mt);
    } catch (ht) {
      mt(ht);
    } finally {
      O !== null && G.types !== null && (O.types = G.types), lt.T = O;
    }
  }
  function il(g) {
    var O = lt.T;
    if (O !== null) {
      var G = O.types;
      G === null ? O.types = [g] : G.indexOf(g) === -1 && G.push(g);
    } else xe(il.bind(null, g));
  }
  var Pl = {
    map: K,
    forEach: function(g, O, G) {
      K(
        g,
        function() {
          O.apply(this, arguments);
        },
        G
      );
    },
    count: function(g) {
      var O = 0;
      return K(g, function() {
        O++;
      }), O;
    },
    toArray: function(g) {
      return K(g, function(O) {
        return O;
      }) || [];
    },
    only: function(g) {
      if (!Ot(g))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return g;
    }
  };
  return F.Activity = h, F.Children = Pl, F.Component = _t, F.Fragment = d, F.Profiler = E, F.PureComponent = Qt, F.StrictMode = o, F.Suspense = R, F.ViewTransition = C, F.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = lt, F.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(g) {
      return lt.H.useMemoCache(g);
    }
  }, F.addTransitionType = il, F.cache = function(g) {
    return function() {
      return g.apply(null, arguments);
    };
  }, F.cacheSignal = function() {
    return null;
  }, F.cloneElement = function(g, O, G) {
    if (g == null)
      throw Error(
        "The argument must be a React element, but you passed " + g + "."
      );
    var X = W({}, g.props), dt = g.key;
    if (O != null)
      for (ht in O.key !== void 0 && (dt = "" + O.key), O)
        !Ut.call(O, ht) || ht === "key" || ht === "__self" || ht === "__source" || ht === "ref" && O.ref === void 0 || (X[ht] = O[ht]);
    var ht = arguments.length - 2;
    if (ht === 1) X.children = G;
    else if (1 < ht) {
      for (var gt = Array(ht), V = 0; V < ht; V++)
        gt[V] = arguments[V + 2];
      X.children = gt;
    }
    return I(g.type, dt, X);
  }, F.createContext = function(g) {
    return g = {
      $$typeof: M,
      _currentValue: g,
      _currentValue2: g,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, g.Provider = g, g.Consumer = {
      $$typeof: _,
      _context: g
    }, g;
  }, F.createElement = function(g, O, G) {
    var X, dt = {}, ht = null;
    if (O != null)
      for (X in O.key !== void 0 && (ht = "" + O.key), O)
        Ut.call(O, X) && X !== "key" && X !== "__self" && X !== "__source" && (dt[X] = O[X]);
    var gt = arguments.length - 2;
    if (gt === 1) dt.children = G;
    else if (1 < gt) {
      for (var V = Array(gt), $ = 0; $ < gt; $++)
        V[$] = arguments[$ + 2];
      dt.children = V;
    }
    if (g && g.defaultProps)
      for (X in gt = g.defaultProps, gt)
        dt[X] === void 0 && (dt[X] = gt[X]);
    return I(g, ht, dt);
  }, F.createRef = function() {
    return { current: null };
  }, F.forwardRef = function(g) {
    return { $$typeof: D, render: g };
  }, F.isValidElement = Ot, F.lazy = function(g) {
    return {
      $$typeof: z,
      _payload: { _status: -1, _result: g },
      _init: pt
    };
  }, F.memo = function(g, O) {
    return {
      $$typeof: j,
      type: g,
      compare: O === void 0 ? null : O
    };
  }, F.startTransition = xe, F.unstable_useCacheRefresh = function() {
    return lt.H.useCacheRefresh();
  }, F.use = function(g) {
    return lt.H.use(g);
  }, F.useActionState = function(g, O, G) {
    return lt.H.useActionState(g, O, G);
  }, F.useCallback = function(g, O) {
    return lt.H.useCallback(g, O);
  }, F.useContext = function(g) {
    return lt.H.useContext(g);
  }, F.useDebugValue = function() {
  }, F.useDeferredValue = function(g, O) {
    return lt.H.useDeferredValue(g, O);
  }, F.useEffect = function(g, O) {
    return lt.H.useEffect(g, O);
  }, F.useEffectEvent = function(g) {
    return lt.H.useEffectEvent(g);
  }, F.useId = function() {
    return lt.H.useId();
  }, F.useImperativeHandle = function(g, O, G) {
    return lt.H.useImperativeHandle(g, O, G);
  }, F.useInsertionEffect = function(g, O) {
    return lt.H.useInsertionEffect(g, O);
  }, F.useLayoutEffect = function(g, O) {
    return lt.H.useLayoutEffect(g, O);
  }, F.useMemo = function(g, O) {
    return lt.H.useMemo(g, O);
  }, F.useOptimistic = function(g, O) {
    return lt.H.useOptimistic(g, O);
  }, F.useReducer = function(g, O, G) {
    return lt.H.useReducer(g, O, G);
  }, F.useRef = function(g) {
    return lt.H.useRef(g);
  }, F.useState = function(g) {
    return lt.H.useState(g);
  }, F.useSyncExternalStore = function(g, O, G) {
    return lt.H.useSyncExternalStore(
      g,
      O,
      G
    );
  }, F.useTransition = function() {
    return lt.H.useTransition();
  }, F.version = "19.3.1", F;
}
var Tm;
function Qs() {
  return Tm || (Tm = 1, qs.exports = ig()), qs.exports;
}
var Vs = { exports: {} }, ae = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var zm;
function cg() {
  if (zm) return ae;
  zm = 1;
  var s = Qs();
  function v(z) {
    var h = "https://react.dev/errors/" + z;
    if (1 < arguments.length) {
      h += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var C = 2; C < arguments.length; C++)
        h += "&args[]=" + encodeURIComponent(arguments[C]);
    }
    return "Minified React error #" + z + "; visit " + h + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function d() {
  }
  var o = {
    d: {
      f: d,
      r: function() {
        throw Error(v(522));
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
  }, E = Symbol.for("react.portal"), _ = Symbol.for("react.recoverable"), M = Symbol.for("react.optimistic_key");
  function D(z, h, C) {
    var H = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: E,
      key: H == null ? null : H === M ? M : "" + H,
      children: z,
      containerInfo: h,
      implementation: C
    };
  }
  var R = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function j(z, h) {
    if (z === "font") return "";
    if (typeof h == "string")
      return h === "use-credentials" ? h : "";
  }
  return ae.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, ae.browser = function(z) {
    return { $$typeof: _, _reason: z };
  }, ae.createPortal = function(z, h) {
    var C = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!h || h.nodeType !== 1 && h.nodeType !== 9 && h.nodeType !== 11)
      throw Error(v(299));
    return D(z, h, null, C);
  }, ae.flushSync = function(z) {
    var h = R.T, C = o.p;
    try {
      if (R.T = null, o.p = 2, z) return z();
    } finally {
      R.T = h, o.p = C, o.d.f();
    }
  }, ae.preconnect = function(z, h) {
    typeof z == "string" && (h ? (h = h.crossOrigin, h = typeof h == "string" ? h === "use-credentials" ? h : "" : void 0) : h = null, o.d.C(z, h));
  }, ae.prefetchDNS = function(z) {
    typeof z == "string" && o.d.D(z);
  }, ae.preinit = function(z, h) {
    if (typeof z == "string" && h && typeof h.as == "string") {
      var C = h.as, H = j(C, h.crossOrigin), Q = typeof h.integrity == "string" ? h.integrity : void 0, ot = typeof h.fetchPriority == "string" ? h.fetchPriority : void 0;
      C === "style" ? o.d.S(
        z,
        typeof h.precedence == "string" ? h.precedence : void 0,
        {
          crossOrigin: H,
          integrity: Q,
          fetchPriority: ot
        }
      ) : C === "script" && o.d.X(z, {
        crossOrigin: H,
        integrity: Q,
        fetchPriority: ot,
        nonce: typeof h.nonce == "string" ? h.nonce : void 0
      });
    }
  }, ae.preinitModule = function(z, h) {
    if (typeof z == "string")
      if (typeof h == "object" && h !== null) {
        if (h.as == null || h.as === "script") {
          var C = j(
            h.as,
            h.crossOrigin
          );
          o.d.M(z, {
            crossOrigin: C,
            integrity: typeof h.integrity == "string" ? h.integrity : void 0,
            nonce: typeof h.nonce == "string" ? h.nonce : void 0,
            fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0
          });
        }
      } else h == null && o.d.M(z);
  }, ae.preload = function(z, h) {
    if (typeof z == "string" && typeof h == "object" && h !== null && typeof h.as == "string") {
      var C = h.as, H = j(C, h.crossOrigin);
      o.d.L(z, C, {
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
  }, ae.preloadModule = function(z, h) {
    if (typeof z == "string")
      if (h) {
        var C = j(h.as, h.crossOrigin);
        o.d.m(z, {
          as: typeof h.as == "string" && h.as !== "script" ? h.as : void 0,
          crossOrigin: C,
          integrity: typeof h.integrity == "string" ? h.integrity : void 0,
          nonce: typeof h.nonce == "string" ? h.nonce : void 0,
          fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0
        });
      } else o.d.m(z);
  }, ae.requestFormReset = function(z) {
    o.d.r(z);
  }, ae.unstable_batchedUpdates = function(z, h) {
    return z(h);
  }, ae.useFormState = function(z, h, C) {
    return R.H.useFormState(z, h, C);
  }, ae.useFormStatus = function() {
    return R.H.useHostTransitionStatus();
  }, ae.version = "19.3.1", ae;
}
var Em;
function qm() {
  if (Em) return Vs.exports;
  Em = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (v) {
        console.error(v);
      }
  }
  return s(), Vs.exports = cg(), Vs.exports;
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
function rg() {
  if (Cm) return ou;
  Cm = 1;
  var s = ug(), v = Qs(), d = qm();
  function o(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        e += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function E(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function _(t) {
    for (var e = t, l = e; l && !l.alternate; )
      e = l, (e.flags & 4098) !== 0 && (t = e.return), l = e.return;
    for (; e.return; ) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function M(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function D(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function R(t) {
    if (_(t) !== t)
      throw Error(o(188));
  }
  function j(t) {
    var e = t.alternate;
    if (!e) {
      if (e = _(t), e === null) throw Error(o(188));
      return e !== t ? null : t;
    }
    for (var l = t, a = e; ; ) {
      var n = l.return;
      if (n === null) break;
      var u = n.alternate;
      if (u === null) {
        if (a = n.return, a !== null) {
          l = a;
          continue;
        }
        break;
      }
      if (n.child === u.child) {
        for (u = n.child; u; ) {
          if (u === l) return R(n), t;
          if (u === a) return R(n), e;
          u = u.sibling;
        }
        throw Error(o(188));
      }
      if (l.return !== a.return) l = n, a = u;
      else {
        for (var i = !1, c = n.child; c; ) {
          if (c === l) {
            i = !0, l = n, a = u;
            break;
          }
          if (c === a) {
            i = !0, a = n, l = u;
            break;
          }
          c = c.sibling;
        }
        if (!i) {
          for (c = u.child; c; ) {
            if (c === l) {
              i = !0, l = u, a = n;
              break;
            }
            if (c === a) {
              i = !0, a = u, l = n;
              break;
            }
            c = c.sibling;
          }
          if (!i) throw Error(o(189));
        }
      }
      if (l.alternate !== a) throw Error(o(190));
    }
    if (l.tag !== 3) throw Error(o(188));
    return l.stateNode.current === l ? t : e;
  }
  function z(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = z(t), e !== null) return e;
      t = t.sibling;
    }
    return null;
  }
  function h(t, e, l, a, n, u) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && l(t, a, n, u) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && h(
        t.child,
        e,
        l,
        a,
        n,
        u
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function C(t) {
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
    var e = [null, null], l = C(t);
    return l === null || ot(
      e,
      t,
      l.child,
      { foundSelf: !1 }
    ), e;
  }
  function ot(t, e, l, a) {
    for (; l !== null; ) {
      if (l === e) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return t[1] = l, !0;
        t[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && ot(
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
  function W(t) {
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
  var ft = null, _t = null;
  function ne(t, e, l) {
    return t === l ? !0 : t === e ? (ft = t, !0) : !1;
  }
  function Qt(t, e, l) {
    return t === l ? (_t = t, !1) : t === e ? (_t !== null && (ft = t), !0) : !1;
  }
  function jt(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function Dt(t, e, l) {
    for (var a = 0, n = t; n; n = l(n)) a++;
    n = 0;
    for (var u = e; u; u = l(u)) n++;
    for (; 0 < a - n; ) t = l(t), a--;
    for (; 0 < n - a; ) e = l(e), n--;
    for (; a--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = l(t), e = l(e);
    }
    return null;
  }
  var J = Object.assign, lt = Symbol.for("react.element"), Ut = Symbol.for("react.transitional.element"), I = Symbol.for("react.portal"), Vt = Symbol.for("react.fragment"), Ot = Symbol.for("react.strict_mode"), pe = Symbol.for("react.profiler"), Z = Symbol.for("react.consumer"), rt = Symbol.for("react.context"), A = Symbol.for("react.forward_ref"), L = Symbol.for("react.suspense"), K = Symbol.for("react.suspense_list"), pt = Symbol.for("react.memo"), mt = Symbol.for("react.lazy"), xe = Symbol.for("react.activity"), il = Symbol.for("react.legacy_hidden"), Pl = Symbol.for("react.memo_cache_sentinel"), g = Symbol.for("react.view_transition"), O = Symbol.for("react.recoverable"), G = Symbol.iterator;
  function X(t) {
    return t === null || typeof t != "object" ? null : (t = G && t[G] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var dt = Symbol.for("react.client.reference");
  function ht(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === dt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case Vt:
        return "Fragment";
      case pe:
        return "Profiler";
      case Ot:
        return "StrictMode";
      case L:
        return "Suspense";
      case K:
        return "SuspenseList";
      case xe:
        return "Activity";
      case g:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case I:
          return "Portal";
        case rt:
          return t.displayName || "Context";
        case Z:
          return (t._context.displayName || "Context") + ".Consumer";
        case A:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case pt:
          return e = t.displayName || null, e !== null ? e : ht(t.type) || "Memo";
        case mt:
          e = t._payload, t = t._init;
          try {
            return ht(t(e));
          } catch {
          }
      }
    return null;
  }
  var gt = Array.isArray, V = v.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, $ = d.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, cl = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Pi = [], _a = -1;
  function Ke(t) {
    return { current: t };
  }
  function Ft(t) {
    0 > _a || (t.current = Pi[_a], Pi[_a] = null, _a--);
  }
  function Et(t, e) {
    _a++, Pi[_a] = t.current, t.current = e;
  }
  var Je = Ke(null), vn = Ke(null), Nl = Ke(null), du = Ke(null);
  function mu(t, e) {
    switch (Et(Nl, e), Et(vn, t), Et(Je, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? A0(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = A0(e), t = j0(e, t);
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
    Ft(Je), Et(Je, t);
  }
  function Na() {
    Ft(Je), Ft(vn), Ft(Nl);
  }
  function tc(t) {
    var e = t.memoizedState;
    e !== null && (dn._currentValue = e.memoizedState, Et(du, t)), e = Je.current;
    var l = j0(e, t.type);
    e !== l && (Et(vn, t), Et(Je, l));
  }
  function hu(t) {
    vn.current === t && (Ft(Je), Ft(vn)), du.current === t && (Ft(du), dn._currentValue = cl);
  }
  var ec, Js;
  function Tl(t) {
    if (ec === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        ec = e && e[1] || "", Js = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + ec + t + Js;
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
              var T = function() {
                throw Error();
              };
              if (Object.defineProperty(T.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(T, []);
                } catch (U) {
                  var y = U;
                }
                Reflect.construct(t, [], T);
              } else {
                try {
                  T.call();
                } catch (U) {
                  y = U;
                }
                T = !1;
                try {
                  var S = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), T = !0, new t();
                } finally {
                  T && (S !== void 0 ? Object.defineProperty(t.prototype, "props", S) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (U) {
                y = U;
              }
              (T = t()) && typeof T.catch == "function" && T.catch(function() {
              });
            }
          } catch (U) {
            if (U && y && typeof U.stack == "string")
              return [U.stack, y.stack];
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
      var u = a.DetermineComponentFrameRoot(), i = u[0], c = u[1];
      if (i && c) {
        var f = i.split(`
`), p = c.split(`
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
                  var w = `
` + f[a].replace(" at new ", " at ");
                  return t.displayName && w.includes("<anonymous>") && (w = w.replace("<anonymous>", t.displayName)), w;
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
  function uh(t, e) {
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
  function $s(t) {
    try {
      var e = "", l = null;
      do
        e += uh(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var nc = Object.prototype.hasOwnProperty, uc = s.unstable_scheduleCallback, ic = s.unstable_cancelCallback, ih = s.unstable_shouldYield, ch = s.unstable_requestPaint, Se = s.unstable_now, rh = s.unstable_getCurrentPriorityLevel, Fs = s.unstable_ImmediatePriority, Ws = s.unstable_UserBlockingPriority, vu = s.unstable_NormalPriority, sh = s.unstable_LowPriority, Is = s.unstable_IdlePriority, oh = s.log, fh = s.unstable_setDisableYieldValue, gn = null, we = null;
  function zl(t) {
    if (typeof oh == "function" && fh(t), we && typeof we.setStrictMode == "function")
      try {
        we.setStrictMode(gn, t);
      } catch {
      }
  }
  var _e = Math.clz32 ? Math.clz32 : hh, dh = Math.log, mh = Math.LN2;
  function hh(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (dh(t) / mh | 0) | 0;
  }
  var gu = 256, yu = 262144, bu = 4194304;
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
  function pu(t, e, l) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var n = 0, u = t.suspendedLanes, i = t.pingedLanes;
    t = t.warmLanes;
    var c = a & 134217727;
    return c !== 0 ? (a = c & ~u, a !== 0 ? n = ta(a) : (i &= c, i !== 0 ? n = ta(i) : l || (l = c & ~t, l !== 0 && (n = ta(l))))) : (c = a & ~u, c !== 0 ? n = ta(c) : i !== 0 ? n = ta(i) : l || (l = a & ~t, l !== 0 && (n = ta(l)))), n === 0 ? 0 : e !== 0 && e !== n && (e & u) === 0 && (u = n & -n, l = e & -e, u >= l || u === 32 && (l & 4194048) !== 0) ? e : n;
  }
  function yn(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function Ps(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l; ) {
        var a = 31 - _e(l), n = 1 << a;
        e |= t[a], l &= ~n;
      }
    return e;
  }
  function vh(t, e) {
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
  function to() {
    var t = bu;
    return bu <<= 1, (bu & 62914560) === 0 && (bu = 4194304), t;
  }
  function cc(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function bn(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function gh(t, e, l, a, n, u) {
    var i = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var c = t.entanglements, f = t.expirationTimes, p = t.hiddenUpdates;
    for (l = i & ~l; 0 < l; ) {
      var w = 31 - _e(l), T = 1 << w;
      c[w] = 0, f[w] = -1;
      var y = p[w];
      if (y !== null)
        for (p[w] = null, w = 0; w < y.length; w++) {
          var S = y[w];
          S !== null && (S.lane &= -536870913);
        }
      l &= ~T;
    }
    a !== 0 && eo(t, a, 0), u !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(i & ~e));
  }
  function eo(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - _e(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | l & 261930;
  }
  function lo(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var a = 31 - _e(l), n = 1 << a;
      n & e | t[a] & e && (t[a] |= e), l &= ~n;
    }
  }
  function ao(t, e) {
    var l = e & -e;
    return l = (l & 42) !== 0 ? 1 : rc(l), (l & (t.suspendedLanes | e)) !== 0 ? 0 : l;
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
  function no() {
    var t = $.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : mm(t.type));
  }
  function uo(t, e) {
    var l = $.p;
    try {
      return $.p = t, e();
    } finally {
      $.p = l;
    }
  }
  var rl = Math.random().toString(36).slice(2), Wt = "__reactFiber$" + rl, me = "__reactProps$" + rl, Ta = "__reactContainer$" + rl, io = "__reactEvents$" + rl, yh = "__reactListeners$" + rl, bh = "__reactHandles$" + rl, co = "__reactResources$" + rl, pn = "__reactMarker$" + rl, xu = "__reactLoad$" + rl;
  function Su(t) {
    delete t[Wt], delete t[me], delete t[yh], delete t[bh];
  }
  function ea(t) {
    var e;
    if (e = t[Wt]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[Ta] || l[Wt]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = K0(t); t !== null; ) {
            if (l = t[Wt]) return l;
            t = K0(t);
          }
        return e;
      }
      t = l, l = t.parentNode;
    }
    return null;
  }
  function za(t) {
    if (t = t[Wt] || t[Ta]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function xn(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(o(33));
  }
  function Ea(t) {
    var e = t[co];
    return e || (e = t[co] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function kt(t) {
    t[pn] = !0;
  }
  function ro(t) {
    t[xu] = void 0;
  }
  var so = /* @__PURE__ */ new Set(), oo = {};
  function la(t, e) {
    Ca(t, e), Ca(t + "Capture", e);
  }
  function Ca(t, e) {
    for (oo[t] = e, t = 0; t < e.length; t++)
      so.add(e[t]);
  }
  var ph = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), fo = {}, mo = {};
  function xh(t) {
    return nc.call(mo, t) ? !0 : nc.call(fo, t) ? !1 : ph.test(t) ? mo[t] = !0 : (fo[t] = !0, !1);
  }
  var vt = !1;
  function ho() {
    var t = vt;
    return vt = !1, t;
  }
  function wu(t, e, l) {
    if (xh(e))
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
  function _u(t, e, l) {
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
  function sl(t, e, l, a) {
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
  function Ne(t) {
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
  function Sh(t, e, l) {
    var a = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var n = a.get, u = a.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(i) {
          l = "" + i, u.call(this, i);
        }
      }), Object.defineProperty(t, e, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(i) {
          l = "" + i;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[e];
        }
      };
    }
  }
  function oc(t) {
    if (!t._valueTracker) {
      var e = vo(t) ? "checked" : "value";
      t._valueTracker = Sh(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function go(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), a = "";
    return t && (a = vo(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== l ? (e.setValue(t), !0) : !1;
  }
  var wh = /[\n"\\]/g;
  function Me(t) {
    return t.replace(
      wh,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function fc(t, e, l, a, n, u, i, c) {
    t.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? t.type = i : t.removeAttribute("type"), e != null ? i === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Ne(e)) : t.value !== "" + Ne(e) && (t.value = "" + Ne(e)) : i !== "submit" && i !== "reset" || t.removeAttribute("value"), e != null ? i === "number" && t.value == e ? dc(t, Ne(t.value)) : dc(t, Ne(e)) : l != null ? dc(t, Ne(l)) : a != null && t.removeAttribute("value"), n == null && u != null && (t.defaultChecked = !!u), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? t.name = "" + Ne(c) : t.removeAttribute("name");
  }
  function yo(t, e, l, a, n, u, i, c) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), e != null || l != null) {
      if (!(u !== "submit" && u !== "reset" || e != null)) {
        oc(t);
        return;
      }
      l = l != null ? "" + Ne(l) : "", e = e != null ? "" + Ne(e) : l, c || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = c ? t.checked : !!a, t.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.name = i), oc(t);
  }
  function dc(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function Aa(t, e, l, a) {
    if (t = t.options, e) {
      e = {};
      for (var n = 0; n < l.length; n++)
        e["$" + l[n]] = !0;
      for (l = 0; l < t.length; l++)
        n = e.hasOwnProperty("$" + t[l].value), t[l].selected !== n && (t[l].selected = n), n && a && (t[l].defaultSelected = !0);
    } else {
      for (l = "" + Ne(l), e = null, n = 0; n < t.length; n++) {
        if (t[n].value === l) {
          t[n].selected = !0, a && (t[n].defaultSelected = !0);
          return;
        }
        e !== null || t[n].disabled || (e = t[n]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function bo(t, e, l) {
    if (e != null && (e = "" + Ne(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + Ne(l) : "";
  }
  function po(t, e, l, a) {
    if (e == null) {
      if (a != null) {
        if (l != null) throw Error(o(92));
        if (gt(a)) {
          if (1 < a.length) throw Error(o(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), e = l;
    }
    l = Ne(e), t.defaultValue = l, a = t.textContent, a === l && a !== "" && a !== null && (t.value = a), oc(t);
  }
  function ja(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var _h = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function xo(t, e, l) {
    var a = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, l) : typeof l != "number" || l === 0 || _h.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function So(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(o(62));
    if (t = t.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", vt = !0);
      for (var n in e)
        a = e[n], e.hasOwnProperty(n) && l[n] !== a && (xo(t, n, a), vt = !0);
    } else
      for (var u in e)
        e.hasOwnProperty(u) && xo(t, u, e[u]);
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
  var Nh = /* @__PURE__ */ new Map([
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
  ]), Th = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Nu(t) {
    return Th.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function $e() {
  }
  var hc = null;
  function vc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Oa = null, Ma = null;
  function wo(t) {
    var e = za(t);
    if (e && (t = e.stateNode)) {
      var l = t[me] || null;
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
                var n = a[me] || null;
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
              a = l[e], a.form === t.form && go(a);
          }
          break t;
        case "textarea":
          bo(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && Aa(t, !!l.multiple, e, !1);
      }
    }
  }
  var gc = !1;
  function _o(t, e, l) {
    if (gc) return t(e, l);
    gc = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (gc = !1, (Oa !== null || Ma !== null) && (Ni(), Oa && (e = Oa, t = Ma, Ma = Oa = null, wo(e), t)))
        for (e = 0; e < t.length; e++) wo(t[e]);
    }
  }
  function Sn(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var a = l[me] || null;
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
  var ol = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), yc = !1;
  if (ol)
    try {
      var wn = {};
      Object.defineProperty(wn, "passive", {
        get: function() {
          yc = !0;
        }
      }), window.addEventListener("test", wn, wn), window.removeEventListener("test", wn, wn);
    } catch {
      yc = !1;
    }
  var El = null, bc = null, Tu = null;
  function No() {
    if (Tu) return Tu;
    var t, e = bc, l = e.length, a, n = "value" in El ? El.value : El.textContent, u = n.length;
    for (t = 0; t < l && e[t] === n[t]; t++) ;
    var i = l - t;
    for (a = 1; a <= i && e[l - a] === n[u - a]; a++) ;
    return Tu = n.slice(t, 1 < a ? 1 - a : void 0);
  }
  function zu(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Eu() {
    return !0;
  }
  function To() {
    return !1;
  }
  function ie(t) {
    function e(l, a, n, u, i) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = u, this.target = i, this.currentTarget = null;
      for (var c in t)
        t.hasOwnProperty(c) && (l = t[c], this[c] = l ? l(u) : u[c]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Eu : To, this.isPropagationStopped = To, this;
    }
    return J(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = Eu);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = Eu);
      },
      persist: function() {
      },
      isPersistent: Eu
    }), e;
  }
  var Cl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Cu = ie(Cl), _n = J({}, Cl, { view: 0, detail: 0 }), zh = ie(_n), pc, xc, Nn, Au = J({}, _n, {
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
    getModifierState: wc,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== Nn && (Nn && t.type === "mousemove" ? (pc = t.screenX - Nn.screenX, xc = t.screenY - Nn.screenY) : xc = pc = 0, Nn = t), pc);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : xc;
    }
  }), zo = ie(Au), Eh = J({}, Au, { dataTransfer: 0 }), Ch = ie(Eh), Ah = J({}, _n, { relatedTarget: 0 }), Sc = ie(Ah), jh = J({}, Cl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Oh = ie(jh), Mh = J({}, Cl, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), Dh = ie(Mh), Rh = J({}, Cl, { data: 0 }), Eo = ie(Rh), Uh = {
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
  }, Hh = {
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
  }, Bh = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function qh(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = Bh[t]) ? !!e[t] : !1;
  }
  function wc() {
    return qh;
  }
  var Vh = J({}, _n, {
    key: function(t) {
      if (t.key) {
        var e = Uh[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = zu(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? Hh[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: wc,
    charCode: function(t) {
      return t.type === "keypress" ? zu(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? zu(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), Yh = ie(Vh), Lh = J({}, Au, {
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
  }), Co = ie(Lh), Gh = J({}, Cl, { submitter: 0 }), Xh = ie(Gh), Qh = J({}, _n, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: wc
  }), Zh = ie(Qh), kh = J({}, Cl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Kh = ie(kh), Jh = J({}, Au, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), $h = ie(Jh), Fh = J({}, Cl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Wh = ie(Fh), Ih = [9, 13, 27, 32], _c = ol && "CompositionEvent" in window, Tn = null;
  ol && "documentMode" in document && (Tn = document.documentMode);
  var Ph = ol && "TextEvent" in window && !Tn, Ao = ol && (!_c || Tn && 8 < Tn && 11 >= Tn), jo = " ", Oo = !1;
  function Mo(t, e) {
    switch (t) {
      case "keyup":
        return Ih.indexOf(e.keyCode) !== -1;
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
  function Do(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Da = !1;
  function t1(t, e) {
    switch (t) {
      case "compositionend":
        return Do(e);
      case "keypress":
        return e.which !== 32 ? null : (Oo = !0, jo);
      case "textInput":
        return t = e.data, t === jo && Oo ? null : t;
      default:
        return null;
    }
  }
  function e1(t, e) {
    if (Da)
      return t === "compositionend" || !_c && Mo(t, e) ? (t = No(), Tu = bc = El = null, Da = !1, t) : null;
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
  var l1 = {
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
  function Ro(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!l1[t.type] : e === "textarea";
  }
  function Uo(t, e, l, a) {
    Oa ? Ma ? Ma.push(a) : Ma = [a] : Oa = a, e = ji(e, "onChange"), 0 < e.length && (l = new Cu(
      "onChange",
      "change",
      null,
      l,
      a
    ), t.push({ event: l, listeners: e }));
  }
  var zn = null, En = null;
  function a1(t) {
    _0(t, 0);
  }
  function ju(t) {
    var e = xn(t);
    if (go(e)) return t;
  }
  function Ho(t, e) {
    if (t === "change") return e;
  }
  var Bo = !1;
  if (ol) {
    var Nc;
    if (ol) {
      var Tc = "oninput" in document;
      if (!Tc) {
        var qo = document.createElement("div");
        qo.setAttribute("oninput", "return;"), Tc = typeof qo.oninput == "function";
      }
      Nc = Tc;
    } else Nc = !1;
    Bo = Nc && (!document.documentMode || 9 < document.documentMode);
  }
  function Vo() {
    zn && (zn.detachEvent("onpropertychange", Yo), En = zn = null);
  }
  function Yo(t) {
    if (t.propertyName === "value" && ju(En)) {
      var e = [];
      Uo(
        e,
        En,
        t,
        vc(t)
      ), _o(a1, e);
    }
  }
  function n1(t, e, l) {
    t === "focusin" ? (Vo(), zn = e, En = l, zn.attachEvent("onpropertychange", Yo)) : t === "focusout" && Vo();
  }
  function u1(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return ju(En);
  }
  function i1(t, e) {
    if (t === "click") return ju(e);
  }
  function c1(t, e) {
    if (t === "input" || t === "change")
      return ju(e);
  }
  function r1(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var Te = typeof Object.is == "function" ? Object.is : r1;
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
  function Lo(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Go(t, e) {
    var l = Lo(t);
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
      l = Lo(l);
    }
  }
  function Xo(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Xo(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function Qo(t) {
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
  var s1 = ol && "documentMode" in document && 11 >= document.documentMode, Ra = null, Cc = null, An = null, Ac = !1;
  function Zo(t, e, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Ac || Ra == null || Ra !== zc(a) || (a = Ra, "selectionStart" in a && Ec(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), An && Cn(An, a) || (An = a, a = ji(Cc, "onSelect"), 0 < a.length && (e = new Cu(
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
  var Ua = {
    animationend: aa("Animation", "AnimationEnd"),
    animationiteration: aa("Animation", "AnimationIteration"),
    animationstart: aa("Animation", "AnimationStart"),
    transitionrun: aa("Transition", "TransitionRun"),
    transitionstart: aa("Transition", "TransitionStart"),
    transitioncancel: aa("Transition", "TransitionCancel"),
    transitionend: aa("Transition", "TransitionEnd")
  }, jc = {}, ko = {};
  ol && (ko = document.createElement("div").style, "AnimationEvent" in window || (delete Ua.animationend.animation, delete Ua.animationiteration.animation, delete Ua.animationstart.animation), "TransitionEvent" in window || delete Ua.transitionend.transition);
  function na(t) {
    if (jc[t]) return jc[t];
    if (!Ua[t]) return t;
    var e = Ua[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in ko)
        return jc[t] = e[l];
    return t;
  }
  var Ko = na("animationend"), Jo = na("animationiteration"), $o = na("animationstart"), o1 = na("transitionrun"), f1 = na("transitionstart"), d1 = na("transitioncancel"), Fo = na("transitionend"), Wo = /* @__PURE__ */ new Map(), Oc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Oc.push("scrollEnd");
  function Le(t, e) {
    Wo.set(t, e), la(e, [t]);
  }
  var m1 = 0;
  function fl(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Ze.identifierPrefix;
    var l = m1++;
    return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t;
  }
  function Io(t) {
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
  function dl(t, e) {
    return t = Io(t), e = Io(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var Ou = typeof reportError == "function" ? reportError : function(t) {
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
  }, De = [], Ha = 0, Mc = 0;
  function Mu() {
    for (var t = Ha, e = Mc = Ha = 0; e < t; ) {
      var l = De[e];
      De[e++] = null;
      var a = De[e];
      De[e++] = null;
      var n = De[e];
      De[e++] = null;
      var u = De[e];
      if (De[e++] = null, a !== null && n !== null) {
        var i = a.pending;
        i === null ? n.next = n : (n.next = i.next, i.next = n), a.pending = n;
      }
      u !== 0 && Po(l, n, u);
    }
  }
  function Du(t, e, l, a) {
    De[Ha++] = t, De[Ha++] = e, De[Ha++] = l, De[Ha++] = a, Mc |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function Dc(t, e, l, a) {
    return Du(t, e, l, a), Ru(t);
  }
  function ua(t, e) {
    return Du(t, null, null, e), Ru(t);
  }
  function Po(t, e, l) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, u = t.return; u !== null; )
      u.childLanes |= l, a = u.alternate, a !== null && (a.childLanes |= l), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (n = !0)), t = u, u = u.return;
    return t.tag === 3 ? (u = t.stateNode, n && e !== null && (n = 31 - _e(l), t = u.hiddenUpdates, a = t[n], a === null ? t[n] = [e] : a.push(e), e.lane = l | 536870912), u) : null;
  }
  function Ru(t) {
    if (50 < Wn)
      throw Wn = 0, _i = null, Error(o(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Ba = {};
  function h1(t, e, l, a) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function he(t, e, l, a) {
    return new h1(t, e, l, a);
  }
  function Rc(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function ml(t, e) {
    var l = t.alternate;
    return l === null ? (l = he(
      t.tag,
      e,
      t.key,
      t.mode
    ), l.elementType = t.elementType, l.type = t.type, l.stateNode = t.stateNode, l.alternate = t, t.alternate = l) : (l.pendingProps = e, l.type = t.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = t.flags & 1206910976, l.childLanes = t.childLanes, l.lanes = t.lanes, l.child = t.child, l.memoizedProps = t.memoizedProps, l.memoizedState = t.memoizedState, l.updateQueue = t.updateQueue, e = t.dependencies, l.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, l.sibling = t.sibling, l.index = t.index, l.ref = t.ref, l.refCleanup = t.refCleanup, l;
  }
  function tf(t, e) {
    t.flags &= 1206910978;
    var l = t.alternate;
    return l === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = l.childLanes, t.lanes = l.lanes, t.child = l.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = l.memoizedProps, t.memoizedState = l.memoizedState, t.updateQueue = l.updateQueue, t.type = l.type, e = l.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function Uu(t, e, l, a, n, u) {
    var i = 0;
    if (a = t, typeof a == "function") Rc(a) && (i = 1);
    else if (typeof a == "string")
      i = Gv(
        t,
        l,
        Je.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case xe:
          return t = he(31, l, e, n), t.elementType = xe, t.lanes = u, t;
        case Vt:
          return ia(l.children, n, u, e);
        case Ot:
          i = 8, n |= 24;
          break;
        case pe:
          return t = he(12, l, e, n | 2), t.elementType = pe, t.lanes = u, t;
        case L:
          return t = he(13, l, e, n), t.elementType = L, t.lanes = u, t;
        case K:
          return t = he(19, l, e, n), t.elementType = K, t.lanes = u, t;
        case il:
        case g:
          return t = n | 32, t = he(30, l, e, t), t.elementType = g, t.lanes = u, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case rt:
                i = 10;
                break t;
              case Z:
                i = 9;
                break t;
              case A:
                i = 11;
                break t;
              case pt:
                i = 14;
                break t;
              case mt:
                i = 16, a = null;
                break t;
            }
          i = 29, l = Error(
            o(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = he(i, l, e, n), e.elementType = t, e.type = a, e.lanes = u, e;
  }
  function ia(t, e, l, a) {
    return t = he(7, t, a, e), t.lanes = l, t;
  }
  function Uc(t, e, l) {
    return t = he(6, t, null, e), t.lanes = l, t;
  }
  function ef(t) {
    var e = he(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function Hc(t, e, l) {
    return e = he(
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
  var lf = /* @__PURE__ */ new WeakMap();
  function Re(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = lf.get(t);
      return l !== void 0 ? l : (e = {
        value: t,
        source: e,
        stack: $s(e)
      }, lf.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: $s(e)
    };
  }
  var qa = [], Va = 0, Hu = null, jn = 0, Ue = [], He = 0, Al = null, Fe = 1, We = "";
  function hl(t, e) {
    qa[Va++] = jn, qa[Va++] = Hu, Hu = t, jn = e;
  }
  function af(t, e, l) {
    Ue[He++] = Fe, Ue[He++] = We, Ue[He++] = Al, Al = t;
    var a = Fe;
    t = We;
    var n = 32 - _e(a) - 1;
    a &= ~(1 << n), l += 1;
    var u = 32 - _e(e) + n;
    if (30 < u) {
      var i = n - n % 5;
      u = (a & (1 << i) - 1).toString(32), a >>= i, n -= i, Fe = 1 << 32 - _e(e) + n | l << n | a, We = u + t;
    } else
      Fe = 1 << u | l << n | a, We = t;
  }
  function Bu(t) {
    t.return !== null && (hl(t, 1), af(t, 1, 0));
  }
  function Bc(t) {
    for (; t === Hu; )
      Hu = qa[--Va], qa[Va] = null, jn = qa[--Va], qa[Va] = null;
    for (; t === Al; )
      Al = Ue[--He], Ue[He] = null, We = Ue[--He], Ue[He] = null, Fe = Ue[--He], Ue[He] = null;
  }
  function nf(t, e) {
    Ue[He++] = Fe, Ue[He++] = We, Ue[He++] = Al, Fe = e.id, We = e.overflow, Al = t;
  }
  var Kt = null, Ct = null, at = !1, jl = null, Be = !1, qc = Error(o(519));
  function Ol(t) {
    var e = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw On(Re(e, t)), qc;
  }
  function uf(t) {
    var e = t.stateNode, l = t.type, a = t.memoizedProps;
    switch (e[Wt] = t, e[me] = a, l) {
      case "dialog":
        ut("cancel", e), ut("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        ut("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Pn.length; l++)
          ut(Pn[l], e);
        break;
      case "source":
        ut("error", e);
        break;
      case "img":
      case "image":
      case "link":
        ut("error", e), ut("load", e);
        break;
      case "details":
        ut("toggle", e);
        break;
      case "input":
        ut("invalid", e), yo(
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
        ut("invalid", e);
        break;
      case "textarea":
        ut("invalid", e), po(e, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || a.suppressHydrationWarning === !0 || E0(e.textContent, l) ? (a.popover != null && (ut("beforetoggle", e), ut("toggle", e)), a.onScroll != null && ut("scroll", e), a.onScrollEnd != null && ut("scrollend", e), a.onClick != null && (e.onclick = $e), e = !0) : e = !1, e || Ol(t, !0);
  }
  function qu(t) {
    for (Kt = t.return; Kt; )
      switch (Kt.tag) {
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
          Kt = Kt.return;
      }
  }
  function Ya(t) {
    if (t !== Kt) return !1;
    if (!at) return qu(t), at = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || hs(t.type, t.memoizedProps)), l = !l), l && Ct && Ol(t), qu(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      Ct = k0(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      Ct = k0(t);
    } else
      e === 27 ? (e = Ct, Kl(t.type) ? (t = _s, _s = null, Ct = t) : Ct = e) : Ct = Kt ? Ve(t.stateNode.nextSibling) : null;
    return !0;
  }
  function ca() {
    Ct = Kt = null, at = !1;
  }
  function Vc() {
    var t = jl;
    return t !== null && (ye === null ? ye = t : ye.push.apply(
      ye,
      t
    ), jl = null), t;
  }
  function On(t) {
    jl === null ? jl = [t] : jl.push(t);
  }
  var Yc = Ke(null), ra = null, vl = null;
  function Ml(t, e, l) {
    Et(Yc, e._currentValue), e._currentValue = l;
  }
  function gl(t) {
    t._currentValue = Yc.current, Ft(Yc);
  }
  function Vu(t, e, l) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e), t === l) break;
      t = t.return;
    }
  }
  function Lc(t, e, l, a) {
    var n = t.child;
    for (n !== null && (n.return = t); n !== null; ) {
      var u = n.dependencies;
      if (u !== null) {
        var i = n.child;
        u = u.firstContext;
        t: for (; u !== null; ) {
          var c = u;
          u = n;
          for (var f = 0; f < e.length; f++)
            if (c.context === e[f]) {
              u.lanes |= l, c = u.alternate, c !== null && (c.lanes |= l), Vu(
                u.return,
                l,
                t
              ), a || (i = null);
              break t;
            }
          u = c.next;
        }
      } else if (n.tag === 18) {
        if (i = n.return, i === null) throw Error(o(341));
        i.lanes |= l, u = i.alternate, u !== null && (u.lanes |= l), Vu(i, l, t), i = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= l, i = n.alternate, i !== null && (i.lanes |= l), Vu(
          n.return,
          l,
          t
        ), i = n.child, i = i !== null ? i.sibling : null) : i = n.child;
      if (i !== null) i.return = n;
      else
        for (i = n; i !== null; ) {
          if (i === t) {
            i = null;
            break;
          }
          if (n = i.sibling, n !== null) {
            n.return = i.return, i = n;
            break;
          }
          i = i.return;
        }
      n = i;
    }
  }
  function sa(t, e, l, a) {
    t = null;
    for (var n = e, u = !1; n !== null; ) {
      if (!u) {
        if ((n.flags & 524288) !== 0) u = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var i = n.alternate;
        if (i === null) throw Error(o(387));
        if (i = i.memoizedProps, i !== null) {
          var c = n.type;
          Te(n.pendingProps.value, i.value) || (t !== null ? t.push(c) : t = [c]);
        }
      } else if (n === du.current) {
        if (i = n.alternate, i === null) throw Error(o(387));
        i.memoizedState.memoizedState !== n.memoizedState.memoizedState && (t !== null ? t.push(dn) : t = [dn]);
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
  function Yu(t) {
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
    ra = t, vl = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function It(t) {
    return cf(ra, t);
  }
  function Lu(t, e) {
    return ra === null && oa(t), cf(t, e);
  }
  function cf(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, vl === null) {
      if (t === null) throw Error(o(308));
      vl = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else vl = vl.next = e;
    return l;
  }
  var v1 = typeof AbortController < "u" ? AbortController : function() {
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
  }, g1 = s.unstable_scheduleCallback, y1 = s.unstable_NormalPriority, Yt = {
    $$typeof: rt,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Gc() {
    return {
      controller: new v1(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Mn(t) {
    t.refCount--, t.refCount === 0 && g1(y1, function() {
      t.controller.abort();
    });
  }
  function rf(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var l = t.transitionTypes;
      for (l === null && (l = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var a = e[t];
        l.indexOf(a) === -1 && l.push(a);
      }
    }
  }
  var Dn = null;
  function b1(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Rn = null, Xc = 0, fa = 0, La = null;
  function p1(t, e) {
    if (Rn === null) {
      var l = Rn = [];
      Xc = 0, fa = us(), La = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return Xc++, e.then(sf, sf), e;
  }
  function sf() {
    if (--Xc === 0 && (Dn = null, Rn !== null)) {
      La !== null && (La.status = "fulfilled");
      var t = Rn;
      Rn = null, fa = 0, La = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function x1(t, e) {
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
  var of = V.S;
  V.S = function(t, e) {
    if (l0 = Se(), typeof e == "object" && e !== null && typeof e.then == "function" && p1(t, e), Dn !== null)
      for (var l = un; l !== null; )
        rf(l, Dn), l = l.next;
    if (l = t.types, l !== null) {
      for (var a = un; a !== null; )
        rf(a, l), a = a.next;
      if (fa !== 0) {
        a = Dn, a === null && (a = Dn = []);
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.indexOf(u) === -1 && a.push(u);
        }
      }
    }
    of !== null && of(t, e);
  };
  var da = Ke(null);
  function Qc() {
    var t = da.current;
    return t !== null ? t : Tt.pooledCache;
  }
  function Gu(t, e) {
    e === null ? Et(da, da.current) : Et(da, e.pool);
  }
  function ff() {
    var t = Qc();
    return t === null ? null : { parent: Yt._currentValue, pool: t };
  }
  var Ga = Error(o(460)), Zc = Error(o(474)), Xu = Error(o(542)), Qu = { then: function() {
  } };
  function df(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function mf(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then($e, $e), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, vf(t), t === void 0 && !("reason" in e) ? Error(o(600)) : t;
      default:
        if (typeof e.status == "string") e.then($e, $e);
        else {
          if (t = Tt, t !== null && 100 < t.shellSuspendCounter)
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
            throw t = e.reason, vf(t), t;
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
  function hf() {
    if (ha === null) throw Error(o(459));
    var t = ha;
    return ha = null, t;
  }
  function vf(t) {
    if (t === Ga || t === Xu)
      throw Error(o(483));
  }
  var Xa = null, Un = 0;
  function Zu(t) {
    var e = Un;
    return Un += 1, Xa === null && (Xa = []), mf(Xa, t, e);
  }
  function Dl(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function ku(t, e) {
    throw e.$$typeof === lt ? Error(o(525)) : (t = Object.prototype.toString.call(e), Error(
      o(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function gf(t) {
    function e(b, m) {
      if (t) {
        var x = b.deletions;
        x === null ? (b.deletions = [m], b.flags |= 16) : x.push(m);
      }
    }
    function l(b, m) {
      if (!t) return null;
      for (; m !== null; )
        e(b, m), m = m.sibling;
      return null;
    }
    function a(b) {
      for (var m = /* @__PURE__ */ new Map(); b !== null; )
        b.key === null ? m.set(b.index, b) : m.set(b.key, b), b = b.sibling;
      return m;
    }
    function n(b, m) {
      return b = ml(b, m), b.index = 0, b.sibling = null, b;
    }
    function u(b, m, x) {
      return b.index = x, t ? (x = b.alternate, x !== null ? (x = x.index, x < m ? (b.flags |= 2, m) : x) : (b.flags |= 134217730, m)) : (b.flags |= 1048576, m);
    }
    function i(b) {
      return t && b.alternate === null && (b.flags |= 134217730), b;
    }
    function c(b, m, x, N) {
      return m === null || m.tag !== 6 ? (m = Uc(x, b.mode, N), m.return = b, m) : (m = n(m, x), m.return = b, m);
    }
    function f(b, m, x, N) {
      var B = x.type;
      return B === Vt ? (b = w(
        b,
        m,
        x.props.children,
        N,
        x.key
      ), Dl(b, x), b) : m !== null && (m.elementType === B || typeof B == "object" && B !== null && B.$$typeof === mt && ma(B) === m.type) ? (m = n(m, x.props), Dl(m, x), m.return = b, m) : (m = Uu(
        x.type,
        x.key,
        x.props,
        null,
        b.mode,
        N
      ), Dl(m, x), m.return = b, m);
    }
    function p(b, m, x, N) {
      return m === null || m.tag !== 4 || m.stateNode.containerInfo !== x.containerInfo || m.stateNode.implementation !== x.implementation ? (m = Hc(x, b.mode, N), m.return = b, m) : (m = n(m, x.children || []), m.return = b, m);
    }
    function w(b, m, x, N, B) {
      return m === null || m.tag !== 7 ? (m = ia(
        x,
        b.mode,
        N,
        B
      ), m.return = b, m) : (m = n(m, x), m.return = b, m);
    }
    function T(b, m, x) {
      if (typeof m == "string" && m !== "" || typeof m == "number" || typeof m == "bigint")
        return m = Uc(
          "" + m,
          b.mode,
          x
        ), m.return = b, m;
      if (typeof m == "object" && m !== null) {
        switch (m.$$typeof) {
          case Ut:
            return x = Uu(
              m.type,
              m.key,
              m.props,
              null,
              b.mode,
              x
            ), Dl(x, m), x.return = b, x;
          case I:
            return m = Hc(
              m,
              b.mode,
              x
            ), m.return = b, m;
          case mt:
            return m = ma(m), T(b, m, x);
        }
        if (gt(m) || X(m))
          return m = ia(
            m,
            b.mode,
            x,
            null
          ), m.return = b, m;
        if (typeof m.then == "function")
          return T(b, Zu(m), x);
        if (m.$$typeof === rt)
          return T(
            b,
            Lu(b, m),
            x
          );
        ku(b, m);
      }
      return null;
    }
    function y(b, m, x, N) {
      var B = m !== null ? m.key : null;
      if (typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint")
        return B !== null ? null : c(b, m, "" + x, N);
      if (typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case Ut:
            return x.key === B ? f(b, m, x, N) : null;
          case I:
            return x.key === B ? p(b, m, x, N) : null;
          case mt:
            return x = ma(x), y(b, m, x, N);
        }
        if (gt(x) || X(x))
          return B !== null ? null : w(b, m, x, N, null);
        if (typeof x.then == "function")
          return y(
            b,
            m,
            Zu(x),
            N
          );
        if (x.$$typeof === rt)
          return y(
            b,
            m,
            Lu(b, x),
            N
          );
        ku(b, x);
      }
      return null;
    }
    function S(b, m, x, N, B) {
      if (typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint")
        return b = b.get(x) || null, c(m, b, "" + N, B);
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case Ut:
            return b = b.get(
              N.key === null ? x : N.key
            ) || null, f(m, b, N, B);
          case I:
            return b = b.get(
              N.key === null ? x : N.key
            ) || null, p(m, b, N, B);
          case mt:
            return N = ma(N), S(
              b,
              m,
              x,
              N,
              B
            );
        }
        if (gt(N) || X(N))
          return b = b.get(x) || null, w(m, b, N, B, null);
        if (typeof N.then == "function")
          return S(
            b,
            m,
            x,
            Zu(N),
            B
          );
        if (N.$$typeof === rt)
          return S(
            b,
            m,
            x,
            Lu(m, N),
            B
          );
        ku(m, N);
      }
      return null;
    }
    function U(b, m, x, N) {
      for (var B = null, ct = null, Y = m, k = m = 0, Xt = null; Y !== null && k < x.length; k++) {
        Y.index > k ? (Xt = Y, Y = null) : Xt = Y.sibling;
        var st = y(
          b,
          Y,
          x[k],
          N
        );
        if (st === null) {
          Y === null && (Y = Xt);
          break;
        }
        t && Y && st.alternate === null && e(b, Y), m = u(st, m, k), ct === null ? B = st : ct.sibling = st, ct = st, Y = Xt;
      }
      if (k === x.length)
        return l(b, Y), at && hl(b, k), B;
      if (Y === null) {
        for (; k < x.length; k++)
          Y = T(b, x[k], N), Y !== null && (m = u(
            Y,
            m,
            k
          ), ct === null ? B = Y : ct.sibling = Y, ct = Y);
        return at && hl(b, k), B;
      }
      for (Y = a(Y); k < x.length; k++)
        Xt = S(
          Y,
          b,
          k,
          x[k],
          N
        ), Xt !== null && (t && (st = Xt.alternate, st !== null && Y.delete(st.key === null ? k : st.key)), m = u(
          Xt,
          m,
          k
        ), ct === null ? B = Xt : ct.sibling = Xt, ct = Xt);
      return t && Y.forEach(function(Il) {
        return e(b, Il);
      }), at && hl(b, k), B;
    }
    function q(b, m, x, N) {
      if (x == null) throw Error(o(151));
      for (var B = null, ct = null, Y = m, k = m = 0, Xt = null, st = x.next(); Y !== null && !st.done; k++, st = x.next()) {
        Y.index > k ? (Xt = Y, Y = null) : Xt = Y.sibling;
        var Il = y(b, Y, st.value, N);
        if (Il === null) {
          Y === null && (Y = Xt);
          break;
        }
        t && Y && Il.alternate === null && e(b, Y), m = u(Il, m, k), ct === null ? B = Il : ct.sibling = Il, ct = Il, Y = Xt;
      }
      if (st.done)
        return l(b, Y), at && hl(b, k), B;
      if (Y === null) {
        for (; !st.done; k++, st = x.next())
          st = T(b, st.value, N), st !== null && (m = u(st, m, k), ct === null ? B = st : ct.sibling = st, ct = st);
        return at && hl(b, k), B;
      }
      for (Y = a(Y); !st.done; k++, st = x.next())
        st = S(Y, b, k, st.value, N), st !== null && (t && (Xt = st.alternate, Xt !== null && Y.delete(
          Xt.key === null ? k : Xt.key
        )), m = u(st, m, k), ct === null ? B = st : ct.sibling = st, ct = st);
      return t && Y.forEach(function(tg) {
        return e(b, tg);
      }), at && hl(b, k), B;
    }
    function et(b, m, x, N) {
      if (typeof x == "object" && x !== null && x.type === Vt && x.key === null && x.props.ref === void 0 && (x = x.props.children), typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case Ut:
            t: {
              for (var B = x.key; m !== null; ) {
                if (m.key === B) {
                  if (B = x.type, B === Vt) {
                    if (m.tag === 7) {
                      l(
                        b,
                        m.sibling
                      ), N = n(
                        m,
                        x.props.children
                      ), Dl(N, x), N.return = b, b = N;
                      break t;
                    }
                  } else if (m.elementType === B || typeof B == "object" && B !== null && B.$$typeof === mt && ma(B) === m.type) {
                    l(
                      b,
                      m.sibling
                    ), N = n(m, x.props), Dl(N, x), N.return = b, b = N;
                    break t;
                  }
                  l(b, m);
                  break;
                } else e(b, m);
                m = m.sibling;
              }
              x.type === Vt ? (N = ia(
                x.props.children,
                b.mode,
                N,
                x.key
              ), Dl(N, x), N.return = b, b = N) : (N = Uu(
                x.type,
                x.key,
                x.props,
                null,
                b.mode,
                N
              ), Dl(N, x), N.return = b, b = N);
            }
            return i(b);
          case I:
            t: {
              for (B = x.key; m !== null; ) {
                if (m.key === B)
                  if (m.tag === 4 && m.stateNode.containerInfo === x.containerInfo && m.stateNode.implementation === x.implementation) {
                    l(
                      b,
                      m.sibling
                    ), N = n(m, x.children || []), N.return = b, b = N;
                    break t;
                  } else {
                    l(b, m);
                    break;
                  }
                else e(b, m);
                m = m.sibling;
              }
              N = Hc(x, b.mode, N), N.return = b, b = N;
            }
            return i(b);
          case mt:
            return x = ma(x), et(
              b,
              m,
              x,
              N
            );
        }
        if (gt(x))
          return U(
            b,
            m,
            x,
            N
          );
        if (X(x)) {
          if (B = X(x), typeof B != "function") throw Error(o(150));
          return x = B.call(x), q(
            b,
            m,
            x,
            N
          );
        }
        if (typeof x.then == "function")
          return et(
            b,
            m,
            Zu(x),
            N
          );
        if (x.$$typeof === rt)
          return et(
            b,
            m,
            Lu(b, x),
            N
          );
        ku(b, x);
      }
      return typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint" ? (x = "" + x, m !== null && m.tag === 6 ? (l(b, m.sibling), N = n(m, x), N.return = b, b = N) : (l(b, m), N = Uc(x, b.mode, N), N.return = b, b = N), i(b)) : l(b, m);
    }
    return function(b, m, x, N) {
      try {
        Un = 0;
        var B = et(
          b,
          m,
          x,
          N
        );
        return Xa = null, B;
      } catch (Y) {
        if (Y === Ga || Y === Xu) throw Y;
        var ct = he(29, Y, null, b.mode);
        return ct.lanes = N, ct.return = b, ct;
      } finally {
      }
    };
  }
  var va = gf(!0), yf = gf(!1), Rl = !1;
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
  function Ul(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Hl(t, e, l) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (yt & 2) !== 0) {
      var n = a.pending;
      return n === null ? e.next = e : (e.next = n.next, n.next = e), a.pending = e, e = Ru(t), Po(t, null, l), e;
    }
    return Du(t, a, e, l), Ru(t);
  }
  function Hn(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, lo(t, l);
    }
  }
  function Jc(t, e) {
    var l = t.updateQueue, a = t.alternate;
    if (a !== null && (a = a.updateQueue, l === a)) {
      var n = null, u = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var i = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          u === null ? n = u = i : u = u.next = i, l = l.next;
        } while (l !== null);
        u === null ? n = u = e : u = u.next = e;
      } else n = u = e;
      l = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: u,
        shared: a.shared,
        callbacks: a.callbacks
      }, t.updateQueue = l;
      return;
    }
    t = l.lastBaseUpdate, t === null ? l.firstBaseUpdate = e : t.next = e, l.lastBaseUpdate = e;
  }
  var $c = !1;
  function Bn() {
    if ($c) {
      var t = La;
      if (t !== null) throw t;
    }
  }
  function qn(t, e, l, a) {
    $c = !1;
    var n = t.updateQueue;
    Rl = !1;
    var u = n.firstBaseUpdate, i = n.lastBaseUpdate, c = n.shared.pending;
    if (c !== null) {
      n.shared.pending = null;
      var f = c, p = f.next;
      f.next = null, i === null ? u = p : i.next = p, i = f;
      var w = t.alternate;
      w !== null && (w = w.updateQueue, c = w.lastBaseUpdate, c !== i && (c === null ? w.firstBaseUpdate = p : c.next = p, w.lastBaseUpdate = f));
    }
    if (u !== null) {
      var T = n.baseState;
      i = 0, w = p = f = null, c = u;
      do {
        var y = c.lane & -536870913, S = y !== c.lane;
        if (S ? (it & y) === y : (a & y) === y) {
          y !== 0 && y === fa && ($c = !0), w !== null && (w = w.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          t: {
            var U = t, q = c;
            y = e;
            var et = l;
            switch (q.tag) {
              case 1:
                if (U = q.payload, typeof U == "function") {
                  T = U.call(et, T, y);
                  break t;
                }
                T = U;
                break t;
              case 3:
                U.flags = U.flags & -65537 | 128;
              case 0:
                if (U = q.payload, y = typeof U == "function" ? U.call(et, T, y) : U, y == null) break t;
                T = J({}, T, y);
                break t;
              case 2:
                Rl = !0;
            }
          }
          y = c.callback, y !== null && (t.flags |= 64, S && (t.flags |= 8192), S = n.callbacks, S === null ? n.callbacks = [y] : S.push(y));
        } else
          S = {
            lane: y,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, w === null ? (p = w = S, f = T) : w = w.next = S, i |= y;
        if (c = c.next, c === null) {
          if (c = n.shared.pending, c === null)
            break;
          S = c, c = S.next, S.next = null, n.lastBaseUpdate = S, n.shared.pending = null;
        }
      } while (!0);
      w === null && (f = T), n.baseState = f, n.firstBaseUpdate = p, n.lastBaseUpdate = w, u === null && (n.shared.lanes = 0), Xl |= i, t.lanes = i, t.memoizedState = T;
    }
  }
  function bf(t, e) {
    if (typeof t != "function")
      throw Error(o(191, t));
    t.call(e);
  }
  function pf(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        bf(l[t], e);
  }
  var Bl = Ke(null), Ku = Ke(0);
  function xf(t, e) {
    t = Sl, Et(Ku, t), Et(Bl, e), Sl = t | e.baseLanes;
  }
  function Fc() {
    Et(Ku, Sl), Et(Bl, Bl.current);
  }
  function Wc() {
    Sl = Ku.current, Ft(Bl), Ft(Ku);
  }
  var Pt = Ke(null), ue = null;
  function ql(t) {
    var e = t.alternate;
    Et(te, te.current & 1), Et(Pt, t), ue === null && (e === null || Bl.current !== null || e.memoizedState !== null) && (ue = t);
  }
  function Ic(t) {
    Et(te, te.current), Et(Pt, t), ue === null && (ue = t);
  }
  function Sf(t) {
    t.tag === 22 ? (Et(te, te.current), Et(Pt, t), ue === null && (ue = t)) : Vl();
  }
  function Vl() {
    Et(te, te.current), Et(Pt, Pt.current);
  }
  function ze(t) {
    Ft(Pt), ue === t && (ue = null), Ft(te);
  }
  var te = Ke(0);
  function Vn(t, e) {
    Et(Pt, Pt.current), Et(te, e);
  }
  function Pc(t) {
    Ft(te), Ft(Pt), ue === t && (ue = null);
  }
  function Ju(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || Ss(l) || ws(l)))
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
  var yl = 0, tt = null, Nt = null, Lt = null, $u = !1, Qa = !1, ga = !1, Fu = 0, Yn = 0, Za = null, S1 = 0;
  function Ht() {
    throw Error(o(321));
  }
  function tr(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!Te(t[l], e[l])) return !1;
    return !0;
  }
  function er(t, e, l, a, n, u) {
    return yl = u, tt = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, V.H = t === null || t.memoizedState === null ? nd : ud, ga = !1, u = l(a, n), ga = !1, Qa && (u = _f(
      e,
      l,
      a,
      n
    )), wf(t), u;
  }
  function wf(t) {
    V.H = ai;
    var e = Nt !== null && Nt.next !== null;
    if (yl = 0, Lt = Nt = tt = null, $u = !1, Yn = 0, Za = null, e) throw Error(o(300));
    t === null || Gt || (t = t.dependencies, t !== null && Yu(t) && (Gt = !0));
  }
  function _f(t, e, l, a) {
    tt = t;
    var n = 0;
    do {
      if (Qa && (Za = null), Yn = 0, Qa = !1, 25 <= n) throw Error(o(301));
      if (n += 1, Lt = Nt = null, t.updateQueue != null) {
        var u = t.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      V.H = A1, u = e(l, a);
    } while (Qa);
    return u;
  }
  function w1() {
    var t = V.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Ln(e) : e, t = t.useState()[0], (Nt !== null ? Nt.memoizedState : null) !== t && (tt.flags |= 1024), e;
  }
  function lr() {
    var t = Fu !== 0;
    return Fu = 0, t;
  }
  function ar(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function nr(t) {
    if ($u) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      $u = !1;
    }
    yl = 0, Lt = Nt = tt = null, Qa = !1, Yn = Fu = 0, Za = null;
  }
  function ce() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Lt === null ? tt.memoizedState = Lt = t : Lt = Lt.next = t, Lt;
  }
  function qt() {
    if (Nt === null) {
      var t = tt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Nt.next;
    var e = Lt === null ? tt.memoizedState : Lt.next;
    if (e !== null)
      Lt = e, Nt = t;
    else {
      if (t === null)
        throw tt.alternate === null ? Error(o(467)) : Error(o(310));
      Nt = t, t = {
        memoizedState: Nt.memoizedState,
        baseState: Nt.baseState,
        baseQueue: Nt.baseQueue,
        queue: Nt.queue,
        next: null
      }, Lt === null ? tt.memoizedState = Lt = t : Lt = Lt.next = t;
    }
    return Lt;
  }
  function Wu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Ln(t) {
    var e = Yn;
    return Yn += 1, Za === null && (Za = []), t = mf(Za, t, e), e = tt, (Lt === null ? e.memoizedState : Lt.next) === null && (e = e.alternate, V.H = e === null || e.memoizedState === null ? nd : ud), t;
  }
  function Iu(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Ln(t);
      if (t.$$typeof === O) return;
      if (t.$$typeof === rt) return It(t);
    }
    throw Error(o(438, String(t)));
  }
  function ur(t) {
    var e = null, l = tt.updateQueue;
    if (l !== null && (e = l.memoCache), e == null) {
      var a = tt.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (e = {
        data: a.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = Wu(), tt.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), a = 0; a < t; a++)
        l[a] = Pl;
    return e.index++, l;
  }
  function bl(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Pu(t) {
    var e = qt();
    return ir(e, Nt, t);
  }
  function ir(t, e, l) {
    var a = t.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = l;
    var n = t.baseQueue, u = a.pending;
    if (u !== null) {
      if (n !== null) {
        var i = n.next;
        n.next = u.next, u.next = i;
      }
      e.baseQueue = n = u, a.pending = null;
    }
    if (u = t.baseState, n === null) t.memoizedState = u;
    else {
      e = n.next;
      var c = i = null, f = null, p = e, w = !1;
      do {
        var T = p.lane & -536870913;
        if (T !== p.lane ? (it & T) === T : (yl & T) === T) {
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
            }), T === fa && (w = !0);
          else if ((yl & y) === y) {
            p = p.next, y === fa && (w = !0);
            continue;
          } else
            T = {
              lane: 0,
              revertLane: p.revertLane,
              gesture: null,
              action: p.action,
              hasEagerState: p.hasEagerState,
              eagerState: p.eagerState,
              next: null
            }, f === null ? (c = f = T, i = u) : f = f.next = T, tt.lanes |= y, Xl |= y;
          T = p.action, ga && l(u, T), u = p.hasEagerState ? p.eagerState : l(u, T);
        } else
          y = {
            lane: T,
            revertLane: p.revertLane,
            gesture: p.gesture,
            action: p.action,
            hasEagerState: p.hasEagerState,
            eagerState: p.eagerState,
            next: null
          }, f === null ? (c = f = y, i = u) : f = f.next = y, tt.lanes |= T, Xl |= T;
        p = p.next;
      } while (p !== null && p !== e);
      if (f === null ? i = u : f.next = c, !Te(u, t.memoizedState) && (Gt = !0, w && (l = La, l !== null)))
        throw l;
      t.memoizedState = u, t.baseState = i, t.baseQueue = f, a.lastRenderedState = u;
    }
    return n === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function cr(t) {
    var e = qt(), l = e.queue;
    if (l === null) throw Error(o(311));
    l.lastRenderedReducer = t;
    var a = l.dispatch, n = l.pending, u = e.memoizedState;
    if (n !== null) {
      l.pending = null;
      var i = n = n.next;
      do
        u = t(u, i.action), i = i.next;
      while (i !== n);
      Te(u, e.memoizedState) || (Gt = !0), e.memoizedState = u, e.baseQueue === null && (e.baseState = u), l.lastRenderedState = u;
    }
    return [u, a];
  }
  function Nf(t, e, l) {
    var a = tt, n = qt(), u = at;
    if (u) {
      if (l === void 0) throw Error(o(407));
      l = l();
    } else l = e();
    var i = !Te(
      (Nt || n).memoizedState,
      l
    );
    if (i && (n.memoizedState = l, Gt = !0), n = n.queue, or(Ef.bind(null, a, n, t), [
      t
    ]), t = n.getSnapshot !== e || i || Lt !== null && (Lt.memoizedState.tag & 1) !== 0, ka(
      t ? 9 : 8,
      { destroy: void 0 },
      zf.bind(null, a, n, l, e),
      null
    ), t) {
      if (a.flags |= 2048, Tt === null) throw Error(o(349));
      u || (yl & 127) !== 0 || Tf(a, e, l);
    }
    return l;
  }
  function Tf(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = tt.updateQueue, e === null ? (e = Wu(), tt.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function zf(t, e, l, a) {
    e.value = l, e.getSnapshot = a, Cf(e) && Af(t);
  }
  function Ef(t, e, l) {
    return l(function() {
      Cf(e) && Af(t);
    });
  }
  function Cf(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !Te(t, l);
    } catch {
      return !0;
    }
  }
  function Af(t) {
    var e = ua(t, 2);
    e !== null && be(e, t, 2);
  }
  function rr(t) {
    var e = ce();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), ga) {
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
      lastRenderedReducer: bl,
      lastRenderedState: t
    }, e;
  }
  function jf(t, e, l, a) {
    return t.baseState = l, ir(
      t,
      Nt,
      typeof a == "function" ? a : bl
    );
  }
  function _1(t, e, l, a, n) {
    if (li(t)) throw Error(o(485));
    if (t = e.action, t !== null) {
      var u = {
        payload: n,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(i) {
          u.listeners.push(i);
        }
      };
      V.T !== null ? l(!0) : u.isTransition = !1, a(u), l = e.pending, l === null ? (u.next = e.pending = u, Of(e, u)) : (u.next = l.next, e.pending = l.next = u);
    }
  }
  function Of(t, e) {
    var l = e.action, a = e.payload, n = t.state;
    if (e.isTransition) {
      var u = V.T, i = {};
      i.types = u !== null ? u.types : null, V.T = i;
      try {
        var c = l(n, a), f = V.S;
        f !== null && f(i, c), Mf(t, e, c);
      } catch (p) {
        sr(t, e, p);
      } finally {
        u !== null && i.types !== null && (u.types = i.types), V.T = u;
      }
    } else
      try {
        u = l(n, a), Mf(t, e, u);
      } catch (p) {
        sr(t, e, p);
      }
  }
  function Mf(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        Df(t, e, a);
      },
      function(a) {
        return sr(t, e, a);
      }
    ) : Df(t, e, l);
  }
  function Df(t, e, l) {
    e.status = "fulfilled", e.value = l, Rf(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, Of(t, l)));
  }
  function sr(t, e, l) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = l, Rf(e), e = e.next;
      while (e !== a);
    }
    t.action = null;
  }
  function Rf(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Uf(t, e) {
    return e;
  }
  function Hf(t, e) {
    if (at) {
      var l = Tt.formState;
      if (l !== null) {
        t: {
          var a = tt;
          if (at) {
            if (Ct) {
              e: {
                for (var n = Ct, u = Be; n.nodeType !== 8; ) {
                  if (!u) {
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
                u = n.data, n = u === "F!" || u === "F" ? n : null;
              }
              if (n) {
                Ct = Ve(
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
    return l = ce(), l.memoizedState = l.baseState = e, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Uf,
      lastRenderedState: e
    }, l.queue = a, l = ed.bind(
      null,
      tt,
      a
    ), a.dispatch = l, a = rr(!1), u = vr.bind(
      null,
      tt,
      !1,
      a.queue
    ), a = ce(), n = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = n, l = _1.bind(
      null,
      tt,
      n,
      u,
      l
    ), n.dispatch = l, a.memoizedState = t, [e, l, !1];
  }
  function Bf(t) {
    var e = qt();
    return qf(e, Nt, t);
  }
  function qf(t, e, l) {
    if (e = ir(
      t,
      e,
      Uf
    )[0], t = Pu(bl)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = Ln(e);
      } catch (i) {
        throw i === Ga ? Xu : i;
      }
    else a = e;
    e = qt();
    var n = e.queue, u = n.dispatch;
    return l !== e.memoizedState && (tt.flags |= 2048, ka(
      9,
      { destroy: void 0 },
      N1.bind(null, n, l),
      null
    )), [a, u, t];
  }
  function N1(t, e) {
    t.action = e;
  }
  function Vf(t) {
    var e = qt(), l = Nt;
    if (l !== null)
      return qf(e, l, t);
    qt(), e = e.memoizedState, l = qt();
    var a = l.queue.dispatch;
    return l.memoizedState = t, [e, a, !1];
  }
  function ka(t, e, l, a) {
    return t = { tag: t, create: l, deps: a, inst: e, next: null }, e = tt.updateQueue, e === null && (e = Wu(), tt.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (a = l.next, l.next = t, t.next = a, e.lastEffect = t), t;
  }
  function Yf() {
    return qt().memoizedState;
  }
  function ti(t, e, l, a) {
    var n = ce();
    tt.flags |= t, n.memoizedState = ka(
      1 | e,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function ei(t, e, l, a) {
    var n = qt();
    a = a === void 0 ? null : a;
    var u = n.memoizedState.inst;
    Nt !== null && a !== null && tr(a, Nt.memoizedState.deps) ? n.memoizedState = ka(e, u, l, a) : (tt.flags |= t, n.memoizedState = ka(
      1 | e,
      u,
      l,
      a
    ));
  }
  function Lf(t, e) {
    ti(8390656, 8, t, e);
  }
  function or(t, e) {
    ei(2048, 8, t, e);
  }
  function T1(t) {
    tt.flags |= 4;
    var e = tt.updateQueue;
    if (e === null)
      e = Wu(), tt.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function Gf(t) {
    var e = qt().memoizedState;
    return T1({ ref: e, nextImpl: t }), function() {
      if ((yt & 2) !== 0) throw Error(o(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function Xf(t, e) {
    return ei(4, 2, t, e);
  }
  function Qf(t, e) {
    return ei(4, 4, t, e);
  }
  function Zf(t, e) {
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
  function kf(t, e, l) {
    l = l != null ? l.concat([t]) : null, ei(4, 4, Zf.bind(null, e, t), l);
  }
  function fr() {
  }
  function Kf(t, e) {
    var l = qt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    return e !== null && tr(e, a[1]) ? a[0] : (l.memoizedState = [t, e], t);
  }
  function Jf(t, e) {
    var l = qt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    if (e !== null && tr(e, a[1]))
      return a[0];
    if (a = t(), ga) {
      zl(!0);
      try {
        t();
      } finally {
        zl(!1);
      }
    }
    return l.memoizedState = [a, e], a;
  }
  function dr(t, e, l) {
    return l === void 0 || (yl & 1073741824) !== 0 && (it & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = n0(), tt.lanes |= t, Xl |= t, l);
  }
  function $f(t, e, l, a) {
    return Te(l, e) ? l : Bl.current !== null ? (t = dr(t, l, a), Te(t, e) || (Gt = !0), t) : (yl & 106) === 0 || (yl & 1073741824) !== 0 && (it & 261930) === 0 ? (Gt = !0, t.memoizedState = l) : (t = n0(), tt.lanes |= t, Xl |= t, e);
  }
  function Ff(t, e, l, a, n) {
    var u = $.p;
    $.p = u !== 0 && 8 > u ? u : 8;
    var i = V.T, c = {};
    c.types = i !== null ? i.types : null, V.T = c, vr(t, !1, e, l);
    try {
      var f = n(), p = V.S;
      if (p !== null && p(c, f), f !== null && typeof f == "object" && typeof f.then == "function") {
        var w = x1(
          f,
          a
        );
        Gn(
          t,
          e,
          w,
          je(t)
        );
      } else
        Gn(
          t,
          e,
          a,
          je(t)
        );
    } catch (T) {
      Gn(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: T },
        je()
      );
    } finally {
      $.p = u, i !== null && c.types !== null && (i.types = c.types), V.T = i;
    }
  }
  function z1() {
  }
  function mr(t, e, l, a) {
    if (t.tag !== 5) throw Error(o(476));
    var n = Wf(t).queue;
    Ff(
      t,
      n,
      e,
      cl,
      l === null ? z1 : function() {
        return If(t), l(a);
      }
    );
  }
  function Wf(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: cl,
      baseState: cl,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: bl,
        lastRenderedState: cl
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
        lastRenderedReducer: bl,
        lastRenderedState: l
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function If(t) {
    var e = Wf(t);
    e.next === null && (e = t.alternate.memoizedState), Gn(
      t,
      e.next.queue,
      {},
      je()
    );
  }
  function hr() {
    return It(dn);
  }
  function Pf() {
    return qt().memoizedState;
  }
  function td() {
    return qt().memoizedState;
  }
  function E1(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = je();
          t = Ul(l);
          var a = Hl(e, t, l);
          a !== null && (be(a, e, l), Hn(a, e, l)), e = { cache: Gc() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function C1(t, e, l) {
    var a = je();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, li(t) ? ld(e, l) : (l = Dc(t, e, l, a), l !== null && (be(l, t, a), ad(l, e, a)));
  }
  function ed(t, e, l) {
    var a = je();
    Gn(t, e, l, a);
  }
  function Gn(t, e, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (li(t)) ld(e, n);
    else {
      var u = t.alternate;
      if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = e.lastRenderedReducer, u !== null))
        try {
          var i = e.lastRenderedState, c = u(i, l);
          if (n.hasEagerState = !0, n.eagerState = c, Te(c, i))
            return Du(t, e, n, 0), Tt === null && Mu(), !1;
        } catch {
        } finally {
        }
      if (l = Dc(t, e, n, a), l !== null)
        return be(l, t, a), ad(l, e, a), !0;
    }
    return !1;
  }
  function vr(t, e, l, a) {
    if (a = {
      lane: 2,
      revertLane: us(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, li(t)) {
      if (e) throw Error(o(479));
    } else
      e = Dc(
        t,
        l,
        a,
        2
      ), e !== null && be(e, t, 2);
  }
  function li(t) {
    var e = t.alternate;
    return t === tt || e !== null && e === tt;
  }
  function ld(t, e) {
    Qa = $u = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function ad(t, e, l) {
    if ((l & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, lo(t, l);
    }
  }
  var ai = {
    readContext: It,
    use: Iu,
    useCallback: Ht,
    useContext: Ht,
    useEffect: Ht,
    useImperativeHandle: Ht,
    useLayoutEffect: Ht,
    useInsertionEffect: Ht,
    useMemo: Ht,
    useReducer: Ht,
    useRef: Ht,
    useState: Ht,
    useDebugValue: Ht,
    useDeferredValue: Ht,
    useTransition: Ht,
    useSyncExternalStore: Ht,
    useId: Ht,
    useHostTransitionStatus: Ht,
    useFormState: Ht,
    useActionState: Ht,
    useOptimistic: Ht,
    useMemoCache: Ht,
    useCacheRefresh: Ht,
    useEffectEvent: Ht
  }, nd = {
    readContext: It,
    use: Iu,
    useCallback: function(t, e) {
      return ce().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: It,
    useEffect: Lf,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, ti(
        4194308,
        4,
        Zf.bind(null, e, t),
        l
      );
    },
    useLayoutEffect: function(t, e) {
      return ti(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      ti(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var l = ce();
      e = e === void 0 ? null : e;
      var a = t();
      if (ga) {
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
      var a = ce();
      if (l !== void 0) {
        var n = l(e);
        if (ga) {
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
      }, a.queue = t, t = t.dispatch = C1.bind(
        null,
        tt,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var e = ce();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = rr(t);
      var e = t.queue, l = ed.bind(null, tt, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: fr,
    useDeferredValue: function(t, e) {
      var l = ce();
      return dr(l, t, e);
    },
    useTransition: function() {
      var t = rr(!1);
      return t = Ff.bind(
        null,
        tt,
        t.queue,
        !0,
        !1
      ), ce().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var a = tt, n = ce();
      if (at) {
        if (l === void 0)
          throw Error(o(407));
        l = l();
      } else {
        if (l = e(), Tt === null)
          throw Error(o(349));
        (it & 127) !== 0 || Tf(a, e, l);
      }
      n.memoizedState = l;
      var u = { value: l, getSnapshot: e };
      return n.queue = u, Lf(Ef.bind(null, a, u, t), [
        t
      ]), a.flags |= 2048, ka(
        9,
        { destroy: void 0 },
        zf.bind(
          null,
          a,
          u,
          l,
          e
        ),
        null
      ), l;
    },
    useId: function() {
      var t = ce(), e = Tt.identifierPrefix;
      if (at) {
        var l = We, a = Fe;
        l = (a & ~(1 << 32 - _e(a) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = Fu++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = S1++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: hr,
    useFormState: Hf,
    useActionState: Hf,
    useOptimistic: function(t) {
      var e = ce();
      e.memoizedState = e.baseState = t;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = l, e = vr.bind(
        null,
        tt,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: ur,
    useCacheRefresh: function() {
      return ce().memoizedState = E1.bind(
        null,
        tt
      );
    },
    useEffectEvent: function(t) {
      var e = ce(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((yt & 2) !== 0)
          throw Error(o(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, ud = {
    readContext: It,
    use: Iu,
    useCallback: Kf,
    useContext: It,
    useEffect: or,
    useImperativeHandle: kf,
    useInsertionEffect: Xf,
    useLayoutEffect: Qf,
    useMemo: Jf,
    useReducer: Pu,
    useRef: Yf,
    useState: function() {
      return Pu(bl);
    },
    useDebugValue: fr,
    useDeferredValue: function(t, e) {
      var l = qt();
      return $f(
        l,
        Nt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Pu(bl)[0], e = qt().memoizedState;
      return [
        typeof t == "boolean" ? t : Ln(t),
        e
      ];
    },
    useSyncExternalStore: Nf,
    useId: Pf,
    useHostTransitionStatus: hr,
    useFormState: Bf,
    useActionState: Bf,
    useOptimistic: function(t, e) {
      var l = qt();
      return jf(l, Nt, t, e);
    },
    useMemoCache: ur,
    useCacheRefresh: td,
    useEffectEvent: Gf
  }, A1 = {
    readContext: It,
    use: Iu,
    useCallback: Kf,
    useContext: It,
    useEffect: or,
    useImperativeHandle: kf,
    useInsertionEffect: Xf,
    useLayoutEffect: Qf,
    useMemo: Jf,
    useReducer: cr,
    useRef: Yf,
    useState: function() {
      return cr(bl);
    },
    useDebugValue: fr,
    useDeferredValue: function(t, e) {
      var l = qt();
      return Nt === null ? dr(l, t, e) : $f(
        l,
        Nt.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = cr(bl)[0], e = qt().memoizedState;
      return [
        typeof t == "boolean" ? t : Ln(t),
        e
      ];
    },
    useSyncExternalStore: Nf,
    useId: Pf,
    useHostTransitionStatus: hr,
    useFormState: Vf,
    useActionState: Vf,
    useOptimistic: function(t, e) {
      var l = qt();
      return Nt !== null ? jf(l, Nt, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: ur,
    useCacheRefresh: td,
    useEffectEvent: Gf
  };
  function gr(t, e, l, a) {
    e = t.memoizedState, l = l(a, e), l = l == null ? e : J({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var yr = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var a = je(), n = Ul(a);
      n.payload = e, l != null && (n.callback = l), e = Hl(t, n, a), e !== null && (be(e, t, a), Hn(e, t, a));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var a = je(), n = Ul(a);
      n.tag = 1, n.payload = e, l != null && (n.callback = l), e = Hl(t, n, a), e !== null && (be(e, t, a), Hn(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = je(), a = Ul(l);
      a.tag = 2, e != null && (a.callback = e), e = Hl(t, a, l), e !== null && (be(e, t, l), Hn(e, t, l));
    }
  };
  function id(t, e, l, a, n, u, i) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, u, i) : e.prototype && e.prototype.isPureReactComponent ? !Cn(l, a) || !Cn(n, u) : !0;
  }
  function cd(t, e, l, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, a), e.state !== t && yr.enqueueReplaceState(e, e.state, null);
  }
  function ya(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var a in e)
        a !== "ref" && (l[a] = e[a]);
    }
    if (t = t.defaultProps) {
      l === e && (l = J({}, l));
      for (var n in t)
        l[n] === void 0 && (l[n] = t[n]);
    }
    return l;
  }
  function rd(t) {
    Ou(t);
  }
  function sd(t) {
    console.error(t);
  }
  function od(t) {
    Ou(t);
  }
  function ni(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function fd(t, e, l) {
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
  function br(t, e, l) {
    return l = Ul(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      ni(t, e);
    }, l;
  }
  function dd(t) {
    return t = Ul(t), t.tag = 3, t;
  }
  function md(t, e, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = a.value;
      t.payload = function() {
        return n(u);
      }, t.callback = function() {
        fd(e, l, a);
      };
    }
    var i = l.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (t.callback = function() {
      fd(e, l, a), typeof n != "function" && (Ql === null ? Ql = /* @__PURE__ */ new Set([this]) : Ql.add(this));
      var c = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: c !== null ? c : ""
      });
    });
  }
  function j1(t, e, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (e = l.alternate, e !== null && sa(
        e,
        l,
        n,
        !0
      ), l = Pt.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return ue === null ? Ti() : l.alternate === null && Bt === 0 && (Bt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === Qu ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), ls(t, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === Qu ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), ls(t, a, n)), !1;
        }
        throw Error(o(435, l.tag));
      }
      return ls(t, a, n), Ti(), !1;
    }
    if (at)
      return e = Pt.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, a !== qc && (t = Error(o(422), { cause: a }), On(Re(t, l)))) : (a !== qc && (e = Error(o(423), {
        cause: a
      }), On(
        Re(e, l)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, a = Re(a, l), n = br(
        t.stateNode,
        a,
        n
      ), Jc(t, n), Bt !== 4 && (Bt = 2)), !1;
    var u = Error(o(520), { cause: a });
    if (u = Re(u, l), Fn === null ? Fn = [u] : Fn.push(u), Bt !== 4 && (Bt = 2), e === null) return !0;
    a = Re(a, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = n & -n, l.lanes |= t, t = br(l.stateNode, a, t), Jc(l, t), !1;
        case 1:
          if (e = l.type, u = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Ql === null || !Ql.has(u))))
            return l.flags |= 65536, n &= -n, l.lanes |= n, n = dd(n), md(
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
  var pr = Error(o(461)), Gt = !1;
  function Zt(t, e, l, a) {
    e.child = t === null ? yf(e, null, l, a) : va(
      e,
      t.child,
      l,
      a
    );
  }
  function hd(t, e, l, a, n) {
    l = l.render;
    var u = e.ref;
    if ("ref" in a) {
      var i = {};
      for (var c in a)
        c !== "ref" && (i[c] = a[c]);
    } else i = a;
    return oa(e), a = er(
      t,
      e,
      l,
      i,
      u,
      n
    ), c = lr(), t !== null && !Gt ? (ar(t, e, n), pl(t, e, n)) : (at && c && Bu(e), e.flags |= 1, Zt(t, e, a, n), e.child);
  }
  function vd(t, e, l, a, n) {
    if (t === null) {
      var u = l.type;
      return typeof u == "function" && !Rc(u) && u.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = u, gd(
        t,
        e,
        u,
        a,
        n
      )) : (t = Uu(
        l.type,
        null,
        a,
        e,
        e.mode,
        n
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (u = t.child, !Er(t, n)) {
      var i = u.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Cn, l(i, a) && t.ref === e.ref)
        return pl(t, e, n);
    }
    return e.flags |= 1, t = ml(u, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function gd(t, e, l, a, n) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (Cn(u, a) && t.ref === e.ref)
        if (Gt = !1, e.pendingProps = a = u, Er(t, n))
          (t.flags & 131072) !== 0 && (Gt = !0);
        else
          return e.lanes = t.lanes, pl(t, e, n);
    }
    return xr(
      t,
      e,
      l,
      a,
      n
    );
  }
  function yd(t, e, l, a) {
    var n = a.children, u = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | l : l, t !== null) {
          for (a = e.child = t.child, n = 0; a !== null; )
            n = n | a.lanes | a.childLanes, a = a.sibling;
          a = n & ~u;
        } else a = 0, e.child = null;
        return bd(
          t,
          e,
          u,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Gu(
          e,
          u !== null ? u.cachePool : null
        ), u !== null ? xf(e, u) : Fc(), Sf(e);
      else
        return a = e.lanes = 536870912, bd(
          t,
          e,
          u !== null ? u.baseLanes | l : l,
          l,
          a
        );
    } else
      u !== null ? (Gu(e, u.cachePool), xf(e, u), Vl(), e.memoizedState = null) : (t !== null && Gu(e, null), Fc(), Vl());
    return Zt(t, e, n, l), e.child;
  }
  function Xn(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function bd(t, e, l, a, n) {
    var u = Qc();
    return u = u === null ? null : { parent: Yt._currentValue, pool: u }, e.memoizedState = {
      baseLanes: l,
      cachePool: u
    }, t !== null && Gu(e, null), Fc(), Sf(e), t !== null && sa(t, e, a, !0), e.childLanes = n, null;
  }
  function ui(t, e) {
    return e = ii(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function pd(t, e, l) {
    return va(e, t.child, null, l), t = ui(e, e.pendingProps), t.flags |= 2, ze(e), e.memoizedState = null, t;
  }
  function O1(t, e, l) {
    var a = e.pendingProps, n = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (at) {
        if (a.mode === "hidden")
          return t = ui(e, a), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Xn(null, t);
        if (Ic(e), (t = Ct) ? (t = Z0(
          t,
          Be
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Al !== null ? { id: Fe, overflow: We } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = ef(t), l.return = e, e.child = l, Kt = e, Ct = null)) : t = null, t === null) throw Ol(e);
        return e.lanes = 536870912, null;
      }
      return ui(e, a);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var i = u.dehydrated;
      if (Ic(e), n)
        if (e.flags & 256)
          e.flags &= -257, e = pd(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(o(558));
      else if (Gt || sa(t, e, l, !1), n = (l & t.childLanes) !== 0, Gt || n) {
        if (Bl.current === null) {
          if (a = Tt, a !== null && (i = ao(a, l), i !== 0 && i !== u.retryLane))
            throw u.retryLane = i, ua(t, i), be(a, t, i), pr;
          Ti();
        }
        e = pd(
          t,
          e,
          l
        );
      } else
        t = u.treeContext, Ct = Ve(i.nextSibling), Kt = e, at = !0, jl = null, Be = !1, t !== null && nf(e, t), e = ui(e, a), e.flags |= 134221824;
      return e;
    }
    return t = ml(t.child, {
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
  function xr(t, e, l, a, n) {
    return oa(e), l = er(
      t,
      e,
      l,
      a,
      void 0,
      n
    ), a = lr(), t !== null && !Gt ? (ar(t, e, n), pl(t, e, n)) : (at && a && Bu(e), e.flags |= 1, Zt(t, e, l, n), e.child);
  }
  function xd(t, e, l, a, n, u) {
    return oa(e), e.updateQueue = null, l = _f(
      e,
      a,
      l,
      n
    ), wf(t), a = lr(), t !== null && !Gt ? (ar(t, e, u), pl(t, e, u)) : (at && a && Bu(e), e.flags |= 1, Zt(t, e, l, u), e.child);
  }
  function Sd(t, e, l, a, n) {
    if (oa(e), e.stateNode === null) {
      var u = Ba, i = l.contextType;
      typeof i == "object" && i !== null && (u = It(i)), u = new l(a, u), e.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = yr, e.stateNode = u, u._reactInternals = e, u = e.stateNode, u.props = a, u.state = e.memoizedState, u.refs = {}, kc(e), i = l.contextType, u.context = typeof i == "object" && i !== null ? It(i) : Ba, u.state = e.memoizedState, i = l.getDerivedStateFromProps, typeof i == "function" && (gr(
        e,
        l,
        i,
        a
      ), u.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (i = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), i !== u.state && yr.enqueueReplaceState(u, u.state, null), qn(e, a, u, n), Bn(), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      u = e.stateNode;
      var c = e.memoizedProps, f = ya(l, c);
      u.props = f;
      var p = u.context, w = l.contextType;
      i = Ba, typeof w == "object" && w !== null && (i = It(w));
      var T = l.getDerivedStateFromProps;
      w = typeof T == "function" || typeof u.getSnapshotBeforeUpdate == "function", c = e.pendingProps !== c, w || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (c || p !== i) && cd(
        e,
        u,
        a,
        i
      ), Rl = !1;
      var y = e.memoizedState;
      u.state = y, qn(e, a, u, n), Bn(), p = e.memoizedState, c || y !== p || Rl ? (typeof T == "function" && (gr(
        e,
        l,
        T,
        a
      ), p = e.memoizedState), (f = Rl || id(
        e,
        l,
        f,
        a,
        y,
        p,
        i
      )) ? (w || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = p), u.props = a, u.state = p, u.context = i, a = f) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      u = e.stateNode, Kc(t, e), i = e.memoizedProps, w = ya(l, i), u.props = w, T = e.pendingProps, y = u.context, p = l.contextType, f = Ba, typeof p == "object" && p !== null && (f = It(p)), c = l.getDerivedStateFromProps, (p = typeof c == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (i !== T || y !== f) && cd(
        e,
        u,
        a,
        f
      ), Rl = !1, y = e.memoizedState, u.state = y, qn(e, a, u, n), Bn();
      var S = e.memoizedState;
      i !== T || y !== S || Rl || t !== null && t.dependencies !== null && Yu(t.dependencies) ? (typeof c == "function" && (gr(
        e,
        l,
        c,
        a
      ), S = e.memoizedState), (w = Rl || id(
        e,
        l,
        w,
        a,
        y,
        S,
        f
      ) || t !== null && t.dependencies !== null && Yu(t.dependencies)) ? (p || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, S, f), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        S,
        f
      )), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && y === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && y === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = S), u.props = a, u.state = S, u.context = f, a = w) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && y === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && y === t.memoizedState || (e.flags |= 1024), a = !1);
    }
    return u = a, Ka(t, e), a = (e.flags & 128) !== 0, u || a ? (u = e.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : u.render(), e.flags |= 1, t !== null && a ? (e.child = va(
      e,
      t.child,
      null,
      n
    ), e.child = va(
      e,
      null,
      l,
      n
    )) : Zt(t, e, l, n), e.memoizedState = u.state, t = e.child) : t = pl(
      t,
      e,
      n
    ), t;
  }
  function wd(t, e, l, a) {
    return ca(), e.flags |= 256, Zt(t, e, l, a), e.child;
  }
  var Sr = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function wr(t) {
    return { baseLanes: t, cachePool: ff() };
  }
  function _r(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= Ae), t;
  }
  function _d(t, e, l) {
    var a = e.pendingProps, n = !1, u = (e.flags & 128) !== 0, i;
    if ((i = u) || (i = t !== null && t.memoizedState === null ? !1 : (te.current & 2) !== 0), i && (n = !0, e.flags &= -129), i = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (at) {
        if (n ? ql(e) : Vl(), (t = Ct) ? (t = Z0(
          t,
          Be
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Al !== null ? { id: Fe, overflow: We } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = ef(t), l.return = e, e.child = l, Kt = e, Ct = null)) : t = null, t === null) throw Ol(e);
        return ws(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return u = a.children, a = a.fallback, n ? (Vl(), n = e.mode, u = ii(
        { mode: "hidden", children: u },
        n
      ), a = ia(
        a,
        n,
        l,
        null
      ), u.return = e, a.return = e, u.sibling = a, e.child = u, a = e.child, a.memoizedState = wr(l), a.childLanes = _r(
        t,
        i,
        l
      ), e.memoizedState = Sr, Xn(null, a)) : (ql(e), Nr(e, u));
    }
    var c = t.memoizedState;
    if (c !== null) {
      var f = c.dehydrated;
      if (f !== null)
        return M1(
          t,
          e,
          u,
          i,
          a,
          f,
          c,
          l
        );
    }
    return n ? (Vl(), n = a.fallback, u = e.mode, c = t.child, f = c.sibling, a = ml(c, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = c.subtreeFlags & 1206910976, f !== null ? n = ml(f, n) : (n = ia(
      n,
      u,
      l,
      null
    ), n.flags |= 2), n.return = e, a.return = e, a.sibling = n, e.child = a, Xn(null, a), a = e.child, n = t.child.memoizedState, n === null ? n = wr(l) : (u = n.cachePool, u !== null ? (c = Yt._currentValue, u = u.parent !== c ? { parent: c, pool: c } : u) : u = ff(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: u
    }), a.memoizedState = n, a.childLanes = _r(
      t,
      i,
      l
    ), e.memoizedState = Sr, Xn(t.child, a)) : (ql(e), l = t.child, t = l.sibling, l = ml(l, {
      mode: "visible",
      children: a.children
    }), l.return = e, l.sibling = null, t !== null && (i = e.deletions, i === null ? (e.deletions = [t], e.flags |= 16) : i.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function Nr(t, e) {
    return e = ii(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function ii(t, e) {
    return t = he(22, t, null, e), t.lanes = 0, t;
  }
  function ci(t, e, l) {
    return va(e, t.child, null, l), t = Nr(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function M1(t, e, l, a, n, u, i, c) {
    if (l)
      return e.flags & 256 ? (ql(e), e.flags &= -257, ci(
        t,
        e,
        c
      )) : e.memoizedState !== null ? (Vl(), e.child = t.child, e.flags |= 128, null) : (Vl(), u = n.fallback, i = e.mode, n = ii(
        { mode: "visible", children: n.children },
        i
      ), u = ia(
        u,
        i,
        c,
        null
      ), u.flags |= 2, n.return = e, u.return = e, n.sibling = u, e.child = n, va(e, t.child, null, c), n = e.child, n.memoizedState = wr(c), n.childLanes = _r(
        t,
        a,
        c
      ), e.memoizedState = Sr, Xn(null, n));
    if (ql(e), ws(u)) {
      if (a = u.nextSibling && u.nextSibling.dataset, a) var f = a.dgst;
      return a = f, a !== "" && (n = Error(o(419)), n.stack = "", n.digest = a, On({ value: n, source: null, stack: null })), ci(
        t,
        e,
        c
      );
    }
    if (Gt || sa(t, e, c, !1), a = (c & t.childLanes) !== 0, Gt || a) {
      if (Bl.current !== null)
        return ci(
          t,
          e,
          c
        );
      if (a = Tt, a !== null && (n = ao(
        a,
        c
      ), n !== 0 && n !== i.retryLane))
        throw i.retryLane = n, ua(t, n), be(a, t, n), pr;
      return Ss(u) || Ti(), ci(
        t,
        e,
        c
      );
    }
    return Ss(u) ? (e.flags |= 192, e.child = t.child, null) : (t = i.treeContext, Ct = Ve(u.nextSibling), Kt = e, at = !0, jl = null, Be = !1, t !== null && nf(e, t), e = Nr(
      e,
      n.children
    ), e.flags |= 134221824, e);
  }
  function Nd(t, e, l) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), Vu(t.return, e, l);
  }
  function Td(t) {
    for (var e = null; t !== null; ) {
      var l = t.alternate;
      l !== null && Ju(l) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function ri(t, e, l, a, n, u) {
    var i = t.memoizedState;
    i === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: l,
      tailMode: n,
      treeForkCount: u
    } : (i.isBackwards = e, i.rendering = null, i.renderingStartTime = 0, i.last = a, i.tail = l, i.tailMode = n, i.treeForkCount = u);
  }
  function Tr(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var l = e.sibling;
      e.sibling = t.child, t.child = e, e = l;
    }
  }
  function zr(t, e, l) {
    var a = e.pendingProps, n = a.revealOrder, u = a.tail;
    a = a.children;
    var i = te.current;
    if (e.flags & 128)
      return Vn(e, i), null;
    var c = (i & 2) !== 0;
    if (c ? (i = i & 1 | 2, e.flags |= 128) : i &= 1, Vn(e, i), n === "backwards" && t !== null ? (Tr(t), Zt(t, e, a, l), Tr(t)) : Zt(t, e, a, l), a = at ? jn : 0, !c && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && Nd(t, l, e);
        else if (t.tag === 19)
          Nd(t, l, e);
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
        l = Td(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null, Tr(e)), ri(
          e,
          !0,
          n,
          null,
          u,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, n = e.child, e.child = null; n !== null; ) {
          if (t = n.alternate, t !== null && Ju(t) === null) {
            e.child = n;
            break;
          }
          t = n.sibling, n.sibling = l, l = n, n = t;
        }
        ri(
          e,
          !0,
          l,
          null,
          u,
          a
        );
        break;
      case "together":
        ri(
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
        l = Td(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null), ri(
          e,
          !1,
          n,
          l,
          u,
          a
        );
    }
    return e.child;
  }
  function zd(t, e, l) {
    var a = e.pendingProps;
    return Ml(e, e.type, a.value), Zt(t, e, a.children, l), e.child;
  }
  function pl(t, e, l) {
    if (t !== null && (e.dependencies = t.dependencies), Xl |= e.lanes, (l & e.childLanes) === 0)
      if (t !== null) {
        if (sa(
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
      for (t = e.child, l = ml(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
        t = t.sibling, l = l.sibling = ml(t, t.pendingProps), l.return = e;
      l.sibling = null;
    }
    return e.child;
  }
  function Er(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Yu(t)));
  }
  function D1(t, e, l) {
    switch (e.tag) {
      case 3:
        mu(e, e.stateNode.containerInfo), Ml(e, Yt, t.memoizedState.cache), ca();
        break;
      case 27:
      case 5:
        tc(e);
        break;
      case 4:
        mu(e, e.stateNode.containerInfo);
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
          a = sa(
            t,
            e,
            l,
            !1
          );
          var n = e.child.childLanes;
          return a || (l & n) !== 0 ? _d(t, e, l) : (ql(e), t = pl(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        }
        ql(e);
        break;
      case 19:
        if (e.flags & 128)
          return zr(
            t,
            e,
            l
          );
        if (n = (t.flags & 128) !== 0, a = (l & e.childLanes) !== 0, a || (sa(
          t,
          e,
          l,
          !1
        ), a = (l & e.childLanes) !== 0), n) {
          if (a)
            return zr(
              t,
              e,
              l
            );
          e.flags |= 128;
        }
        if (n = e.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Vn(e, te.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, yd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        Ml(e, Yt, t.memoizedState.cache);
    }
    return pl(t, e, l);
  }
  function Ed(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Gt = !0;
      else {
        if (!Er(t, l) && (e.flags & 128) === 0)
          return Gt = !1, D1(
            t,
            e,
            l
          );
        Gt = (t.flags & 131072) !== 0;
      }
    else
      Gt = !1, at && (e.flags & 1048576) !== 0 && af(e, jn, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = ma(e.elementType), e.type = t, typeof t == "function")
            Rc(t) ? (a = ya(t, a), e.tag = 1, e = Sd(
              null,
              e,
              t,
              a,
              l
            )) : (e.tag = 0, e = xr(
              null,
              e,
              t,
              a,
              l
            ));
          else {
            if (t != null) {
              var n = t.$$typeof;
              if (n === A) {
                e.tag = 11, e = hd(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === pt) {
                e.tag = 14, e = vd(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === rt) {
                e.tag = 10, e.type = t, e = zd(
                  null,
                  e,
                  l
                );
                break t;
              }
            }
            throw e = ht(t) || t, Error(o(306, e, ""));
          }
        }
        return e;
      case 0:
        return xr(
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
        ), Sd(
          t,
          e,
          a,
          n,
          l
        );
      case 3:
        t: {
          if (mu(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(o(387));
          a = e.pendingProps;
          var u = e.memoizedState;
          n = u.element, Kc(t, e), qn(e, a, null, l);
          var i = e.memoizedState;
          if (a = i.cache, Ml(e, Yt, a), a !== u.cache && Lc(
            e,
            [Yt],
            l,
            !0
          ), Bn(), a = i.element, u.isDehydrated)
            if (u = {
              element: a,
              isDehydrated: !1,
              cache: i.cache
            }, e.updateQueue.baseState = u, e.memoizedState = u, e.flags & 256) {
              e = wd(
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
              ), On(n), e = wd(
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
              for (Ct = Ve(t.firstChild), Kt = e, at = !0, jl = null, Be = !0, l = yf(
                e,
                null,
                a,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
            }
          else {
            if (ca(), a === n) {
              e = pl(
                t,
                e,
                l
              );
              break t;
            }
            Zt(t, e, a, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return Ka(t, e), t === null ? (l = I0(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : at || (e.stateNode = O0(
          e.type,
          e.pendingProps,
          Nl.current,
          e
        )) : e.memoizedState = I0(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return tc(e), t === null && at && (a = e.stateNode = J0(
          e.type,
          e.pendingProps,
          Nl.current
        ), Kt = e, Be = !0, n = Ct, Kl(e.type) ? (_s = n, Ct = Ve(a.firstChild)) : Ct = n), Zt(
          t,
          e,
          e.pendingProps.children,
          l
        ), Ka(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && at && ((n = a = Ct) && (a = Ev(
          a,
          e.type,
          e.pendingProps,
          Be
        ), a !== null ? (e.stateNode = a, Kt = e, Ct = Ve(a.firstChild), Be = !1, n = !0) : n = !1), n || Ol(e)), tc(e), n = e.type, u = e.pendingProps, i = t !== null ? t.memoizedProps : null, a = u.children, hs(n, u) ? a = null : i !== null && hs(n, i) && (e.flags |= 32), e.memoizedState !== null && (n = er(
          t,
          e,
          w1,
          null,
          null,
          l
        ), dn._currentValue = n), Ka(t, e), Zt(t, e, a, l), e.child;
      case 6:
        return t === null && at && ((t = l = Ct) && (l = Cv(
          l,
          e.pendingProps,
          Be
        ), l !== null ? (e.stateNode = l, Kt = e, Ct = null, t = !0) : t = !1), t || Ol(e)), null;
      case 13:
        return _d(t, e, l);
      case 4:
        return mu(
          e,
          e.stateNode.containerInfo
        ), a = e.pendingProps, t === null ? e.child = va(
          e,
          null,
          a,
          l
        ) : Zt(t, e, a, l), e.child;
      case 11:
        return hd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return a = e.pendingProps, Ka(t, e), Zt(t, e, a, l), e.child;
      case 8:
        return Zt(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 12:
        return Zt(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 10:
        return zd(t, e, l);
      case 9:
        return n = e.type._context, a = e.pendingProps.children, oa(e), n = It(n), a = a(n), e.flags |= 1, Zt(t, e, a, l), e.child;
      case 14:
        return vd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 15:
        return gd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 19:
        return zr(t, e, l);
      case 31:
        return O1(t, e, l);
      case 22:
        return yd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return oa(e), a = It(Yt), t === null ? (n = Qc(), n === null && (n = Tt, u = Gc(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= l), n = u), e.memoizedState = { parent: a, cache: n }, kc(e), Ml(e, Yt, n)) : ((t.lanes & l) !== 0 && (Kc(t, e), qn(e, null, null, l), Bn()), n = t.memoizedState, u = e.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), Ml(e, Yt, a)) : (a = u.cache, Ml(e, Yt, a), a !== n.cache && Lc(
          e,
          [Yt],
          l,
          !0
        ))), Zt(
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
        }), a = e.pendingProps, a.name != null && a.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : at && Bu(e), t !== null && t.memoizedProps.name !== a.name ? e.flags |= 4194816 : Ka(t, e), Zt(t, e, a.children, l), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(o(156, e.tag));
  }
  function xl(t) {
    t.flags |= 4;
  }
  function Cr(t, e, l, a, n) {
    var u;
    if ((u = (t.mode & 32) !== 0) && (u = l === null ? lm(e, a) : lm(e, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), u) {
      if (t.flags |= 16777216, (n & 335544128) === n)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (r0()) t.flags |= 8192;
        else
          throw ha = Qu, Zc;
    } else t.flags &= -16777217;
  }
  function Cd(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !am(e))
      if (r0()) t.flags |= 8192;
      else
        throw ha = Qu, Zc;
  }
  function si(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? to() : 536870912, t.lanes |= e, Ia |= e);
  }
  function Qn(t, e) {
    if (!at)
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
  function At(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, l = 0, a = 0;
    if (e)
      for (var n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags & 1206910976, a |= n.flags & 1206910976, n.return = t, n = n.sibling;
    else
      for (n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = t, n = n.sibling;
    return t.subtreeFlags |= a, t.childLanes = l, e;
  }
  function R1(t, e, l) {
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
        return At(e), null;
      case 1:
        return At(e), null;
      case 3:
        return l = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), gl(Yt), Na(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (Ya(e) ? xl(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Vc())), At(e), null;
      case 26:
        var n = e.type, u = e.memoizedState;
        return t === null ? (xl(e), u !== null ? (At(e), Cd(e, u)) : (At(e), Cr(
          e,
          n,
          null,
          a,
          l
        ))) : u ? u !== t.memoizedState ? (xl(e), At(e), Cd(e, u)) : (At(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && xl(e), At(e), Cr(
          e,
          n,
          t,
          a,
          l
        )), null;
      case 27:
        if (hu(e), l = Nl.current, n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && xl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(o(166));
            return At(e), e.subtreeFlags &= -33554433, null;
          }
          t = Je.current, Ya(e) ? uf(e) : (t = J0(n, a, l), e.stateNode = t, xl(e));
        }
        return At(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (hu(e), n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && xl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(o(166));
            return At(e), e.subtreeFlags &= -33554433, null;
          }
          if (u = Je.current, Ya(e))
            uf(e);
          else {
            var i = eu(
              Nl.current
            );
            switch (u) {
              case 1:
                u = i.createElementNS(
                  "http://www.w3.org/2000/svg",
                  n
                );
                break;
              case 2:
                u = i.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  n
                );
                break;
              default:
                switch (n) {
                  case "svg":
                    u = i.createElementNS(
                      "http://www.w3.org/2000/svg",
                      n
                    );
                    break;
                  case "math":
                    u = i.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      n
                    );
                    break;
                  case "script":
                    u = i.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof a.is == "string" ? i.createElement("select", {
                      is: a.is
                    }) : i.createElement("select"), a.multiple ? u.multiple = !0 : a.size && (u.size = a.size);
                    break;
                  default:
                    u = typeof a.is == "string" ? i.createElement(n, { is: a.is }) : i.createElement(n);
                }
            }
            u[Wt] = e, u[me] = a;
            t: for (i = e.child; i !== null; ) {
              if (i.tag === 5 || i.tag === 6)
                u.appendChild(i.stateNode);
              else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                i.child.return = i, i = i.child;
                continue;
              }
              if (i === e) break t;
              for (; i.sibling === null; ) {
                if (i.return === null || i.return === e)
                  break t;
                i = i.return;
              }
              i.sibling.return = i.return, i = i.sibling;
            }
            e.stateNode = u;
            t: switch (le(u, n, a), n) {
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
            a && xl(e);
          }
        }
        return At(e), e.subtreeFlags &= -33554433, Cr(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          l
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== a && xl(e);
        else {
          if (typeof a != "string" && e.stateNode === null)
            throw Error(o(166));
          if (t = Nl.current, Ya(e)) {
            if (t = e.stateNode, l = e.memoizedProps, a = null, n = Kt, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            t[Wt] = e, t = !!(t.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || E0(t.nodeValue, l)), t || Ol(e, !0);
          } else
            t = eu(t).createTextNode(
              a
            ), t[Wt] = e, e.stateNode = t;
        }
        return At(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = Ya(e), l !== null) {
            if (t === null) {
              if (!a) throw Error(o(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(557));
              t[Wt] = e;
            } else
              ca(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            At(e), t = !1;
          } else
            l = Vc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (ze(e), e) : (ze(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(o(558));
        }
        return At(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (n = Ya(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!n) throw Error(o(318));
              if (n = e.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(o(317));
              n[Wt] = e;
            } else
              ca(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            At(e), n = !1;
          } else
            n = Vc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return e.flags & 256 ? (ze(e), e) : (ze(e), null);
        }
        return ze(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = a !== null, t = t !== null && t.memoizedState !== null, l && (a = e.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== n && (a.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), si(e, e.updateQueue), At(e), null);
      case 4:
        return Na(), t === null && ss(e.stateNode.containerInfo), e.flags |= 67108864, At(e), null;
      case 10:
        return gl(e.type), At(e), null;
      case 19:
        if (Pc(e), a = e.memoizedState, a === null) return At(e), null;
        if (n = (e.flags & 128) !== 0, u = a.rendering, u === null)
          if (n) Qn(a, !1);
          else {
            if (Bt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (u = Ju(t), u !== null) {
                  for (e.flags |= 128, Qn(a, !1), t = u.updateQueue, e.updateQueue = t, si(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    tf(l, t), l = l.sibling;
                  return Vn(
                    e,
                    te.current & 1 | 2
                  ), at && hl(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && Se() > Si && (e.flags |= 128, n = !0, Qn(a, !1), e.lanes = 4194304);
          }
        else {
          if (!n)
            if (t = Ju(u), t !== null) {
              if (e.flags |= 128, n = !0, t = t.updateQueue, e.updateQueue = t, si(e, t), Qn(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !u.alternate && !at)
                return At(e), null;
            } else
              2 * Se() - a.renderingStartTime > Si && l !== 536870912 && (e.flags |= 128, n = !0, Qn(a, !1), e.lanes = 4194304);
          a.isBackwards ? (u.sibling = e.child, e.child = u) : (t = a.last, t !== null ? t.sibling = u : e.child = u, a.last = u);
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
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = Se(), t.sibling = null, u = te.current, u = n ? u & 1 | 2 : u & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || at ? Vn(e, u) : (l = u, Et(Pt, e), Et(te, l), ue === null && (ue = e)), at && hl(e, a.treeForkCount), t;
        }
        return At(e), null;
      case 22:
      case 23:
        return ze(e), Wc(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (At(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : At(e), l = e.updateQueue, l !== null && si(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== l && (e.flags |= 2048), t !== null && Ft(da), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), gl(Yt), At(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, At(e), null;
    }
    throw Error(o(156, e.tag));
  }
  function U1(t, e) {
    switch (Bc(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return gl(Yt), Na(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return hu(e), null;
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
        return Na(), null;
      case 10:
        return gl(e.type), null;
      case 22:
      case 23:
        return ze(e), Wc(), t !== null && Ft(da), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return gl(Yt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Ad(t, e) {
    switch (Bc(e), e.tag) {
      case 3:
        gl(Yt), Na();
        break;
      case 26:
      case 27:
      case 5:
        hu(e);
        break;
      case 4:
        Na();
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
        gl(e.type);
        break;
      case 22:
      case 23:
        ze(e), Wc(), t !== null && Ft(da);
        break;
      case 24:
        gl(Yt);
    }
  }
  function Zn(t, e) {
    try {
      var l = e.updateQueue, a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        l = n;
        do {
          if ((l.tag & t) === t) {
            a = void 0;
            var u = l.create, i = l.inst;
            a = u(), i.destroy = a;
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (c) {
      St(e, e.return, c);
    }
  }
  function Yl(t, e, l) {
    try {
      var a = e.updateQueue, n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var u = n.next;
        a = u;
        do {
          if ((a.tag & t) === t) {
            var i = a.inst, c = i.destroy;
            if (c !== void 0) {
              i.destroy = void 0, n = e;
              var f = l, p = c;
              try {
                p();
              } catch (w) {
                St(
                  n,
                  f,
                  w
                );
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (w) {
      St(e, e.return, w);
    }
  }
  function jd(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        pf(e, l);
      } catch (a) {
        St(t, t.return, a);
      }
    }
  }
  function Od(t, e, l) {
    l.props = ya(
      t.type,
      t.memoizedProps
    ), l.state = t.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      St(t, e, a);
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
            var n = t.stateNode, u = fl(t.memoizedProps, n);
            (n.ref === null || n.ref.name !== u) && (n.ref = q0(u)), a = n.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var i = new Oe(t);
              h(
                t.child,
                !1,
                Tv,
                i,
                void 0,
                void 0
              ), t.stateNode = i;
            }
            a = t.stateNode;
            break;
          default:
            a = t.stateNode;
        }
        typeof l == "function" ? t.refCleanup = l(a) : l.current = a;
      }
    } catch (c) {
      St(t, e, c);
    }
  }
  function ee(t, e) {
    var l = t.ref, a = t.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          St(t, e, n);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          St(t, e, n);
        }
      else l.current = null;
  }
  function oi(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var l = 0; l < e.length; l++)
        Q0(
          t.stateNode,
          e[l]
        );
  }
  function Md(t) {
    for (var e = t.return; e !== null && (jr(e) && Q0(t.stateNode, e.stateNode), !Ar(e)); )
      e = e.return;
  }
  function kn(t) {
    for (var e = t.return; e !== null && (jr(e) && zv(t.stateNode, e.stateNode), !Ar(e)); )
      e = e.return;
  }
  function Ar(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function jr(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Or(t) {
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
      St(t, t.return, n);
    }
  }
  function Mr(t, e, l) {
    try {
      var a = t.stateNode;
      cv(a, t.type, l, e), a[me] = e;
    } catch (n) {
      St(t, t.return, n);
    }
  }
  function Dd(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Kl(t.type) || t.tag === 4;
  }
  function Dr(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Dd(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Kl(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Rr(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(n), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = $e)), oi(t, a), vt = !0;
    else if (n !== 4 && (n === 27 && (oi(t, a), a = null, Kl(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
      for (Rr(
        t,
        e,
        l,
        a
      ), t = t.sibling; t !== null; )
        Rr(
          t,
          e,
          l,
          a
        ), t = t.sibling;
  }
  function fi(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? l.insertBefore(n, e) : l.appendChild(n), oi(t, a), vt = !0;
    else if (n !== 4 && (n === 27 && (oi(t, a), a = null, Kl(t.type) && (l = t.stateNode)), t = t.child, t !== null))
      for (fi(
        t,
        e,
        l,
        a
      ), t = t.sibling; t !== null; )
        fi(
          t,
          e,
          l,
          a
        ), t = t.sibling;
  }
  function Rd(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var a = t.type, n = e.attributes; n.length; )
        e.removeAttributeNode(n[0]);
      le(e, a, l), e[Wt] = t, e[me] = l;
    } catch (u) {
      St(t, t.return, u);
    }
  }
  var di = !1, Ee = null;
  function Ud(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (di = !0);
  }
  var Pe = null;
  function Hd() {
    var t = Pe;
    return Pe = null, t;
  }
  var ve = 0;
  function Ja(t, e, l, a, n) {
    return ve = 0, Bd(
      t.child,
      e,
      l,
      a,
      n
    );
  }
  function Bd(t, e, l, a, n) {
    for (var u = !1; t !== null; ) {
      if (t.tag === 5) {
        var i = t.stateNode;
        if (a !== null) {
          var c = ys(i);
          a.push(c), c.view && (u = !0);
        } else
          u || ys(i).view && (u = !0);
        di = !0, H0(
          i,
          ve === 0 ? e : e + "_" + ve,
          l
        ), ve++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && n || Bd(
        t.child,
        e,
        l,
        a,
        n
      ) && (u = !0));
      t = t.sibling;
    }
    return u;
  }
  function tl(t, e) {
    for (; t !== null; )
      t.tag === 5 ? B0(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || tl(
        t.child,
        e
      )), t = t.sibling;
  }
  function mi(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (mi(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(o(544));
          var l = e.name;
          e = dl(e.default, e.share), e !== "none" && (Ja(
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
  function Ur(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode, a = t.memoizedProps, n = fl(a, l), u = dl(
        a.default,
        l.paired ? a.share : a.enter
      );
      u !== "none" ? Ja(t, n, u, null, !1) ? (mi(t), l.paired || e || ln(t, a.onEnter)) : tl(t.child, !1) : mi(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Ur(t, e), t = t.sibling;
    else mi(t);
  }
  function Hr(t) {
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
                  var u = dl(
                    l.default,
                    l.share
                  );
                  if (u !== "none" && (Ja(
                    t,
                    a,
                    u,
                    null,
                    !1
                  ) ? (u = t.stateNode, n.paired = u, u.paired = n, ln(t, l.onShare)) : tl(t.child, !1)), e.delete(a), e.size === 0) break;
                }
              }
            }
            Hr(t);
          }
          t = t.sibling;
        }
    }
  }
  function Br(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, l = fl(e, t.stateNode), a = Ee !== null ? Ee.get(l) : void 0, n = dl(
        e.default,
        a !== void 0 ? e.share : e.exit
      );
      n !== "none" && (Ja(t, l, n, null, !1) ? a !== void 0 ? (n = t.stateNode, a.paired = n, n.paired = a, Ee.delete(l), ln(t, e.onShare)) : ln(t, e.onExit) : tl(t.child, !1)), Ee !== null && Hr(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Br(t), t = t.sibling;
    else
      Ee !== null && Hr(t);
  }
  function qd(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, l = fl(e, t.stateNode);
        e = dl(e.default, e.update), t.flags &= -5, e !== "none" && Ja(
          t,
          l,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && qd(t);
      t = t.sibling;
    }
  }
  function qr(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, tl(t.child, !1));
          }
          qr(t);
        }
        t = t.sibling;
      }
  }
  function hi(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, tl(t.child, !1), qr(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        hi(t), t = t.sibling;
    else qr(t);
  }
  function Vd(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? tl(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && Vd(t), t = t.sibling;
  }
  function Vr(t, e, l, a, n, u, i) {
    for (var c = !1; e !== null; ) {
      if (e.tag === 5) {
        var f = e.stateNode;
        if (u !== null && ve < u.length) {
          var p = u[ve], w = ys(f);
          (p.view || w.view) && (c = !0);
          var T;
          if (T = (t.flags & 4) === 0)
            if (w.clip) T = !0;
            else {
              T = p.rect;
              var y = w.rect;
              T = T.y !== y.y || T.x !== y.x || T.height !== y.height || T.width !== y.width;
            }
          T && (t.flags |= 4), w.abs ? w = !p.abs : (p = p.rect, w = w.rect, w = p.height !== w.height || p.width !== w.width), w && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && H0(
          f,
          ve === 0 ? l : l + "_" + ve,
          n
        ), c && (t.flags & 4) !== 0 || (Pe === null && (Pe = []), Pe.push(
          f,
          ve === 0 ? a : a + "_" + ve,
          e.memoizedProps
        )), ve++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && i ? t.flags |= e.flags & 32 : Vr(
        t,
        e.child,
        l,
        a,
        n,
        u,
        i
      ) && (c = !0));
      e = e.sibling;
    }
    return c;
  }
  function Yd(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, a = t.stateNode, n = fl(l, a), u = dl(l.default, l.update), i;
        i = t.memoizedState, t.memoizedState = null, a = t;
        var c = t.child;
        ve = 0, n = Vr(
          a,
          c,
          n,
          n,
          u,
          i,
          !1
        ), (t.flags & 4) !== 0 && n && ln(t, l.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && Yd(t);
      t = t.sibling;
    }
  }
  var Jt = !1, bt = !1, el = !1, Yr = !1, Ld = typeof WeakSet == "function" ? WeakSet : Set, $t = null, ll = !1, Kn = !1, vi = !1, Lr = !1;
  function H1(t, e, l) {
    if (t = t.containerInfo, ds = mn, t = Qo(t), Ec(t)) {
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
            var u = n.anchorOffset, i = n.focusNode;
            n = n.focusOffset;
            try {
              a.nodeType, i.nodeType;
            } catch {
              a = null;
              break t;
            }
            var c = 0, f = -1, p = -1, w = 0, T = 0, y = t, S = null;
            e: for (; ; ) {
              for (var U; y !== a || u !== 0 && y.nodeType !== 3 || (f = c + u), y !== i || n !== 0 && y.nodeType !== 3 || (p = c + n), y.nodeType === 3 && (c += y.nodeValue.length), (U = y.firstChild) !== null; )
                S = y, y = U;
              for (; ; ) {
                if (y === t) break e;
                if (S === a && ++w === u && (f = c), S === i && ++T === n && (p = c), (U = y.nextSibling) !== null) break;
                y = S, S = y.parentNode;
              }
              y = U;
            }
            a = f === -1 || p === -1 ? null : { start: f, end: p };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (ms = { focusedElem: t, selectionRange: a }, mn = !1, l = (l & 335544064) === l, $t = e, e = l ? 9270 : 1024; $t !== null; ) {
      if (t = $t, l && (a = t.deletions, a !== null))
        for (u = 0; u < a.length; u++)
          l && Br(a[u]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        l && Ud(t), gi(l);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && Br(a), gi(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && Ud(t), gi(l);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & e) !== 0 && a !== null ? (a.return = t, $t = a) : (l && qd(t), gi(l));
      }
    }
    Ee = null;
  }
  function gi(t) {
    for (; $t !== null; ) {
      var e = $t, l = t, a = e.alternate, n = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && a !== null) {
            l = void 0, n = a.memoizedProps, a = a.memoizedState;
            var u = e.stateNode;
            try {
              var i = ya(
                e.type,
                n
              );
              l = u.getSnapshotBeforeUpdate(
                i,
                a
              ), u.__reactInternalSnapshotBeforeUpdate = l;
            } catch (c) {
              St(e, e.return, c);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (a = e.stateNode.containerInfo, l = a.nodeType, l === 9)
              xs(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  xs(a);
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
          l && a !== null && (l = fl(
            a.memoizedProps,
            a.stateNode
          ), n = e.memoizedProps, n = dl(n.default, n.update), n !== "none" && Ja(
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
        a.return = e.return, $t = a;
        break;
      }
      $t = e.return;
    }
  }
  function Gd(t, e, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        al(t, l), a & 4 && Zn(5, l);
        break;
      case 1:
        if (al(t, l), a & 4)
          if (t = l.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (i) {
              St(l, l.return, i);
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
            } catch (i) {
              St(
                l,
                l.return,
                i
              );
            }
          }
        a & 64 && jd(l), a & 512 && Ie(l, l.return);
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
            pf(t, e);
          } catch (i) {
            St(l, l.return, i);
          }
        }
        break;
      case 27:
        e === null && a & 4 && Rd(l);
      case 26:
      case 5:
        al(t, l), e === null && a & 4 && Or(l), a & 512 && Ie(l, l.return);
        break;
      case 12:
        al(t, l);
        break;
      case 31:
        al(t, l), a & 4 && kd(t, l);
        break;
      case 13:
        al(t, l), a & 4 && Kd(t, l), a & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = J1.bind(
          null,
          l
        ), Av(t, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || Jt, !a) {
          var u = e !== null && e.memoizedState !== null || bt;
          e = Jt, n = bt, Jt = a, (bt = u) && !n ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), Qe(
            t,
            l,
            a
          )) : al(t, l), Jt = e, bt = n;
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
  function Gr(t, e) {
    for (t = t.child; t !== null; )
      Xd(t, e), t = t.sibling;
  }
  function Xd(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var l = t.stateNode;
          if (e) {
            var a = l.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var n = t.stateNode, u = t.memoizedProps.style, i = u != null && u.hasOwnProperty("display") ? u.display : null;
            n.style.display = i == null || typeof i == "boolean" ? "" : ("" + i).trim();
          }
        } catch (f) {
          St(t, t.return, f);
        }
        Xr(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, vt = !0;
        } catch (f) {
          St(t, t.return, f);
        }
        break;
      case 18:
        try {
          var c = t.stateNode;
          e ? U0(c, !0) : U0(t.stateNode, !1);
        } catch (f) {
          St(t, t.return, f);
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
  function Xr(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var l = t, a = e;
          switch (l.tag) {
            case 4:
              Xd(l, a);
              break t;
            case 22:
              l.memoizedState === null && Xr(l, a);
              break t;
            default:
              Xr(l, a);
          }
        }
        t = t.sibling;
      }
  }
  function Qd(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, Qd(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Su(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Mt = null, ge = !1;
  function Ge(t, e, l) {
    for (l = l.child; l !== null; )
      Zd(t, e, l), l = l.sibling;
  }
  function Zd(t, e, l) {
    if (we && typeof we.onCommitFiberUnmount == "function")
      try {
        we.onCommitFiberUnmount(gn, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        bt || ee(l, e), Ge(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !bt && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        bt || ee(l, e), kn(l);
        var a = Mt, n = ge;
        Kl(l.type) && (Mt = l.stateNode, ge = !1), Ge(
          t,
          e,
          l
        ), $0(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Mt = a, ge = n;
        break;
      case 5:
        bt || ee(l, e), kn(l);
      case 6:
        if (l.tag === 6 && kn(l), a = Mt, n = ge, Mt = null, Ge(
          t,
          e,
          l
        ), Mt = a, ge = n, Mt !== null)
          if (ge)
            try {
              (Mt.nodeType === 9 ? Mt.body : Mt.nodeName === "HTML" ? Mt.ownerDocument.body : Mt).removeChild(l.stateNode), vt = !0;
            } catch (u) {
              St(
                l,
                e,
                u
              );
            }
          else
            try {
              Mt.removeChild(l.stateNode), vt = !0;
            } catch (u) {
              St(
                l,
                e,
                u
              );
            }
        break;
      case 18:
        Mt !== null && (ge ? (t = Mt, R0(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), hn(t)) : R0(Mt, l.stateNode));
        break;
      case 4:
        a = Mt, n = ge, Mt = l.stateNode.containerInfo, ge = !0, Ge(
          t,
          e,
          l
        ), Mt = a, ge = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Yl(2, l, e), bt || Yl(4, l, e), Ge(
          t,
          e,
          l
        );
        break;
      case 1:
        bt || (ee(l, e), a = l.stateNode, typeof a.componentWillUnmount == "function" && Od(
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
        bt = (a = bt) || l.memoizedState !== null, Ge(
          t,
          e,
          l
        ), bt = a;
        break;
      case 30:
        ee(l, e), Ge(
          t,
          e,
          l
        );
        break;
      case 7:
        bt || ee(l, e), Ge(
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
  function kd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        hn(t);
      } catch (l) {
        St(e, e.return, l);
      }
    }
  }
  function Kd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        hn(t);
      } catch (l) {
        St(e, e.return, l);
      }
  }
  function B1(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new Ld()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new Ld()), e;
      default:
        throw Error(o(435, t.tag));
    }
  }
  function yi(t, e) {
    var l = B1(t);
    e.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = $1.bind(null, t, a);
        a.then(n, n);
      }
    });
  }
  function re(t, e, l) {
    var a = e.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var u = a[n], i = t, c = e, f = c;
        t: for (; f !== null; ) {
          switch (f.tag) {
            case 27:
              if (Kl(f.type)) {
                Mt = f.stateNode, ge = !1;
                break t;
              }
              break;
            case 5:
              Mt = f.stateNode, ge = !1;
              break t;
            case 3:
            case 4:
              Mt = f.stateNode.containerInfo, ge = !0;
              break t;
          }
          f = f.return;
        }
        if (Mt === null) throw Error(o(160));
        Zd(i, c, u), Mt = null, ge = !1, i = u.alternate, i !== null && (i.return = null), u.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        Jd(e, t, l), e = e.sibling;
  }
  var Xe = null;
  function Jd(t, e, l) {
    var a = t.alternate, n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (n & 4 && (a = t.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var u = 0; u < a.length; u++) {
            var i = a[u];
            i.ref.impl = i.nextImpl;
          }
        re(e, t, l), se(t), n & 4 && (Yl(3, t, t.return), Zn(3, t), Yl(5, t, t.return));
        break;
      case 1:
        re(e, t, l), se(t), n & 512 && (bt || a === null || ee(a, a.return)), n & 64 && Jt && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (u = Xe, re(e, t, l), se(t), n & 512 && (bt || a === null || ee(a, a.return)), n & 4)
          if (n = a !== null ? a.memoizedState : null, l = t.memoizedState, a === null)
            if (l === null)
              if (t.stateNode === null)
                if (Jt)
                  t.stateNode = O0(
                    t.type,
                    t.memoizedProps,
                    e.containerInfo,
                    t
                  );
                else {
                  t: {
                    e = t.type, l = t.memoizedProps, n = u.ownerDocument || u;
                    e: switch (e) {
                      case "title":
                        a = n.getElementsByTagName("title")[0], (!a || a[pn] || a[Wt] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(e), n.head.insertBefore(
                          a,
                          n.querySelector("head > title")
                        )), le(a, e, l), a[Wt] = t, kt(a), e = a;
                        break t;
                      case "link":
                        if (u = em(
                          "link",
                          "href",
                          n
                        ).get(e + (l.href || ""))) {
                          for (i = 0; i < u.length; i++)
                            if (a = u[i], a.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && a.getAttribute("rel") === (l.rel == null ? null : l.rel) && a.getAttribute("title") === (l.title == null ? null : l.title) && a.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              u.splice(i, 1);
                              break e;
                            }
                        }
                        a = n.createElement(e), le(a, e, l), n.head.appendChild(a);
                        break;
                      case "meta":
                        if (u = em(
                          "meta",
                          "content",
                          n
                        ).get(e + (l.content || ""))) {
                          for (i = 0; i < u.length; i++)
                            if (a = u[i], a.getAttribute("content") === (l.content == null ? null : "" + l.content) && a.getAttribute("name") === (l.name == null ? null : l.name) && a.getAttribute("property") === (l.property == null ? null : l.property) && a.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && a.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              u.splice(i, 1);
                              break e;
                            }
                        }
                        a = n.createElement(e), le(a, e, l), n.head.appendChild(a);
                        break;
                      default:
                        throw Error(o(468, e));
                    }
                    a[Wt] = t, kt(a), e = a;
                  }
                  t.stateNode = e;
                }
              else
                Jt || Es(u, t.type, t.stateNode);
            else
              t.stateNode = tm(
                u,
                l,
                t.memoizedProps
              );
          else
            n !== l ? (n === null ? (e = a.stateNode, e === null || bt || e.parentNode.removeChild(e)) : n.count--, l === null ? Jt || Es(u, t.type, t.stateNode) : tm(u, l, t.memoizedProps)) : l === null && t.stateNode !== null && Mr(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        re(e, t, l), se(t), n & 512 && (bt || a === null || ee(a, a.return)), a !== null && n & 4 && Mr(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (u = el, el = !1, re(e, t, l), el = u, se(t), n & 512 && (bt || a === null || ee(a, a.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            ja(e, ""), vt = !0;
          } catch (w) {
            St(t, t.return, w);
          }
        }
        n & 4 && t.stateNode != null && (e = t.memoizedProps, Mr(
          t,
          e,
          a !== null ? a.memoizedProps : e
        )), n & 1024 && (Yr = !0);
        break;
      case 6:
        if (re(e, t, l), se(t), n & 4) {
          if (t.stateNode === null)
            throw Error(o(162));
          e = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = e, vt = !0;
          } catch (w) {
            St(t, t.return, w);
          }
        }
        break;
      case 3:
        if (vt = !1, Mi = null, u = Xe, Xe = lu(e.containerInfo), re(e, t, l), Xe = u, se(t), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            hn(e.containerInfo);
          } catch (w) {
            St(t, t.return, w);
          }
        Yr && (Yr = !1, $d(t)), vt = !1;
        break;
      case 4:
        n = el, el = Jt, a = ho(), u = Xe, Xe = lu(
          t.stateNode.containerInfo
        ), re(e, t, l), se(t), Xe = u, vt && Kn && (vi = !0), vt = a, el = n;
        break;
      case 12:
        re(e, t, l), se(t);
        break;
      case 31:
        re(e, t, l), se(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, yi(t, e)));
        break;
      case 13:
        re(e, t, l), se(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (xi = Se()), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, yi(t, e)));
        break;
      case 22:
        u = t.memoizedState !== null, i = a !== null && a.memoizedState !== null;
        var c = Jt, f = bt, p = el;
        Jt = c || u, el = p || u, bt = f || i, re(e, t, l), bt = f, el = p, Jt = c, se(t), n & 8192 && (e = t.stateNode, e._visibility = u ? e._visibility & -2 : e._visibility | 1, !u || a === null || i || Jt || bt || (e = i || bt, l = Jt, a = bt, Jt = u || Jt, bt = e, Ll(t, 2), Jt = l, bt = a), !u && el || Gr(t, u)), n & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, yi(t, l))));
        break;
      case 19:
        re(e, t, l), se(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, yi(t, e)));
        break;
      case 30:
        n & 512 && (bt || a === null || ee(a, a.return)), n = ho(), u = Kn, i = (l & 335544064) === l, c = t.memoizedProps, Kn = i && dl(
          c.default,
          c.update
        ) !== "none", re(e, t, l), se(t), i && a !== null && vt && (t.flags |= 4), Kn = u, vt = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (bt || a === null || ee(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        re(e, t, l), se(t);
    }
  }
  function se(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, a = t.return; a !== null; ) {
          if (Dd(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = t.return; n !== null; ) {
          if (jr(n)) {
            var u = n.stateNode;
            a === null ? a = [u] : a.push(u);
          }
          if (Ar(n)) break;
          n = n.return;
        }
        var i = a;
        if (l == null) throw Error(o(160));
        switch (l.tag) {
          case 27:
            var c = l.stateNode, f = Dr(t);
            fi(
              t,
              f,
              c,
              i
            );
            break;
          case 5:
            var p = l.stateNode;
            l.flags & 32 && (ja(p, ""), l.flags &= -33);
            var w = Dr(t);
            fi(
              t,
              w,
              p,
              i
            );
            break;
          case 3:
          case 4:
            var T = l.stateNode.containerInfo, y = Dr(t);
            Rr(
              t,
              y,
              T,
              i
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (S) {
        St(t, t.return, S);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function $d(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        $d(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, mn = !0, e.reset(), mn = !1), t = t.sibling;
      }
  }
  function $a(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        Fd(e, t), e = e.sibling;
    else Yd(e);
  }
  function Fd(t, e) {
    var l = t.alternate;
    if (l === null) Ur(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (Lr = ll = !1, Hd(), $a(e, t), !ll && !vi) {
            if (t = Pe, t !== null)
              for (var a = 0; a < t.length; a += 3) {
                l = t[a];
                var n = t[a + 1];
                B0(l, t[a + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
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
          $a(e, t);
          break;
        case 4:
          a = ll, ll = !1, $a(e, t), ll && (vi = !0), ll = a;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? Ur(t, !1) : $a(e, t));
          break;
        case 30:
          a = ll, n = Hd(), ll = !1, $a(e, t), ll && (t.flags |= 4);
          var u = t.memoizedProps, i = t.stateNode;
          e = fl(u, i), i = fl(l.memoizedProps, i);
          var c = dl(u.default, u.update);
          c === "none" ? e = !1 : (u = l.memoizedState, l.memoizedState = null, l = t.child, ve = 0, e = Vr(
            t,
            l,
            e,
            i,
            c,
            u,
            !0
          ), ve !== (u === null ? 0 : u.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (ln(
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
        Gd(t, e.alternate, e), e = e.sibling;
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
          ee(l, l.return);
          var n = l.stateNode;
          typeof n.componentWillUnmount == "function" && Od(
            l,
            l.return,
            n
          ), Ll(
            l,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && $0(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          ee(l, l.return), l.tag !== 5 && l.tag !== 27 || kn(l), Ll(
            l,
            a
          );
          break;
        case 6:
          kn(l);
          break;
        case 26:
          ee(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || bt || n.parentNode.removeChild(n), Ll(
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
          ee(l, l.return), Ll(
            l,
            a
          );
          break;
        case 7:
          ee(l, l.return);
        default:
          Ll(
            l,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Qe(t, e, l) {
    for (l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child; e !== null; ) {
      var a = e.alternate, n = t, u = e, i = u.flags, c = (l & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Qe(
            n,
            u,
            l
          ), Zn(4, u);
          break;
        case 1:
          if (Qe(
            n,
            u,
            l
          ), a = u, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (w) {
              St(a, a.return, w);
            }
          if (a = u, n = a.updateQueue, n !== null) {
            var f = a.stateNode;
            try {
              var p = n.shared.hiddenCallbacks;
              if (p !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < p.length; n++)
                  bf(p[n], f);
            } catch (w) {
              St(a, a.return, w);
            }
          }
          c && i & 64 && jd(u), Ie(u, u.return);
          break;
        case 27:
          (l & 2) !== 0 && Rd(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || Md(u), Qe(
            n,
            u,
            l
          ), c && a === null && i & 4 && Or(u), Ie(u, u.return);
          break;
        case 6:
          Md(u);
          break;
        case 26:
          f = u.stateNode, u.memoizedState !== null || f === null || Jt || Es(
            lu(f.ownerDocument),
            u.type,
            f
          ), Qe(
            n,
            u,
            l
          ), c && a === null && i & 4 && Or(u), Ie(u, u.return);
          break;
        case 12:
          Qe(
            n,
            u,
            l
          );
          break;
        case 31:
          Qe(
            n,
            u,
            l
          ), c && i & 4 && kd(n, u);
          break;
        case 13:
          Qe(
            n,
            u,
            l
          ), c && i & 4 && Kd(n, u);
          break;
        case 22:
          u.memoizedState === null && Qe(
            n,
            u,
            l
          ), Ie(u, u.return);
          break;
        case 30:
          Qe(
            n,
            u,
            l
          ), Ie(u, u.return);
          break;
        case 7:
          Ie(u, u.return);
        default:
          Qe(
            n,
            u,
            l
          );
      }
      e = e.sibling;
    }
  }
  function Qr(t, e) {
    var l = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== l && (t != null && t.refCount++, l != null && Mn(l));
  }
  function Zr(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Mn(t));
  }
  function qe(t, e, l, a) {
    var n = (l & 335544064) === l;
    if (e.subtreeFlags & (n ? 10262 : 10256))
      for (e = e.child; e !== null; )
        Wd(
          t,
          e,
          l,
          a
        ), e = e.sibling;
    else n && Vd(e);
  }
  function Wd(t, e, l, a) {
    var n = (l & 335544064) === l;
    n && e.alternate === null && e.return !== null && e.return.alternate !== null && hi(e);
    var u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        qe(
          t,
          e,
          l,
          a
        ), u & 2048 && Zn(9, e);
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
        ), n && Lr && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), u & 2048 && (u = null, e.alternate !== null && (u = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== u && (e.refCount++, u != null && Mn(u)));
        break;
      case 12:
        if (u & 2048) {
          qe(
            t,
            e,
            l,
            a
          ), u = e.stateNode;
          try {
            var i = e.memoizedProps, c = i.id, f = i.onPostCommit;
            typeof f == "function" && f(
              c,
              e.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (p) {
            St(e, e.return, p);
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
        i = e.stateNode, c = e.alternate, e.memoizedState !== null ? (n && c !== null && c.memoizedState === null && hi(c), i._visibility & 2 ? qe(
          t,
          e,
          l,
          a
        ) : Jn(
          t,
          e
        )) : (n && c !== null && c.memoizedState !== null && hi(e), i._visibility & 2 ? qe(
          t,
          e,
          l,
          a
        ) : (i._visibility |= 2, Fa(
          t,
          e,
          l,
          a,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && Qr(c, e);
        break;
      case 24:
        qe(
          t,
          e,
          l,
          a
        ), u & 2048 && Zr(e.alternate, e);
        break;
      case 30:
        n && (u = e.alternate, u !== null && (tl(u.child, !0), tl(e.child, !0))), qe(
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
      var u = t, i = e, c = l, f = a, p = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Fa(
            u,
            i,
            c,
            f,
            n
          ), Zn(8, i);
          break;
        case 23:
          break;
        case 22:
          var w = i.stateNode;
          i.memoizedState !== null ? w._visibility & 2 ? Fa(
            u,
            i,
            c,
            f,
            n
          ) : Jn(
            u,
            i
          ) : (w._visibility |= 2, Fa(
            u,
            i,
            c,
            f,
            n
          )), n && p & 2048 && Qr(
            i.alternate,
            i
          );
          break;
        case 24:
          Fa(
            u,
            i,
            c,
            f,
            n
          ), n && p & 2048 && Zr(i.alternate, i);
          break;
        default:
          Fa(
            u,
            i,
            c,
            f,
            n
          );
      }
      e = e.sibling;
    }
  }
  function Jn(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t, a = e, n = a.flags;
        switch (a.tag) {
          case 22:
            Jn(l, a), n & 2048 && Qr(
              a.alternate,
              a
            );
            break;
          case 24:
            Jn(l, a), n & 2048 && Zr(a.alternate, a);
            break;
          default:
            Jn(l, a);
        }
        e = e.sibling;
      }
  }
  var ba = 8192;
  function pa(t, e, l) {
    if (t.subtreeFlags & ba)
      for (t = t.child; t !== null; )
        Id(
          t,
          e,
          l
        ), t = t.sibling;
  }
  function Id(t, e, l) {
    switch (t.tag) {
      case 26:
        pa(
          t,
          e,
          l
        ), t.flags & ba && (t.memoizedState !== null ? Xv(
          l,
          Xe,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && um(l, t)));
        break;
      case 5:
        pa(
          t,
          e,
          l
        ), t.flags & ba && (t = t.stateNode, (e & 335544128) === e && um(l, t));
        break;
      case 3:
      case 4:
        var a = Xe;
        Xe = lu(t.stateNode.containerInfo), pa(
          t,
          e,
          l
        ), Xe = a;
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
  function Pd(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function $n(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          $t = a, e0(
            a,
            t
          );
        }
      Pd(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        t0(t), t = t.sibling;
  }
  function t0(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        $n(t), t.flags & 2048 && Yl(9, t, t.return);
        break;
      case 3:
        $n(t);
        break;
      case 12:
        $n(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, bi(t)) : $n(t);
        break;
      default:
        $n(t);
    }
  }
  function bi(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          $t = a, e0(
            a,
            t
          );
        }
      Pd(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          Yl(8, e, e.return), bi(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, bi(e));
          break;
        default:
          bi(e);
      }
      t = t.sibling;
    }
  }
  function e0(t, e) {
    for (; $t !== null; ) {
      var l = $t;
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
          Mn(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, $t = a;
      else
        t: for (l = t; $t !== null; ) {
          a = $t;
          var n = a.sibling, u = a.return;
          if (Qd(a), a === l) {
            $t = null;
            break t;
          }
          if (n !== null) {
            n.return = u, $t = n;
            break t;
          }
          $t = u;
        }
    }
  }
  var q1 = {
    getCacheForType: function(t) {
      var e = It(Yt), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return It(Yt).controller.signal;
    }
  }, V1 = typeof WeakMap == "function" ? WeakMap : Map, yt = 0, Tt = null, nt = null, it = 0, xt = 0, Ce = null, Gl = !1, Wa = !1, kr = !1, Sl = 0, Bt = 0, Xl = 0, xa = 0, pi = 0, Ae = 0, Ia = 0, Fn = null, ye = null, Kr = !1, xi = 0, l0 = 0, Si = 1 / 0, wi = null, Ql = null, Rt = 0, Ze = null, Sa = null, nl = 0, Jr = 0, $r = null, a0 = null, Pa = null, tn = null, en = null, Wn = 0, _i = null;
  function je() {
    return (yt & 2) !== 0 && it !== 0 ? it & -it : V.T !== null ? us() : no();
  }
  function n0() {
    if (Ae === 0)
      if ((it & 536870912) === 0 || at) {
        var t = yu;
        yu <<= 1, (yu & 3932160) === 0 && (yu = 262144), Ae = t;
      } else Ae = 536870912;
    return t = Pt.current, t !== null && (t.flags |= 32), Ae;
  }
  function ln(t, e) {
    if (e != null) {
      var l = t.stateNode, a = l.ref;
      a === null && (a = l.ref = q0(
        fl(t.memoizedProps, l)
      )), tn === null && (tn = []), tn.push(e.bind(null, a));
    }
  }
  function be(t, e, l) {
    (t === Tt && (xt === 2 || xt === 9) || t.cancelPendingCommit !== null) && (an(t, 0), Zl(
      t,
      it,
      Ae,
      !1
    )), bn(t, l), ((yt & 2) === 0 || t !== Tt) && (t === Tt && ((yt & 2) === 0 && (xa |= l), Bt === 4 && Zl(
      t,
      it,
      Ae,
      !1
    )), ul(t));
  }
  function u0(t, e, l) {
    if ((yt & 6) !== 0) throw Error(o(327));
    var a = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || yn(t, e), n = a ? G1(t, e) : Wr(t, e, !0), u = a;
    do {
      if (n === 0) {
        Wa && !a && Zl(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, u && !Y1(l)) {
          n = Wr(t, e, !1), u = !1;
          continue;
        }
        if (n === 2) {
          if (u = e, t.errorRecoveryDisabledLanes & u)
            var i = 0;
          else
            i = t.pendingLanes & -536870913, i = i !== 0 ? i : i & 536870912 ? 536870912 : 0;
          if (i !== 0) {
            e = i;
            t: {
              var c = t;
              n = Fn;
              var f = c.current.memoizedState.isDehydrated;
              if (f && (an(c, i).flags |= 256), i = Wr(
                c,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (kr && !f) {
                  c.errorRecoveryDisabledLanes |= u, xa |= u, n = 4;
                  break t;
                }
                u = ye, ye = n, u !== null && (ye === null ? ye = u : ye.push.apply(
                  ye,
                  u
                ));
              }
              n = i;
            }
            if (u = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          an(t, 0), Zl(t, e, 0, !0);
          break;
        }
        t: {
          switch (a = t, u = n, u) {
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
                Ae,
                !Gl
              );
              break t;
            case 2:
              ye = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((e & 62914560) === e && (n = xi + 300 - Se(), 10 < n)) {
            if (Zl(
              a,
              e,
              Ae,
              !Gl
            ), pu(a, 0, !0) !== 0) break t;
            nl = e, a.timeoutHandle = gs(
              i0.bind(
                null,
                a,
                l,
                ye,
                wi,
                Kr,
                e,
                Ae,
                xa,
                Ia,
                Gl,
                u,
                "Throttled",
                -0,
                0
              ),
              n
            );
            break t;
          }
          i0(
            a,
            l,
            ye,
            wi,
            Kr,
            e,
            Ae,
            xa,
            Ia,
            Gl,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    ul(t);
  }
  function i0(t, e, l, a, n, u, i, c, f, p, w, T, y, S) {
    t.timeoutHandle = -1;
    var U = e.subtreeFlags, q = (u & 335544064) === u;
    if (T = null, (q || U & 8192 || (U & 16785408) === 16785408) && (T = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: $e
    }, Ee = null, Id(
      e,
      u,
      T
    ), q && (U = T, q = t.containerInfo, q = (q.nodeType === 9 ? q : q.ownerDocument).__reactViewTransition, q != null && (U.count++, U.waitingForViewTransition = !0, U = uu.bind(U), q.finished.then(U, U))), U = (u & 62914560) === u ? xi - Se() : (u & 4194048) === u ? l0 - Se() : 0, U = Qv(
      T,
      U
    ), U !== null)) {
      nl = u, t.cancelPendingCommit = U(
        h0.bind(
          null,
          t,
          e,
          u,
          l,
          a,
          n,
          i,
          c,
          f,
          p,
          w,
          T,
          null,
          y,
          S
        )
      ), Zl(t, u, i, !p);
      return;
    }
    h0(
      t,
      e,
      u,
      l,
      a,
      n,
      i,
      c,
      f,
      p,
      w,
      T
    );
  }
  function Y1(t) {
    for (var e = t; ; ) {
      var l = e.tag;
      if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var n = l[a], u = n.getSnapshot;
          n = n.value;
          try {
            if (!Te(u(), n)) return !1;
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
    e = Ps(t, e), e &= ~pi, e &= ~xa, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var n = e; 0 < n; ) {
      var u = 31 - _e(n), i = 1 << u;
      a[u] = -1, n &= ~i;
    }
    l !== 0 && eo(t, l, e);
  }
  function Ni() {
    return (yt & 6) === 0 ? (In(0), !1) : !0;
  }
  function Fr() {
    if (nt !== null) {
      if (xt === 0)
        var t = nt.return;
      else
        t = nt, vl = ra = null, nr(t), Xa = null, Un = 0, t = nt;
      for (; t !== null; )
        Ad(t.alternate, t), t = t.return;
      nt = null;
    }
  }
  function an(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, ov(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), nl = 0, Fr(), Tt = t, nt = l = ml(t.current, null), it = e, xt = 0, Ce = null, Gl = !1, Wa = yn(t, e), kr = !1, Ia = Ae = pi = xa = Xl = Bt = 0, ye = Fn = null, Kr = !1, Sl = Ps(t, e), Mu(), l;
  }
  function c0(t, e) {
    tt = null, V.H = ai, e === Ga || e === Xu ? (e = hf(), xt = 3) : e === Zc ? (e = hf(), xt = 4) : xt = e === pr ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, Ce = e, nt === null && (Bt = 1, ni(
      t,
      Re(e, t.current)
    ));
  }
  function r0() {
    var t = Pt.current;
    return t === null ? !0 : (it & 4194048) === it ? ue === null : (it & 62914560) === it || (it & 536870912) !== 0 ? t === ue : !1;
  }
  function s0() {
    var t = V.H;
    return V.H = ai, t === null ? ai : t;
  }
  function o0() {
    var t = V.A;
    return V.A = q1, t;
  }
  function Ti() {
    Bt = 4, Gl || (it & 4194048) !== it && Pt.current !== null || (Wa = !0), (Xl & 134217727) === 0 && (xa & 134217727) === 0 || Tt === null || Zl(
      Tt,
      it,
      Ae,
      !1
    );
  }
  function Wr(t, e, l) {
    var a = yt;
    yt |= 2;
    var n = s0(), u = o0();
    (Tt !== t || it !== e) && (wi = null, an(t, e)), e = !1;
    var i = Bt;
    t: do
      try {
        if (xt !== 0 && nt !== null) {
          var c = nt, f = Ce;
          switch (xt) {
            case 8:
              Fr(), i = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              Pt.current === null && (e = !0);
              var p = xt;
              if (xt = 0, Ce = null, nn(t, c, f, p), l && Wa) {
                i = 0;
                break t;
              }
              break;
            default:
              p = xt, xt = 0, Ce = null, nn(t, c, f, p);
          }
        }
        L1(), i = Bt;
        break;
      } catch (w) {
        c0(t, w);
      }
    while (!0);
    return e && t.shellSuspendCounter++, vl = ra = null, yt = a, V.H = n, V.A = u, nt === null && (Tt = null, it = 0, Mu()), i;
  }
  function L1() {
    for (; nt !== null; ) f0(nt);
  }
  function G1(t, e) {
    var l = yt;
    yt |= 2;
    var a = s0(), n = o0();
    Tt !== t || it !== e ? (wi = null, Si = Se() + 500, an(t, e)) : Wa = yn(
      t,
      e
    );
    t: do
      try {
        if (xt !== 0 && nt !== null) {
          e = nt;
          var u = Ce;
          e: switch (xt) {
            case 1:
              xt = 0, Ce = null, nn(t, e, u, 1);
              break;
            case 2:
            case 9:
              if (df(u)) {
                xt = 0, Ce = null, d0(e);
                break;
              }
              e = function() {
                xt !== 2 && xt !== 9 || Tt !== t || (xt = 7), ul(t);
              }, u.then(e, e);
              break t;
            case 3:
              xt = 7;
              break t;
            case 4:
              xt = 5;
              break t;
            case 7:
              df(u) ? (xt = 0, Ce = null, d0(e)) : (xt = 0, Ce = null, nn(t, e, u, 7));
              break;
            case 5:
              var i = null;
              switch (nt.tag) {
                case 26:
                  i = nt.memoizedState;
                case 5:
                case 27:
                  var c = nt;
                  if (i ? am(i) : c.stateNode.complete) {
                    xt = 0, Ce = null;
                    var f = c.sibling;
                    if (f !== null) nt = f;
                    else {
                      var p = c.return;
                      p !== null ? (nt = p, zi(p)) : nt = null;
                    }
                    break e;
                  }
              }
              xt = 0, Ce = null, nn(t, e, u, 5);
              break;
            case 6:
              xt = 0, Ce = null, nn(t, e, u, 6);
              break;
            case 8:
              Fr(), Bt = 6;
              break t;
            default:
              throw Error(o(462));
          }
        }
        X1();
        break;
      } catch (w) {
        c0(t, w);
      }
    while (!0);
    return vl = ra = null, V.H = a, V.A = n, yt = l, nt !== null ? 0 : (Tt = null, it = 0, Mu(), Bt);
  }
  function X1() {
    for (; nt !== null && !ih(); )
      f0(nt);
  }
  function f0(t) {
    var e = Ed(t.alternate, t, Sl);
    t.memoizedProps = t.pendingProps, e === null ? zi(t) : nt = e;
  }
  function d0(t) {
    var e = t, l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = xd(
          l,
          e,
          e.pendingProps,
          e.type,
          void 0,
          it
        );
        break;
      case 11:
        e = xd(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          it
        );
        break;
      case 5:
        nr(e);
        var a = e;
        a === Kt && (at ? (qu(a), a.tag === 5 && a.stateNode != null && (Ct = a.stateNode)) : (qu(a), at = !0));
      default:
        Ad(l, e), e = nt = tf(e, Sl), e = Ed(l, e, Sl);
    }
    t.memoizedProps = t.pendingProps, e === null ? zi(t) : nt = e;
  }
  function nn(t, e, l, a) {
    vl = ra = null, nr(e), Xa = null, Un = 0;
    var n = e.return;
    try {
      if (j1(
        t,
        n,
        e,
        l,
        it
      )) {
        Bt = 1, ni(
          t,
          Re(l, t.current)
        ), nt = null;
        return;
      }
    } catch (u) {
      if (n !== null) throw nt = n, u;
      Bt = 1, ni(
        t,
        Re(l, t.current)
      ), nt = null;
      return;
    }
    e.flags & 32768 ? (at || a === 1 ? t = !0 : Wa || (it & 536870912) !== 0 ? t = !1 : (Gl = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Pt.current, a !== null && a.tag === 13 && (a.flags |= 16384))), m0(e, t)) : zi(e);
  }
  function zi(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        m0(
          e,
          Gl
        );
        return;
      }
      t = e.return;
      var l = R1(
        e.alternate,
        e,
        Sl
      );
      if (l !== null) {
        nt = l;
        return;
      }
      if (e = e.sibling, e !== null) {
        nt = e;
        return;
      }
      nt = e = t;
    } while (e !== null);
    Bt === 0 && (Bt = 5);
  }
  function m0(t, e) {
    do {
      var l = U1(t.alternate, t);
      if (l !== null) {
        l.flags &= 32767, nt = l;
        return;
      }
      if (l = t.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !e && (t = t.sibling, t !== null)) {
        nt = t;
        return;
      }
      nt = t = l;
    } while (t !== null);
    Bt = 6, nt = null;
  }
  function h0(t, e, l, a, n, u, i, c, f, p, w, T) {
    t.cancelPendingCommit = null;
    do
      Ei();
    while (Rt !== 0);
    if ((yt & 6) !== 0) throw Error(o(327));
    if (e !== null) {
      if (e === t.current) throw Error(o(177));
      t === Tt && (nt = Tt = null, it = 0), Sa = e, Ze = t, nl = l, $r = n, a0 = a, Q1(
        t,
        e,
        l,
        i,
        c,
        f,
        T
      );
    }
  }
  function Q1(t, e, l, a, n, u, i) {
    var c = e.lanes | e.childLanes;
    if (Jr = c, c |= Mc, gh(
      t,
      l,
      c,
      a,
      n,
      u
    ), tn = null, (l & 335544064) === l ? (en = b1(t), a = 10262) : (en = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, F1(vu, function() {
      return es(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), di = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = V.T, V.T = null, n = $.p, $.p = 2, u = yt, yt |= 4;
      try {
        H1(t, e, l);
      } finally {
        yt = u, $.p = n, V.T = a;
      }
    }
    Rt = 1, di ? Pa = gv(
      i,
      t.containerInfo,
      en,
      Ir,
      Pr,
      k1,
      ts,
      es,
      Z1
    ) : (Ir(), Pr(), ts());
  }
  function Z1(t) {
    if (Rt !== 0) {
      var e = Ze.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function k1() {
    Rt === 3 && (Rt = 0, Fd(Sa, Ze), Rt = 4);
  }
  function Ir() {
    if (Rt === 1) {
      Rt = 0;
      var t = Ze, e = Sa, l = nl, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = V.T, V.T = null;
        var n = $.p;
        $.p = 2;
        var u = yt;
        yt |= 4;
        try {
          Kn = vi = !1, Jd(e, t, l), l = ms;
          var i = Qo(t.containerInfo), c = l.focusedElem, f = l.selectionRange;
          if (i !== c && c && c.ownerDocument && Xo(
            c.ownerDocument.documentElement,
            c
          )) {
            if (f !== null && Ec(c)) {
              var p = f.start, w = f.end;
              if (w === void 0 && (w = p), "selectionStart" in c)
                c.selectionStart = p, c.selectionEnd = Math.min(
                  w,
                  c.value.length
                );
              else {
                var T = c.ownerDocument || document, y = T && T.defaultView || window;
                if (y.getSelection) {
                  var S = y.getSelection(), U = c.textContent.length, q = Math.min(f.start, U), et = f.end === void 0 ? q : Math.min(f.end, U);
                  !S.extend && q > et && (i = et, et = q, q = i);
                  var b = Go(
                    c,
                    q
                  ), m = Go(
                    c,
                    et
                  );
                  if (b && m && (S.rangeCount !== 1 || S.anchorNode !== b.node || S.anchorOffset !== b.offset || S.focusNode !== m.node || S.focusOffset !== m.offset)) {
                    var x = T.createRange();
                    x.setStart(b.node, b.offset), S.removeAllRanges(), q > et ? (S.addRange(x), S.extend(m.node, m.offset)) : (x.setEnd(m.node, m.offset), S.addRange(x));
                  }
                }
              }
            }
            for (T = [], S = c; S = S.parentNode; )
              S.nodeType === 1 && T.push({
                element: S,
                left: S.scrollLeft,
                top: S.scrollTop
              });
            for (typeof c.focus == "function" && c.focus(), c = 0; c < T.length; c++) {
              var N = T[c];
              N.element.scrollLeft = N.left, N.element.scrollTop = N.top;
            }
          }
          mn = !!ds, ms = ds = null;
        } finally {
          yt = u, $.p = n, V.T = a;
        }
      }
      t.current = e, Rt = 2;
    }
  }
  function Pr() {
    if (Rt === 2) {
      Rt = 0;
      var t = Ze, e = Sa, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = V.T, V.T = null;
        var a = $.p;
        $.p = 2;
        var n = yt;
        yt |= 4;
        try {
          Gd(t, e.alternate, e);
        } finally {
          yt = n, $.p = a, V.T = l;
        }
      }
      Rt = 3;
    }
  }
  function ts() {
    if (Rt === 4 || Rt === 3) {
      Rt = 0;
      var t = Pa;
      Pa = null, ch();
      var e = Ze, l = Sa, a = nl, n = a0, u = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & u) !== 0 || (l.flags & u) !== 0 ? Rt = 5 : (Rt = 0, Sa = Ze = null, v0(e, e.pendingLanes)), u = e.pendingLanes, u === 0 && (Ql = null), sc(a), l = l.stateNode, we && typeof we.onCommitFiberRoot == "function")
        try {
          we.onCommitFiberRoot(
            gn,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = V.T, u = $.p, $.p = 2, V.T = null;
        try {
          for (var i = e.onRecoverableError, c = 0; c < n.length; c++) {
            var f = n[c];
            i(f.value, {
              componentStack: f.stack
            });
          }
        } finally {
          V.T = l, $.p = u;
        }
      }
      if (n = tn, i = en, en = null, n !== null && (tn = null, i === null && (i = []), t !== null))
        for (f = 0; f < n.length; f++)
          l = (0, n[f])(
            i
          ), l !== void 0 && t.finished.finally(l);
      (nl & 3) !== 0 && Ei(), ul(e), u = e.pendingLanes, (a & 261930) !== 0 && (u & 42) !== 0 ? e === _i ? Wn++ : (Wn = 0, _i = e) : (Wn = 0, _i = null), In(0);
    }
  }
  function v0(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Mn(e)));
  }
  function Ei() {
    return Pa !== null && (Pa.skipTransition(), Pa = null), Ir(), Pr(), ts(), es();
  }
  function es() {
    if (Rt !== 5) return !1;
    var t = Ze, e = Jr;
    Jr = 0;
    var l = sc(nl), a = V.T, n = $.p;
    try {
      $.p = 32 > l ? 32 : l, V.T = null, l = $r, $r = null;
      var u = Ze, i = nl;
      if (Rt = 0, Sa = Ze = null, nl = 0, (yt & 6) !== 0) throw Error(o(331));
      var c = yt;
      if (yt |= 4, t0(u.current), Wd(
        u,
        u.current,
        i,
        l
      ), yt = c, In(0, !1), we && typeof we.onPostCommitFiberRoot == "function")
        try {
          we.onPostCommitFiberRoot(gn, u);
        } catch {
        }
      return !0;
    } finally {
      $.p = n, V.T = a, v0(t, e);
    }
  }
  function g0(t, e, l) {
    e = Re(l, e), e = br(t.stateNode, e, 2), t = Hl(t, e, 2), t !== null && (bn(t, 2), ul(t));
  }
  function St(t, e, l) {
    if (t.tag === 3)
      g0(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          g0(
            e,
            t,
            l
          );
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Ql === null || !Ql.has(a))) {
            t = Re(l, t), l = dd(2), a = Hl(e, l, 2), a !== null && (md(
              l,
              a,
              e,
              t
            ), bn(a, 2), ul(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function ls(t, e, l) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new V1();
      var n = /* @__PURE__ */ new Set();
      a.set(e, n);
    } else
      n = a.get(e), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(e, n));
    n.has(l) || (kr = !0, n.add(l), t = K1.bind(null, t, e, l), e.then(t, t));
  }
  function K1(t, e, l) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, Tt === t && (it & l) === l && ((Bt === 4 || Bt === 3 && (it & 62914560) === it && 300 > Se() - xi) && (yt & 2) === 0 ? an(t, 0) : pi |= l, Ia === it && (Ia = 0)), ul(t);
  }
  function y0(t, e) {
    e === 0 && (e = to()), t = ua(t, e), t !== null && (bn(t, e), ul(t));
  }
  function J1(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), y0(t, l);
  }
  function $1(t, e) {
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
    a !== null && a.delete(e), y0(t, l);
  }
  function F1(t, e) {
    return uc(t, e);
  }
  var un = null, cn = null, as = !1, Ci = !1, ns = !1, kl = 0;
  function ul(t) {
    t !== cn && t.next === null && (cn === null ? un = cn = t : cn = cn.next = t), Ci = !0, as || (as = !0, I1());
  }
  function In(t, e) {
    if (!ns && Ci) {
      ns = !0;
      do
        for (var l = !1, a = un; a !== null; ) {
          if (t !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var i = a.suspendedLanes, c = a.pingedLanes;
              u = (1 << 31 - _e(42 | t) + 1) - 1, u &= n & ~(i & ~c), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (l = !0, S0(a, u));
          } else
            u = it, u = pu(
              a,
              a === Tt ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || yn(a, u) || (l = !0, S0(a, u));
          a = a.next;
        }
      while (l);
      ns = !1;
    }
  }
  function W1() {
    b0();
  }
  function b0() {
    Ci = as = !1;
    var t = 0;
    kl !== 0 && sv() && (t = kl);
    for (var e = Se(), l = null, a = un; a !== null; ) {
      var n = a.next, u = p0(a, e);
      u === 0 ? (a.next = null, l === null ? un = n : l.next = n, n === null && (cn = l)) : (l = a, (t !== 0 || (u & 3) !== 0) && (Ci = !0)), a = n;
    }
    Rt !== 0 && Rt !== 5 || In(t), kl !== 0 && (kl = 0);
  }
  function p0(t, e) {
    for (var l = t.suspendedLanes, a = t.pingedLanes, n = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
      var i = 31 - _e(u), c = 1 << i, f = n[i];
      f === -1 ? ((c & l) === 0 || (c & a) !== 0) && (n[i] = vh(c, e)) : f <= e && (t.expiredLanes |= c), u &= ~c;
    }
    if (e = Tt, l = it, l = pu(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, l === 0 || t === e && (xt === 2 || xt === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && ic(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || yn(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (a !== null && ic(a), sc(l)) {
        case 2:
        case 8:
          l = Ws;
          break;
        case 32:
          l = vu;
          break;
        case 268435456:
          l = Is;
          break;
        default:
          l = vu;
      }
      return a = x0.bind(null, t), l = uc(l, a), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return a !== null && a !== null && ic(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function x0(t, e) {
    if (Rt !== 0 && Rt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (Ei() && t.callbackNode !== l)
      return null;
    var a = it;
    return a = pu(
      t,
      t === Tt ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (u0(t, a, e), p0(t, Se()), t.callbackNode != null && t.callbackNode === l ? x0.bind(null, t) : null);
  }
  function S0(t, e) {
    if (Ei()) return null;
    u0(t, e, !0);
  }
  function I1() {
    fv(function() {
      (yt & 6) !== 0 ? uc(
        Fs,
        W1
      ) : b0();
    });
  }
  function us() {
    if (kl === 0) {
      var t = fa;
      t === 0 && (t = gu, gu <<= 1, (gu & 261888) === 0 && (gu = 256)), kl = t;
    }
    return kl;
  }
  function w0(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Nu(t);
  }
  function P1(t, e, l, a, n) {
    if (e === "submit" && l && l.stateNode === n) {
      var u = w0(
        (n[me] || null).action
      ), i = a.submitter;
      i && (e = (e = i[me] || null) ? w0(e.formAction) : i.getAttribute("formAction"), e !== null && (u = e, i = null));
      var c = new Cu(
        "action",
        "action",
        null,
        a,
        n
      );
      t.push({
        event: c,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (kl !== 0) {
                  var f = new FormData(n, i);
                  mr(
                    l,
                    {
                      pending: !0,
                      data: f,
                      method: n.method,
                      action: u
                    },
                    null,
                    f
                  );
                }
              } else
                typeof u == "function" && (c.preventDefault(), f = new FormData(n, i), mr(
                  l,
                  {
                    pending: !0,
                    data: f,
                    method: n.method,
                    action: u
                  },
                  u,
                  f
                ));
            },
            currentTarget: n
          }
        ]
      });
    }
  }
  for (var is = 0; is < Oc.length; is++) {
    var cs = Oc[is], tv = cs.toLowerCase(), ev = cs[0].toUpperCase() + cs.slice(1);
    Le(
      tv,
      "on" + ev
    );
  }
  Le(Ko, "onAnimationEnd"), Le(Jo, "onAnimationIteration"), Le($o, "onAnimationStart"), Le("dblclick", "onDoubleClick"), Le("focusin", "onFocus"), Le("focusout", "onBlur"), Le(o1, "onTransitionRun"), Le(f1, "onTransitionStart"), Le(d1, "onTransitionCancel"), Le(Fo, "onTransitionEnd"), Ca("onMouseEnter", ["mouseout", "mouseover"]), Ca("onMouseLeave", ["mouseout", "mouseover"]), Ca("onPointerEnter", ["pointerout", "pointerover"]), Ca("onPointerLeave", ["pointerout", "pointerover"]), la(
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
  var Pn = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), lv = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Pn)
  );
  function _0(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var a = t[l], n = a.event;
      a = a.listeners;
      t: {
        var u = void 0;
        if (e)
          for (var i = a.length - 1; 0 <= i; i--) {
            var c = a[i], f = c.instance, p = c.currentTarget;
            if (c = c.listener, f !== u && n.isPropagationStopped())
              break t;
            u = c, n.currentTarget = p;
            try {
              u(n);
            } catch (w) {
              Ou(w);
            }
            n.currentTarget = null, u = f;
          }
        else
          for (i = 0; i < a.length; i++) {
            if (c = a[i], f = c.instance, p = c.currentTarget, c = c.listener, f !== u && n.isPropagationStopped())
              break t;
            u = c, n.currentTarget = p;
            try {
              u(n);
            } catch (w) {
              Ou(w);
            }
            n.currentTarget = null, u = f;
          }
      }
    }
  }
  function ut(t, e) {
    var l = e[io];
    l === void 0 && (l = e[io] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    l.has(a) || (N0(e, t, 2, !1), l.add(a));
  }
  function rs(t, e, l) {
    var a = 0;
    e && (a |= 4), N0(
      l,
      t,
      a,
      e
    );
  }
  var Ai = "_reactListening" + Math.random().toString(36).slice(2);
  function ss(t) {
    if (!t[Ai]) {
      t[Ai] = !0, so.forEach(function(l) {
        l !== "selectionchange" && (lv.has(l) || rs(l, !1, t), rs(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Ai] || (e[Ai] = !0, rs("selectionchange", !1, e));
    }
  }
  function N0(t, e, l, a) {
    switch (mm(e)) {
      case 2:
        var n = Jv;
        break;
      case 8:
        n = $v;
        break;
      default:
        n = As;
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
  function os(t, e, l, a, n) {
    var u = a;
    if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
      t: for (; ; ) {
        if (a === null) return;
        var i = a.tag;
        if (i === 3 || i === 4) {
          var c = a.stateNode.containerInfo;
          if (c === n) break;
          if (i === 4)
            for (i = a.return; i !== null; ) {
              var f = i.tag;
              if ((f === 3 || f === 4) && i.stateNode.containerInfo === n)
                return;
              i = i.return;
            }
          for (; c !== null; ) {
            if (i = ea(c), i === null) return;
            if (f = i.tag, f === 5 || f === 6 || f === 26 || f === 27) {
              a = u = i;
              continue t;
            }
            c = c.parentNode;
          }
        }
        a = a.return;
      }
    _o(function() {
      var p = u, w = vc(l), T = [];
      t: {
        var y = Wo.get(t);
        if (y !== void 0) {
          var S = Cu, U = t;
          switch (t) {
            case "keypress":
              if (zu(l) === 0) break t;
            case "keydown":
            case "keyup":
              S = Yh;
              break;
            case "focusin":
              U = "focus", S = Sc;
              break;
            case "focusout":
              U = "blur", S = Sc;
              break;
            case "beforeblur":
            case "afterblur":
              S = Sc;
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
              S = zo;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              S = Ch;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              S = Zh;
              break;
            case Ko:
            case Jo:
            case $o:
              S = Oh;
              break;
            case Fo:
              S = Kh;
              break;
            case "scroll":
            case "scrollend":
              S = zh;
              break;
            case "wheel":
              S = $h;
              break;
            case "copy":
            case "cut":
            case "paste":
              S = Dh;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              S = Co;
              break;
            case "submit":
              S = Xh;
              break;
            case "toggle":
            case "beforetoggle":
              S = Wh;
          }
          var q = (e & 4) !== 0, et = !q && (t === "scroll" || t === "scrollend"), b = q ? y !== null ? y + "Capture" : null : y;
          q = [];
          for (var m = p, x; m !== null; ) {
            var N = m;
            if (x = N.stateNode, N = N.tag, N !== 5 && N !== 26 && N !== 27 || x === null || b === null || (N = Sn(m, b), N != null && q.push(
              tu(m, N, x)
            )), et) break;
            m = m.return;
          }
          0 < q.length && (y = new S(
            y,
            U,
            null,
            l,
            w
          ), T.push({ event: y, listeners: q }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (S = t === "mouseover" || t === "pointerover", y = t === "mouseout" || t === "pointerout", S && l !== hc && (U = l.relatedTarget || l.fromElement) && (ea(U) || U[Ta]))
            break t;
          (y || S) && (U = w.window === w ? w : (S = w.ownerDocument) ? S.defaultView || S.parentWindow : window, y ? (S = l.relatedTarget || l.toElement, y = p, S = S ? ea(S) : null, S !== null && (et = _(S), q = S.tag, S !== et || q !== 5 && q !== 27 && q !== 6) && (S = null)) : (y = null, S = p), y !== S && (q = zo, N = "onMouseLeave", b = "onMouseEnter", m = "mouse", (t === "pointerout" || t === "pointerover") && (q = Co, N = "onPointerLeave", b = "onPointerEnter", m = "pointer"), et = y == null ? U : xn(y), x = S == null ? U : xn(S), U = new q(
            N,
            m + "leave",
            y,
            l,
            w
          ), U.target = et, U.relatedTarget = x, N = null, ea(w) === p && (q = new q(
            b,
            m + "enter",
            S,
            l,
            w
          ), q.target = x, q.relatedTarget = et, N = q), et = N, q = y && S ? Dt(
            y,
            S,
            av
          ) : null, y !== null && T0(
            T,
            U,
            y,
            q,
            !1
          ), S !== null && et !== null && T0(
            T,
            et,
            S,
            q,
            !0
          )));
        }
        t: {
          if (y = p ? xn(p) : window, S = y.nodeName && y.nodeName.toLowerCase(), S === "select" || S === "input" && y.type === "file")
            var B = Ho;
          else if (Ro(y))
            if (Bo)
              B = c1;
            else {
              B = u1;
              var ct = n1;
            }
          else
            S = y.nodeName, !S || S.toLowerCase() !== "input" || y.type !== "checkbox" && y.type !== "radio" ? p && mc(p.elementType) && (B = Ho) : B = i1;
          if (B && (B = B(t, p))) {
            Uo(
              T,
              B,
              l,
              w
            );
            break t;
          }
          ct && ct(t, y, p);
        }
        switch (ct = p ? xn(p) : window, t) {
          case "focusin":
            (Ro(ct) || ct.contentEditable === "true") && (Ra = ct, Cc = p, An = null);
            break;
          case "focusout":
            An = Cc = Ra = null;
            break;
          case "mousedown":
            Ac = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ac = !1, Zo(T, l, w);
            break;
          case "selectionchange":
            if (s1) break;
          case "keydown":
          case "keyup":
            Zo(T, l, w);
        }
        var Y;
        if (_c)
          t: {
            switch (t) {
              case "compositionstart":
                var k = "onCompositionStart";
                break t;
              case "compositionend":
                k = "onCompositionEnd";
                break t;
              case "compositionupdate":
                k = "onCompositionUpdate";
                break t;
            }
            k = void 0;
          }
        else
          Da ? Mo(t, l) && (k = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (k = "onCompositionStart");
        k && (Ao && l.locale !== "ko" && (Da || k !== "onCompositionStart" ? k === "onCompositionEnd" && Da && (Y = No()) : (El = w, bc = "value" in El ? El.value : El.textContent, Da = !0)), ct = ji(p, k), 0 < ct.length && (k = new Eo(
          k,
          t,
          null,
          l,
          w
        ), T.push({ event: k, listeners: ct }), Y ? k.data = Y : (Y = Do(l), Y !== null && (k.data = Y)))), (Y = Ph ? t1(t, l) : e1(t, l)) && (k = ji(p, "onBeforeInput"), 0 < k.length && (ct = new Eo(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          w
        ), T.push({
          event: ct,
          listeners: k
        }), ct.data = Y)), P1(
          T,
          t,
          p,
          l,
          w
        );
      }
      _0(T, e);
    });
  }
  function tu(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function ji(t, e) {
    for (var l = e + "Capture", a = []; t !== null; ) {
      var n = t, u = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || u === null || (n = Sn(t, l), n != null && a.unshift(
        tu(t, n, u)
      ), n = Sn(t, e), n != null && a.push(
        tu(t, n, u)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function av(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function T0(t, e, l, a, n) {
    for (var u = e._reactName, i = []; l !== null && l !== a; ) {
      var c = l, f = c.alternate, p = c.stateNode;
      if (c = c.tag, f !== null && f === a) break;
      c !== 5 && c !== 26 && c !== 27 || p === null || (f = p, n ? (p = Sn(l, u), p != null && i.unshift(
        tu(l, p, f)
      )) : n || (p = Sn(l, u), p != null && i.push(
        tu(l, p, f)
      ))), l = l.return;
    }
    i.length !== 0 && t.push({ event: e, listeners: i });
  }
  var nv = /\r\n?/g, uv = /\u0000|\uFFFD/g;
  function z0(t) {
    return (typeof t == "string" ? t : "" + t).replace(nv, `
`).replace(uv, "");
  }
  function E0(t, e) {
    return e = z0(e), z0(t) === e;
  }
  function wt(t, e, l, a, n, u) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          e === "body" || e === "textarea" && a === "" || ja(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          e !== "body" && ja(t, "" + a);
        else return;
        break;
      case "className":
        _u(t, "class", a);
        break;
      case "tabIndex":
        _u(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        _u(t, l, a);
        break;
      case "style":
        So(t, a, u);
        return;
      case "data":
        if (e !== "object") {
          _u(t, "data", a);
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
        a = Nu(a), t.setAttribute(l, a);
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
          typeof u == "function" && (l === "formAction" ? (e !== "input" && wt(t, e, "name", n.name, n, null), wt(
            t,
            e,
            "formEncType",
            n.formEncType,
            n,
            null
          ), wt(
            t,
            e,
            "formMethod",
            n.formMethod,
            n,
            null
          ), wt(
            t,
            e,
            "formTarget",
            n.formTarget,
            n,
            null
          )) : (wt(t, e, "encType", n.encType, n, null), wt(t, e, "method", n.method, n, null), wt(t, e, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(l);
          break;
        }
        a = Nu(a), t.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (t.onclick = $e);
        return;
      case "onScroll":
        a != null && ut("scroll", t);
        return;
      case "onScrollEnd":
        a != null && ut("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(o(60));
            u?.__html !== l && (t.innerHTML = l);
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
        l = Nu(a), t.setAttributeNS(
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
        ut("beforetoggle", t), ut("toggle", t), wu(t, "popover", a);
        break;
      case "xlinkActuate":
        sl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        sl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        sl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        sl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        sl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        sl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        sl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        sl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        sl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        wu(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = Nh.get(l) || l, wu(t, l, a);
        else return;
    }
    vt = !0;
  }
  function fs(t, e, l, a, n, u) {
    switch (l) {
      case "style":
        So(t, a, u);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(o(60));
            u?.__html !== l && (t.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof a == "string") ja(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          ja(t, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && ut("scroll", t);
        return;
      case "onScrollEnd":
        a != null && ut("scrollend", t);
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
        if (!oo.hasOwnProperty(l))
          t: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), u = l.slice(2, n ? l.length - 7 : void 0), e = t[me] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(u, e, n), typeof a == "function")) {
              typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(u, a, n);
              break t;
            }
            vt = !0, l in t ? t[l] = a : a === !0 ? t.setAttribute(l, "") : wu(t, l, a);
          }
        return;
    }
    vt = !0;
  }
  function le(t, e, l) {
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
        ut("error", t), ut("load", t);
        var a = !1, n = !1, u;
        for (u in l)
          if (l.hasOwnProperty(u)) {
            var i = l[u];
            if (i != null)
              switch (u) {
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
                  wt(t, e, u, i, l, null);
              }
          }
        n && wt(t, e, "srcSet", l.srcSet, l, null), a && wt(t, e, "src", l.src, l, null);
        return;
      case "input":
        ut("invalid", t);
        var c = u = i = n = null, f = null, p = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var w = l[a];
            if (w != null)
              switch (a) {
                case "name":
                  n = w;
                  break;
                case "type":
                  i = w;
                  break;
                case "checked":
                  f = w;
                  break;
                case "defaultChecked":
                  p = w;
                  break;
                case "value":
                  u = w;
                  break;
                case "defaultValue":
                  c = w;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (w != null)
                    throw Error(o(137, e));
                  break;
                default:
                  wt(t, e, a, w, l, null);
              }
          }
        yo(
          t,
          u,
          c,
          f,
          p,
          i,
          n,
          !1
        );
        return;
      case "select":
        ut("invalid", t), a = i = u = null;
        for (n in l)
          if (l.hasOwnProperty(n) && (c = l[n], c != null))
            switch (n) {
              case "value":
                u = c;
                break;
              case "defaultValue":
                i = c;
                break;
              case "multiple":
                a = c;
              default:
                wt(t, e, n, c, l, null);
            }
        e = u, l = i, t.multiple = !!a, e != null ? Aa(t, !!a, e, !1) : l != null && Aa(t, !!a, l, !0);
        return;
      case "textarea":
        ut("invalid", t), u = n = a = null;
        for (i in l)
          if (l.hasOwnProperty(i) && (c = l[i], c != null))
            switch (i) {
              case "value":
                a = c;
                break;
              case "defaultValue":
                n = c;
                break;
              case "children":
                u = c;
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(o(91));
                break;
              default:
                wt(t, e, i, c, l, null);
            }
        po(t, a, n, u);
        return;
      case "option":
        for (f in l)
          if (l.hasOwnProperty(f) && (a = l[f], a != null))
            switch (f) {
              case "selected":
                t.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                wt(t, e, f, a, l, null);
            }
        return;
      case "dialog":
        ut("beforetoggle", t), ut("toggle", t), ut("cancel", t), ut("close", t);
        break;
      case "iframe":
      case "object":
        ut("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Pn.length; a++)
          ut(Pn[a], t);
        break;
      case "image":
        ut("error", t), ut("load", t);
        break;
      case "details":
        ut("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        ut("error", t), ut("load", t);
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
                wt(t, e, p, a, l, null);
            }
        return;
      default:
        if (mc(e)) {
          for (w in l)
            l.hasOwnProperty(w) && (a = l[w], a !== void 0 && fs(
              t,
              e,
              w,
              a,
              l,
              void 0
            ));
          return;
        }
    }
    for (c in l)
      l.hasOwnProperty(c) && (a = l[c], a != null && wt(t, e, c, a, l, null));
  }
  var iv = {};
  function cv(t, e, l, a) {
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
        var n = null, u = null, i = null, c = null, f = null, p = null, w = null;
        for (S in l) {
          var T = l[S];
          if (l.hasOwnProperty(S) && T != null)
            switch (S) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                f = T;
              default:
                a.hasOwnProperty(S) || wt(t, e, S, null, a, T);
            }
        }
        for (var y in a) {
          var S = a[y];
          if (T = l[y], a.hasOwnProperty(y) && (S != null || T != null))
            switch (y) {
              case "type":
                S !== T && (vt = !0), u = S;
                break;
              case "name":
                S !== T && (vt = !0), n = S;
                break;
              case "checked":
                S !== T && (vt = !0), p = S;
                break;
              case "defaultChecked":
                S !== T && (vt = !0), w = S;
                break;
              case "value":
                S !== T && (vt = !0), i = S;
                break;
              case "defaultValue":
                S !== T && (vt = !0), c = S;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (S != null)
                  throw Error(o(137, e));
                break;
              default:
                S !== T && wt(
                  t,
                  e,
                  y,
                  S,
                  a,
                  T
                );
            }
        }
        fc(
          t,
          i,
          c,
          f,
          p,
          w,
          u,
          n
        );
        return;
      case "select":
        S = i = c = y = null;
        for (u in l)
          if (f = l[u], l.hasOwnProperty(u) && f != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                S = f;
              default:
                a.hasOwnProperty(u) || wt(
                  t,
                  e,
                  u,
                  null,
                  a,
                  f
                );
            }
        for (n in a)
          if (u = a[n], f = l[n], a.hasOwnProperty(n) && (u != null || f != null))
            switch (n) {
              case "value":
                u !== f && (vt = !0), y = u;
                break;
              case "defaultValue":
                u !== f && (vt = !0), c = u;
                break;
              case "multiple":
                u !== f && (vt = !0), i = u;
              default:
                u !== f && wt(
                  t,
                  e,
                  n,
                  u,
                  a,
                  f
                );
            }
        e = c, l = i, a = S, y != null ? Aa(t, !!l, y, !1) : !!a != !!l && (e != null ? Aa(t, !!l, e, !0) : Aa(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        S = y = null;
        for (c in l)
          if (n = l[c], l.hasOwnProperty(c) && n != null && !a.hasOwnProperty(c))
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                wt(t, e, c, null, a, n);
            }
        for (i in a)
          if (n = a[i], u = l[i], a.hasOwnProperty(i) && (n != null || u != null))
            switch (i) {
              case "value":
                n !== u && (vt = !0), y = n;
                break;
              case "defaultValue":
                n !== u && (vt = !0), S = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(o(91));
                break;
              default:
                n !== u && wt(t, e, i, n, a, u);
            }
        bo(t, y, S);
        return;
      case "option":
        for (var U in l)
          if (y = l[U], l.hasOwnProperty(U) && y != null && !a.hasOwnProperty(U))
            switch (U) {
              case "selected":
                t.selected = !1;
                break;
              default:
                wt(
                  t,
                  e,
                  U,
                  null,
                  a,
                  y
                );
            }
        for (f in a)
          if (y = a[f], S = l[f], a.hasOwnProperty(f) && y !== S && (y != null || S != null))
            switch (f) {
              case "selected":
                y !== S && (vt = !0), t.selected = y && typeof y != "function" && typeof y != "symbol";
                break;
              default:
                wt(
                  t,
                  e,
                  f,
                  y,
                  a,
                  S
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
        for (var q in l)
          y = l[q], l.hasOwnProperty(q) && y != null && !a.hasOwnProperty(q) && wt(t, e, q, null, a, y);
        for (p in a)
          if (y = a[p], S = l[p], a.hasOwnProperty(p) && y !== S && (y != null || S != null))
            switch (p) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (y != null)
                  throw Error(o(137, e));
                break;
              default:
                wt(
                  t,
                  e,
                  p,
                  y,
                  a,
                  S
                );
            }
        return;
      default:
        if (mc(e)) {
          for (var et in l)
            y = l[et], l.hasOwnProperty(et) && y !== void 0 && !a.hasOwnProperty(et) && fs(
              t,
              e,
              et,
              void 0,
              a,
              y
            );
          for (w in a)
            y = a[w], S = l[w], !a.hasOwnProperty(w) || y === S || y === void 0 && S === void 0 || fs(
              t,
              e,
              w,
              y,
              a,
              S
            );
          return;
        }
    }
    for (var b in l)
      y = l[b], l.hasOwnProperty(b) && y != null && !a.hasOwnProperty(b) && wt(t, e, b, null, a, y);
    for (T in a)
      y = a[T], S = l[T], !a.hasOwnProperty(T) || y === S || y == null && S == null || wt(t, e, T, y, a, S);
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
  function rv() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], u = n.transferSize, i = n.initiatorType, c = n.duration;
        if (u && c && C0(i)) {
          for (i = 0, c = n.responseEnd, a += 1; a < l.length; a++) {
            var f = l[a], p = f.startTime;
            if (p > c) break;
            var w = f.transferSize, T = f.initiatorType;
            w && C0(T) && (f = f.responseEnd, i += w * (f < c ? 1 : (c - p) / (f - p)));
          }
          if (--a, e += 8 * (u + i) / (n.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var ds = null, ms = null;
  function eu(t) {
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
  function j0(t, e) {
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
  function O0(t, e, l, a) {
    return l = eu(
      l
    ).createElement(t), l[Wt] = a, l[me] = e, le(l, t, e), kt(l), l;
  }
  function hs(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var vs = null;
  function sv() {
    var t = window.event;
    return t && t.type === "popstate" ? t === vs ? !1 : (vs = t, !0) : (vs = null, !1);
  }
  var gs = typeof setTimeout == "function" ? setTimeout : void 0, ov = typeof clearTimeout == "function" ? clearTimeout : void 0, M0 = typeof Promise == "function" ? Promise : void 0, D0 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : gs, fv = typeof queueMicrotask == "function" ? queueMicrotask : typeof M0 < "u" ? function(t) {
    return M0.resolve(null).then(t).catch(dv);
  } : gs;
  function dv(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Kl(t) {
    return t === "head";
  }
  function R0(t, e) {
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
          Ns(
            t.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = t.ownerDocument.head, Ns(l);
          for (var u = l.firstChild; u; ) {
            var i = u.nextSibling, c = u.nodeName;
            u[pn] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && u.rel.toLowerCase() === "stylesheet" || l.removeChild(u), u = i;
          }
        } else
          l === "body" && Ns(t.ownerDocument.body);
      l = n;
    } while (l);
    hn(e);
  }
  function U0(t, e) {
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
  function H0(t, e, l) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, l != null && (t.style.viewTransitionClass = l), l = getComputedStyle(t), l.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var a = 1;
      else
        for (var n = a = 0; n < e.length; n++) {
          var u = e[n];
          0 < u.width && 0 < u.height && a++;
        }
      a === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + l.paddingTop, t.marginBottom = "-" + l.paddingBottom);
    }
  }
  function B0(t, e) {
    t = t.style, e = e.style;
    var l = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (l = e.display, t.display = l == null || typeof l == "boolean" ? "" : l, l = e.margin, l != null ? t.margin = l : (l = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = l == null || typeof l == "boolean" ? "" : l, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function mv(t, e, l) {
    return l = l.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
    };
  }
  function ys(t) {
    var e = t.getBoundingClientRect(), l = getComputedStyle(t);
    return mv(e, l, t);
  }
  function hv(t) {
    return t.documentElement.clientHeight;
  }
  function vv(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function gv(t, e, l, a, n, u, i, c, f) {
    var p = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var w = p.startViewTransition({
        update: function() {
          var y = p.defaultView, S = y.navigation && y.navigation.transition, U = p.fonts.status;
          a();
          var q = [];
          if (U === "loaded" && (hv(p), p.fonts.status === "loading" && q.push(p.fonts.ready)), U = q.length, t !== null)
            for (var et = t.suspenseyImages, b = 0, m = 0; m < et.length; m++) {
              var x = et[m];
              if (!x.complete) {
                var N = x.getBoundingClientRect();
                if (0 < N.bottom && 0 < N.right && N.top < y.innerHeight && N.left < y.innerWidth) {
                  if (b += nm(x), b > Di) {
                    q.length = U;
                    break;
                  }
                  x = new Promise(
                    vv.bind(x)
                  ), q.push(x);
                }
              }
            }
          if (0 < q.length)
            return y = Promise.race([
              Promise.all(q),
              new Promise(function(B) {
                return setTimeout(B, 500);
              })
            ]).then(n, n), (S ? Promise.allSettled([S.finished, y]) : y).then(u, u);
          if (n(), S)
            return S.finished.then(
              u,
              u
            );
          u();
        },
        types: l
      });
      p.__reactViewTransition = w;
      var T = [];
      return w.ready.then(
        function() {
          for (var y = p.documentElement.getAnimations({
            subtree: !0
          }), S = 0; S < y.length; S++) {
            var U = y[S], q = U.effect, et = q.pseudoElement;
            if (et != null && et.startsWith("::view-transition")) {
              T.push(U), U = q.getKeyframes();
              for (var b = et = void 0, m = !0, x = 0; x < U.length; x++) {
                var N = U[x], B = N.width;
                if (et === void 0) et = B;
                else if (et !== B) {
                  m = !1;
                  break;
                }
                if (B = N.height, b === void 0) b = B;
                else if (b !== B) {
                  m = !1;
                  break;
                }
                delete N.width, delete N.height, N.transform === "none" && delete N.transform;
              }
              m && et !== void 0 && b !== void 0 && (q.setKeyframes(U), m = getComputedStyle(
                q.target,
                q.pseudoElement
              ), m.width !== et || m.height !== b) && (m = U[0], m.width = et, m.height = b, m = U[U.length - 1], m.width = et, m.height = b, q.setKeyframes(U));
            }
          }
          i();
        },
        function(y) {
          p.__reactViewTransition === w && (p.__reactViewTransition = null);
          try {
            if (typeof y == "object" && y !== null)
              switch (y.name) {
                case "InvalidStateError":
                  (y.message === "View transition was skipped because document visibility state is hidden." || y.message === "Skipping view transition because document visibility state has become hidden." || y.message === "Skipping view transition because viewport size changed." || y.message === "Transition was aborted because of invalid state") && (y = null);
              }
            y !== null && f(y);
          } finally {
            a(), n(), i();
          }
        }
      ), w.finished.finally(function() {
        for (var y = 0; y < T.length; y++)
          T[y].cancel();
        p.__reactViewTransition === w && (p.__reactViewTransition = null), c();
      }), w;
    } catch {
      return a(), n(), i(), null;
    }
  }
  function wa(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  wa.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : J({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, wa.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, l = t.getAnimations({ subtree: !0 }), a = [], n = 0; n < l.length; n++) {
      var u = l[n].effect;
      u !== null && u.target === t && u.pseudoElement === e && a.push(l[n]);
    }
    return a;
  }, wa.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function q0(t) {
    return {
      name: t,
      group: new wa("group", t),
      imagePair: new wa("image-pair", t),
      old: new wa("old", t),
      new: new wa("new", t)
    };
  }
  function Oe(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Oe.prototype.addEventListener = function(t, e, l) {
    var a = null, n = null;
    if (!(l != null && typeof l != "boolean" && (a = l.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (Y0(u, t, e, l) === -1) {
        var i = this, c = e;
        l != null && typeof l != "boolean" && l.once === !0 && (c = function(f) {
          i.removeEventListener(
            t,
            e,
            l
          ), typeof e == "function" ? e.call(this, f) : e.handleEvent(f);
        }), a !== null && (n = i.removeEventListener.bind(
          i,
          t,
          e,
          l
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = rn(l), u.push({
          type: t,
          listener: e,
          optionsOrUseCapture: l,
          attachedListener: c,
          cleanup: n
        }), h(
          this._fragmentFiber.child,
          !1,
          yv,
          t,
          c,
          a
        );
      }
      this._eventListeners = u;
    }
  };
  function yv(t, e, l, a) {
    return W(t).addEventListener(
      e,
      l,
      a
    ), !1;
  }
  Oe.prototype.removeEventListener = function(t, e, l) {
    var a = this._eventListeners;
    if (a !== null && (e = Y0(
      a,
      t,
      e,
      l
    ), e !== -1)) {
      var n = a[e];
      l = n.attachedListener;
      var u = n.cleanup;
      n = rn(n.optionsOrUseCapture), h(
        this._fragmentFiber.child,
        !1,
        bv,
        t,
        l,
        n
      ), a.splice(e, 1), u !== null && u();
    }
  };
  function bv(t, e, l, a) {
    return W(t).removeEventListener(
      e,
      l,
      a
    ), !1;
  }
  function rn(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function V0(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function Y0(t, e, l, a) {
    if (t.length === 0) return -1;
    a = V0(a);
    for (var n = 0; n < t.length; n++) {
      var u = t[n];
      if (u.type === e && u.listener === l && V0(u.optionsOrUseCapture) === a)
        return n;
    }
    return -1;
  }
  Oe.prototype.dispatchEvent = function(t) {
    var e = C(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = W(e);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !t.bubbles) {
      var a = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (l)
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.addEventListener(
            u.type,
            u.attachedListener,
            rn(u.optionsOrUseCapture)
          );
        }
      if (e.appendChild(a), t = a.dispatchEvent(t), l)
        for (n = 0; n < l.length; n++)
          u = l[n], a.removeEventListener(
            u.type,
            u.attachedListener,
            rn(u.optionsOrUseCapture)
          );
      return e.removeChild(a), t;
    }
    return e.dispatchEvent(t);
  }, Oe.prototype.focus = function(t) {
    h(
      this._fragmentFiber.child,
      !0,
      L0,
      t,
      void 0,
      void 0
    );
  };
  function L0(t, e) {
    return t.tag === 6 ? !1 : (t = W(t), jv(t, e));
  }
  Oe.prototype.focusLast = function(t) {
    var e = [];
    h(
      this._fragmentFiber.child,
      !0,
      bs,
      e,
      void 0,
      void 0
    );
    for (var l = e.length - 1; 0 <= l && !L0(e[l], t); l--) ;
  };
  function bs(t, e) {
    return e.push(t), !1;
  }
  Oe.prototype.blur = function() {
    var t = C(
      this._fragmentFiber
    );
    t !== null && (t = W(t), t = eu(t).activeElement, t !== null && h(
      this._fragmentFiber.child,
      !1,
      pv,
      t,
      void 0,
      void 0
    ));
  };
  function pv(t, e) {
    return t.tag === 6 ? !1 : (t = W(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Oe.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), h(
      this._fragmentFiber.child,
      !1,
      xv,
      t,
      void 0,
      void 0
    );
  };
  function xv(t, e) {
    return t.tag === 6 || (t = W(t), e.observe(t)), !1;
  }
  Oe.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), h(
        this._fragmentFiber.child,
        !1,
        Sv,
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
  function Sv(t, e) {
    return t.tag === 6 || (t = W(t), e.unobserve(t)), !1;
  }
  var ke = [], ps = !1;
  function wv(t, e, l) {
    ke.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), ps || (ps = !0, Ov(function() {
      ps = !1;
      var a = ke;
      ke = [];
      for (var n = 0; n < a.length; n++) {
        var u = a[n];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  Oe.prototype.getClientRects = function() {
    var t = [];
    return h(
      this._fragmentFiber.child,
      !1,
      _v,
      t,
      void 0,
      void 0
    ), t;
  };
  function _v(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      l.selectNodeContents(t), e.push.apply(e, l.getClientRects());
    } else
      t = W(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  Oe.prototype.getRootNode = function(t) {
    var e = C(
      this._fragmentFiber
    );
    return e === null ? this : W(e).getRootNode(t);
  }, Oe.prototype.compareDocumentPosition = function(t) {
    var e = C(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    h(
      this._fragmentFiber.child,
      !1,
      bs,
      l,
      void 0,
      void 0
    );
    var a = W(e);
    if (l.length === 0) {
      if (l = a, H(this._fragmentFiber)) {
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
      return l === t ? n = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = Q(e)[1], l === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (t = W(l).compareDocumentPosition(
        t
      ), n = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = W(l[0]), n = W(l[l.length - 1]);
    var u = H(this._fragmentFiber) ? e.parentElement : a;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = u.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var i = e.compareDocumentPosition(t), c = n.compareDocumentPosition(t), f = i & Node.DOCUMENT_POSITION_CONTAINED_BY || c & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return c = a && u && i & Node.DOCUMENT_POSITION_FOLLOWING && c & Node.DOCUMENT_POSITION_PRECEDING, e = a && e === t || u && n === t || f || c ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && e === t || !u && n === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Nv(
      e,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Nv(t, e, l, a, n) {
    var u = ea(n);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (l = !!u)
        t: {
          for (; u !== null; ) {
            if (u.tag === 7 && (u === e || u.alternate === e)) {
              l = !0;
              break t;
            }
            u = u.return;
          }
          l = !1;
        }
      return l;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (u === null)
        return u = n.ownerDocument, n === u || n === u.documentElement || n === u.body;
      t: {
        for (u = e, e = C(e); u !== null; ) {
          if (!(u.tag !== 5 && u.tag !== 3 && u.tag !== 27 || u !== e && u.alternate !== e)) {
            u = !0;
            break t;
          }
          u = u.return;
        }
        u = !1;
      }
      return u;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!u) && !(e = u === l) && (e = Dt(
      l,
      u,
      jt
    ), e === null ? e = !1 : (h(
      e,
      !0,
      ne,
      u,
      l
    ), u = ft, ft = null, e = u !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!u) && !(e = u === a) && (e = Dt(
      a,
      u,
      jt
    ), e === null ? e = !1 : (h(
      e,
      !0,
      Qt,
      u,
      a
    ), u = ft, _t = ft = null, e = u !== null)), e) : !1;
  }
  function G0(t, e) {
    var l = t.ownerDocument.createRange();
    l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Oe.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(o(566));
    var e = [];
    h(
      this._fragmentFiber.child,
      !1,
      bs,
      e,
      void 0,
      void 0
    );
    var l = t !== !1;
    if (e.length === 0) {
      var a = Q(
        this._fragmentFiber
      );
      if (a = l ? a[1] || a[0] || C(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        t = W(a), G0(t, l);
        return;
      }
      if (a = W(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          l = "host" in a ? a.host : null, l !== null && l.scrollIntoView(t);
          return;
        }
        a.scrollIntoView(t);
      }
    }
    for (a = l ? e.length - 1 : 0; a !== (l ? -1 : e.length); ) {
      var n = e[a];
      n.tag === 6 ? (n = W(n), G0(n, l)) : W(n).scrollIntoView(t), a += l ? -1 : 1;
    }
  };
  function Tv(t, e) {
    return t = W(t), X0(t, e), !1;
  }
  function X0(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function Q0(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        t.addEventListener(
          n.type,
          n.attachedListener,
          rn(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(u) {
      for (var i = 0, c = 0; c < ke.length; c++) {
        var f = ke[c];
        (f.fragmentInstance !== e || f.observer !== u || f.instance !== t) && (ke[i++] = f);
      }
      ke.length = i, u.observe(t);
    }), X0(t, e));
  }
  function zv(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        t.removeEventListener(
          n.type,
          n.attachedListener,
          rn(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(u) {
      typeof u.rootMargin == "string" ? wv(
        e,
        u,
        t
      ) : u.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function xs(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          xs(l), Su(l);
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
  function Ev(t, e, l, a) {
    for (; t.nodeType === 1; ) {
      var n = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (a) {
        if (!t[pn])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (u = t.getAttribute("rel"), u === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (u !== n.rel || t.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) || t.getAttribute("title") !== (n.title == null ? null : n.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (u = t.getAttribute("src"), (u !== (n.src == null ? null : n.src) || t.getAttribute("type") !== (n.type == null ? null : n.type) || t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin)) && u && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var u = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && t.getAttribute("name") === u)
          return t;
      } else return t;
      if (t = Ve(t.nextSibling), t === null) break;
    }
    return null;
  }
  function Cv(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = Ve(t.nextSibling), t === null)) return null;
    return t;
  }
  function Z0(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Ve(t.nextSibling), t === null)) return null;
    return t;
  }
  function Ss(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function ws(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function Av(t, e) {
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
  var _s = null;
  function k0(t) {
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
  function K0(t) {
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
  function jv(t, e) {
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
  function Ov(t) {
    D0(function() {
      D0(function(e) {
        return t(e);
      });
    });
  }
  function J0(t, e, l) {
    switch (e = eu(l), t) {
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
  function $0(t, e, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && wt(t, e, a, null, iv, n);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === $e && (t.onclick = null), Su(t);
  }
  function Ns(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Su(t);
  }
  var Ye = /* @__PURE__ */ new Map(), F0 = /* @__PURE__ */ new Set();
  function lu(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var wl = $.d;
  $.d = {
    f: Mv,
    r: Dv,
    D: Rv,
    C: Uv,
    L: Hv,
    m: Bv,
    X: Vv,
    S: qv,
    M: Yv
  };
  function Mv() {
    var t = wl.f(), e = Ni();
    return t || e;
  }
  function Dv(t) {
    var e = za(t);
    e !== null && e.tag === 5 && e.type === "form" ? If(e) : wl.r(t);
  }
  var sn = typeof document > "u" ? null : document;
  function W0(t, e, l) {
    var a = sn;
    if (a && typeof e == "string" && e) {
      var n = Me(e);
      n = 'link[rel="' + t + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), F0.has(n) || (F0.add(n), t = { rel: t, crossOrigin: l, href: e }, a.querySelector(n) === null && (e = a.createElement("link"), le(e, "link", t), kt(e), a.head.appendChild(e)));
    }
  }
  function Rv(t) {
    wl.D(t), W0("dns-prefetch", t, null);
  }
  function Uv(t, e) {
    wl.C(t, e), W0("preconnect", t, e);
  }
  function Hv(t, e, l) {
    wl.L(t, e, l);
    var a = sn;
    if (a && t && e) {
      var n = 'link[rel="preload"][as="' + Me(e) + '"]';
      e === "image" && l && l.imageSrcSet ? (n += '[imagesrcset="' + Me(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (n += '[imagesizes="' + Me(
        l.imageSizes
      ) + '"]')) : n += '[href="' + Me(t) + '"]';
      var u = n;
      switch (e) {
        case "style":
          u = on(t);
          break;
        case "script":
          u = fn(t);
      }
      if (!(Ye.has(u) || (t = J(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), Ye.set(u, t), a.querySelector(n) !== null || e === "style" && a.querySelector(au(u)) || e === "script" && a.querySelector(nu(u))))) {
        var i = a.createElement("link");
        le(i, "link", t), e === "style" && (i[xu] = !0, i.onload = i.onerror = function() {
          ro(i);
        }), kt(i), a.head.appendChild(i);
      }
    }
  }
  function Bv(t, e) {
    wl.m(t, e);
    var l = sn;
    if (l && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", n = 'link[rel="modulepreload"][as="' + Me(a) + '"][href="' + Me(t) + '"]', u = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = fn(t);
      }
      if (!Ye.has(u) && (t = J({ rel: "modulepreload", href: t }, e), Ye.set(u, t), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(nu(u)))
              return;
        }
        a = l.createElement("link"), le(a, "link", t), kt(a), l.head.appendChild(a);
      }
    }
  }
  function qv(t, e, l) {
    wl.S(t, e, l);
    var a = sn;
    if (a && t) {
      var n = Ea(a).hoistableStyles, u = on(t);
      e = e || "default";
      var i = n.get(u);
      if (!i) {
        var c = { loading: 0, preload: null };
        if (i = a.querySelector(
          au(u)
        ))
          c.loading = 5;
        else {
          t = J(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = Ye.get(u)) && Ts(t, l);
          var f = i = a.createElement("link");
          kt(f), le(f, "link", t), f._p = new Promise(function(p, w) {
            f.onload = p, f.onerror = w;
          }), f.addEventListener("load", function() {
            c.loading |= 1;
          }), f.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, Oi(i, e, a);
        }
        i = {
          type: "stylesheet",
          instance: i,
          count: 1,
          state: c
        }, n.set(u, i);
      }
    }
  }
  function Vv(t, e) {
    wl.X(t, e);
    var l = sn;
    if (l && t) {
      var a = Ea(l).hoistableScripts, n = fn(t), u = a.get(n);
      u || (u = l.querySelector(nu(n)), u || (t = J({ src: t, async: !0 }, e), (e = Ye.get(n)) && zs(t, e), u = l.createElement("script"), kt(u), le(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function Yv(t, e) {
    wl.M(t, e);
    var l = sn;
    if (l && t) {
      var a = Ea(l).hoistableScripts, n = fn(t), u = a.get(n);
      u || (u = l.querySelector(nu(n)), u || (t = J({ src: t, async: !0, type: "module" }, e), (e = Ye.get(n)) && zs(t, e), u = l.createElement("script"), kt(u), le(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function I0(t, e, l, a) {
    var n = (n = Nl.current) ? lu(n) : null;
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
          var u = Ea(
            n
          ).hoistableStyles, i = u.get(t);
          if (i || (n = n.ownerDocument || n, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(t, i), (u = n.querySelector(
            au(t)
          )) ? u._p || (i.instance = u, i.state.loading = 5) : (u = Ye.get(t), u || (u = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Ye.set(t, u)), Lv(
            n,
            t,
            u,
            i.state
          ))), e && a === null)
            throw Error(o(528, ""));
          return i;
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
  function au(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function P0(t) {
    return J({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function Lv(t, e, l, a) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[xu] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[xu] = !0, e.onload = e.onerror = ro.bind(null, e), le(e, "link", l), kt(e), t.head.appendChild(e);
    a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function fn(t) {
    return '[src="' + Me(t) + '"]';
  }
  function nu(t) {
    return "script[async]" + t;
  }
  function tm(t, e, l) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + Me(l.href) + '"]'
          );
          if (a)
            return e.instance = a, kt(a), a;
          var n = J({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), kt(a), le(a, "style", n), Oi(a, l.precedence, t), e.instance = a;
        case "stylesheet":
          n = on(l.href);
          var u = t.querySelector(
            au(n)
          );
          if (u)
            return e.state.loading |= 4, e.instance = u, kt(u), u;
          a = P0(l), (n = Ye.get(n)) && Ts(a, n), u = (t.ownerDocument || t).createElement("link"), kt(u);
          var i = u;
          return i._p = new Promise(function(c, f) {
            i.onload = c, i.onerror = f;
          }), le(u, "link", a), e.state.loading |= 4, Oi(u, l.precedence, t), e.instance = u;
        case "script":
          return u = fn(l.src), (n = t.querySelector(
            nu(u)
          )) ? (e.instance = n, kt(n), n) : (a = l, (n = Ye.get(u)) && (a = J({}, l), zs(a, n)), t = t.ownerDocument || t, n = t.createElement("script"), kt(n), le(n, "link", a), t.head.appendChild(n), e.instance = n);
        case "void":
          return null;
        default:
          throw Error(o(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, Oi(a, l.precedence, t));
    return e.instance;
  }
  function Oi(t, e, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, u = n, i = 0; i < a.length; i++) {
      var c = a[i];
      if (c.dataset.precedence === e) u = c;
      else if (u !== n) break;
    }
    u ? u.parentNode.insertBefore(t, u.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild));
  }
  function Ts(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function zs(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var Mi = null;
  function em(t, e, l) {
    if (Mi === null) {
      var a = /* @__PURE__ */ new Map(), n = Mi = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = Mi, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(t)) return a;
    for (a.set(t, null), l = l.getElementsByTagName(t), n = 0; n < l.length; n++) {
      var u = l[n];
      if (!(u[pn] || u[Wt] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = u.getAttribute(e) || "";
        i = t + i;
        var c = a.get(i);
        c ? c.push(u) : a.set(i, [u]);
      }
    }
    return a;
  }
  function Es(t, e, l) {
    t = t.ownerDocument || t, t.head.insertBefore(
      l,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function Gv(t, e, l) {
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
  function lm(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function am(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function nm(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function um(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += nm(e), t.suspenseyImages.push(e)), t = Zv.bind(t), e.decode().then(t, t));
  }
  function Xv(t, e, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = on(a.href), u = e.querySelector(
          au(n)
        );
        if (u) {
          e = u._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = uu.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = u, kt(u);
          return;
        }
        u = e.ownerDocument || e, a = P0(a), (n = Ye.get(n)) && Ts(a, n), u = u.createElement("link"), kt(u);
        var i = u;
        i._p = new Promise(function(c, f) {
          i.onload = c, i.onerror = f;
        }), le(u, "link", a), l.instance = u;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = uu.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var Di = 0;
  function Qv(t, e) {
    return t.stylesheets && t.count === 0 && Ui(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (t.stylesheets && Ui(t, t.stylesheets), t.unsuspend) {
          var u = t.unsuspend;
          t.unsuspend = null, u();
        }
      }, 6e4 + e);
      0 < t.imgBytes && Di === 0 && (Di = 62500 * rv());
      var n = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Ui(t, t.stylesheets), t.unsuspend)) {
            var u = t.unsuspend;
            t.unsuspend = null, u();
          }
        },
        (t.imgBytes > Di ? 50 : 800) + e
      );
      return t.unsuspend = l, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function im(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Ui(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function uu() {
    this.count--, im(this);
  }
  function Zv() {
    this.imgCount--, im(this);
  }
  var Ri = null;
  function Ui(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Ri = /* @__PURE__ */ new Map(), e.forEach(kv, t), Ri = null, uu.call(t));
  }
  function kv(t, e) {
    if (!(e.state.loading & 4)) {
      var l = Ri.get(t);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), Ri.set(t, l);
        for (var n = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < n.length; u++) {
          var i = n[u];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (l.set(i.dataset.precedence, i), a = i);
        }
        a && l.set(null, a);
      }
      n = e.instance, i = n.getAttribute("data-precedence"), u = l.get(i) || a, u === a && l.set(null, n), l.set(i, n), this.count++, a = uu.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), u ? u.parentNode.insertBefore(n, u.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(n, t.firstChild)), e.state.loading |= 4;
    }
  }
  var dn = {
    $$typeof: rt,
    Provider: null,
    Consumer: null,
    _currentValue: cl,
    _currentValue2: cl,
    _threadCount: 0
  };
  function Kv(t, e, l, a, n, u, i, c, f) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = cc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = cc(0), this.hiddenUpdates = cc(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = f, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function cm(t, e, l, a, n, u, i, c, f, p, w, T) {
    return t = new Kv(
      t,
      e,
      l,
      i,
      f,
      p,
      w,
      T,
      c
    ), e = 1, u === !0 && (e |= 24), u = he(3, null, null, e), t.current = u, u.stateNode = t, e = Gc(), e.refCount++, t.pooledCache = e, e.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: e
    }, kc(u), t;
  }
  function rm(t) {
    return t ? (t = Ba, t) : Ba;
  }
  function sm(t, e, l, a, n, u) {
    n = rm(n), a.context === null ? a.context = n : a.pendingContext = n, a = Ul(e), a.payload = { element: l }, u = u === void 0 ? null : u, u !== null && (a.callback = u), l = Hl(t, a, e), l !== null && (be(l, t, e), Hn(l, t, e));
  }
  function om(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function Cs(t, e) {
    om(t, e), (t = t.alternate) && om(t, e);
  }
  function fm(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = ua(t, 67108864);
      e !== null && be(e, t, 67108864), Cs(t, 67108864);
    }
  }
  function dm(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = je();
      e = rc(e);
      var l = ua(t, e);
      l !== null && be(l, t, e), Cs(t, e);
    }
  }
  var mn = !0;
  function Jv(t, e, l, a) {
    var n = V.T;
    V.T = null;
    var u = $.p;
    try {
      $.p = 2, As(t, e, l, a);
    } finally {
      $.p = u, V.T = n;
    }
  }
  function $v(t, e, l, a) {
    var n = V.T;
    V.T = null;
    var u = $.p;
    try {
      $.p = 8, As(t, e, l, a);
    } finally {
      $.p = u, V.T = n;
    }
  }
  function As(t, e, l, a) {
    if (mn) {
      var n = js(a);
      if (n === null)
        os(
          t,
          e,
          a,
          Hi,
          l
        ), hm(t, a);
      else if (Wv(
        n,
        t,
        e,
        l,
        a
      ))
        a.stopPropagation();
      else if (hm(t, a), e & 4 && -1 < Fv.indexOf(t)) {
        for (; n !== null; ) {
          var u = za(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var i = ta(u.pendingLanes);
                  if (i !== 0) {
                    var c = u;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; i; ) {
                      var f = 1 << 31 - _e(i);
                      c.entanglements[1] |= f, i &= ~f;
                    }
                    ul(u), (yt & 6) === 0 && (Si = Se() + 500, In(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = ua(u, 2), c !== null && be(c, u, 2), Ni(), Cs(u, 2);
            }
          if (u = js(a), u === null && os(
            t,
            e,
            a,
            Hi,
            l
          ), u === n) break;
          n = u;
        }
        n !== null && a.stopPropagation();
      } else
        os(
          t,
          e,
          a,
          null,
          l
        );
    }
  }
  function js(t) {
    return t = vc(t), Os(t);
  }
  var Hi = null;
  function Os(t) {
    if (Hi = null, t = ea(t), t !== null) {
      var e = _(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = M(e), t !== null) return t;
          t = null;
        } else if (l === 31) {
          if (t = D(e), t !== null) return t;
          t = null;
        } else if (l === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return Hi = t, null;
  }
  function mm(t) {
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
        switch (rh()) {
          case Fs:
            return 2;
          case Ws:
            return 8;
          case vu:
          case sh:
            return 32;
          case Is:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Ms = !1, Jl = null, $l = null, Fl = null, iu = /* @__PURE__ */ new Map(), cu = /* @__PURE__ */ new Map(), Wl = [], Fv = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function hm(t, e) {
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
        iu.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        cu.delete(e.pointerId);
    }
  }
  function ru(t, e, l, a, n, u) {
    return t === null || t.nativeEvent !== u ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: u,
      targetContainers: [n]
    }, e !== null && (e = za(e), e !== null && fm(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, n !== null && e.indexOf(n) === -1 && e.push(n), t);
  }
  function Wv(t, e, l, a, n) {
    switch (e) {
      case "focusin":
        return Jl = ru(
          Jl,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return $l = ru(
          $l,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return Fl = ru(
          Fl,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var u = n.pointerId;
        return iu.set(
          u,
          ru(
            iu.get(u) || null,
            t,
            e,
            l,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return u = n.pointerId, cu.set(
          u,
          ru(
            cu.get(u) || null,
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
  function vm(t) {
    var e = ea(t.target);
    if (e !== null) {
      var l = _(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = M(l), e !== null) {
            t.blockedOn = e, uo(t.priority, function() {
              dm(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = D(l), e !== null) {
            t.blockedOn = e, uo(t.priority, function() {
              dm(l);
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
  function Bi(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var l = js(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        hc = a, l.target.dispatchEvent(a), hc = null;
      } else
        return e = za(l), e !== null && fm(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function gm(t, e, l) {
    Bi(t) && l.delete(e);
  }
  function Iv() {
    Ms = !1, Jl !== null && Bi(Jl) && (Jl = null), $l !== null && Bi($l) && ($l = null), Fl !== null && Bi(Fl) && (Fl = null), iu.forEach(gm), cu.forEach(gm);
  }
  function qi(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Ms || (Ms = !0, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      Iv
    )));
  }
  var Vi = null;
  function ym(t) {
    Vi !== t && (Vi = t, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      function() {
        Vi === t && (Vi = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], a = t[e + 1], n = t[e + 2];
          if (typeof a != "function") {
            if (Os(a || l) === null)
              continue;
            break;
          }
          var u = za(l);
          u !== null && (t.splice(e, 3), e -= 3, mr(
            u,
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
      return qi(f, t);
    }
    Jl !== null && qi(Jl, t), $l !== null && qi($l, t), Fl !== null && qi(Fl, t), iu.forEach(e), cu.forEach(e);
    for (var l = 0; l < Wl.length; l++) {
      var a = Wl[l];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < Wl.length && (l = Wl[0], l.blockedOn === null); )
      vm(l), l.blockedOn === null && Wl.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], u = l[a + 1], i = n[me] || null;
        if (typeof u == "function")
          i || ym(l);
        else if (i) {
          var c = null;
          if (u && u.hasAttribute("formAction")) {
            if (n = u, i = u[me] || null)
              c = i.formAction;
            else if (Os(n) !== null) continue;
          } else c = i.action;
          typeof c == "function" ? l[a + 1] = c : (l.splice(a, 3), a -= 3), ym(l);
        }
      }
  }
  function bm() {
    function t(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(i) {
            return n = i;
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
        var u = navigation.currentEntry;
        u && u.url != null && navigation.navigate(u.url, {
          state: u.getState(),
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
  function Ds(t) {
    this._internalRoot = t;
  }
  Yi.prototype.render = Ds.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(o(409));
    var l = e.current, a = je();
    sm(l, a, t, e, null, null);
  }, Yi.prototype.unmount = Ds.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      sm(t.current, 2, null, t, null, null), Ni(), e[Ta] = null;
    }
  };
  function Yi(t) {
    this._internalRoot = t;
  }
  Yi.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = no();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < Wl.length && e !== 0 && e < Wl[l].priority; l++) ;
      Wl.splice(l, 0, t), l === 0 && vm(t);
    }
  };
  var pm = v.version;
  if (pm !== "19.3.1")
    throw Error(
      o(
        527,
        pm,
        "19.3.1"
      )
    );
  $.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(o(188)) : (t = Object.keys(t).join(","), Error(o(268, t)));
    return t = j(e), t = t !== null ? z(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var Pv = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: V,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Li = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Li.isDisabled && Li.supportsFiber)
      try {
        gn = Li.inject(
          Pv
        ), we = Li;
      } catch {
      }
  }
  return ou.createRoot = function(t, e) {
    if (!E(t)) throw Error(o(299));
    var l = !1, a = "", n = rd, u = sd, i = od;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (u = e.onCaughtError), e.onRecoverableError !== void 0 && (i = e.onRecoverableError)), e = cm(
      t,
      1,
      !1,
      null,
      null,
      l,
      a,
      null,
      n,
      u,
      i,
      bm
    ), t[Ta] = e.current, ss(t), new Ds(e);
  }, ou.hydrateRoot = function(t, e, l) {
    if (!E(t)) throw Error(o(299));
    var a = !1, n = "", u = rd, i = sd, c = od, f = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (u = l.onUncaughtError), l.onCaughtError !== void 0 && (i = l.onCaughtError), l.onRecoverableError !== void 0 && (c = l.onRecoverableError), l.formState !== void 0 && (f = l.formState)), e = cm(
      t,
      1,
      !0,
      e,
      l ?? null,
      a,
      n,
      f,
      u,
      i,
      c,
      bm
    ), e.context = rm(null), l = e.current, a = je(), a = rc(a), n = Ul(a), n.callback = null, Hl(l, n, a), l = a, e.current.lanes = l, bn(e, l), ul(e), t[Ta] = e.current, ss(t), new Yi(e);
  }, ou.version = "19.3.1", ou;
}
var Am;
function sg() {
  if (Am) return Us.exports;
  Am = 1;
  function s() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s);
      } catch (v) {
        console.error(v);
      }
  }
  return s(), Us.exports = rg(), Us.exports;
}
var og = sg(), P = Qs();
const Xi = /* @__PURE__ */ eg(P), Vm = P.createContext(null);
function fg() {
  return P.useContext(Vm) ?? void 0;
}
const dg = ({ container: s, children: v }) => /* @__PURE__ */ r.jsx(Vm.Provider, { value: s, children: v });
class mg extends P.Component {
  constructor() {
    super(...arguments), this.state = {
      hasError: !1,
      error: null
    }, this.handleRetry = () => {
      this.setState({ hasError: !1, error: null });
    };
  }
  static getDerivedStateFromError(v) {
    return { hasError: !0, error: v };
  }
  componentDidCatch(v, d) {
    console.error(
      `[OpenHVAC] React render exception caught in <${this.props.name || "HassComponent"}>:`,
      v,
      d
    );
  }
  render() {
    if (this.state.hasError) {
      const v = this.props.name || "OpenHVAC Component", d = this.state.error?.message || "An unexpected rendering error occurred.";
      return /* @__PURE__ */ r.jsxs("div", { className: "p-4 rounded-xl border border-rose-500/30 bg-rose-950/40 text-rose-200 text-xs font-sans space-y-3 m-2 select-none", children: [
        /* @__PURE__ */ r.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ r.jsxs("div", { className: "flex items-center gap-2 font-semibold text-rose-400", children: [
            /* @__PURE__ */ r.jsx("span", { className: "text-sm", children: "⚠️" }),
            /* @__PURE__ */ r.jsxs("span", { children: [
              v,
              " Render Failure"
            ] })
          ] }),
          /* @__PURE__ */ r.jsx(
            "button",
            {
              onClick: this.handleRetry,
              className: "px-2.5 py-1 text-[11px] font-medium rounded-md bg-rose-500/20 hover:bg-rose-500/30 active:bg-rose-500/40 text-rose-300 border border-rose-500/30 transition-colors",
              children: "Retry Render"
            }
          )
        ] }),
        /* @__PURE__ */ r.jsx("p", { className: "font-mono text-[11px] text-rose-300/80 bg-rose-950/60 p-2 rounded border border-rose-900/50 break-all", children: d }),
        /* @__PURE__ */ r.jsx("p", { className: "text-[10px] text-rose-400/60", children: "The rest of your Home Assistant dashboard remains active. If this error persists, inspect your browser console logs for the full trace." })
      ] });
    }
    return this.props.children;
  }
}
function hg(s) {
  const v = new CSSStyleSheet();
  try {
    v.replaceSync(s);
  } catch (d) {
    console.warn("[HassBridge] Failed to construct CSSStyleSheet synchronously:", d);
  }
  return v;
}
function vg(s, v, d) {
  if ("adoptedStyleSheets" in s && Array.isArray(s.adoptedStyleSheets))
    s.adoptedStyleSheets = [...s.adoptedStyleSheets, v];
  else {
    const o = document.createElement("style");
    o.textContent = d, s.appendChild(o);
  }
}
function Ym(s) {
  const { component: v, styles: d, onHassChange: o, cardSize: E = 4, getStubConfig: _ } = s, M = hg(d);
  class D extends HTMLElement {
    constructor() {
      super(), this._shadowRoot = this.attachShadow({ mode: "open" }), vg(this._shadowRoot, M, d), this._appContainer = document.createElement("div"), this._appContainer.className = "ha-react-app-root w-full min-h-full dark", this._portalContainer = document.createElement("div"), this._portalContainer.className = "ha-react-portal-root dark", this._shadowRoot.appendChild(this._appContainer), this._shadowRoot.appendChild(this._portalContainer);
    }
    // --- Home Assistant Card Lifecycle ---
    setConfig(j) {
      this._config = j, this._render();
    }
    getCardSize() {
      return typeof E == "function" && this._config ? E(this._config) : typeof E == "number" ? E : 4;
    }
    static getStubConfig(j, z) {
      return _ ? _(j, z) : {};
    }
    // --- Home Assistant Panel & Card State Sync ---
    set hass(j) {
      this._hass = j, this._syncTheme(), o && o(j), this._render();
    }
    set narrow(j) {
      this._narrow = j, this._render();
    }
    set panel(j) {
      this._panel = j, this._render();
    }
    // --- Web Component Mount / Unmount ---
    connectedCallback() {
      this._root || (this._root = og.createRoot(this._appContainer)), this._syncTheme(), this._render();
    }
    disconnectedCallback() {
      this._root && (this._root.unmount(), this._root = void 0);
    }
    _syncTheme() {
      this._hass?.themes?.darkMode !== !1 ? (this._appContainer.classList.add("dark"), this._portalContainer.classList.add("dark"), this._appContainer.classList.remove("light"), this._portalContainer.classList.remove("light")) : (this._appContainer.classList.remove("dark"), this._portalContainer.classList.remove("dark"), this._appContainer.classList.add("light"), this._portalContainer.classList.add("light"));
    }
    _render() {
      if (!this._root) return;
      const j = {
        hass: this._hass,
        config: this._config,
        narrow: this._narrow,
        panel: this._panel
      }, z = v.displayName || v.name || "OpenHVAC";
      this._root.render(
        /* @__PURE__ */ r.jsx(mg, { name: z, children: /* @__PURE__ */ r.jsx(dg, { container: this._portalContainer, children: /* @__PURE__ */ r.jsx(v, { ...j }) }) })
      );
    }
  }
  return D;
}
const jm = (s) => {
  let v;
  const d = /* @__PURE__ */ new Set(), o = (j, z) => {
    const h = typeof j == "function" ? j(v) : j;
    if (!Object.is(h, v)) {
      const C = v;
      v = z ?? (typeof h != "object" || h === null) ? h : Object.assign({}, v, h), d.forEach((H) => H(v, C));
    }
  }, E = () => v, D = { setState: o, getState: E, getInitialState: () => R, subscribe: (j) => (d.add(j), () => d.delete(j)) }, R = v = s(o, E, D);
  return D;
}, gg = ((s) => s ? jm(s) : jm), yg = (s) => s;
function bg(s, v = yg) {
  const d = Xi.useSyncExternalStore(
    s.subscribe,
    Xi.useCallback(() => v(s.getState()), [s, v]),
    () => v(s.getInitialState())
  );
  return Xi.useDebugValue(d), d;
}
const Om = (s) => {
  const v = gg(s), d = (o) => bg(v, o);
  return Object.assign(d, v), d;
}, pg = ((s) => s ? Om(s) : Om);
async function _l(s, v) {
  if (!s?.connection) return null;
  try {
    return await s.connection.sendMessagePromise(v);
  } catch (d) {
    return console.error(`WebSocket RPC failed [${v.type}]:`, d), null;
  }
}
function Gi(s, v, d) {
  const o = { ...v }, E = { ...d };
  for (const _ of s)
    o[_.node_id] || (o[_.node_id] = _.brand), E[_.node_id] || (E[_.node_id] = _.latest_version || _.installed_version);
  return { brands: o, versions: E };
}
const oe = pg((s, v) => ({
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
    const { expandedNodes: o, fleetNodes: E, probeNode: _ } = v(), M = new Set(o);
    if (M.has(d))
      M.delete(d);
    else {
      M.add(d);
      const D = E.find((R) => R.node_id === d);
      D && _(D.entry_id);
    }
    s({ expandedNodes: M });
  },
  expandAll: () => {
    const { fleetNodes: d } = v();
    s({ expandedNodes: new Set(d.map((o) => o.node_id)) });
  },
  collapseAll: () => {
    s({ expandedNodes: /* @__PURE__ */ new Set() });
  },
  setActiveModal: (d, o = null) => {
    s({ activeModal: { type: d, node: o } });
  },
  setSelectedBrand: (d, o) => {
    s((E) => ({
      selectedBrands: { ...E.selectedBrands, [d]: o }
    }));
  },
  setSelectedVersion: (d, o) => {
    s((E) => ({
      selectedVersions: { ...E.selectedVersions, [d]: o }
    }));
  },
  subscribeFleet: async () => {
    const { hass: d, fetchFleet: o } = v();
    if (!d?.connection) return () => {
    };
    s({ isLoading: !0 });
    try {
      return await d.connection.subscribeMessage(
        (_) => {
          if (_ && typeof _ == "object" && "event" in _) {
            const j = _.event, z = _.data;
            if (j === "snapshot") {
              const h = z?.managed_nodes || _.managed_nodes || [], C = z?.unmanaged_candidates || _.unmanaged_candidates || [], H = z?.summary || _.summary || null;
              s((Q) => {
                const { brands: ot, versions: W } = Gi(
                  h,
                  Q.selectedBrands,
                  Q.selectedVersions
                );
                return {
                  fleetNodes: h,
                  unmanagedCandidates: C,
                  fleetSummary: H || Q.fleetSummary,
                  isLoading: !1,
                  selectedBrands: ot,
                  selectedVersions: W
                };
              });
              return;
            }
            if (j === "ota_progress" && z) {
              s((h) => ({
                fleetNodes: h.fleetNodes.map(
                  (C) => C.node_id === z.node_id || C.entry_id === z.entry_id ? {
                    ...C,
                    ota_in_progress: z.in_progress,
                    ota_progress: z.progress,
                    status_message: z.status
                  } : C
                )
              }));
              return;
            }
            if (j === "node_status" && z) {
              s((h) => ({
                fleetNodes: h.fleetNodes.map(
                  (C) => C.node_id === z.node_id || C.entry_id === z.entry_id ? {
                    ...C,
                    is_online: z.is_online,
                    latency_ms: z.latency_ms ?? C.latency_ms
                  } : C
                )
              }));
              return;
            }
            if (j === "node_registered" && z?.node) {
              const h = z.node;
              s((C) => {
                const Q = C.fleetNodes.some((ft) => ft.node_id === h.node_id) ? C.fleetNodes.map((ft) => ft.node_id === h.node_id ? h : ft) : [...C.fleetNodes, h], { brands: ot, versions: W } = Gi(
                  Q,
                  C.selectedBrands,
                  C.selectedVersions
                );
                return {
                  fleetNodes: Q,
                  selectedBrands: ot,
                  selectedVersions: W
                };
              });
              return;
            }
            if (j === "node_unregistered" && z) {
              s((h) => ({
                fleetNodes: h.fleetNodes.filter(
                  (C) => C.node_id !== z.node_id && C.entry_id !== z.entry_id
                )
              }));
              return;
            }
            if (j === "node_updated" && z?.node) {
              const h = z.node;
              s((C) => ({
                fleetNodes: C.fleetNodes.map(
                  (H) => H.node_id === h.node_id ? h : H
                )
              }));
              return;
            }
            if (j === "candidates_updated" && z) {
              s({ unmanagedCandidates: z.candidates || [] });
              return;
            }
          }
          const M = _?.managed_nodes || [], D = _?.unmanaged_candidates || [], R = _?.summary || null;
          s((j) => {
            const { brands: z, versions: h } = Gi(
              M,
              j.selectedBrands,
              j.selectedVersions
            );
            return {
              fleetNodes: M,
              unmanagedCandidates: D,
              fleetSummary: R || j.fleetSummary,
              isLoading: !1,
              selectedBrands: z,
              selectedVersions: h
            };
          });
        },
        { type: "linkerlabs/fleet/subscribe" }
      );
    } catch (E) {
      return console.warn("WebSocket subscription fallback to polling:", E), await o(), () => {
      };
    }
  },
  fetchFleet: async (d = !1) => {
    const { hass: o } = v();
    d || s({ isLoading: !0 });
    const E = await _l(o, {
      type: "linkerlabs/fleet/get_devices"
    });
    if (!E) {
      s({ isLoading: !1 });
      return;
    }
    const _ = E.managed_nodes || [], M = E.unmanaged_candidates || [], D = E.summary || null;
    s((R) => {
      const { brands: j, versions: z } = Gi(
        _,
        R.selectedBrands,
        R.selectedVersions
      );
      return {
        fleetNodes: _,
        unmanagedCandidates: M,
        fleetSummary: D || R.fleetSummary,
        isLoading: !1,
        selectedBrands: j,
        selectedVersions: z
      };
    });
  },
  refreshFleet: async () => {
    s({ isRefreshing: !0 }), await _l(v().hass, { type: "linkerlabs/fleet/refresh" }), s({ isRefreshing: !1 });
  },
  probeNode: async (d) => {
    const o = { type: "linkerlabs/fleet/probe_node" };
    d && (o.entry_id = d), await _l(v().hass, o);
  },
  flashNode: async (d) => {
    const { hass: o, selectedBrands: E, selectedVersions: _ } = v();
    if (!o?.connection) return;
    const M = E[d.node_id] || d.brand, D = _[d.node_id] || d.latest_version;
    s((R) => ({
      submitting: { ...R.submitting, [d.node_id]: !0 },
      errors: { ...R.errors, [d.node_id]: "" }
    }));
    try {
      await o.connection.sendMessagePromise({
        type: "linkerlabs/fleet/flash_node",
        entry_id: d.entry_id,
        target_brand: M,
        target_version: D
      });
    } catch (R) {
      const j = R instanceof Error ? R.message : String(R);
      s((z) => ({
        errors: { ...z.errors, [d.node_id]: j }
      }));
    } finally {
      s((R) => ({
        submitting: { ...R.submitting, [d.node_id]: !1 }
      }));
    }
  },
  flashEntity: async (d, o, E) => {
    const { hass: _ } = v();
    if (_) {
      s((M) => ({
        submitting: { ...M.submitting, [d]: !0 },
        errors: { ...M.errors, [d]: "" }
      }));
      try {
        await _.callService("linkerlabs", "flash_firmware", {
          entity_id: d,
          target_brand: o,
          target_version: E
        });
      } catch (M) {
        const D = M instanceof Error ? M.message : String(M);
        s((R) => ({
          errors: { ...R.errors, [d]: D }
        }));
      } finally {
        s((M) => ({
          submitting: { ...M.submitting, [d]: !1 }
        }));
      }
    }
  },
  restartNode: async (d) => (await _l(v().hass, {
    type: "linkerlabs/fleet/restart_node",
    entry_id: d
  }))?.success ?? !1,
  rollbackNode: async (d) => (await _l(v().hass, {
    type: "linkerlabs/fleet/rollback_node",
    entry_id: d
  }))?.success ?? !1,
  cancelFlash: async (d) => (await _l(v().hass, {
    type: "linkerlabs/fleet/cancel_flash",
    entry_id: d
  }))?.success ?? !1,
  adoptCandidate: async (d) => (await _l(v().hass, {
    type: "linkerlabs/fleet/adopt_node",
    candidate_id: d
  }))?.success ?? !1,
  batchFlash: async (d, o, E) => {
    const _ = { type: "linkerlabs/fleet/batch_flash" };
    d && (_.target_version = d), o && (_.target_brand = o), E && E.length > 0 && (_.node_ids = E), await _l(v().hass, _);
  },
  getReleaseNotes: async (d) => {
    const { hass: o, changelogCache: E } = v(), _ = d || "latest";
    if (E[_])
      return E[_];
    const M = { type: "linkerlabs/fleet/get_release_notes" };
    d && (M.version = d);
    const D = await _l(o, M);
    return D?.release_notes && s((R) => ({
      changelogCache: { ...R.changelogCache, [_]: D.release_notes }
    })), D?.release_notes ?? null;
  }
}));
function Lm(s) {
  var v, d, o = "";
  if (typeof s == "string" || typeof s == "number") o += s;
  else if (typeof s == "object") if (Array.isArray(s)) {
    var E = s.length;
    for (v = 0; v < E; v++) s[v] && (d = Lm(s[v])) && (o && (o += " "), o += d);
  } else for (d in s) s[d] && (o && (o += " "), o += d);
  return o;
}
function Gm() {
  for (var s, v, d = 0, o = "", E = arguments.length; d < E; d++) (s = arguments[d]) && (v = Lm(s)) && (o && (o += " "), o += v);
  return o;
}
const Mm = (s) => typeof s == "boolean" ? `${s}` : s === 0 ? "0" : s, Dm = Gm, Xm = (s, v) => (d) => {
  var o;
  if (v?.variants == null) return Dm(s, d?.class, d?.className);
  const { variants: E, defaultVariants: _ } = v, M = Object.keys(E).map((j) => {
    const z = d?.[j], h = _?.[j];
    if (z === null) return null;
    const C = Mm(z) || Mm(h);
    return E[j][C];
  }), D = d && Object.entries(d).reduce((j, z) => {
    let [h, C] = z;
    return C === void 0 || (j[h] = C), j;
  }, {}), R = v == null || (o = v.compoundVariants) === null || o === void 0 ? void 0 : o.reduce((j, z) => {
    let { class: h, className: C, ...H } = z;
    return Object.entries(H).every((Q) => {
      let [ot, W] = Q;
      return Array.isArray(W) ? W.includes({
        ..._,
        ...D
      }[ot]) : {
        ..._,
        ...D
      }[ot] === W;
    }) ? [
      ...j,
      h,
      C
    ] : j;
  }, []);
  return Dm(s, M, R, d?.class, d?.className);
};
function de(...s) {
  return Gm(s);
}
const xg = Xm(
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
), fe = P.forwardRef(
  ({ className: s, variant: v, size: d, ...o }, E) => /* @__PURE__ */ r.jsx(
    "button",
    {
      className: de(xg({ variant: v, size: d, className: s })),
      ref: E,
      ...o
    }
  )
);
fe.displayName = "Button";
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Sg = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Qm = (...s) => s.filter((v, d, o) => !!v && v.trim() !== "" && o.indexOf(v) === d).join(" ").trim();
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var wg = {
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
const _g = P.forwardRef(
  ({
    color: s = "currentColor",
    size: v = 24,
    strokeWidth: d = 2,
    absoluteStrokeWidth: o,
    className: E = "",
    children: _,
    iconNode: M,
    ...D
  }, R) => P.createElement(
    "svg",
    {
      ref: R,
      ...wg,
      width: v,
      height: v,
      stroke: s,
      strokeWidth: o ? Number(d) * 24 / Number(v) : d,
      className: Qm("lucide", E),
      ...D
    },
    [
      ...M.map(([j, z]) => P.createElement(j, z)),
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
const zt = (s, v) => {
  const d = P.forwardRef(
    ({ className: o, ...E }, _) => P.createElement(_g, {
      ref: _,
      iconNode: v,
      className: Qm(`lucide-${Sg(s)}`, o),
      ...E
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
const Ng = [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
], Zm = zt("Activity", Ng);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Tg = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m4.9 4.9 14.2 14.2", key: "1m5liu" }]
], zg = zt("Ban", Tg);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Eg = [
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
], Cg = zt("Cable", Eg);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ag = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], Fi = zt("Check", Ag);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jg = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], Zs = zt("ChevronDown", jg);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Og = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]], Mg = zt("ChevronUp", Og);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Dg = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
], Rg = zt("CircleAlert", Dg);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ug = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], Hg = zt("CircleCheck", Ug);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Bg = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
], qg = zt("Clock", Bg);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Vg = [
  ["path", { d: "M12 13v8", key: "1l5pq0" }],
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "m8 17 4-4 4 4", key: "1quai1" }]
], Yg = zt("CloudUpload", Vg);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Lg = [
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
], Wi = zt("Cpu", Lg);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Gg = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
], km = zt("FileText", Gg);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xg = [
  ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
  ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
], Qg = zt("Gauge", Xg);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Zg = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
], kg = zt("History", Zg);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Kg = [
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
], Km = zt("Layers", Kg);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Jg = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]], Qi = zt("LoaderCircle", Jg);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $g = [
  ["path", { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9", key: "1vaf9d" }],
  ["path", { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5", key: "u1ii0m" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ["path", { d: "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5", key: "1j5fej" }],
  ["path", { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19", key: "10b0cb" }]
], Rm = zt("Radio", $g);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fg = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], Wg = zt("RefreshCw", Fg);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ig = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], ks = zt("RotateCcw", Ig);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Pg = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
], ty = zt("Search", Pg);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ey = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], Um = zt("ShieldCheck", ey);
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
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
], Jm = zt("Sparkles", ly);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ay = [
  ["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]
], ny = zt("Thermometer", ay);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const uy = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
], $m = zt("TriangleAlert", uy);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const iy = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
], cy = zt("Wifi", iy);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ry = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], sy = zt("X", ry);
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
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
], Fm = zt("Zap", oy), fy = ({ candidates: s }) => {
  const v = oe((D) => D.adoptCandidate), [d, o] = P.useState(null), [E, _] = P.useState(/* @__PURE__ */ new Set());
  if (!s || s.length === 0) return null;
  const M = async (D) => {
    o(D.entry_id);
    try {
      await v(D.entry_id) && _((j) => /* @__PURE__ */ new Set([...j, D.entry_id]));
    } finally {
      o(null);
    }
  };
  return /* @__PURE__ */ r.jsx("div", { className: "mb-6 space-y-2", children: s.map((D) => {
    const R = d === D.entry_id, j = E.has(D.entry_id);
    return /* @__PURE__ */ r.jsxs(
      "div",
      {
        className: "rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3",
        children: [
          /* @__PURE__ */ r.jsxs("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ r.jsx("div", { className: "p-2 rounded-lg bg-amber-500/20 text-amber-400 shrink-0", children: /* @__PURE__ */ r.jsx(Fm, { className: "h-4 w-4" }) }),
            /* @__PURE__ */ r.jsxs("div", { children: [
              /* @__PURE__ */ r.jsxs("div", { className: "text-sm font-semibold text-amber-300 flex items-center gap-2", children: [
                /* @__PURE__ */ r.jsxs("span", { children: [
                  "Unmanaged Controller Detected: ",
                  D.title
                ] }),
                /* @__PURE__ */ r.jsx("span", { className: "font-mono text-xs px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-200", children: D.brand.toUpperCase() })
              ] }),
              /* @__PURE__ */ r.jsxs("div", { className: "text-xs text-amber-200/80 mt-0.5", children: [
                "Host: ",
                /* @__PURE__ */ r.jsx("span", { className: "font-mono text-amber-100", children: D.host }),
                " • MAC:",
                " ",
                /* @__PURE__ */ r.jsx("span", { className: "font-mono text-amber-100", children: D.mac }),
                ". Ready for LinkerLabs supervisor adoption."
              ] })
            ] })
          ] }),
          /* @__PURE__ */ r.jsxs(
            fe,
            {
              size: "sm",
              disabled: R || j,
              onClick: () => M(D),
              className: "text-xs bg-amber-600 hover:bg-amber-500 text-white shrink-0 font-medium flex items-center gap-1.5 self-start sm:self-center",
              children: [
                R ? /* @__PURE__ */ r.jsx(Qi, { className: "h-3.5 w-3.5 animate-spin" }) : j ? /* @__PURE__ */ r.jsx(Fi, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
                /* @__PURE__ */ r.jsx("span", { children: j ? "Adopted" : R ? "Adopting..." : "Adopt into LinkerLabs" })
              ]
            }
          )
        ]
      },
      D.entry_id
    );
  }) });
};
function dy(s) {
  if (s == null || s === "") return "N/A";
  const v = typeof s == "number" ? s : parseInt(String(s), 10);
  if (isNaN(v)) return String(s);
  const d = Math.floor(v / 3600), o = Math.floor(v % 3600 / 60);
  return d > 24 ? `${Math.floor(d / 24)}d ${d % 24}h` : `${d}h ${o}m`;
}
function my(s) {
  return {
    mitsubishi: "Mitsubishi Electric (CN105)",
    daikin: "Daikin (S21)",
    midea: "Midea / Carrier / Pioneer",
    panasonic: "Panasonic (CZ-TACG1)",
    hisense: "Hisense (UART)"
  }[s.toLowerCase()] || s.toUpperCase();
}
function hy(s) {
  if (s == null || s === "")
    return { bars: 0, label: "Unknown", raw: "N/A", color: "text-slate-500" };
  const v = String(s), d = typeof s == "number" ? s : parseInt(v, 10);
  return isNaN(d) ? { bars: 0, label: v, raw: v, color: "text-slate-500" } : d >= -60 ? { bars: 4, label: `${d} dBm (Excellent)`, raw: `${d} dBm`, color: "text-emerald-400" } : d >= -70 ? { bars: 3, label: `${d} dBm (Good)`, raw: `${d} dBm`, color: "text-emerald-400" } : d >= -80 ? { bars: 2, label: `${d} dBm (Fair)`, raw: `${d} dBm`, color: "text-amber-400" } : { bars: 1, label: `${d} dBm (Weak)`, raw: `${d} dBm`, color: "text-rose-400" };
}
function vy(s) {
  if (s == null || s === "")
    return { status: "normal", label: "N/A", volts: null, badgeClass: "text-slate-400" };
  const v = typeof s == "number" ? s : parseFloat(String(s));
  return isNaN(v) ? { status: "normal", label: String(s), volts: null, badgeClass: "text-slate-400" } : v >= 3.15 && v <= 3.45 ? { status: "normal", label: `${v.toFixed(2)}V`, volts: v, badgeClass: "text-emerald-400" } : v >= 3 && v <= 3.6 ? { status: "warning", label: `${v.toFixed(2)}V (Marginal)`, volts: v, badgeClass: "text-amber-400" } : { status: "critical", label: `${v.toFixed(2)}V (Fault)`, volts: v, badgeClass: "text-rose-400 font-bold" };
}
const Wm = P.forwardRef(
  ({ className: s, value: v = 0, ...d }, o) => /* @__PURE__ */ r.jsx(
    "div",
    {
      ref: o,
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": v,
      className: de(
        "relative h-2.5 w-full overflow-hidden rounded-full bg-slate-800/80 border border-slate-700/50",
        s
      ),
      ...d,
      children: /* @__PURE__ */ r.jsx(
        "div",
        {
          className: "h-full bg-gradient-to-r from-sky-500 to-blue-600 transition-all duration-300",
          style: { width: `${Math.min(Math.max(v || 0, 0), 100)}%` }
        }
      )
    }
  )
);
Wm.displayName = "Progress";
const fu = P.createContext({
  open: !1,
  setOpen: () => {
  }
}), Hm = ({ value: s, onValueChange: v, disabled: d, children: o }) => {
  const [E, _] = P.useState(!1);
  return /* @__PURE__ */ r.jsx(
    fu.Provider,
    {
      value: {
        value: s,
        onValueChange: v,
        open: E,
        setOpen: _,
        disabled: d
      },
      children: /* @__PURE__ */ r.jsx("div", { className: "relative w-full", children: o })
    }
  );
}, Bm = ({ placeholder: s }) => {
  const { value: v } = P.useContext(fu);
  return /* @__PURE__ */ r.jsx("span", { className: "truncate block", children: v || s || "Select option..." });
}, Ls = P.forwardRef(({ className: s, children: v, ...d }, o) => {
  const { open: E, setOpen: _, disabled: M } = P.useContext(fu);
  return /* @__PURE__ */ r.jsxs(
    "button",
    {
      ref: o,
      type: "button",
      disabled: M,
      onClick: () => !M && _(!E),
      className: de(
        "flex h-9 w-full items-center justify-between rounded-md border border-slate-700 bg-slate-900/90 px-3 py-2 text-sm text-foreground shadow-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-sky-500 disabled:cursor-not-allowed disabled:opacity-50",
        s
      ),
      ...d,
      children: [
        /* @__PURE__ */ r.jsx("div", { className: "flex-1 text-left truncate", children: v }),
        /* @__PURE__ */ r.jsx(
          Zs,
          {
            className: de(
              "h-4 w-4 opacity-50 ml-2 shrink-0 transition-transform duration-150",
              E && "rotate-180"
            )
          }
        )
      ]
    }
  );
});
Ls.displayName = "SelectTrigger";
const Gs = P.forwardRef(({ className: s, children: v, ...d }, o) => {
  const { open: E, setOpen: _ } = P.useContext(fu), M = P.useRef(null);
  return P.useEffect(() => {
    if (!E) return;
    const D = (j) => {
      const z = j.composedPath();
      if (M.current && !z.includes(M.current)) {
        const h = M.current.parentElement;
        (!h || !z.includes(h)) && _(!1);
      }
    }, R = (j) => {
      j.key === "Escape" && _(!1);
    };
    return window.addEventListener("pointerdown", D), window.addEventListener("keydown", R), () => {
      window.removeEventListener("pointerdown", D), window.removeEventListener("keydown", R);
    };
  }, [E, _]), E ? /* @__PURE__ */ r.jsx(
    "div",
    {
      ref: (D) => {
        M.current = D, typeof o == "function" ? o(D) : o && (o.current = D);
      },
      className: de(
        "absolute top-full left-0 mt-1 z-50 w-full min-w-[8rem] max-h-60 overflow-y-auto rounded-md border border-slate-700 bg-slate-900 text-foreground shadow-xl p-1 animate-in fade-in zoom-in-95 duration-100",
        s
      ),
      ...d,
      children: v
    }
  ) : null;
});
Gs.displayName = "SelectContent";
const gy = P.forwardRef(({ className: s, ...v }, d) => /* @__PURE__ */ r.jsx(
  "div",
  {
    ref: d,
    className: de(
      "px-2 py-1.5 text-xs font-semibold text-muted-foreground",
      s
    ),
    ...v
  }
));
gy.displayName = "SelectLabel";
const Xs = P.forwardRef(({ className: s, children: v, value: d, ...o }, E) => {
  const { value: _, onValueChange: M, setOpen: D } = P.useContext(fu), R = _ === d;
  return /* @__PURE__ */ r.jsxs(
    "div",
    {
      ref: E,
      role: "option",
      "aria-selected": R,
      onClick: () => {
        M?.(d), D(!1);
      },
      className: de(
        "relative flex w-full cursor-pointer select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none hover:bg-slate-800 hover:text-white transition-colors",
        R && "bg-slate-800 text-sky-400 font-medium",
        s
      ),
      ...o,
      children: [
        /* @__PURE__ */ r.jsx("span", { className: "truncate", children: v }),
        R && /* @__PURE__ */ r.jsx("span", { className: "absolute right-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ r.jsx(Fi, { className: "h-4 w-4 text-sky-400" }) })
      ]
    }
  );
});
Xs.displayName = "SelectItem";
const yy = P.forwardRef(({ className: s, ...v }, d) => /* @__PURE__ */ r.jsx(
  "div",
  {
    ref: d,
    className: de("-mx-1 my-1 h-px bg-slate-800", s),
    ...v
  }
));
yy.displayName = "SelectSeparator";
const Im = ({
  currentBrand: s,
  currentVersion: v,
  latestVersion: d,
  availableBrands: o,
  availableVersions: E,
  isOnline: _,
  isFlashing: M,
  progress: D,
  statusMessage: R,
  selectedBrand: j,
  selectedVersion: z,
  isSubmitting: h,
  errorMessage: C,
  onBrandChange: H,
  onVersionChange: Q,
  onFlash: ot,
  buttonLabel: W,
  compact: ft = !1
}) => {
  const _t = j.toLowerCase() === s.toLowerCase() && z.toLowerCase() === v.toLowerCase(), ne = o.length > 0 ? o : [s], Qt = E.length > 0 ? E : [v];
  return /* @__PURE__ */ r.jsxs("div", { className: "space-y-3 font-sans", children: [
    !ft && /* @__PURE__ */ r.jsxs("div", { className: "text-xs font-semibold text-slate-400 flex items-center gap-1.5 mb-1", children: [
      /* @__PURE__ */ r.jsx(Wi, { className: "h-3.5 w-3.5 text-sky-400" }),
      /* @__PURE__ */ r.jsx("span", { children: "Firmware Lifecycle & Differential Flashing" })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5", children: [
      /* @__PURE__ */ r.jsxs("div", { children: [
        /* @__PURE__ */ r.jsx("label", { className: "text-[11px] font-medium text-muted-foreground mb-1 block", children: "HVAC Protocol Engine" }),
        /* @__PURE__ */ r.jsxs(
          Hm,
          {
            value: j,
            disabled: M || h,
            onValueChange: H,
            children: [
              /* @__PURE__ */ r.jsx(Ls, { children: /* @__PURE__ */ r.jsx(Bm, { placeholder: "Select HVAC brand" }) }),
              /* @__PURE__ */ r.jsx(Gs, { children: ne.map((jt) => /* @__PURE__ */ r.jsx(Xs, { value: jt, children: my(jt) }, jt)) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ r.jsxs("div", { children: [
        /* @__PURE__ */ r.jsx("label", { className: "text-[11px] font-medium text-muted-foreground mb-1 block", children: "Target Release" }),
        /* @__PURE__ */ r.jsxs(
          Hm,
          {
            value: z,
            disabled: M || h,
            onValueChange: Q,
            children: [
              /* @__PURE__ */ r.jsx(Ls, { children: /* @__PURE__ */ r.jsx(Bm, { placeholder: "Select release" }) }),
              /* @__PURE__ */ r.jsx(Gs, { children: Qt.map((jt) => /* @__PURE__ */ r.jsxs(Xs, { value: jt, children: [
                jt,
                " ",
                jt === d ? "(Latest)" : ""
              ] }, jt)) })
            ]
          }
        )
      ] })
    ] }),
    M ? /* @__PURE__ */ r.jsxs("div", { className: "rounded-lg bg-slate-950/80 border border-sky-500/30 p-3 space-y-2", children: [
      /* @__PURE__ */ r.jsxs("div", { className: "flex items-center justify-between text-xs font-medium text-sky-300", children: [
        /* @__PURE__ */ r.jsxs("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ r.jsx("span", { className: "h-2 w-2 rounded-full bg-sky-400 animate-ping" }),
          R || `Flashing target partition (${D}%)...`
        ] }),
        /* @__PURE__ */ r.jsxs("span", { className: "font-mono", children: [
          D,
          "%"
        ] })
      ] }),
      /* @__PURE__ */ r.jsx(Wm, { value: D })
    ] }) : /* @__PURE__ */ r.jsxs(
      fe,
      {
        variant: "flash",
        size: "default",
        className: "w-full flex items-center justify-center gap-2",
        disabled: !_ || _t || h,
        onClick: ot,
        children: [
          /* @__PURE__ */ r.jsx(Yg, { className: "h-4 w-4" }),
          _ ? _t ? "Target Protocol Engine Already Active" : W || "Flash Engine via LAN (Port 3232)" : "Device Offline (Port 3232 Unreachable)"
        ]
      }
    ),
    C && /* @__PURE__ */ r.jsxs("div", { className: "rounded-md border border-rose-500/30 bg-rose-500/10 p-2.5 text-xs text-rose-300 flex items-center gap-2", children: [
      /* @__PURE__ */ r.jsx(Rg, { className: "h-4 w-4 shrink-0 text-rose-400" }),
      /* @__PURE__ */ r.jsx("span", { children: C })
    ] })
  ] });
};
function by(s, v) {
  const o = oe((E) => E.hass);
  return P.useMemo(() => {
    const E = Object.values(s.diagnostics || {}), _ = (I) => {
      const Vt = E.find(I);
      if (!Vt) return null;
      const Ot = o?.states?.[Vt.entity_id];
      return Ot && Ot.state !== "unavailable" && Ot.state !== "unknown" ? Ot.state : Vt.state || null;
    }, M = _((I) => I.entity_id.includes("supply_voltage") || I.entity_id.includes("voltage")), R = _((I) => I.entity_id.includes("power_supply_fault")) === "on", j = vy(M), z = _(
      (I) => I.entity_id.includes("bus_cable_disconnected") || I.entity_id.includes("silent")
    ), h = _((I) => I.entity_id.includes("bus_polarity")), C = _((I) => I.entity_id.includes("bus_protocol_port")) || "UART2 (CN105/S21)", H = z === "on", Q = h === "on", ot = !H && !Q, W = _((I) => I.entity_id.includes("reset_reason")) || "Power-on / Normal", ft = _((I) => I.entity_id.includes("boot_count")) || "1", _t = s.active_slot || "ota_0", ne = _((I) => I.entity_id.includes("outdoor_temperature")), Qt = _((I) => I.entity_id.includes("compressor_frequency")), jt = _((I) => I.entity_id.includes("wifi_signal") || I.entity_id.includes("wifi")), Dt = hy(jt), J = _((I) => I.entity_id.includes("uptime")), lt = dy(J), Ut = [];
    return R && Ut.push("24VAC / 3V3 Rail Power Fault Detected"), H && Ut.push("HVAC Comm Cable Disconnected or Silent"), Q && Ut.push("HVAC UART Bus Polarity Reversed"), {
      voltage: {
        raw: M ? `${M} V` : "3.30 V",
        volts: j.volts,
        isFault: R,
        health: j
      },
      bus: {
        cableDisconnected: H,
        polarityReversed: Q,
        port: C,
        isHealthy: ot
      },
      silicon: {
        resetReason: W,
        bootCount: ft,
        activeSlot: _t
      },
      hvac: {
        outdoorTemp: ne ? `${ne}°C` : null,
        compressorHz: Qt ? `${Qt} Hz` : null
      },
      network: {
        wifiSignal: Dt,
        uptime: lt,
        host: s.host,
        port: s.ota_port
      },
      hasAlert: Ut.length > 0,
      alertMessages: Ut
    };
  }, [s, o]);
}
const py = ({ node: s }) => {
  const v = by(s), { voltage: d, bus: o, silicon: E, hvac: _, network: M, hasAlert: D, alertMessages: R } = v;
  return /* @__PURE__ */ r.jsxs("div", { className: "space-y-4", children: [
    D && /* @__PURE__ */ r.jsxs("div", { className: "p-3 rounded-lg border border-rose-500/30 bg-rose-500/10 text-rose-300 text-xs flex flex-wrap gap-4 items-center", children: [
      /* @__PURE__ */ r.jsxs("div", { className: "flex items-center gap-1.5 font-semibold text-rose-400", children: [
        /* @__PURE__ */ r.jsx($m, { className: "h-4 w-4" }),
        /* @__PURE__ */ r.jsx("span", { children: "Hardware Diagnostics Alert:" })
      ] }),
      R.map((j, z) => /* @__PURE__ */ r.jsxs("span", { children: [
        "• ",
        j
      ] }, z))
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5 text-xs", children: [
      /* @__PURE__ */ r.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ r.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ r.jsx(Rm, { className: "h-3 w-3 text-sky-400" }),
          " LAN Socket"
        ] }),
        /* @__PURE__ */ r.jsxs("span", { className: "font-mono text-slate-200 font-semibold text-xs mt-1 block truncate", children: [
          M.host,
          ":",
          M.port
        ] })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ r.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ r.jsx(Km, { className: "h-3 w-3 text-sky-400" }),
          " Boot Slot"
        ] }),
        /* @__PURE__ */ r.jsxs("span", { className: "font-mono text-sky-400 font-semibold text-xs mt-1 block", children: [
          E.activeSlot,
          " ",
          /* @__PURE__ */ r.jsx("span", { className: "text-[10px] text-slate-400 font-normal", children: "(Ping-Pong)" })
        ] })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ r.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ r.jsx(Fm, { className: `h-3 w-3 ${d.isFault ? "text-rose-400" : "text-emerald-400"}` }),
          " 3V3 Rail Voltage"
        ] }),
        /* @__PURE__ */ r.jsxs("span", { className: "font-mono text-slate-200 font-semibold text-xs mt-1 flex items-center gap-1.5", children: [
          d.raw,
          /* @__PURE__ */ r.jsx(
            "span",
            {
              className: `text-[10px] px-1 py-0.2 rounded font-sans font-medium ${d.isFault ? "bg-rose-500/20 text-rose-300" : "bg-emerald-500/10 text-emerald-400"}`,
              children: d.health.label
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ r.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ r.jsx(Cg, { className: `h-3 w-3 ${o.isHealthy ? "text-emerald-400" : "text-rose-400"}` }),
          " HVAC Bus Cable"
        ] }),
        /* @__PURE__ */ r.jsx("span", { className: "text-slate-200 font-semibold text-xs mt-1 flex items-center gap-1", children: o.cableDisconnected ? /* @__PURE__ */ r.jsx("span", { className: "text-rose-400", children: "Disconnected" }) : o.polarityReversed ? /* @__PURE__ */ r.jsx("span", { className: "text-amber-400", children: "Polarity Inverted" }) : /* @__PURE__ */ r.jsxs("span", { className: "text-emerald-400 flex items-center gap-1", children: [
          /* @__PURE__ */ r.jsx(Um, { className: "h-3 w-3" }),
          o.port ? `Active (${o.port})` : "Active / Verified"
        ] }) })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ r.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ r.jsx(cy, { className: `h-3 w-3 ${M.wifiSignal.color}` }),
          " Wi-Fi RSSI"
        ] }),
        /* @__PURE__ */ r.jsx("span", { className: `font-mono font-semibold text-xs mt-1 block ${M.wifiSignal.color}`, children: M.wifiSignal.label })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ r.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ r.jsx(qg, { className: "h-3 w-3 text-slate-400" }),
          " Uptime"
        ] }),
        /* @__PURE__ */ r.jsx("span", { className: "text-slate-200 font-semibold text-xs mt-1 block truncate", children: M.uptime })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ r.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ r.jsx(ks, { className: "h-3 w-3 text-slate-400" }),
          " Reset Reason"
        ] }),
        /* @__PURE__ */ r.jsx("span", { className: "text-slate-300 font-semibold text-xs mt-1 block truncate", children: E.resetReason })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ r.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ r.jsx(Zm, { className: "h-3 w-3 text-slate-400" }),
          " Boot Counter"
        ] }),
        /* @__PURE__ */ r.jsxs("span", { className: "font-mono text-slate-300 font-semibold text-xs mt-1 block", children: [
          "#",
          E.bootCount
        ] })
      ] }),
      _.outdoorTemp && /* @__PURE__ */ r.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ r.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ r.jsx(ny, { className: "h-3 w-3 text-sky-400" }),
          " Outdoor Temp"
        ] }),
        /* @__PURE__ */ r.jsx("span", { className: "font-mono text-slate-200 font-semibold text-xs mt-1 block", children: _.outdoorTemp })
      ] }),
      _.compressorHz && /* @__PURE__ */ r.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ r.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ r.jsx(Qg, { className: "h-3 w-3 text-amber-400" }),
          " Compressor"
        ] }),
        /* @__PURE__ */ r.jsx("span", { className: "font-mono text-slate-200 font-semibold text-xs mt-1 block", children: _.compressorHz })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ r.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ r.jsx(Um, { className: "h-3 w-3 text-emerald-400" }),
          " Factory Calibration"
        ] }),
        /* @__PURE__ */ r.jsx("span", { className: "font-mono text-emerald-400 font-semibold text-xs mt-1 block truncate", children: "0xf000 (Locked)" })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ r.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ r.jsx(Rm, { className: "h-3 w-3 text-slate-400" }),
          " Hardware MAC"
        ] }),
        /* @__PURE__ */ r.jsx("span", { className: "font-mono text-slate-300 font-semibold text-xs mt-1 block truncate", children: s.mac })
      ] })
    ] })
  ] });
}, xy = Xm(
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
function Ii({ className: s, variant: v, ...d }) {
  return /* @__PURE__ */ r.jsx("div", { className: de(xy({ variant: v }), s), ...d });
}
const Pm = ({ isOnline: s, showLabel: v = !0, className: d = "" }) => /* @__PURE__ */ r.jsxs(
  "div",
  {
    className: `inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium border ${s ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400" : "border-rose-500/20 bg-rose-500/10 text-rose-400"} ${d}`,
    children: [
      s ? /* @__PURE__ */ r.jsxs("span", { className: "relative flex h-2 w-2", children: [
        /* @__PURE__ */ r.jsx("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" }),
        /* @__PURE__ */ r.jsx("span", { className: "relative inline-flex rounded-full h-2 w-2 bg-emerald-500" })
      ] }) : /* @__PURE__ */ r.jsx("span", { className: "inline-flex rounded-full h-2 w-2 bg-rose-500" }),
      v && /* @__PURE__ */ r.jsx("span", { className: "font-sans text-[11px] font-medium", children: s ? "Online" : "Offline" })
    ]
  }
), th = ({ brand: s, className: v = "" }) => /* @__PURE__ */ r.jsx(Ii, { variant: "brand", className: v, children: s.toUpperCase() }), eh = ({ version: s, hasUpdate: v = !1, className: d = "" }) => /* @__PURE__ */ r.jsxs(
  Ii,
  {
    variant: v ? "version" : "outline",
    className: `${v ? "border-amber-500/40 text-amber-300 font-semibold" : "border-slate-700/60 text-slate-300"} ${d}`,
    children: [
      v && /* @__PURE__ */ r.jsx(Jm, { className: "h-2.5 w-2.5 mr-1 text-amber-400" }),
      "v",
      s,
      v && " (Update)"
    ]
  }
), lh = ({ slot: s, className: v = "" }) => /* @__PURE__ */ r.jsxs(Ii, { variant: "slot", className: v, children: [
  /* @__PURE__ */ r.jsx(Km, { className: "h-2.5 w-2.5 mr-1" }),
  s
] }), Sy = ({ progress: s, className: v = "" }) => /* @__PURE__ */ r.jsx(
  Ii,
  {
    variant: "flashing",
    className: `flex items-center gap-1.5 animate-pulse ${v}`,
    children: /* @__PURE__ */ r.jsxs("span", { children: [
      "Flashing ",
      Math.round(s),
      "%"
    ] })
  }
), wy = ({ rev: s, className: v = "" }) => /* @__PURE__ */ r.jsx(
  "span",
  {
    className: `text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700/60 ${v}`,
    children: s
  }
), _y = ({
  node: s,
  isExpanded: v,
  selectedBrand: d,
  selectedVersion: o,
  isSubmitting: E,
  errorMessage: _,
  onToggle: M,
  onBrandChange: D,
  onVersionChange: R,
  onFlash: j
}) => {
  const z = oe((Q) => Q.setActiveModal), h = oe((Q) => Q.cancelFlash), C = s.is_online !== !1, H = !!s.latest_version && s.latest_version !== s.installed_version;
  return /* @__PURE__ */ r.jsxs("div", { className: "rounded-xl border border-[var(--ha-card-border,rgba(255,255,255,0.12))] bg-[var(--ha-card,#111827)] shadow-sm transition-all overflow-hidden mb-3", children: [
    /* @__PURE__ */ r.jsxs(
      "div",
      {
        onClick: () => M(s.node_id),
        className: "flex flex-col sm:flex-row sm:items-center justify-between p-4 cursor-pointer hover:bg-slate-800/30 transition-colors gap-3 select-none",
        children: [
          /* @__PURE__ */ r.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
            /* @__PURE__ */ r.jsx(
              "div",
              {
                className: `p-1.5 rounded-lg border transition-transform duration-200 shrink-0 ${v ? "bg-slate-850 border-slate-700 rotate-180" : "bg-slate-900 border-[var(--ha-card-border,rgba(255,255,255,0.12))]"}`,
                children: /* @__PURE__ */ r.jsx(Zs, { className: "h-4 w-4 text-[var(--ha-text-secondary,#9ca3af)]" })
              }
            ),
            /* @__PURE__ */ r.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ r.jsxs("div", { className: "text-sm font-semibold text-[var(--ha-text-primary,#f3f4f6)] flex items-center gap-2 truncate", children: [
                /* @__PURE__ */ r.jsx("span", { className: "truncate", children: s.name || "OpenHVAC" }),
                /* @__PURE__ */ r.jsxs("span", { className: "font-mono text-xs text-[var(--ha-text-secondary,#9ca3af)] font-normal", children: [
                  "(",
                  s.mac_suffix,
                  ")"
                ] })
              ] }),
              /* @__PURE__ */ r.jsxs("div", { className: "flex flex-wrap items-center gap-2 text-xs text-[var(--ha-text-secondary,#9ca3af)] mt-0.5 font-mono", children: [
                /* @__PURE__ */ r.jsx("span", { className: "text-[var(--ha-text-primary,#f3f4f6)] font-sans", children: s.area || "Unassigned" }),
                /* @__PURE__ */ r.jsx("span", { children: "•" }),
                /* @__PURE__ */ r.jsxs(
                  "span",
                  {
                    className: C ? "text-[var(--ha-text-secondary,#9ca3af)]" : "text-rose-400 font-semibold",
                    children: [
                      s.host,
                      !C && " (Offline)"
                    ]
                  }
                ),
                /* @__PURE__ */ r.jsx("span", { children: "•" }),
                /* @__PURE__ */ r.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-[11px] hidden md:inline", children: [
                  "SN: ",
                  s.serial_number
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ r.jsxs("div", { className: "flex flex-wrap items-center gap-1.5 sm:self-center self-start shrink-0", children: [
            s.ota_in_progress && /* @__PURE__ */ r.jsx(Sy, { progress: s.ota_progress }),
            /* @__PURE__ */ r.jsx(Pm, { isOnline: C }),
            /* @__PURE__ */ r.jsx(th, { brand: s.brand }),
            /* @__PURE__ */ r.jsx(lh, { slot: s.active_slot }),
            /* @__PURE__ */ r.jsx(
              eh,
              {
                version: s.installed_version,
                hasUpdate: H
              }
            )
          ] })
        ]
      }
    ),
    v && /* @__PURE__ */ r.jsxs("div", { className: "p-4 pt-3 border-t border-[var(--ha-card-border,rgba(255,255,255,0.12))] bg-[var(--ha-bg,#0b0f19)]/60 space-y-5 animate-in fade-in-50 duration-150", children: [
      /* @__PURE__ */ r.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--ha-card-border,rgba(255,255,255,0.1))]", children: [
        /* @__PURE__ */ r.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ r.jsxs(
            fe,
            {
              variant: "outline",
              size: "sm",
              onClick: (Q) => {
                Q.stopPropagation(), z("restart", s);
              },
              className: "h-8 px-2.5 text-xs border-[var(--ha-card-border,rgba(255,255,255,0.15))] bg-[var(--ha-card,#111827)] text-[var(--ha-text-primary,#f3f4f6)] hover:bg-slate-800 flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ r.jsx(ks, { className: "h-3.5 w-3.5 text-amber-400" }),
                /* @__PURE__ */ r.jsx("span", { children: "Restart" })
              ]
            }
          ),
          /* @__PURE__ */ r.jsxs(
            fe,
            {
              variant: "outline",
              size: "sm",
              onClick: (Q) => {
                Q.stopPropagation(), z("rollback", s);
              },
              className: "h-8 px-2.5 text-xs border-[var(--ha-card-border,rgba(255,255,255,0.15))] bg-[var(--ha-card,#111827)] text-[var(--ha-text-primary,#f3f4f6)] hover:bg-slate-800 flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ r.jsx(kg, { className: "h-3.5 w-3.5 text-sky-400" }),
                /* @__PURE__ */ r.jsx("span", { children: "Slot Rollback" })
              ]
            }
          ),
          /* @__PURE__ */ r.jsxs(
            fe,
            {
              variant: "outline",
              size: "sm",
              onClick: (Q) => {
                Q.stopPropagation(), z("changelog", s);
              },
              className: "h-8 px-2.5 text-xs border-[var(--ha-card-border,rgba(255,255,255,0.15))] bg-[var(--ha-card,#111827)] text-[var(--ha-text-primary,#f3f4f6)] hover:bg-slate-800 flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ r.jsx(km, { className: "h-3.5 w-3.5 text-[var(--ha-text-secondary,#9ca3af)]" }),
                /* @__PURE__ */ r.jsx("span", { children: "Changelog" })
              ]
            }
          )
        ] }),
        s.ota_in_progress && /* @__PURE__ */ r.jsxs(
          fe,
          {
            variant: "destructive",
            size: "sm",
            onClick: (Q) => {
              Q.stopPropagation(), h(s.entry_id);
            },
            className: "h-8 px-2.5 text-xs bg-rose-600/20 text-rose-300 border border-rose-500/30 hover:bg-rose-600/40 flex items-center gap-1",
            children: [
              /* @__PURE__ */ r.jsx(zg, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ r.jsx("span", { children: "Cancel OTA" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ r.jsxs("div", { children: [
        /* @__PURE__ */ r.jsxs("div", { className: "text-xs font-semibold text-[var(--ha-text-secondary,#9ca3af)] flex items-center gap-1.5 mb-2.5", children: [
          /* @__PURE__ */ r.jsx(Zm, { className: "h-3.5 w-3.5 text-sky-400" }),
          /* @__PURE__ */ r.jsx("span", { children: "Hardware & Bus Diagnostics" })
        ] }),
        /* @__PURE__ */ r.jsx(py, { node: s })
      ] }),
      /* @__PURE__ */ r.jsx("div", { className: "pt-2 border-t border-[var(--ha-card-border,rgba(255,255,255,0.1))]", children: /* @__PURE__ */ r.jsx(
        Im,
        {
          id: s.node_id,
          currentBrand: s.brand,
          currentVersion: s.installed_version,
          latestVersion: s.latest_version,
          availableBrands: s.available_brands || [s.brand],
          availableVersions: s.available_versions || [s.installed_version],
          isOnline: C,
          isFlashing: s.ota_in_progress,
          progress: s.ota_progress,
          statusMessage: s.status_message,
          selectedBrand: d,
          selectedVersion: o,
          isSubmitting: E,
          errorMessage: _,
          onBrandChange: (Q) => D(s.node_id, Q),
          onVersionChange: (Q) => R(s.node_id, Q),
          onFlash: () => j(s)
        }
      ) })
    ] })
  ] });
};
var Ny = qm();
const Ks = P.createContext({}), Ys = ({ open: s, onOpenChange: v, children: d }) => /* @__PURE__ */ r.jsx(Ks.Provider, { value: { open: s, onOpenChange: v }, children: d }), ah = P.forwardRef(({ className: s, ...v }, d) => {
  const { onOpenChange: o } = P.useContext(Ks);
  return /* @__PURE__ */ r.jsx(
    "div",
    {
      ref: d,
      onClick: () => o?.(!1),
      className: de(
        "fixed inset-0 z-50 bg-black/80 backdrop-blur-xs transition-opacity animate-in fade-in duration-150",
        s
      ),
      ...v
    }
  );
});
ah.displayName = "DialogOverlay";
const Zi = P.forwardRef(({ className: s, children: v, ...d }, o) => {
  const { open: E, onOpenChange: _ } = P.useContext(Ks), M = fg();
  if (P.useEffect(() => {
    if (!E) return;
    const R = (j) => {
      j.key === "Escape" && _?.(!1);
    };
    return window.addEventListener("keydown", R), () => window.removeEventListener("keydown", R);
  }, [E, _]), !E) return null;
  const D = /* @__PURE__ */ r.jsxs("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4", children: [
    /* @__PURE__ */ r.jsx(ah, {}),
    /* @__PURE__ */ r.jsxs(
      "div",
      {
        ref: o,
        role: "dialog",
        "aria-modal": "true",
        className: de(
          "relative z-50 grid w-full max-w-lg gap-4 border border-slate-800 bg-slate-900 p-6 shadow-2xl rounded-xl animate-in zoom-in-95 fade-in duration-150",
          s
        ),
        ...d,
        children: [
          v,
          /* @__PURE__ */ r.jsxs(
            "button",
            {
              onClick: () => _?.(!1),
              className: "absolute right-4 top-4 rounded-sm text-slate-400 hover:text-white transition-opacity focus:outline-none",
              children: [
                /* @__PURE__ */ r.jsx(sy, { className: "h-4 w-4" }),
                /* @__PURE__ */ r.jsx("span", { className: "sr-only", children: "Close" })
              ]
            }
          )
        ]
      }
    )
  ] });
  return M ? Ny.createPortal(D, M) : D;
});
Zi.displayName = "DialogContent";
const ki = ({
  className: s,
  ...v
}) => /* @__PURE__ */ r.jsx(
  "div",
  {
    className: de(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      s
    ),
    ...v
  }
);
ki.displayName = "DialogHeader";
const Ki = ({
  className: s,
  ...v
}) => /* @__PURE__ */ r.jsx(
  "div",
  {
    className: de(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      s
    ),
    ...v
  }
);
Ki.displayName = "DialogFooter";
const Ji = P.forwardRef(({ className: s, ...v }, d) => /* @__PURE__ */ r.jsx(
  "h2",
  {
    ref: d,
    className: de(
      "text-lg font-semibold leading-none tracking-tight text-foreground",
      s
    ),
    ...v
  }
));
Ji.displayName = "DialogTitle";
const $i = P.forwardRef(({ className: s, ...v }, d) => /* @__PURE__ */ r.jsx(
  "p",
  {
    ref: d,
    className: de("text-sm text-muted-foreground", s),
    ...v
  }
));
$i.displayName = "DialogDescription";
const Ty = () => {
  const { activeModal: s, setActiveModal: v, restartNode: d, rollbackNode: o, getReleaseNotes: E } = oe(), [_, M] = P.useState(!1), [D, R] = P.useState(null), [j, z] = P.useState(!1), h = s.node, C = s.type !== null && h !== null;
  P.useEffect(() => {
    if (s.type === "changelog" && h) {
      M(!0);
      const W = h.latest_version || h.installed_version;
      E(W).then((ft) => {
        R(ft || "No release notes available for this version.");
      }).finally(() => M(!1));
    } else
      R(null), z(!1);
  }, [s.type, h, E]);
  const H = () => {
    _ || (v(null), z(!1));
  }, Q = async () => {
    if (h) {
      M(!0);
      try {
        await d(h.entry_id), z(!0), setTimeout(() => H(), 1200);
      } finally {
        M(!1);
      }
    }
  }, ot = async () => {
    if (h) {
      M(!0);
      try {
        await o(h.entry_id), z(!0), setTimeout(() => H(), 1200);
      } finally {
        M(!1);
      }
    }
  };
  return !C || !h ? null : /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
    s.type === "restart" && /* @__PURE__ */ r.jsx(Ys, { open: !0, onOpenChange: H, children: /* @__PURE__ */ r.jsxs(Zi, { className: "max-w-md bg-slate-900 border-slate-800 text-slate-100", children: [
      /* @__PURE__ */ r.jsxs(ki, { children: [
        /* @__PURE__ */ r.jsx("div", { className: "h-10 w-10 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center mb-2", children: /* @__PURE__ */ r.jsx(ks, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ r.jsxs(Ji, { className: "text-base text-white", children: [
          "Restart Controller (",
          h.mac_suffix,
          ")?"
        ] }),
        /* @__PURE__ */ r.jsxs($i, { className: "text-xs text-slate-400 pt-1", children: [
          "This triggers a software reboot of ",
          /* @__PURE__ */ r.jsx("strong", { children: h.name }),
          " on IP ",
          h.host,
          ". HVAC communication will momentarily pause and resume in ~5 seconds."
        ] })
      ] }),
      /* @__PURE__ */ r.jsxs(Ki, { className: "mt-4 gap-2", children: [
        /* @__PURE__ */ r.jsx(
          fe,
          {
            variant: "outline",
            size: "sm",
            disabled: _,
            onClick: H,
            className: "text-xs border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ r.jsxs(
          fe,
          {
            size: "sm",
            disabled: _ || j,
            onClick: Q,
            className: "text-xs bg-amber-600 hover:bg-amber-500 text-white font-medium flex items-center gap-1.5",
            children: [
              _ ? /* @__PURE__ */ r.jsx(Qi, { className: "h-3.5 w-3.5 animate-spin" }) : j ? /* @__PURE__ */ r.jsx(Fi, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
              /* @__PURE__ */ r.jsx("span", { children: j ? "Rebooting..." : "Confirm Restart" })
            ]
          }
        )
      ] })
    ] }) }),
    s.type === "rollback" && /* @__PURE__ */ r.jsx(Ys, { open: !0, onOpenChange: H, children: /* @__PURE__ */ r.jsxs(Zi, { className: "max-w-md bg-slate-900 border-slate-800 text-slate-100", children: [
      /* @__PURE__ */ r.jsxs(ki, { children: [
        /* @__PURE__ */ r.jsx("div", { className: "h-10 w-10 rounded-full bg-rose-500/10 text-rose-400 flex items-center justify-center mb-2", children: /* @__PURE__ */ r.jsx($m, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ r.jsx(Ji, { className: "text-base text-white", children: "Rollback Active Boot Partition?" }),
        /* @__PURE__ */ r.jsxs($i, { className: "text-xs text-slate-400 pt-1", children: [
          "The controller will immediately toggle its active partition from",
          " ",
          /* @__PURE__ */ r.jsx("span", { className: "font-mono text-sky-300 font-semibold", children: h.active_slot }),
          " to the alternate slot",
          " ",
          /* @__PURE__ */ r.jsx("span", { className: "font-mono text-sky-300 font-semibold", children: h.active_slot === "ota_0" ? "ota_1" : "ota_0" }),
          ". Use this if a recent firmware or brand change resulted in communication errors."
        ] })
      ] }),
      /* @__PURE__ */ r.jsxs(Ki, { className: "mt-4 gap-2", children: [
        /* @__PURE__ */ r.jsx(
          fe,
          {
            variant: "outline",
            size: "sm",
            disabled: _,
            onClick: H,
            className: "text-xs border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ r.jsxs(
          fe,
          {
            size: "sm",
            disabled: _ || j,
            onClick: ot,
            className: "text-xs bg-rose-600 hover:bg-rose-500 text-white font-medium flex items-center gap-1.5",
            children: [
              _ ? /* @__PURE__ */ r.jsx(Qi, { className: "h-3.5 w-3.5 animate-spin" }) : j ? /* @__PURE__ */ r.jsx(Fi, { className: "h-3.5 w-3.5" }) : null,
              /* @__PURE__ */ r.jsx("span", { children: j ? "Partition Toggled" : "Execute Rollback" })
            ]
          }
        )
      ] })
    ] }) }),
    s.type === "changelog" && /* @__PURE__ */ r.jsx(Ys, { open: !0, onOpenChange: H, children: /* @__PURE__ */ r.jsxs(Zi, { className: "max-w-xl bg-slate-900 border-slate-800 text-slate-100 max-h-[80vh] flex flex-col", children: [
      /* @__PURE__ */ r.jsxs(ki, { children: [
        /* @__PURE__ */ r.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ r.jsx(km, { className: "h-5 w-5 text-sky-400" }),
          /* @__PURE__ */ r.jsxs(Ji, { className: "text-base text-white", children: [
            "Firmware Changelog — ",
            h.latest_version || h.installed_version
          ] })
        ] }),
        /* @__PURE__ */ r.jsx($i, { className: "text-xs text-slate-400", children: "Official release notes and differential update summary from GitHub Releases." })
      ] }),
      /* @__PURE__ */ r.jsx("div", { className: "flex-1 overflow-y-auto my-3 p-3.5 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed select-text", children: _ ? /* @__PURE__ */ r.jsxs("div", { className: "flex items-center justify-center p-8 gap-2 text-slate-400", children: [
        /* @__PURE__ */ r.jsx(Qi, { className: "h-4 w-4 animate-spin text-sky-400" }),
        /* @__PURE__ */ r.jsx("span", { children: "Loading release notes..." })
      ] }) : D }),
      /* @__PURE__ */ r.jsx(Ki, { children: /* @__PURE__ */ r.jsx(
        fe,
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
}, zy = () => {
  const {
    hass: s,
    fleetNodes: v,
    unmanagedCandidates: d,
    isRefreshing: o,
    expandedNodes: E,
    searchQuery: _,
    filterStatus: M,
    selectedBrands: D,
    selectedVersions: R,
    submitting: j,
    errors: z,
    setSearchQuery: h,
    setFilterStatus: C,
    expandAll: H,
    collapseAll: Q,
    subscribeFleet: ot,
    refreshFleet: W,
    probeNode: ft,
    toggleAccordion: _t,
    setSelectedBrand: ne,
    setSelectedVersion: Qt,
    flashNode: jt,
    batchFlash: Dt
  } = oe(), J = P.useRef(null);
  P.useEffect(() => {
    let Z;
    return ot().then((rt) => {
      Z = rt;
    }), ft(), () => {
      Z && Z();
    };
  }, [ot, ft]), P.useEffect(() => {
    if (J.current) {
      J.current.innerHTML = "";
      const Z = document.createElement("ha-menu-button");
      s && (Z.hass = s), J.current.appendChild(Z);
    }
  }, [s]);
  const lt = P.useMemo(() => {
    const Z = _.toLowerCase().trim();
    return v.filter((rt) => {
      if (M === "online" && rt.is_online === !1 || M === "offline" && rt.is_online !== !1 || M === "outdated" && (!rt.latest_version || rt.latest_version === rt.installed_version))
        return !1;
      if (Z) {
        const A = (rt.name || "").toLowerCase().includes(Z), L = (rt.area || "").toLowerCase().includes(Z), K = (rt.host || "").toLowerCase().includes(Z), pt = (rt.mac || "").toLowerCase().includes(Z), mt = (rt.brand || "").toLowerCase().includes(Z), xe = (rt.mac_suffix || "").toLowerCase().includes(Z);
        return A || L || K || pt || mt || xe;
      }
      return !0;
    });
  }, [v, _, M]), Ut = v.length, I = v.filter((Z) => Z.is_online !== !1).length, Vt = Ut - I, Ot = v.filter(
    (Z) => Z.latest_version && Z.latest_version !== Z.installed_version
  ).length, pe = v.length > 0 && E.size === v.length;
  return /* @__PURE__ */ r.jsxs("div", { className: "min-h-screen bg-[var(--ha-bg,#0b0f19)] text-[var(--ha-text-primary,#f3f4f6)] flex flex-col font-sans selection:bg-sky-500/30", children: [
    /* @__PURE__ */ r.jsx(Ty, {}),
    /* @__PURE__ */ r.jsxs("header", { className: "sticky top-0 z-30 flex items-center justify-between border-b border-[var(--ha-card-border,rgba(255,255,255,0.12))] bg-[var(--ha-card,#111827)]/95 backdrop-blur-md px-4 sm:px-6 py-3", children: [
      /* @__PURE__ */ r.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ r.jsx(
          "div",
          {
            ref: J,
            className: "flex items-center md:hidden"
          }
        ),
        /* @__PURE__ */ r.jsx("div", { className: "h-9 w-9 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0", children: /* @__PURE__ */ r.jsx(Wi, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ r.jsxs("div", { children: [
          /* @__PURE__ */ r.jsx("h1", { className: "text-base font-bold text-[var(--ha-text-primary,#f3f4f6)] tracking-tight", children: "LinkerLabs Firmware Supervisory" }),
          /* @__PURE__ */ r.jsx("p", { className: "text-xs text-[var(--ha-text-secondary,#9ca3af)] hidden sm:block", children: "OpenHVAC controller fleet & differential firmware manager" })
        ] })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: "flex items-center gap-2", children: [
        Ot > 0 && /* @__PURE__ */ r.jsxs(
          fe,
          {
            size: "sm",
            onClick: () => Dt(),
            className: "hidden md:flex text-xs bg-amber-600/90 hover:bg-amber-500 text-white font-medium items-center gap-1.5 h-8",
            children: [
              /* @__PURE__ */ r.jsx(Jm, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ r.jsxs("span", { children: [
                "Update All (",
                Ot,
                ")"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ r.jsxs(
          fe,
          {
            variant: "outline",
            size: "sm",
            disabled: o,
            onClick: () => W(),
            className: "flex items-center gap-2 text-xs border-[var(--ha-card-border,rgba(255,255,255,0.15))] bg-[var(--ha-card,#111827)] text-[var(--ha-text-primary,#f3f4f6)] hover:bg-slate-800 h-8 px-3",
            children: [
              /* @__PURE__ */ r.jsx(
                Wg,
                {
                  className: `h-3.5 w-3.5 text-sky-400 ${o ? "animate-spin" : ""}`
                }
              ),
              /* @__PURE__ */ r.jsx("span", { className: "hidden sm:inline", children: o ? "Checking Fleet..." : "Refresh" })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ r.jsxs("main", { className: "flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6 space-y-4", children: [
      /* @__PURE__ */ r.jsx(fy, { candidates: d }),
      /* @__PURE__ */ r.jsxs("div", { className: "flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[var(--ha-card,#111827)] p-3 rounded-xl border border-[var(--ha-card-border,rgba(255,255,255,0.12))]", children: [
        /* @__PURE__ */ r.jsxs("div", { className: "relative flex-1 min-w-[200px]", children: [
          /* @__PURE__ */ r.jsx(ty, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[var(--ha-text-secondary,#9ca3af)]" }),
          /* @__PURE__ */ r.jsx(
            "input",
            {
              type: "text",
              value: _,
              onChange: (Z) => h(Z.target.value),
              placeholder: "Search controllers...",
              className: "w-full pl-9 pr-3 py-1.5 text-xs bg-[var(--ha-bg,#0b0f19)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] rounded-lg text-[var(--ha-text-primary,#f3f4f6)] placeholder:text-[var(--ha-text-secondary,#9ca3af)]/60 focus:outline-none focus:border-sky-500/50"
            }
          )
        ] }),
        /* @__PURE__ */ r.jsxs("div", { className: "flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 select-none", children: [
          [
            { id: "all", label: "All", count: Ut },
            { id: "outdated", label: "Updates", count: Ot },
            { id: "online", label: "Online", count: I },
            { id: "offline", label: "Offline", count: Vt }
          ].map((Z) => /* @__PURE__ */ r.jsxs(
            "button",
            {
              onClick: () => C(Z.id),
              className: `px-2.5 py-1 text-xs rounded-lg font-medium transition-colors flex items-center gap-1.5 shrink-0 ${M === Z.id ? "bg-sky-500 text-white shadow-sm" : "bg-[var(--ha-bg,#0b0f19)] text-[var(--ha-text-secondary,#9ca3af)] hover:text-white border border-[var(--ha-card-border,rgba(255,255,255,0.12))]"}`,
              children: [
                /* @__PURE__ */ r.jsx("span", { children: Z.label }),
                /* @__PURE__ */ r.jsx(
                  "span",
                  {
                    className: `text-[10px] px-1.5 py-0.2 rounded-full ${M === Z.id ? "bg-white/20 text-white font-semibold" : "bg-slate-800 text-slate-400"}`,
                    children: Z.count
                  }
                )
              ]
            },
            Z.id
          )),
          /* @__PURE__ */ r.jsx("div", { className: "h-4 w-px bg-[var(--ha-card-border,rgba(255,255,255,0.12))] mx-1 shrink-0" }),
          /* @__PURE__ */ r.jsx(
            fe,
            {
              variant: "outline",
              size: "sm",
              onClick: pe ? Q : H,
              className: "h-7 px-2 text-xs border-[var(--ha-card-border,rgba(255,255,255,0.12))] bg-[var(--ha-bg,#0b0f19)] text-[var(--ha-text-secondary,#9ca3af)] hover:text-white shrink-0 flex items-center gap-1",
              children: pe ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
                /* @__PURE__ */ r.jsx(Mg, { className: "h-3.5 w-3.5" }),
                /* @__PURE__ */ r.jsx("span", { className: "hidden md:inline", children: "Collapse" })
              ] }) : /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
                /* @__PURE__ */ r.jsx(Zs, { className: "h-3.5 w-3.5" }),
                /* @__PURE__ */ r.jsx("span", { className: "hidden md:inline", children: "Expand" })
              ] })
            }
          )
        ] })
      ] }),
      lt.length === 0 ? /* @__PURE__ */ r.jsxs("div", { className: "text-center py-12 border border-dashed border-[var(--ha-card-border,rgba(255,255,255,0.12))] rounded-xl bg-[var(--ha-card,#111827)]/40 p-6", children: [
        /* @__PURE__ */ r.jsx(Wi, { className: "h-8 w-8 text-[var(--ha-text-secondary,#9ca3af)] mx-auto mb-2 opacity-50" }),
        /* @__PURE__ */ r.jsx("p", { className: "text-sm font-medium text-[var(--ha-text-primary,#f3f4f6)]", children: "No matching OpenHVAC controllers found" }),
        /* @__PURE__ */ r.jsx("p", { className: "text-xs text-[var(--ha-text-secondary,#9ca3af)] mt-1", children: "Try adjusting your search query or filter status." })
      ] }) : /* @__PURE__ */ r.jsx("div", { className: "space-y-3", children: lt.map((Z) => /* @__PURE__ */ r.jsx(
        _y,
        {
          node: Z,
          isExpanded: E.has(Z.node_id),
          selectedBrand: D[Z.node_id] || Z.brand,
          selectedVersion: R[Z.node_id] || Z.latest_version || Z.installed_version,
          isSubmitting: !!j[Z.node_id],
          errorMessage: z[Z.node_id],
          onToggle: _t,
          onBrandChange: ne,
          onVersionChange: Qt,
          onFlash: jt
        },
        Z.node_id
      )) })
    ] })
  ] });
}, nh = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}.container{width:100%}@media(min-width:640px){.container{max-width:640px}}@media(min-width:768px){.container{max-width:768px}}@media(min-width:1024px){.container{max-width:1024px}}@media(min-width:1280px){.container{max-width:1280px}}@media(min-width:1536px){.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.sticky{position:sticky}.inset-0{inset:0}.left-0{left:0}.left-3{left:.75rem}.right-2{right:.5rem}.right-4{right:1rem}.top-0{top:0}.top-1\\/2{top:50%}.top-4{top:1rem}.top-full{top:100%}.z-30{z-index:30}.z-50{z-index:50}.m-0{margin:0}.m-2{margin:.5rem}.-mx-1{margin-left:-.25rem;margin-right:-.25rem}.mx-1{margin-left:.25rem;margin-right:.25rem}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.my-3{margin-top:.75rem;margin-bottom:.75rem}.mb-1{margin-bottom:.25rem}.mb-2{margin-bottom:.5rem}.mb-2\\.5{margin-bottom:.625rem}.mb-3{margin-bottom:.75rem}.mb-6{margin-bottom:1.5rem}.ml-2{margin-left:.5rem}.ml-3{margin-left:.75rem}.mr-1{margin-right:.25rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.block{display:block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.h-10{height:2.5rem}.h-2{height:.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-7{height:1.75rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-full{height:100%}.h-px{height:1px}.max-h-60{max-height:15rem}.max-h-\\[80vh\\]{max-height:80vh}.min-h-full{min-height:100%}.min-h-screen{min-height:100vh}.w-10{width:2.5rem}.w-2{width:.5rem}.w-2\\.5{width:.625rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-5{width:1.25rem}.w-8{width:2rem}.w-9{width:2.25rem}.w-full{width:100%}.w-px{width:1px}.min-w-0{min-width:0px}.min-w-\\[200px\\]{min-width:200px}.min-w-\\[8rem\\]{min-width:8rem}.max-w-6xl{max-width:72rem}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-xl{max-width:36rem}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-180{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes ping{75%,to{transform:scale(2);opacity:0}}.animate-ping{animation:ping 1s cubic-bezier(0,0,.2,1) infinite}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-pointer{cursor:pointer}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.select-text{-webkit-user-select:text;-moz-user-select:text;user-select:text}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-center{align-items:center}.items-stretch{align-items:stretch}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-4{gap:1rem}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.self-start{align-self:flex-start}.overflow-hidden{overflow:hidden}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.whitespace-pre-wrap{white-space:pre-wrap}.break-all{word-break:break-all}.rounded{border-radius:.25rem}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:var(--radius)}.rounded-md{border-radius:calc(var(--radius) - 2px)}.rounded-sm{border-radius:calc(var(--radius) - 4px)}.rounded-xl{border-radius:.75rem}.border{border-width:1px}.border-b{border-bottom-width:1px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-\\[var\\(--ha-card-border\\,rgba\\(255\\,255\\,255\\,0\\.1\\)\\)\\]{border-color:var(--ha-card-border,rgba(255,255,255,.1))}.border-\\[var\\(--ha-card-border\\,rgba\\(255\\,255\\,255\\,0\\.12\\)\\)\\]{border-color:var(--ha-card-border,rgba(255,255,255,.12))}.border-\\[var\\(--ha-card-border\\,rgba\\(255\\,255\\,255\\,0\\.15\\)\\)\\]{border-color:var(--ha-card-border,rgba(255,255,255,.15))}.border-amber-500\\/30{border-color:#f59e0b4d}.border-amber-500\\/40{border-color:#f59e0b66}.border-border{border-color:hsl(var(--border))}.border-cyan-500\\/30{border-color:#06b6d44d}.border-emerald-500\\/20{border-color:#10b98133}.border-emerald-500\\/30{border-color:#10b9814d}.border-indigo-500\\/30{border-color:#6366f14d}.border-rose-500\\/20{border-color:#f43f5e33}.border-rose-500\\/30{border-color:#f43f5e4d}.border-rose-900\\/50{border-color:#88133780}.border-sky-500\\/30{border-color:#0ea5e94d}.border-sky-500\\/40{border-color:#0ea5e966}.border-slate-700{--tw-border-opacity: 1;border-color:rgb(51 65 85 / var(--tw-border-opacity, 1))}.border-slate-700\\/50{border-color:#33415580}.border-slate-700\\/60{border-color:#33415599}.border-slate-800{--tw-border-opacity: 1;border-color:rgb(30 41 59 / var(--tw-border-opacity, 1))}.border-transparent{border-color:transparent}.bg-\\[var\\(--ha-bg\\,\\#0b0f19\\)\\]{background-color:var(--ha-bg,#0b0f19)}.bg-\\[var\\(--ha-card\\,\\#111827\\)\\]{background-color:var(--ha-card,#111827)}.bg-\\[var\\(--ha-card-border\\,rgba\\(255\\,255\\,255\\,0\\.12\\)\\)\\]{background-color:var(--ha-card-border,rgba(255,255,255,.12))}.bg-amber-500\\/10{background-color:#f59e0b1a}.bg-amber-500\\/20{background-color:#f59e0b33}.bg-amber-600{--tw-bg-opacity: 1;background-color:rgb(217 119 6 / var(--tw-bg-opacity, 1))}.bg-amber-600\\/90{background-color:#d97706e6}.bg-black\\/80{background-color:#000c}.bg-card{background-color:hsl(var(--card))}.bg-cyan-500\\/10{background-color:#06b6d41a}.bg-destructive{background-color:hsl(var(--destructive))}.bg-emerald-400{--tw-bg-opacity: 1;background-color:rgb(52 211 153 / var(--tw-bg-opacity, 1))}.bg-emerald-500{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.bg-emerald-500\\/10{background-color:#10b9811a}.bg-indigo-500\\/10{background-color:#6366f11a}.bg-primary{background-color:hsl(var(--primary))}.bg-rose-500{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.bg-rose-500\\/10{background-color:#f43f5e1a}.bg-rose-500\\/20{background-color:#f43f5e33}.bg-rose-600{--tw-bg-opacity: 1;background-color:rgb(225 29 72 / var(--tw-bg-opacity, 1))}.bg-rose-600\\/20{background-color:#e11d4833}.bg-rose-950\\/40{background-color:#4c051966}.bg-rose-950\\/60{background-color:#4c051999}.bg-secondary{background-color:hsl(var(--secondary))}.bg-sky-400{--tw-bg-opacity: 1;background-color:rgb(56 189 248 / var(--tw-bg-opacity, 1))}.bg-sky-500{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.bg-sky-500\\/10{background-color:#0ea5e91a}.bg-sky-500\\/15{background-color:#0ea5e926}.bg-slate-800{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.bg-slate-800\\/80{background-color:#1e293bcc}.bg-slate-900{--tw-bg-opacity: 1;background-color:rgb(15 23 42 / var(--tw-bg-opacity, 1))}.bg-slate-900\\/90{background-color:#0f172ae6}.bg-slate-950{--tw-bg-opacity: 1;background-color:rgb(2 6 23 / var(--tw-bg-opacity, 1))}.bg-slate-950\\/80{background-color:#020617cc}.bg-transparent{background-color:transparent}.bg-white\\/20{background-color:#fff3}.bg-gradient-to-r{background-image:linear-gradient(to right,var(--tw-gradient-stops))}.from-sky-500{--tw-gradient-from: #0ea5e9 var(--tw-gradient-from-position);--tw-gradient-to: rgb(14 165 233 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.to-blue-600{--tw-gradient-to: #2563eb var(--tw-gradient-to-position)}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1{padding:.25rem}.p-1\\.5{padding:.375rem}.p-2{padding:.5rem}.p-2\\.5{padding:.625rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-6{padding:1.5rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-4{padding-left:1rem;padding-right:1rem}.px-8{padding-left:2rem;padding-right:2rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-12{padding-top:3rem;padding-bottom:3rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-3{padding-top:.75rem;padding-bottom:.75rem}.pb-1{padding-bottom:.25rem}.pb-2{padding-bottom:.5rem}.pl-2{padding-left:.5rem}.pl-9{padding-left:2.25rem}.pr-3{padding-right:.75rem}.pr-8{padding-right:2rem}.pt-0{padding-top:0}.pt-1{padding-top:.25rem}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.text-left{text-align:left}.text-center{text-align:center}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.font-sans{font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-base{font-size:1rem;line-height:1.5rem}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xs{font-size:.75rem;line-height:1rem}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.leading-none{line-height:1}.leading-relaxed{line-height:1.625}.tracking-tight{letter-spacing:-.025em}.tracking-wider{letter-spacing:.05em}.text-\\[var\\(--ha-text-primary\\,\\#f3f4f6\\)\\]{color:var(--ha-text-primary,#f3f4f6)}.text-\\[var\\(--ha-text-secondary\\,\\#9ca3af\\)\\]{color:var(--ha-text-secondary,#9ca3af)}.text-amber-100{--tw-text-opacity: 1;color:rgb(254 243 199 / var(--tw-text-opacity, 1))}.text-amber-200{--tw-text-opacity: 1;color:rgb(253 230 138 / var(--tw-text-opacity, 1))}.text-amber-200\\/80{color:#fde68acc}.text-amber-300{--tw-text-opacity: 1;color:rgb(252 211 77 / var(--tw-text-opacity, 1))}.text-amber-400{--tw-text-opacity: 1;color:rgb(251 191 36 / var(--tw-text-opacity, 1))}.text-card-foreground{color:hsl(var(--card-foreground))}.text-cyan-400{--tw-text-opacity: 1;color:rgb(34 211 238 / var(--tw-text-opacity, 1))}.text-destructive-foreground{color:hsl(var(--destructive-foreground))}.text-emerald-300{--tw-text-opacity: 1;color:rgb(110 231 183 / var(--tw-text-opacity, 1))}.text-emerald-400{--tw-text-opacity: 1;color:rgb(52 211 153 / var(--tw-text-opacity, 1))}.text-foreground{color:hsl(var(--foreground))}.text-indigo-300{--tw-text-opacity: 1;color:rgb(165 180 252 / var(--tw-text-opacity, 1))}.text-muted-foreground{color:hsl(var(--muted-foreground))}.text-primary{color:hsl(var(--primary))}.text-primary-foreground{color:hsl(var(--primary-foreground))}.text-rose-200{--tw-text-opacity: 1;color:rgb(254 205 211 / var(--tw-text-opacity, 1))}.text-rose-300{--tw-text-opacity: 1;color:rgb(253 164 175 / var(--tw-text-opacity, 1))}.text-rose-300\\/80{color:#fda4afcc}.text-rose-400{--tw-text-opacity: 1;color:rgb(251 113 133 / var(--tw-text-opacity, 1))}.text-rose-400\\/60{color:#fb718599}.text-secondary-foreground{color:hsl(var(--secondary-foreground))}.text-sky-300{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.text-sky-400{--tw-text-opacity: 1;color:rgb(56 189 248 / var(--tw-text-opacity, 1))}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-200{--tw-text-opacity: 1;color:rgb(226 232 240 / var(--tw-text-opacity, 1))}.text-slate-300{--tw-text-opacity: 1;color:rgb(203 213 225 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline-offset-4{text-underline-offset:4px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.opacity-50{opacity:.5}.opacity-75{opacity:.75}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-xl{--tw-shadow: 0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1);--tw-shadow-colored: 0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.backdrop-blur-md{--tw-backdrop-blur: blur(12px);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-100{transition-duration:.1s}.duration-150{transition-duration:.15s}.duration-200{transition-duration:.2s}.duration-300{transition-duration:.3s}@keyframes enter{0%{opacity:var(--tw-enter-opacity, 1);transform:translate3d(var(--tw-enter-translate-x, 0),var(--tw-enter-translate-y, 0),0) scale3d(var(--tw-enter-scale, 1),var(--tw-enter-scale, 1),var(--tw-enter-scale, 1)) rotate(var(--tw-enter-rotate, 0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity, 1);transform:translate3d(var(--tw-exit-translate-x, 0),var(--tw-exit-translate-y, 0),0) scale3d(var(--tw-exit-scale, 1),var(--tw-exit-scale, 1),var(--tw-exit-scale, 1)) rotate(var(--tw-exit-rotate, 0))}}.animate-in{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.fade-in{--tw-enter-opacity: 0}.fade-in-50{--tw-enter-opacity: .5}.zoom-in-95{--tw-enter-scale: .95}.duration-100{animation-duration:.1s}.duration-150{animation-duration:.15s}.duration-200{animation-duration:.2s}.duration-300{animation-duration:.3s}:host,:root,.openhvac-scope{--radius: .5rem;--ha-bg: var(--primary-background-color, #0b0f19);--ha-card: var(--card-background-color, var(--ha-card-background, #111827));--ha-card-subtle: var(--secondary-background-color, #1a2234);--ha-card-border: var(--divider-color, rgba(255, 255, 255, .12));--ha-primary: var(--primary-color, #0284c7);--ha-text-primary: var(--primary-text-color, #f3f4f6);--ha-text-secondary: var(--secondary-text-color, #9ca3af);--ha-success: var(--success-color, #10b981);--ha-warning: var(--warning-color, #f59e0b);--ha-error: var(--error-color, #ef4444);display:block;font-family:var(--ha-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif);color:var(--ha-text-primary)}*,*:before,*:after{box-sizing:border-box}::-webkit-scrollbar{width:6px;height:6px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#ffffff26;border-radius:3px}::-webkit-scrollbar-thumb:hover{background:#ffffff4d}.selection\\:bg-sky-500 *::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500 *::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30 *::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30 *::selection{background-color:#0ea5e94d}.selection\\:text-white *::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white *::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:bg-sky-500::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30::selection{background-color:#0ea5e94d}.selection\\:text-white::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.placeholder\\:text-muted-foreground::-moz-placeholder{color:hsl(var(--muted-foreground))}.placeholder\\:text-muted-foreground::placeholder{color:hsl(var(--muted-foreground))}.hover\\:bg-accent:hover{background-color:hsl(var(--accent))}.hover\\:bg-amber-500:hover{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.hover\\:bg-destructive\\/80:hover{background-color:hsl(var(--destructive) / .8)}.hover\\:bg-destructive\\/90:hover{background-color:hsl(var(--destructive) / .9)}.hover\\:bg-primary\\/80:hover{background-color:hsl(var(--primary) / .8)}.hover\\:bg-primary\\/90:hover{background-color:hsl(var(--primary) / .9)}.hover\\:bg-rose-500:hover{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.hover\\:bg-rose-500\\/30:hover{background-color:#f43f5e4d}.hover\\:bg-rose-600\\/40:hover{background-color:#e11d4866}.hover\\:bg-secondary\\/80:hover{background-color:hsl(var(--secondary) / .8)}.hover\\:bg-slate-700:hover{--tw-bg-opacity: 1;background-color:rgb(51 65 85 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-800:hover{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-800\\/30:hover{background-color:#1e293b4d}.hover\\:bg-slate-800\\/40:hover{background-color:#1e293b66}.hover\\:from-sky-400:hover{--tw-gradient-from: #38bdf8 var(--tw-gradient-from-position);--tw-gradient-to: rgb(56 189 248 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.hover\\:to-blue-500:hover{--tw-gradient-to: #3b82f6 var(--tw-gradient-to-position)}.hover\\:text-accent-foreground:hover{color:hsl(var(--accent-foreground))}.hover\\:text-white:hover{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:underline:hover{text-decoration-line:underline}.focus\\:border-sky-500\\/50:focus{border-color:#0ea5e980}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-1:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-ring:focus{--tw-ring-color: hsl(var(--ring))}.focus\\:ring-sky-500:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(14 165 233 / var(--tw-ring-opacity, 1))}.focus\\:ring-offset-2:focus{--tw-ring-offset-width: 2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-1:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-color: hsl(var(--ring))}.active\\:bg-rose-500\\/40:active{background-color:#f43f5e66}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-50:disabled{opacity:.5}@media(min-width:640px){.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:items-center{align-items:center}.sm\\:justify-end{justify-content:flex-end}.sm\\:space-x-2>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(.5rem * var(--tw-space-x-reverse));margin-left:calc(.5rem * calc(1 - var(--tw-space-x-reverse)))}.sm\\:self-center{align-self:center}.sm\\:p-6{padding:1.5rem}.sm\\:px-6{padding-left:1.5rem;padding-right:1.5rem}.sm\\:pb-0{padding-bottom:0}.sm\\:text-left{text-align:left}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:hidden{display:none}.md\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}}@media(min-width:1024px){.lg\\:grid-cols-6{grid-template-columns:repeat(6,minmax(0,1fr))}}', Ey = Ym({
  component: zy,
  styles: nh,
  onHassChange: (s) => oe.getState().setHass(s)
}), Cy = ({
  hass: s,
  config: v
}) => {
  const d = oe((A) => A.hass), o = oe((A) => A.selectedBrands), E = oe((A) => A.selectedVersions), _ = oe((A) => A.submitting), M = oe((A) => A.errors), D = oe((A) => A.setSelectedBrand), R = oe((A) => A.setSelectedVersion), j = oe((A) => A.flashEntity), z = s || d, h = Xi.useMemo(() => {
    if (v?.entity) return v.entity;
    if (z?.states) {
      const A = Object.keys(z.states).find(
        (L) => L.startsWith("update.linkerlabs_") || L.startsWith("update.") && L.includes("openhvac")
      );
      return A || Object.keys(z.states).find((L) => L.startsWith("update."));
    }
  }, [v?.entity, z?.states]), C = h ? z?.states[h] : void 0, H = C?.attributes || {}, Q = !!(C && C.state !== "unavailable"), ot = Math.min(Math.max(H.update_percentage ?? 0, 0), 100), W = !!(H.in_progress || h && _[h]), ft = (H.current_brand || "mitsubishi").toLowerCase(), _t = H.installed_version || (C?.state !== "off" && C?.state !== "on" && C?.state !== "unavailable" ? C?.state : "v1.0.0") || "v1.0.0", ne = H.hw_revision || "Rev 1.0", Qt = H.active_partition || "ota_0", jt = H.status_message || `Flashing target partition (${ot}%)...`, Dt = H.available_brands && H.available_brands.length > 0 ? H.available_brands : ["mitsubishi", "daikin", "panasonic", "hisense", "midea"], J = H.available_versions && H.available_versions.length > 0 ? H.available_versions : [_t, H.latest_version].filter(Boolean);
  if (P.useEffect(() => {
    if (h) {
      if (!o[h] && Dt.length > 0) {
        const A = Dt.includes(ft) ? ft : Dt[0];
        D(h, A);
      }
      if (!E[h] && J.length > 0) {
        const A = H.latest_version || _t;
        R(h, A);
      }
    }
  }, [
    h,
    o,
    E,
    Dt,
    J,
    ft,
    _t,
    H.latest_version,
    D,
    R
  ]), !z || !h)
    return /* @__PURE__ */ r.jsx("div", { className: "p-4 text-xs text-[var(--ha-text-secondary,#9ca3af)]", children: "Searching for OpenHVAC firmware entities..." });
  if (!C)
    return /* @__PURE__ */ r.jsxs("div", { className: "p-4 text-xs text-rose-400", children: [
      "Entity ",
      /* @__PURE__ */ r.jsx("strong", { children: h }),
      " not found in Home Assistant."
    ] });
  const lt = o[h] || ft, Ut = E[h] || H.latest_version || _t, I = !!_[h], Vt = M[h], Ot = v?.title || H.device_name || (H.mac_suffix ? `OpenHVAC — ${H.mac_suffix}` : "OpenHVAC"), pe = [
    H.serial_number ? `SN: ${H.serial_number}` : "Firmware Manager",
    H.area ? `Area: ${H.area}` : null,
    H.ip_address ? H.ip_address : null
  ].filter(Boolean), Z = () => {
    j(h, lt, Ut);
  }, rt = !!H.latest_version && H.latest_version !== _t;
  return /* @__PURE__ */ r.jsxs("div", { className: "rounded-xl border border-[var(--ha-card-border,rgba(255,255,255,0.12))] bg-[var(--ha-card,#111827)] text-[var(--ha-text-primary,#f3f4f6)] shadow-sm p-4 space-y-4 font-sans select-none", children: [
    /* @__PURE__ */ r.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ r.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ r.jsx("div", { className: "h-8 w-8 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0", children: /* @__PURE__ */ r.jsx(Wi, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ r.jsxs("div", { children: [
          /* @__PURE__ */ r.jsx("h3", { className: "text-sm font-semibold text-[var(--ha-text-primary,#f3f4f6)] tracking-tight", children: Ot }),
          /* @__PURE__ */ r.jsx("p", { className: "text-[11px] text-[var(--ha-text-secondary,#9ca3af)]", children: pe.join(" • ") })
        ] })
      ] }),
      /* @__PURE__ */ r.jsx(wy, { rev: ne })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
      H.mac_suffix && /* @__PURE__ */ r.jsxs("span", { className: "text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700/60", children: [
        "SN: ",
        H.mac_suffix
      ] }),
      /* @__PURE__ */ r.jsx(Pm, { isOnline: Q }),
      /* @__PURE__ */ r.jsx(th, { brand: ft }),
      /* @__PURE__ */ r.jsx(lh, { slot: Qt }),
      /* @__PURE__ */ r.jsx(eh, { version: _t, hasUpdate: rt }),
      /* @__PURE__ */ r.jsxs("span", { className: "text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1 font-medium", children: [
        /* @__PURE__ */ r.jsx(Hg, { className: "h-3 w-3" }),
        " CRC-32 OK"
      ] })
    ] }),
    /* @__PURE__ */ r.jsx(
      Im,
      {
        id: h,
        currentBrand: ft,
        currentVersion: _t,
        latestVersion: H.latest_version,
        availableBrands: Dt,
        availableVersions: J,
        isOnline: Q,
        isFlashing: W,
        progress: ot,
        statusMessage: jt,
        selectedBrand: lt,
        selectedVersion: Ut,
        isSubmitting: I,
        errorMessage: Vt,
        onBrandChange: (A) => D(h, A),
        onVersionChange: (A) => R(h, A),
        onFlash: Z,
        buttonLabel: "Flash Engine via LAN",
        compact: !0
      }
    )
  ] });
}, Ay = Ym({
  component: Cy,
  styles: nh,
  cardSize: 4,
  getStubConfig: (s, v) => {
    if (v && v.length > 0) {
      const d = v.find(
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
  customElements.get("openhvac-card") || customElements.define("openhvac-card", Ay);
} catch {
}
try {
  customElements.get("openhvac-panel") || customElements.define("openhvac-panel", Ey);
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
  mg as HassErrorBoundary,
  Ay as OpenHVACCard,
  Ey as OpenHVACPanel,
  Vm as PortalContext,
  dg as PortalProvider,
  vg as adoptStylesheet,
  hg as createAdoptedStylesheet,
  Ym as createHassElement,
  fg as usePortalContainer
};
