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
function ag() {
  if (xm) return su;
  xm = 1;
  var s = Symbol.for("react.transitional.element"), v = Symbol.for("react.fragment");
  function d(o, E, _) {
    var M = null;
    if (_ !== void 0 && (M = "" + _), E.key !== void 0 && (M = "" + E.key), "key" in E) {
      _ = {};
      for (var R in E)
        R !== "key" && (_[R] = E[R]);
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
function lg() {
  return Sm || (Sm = 1, Rs.exports = ag()), Rs.exports;
}
var r = lg(), Us = { exports: {} }, ou = {}, Hs = { exports: {} }, Bs = {};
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
      var k = A.length;
      A.push(L);
      t: for (; 0 < k; ) {
        var pt = k - 1 >>> 1, mt = A[pt];
        if (0 < E(mt, L))
          A[pt] = L, A[k] = mt, k = pt;
        else break t;
      }
    }
    function d(A) {
      return A.length === 0 ? null : A[0];
    }
    function o(A) {
      if (A.length === 0) return null;
      var L = A[0], k = A.pop();
      if (k !== L) {
        A[0] = k;
        t: for (var pt = 0, mt = A.length, xe = mt >>> 1; pt < xe; ) {
          var ia = 2 * (pt + 1) - 1, Pa = A[ia], g = ia + 1, O = A[g];
          if (0 > E(Pa, k))
            g < mt && 0 > E(O, Pa) ? (A[pt] = O, A[g] = k, pt = g) : (A[pt] = Pa, A[ia] = k, pt = ia);
          else if (g < mt && 0 > E(O, k))
            A[pt] = O, A[g] = k, pt = g;
          else break t;
        }
      }
      return L;
    }
    function E(A, L) {
      var k = A.sortIndex - L.sortIndex;
      return k !== 0 ? k : A.id - L.id;
    }
    if (s.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var _ = performance;
      s.unstable_now = function() {
        return _.now();
      };
    } else {
      var M = Date, R = M.now();
      s.unstable_now = function() {
        return M.now() - R;
      };
    }
    var D = [], j = [], z = 1, h = null, C = 3, H = !1, Q = !1, ot = !1, W = !1, ft = typeof setTimeout == "function" ? setTimeout : null, Nt = typeof clearTimeout == "function" ? clearTimeout : null, ne = typeof setImmediate < "u" ? setImmediate : null;
    function Qt(A) {
      for (var L = d(j); L !== null; ) {
        if (L.callback === null) o(j);
        else if (L.startTime <= A)
          o(j), L.sortIndex = L.expirationTime, v(D, L);
        else break;
        L = d(j);
      }
    }
    function jt(A) {
      if (ot = !1, Qt(A), !Q)
        if (d(D) !== null)
          Q = !0, Dt || (Dt = !0, Ot());
        else {
          var L = d(j);
          L !== null && rt(jt, L.startTime - A);
        }
    }
    var Dt = !1, J = -1, at = 5, Ut = -1;
    function I() {
      return W ? !0 : !(s.unstable_now() - Ut < at);
    }
    function Vt() {
      if (W = !1, Dt) {
        var A = s.unstable_now();
        Ut = A;
        var L = !0;
        try {
          t: {
            Q = !1, ot && (ot = !1, Nt(J), J = -1), H = !0;
            var k = C;
            try {
              e: {
                for (Qt(A), h = d(D); h !== null && !(h.expirationTime > A && I()); ) {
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
                    h === d(D) && o(D), Qt(A);
                  } else o(D);
                  h = d(D);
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
              h = null, C = k, H = !1;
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
      ) : at = 0 < A ? Math.floor(1e3 / A) : 5;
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
      var k = C;
      C = L;
      try {
        return A();
      } finally {
        C = k;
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
      var k = C;
      C = A;
      try {
        return L();
      } finally {
        C = k;
      }
    }, s.unstable_scheduleCallback = function(A, L, k) {
      var pt = s.unstable_now();
      switch (typeof k == "object" && k !== null ? (k = k.delay, k = typeof k == "number" && 0 < k ? pt + k : pt) : k = pt, A) {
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
      return mt = k + mt, A = {
        id: z++,
        callback: L,
        priorityLevel: A,
        startTime: k,
        expirationTime: mt,
        sortIndex: -1
      }, k > pt ? (A.sortIndex = k, v(j, A), d(D) === null && A === d(j) && (ot ? (Nt(J), J = -1) : ot = !0, rt(jt, k - pt))) : (A.sortIndex = mt, v(D, A), Q || H || (Q = !0, Dt || (Dt = !0, Ot()))), A;
    }, s.unstable_shouldYield = I, s.unstable_wrapCallback = function(A) {
      var L = C;
      return function() {
        var k = C;
        C = L;
        try {
          return A.apply(this, arguments);
        } finally {
          C = k;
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
  var s = Symbol.for("react.transitional.element"), v = Symbol.for("react.portal"), d = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), E = Symbol.for("react.profiler"), _ = Symbol.for("react.consumer"), M = Symbol.for("react.context"), R = Symbol.for("react.forward_ref"), D = Symbol.for("react.suspense"), j = Symbol.for("react.memo"), z = Symbol.for("react.lazy"), h = Symbol.for("react.activity"), C = Symbol.for("react.view_transition"), H = Symbol.iterator;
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
  function Nt(g, O, G) {
    this.props = g, this.context = O, this.refs = ft, this.updater = G || ot;
  }
  Nt.prototype.isReactComponent = {}, Nt.prototype.setState = function(g, O) {
    if (typeof g != "object" && typeof g != "function" && g != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, g, O, "setState");
  }, Nt.prototype.forceUpdate = function(g) {
    this.updater.enqueueForceUpdate(this, g, "forceUpdate");
  };
  function ne() {
  }
  ne.prototype = Nt.prototype;
  function Qt(g, O, G) {
    this.props = g, this.context = O, this.refs = ft, this.updater = G || ot;
  }
  var jt = Qt.prototype = new ne();
  jt.constructor = Qt, W(jt, Nt.prototype), jt.isPureReactComponent = !0;
  var Dt = Array.isArray;
  function J() {
  }
  var at = { H: null, A: null, T: null, S: null }, Ut = Object.prototype.hasOwnProperty;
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
      return dt = dt(g), gt = X === "" ? "." + rt(g, 0) : X, Dt(dt) ? (G = "", gt != null && (G = gt.replace(Z, "$&/") + "/"), L(dt, O, G, "", function(ca) {
        return ca;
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
  function k(g, O, G) {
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
    var O = at.T, G = {};
    G.types = O !== null ? O.types : null, at.T = G;
    try {
      var X = g(), dt = at.S;
      dt !== null && dt(G, X), typeof X == "object" && X !== null && typeof X.then == "function" && X.then(J, mt);
    } catch (ht) {
      mt(ht);
    } finally {
      O !== null && G.types !== null && (O.types = G.types), at.T = O;
    }
  }
  function ia(g) {
    var O = at.T;
    if (O !== null) {
      var G = O.types;
      G === null ? O.types = [g] : G.indexOf(g) === -1 && G.push(g);
    } else xe(ia.bind(null, g));
  }
  var Pa = {
    map: k,
    forEach: function(g, O, G) {
      k(
        g,
        function() {
          O.apply(this, arguments);
        },
        G
      );
    },
    count: function(g) {
      var O = 0;
      return k(g, function() {
        O++;
      }), O;
    },
    toArray: function(g) {
      return k(g, function(O) {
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
  return F.Activity = h, F.Children = Pa, F.Component = Nt, F.Fragment = d, F.Profiler = E, F.PureComponent = Qt, F.StrictMode = o, F.Suspense = D, F.ViewTransition = C, F.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = at, F.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(g) {
      return at.H.useMemoCache(g);
    }
  }, F.addTransitionType = ia, F.cache = function(g) {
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
    return { $$typeof: R, render: g };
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
    return at.H.useCacheRefresh();
  }, F.use = function(g) {
    return at.H.use(g);
  }, F.useActionState = function(g, O, G) {
    return at.H.useActionState(g, O, G);
  }, F.useCallback = function(g, O) {
    return at.H.useCallback(g, O);
  }, F.useContext = function(g) {
    return at.H.useContext(g);
  }, F.useDebugValue = function() {
  }, F.useDeferredValue = function(g, O) {
    return at.H.useDeferredValue(g, O);
  }, F.useEffect = function(g, O) {
    return at.H.useEffect(g, O);
  }, F.useEffectEvent = function(g) {
    return at.H.useEffectEvent(g);
  }, F.useId = function() {
    return at.H.useId();
  }, F.useImperativeHandle = function(g, O, G) {
    return at.H.useImperativeHandle(g, O, G);
  }, F.useInsertionEffect = function(g, O) {
    return at.H.useInsertionEffect(g, O);
  }, F.useLayoutEffect = function(g, O) {
    return at.H.useLayoutEffect(g, O);
  }, F.useMemo = function(g, O) {
    return at.H.useMemo(g, O);
  }, F.useOptimistic = function(g, O) {
    return at.H.useOptimistic(g, O);
  }, F.useReducer = function(g, O, G) {
    return at.H.useReducer(g, O, G);
  }, F.useRef = function(g) {
    return at.H.useRef(g);
  }, F.useState = function(g) {
    return at.H.useState(g);
  }, F.useSyncExternalStore = function(g, O, G) {
    return at.H.useSyncExternalStore(
      g,
      O,
      G
    );
  }, F.useTransition = function() {
    return at.H.useTransition();
  }, F.version = "19.3.1", F;
}
var Tm;
function Qs() {
  return Tm || (Tm = 1, qs.exports = ig()), qs.exports;
}
var Vs = { exports: {} }, le = {};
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
  if (zm) return le;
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
  function R(z, h, C) {
    var H = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: E,
      key: H == null ? null : H === M ? M : "" + H,
      children: z,
      containerInfo: h,
      implementation: C
    };
  }
  var D = s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function j(z, h) {
    if (z === "font") return "";
    if (typeof h == "string")
      return h === "use-credentials" ? h : "";
  }
  return le.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, le.browser = function(z) {
    return { $$typeof: _, _reason: z };
  }, le.createPortal = function(z, h) {
    var C = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!h || h.nodeType !== 1 && h.nodeType !== 9 && h.nodeType !== 11)
      throw Error(v(299));
    return R(z, h, null, C);
  }, le.flushSync = function(z) {
    var h = D.T, C = o.p;
    try {
      if (D.T = null, o.p = 2, z) return z();
    } finally {
      D.T = h, o.p = C, o.d.f();
    }
  }, le.preconnect = function(z, h) {
    typeof z == "string" && (h ? (h = h.crossOrigin, h = typeof h == "string" ? h === "use-credentials" ? h : "" : void 0) : h = null, o.d.C(z, h));
  }, le.prefetchDNS = function(z) {
    typeof z == "string" && o.d.D(z);
  }, le.preinit = function(z, h) {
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
  }, le.preinitModule = function(z, h) {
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
  }, le.preload = function(z, h) {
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
  }, le.preloadModule = function(z, h) {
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
  }, le.requestFormReset = function(z) {
    o.d.r(z);
  }, le.unstable_batchedUpdates = function(z, h) {
    return z(h);
  }, le.useFormState = function(z, h, C) {
    return D.H.useFormState(z, h, C);
  }, le.useFormStatus = function() {
    return D.H.useHostTransitionStatus();
  }, le.version = "19.3.1", le;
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
      for (var a = 2; a < arguments.length; a++)
        e += "&args[]=" + encodeURIComponent(arguments[a]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function E(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function _(t) {
    for (var e = t, a = e; a && !a.alternate; )
      e = a, (e.flags & 4098) !== 0 && (t = e.return), a = e.return;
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
  function R(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function D(t) {
    if (_(t) !== t)
      throw Error(o(188));
  }
  function j(t) {
    var e = t.alternate;
    if (!e) {
      if (e = _(t), e === null) throw Error(o(188));
      return e !== t ? null : t;
    }
    for (var a = t, l = e; ; ) {
      var n = a.return;
      if (n === null) break;
      var u = n.alternate;
      if (u === null) {
        if (l = n.return, l !== null) {
          a = l;
          continue;
        }
        break;
      }
      if (n.child === u.child) {
        for (u = n.child; u; ) {
          if (u === a) return D(n), t;
          if (u === l) return D(n), e;
          u = u.sibling;
        }
        throw Error(o(188));
      }
      if (a.return !== l.return) a = n, l = u;
      else {
        for (var i = !1, c = n.child; c; ) {
          if (c === a) {
            i = !0, a = n, l = u;
            break;
          }
          if (c === l) {
            i = !0, l = n, a = u;
            break;
          }
          c = c.sibling;
        }
        if (!i) {
          for (c = u.child; c; ) {
            if (c === a) {
              i = !0, a = u, l = n;
              break;
            }
            if (c === l) {
              i = !0, l = u, a = n;
              break;
            }
            c = c.sibling;
          }
          if (!i) throw Error(o(189));
        }
      }
      if (a.alternate !== l) throw Error(o(190));
    }
    if (a.tag !== 3) throw Error(o(188));
    return a.stateNode.current === a ? t : e;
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
  function h(t, e, a, l, n, u) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && a(t, l, n, u) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && h(
        t.child,
        e,
        a,
        l,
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
    var e = [null, null], a = C(t);
    return a === null || ot(
      e,
      t,
      a.child,
      { foundSelf: !1 }
    ), e;
  }
  function ot(t, e, a, l) {
    for (; a !== null; ) {
      if (a === e) l.foundSelf = !0;
      else if (a.tag === 5 || a.tag === 27 || a.tag === 6) {
        if (l.foundSelf) return t[1] = a, !0;
        t[0] = a;
      } else if ((a.tag !== 22 || a.memoizedState === null) && ot(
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
  var ft = null, Nt = null;
  function ne(t, e, a) {
    return t === a ? !0 : t === e ? (ft = t, !0) : !1;
  }
  function Qt(t, e, a) {
    return t === a ? (Nt = t, !1) : t === e ? (Nt !== null && (ft = t), !0) : !1;
  }
  function jt(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function Dt(t, e, a) {
    for (var l = 0, n = t; n; n = a(n)) l++;
    n = 0;
    for (var u = e; u; u = a(u)) n++;
    for (; 0 < l - n; ) t = a(t), l--;
    for (; 0 < n - l; ) e = a(e), n--;
    for (; l--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = a(t), e = a(e);
    }
    return null;
  }
  var J = Object.assign, at = Symbol.for("react.element"), Ut = Symbol.for("react.transitional.element"), I = Symbol.for("react.portal"), Vt = Symbol.for("react.fragment"), Ot = Symbol.for("react.strict_mode"), pe = Symbol.for("react.profiler"), Z = Symbol.for("react.consumer"), rt = Symbol.for("react.context"), A = Symbol.for("react.forward_ref"), L = Symbol.for("react.suspense"), k = Symbol.for("react.suspense_list"), pt = Symbol.for("react.memo"), mt = Symbol.for("react.lazy"), xe = Symbol.for("react.activity"), ia = Symbol.for("react.legacy_hidden"), Pa = Symbol.for("react.memo_cache_sentinel"), g = Symbol.for("react.view_transition"), O = Symbol.for("react.recoverable"), G = Symbol.iterator;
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
      case k:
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
  var gt = Array.isArray, V = v.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, $ = d.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ca = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Pi = [], _l = -1;
  function ke(t) {
    return { current: t };
  }
  function Ft(t) {
    0 > _l || (t.current = Pi[_l], Pi[_l] = null, _l--);
  }
  function Et(t, e) {
    _l++, Pi[_l] = t.current, t.current = e;
  }
  var Je = ke(null), vn = ke(null), Na = ke(null), du = ke(null);
  function mu(t, e) {
    switch (Et(Na, e), Et(vn, t), Et(Je, null), e.nodeType) {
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
  function Nl() {
    Ft(Je), Ft(vn), Ft(Na);
  }
  function tc(t) {
    var e = t.memoizedState;
    e !== null && (dn._currentValue = e.memoizedState, Et(du, t)), e = Je.current;
    var a = j0(e, t.type);
    e !== a && (Et(vn, t), Et(Je, a));
  }
  function hu(t) {
    vn.current === t && (Ft(Je), Ft(vn)), du.current === t && (Ft(du), dn._currentValue = ca);
  }
  var ec, Js;
  function Ta(t) {
    if (ec === void 0)
      try {
        throw Error();
      } catch (a) {
        var e = a.stack.trim().match(/\n( *(at )?)/);
        ec = e && e[1] || "", Js = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + ec + t + Js;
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
      var u = l.DetermineComponentFrameRoot(), i = u[0], c = u[1];
      if (i && c) {
        var f = i.split(`
`), p = c.split(`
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
                  var w = `
` + f[l].replace(" at new ", " at ");
                  return t.displayName && w.includes("<anonymous>") && (w = w.replace("<anonymous>", t.displayName)), w;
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
  function uh(t, e) {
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
  function $s(t) {
    try {
      var e = "", a = null;
      do
        e += uh(t, a), a = t, t = t.return;
      while (t);
      return e;
    } catch (l) {
      return `
Error generating stack: ` + l.message + `
` + l.stack;
    }
  }
  var nc = Object.prototype.hasOwnProperty, uc = s.unstable_scheduleCallback, ic = s.unstable_cancelCallback, ih = s.unstable_shouldYield, ch = s.unstable_requestPaint, Se = s.unstable_now, rh = s.unstable_getCurrentPriorityLevel, Fs = s.unstable_ImmediatePriority, Ws = s.unstable_UserBlockingPriority, vu = s.unstable_NormalPriority, sh = s.unstable_LowPriority, Is = s.unstable_IdlePriority, oh = s.log, fh = s.unstable_setDisableYieldValue, gn = null, we = null;
  function za(t) {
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
  function pu(t, e, a) {
    var l = t.pendingLanes;
    if (l === 0) return 0;
    var n = 0, u = t.suspendedLanes, i = t.pingedLanes;
    t = t.warmLanes;
    var c = l & 134217727;
    return c !== 0 ? (l = c & ~u, l !== 0 ? n = tl(l) : (i &= c, i !== 0 ? n = tl(i) : a || (a = c & ~t, a !== 0 && (n = tl(a))))) : (c = l & ~u, c !== 0 ? n = tl(c) : i !== 0 ? n = tl(i) : a || (a = l & ~t, a !== 0 && (n = tl(a)))), n === 0 ? 0 : e !== 0 && e !== n && (e & u) === 0 && (u = n & -n, a = e & -e, u >= a || u === 32 && (a & 4194048) !== 0) ? e : n;
  }
  function yn(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function Ps(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var a = t.entangledLanes;
    if (a !== 0)
      for (t = t.entanglements, a &= e; 0 < a; ) {
        var l = 31 - _e(a), n = 1 << l;
        e |= t[l], a &= ~n;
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
    for (var e = [], a = 0; 31 > a; a++) e.push(t);
    return e;
  }
  function bn(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function gh(t, e, a, l, n, u) {
    var i = t.pendingLanes;
    t.pendingLanes = a, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= a, t.entangledLanes &= a, t.errorRecoveryDisabledLanes &= a, t.shellSuspendCounter = 0;
    var c = t.entanglements, f = t.expirationTimes, p = t.hiddenUpdates;
    for (a = i & ~a; 0 < a; ) {
      var w = 31 - _e(a), T = 1 << w;
      c[w] = 0, f[w] = -1;
      var y = p[w];
      if (y !== null)
        for (p[w] = null, w = 0; w < y.length; w++) {
          var S = y[w];
          S !== null && (S.lane &= -536870913);
        }
      a &= ~T;
    }
    l !== 0 && eo(t, l, 0), u !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(i & ~e));
  }
  function eo(t, e, a) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var l = 31 - _e(e);
    t.entangledLanes |= e, t.entanglements[l] = t.entanglements[l] | 1073741824 | a & 261930;
  }
  function ao(t, e) {
    var a = t.entangledLanes |= e;
    for (t = t.entanglements; a; ) {
      var l = 31 - _e(a), n = 1 << l;
      n & e | t[l] & e && (t[l] |= e), a &= ~n;
    }
  }
  function lo(t, e) {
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
  function no() {
    var t = $.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : mm(t.type));
  }
  function uo(t, e) {
    var a = $.p;
    try {
      return $.p = t, e();
    } finally {
      $.p = a;
    }
  }
  var ra = Math.random().toString(36).slice(2), Wt = "__reactFiber$" + ra, me = "__reactProps$" + ra, Tl = "__reactContainer$" + ra, io = "__reactEvents$" + ra, yh = "__reactListeners$" + ra, bh = "__reactHandles$" + ra, co = "__reactResources$" + ra, pn = "__reactMarker$" + ra, xu = "__reactLoad$" + ra;
  function Su(t) {
    delete t[Wt], delete t[me], delete t[yh], delete t[bh];
  }
  function el(t) {
    var e;
    if (e = t[Wt]) return e;
    for (var a = t.parentNode; a; ) {
      if (e = a[Tl] || a[Wt]) {
        if (a = e.alternate, e.child !== null || a !== null && a.child !== null)
          for (t = k0(t); t !== null; ) {
            if (a = t[Wt]) return a;
            t = k0(t);
          }
        return e;
      }
      t = a, a = t.parentNode;
    }
    return null;
  }
  function zl(t) {
    if (t = t[Wt] || t[Tl]) {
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
  function El(t) {
    var e = t[co];
    return e || (e = t[co] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function Kt(t) {
    t[pn] = !0;
  }
  function ro(t) {
    t[xu] = void 0;
  }
  var so = /* @__PURE__ */ new Set(), oo = {};
  function al(t, e) {
    Cl(t, e), Cl(t + "Capture", e);
  }
  function Cl(t, e) {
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
  function wu(t, e, a) {
    if (xh(e))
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
  function _u(t, e, a) {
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
  function sa(t, e, a, l) {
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
  function Sh(t, e, a) {
    var l = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var n = l.get, u = l.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return n.call(this);
        },
        set: function(i) {
          a = "" + i, u.call(this, i);
        }
      }), Object.defineProperty(t, e, {
        enumerable: l.enumerable
      }), {
        getValue: function() {
          return a;
        },
        setValue: function(i) {
          a = "" + i;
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
    var a = e.getValue(), l = "";
    return t && (l = vo(t) ? t.checked ? "true" : "false" : t.value), t = l, t !== a ? (e.setValue(t), !0) : !1;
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
  function fc(t, e, a, l, n, u, i, c) {
    t.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? t.type = i : t.removeAttribute("type"), e != null ? i === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Ne(e)) : t.value !== "" + Ne(e) && (t.value = "" + Ne(e)) : i !== "submit" && i !== "reset" || t.removeAttribute("value"), e != null ? i === "number" && t.value == e ? dc(t, Ne(t.value)) : dc(t, Ne(e)) : a != null ? dc(t, Ne(a)) : l != null && t.removeAttribute("value"), n == null && u != null && (t.defaultChecked = !!u), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? t.name = "" + Ne(c) : t.removeAttribute("name");
  }
  function yo(t, e, a, l, n, u, i, c) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), e != null || a != null) {
      if (!(u !== "submit" && u !== "reset" || e != null)) {
        oc(t);
        return;
      }
      a = a != null ? "" + Ne(a) : "", e = e != null ? "" + Ne(e) : a, c || e === t.value || (t.value = e), t.defaultValue = e;
    }
    l = l ?? n, l = typeof l != "function" && typeof l != "symbol" && !!l, t.checked = c ? t.checked : !!l, t.defaultChecked = !!l, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.name = i), oc(t);
  }
  function dc(t, e) {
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
      for (a = "" + Ne(a), e = null, n = 0; n < t.length; n++) {
        if (t[n].value === a) {
          t[n].selected = !0, l && (t[n].defaultSelected = !0);
          return;
        }
        e !== null || t[n].disabled || (e = t[n]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function bo(t, e, a) {
    if (e != null && (e = "" + Ne(e), e !== t.value && (t.value = e), a == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = a != null ? "" + Ne(a) : "";
  }
  function po(t, e, a, l) {
    if (e == null) {
      if (l != null) {
        if (a != null) throw Error(o(92));
        if (gt(l)) {
          if (1 < l.length) throw Error(o(93));
          l = l[0];
        }
        a = l;
      }
      a == null && (a = ""), e = a;
    }
    a = Ne(e), t.defaultValue = a, l = t.textContent, l === a && l !== "" && l !== null && (t.value = l), oc(t);
  }
  function jl(t, e) {
    if (e) {
      var a = t.firstChild;
      if (a && a === t.lastChild && a.nodeType === 3) {
        a.nodeValue = e;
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
  function xo(t, e, a) {
    var l = e.indexOf("--") === 0;
    a == null || typeof a == "boolean" || a === "" ? l ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : l ? t.setProperty(e, a) : typeof a != "number" || a === 0 || _h.has(e) ? e === "float" ? t.cssFloat = a : t[e] = ("" + a).trim() : t[e] = a + "px";
  }
  function So(t, e, a) {
    if (e != null && typeof e != "object")
      throw Error(o(62));
    if (t = t.style, a != null) {
      for (var l in a)
        !a.hasOwnProperty(l) || e != null && e.hasOwnProperty(l) || (l.indexOf("--") === 0 ? t.setProperty(l, "") : l === "float" ? t.cssFloat = "" : t[l] = "", vt = !0);
      for (var n in e)
        l = e[n], e.hasOwnProperty(n) && a[n] !== l && (xo(t, n, l), vt = !0);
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
  var Ol = null, Ml = null;
  function wo(t) {
    var e = zl(t);
    if (e && (t = e.stateNode)) {
      var a = t[me] || null;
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
                var n = l[me] || null;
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
              l = a[e], l.form === t.form && go(l);
          }
          break t;
        case "textarea":
          bo(t, a.value, a.defaultValue);
          break t;
        case "select":
          e = a.value, e != null && Al(t, !!a.multiple, e, !1);
      }
    }
  }
  var gc = !1;
  function _o(t, e, a) {
    if (gc) return t(e, a);
    gc = !0;
    try {
      var l = t(e);
      return l;
    } finally {
      if (gc = !1, (Ol !== null || Ml !== null) && (Ni(), Ol && (e = Ol, t = Ml, Ml = Ol = null, wo(e), t)))
        for (e = 0; e < t.length; e++) wo(t[e]);
    }
  }
  function Sn(t, e) {
    var a = t.stateNode;
    if (a === null) return null;
    var l = a[me] || null;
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
  var oa = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), yc = !1;
  if (oa)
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
  var Ea = null, bc = null, Tu = null;
  function No() {
    if (Tu) return Tu;
    var t, e = bc, a = e.length, l, n = "value" in Ea ? Ea.value : Ea.textContent, u = n.length;
    for (t = 0; t < a && e[t] === n[t]; t++) ;
    var i = a - t;
    for (l = 1; l <= i && e[a - l] === n[u - l]; l++) ;
    return Tu = n.slice(t, 1 < l ? 1 - l : void 0);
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
    function e(a, l, n, u, i) {
      this._reactName = a, this._targetInst = n, this.type = l, this.nativeEvent = u, this.target = i, this.currentTarget = null;
      for (var c in t)
        t.hasOwnProperty(c) && (a = t[c], this[c] = a ? a(u) : u[c]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Eu : To, this.isPropagationStopped = To, this;
    }
    return J(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var a = this.nativeEvent;
        a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = Eu);
      },
      stopPropagation: function() {
        var a = this.nativeEvent;
        a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = Eu);
      },
      persist: function() {
      },
      isPersistent: Eu
    }), e;
  }
  var Ca = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Cu = ie(Ca), _n = J({}, Ca, { view: 0, detail: 0 }), zh = ie(_n), pc, xc, Nn, Au = J({}, _n, {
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
  }), zo = ie(Au), Eh = J({}, Au, { dataTransfer: 0 }), Ch = ie(Eh), Ah = J({}, _n, { relatedTarget: 0 }), Sc = ie(Ah), jh = J({}, Ca, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Oh = ie(jh), Mh = J({}, Ca, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), Dh = ie(Mh), Rh = J({}, Ca, { data: 0 }), Eo = ie(Rh), Uh = {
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
  }), Co = ie(Lh), Gh = J({}, Ca, { submitter: 0 }), Xh = ie(Gh), Qh = J({}, _n, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: wc
  }), Zh = ie(Qh), Kh = J({}, Ca, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), kh = ie(Kh), Jh = J({}, Au, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), $h = ie(Jh), Fh = J({}, Ca, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Wh = ie(Fh), Ih = [9, 13, 27, 32], _c = oa && "CompositionEvent" in window, Tn = null;
  oa && "documentMode" in document && (Tn = document.documentMode);
  var Ph = oa && "TextEvent" in window && !Tn, Ao = oa && (!_c || Tn && 8 < Tn && 11 >= Tn), jo = " ", Oo = !1;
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
  var Dl = !1;
  function tv(t, e) {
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
  function ev(t, e) {
    if (Dl)
      return t === "compositionend" || !_c && Mo(t, e) ? (t = No(), Tu = bc = Ea = null, Dl = !1, t) : null;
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
  var av = {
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
    return e === "input" ? !!av[t.type] : e === "textarea";
  }
  function Uo(t, e, a, l) {
    Ol ? Ml ? Ml.push(l) : Ml = [l] : Ol = l, e = ji(e, "onChange"), 0 < e.length && (a = new Cu(
      "onChange",
      "change",
      null,
      a,
      l
    ), t.push({ event: a, listeners: e }));
  }
  var zn = null, En = null;
  function lv(t) {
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
  if (oa) {
    var Nc;
    if (oa) {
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
      ), _o(lv, e);
    }
  }
  function nv(t, e, a) {
    t === "focusin" ? (Vo(), zn = e, En = a, zn.attachEvent("onpropertychange", Yo)) : t === "focusout" && Vo();
  }
  function uv(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return ju(En);
  }
  function iv(t, e) {
    if (t === "click") return ju(e);
  }
  function cv(t, e) {
    if (t === "input" || t === "change")
      return ju(e);
  }
  function rv(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var Te = typeof Object.is == "function" ? Object.is : rv;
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
  function Lo(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Go(t, e) {
    var a = Lo(t);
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
      a = Lo(a);
    }
  }
  function Xo(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Xo(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function Qo(t) {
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
  var sv = oa && "documentMode" in document && 11 >= document.documentMode, Rl = null, Cc = null, An = null, Ac = !1;
  function Zo(t, e, a) {
    var l = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    Ac || Rl == null || Rl !== zc(l) || (l = Rl, "selectionStart" in l && Ec(l) ? l = { start: l.selectionStart, end: l.selectionEnd } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
      anchorNode: l.anchorNode,
      anchorOffset: l.anchorOffset,
      focusNode: l.focusNode,
      focusOffset: l.focusOffset
    }), An && Cn(An, l) || (An = l, l = ji(Cc, "onSelect"), 0 < l.length && (e = new Cu(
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
  var Ul = {
    animationend: ll("Animation", "AnimationEnd"),
    animationiteration: ll("Animation", "AnimationIteration"),
    animationstart: ll("Animation", "AnimationStart"),
    transitionrun: ll("Transition", "TransitionRun"),
    transitionstart: ll("Transition", "TransitionStart"),
    transitioncancel: ll("Transition", "TransitionCancel"),
    transitionend: ll("Transition", "TransitionEnd")
  }, jc = {}, Ko = {};
  oa && (Ko = document.createElement("div").style, "AnimationEvent" in window || (delete Ul.animationend.animation, delete Ul.animationiteration.animation, delete Ul.animationstart.animation), "TransitionEvent" in window || delete Ul.transitionend.transition);
  function nl(t) {
    if (jc[t]) return jc[t];
    if (!Ul[t]) return t;
    var e = Ul[t], a;
    for (a in e)
      if (e.hasOwnProperty(a) && a in Ko)
        return jc[t] = e[a];
    return t;
  }
  var ko = nl("animationend"), Jo = nl("animationiteration"), $o = nl("animationstart"), ov = nl("transitionrun"), fv = nl("transitionstart"), dv = nl("transitioncancel"), Fo = nl("transitionend"), Wo = /* @__PURE__ */ new Map(), Oc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Oc.push("scrollEnd");
  function Le(t, e) {
    Wo.set(t, e), al(e, [t]);
  }
  var mv = 0;
  function fa(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Ze.identifierPrefix;
    var a = mv++;
    return t = "_" + t + "t_" + a.toString(32) + "_", e.autoName = t;
  }
  function Io(t) {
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
  function da(t, e) {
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
  }, De = [], Hl = 0, Mc = 0;
  function Mu() {
    for (var t = Hl, e = Mc = Hl = 0; e < t; ) {
      var a = De[e];
      De[e++] = null;
      var l = De[e];
      De[e++] = null;
      var n = De[e];
      De[e++] = null;
      var u = De[e];
      if (De[e++] = null, l !== null && n !== null) {
        var i = l.pending;
        i === null ? n.next = n : (n.next = i.next, i.next = n), l.pending = n;
      }
      u !== 0 && Po(a, n, u);
    }
  }
  function Du(t, e, a, l) {
    De[Hl++] = t, De[Hl++] = e, De[Hl++] = a, De[Hl++] = l, Mc |= l, t.lanes |= l, t = t.alternate, t !== null && (t.lanes |= l);
  }
  function Dc(t, e, a, l) {
    return Du(t, e, a, l), Ru(t);
  }
  function ul(t, e) {
    return Du(t, null, null, e), Ru(t);
  }
  function Po(t, e, a) {
    t.lanes |= a;
    var l = t.alternate;
    l !== null && (l.lanes |= a);
    for (var n = !1, u = t.return; u !== null; )
      u.childLanes |= a, l = u.alternate, l !== null && (l.childLanes |= a), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (n = !0)), t = u, u = u.return;
    return t.tag === 3 ? (u = t.stateNode, n && e !== null && (n = 31 - _e(a), t = u.hiddenUpdates, l = t[n], l === null ? t[n] = [e] : l.push(e), e.lane = a | 536870912), u) : null;
  }
  function Ru(t) {
    if (50 < Wn)
      throw Wn = 0, _i = null, Error(o(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Bl = {};
  function hv(t, e, a, l) {
    this.tag = t, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function he(t, e, a, l) {
    return new hv(t, e, a, l);
  }
  function Rc(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function ma(t, e) {
    var a = t.alternate;
    return a === null ? (a = he(
      t.tag,
      e,
      t.key,
      t.mode
    ), a.elementType = t.elementType, a.type = t.type, a.stateNode = t.stateNode, a.alternate = t, t.alternate = a) : (a.pendingProps = e, a.type = t.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = t.flags & 1206910976, a.childLanes = t.childLanes, a.lanes = t.lanes, a.child = t.child, a.memoizedProps = t.memoizedProps, a.memoizedState = t.memoizedState, a.updateQueue = t.updateQueue, e = t.dependencies, a.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, a.sibling = t.sibling, a.index = t.index, a.ref = t.ref, a.refCleanup = t.refCleanup, a;
  }
  function tf(t, e) {
    t.flags &= 1206910978;
    var a = t.alternate;
    return a === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = a.childLanes, t.lanes = a.lanes, t.child = a.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = a.memoizedProps, t.memoizedState = a.memoizedState, t.updateQueue = a.updateQueue, t.type = a.type, e = a.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function Uu(t, e, a, l, n, u) {
    var i = 0;
    if (l = t, typeof l == "function") Rc(l) && (i = 1);
    else if (typeof l == "string")
      i = G1(
        t,
        a,
        Je.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (l) {
        case xe:
          return t = he(31, a, e, n), t.elementType = xe, t.lanes = u, t;
        case Vt:
          return il(a.children, n, u, e);
        case Ot:
          i = 8, n |= 24;
          break;
        case pe:
          return t = he(12, a, e, n | 2), t.elementType = pe, t.lanes = u, t;
        case L:
          return t = he(13, a, e, n), t.elementType = L, t.lanes = u, t;
        case k:
          return t = he(19, a, e, n), t.elementType = k, t.lanes = u, t;
        case ia:
        case g:
          return t = n | 32, t = he(30, a, e, t), t.elementType = g, t.lanes = u, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof l == "object" && l !== null)
            switch (l.$$typeof) {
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
                i = 16, l = null;
                break t;
            }
          i = 29, a = Error(
            o(130, t === null ? "null" : typeof t, "")
          ), l = null;
      }
    return e = he(i, a, e, n), e.elementType = t, e.type = l, e.lanes = u, e;
  }
  function il(t, e, a, l) {
    return t = he(7, t, l, e), t.lanes = a, t;
  }
  function Uc(t, e, a) {
    return t = he(6, t, null, e), t.lanes = a, t;
  }
  function ef(t) {
    var e = he(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function Hc(t, e, a) {
    return e = he(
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
  var af = /* @__PURE__ */ new WeakMap();
  function Re(t, e) {
    if (typeof t == "object" && t !== null) {
      var a = af.get(t);
      return a !== void 0 ? a : (e = {
        value: t,
        source: e,
        stack: $s(e)
      }, af.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: $s(e)
    };
  }
  var ql = [], Vl = 0, Hu = null, jn = 0, Ue = [], He = 0, Aa = null, Fe = 1, We = "";
  function ha(t, e) {
    ql[Vl++] = jn, ql[Vl++] = Hu, Hu = t, jn = e;
  }
  function lf(t, e, a) {
    Ue[He++] = Fe, Ue[He++] = We, Ue[He++] = Aa, Aa = t;
    var l = Fe;
    t = We;
    var n = 32 - _e(l) - 1;
    l &= ~(1 << n), a += 1;
    var u = 32 - _e(e) + n;
    if (30 < u) {
      var i = n - n % 5;
      u = (l & (1 << i) - 1).toString(32), l >>= i, n -= i, Fe = 1 << 32 - _e(e) + n | a << n | l, We = u + t;
    } else
      Fe = 1 << u | a << n | l, We = t;
  }
  function Bu(t) {
    t.return !== null && (ha(t, 1), lf(t, 1, 0));
  }
  function Bc(t) {
    for (; t === Hu; )
      Hu = ql[--Vl], ql[Vl] = null, jn = ql[--Vl], ql[Vl] = null;
    for (; t === Aa; )
      Aa = Ue[--He], Ue[He] = null, We = Ue[--He], Ue[He] = null, Fe = Ue[--He], Ue[He] = null;
  }
  function nf(t, e) {
    Ue[He++] = Fe, Ue[He++] = We, Ue[He++] = Aa, Fe = e.id, We = e.overflow, Aa = t;
  }
  var kt = null, Ct = null, lt = !1, ja = null, Be = !1, qc = Error(o(519));
  function Oa(t) {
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
    var e = t.stateNode, a = t.type, l = t.memoizedProps;
    switch (e[Wt] = t, e[me] = l, a) {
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
        for (a = 0; a < Pn.length; a++)
          ut(Pn[a], e);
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
        ut("invalid", e);
        break;
      case "textarea":
        ut("invalid", e), po(e, l.value, l.defaultValue, l.children);
    }
    a = l.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || e.textContent === "" + a || l.suppressHydrationWarning === !0 || E0(e.textContent, a) ? (l.popover != null && (ut("beforetoggle", e), ut("toggle", e)), l.onScroll != null && ut("scroll", e), l.onScrollEnd != null && ut("scrollend", e), l.onClick != null && (e.onclick = $e), e = !0) : e = !1, e || Oa(t, !0);
  }
  function qu(t) {
    for (kt = t.return; kt; )
      switch (kt.tag) {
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
          kt = kt.return;
      }
  }
  function Yl(t) {
    if (t !== kt) return !1;
    if (!lt) return qu(t), lt = !0, !1;
    var e = t.tag, a;
    if ((a = e !== 3 && e !== 27) && ((a = e === 5) && (a = t.type, a = !(a !== "form" && a !== "button") || hs(t.type, t.memoizedProps)), a = !a), a && Ct && Oa(t), qu(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      Ct = K0(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(317));
      Ct = K0(t);
    } else
      e === 27 ? (e = Ct, ka(t.type) ? (t = _s, _s = null, Ct = t) : Ct = e) : Ct = kt ? Ve(t.stateNode.nextSibling) : null;
    return !0;
  }
  function cl() {
    Ct = kt = null, lt = !1;
  }
  function Vc() {
    var t = ja;
    return t !== null && (ye === null ? ye = t : ye.push.apply(
      ye,
      t
    ), ja = null), t;
  }
  function On(t) {
    ja === null ? ja = [t] : ja.push(t);
  }
  var Yc = ke(null), rl = null, va = null;
  function Ma(t, e, a) {
    Et(Yc, e._currentValue), e._currentValue = a;
  }
  function ga(t) {
    t._currentValue = Yc.current, Ft(Yc);
  }
  function Vu(t, e, a) {
    for (; t !== null; ) {
      var l = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, l !== null && (l.childLanes |= e)) : l !== null && (l.childLanes & e) !== e && (l.childLanes |= e), t === a) break;
      t = t.return;
    }
  }
  function Lc(t, e, a, l) {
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
              u.lanes |= a, c = u.alternate, c !== null && (c.lanes |= a), Vu(
                u.return,
                a,
                t
              ), l || (i = null);
              break t;
            }
          u = c.next;
        }
      } else if (n.tag === 18) {
        if (i = n.return, i === null) throw Error(o(341));
        i.lanes |= a, u = i.alternate, u !== null && (u.lanes |= a), Vu(i, a, t), i = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= a, i = n.alternate, i !== null && (i.lanes |= a), Vu(
          n.return,
          a,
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
  function sl(t, e, a, l) {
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
      a,
      l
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
  function ol(t) {
    rl = t, va = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function It(t) {
    return cf(rl, t);
  }
  function Lu(t, e) {
    return rl === null && ol(t), cf(t, e);
  }
  function cf(t, e) {
    var a = e._currentValue;
    if (e = { context: e, memoizedValue: a, next: null }, va === null) {
      if (t === null) throw Error(o(308));
      va = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else va = va.next = e;
    return a;
  }
  var vv = typeof AbortController < "u" ? AbortController : function() {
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
  }, gv = s.unstable_scheduleCallback, yv = s.unstable_NormalPriority, Yt = {
    $$typeof: rt,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Gc() {
    return {
      controller: new vv(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Mn(t) {
    t.refCount--, t.refCount === 0 && gv(yv, function() {
      t.controller.abort();
    });
  }
  function rf(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var a = t.transitionTypes;
      for (a === null && (a = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var l = e[t];
        a.indexOf(l) === -1 && a.push(l);
      }
    }
  }
  var Dn = null;
  function bv(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Rn = null, Xc = 0, fl = 0, Ll = null;
  function pv(t, e) {
    if (Rn === null) {
      var a = Rn = [];
      Xc = 0, fl = us(), Ll = {
        status: "pending",
        value: void 0,
        then: function(l) {
          a.push(l);
        }
      };
    }
    return Xc++, e.then(sf, sf), e;
  }
  function sf() {
    if (--Xc === 0 && (Dn = null, Rn !== null)) {
      Ll !== null && (Ll.status = "fulfilled");
      var t = Rn;
      Rn = null, fl = 0, Ll = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function xv(t, e) {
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
  var of = V.S;
  V.S = function(t, e) {
    if (a0 = Se(), typeof e == "object" && e !== null && typeof e.then == "function" && pv(t, e), Dn !== null)
      for (var a = un; a !== null; )
        rf(a, Dn), a = a.next;
    if (a = t.types, a !== null) {
      for (var l = un; l !== null; )
        rf(l, a), l = l.next;
      if (fl !== 0) {
        l = Dn, l === null && (l = Dn = []);
        for (var n = 0; n < a.length; n++) {
          var u = a[n];
          l.indexOf(u) === -1 && l.push(u);
        }
      }
    }
    of !== null && of(t, e);
  };
  var dl = ke(null);
  function Qc() {
    var t = dl.current;
    return t !== null ? t : Tt.pooledCache;
  }
  function Gu(t, e) {
    e === null ? Et(dl, dl.current) : Et(dl, e.pool);
  }
  function ff() {
    var t = Qc();
    return t === null ? null : { parent: Yt._currentValue, pool: t };
  }
  var Gl = Error(o(460)), Zc = Error(o(474)), Xu = Error(o(542)), Qu = { then: function() {
  } };
  function df(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function mf(t, e, a) {
    switch (a = t[a], a === void 0 ? t.push(e) : a !== e && (e.then($e, $e), e = a), e.status) {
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
  function hf() {
    if (hl === null) throw Error(o(459));
    var t = hl;
    return hl = null, t;
  }
  function vf(t) {
    if (t === Gl || t === Xu)
      throw Error(o(483));
  }
  var Xl = null, Un = 0;
  function Zu(t) {
    var e = Un;
    return Un += 1, Xl === null && (Xl = []), mf(Xl, t, e);
  }
  function Da(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function Ku(t, e) {
    throw e.$$typeof === at ? Error(o(525)) : (t = Object.prototype.toString.call(e), Error(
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
    function a(b, m) {
      if (!t) return null;
      for (; m !== null; )
        e(b, m), m = m.sibling;
      return null;
    }
    function l(b) {
      for (var m = /* @__PURE__ */ new Map(); b !== null; )
        b.key === null ? m.set(b.index, b) : m.set(b.key, b), b = b.sibling;
      return m;
    }
    function n(b, m) {
      return b = ma(b, m), b.index = 0, b.sibling = null, b;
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
      ), Da(b, x), b) : m !== null && (m.elementType === B || typeof B == "object" && B !== null && B.$$typeof === mt && ml(B) === m.type) ? (m = n(m, x.props), Da(m, x), m.return = b, m) : (m = Uu(
        x.type,
        x.key,
        x.props,
        null,
        b.mode,
        N
      ), Da(m, x), m.return = b, m);
    }
    function p(b, m, x, N) {
      return m === null || m.tag !== 4 || m.stateNode.containerInfo !== x.containerInfo || m.stateNode.implementation !== x.implementation ? (m = Hc(x, b.mode, N), m.return = b, m) : (m = n(m, x.children || []), m.return = b, m);
    }
    function w(b, m, x, N, B) {
      return m === null || m.tag !== 7 ? (m = il(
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
            ), Da(x, m), x.return = b, x;
          case I:
            return m = Hc(
              m,
              b.mode,
              x
            ), m.return = b, m;
          case mt:
            return m = ml(m), T(b, m, x);
        }
        if (gt(m) || X(m))
          return m = il(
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
        Ku(b, m);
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
            return x = ml(x), y(b, m, x, N);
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
        Ku(b, x);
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
            return N = ml(N), S(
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
        Ku(m, N);
      }
      return null;
    }
    function U(b, m, x, N) {
      for (var B = null, ct = null, Y = m, K = m = 0, Xt = null; Y !== null && K < x.length; K++) {
        Y.index > K ? (Xt = Y, Y = null) : Xt = Y.sibling;
        var st = y(
          b,
          Y,
          x[K],
          N
        );
        if (st === null) {
          Y === null && (Y = Xt);
          break;
        }
        t && Y && st.alternate === null && e(b, Y), m = u(st, m, K), ct === null ? B = st : ct.sibling = st, ct = st, Y = Xt;
      }
      if (K === x.length)
        return a(b, Y), lt && ha(b, K), B;
      if (Y === null) {
        for (; K < x.length; K++)
          Y = T(b, x[K], N), Y !== null && (m = u(
            Y,
            m,
            K
          ), ct === null ? B = Y : ct.sibling = Y, ct = Y);
        return lt && ha(b, K), B;
      }
      for (Y = l(Y); K < x.length; K++)
        Xt = S(
          Y,
          b,
          K,
          x[K],
          N
        ), Xt !== null && (t && (st = Xt.alternate, st !== null && Y.delete(st.key === null ? K : st.key)), m = u(
          Xt,
          m,
          K
        ), ct === null ? B = Xt : ct.sibling = Xt, ct = Xt);
      return t && Y.forEach(function(Ia) {
        return e(b, Ia);
      }), lt && ha(b, K), B;
    }
    function q(b, m, x, N) {
      if (x == null) throw Error(o(151));
      for (var B = null, ct = null, Y = m, K = m = 0, Xt = null, st = x.next(); Y !== null && !st.done; K++, st = x.next()) {
        Y.index > K ? (Xt = Y, Y = null) : Xt = Y.sibling;
        var Ia = y(b, Y, st.value, N);
        if (Ia === null) {
          Y === null && (Y = Xt);
          break;
        }
        t && Y && Ia.alternate === null && e(b, Y), m = u(Ia, m, K), ct === null ? B = Ia : ct.sibling = Ia, ct = Ia, Y = Xt;
      }
      if (st.done)
        return a(b, Y), lt && ha(b, K), B;
      if (Y === null) {
        for (; !st.done; K++, st = x.next())
          st = T(b, st.value, N), st !== null && (m = u(st, m, K), ct === null ? B = st : ct.sibling = st, ct = st);
        return lt && ha(b, K), B;
      }
      for (Y = l(Y); !st.done; K++, st = x.next())
        st = S(Y, b, K, st.value, N), st !== null && (t && (Xt = st.alternate, Xt !== null && Y.delete(
          Xt.key === null ? K : Xt.key
        )), m = u(st, m, K), ct === null ? B = st : ct.sibling = st, ct = st);
      return t && Y.forEach(function(tg) {
        return e(b, tg);
      }), lt && ha(b, K), B;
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
                      a(
                        b,
                        m.sibling
                      ), N = n(
                        m,
                        x.props.children
                      ), Da(N, x), N.return = b, b = N;
                      break t;
                    }
                  } else if (m.elementType === B || typeof B == "object" && B !== null && B.$$typeof === mt && ml(B) === m.type) {
                    a(
                      b,
                      m.sibling
                    ), N = n(m, x.props), Da(N, x), N.return = b, b = N;
                    break t;
                  }
                  a(b, m);
                  break;
                } else e(b, m);
                m = m.sibling;
              }
              x.type === Vt ? (N = il(
                x.props.children,
                b.mode,
                N,
                x.key
              ), Da(N, x), N.return = b, b = N) : (N = Uu(
                x.type,
                x.key,
                x.props,
                null,
                b.mode,
                N
              ), Da(N, x), N.return = b, b = N);
            }
            return i(b);
          case I:
            t: {
              for (B = x.key; m !== null; ) {
                if (m.key === B)
                  if (m.tag === 4 && m.stateNode.containerInfo === x.containerInfo && m.stateNode.implementation === x.implementation) {
                    a(
                      b,
                      m.sibling
                    ), N = n(m, x.children || []), N.return = b, b = N;
                    break t;
                  } else {
                    a(b, m);
                    break;
                  }
                else e(b, m);
                m = m.sibling;
              }
              N = Hc(x, b.mode, N), N.return = b, b = N;
            }
            return i(b);
          case mt:
            return x = ml(x), et(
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
        Ku(b, x);
      }
      return typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint" ? (x = "" + x, m !== null && m.tag === 6 ? (a(b, m.sibling), N = n(m, x), N.return = b, b = N) : (a(b, m), N = Uc(x, b.mode, N), N.return = b, b = N), i(b)) : a(b, m);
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
        return Xl = null, B;
      } catch (Y) {
        if (Y === Gl || Y === Xu) throw Y;
        var ct = he(29, Y, null, b.mode);
        return ct.lanes = N, ct.return = b, ct;
      } finally {
      }
    };
  }
  var vl = gf(!0), yf = gf(!1), Ra = !1;
  function Kc(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function kc(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function Ua(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Ha(t, e, a) {
    var l = t.updateQueue;
    if (l === null) return null;
    if (l = l.shared, (yt & 2) !== 0) {
      var n = l.pending;
      return n === null ? e.next = e : (e.next = n.next, n.next = e), l.pending = e, e = Ru(t), Po(t, null, a), e;
    }
    return Du(t, l, e, a), Ru(t);
  }
  function Hn(t, e, a) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (a & 4194048) !== 0)) {
      var l = e.lanes;
      l &= t.pendingLanes, a |= l, e.lanes = a, ao(t, a);
    }
  }
  function Jc(t, e) {
    var a = t.updateQueue, l = t.alternate;
    if (l !== null && (l = l.updateQueue, a === l)) {
      var n = null, u = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var i = {
            lane: a.lane,
            tag: a.tag,
            payload: a.payload,
            callback: null,
            next: null
          };
          u === null ? n = u = i : u = u.next = i, a = a.next;
        } while (a !== null);
        u === null ? n = u = e : u = u.next = e;
      } else n = u = e;
      a = {
        baseState: l.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: u,
        shared: l.shared,
        callbacks: l.callbacks
      }, t.updateQueue = a;
      return;
    }
    t = a.lastBaseUpdate, t === null ? a.firstBaseUpdate = e : t.next = e, a.lastBaseUpdate = e;
  }
  var $c = !1;
  function Bn() {
    if ($c) {
      var t = Ll;
      if (t !== null) throw t;
    }
  }
  function qn(t, e, a, l) {
    $c = !1;
    var n = t.updateQueue;
    Ra = !1;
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
        if (S ? (it & y) === y : (l & y) === y) {
          y !== 0 && y === fl && ($c = !0), w !== null && (w = w.next = {
            lane: 0,
            tag: c.tag,
            payload: c.payload,
            callback: null,
            next: null
          });
          t: {
            var U = t, q = c;
            y = e;
            var et = a;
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
                Ra = !0;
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
      w === null && (f = T), n.baseState = f, n.firstBaseUpdate = p, n.lastBaseUpdate = w, u === null && (n.shared.lanes = 0), Xa |= i, t.lanes = i, t.memoizedState = T;
    }
  }
  function bf(t, e) {
    if (typeof t != "function")
      throw Error(o(191, t));
    t.call(e);
  }
  function pf(t, e) {
    var a = t.callbacks;
    if (a !== null)
      for (t.callbacks = null, t = 0; t < a.length; t++)
        bf(a[t], e);
  }
  var Ba = ke(null), ku = ke(0);
  function xf(t, e) {
    t = Sa, Et(ku, t), Et(Ba, e), Sa = t | e.baseLanes;
  }
  function Fc() {
    Et(ku, Sa), Et(Ba, Ba.current);
  }
  function Wc() {
    Sa = ku.current, Ft(Ba), Ft(ku);
  }
  var Pt = ke(null), ue = null;
  function qa(t) {
    var e = t.alternate;
    Et(te, te.current & 1), Et(Pt, t), ue === null && (e === null || Ba.current !== null || e.memoizedState !== null) && (ue = t);
  }
  function Ic(t) {
    Et(te, te.current), Et(Pt, t), ue === null && (ue = t);
  }
  function Sf(t) {
    t.tag === 22 ? (Et(te, te.current), Et(Pt, t), ue === null && (ue = t)) : Va();
  }
  function Va() {
    Et(te, te.current), Et(Pt, Pt.current);
  }
  function ze(t) {
    Ft(Pt), ue === t && (ue = null), Ft(te);
  }
  var te = ke(0);
  function Vn(t, e) {
    Et(Pt, Pt.current), Et(te, e);
  }
  function Pc(t) {
    Ft(te), Ft(Pt), ue === t && (ue = null);
  }
  function Ju(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var a = e.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || Ss(a) || ws(a)))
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
  var ya = 0, tt = null, _t = null, Lt = null, $u = !1, Ql = !1, gl = !1, Fu = 0, Yn = 0, Zl = null, Sv = 0;
  function Ht() {
    throw Error(o(321));
  }
  function tr(t, e) {
    if (e === null) return !1;
    for (var a = 0; a < e.length && a < t.length; a++)
      if (!Te(t[a], e[a])) return !1;
    return !0;
  }
  function er(t, e, a, l, n, u) {
    return ya = u, tt = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, V.H = t === null || t.memoizedState === null ? nd : ud, gl = !1, u = a(l, n), gl = !1, Ql && (u = _f(
      e,
      a,
      l,
      n
    )), wf(t), u;
  }
  function wf(t) {
    V.H = li;
    var e = _t !== null && _t.next !== null;
    if (ya = 0, Lt = _t = tt = null, $u = !1, Yn = 0, Zl = null, e) throw Error(o(300));
    t === null || Gt || (t = t.dependencies, t !== null && Yu(t) && (Gt = !0));
  }
  function _f(t, e, a, l) {
    tt = t;
    var n = 0;
    do {
      if (Ql && (Zl = null), Yn = 0, Ql = !1, 25 <= n) throw Error(o(301));
      if (n += 1, Lt = _t = null, t.updateQueue != null) {
        var u = t.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      V.H = Av, u = e(a, l);
    } while (Ql);
    return u;
  }
  function wv() {
    var t = V.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Ln(e) : e, t = t.useState()[0], (_t !== null ? _t.memoizedState : null) !== t && (tt.flags |= 1024), e;
  }
  function ar() {
    var t = Fu !== 0;
    return Fu = 0, t;
  }
  function lr(t, e, a) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~a;
  }
  function nr(t) {
    if ($u) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      $u = !1;
    }
    ya = 0, Lt = _t = tt = null, Ql = !1, Yn = Fu = 0, Zl = null;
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
    if (_t === null) {
      var t = tt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = _t.next;
    var e = Lt === null ? tt.memoizedState : Lt.next;
    if (e !== null)
      Lt = e, _t = t;
    else {
      if (t === null)
        throw tt.alternate === null ? Error(o(467)) : Error(o(310));
      _t = t, t = {
        memoizedState: _t.memoizedState,
        baseState: _t.baseState,
        baseQueue: _t.baseQueue,
        queue: _t.queue,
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
    return Yn += 1, Zl === null && (Zl = []), t = mf(Zl, t, e), e = tt, (Lt === null ? e.memoizedState : Lt.next) === null && (e = e.alternate, V.H = e === null || e.memoizedState === null ? nd : ud), t;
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
    var e = null, a = tt.updateQueue;
    if (a !== null && (e = a.memoCache), e == null) {
      var l = tt.alternate;
      l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (e = {
        data: l.data.map(function(n) {
          return n.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), a === null && (a = Wu(), tt.updateQueue = a), a.memoCache = e, a = e.data[e.index], a === void 0)
      for (a = e.data[e.index] = Array(t), l = 0; l < t; l++)
        a[l] = Pa;
    return e.index++, a;
  }
  function ba(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Pu(t) {
    var e = qt();
    return ir(e, _t, t);
  }
  function ir(t, e, a) {
    var l = t.queue;
    if (l === null) throw Error(o(311));
    l.lastRenderedReducer = a;
    var n = t.baseQueue, u = l.pending;
    if (u !== null) {
      if (n !== null) {
        var i = n.next;
        n.next = u.next, u.next = i;
      }
      e.baseQueue = n = u, l.pending = null;
    }
    if (u = t.baseState, n === null) t.memoizedState = u;
    else {
      e = n.next;
      var c = i = null, f = null, p = e, w = !1;
      do {
        var T = p.lane & -536870913;
        if (T !== p.lane ? (it & T) === T : (ya & T) === T) {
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
            }), T === fl && (w = !0);
          else if ((ya & y) === y) {
            p = p.next, y === fl && (w = !0);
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
            }, f === null ? (c = f = T, i = u) : f = f.next = T, tt.lanes |= y, Xa |= y;
          T = p.action, gl && a(u, T), u = p.hasEagerState ? p.eagerState : a(u, T);
        } else
          y = {
            lane: T,
            revertLane: p.revertLane,
            gesture: p.gesture,
            action: p.action,
            hasEagerState: p.hasEagerState,
            eagerState: p.eagerState,
            next: null
          }, f === null ? (c = f = y, i = u) : f = f.next = y, tt.lanes |= T, Xa |= T;
        p = p.next;
      } while (p !== null && p !== e);
      if (f === null ? i = u : f.next = c, !Te(u, t.memoizedState) && (Gt = !0, w && (a = Ll, a !== null)))
        throw a;
      t.memoizedState = u, t.baseState = i, t.baseQueue = f, l.lastRenderedState = u;
    }
    return n === null && (l.lanes = 0), [t.memoizedState, l.dispatch];
  }
  function cr(t) {
    var e = qt(), a = e.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = t;
    var l = a.dispatch, n = a.pending, u = e.memoizedState;
    if (n !== null) {
      a.pending = null;
      var i = n = n.next;
      do
        u = t(u, i.action), i = i.next;
      while (i !== n);
      Te(u, e.memoizedState) || (Gt = !0), e.memoizedState = u, e.baseQueue === null && (e.baseState = u), a.lastRenderedState = u;
    }
    return [u, l];
  }
  function Nf(t, e, a) {
    var l = tt, n = qt(), u = lt;
    if (u) {
      if (a === void 0) throw Error(o(407));
      a = a();
    } else a = e();
    var i = !Te(
      (_t || n).memoizedState,
      a
    );
    if (i && (n.memoizedState = a, Gt = !0), n = n.queue, or(Ef.bind(null, l, n, t), [
      t
    ]), t = n.getSnapshot !== e || i || Lt !== null && (Lt.memoizedState.tag & 1) !== 0, Kl(
      t ? 9 : 8,
      { destroy: void 0 },
      zf.bind(null, l, n, a, e),
      null
    ), t) {
      if (l.flags |= 2048, Tt === null) throw Error(o(349));
      u || (ya & 127) !== 0 || Tf(l, e, a);
    }
    return a;
  }
  function Tf(t, e, a) {
    t.flags |= 16384, t = { getSnapshot: e, value: a }, e = tt.updateQueue, e === null ? (e = Wu(), tt.updateQueue = e, e.stores = [t]) : (a = e.stores, a === null ? e.stores = [t] : a.push(t));
  }
  function zf(t, e, a, l) {
    e.value = a, e.getSnapshot = l, Cf(e) && Af(t);
  }
  function Ef(t, e, a) {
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
    var e = ul(t, 2);
    e !== null && be(e, t, 2);
  }
  function rr(t) {
    var e = ce();
    if (typeof t == "function") {
      var a = t;
      if (t = a(), gl) {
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
      lastRenderedReducer: ba,
      lastRenderedState: t
    }, e;
  }
  function jf(t, e, a, l) {
    return t.baseState = a, ir(
      t,
      _t,
      typeof l == "function" ? l : ba
    );
  }
  function _v(t, e, a, l, n) {
    if (ai(t)) throw Error(o(485));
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
      V.T !== null ? a(!0) : u.isTransition = !1, l(u), a = e.pending, a === null ? (u.next = e.pending = u, Of(e, u)) : (u.next = a.next, e.pending = a.next = u);
    }
  }
  function Of(t, e) {
    var a = e.action, l = e.payload, n = t.state;
    if (e.isTransition) {
      var u = V.T, i = {};
      i.types = u !== null ? u.types : null, V.T = i;
      try {
        var c = a(n, l), f = V.S;
        f !== null && f(i, c), Mf(t, e, c);
      } catch (p) {
        sr(t, e, p);
      } finally {
        u !== null && i.types !== null && (u.types = i.types), V.T = u;
      }
    } else
      try {
        u = a(n, l), Mf(t, e, u);
      } catch (p) {
        sr(t, e, p);
      }
  }
  function Mf(t, e, a) {
    a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(
      function(l) {
        Df(t, e, l);
      },
      function(l) {
        return sr(t, e, l);
      }
    ) : Df(t, e, a);
  }
  function Df(t, e, a) {
    e.status = "fulfilled", e.value = a, Rf(e), t.state = a, e = t.pending, e !== null && (a = e.next, a === e ? t.pending = null : (a = a.next, e.next = a, Of(t, a)));
  }
  function sr(t, e, a) {
    var l = t.pending;
    if (t.pending = null, l !== null) {
      l = l.next;
      do
        e.status = "rejected", e.reason = a, Rf(e), e = e.next;
      while (e !== l);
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
    if (lt) {
      var a = Tt.formState;
      if (a !== null) {
        t: {
          var l = tt;
          if (lt) {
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
    return a = ce(), a.memoizedState = a.baseState = e, l = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Uf,
      lastRenderedState: e
    }, a.queue = l, a = ed.bind(
      null,
      tt,
      l
    ), l.dispatch = a, l = rr(!1), u = vr.bind(
      null,
      tt,
      !1,
      l.queue
    ), l = ce(), n = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, l.queue = n, a = _v.bind(
      null,
      tt,
      n,
      u,
      a
    ), n.dispatch = a, l.memoizedState = t, [e, a, !1];
  }
  function Bf(t) {
    var e = qt();
    return qf(e, _t, t);
  }
  function qf(t, e, a) {
    if (e = ir(
      t,
      e,
      Uf
    )[0], t = Pu(ba)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var l = Ln(e);
      } catch (i) {
        throw i === Gl ? Xu : i;
      }
    else l = e;
    e = qt();
    var n = e.queue, u = n.dispatch;
    return a !== e.memoizedState && (tt.flags |= 2048, Kl(
      9,
      { destroy: void 0 },
      Nv.bind(null, n, a),
      null
    )), [l, u, t];
  }
  function Nv(t, e) {
    t.action = e;
  }
  function Vf(t) {
    var e = qt(), a = _t;
    if (a !== null)
      return qf(e, a, t);
    qt(), e = e.memoizedState, a = qt();
    var l = a.queue.dispatch;
    return a.memoizedState = t, [e, l, !1];
  }
  function Kl(t, e, a, l) {
    return t = { tag: t, create: a, deps: l, inst: e, next: null }, e = tt.updateQueue, e === null && (e = Wu(), tt.updateQueue = e), a = e.lastEffect, a === null ? e.lastEffect = t.next = t : (l = a.next, a.next = t, t.next = l, e.lastEffect = t), t;
  }
  function Yf() {
    return qt().memoizedState;
  }
  function ti(t, e, a, l) {
    var n = ce();
    tt.flags |= t, n.memoizedState = Kl(
      1 | e,
      { destroy: void 0 },
      a,
      l === void 0 ? null : l
    );
  }
  function ei(t, e, a, l) {
    var n = qt();
    l = l === void 0 ? null : l;
    var u = n.memoizedState.inst;
    _t !== null && l !== null && tr(l, _t.memoizedState.deps) ? n.memoizedState = Kl(e, u, a, l) : (tt.flags |= t, n.memoizedState = Kl(
      1 | e,
      u,
      a,
      l
    ));
  }
  function Lf(t, e) {
    ti(8390656, 8, t, e);
  }
  function or(t, e) {
    ei(2048, 8, t, e);
  }
  function Tv(t) {
    tt.flags |= 4;
    var e = tt.updateQueue;
    if (e === null)
      e = Wu(), tt.updateQueue = e, e.events = [t];
    else {
      var a = e.events;
      a === null ? e.events = [t] : a.push(t);
    }
  }
  function Gf(t) {
    var e = qt().memoizedState;
    return Tv({ ref: e, nextImpl: t }), function() {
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
    a = a != null ? a.concat([t]) : null, ei(4, 4, Zf.bind(null, e, t), a);
  }
  function fr() {
  }
  function kf(t, e) {
    var a = qt();
    e = e === void 0 ? null : e;
    var l = a.memoizedState;
    return e !== null && tr(e, l[1]) ? l[0] : (a.memoizedState = [t, e], t);
  }
  function Jf(t, e) {
    var a = qt();
    e = e === void 0 ? null : e;
    var l = a.memoizedState;
    if (e !== null && tr(e, l[1]))
      return l[0];
    if (l = t(), gl) {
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
    return a === void 0 || (ya & 1073741824) !== 0 && (it & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = a, t = n0(), tt.lanes |= t, Xa |= t, a);
  }
  function $f(t, e, a, l) {
    return Te(a, e) ? a : Ba.current !== null ? (t = dr(t, a, l), Te(t, e) || (Gt = !0), t) : (ya & 106) === 0 || (ya & 1073741824) !== 0 && (it & 261930) === 0 ? (Gt = !0, t.memoizedState = a) : (t = n0(), tt.lanes |= t, Xa |= t, e);
  }
  function Ff(t, e, a, l, n) {
    var u = $.p;
    $.p = u !== 0 && 8 > u ? u : 8;
    var i = V.T, c = {};
    c.types = i !== null ? i.types : null, V.T = c, vr(t, !1, e, a);
    try {
      var f = n(), p = V.S;
      if (p !== null && p(c, f), f !== null && typeof f == "object" && typeof f.then == "function") {
        var w = xv(
          f,
          l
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
          l,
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
  function zv() {
  }
  function mr(t, e, a, l) {
    if (t.tag !== 5) throw Error(o(476));
    var n = Wf(t).queue;
    Ff(
      t,
      n,
      e,
      ca,
      a === null ? zv : function() {
        return If(t), a(l);
      }
    );
  }
  function Wf(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: ca,
      baseState: ca,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: ba,
        lastRenderedState: ca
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
        lastRenderedReducer: ba,
        lastRenderedState: a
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
  function Ev(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var a = je();
          t = Ua(a);
          var l = Ha(e, t, a);
          l !== null && (be(l, e, a), Hn(l, e, a)), e = { cache: Gc() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function Cv(t, e, a) {
    var l = je();
    a = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ai(t) ? ad(e, a) : (a = Dc(t, e, a, l), a !== null && (be(a, t, l), ld(a, e, l)));
  }
  function ed(t, e, a) {
    var l = je();
    Gn(t, e, a, l);
  }
  function Gn(t, e, a, l) {
    var n = {
      lane: l,
      revertLane: 0,
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (ai(t)) ad(e, n);
    else {
      var u = t.alternate;
      if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = e.lastRenderedReducer, u !== null))
        try {
          var i = e.lastRenderedState, c = u(i, a);
          if (n.hasEagerState = !0, n.eagerState = c, Te(c, i))
            return Du(t, e, n, 0), Tt === null && Mu(), !1;
        } catch {
        } finally {
        }
      if (a = Dc(t, e, n, l), a !== null)
        return be(a, t, l), ld(a, e, l), !0;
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
    }, ai(t)) {
      if (e) throw Error(o(479));
    } else
      e = Dc(
        t,
        a,
        l,
        2
      ), e !== null && be(e, t, 2);
  }
  function ai(t) {
    var e = t.alternate;
    return t === tt || e !== null && e === tt;
  }
  function ad(t, e) {
    Ql = $u = !0;
    var a = t.pending;
    a === null ? e.next = e : (e.next = a.next, a.next = e), t.pending = e;
  }
  function ld(t, e, a) {
    if ((a & 4194048) !== 0) {
      var l = e.lanes;
      l &= t.pendingLanes, a |= l, e.lanes = a, ao(t, a);
    }
  }
  var li = {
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
    useImperativeHandle: function(t, e, a) {
      a = a != null ? a.concat([t]) : null, ti(
        4194308,
        4,
        Zf.bind(null, e, t),
        a
      );
    },
    useLayoutEffect: function(t, e) {
      return ti(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      ti(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var a = ce();
      e = e === void 0 ? null : e;
      var l = t();
      if (gl) {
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
      var l = ce();
      if (a !== void 0) {
        var n = a(e);
        if (gl) {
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
      }, l.queue = t, t = t.dispatch = Cv.bind(
        null,
        tt,
        t
      ), [l.memoizedState, t];
    },
    useRef: function(t) {
      var e = ce();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = rr(t);
      var e = t.queue, a = ed.bind(null, tt, e);
      return e.dispatch = a, [t.memoizedState, a];
    },
    useDebugValue: fr,
    useDeferredValue: function(t, e) {
      var a = ce();
      return dr(a, t, e);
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
    useSyncExternalStore: function(t, e, a) {
      var l = tt, n = ce();
      if (lt) {
        if (a === void 0)
          throw Error(o(407));
        a = a();
      } else {
        if (a = e(), Tt === null)
          throw Error(o(349));
        (it & 127) !== 0 || Tf(l, e, a);
      }
      n.memoizedState = a;
      var u = { value: a, getSnapshot: e };
      return n.queue = u, Lf(Ef.bind(null, l, u, t), [
        t
      ]), l.flags |= 2048, Kl(
        9,
        { destroy: void 0 },
        zf.bind(
          null,
          l,
          u,
          a,
          e
        ),
        null
      ), a;
    },
    useId: function() {
      var t = ce(), e = Tt.identifierPrefix;
      if (lt) {
        var a = We, l = Fe;
        a = (l & ~(1 << 32 - _e(l) - 1)).toString(32) + a, e = "_" + e + "R_" + a, a = Fu++, 0 < a && (e += "H" + a.toString(32)), e += "_";
      } else
        a = Sv++, e = "_" + e + "r_" + a.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: hr,
    useFormState: Hf,
    useActionState: Hf,
    useOptimistic: function(t) {
      var e = ce();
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
        tt,
        !0,
        a
      ), a.dispatch = e, [t, e];
    },
    useMemoCache: ur,
    useCacheRefresh: function() {
      return ce().memoizedState = Ev.bind(
        null,
        tt
      );
    },
    useEffectEvent: function(t) {
      var e = ce(), a = { impl: t };
      return e.memoizedState = a, function() {
        if ((yt & 2) !== 0)
          throw Error(o(440));
        return a.impl.apply(void 0, arguments);
      };
    }
  }, ud = {
    readContext: It,
    use: Iu,
    useCallback: kf,
    useContext: It,
    useEffect: or,
    useImperativeHandle: Kf,
    useInsertionEffect: Xf,
    useLayoutEffect: Qf,
    useMemo: Jf,
    useReducer: Pu,
    useRef: Yf,
    useState: function() {
      return Pu(ba);
    },
    useDebugValue: fr,
    useDeferredValue: function(t, e) {
      var a = qt();
      return $f(
        a,
        _t.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Pu(ba)[0], e = qt().memoizedState;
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
      var a = qt();
      return jf(a, _t, t, e);
    },
    useMemoCache: ur,
    useCacheRefresh: td,
    useEffectEvent: Gf
  }, Av = {
    readContext: It,
    use: Iu,
    useCallback: kf,
    useContext: It,
    useEffect: or,
    useImperativeHandle: Kf,
    useInsertionEffect: Xf,
    useLayoutEffect: Qf,
    useMemo: Jf,
    useReducer: cr,
    useRef: Yf,
    useState: function() {
      return cr(ba);
    },
    useDebugValue: fr,
    useDeferredValue: function(t, e) {
      var a = qt();
      return _t === null ? dr(a, t, e) : $f(
        a,
        _t.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = cr(ba)[0], e = qt().memoizedState;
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
      var a = qt();
      return _t !== null ? jf(a, _t, t, e) : (a.baseState = t, [t, a.queue.dispatch]);
    },
    useMemoCache: ur,
    useCacheRefresh: td,
    useEffectEvent: Gf
  };
  function gr(t, e, a, l) {
    e = t.memoizedState, a = a(l, e), a = a == null ? e : J({}, e, a), t.memoizedState = a, t.lanes === 0 && (t.updateQueue.baseState = a);
  }
  var yr = {
    enqueueSetState: function(t, e, a) {
      t = t._reactInternals;
      var l = je(), n = Ua(l);
      n.payload = e, a != null && (n.callback = a), e = Ha(t, n, l), e !== null && (be(e, t, l), Hn(e, t, l));
    },
    enqueueReplaceState: function(t, e, a) {
      t = t._reactInternals;
      var l = je(), n = Ua(l);
      n.tag = 1, n.payload = e, a != null && (n.callback = a), e = Ha(t, n, l), e !== null && (be(e, t, l), Hn(e, t, l));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var a = je(), l = Ua(a);
      l.tag = 2, e != null && (l.callback = e), e = Ha(t, l, a), e !== null && (be(e, t, a), Hn(e, t, a));
    }
  };
  function id(t, e, a, l, n, u, i) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(l, u, i) : e.prototype && e.prototype.isPureReactComponent ? !Cn(a, l) || !Cn(n, u) : !0;
  }
  function cd(t, e, a, l) {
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
      a === e && (a = J({}, a));
      for (var n in t)
        a[n] === void 0 && (a[n] = t[n]);
    }
    return a;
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
      var a = t.onUncaughtError;
      a(e.value, { componentStack: e.stack });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function fd(t, e, a) {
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
    return a = Ua(a), a.tag = 3, a.payload = { element: null }, a.callback = function() {
      ni(t, e);
    }, a;
  }
  function dd(t) {
    return t = Ua(t), t.tag = 3, t;
  }
  function md(t, e, a, l) {
    var n = a.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = l.value;
      t.payload = function() {
        return n(u);
      }, t.callback = function() {
        fd(e, a, l);
      };
    }
    var i = a.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (t.callback = function() {
      fd(e, a, l), typeof n != "function" && (Qa === null ? Qa = /* @__PURE__ */ new Set([this]) : Qa.add(this));
      var c = l.stack;
      this.componentDidCatch(l.value, {
        componentStack: c !== null ? c : ""
      });
    });
  }
  function jv(t, e, a, l, n) {
    if (a.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
      if (e = a.alternate, e !== null && sl(
        e,
        a,
        n,
        !0
      ), a = Pt.current, a !== null) {
        switch (a.tag) {
          case 31:
          case 13:
          case 19:
            return ue === null ? Ti() : a.alternate === null && Bt === 0 && (Bt = 3), a.flags &= -257, a.flags |= 65536, a.lanes = n, l === Qu ? a.flags |= 16384 : (e = a.updateQueue, e === null ? a.updateQueue = /* @__PURE__ */ new Set([l]) : e.add(l), as(t, l, n)), !1;
          case 22:
            return a.flags |= 65536, l === Qu ? a.flags |= 16384 : (e = a.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([l])
            }, a.updateQueue = e) : (a = e.retryQueue, a === null ? e.retryQueue = /* @__PURE__ */ new Set([l]) : a.add(l)), as(t, l, n)), !1;
        }
        throw Error(o(435, a.tag));
      }
      return as(t, l, n), Ti(), !1;
    }
    if (lt)
      return e = Pt.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, l !== qc && (t = Error(o(422), { cause: l }), On(Re(t, a)))) : (l !== qc && (e = Error(o(423), {
        cause: l
      }), On(
        Re(e, a)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, l = Re(l, a), n = br(
        t.stateNode,
        l,
        n
      ), Jc(t, n), Bt !== 4 && (Bt = 2)), !1;
    var u = Error(o(520), { cause: l });
    if (u = Re(u, a), Fn === null ? Fn = [u] : Fn.push(u), Bt !== 4 && (Bt = 2), e === null) return !0;
    l = Re(l, a), a = e;
    do {
      switch (a.tag) {
        case 3:
          return a.flags |= 65536, t = n & -n, a.lanes |= t, t = br(a.stateNode, l, t), Jc(a, t), !1;
        case 1:
          if (e = a.type, u = a.stateNode, (a.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Qa === null || !Qa.has(u))))
            return a.flags |= 65536, n &= -n, a.lanes |= n, n = dd(n), md(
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
  var pr = Error(o(461)), Gt = !1;
  function Zt(t, e, a, l) {
    e.child = t === null ? yf(e, null, a, l) : vl(
      e,
      t.child,
      a,
      l
    );
  }
  function hd(t, e, a, l, n) {
    a = a.render;
    var u = e.ref;
    if ("ref" in l) {
      var i = {};
      for (var c in l)
        c !== "ref" && (i[c] = l[c]);
    } else i = l;
    return ol(e), l = er(
      t,
      e,
      a,
      i,
      u,
      n
    ), c = ar(), t !== null && !Gt ? (lr(t, e, n), pa(t, e, n)) : (lt && c && Bu(e), e.flags |= 1, Zt(t, e, l, n), e.child);
  }
  function vd(t, e, a, l, n) {
    if (t === null) {
      var u = a.type;
      return typeof u == "function" && !Rc(u) && u.defaultProps === void 0 && a.compare === null ? (e.tag = 15, e.type = u, gd(
        t,
        e,
        u,
        l,
        n
      )) : (t = Uu(
        a.type,
        null,
        l,
        e,
        e.mode,
        n
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (u = t.child, !Er(t, n)) {
      var i = u.memoizedProps;
      if (a = a.compare, a = a !== null ? a : Cn, a(i, l) && t.ref === e.ref)
        return pa(t, e, n);
    }
    return e.flags |= 1, t = ma(u, l), t.ref = e.ref, t.return = e, e.child = t;
  }
  function gd(t, e, a, l, n) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (Cn(u, l) && t.ref === e.ref)
        if (Gt = !1, e.pendingProps = l = u, Er(t, n))
          (t.flags & 131072) !== 0 && (Gt = !0);
        else
          return e.lanes = t.lanes, pa(t, e, n);
    }
    return xr(
      t,
      e,
      a,
      l,
      n
    );
  }
  function yd(t, e, a, l) {
    var n = l.children, u = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | a : a, t !== null) {
          for (l = e.child = t.child, n = 0; l !== null; )
            n = n | l.lanes | l.childLanes, l = l.sibling;
          l = n & ~u;
        } else l = 0, e.child = null;
        return bd(
          t,
          e,
          u,
          a,
          l
        );
      }
      if ((a & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Gu(
          e,
          u !== null ? u.cachePool : null
        ), u !== null ? xf(e, u) : Fc(), Sf(e);
      else
        return l = e.lanes = 536870912, bd(
          t,
          e,
          u !== null ? u.baseLanes | a : a,
          a,
          l
        );
    } else
      u !== null ? (Gu(e, u.cachePool), xf(e, u), Va(), e.memoizedState = null) : (t !== null && Gu(e, null), Fc(), Va());
    return Zt(t, e, n, a), e.child;
  }
  function Xn(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function bd(t, e, a, l, n) {
    var u = Qc();
    return u = u === null ? null : { parent: Yt._currentValue, pool: u }, e.memoizedState = {
      baseLanes: a,
      cachePool: u
    }, t !== null && Gu(e, null), Fc(), Sf(e), t !== null && sl(t, e, l, !0), e.childLanes = n, null;
  }
  function ui(t, e) {
    return e = ii(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function pd(t, e, a) {
    return vl(e, t.child, null, a), t = ui(e, e.pendingProps), t.flags |= 2, ze(e), e.memoizedState = null, t;
  }
  function Ov(t, e, a) {
    var l = e.pendingProps, n = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (lt) {
        if (l.mode === "hidden")
          return t = ui(e, l), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Xn(null, t);
        if (Ic(e), (t = Ct) ? (t = Z0(
          t,
          Be
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Aa !== null ? { id: Fe, overflow: We } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = ef(t), a.return = e, e.child = a, kt = e, Ct = null)) : t = null, t === null) throw Oa(e);
        return e.lanes = 536870912, null;
      }
      return ui(e, l);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var i = u.dehydrated;
      if (Ic(e), n)
        if (e.flags & 256)
          e.flags &= -257, e = pd(
            t,
            e,
            a
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(o(558));
      else if (Gt || sl(t, e, a, !1), n = (a & t.childLanes) !== 0, Gt || n) {
        if (Ba.current === null) {
          if (l = Tt, l !== null && (i = lo(l, a), i !== 0 && i !== u.retryLane))
            throw u.retryLane = i, ul(t, i), be(l, t, i), pr;
          Ti();
        }
        e = pd(
          t,
          e,
          a
        );
      } else
        t = u.treeContext, Ct = Ve(i.nextSibling), kt = e, lt = !0, ja = null, Be = !1, t !== null && nf(e, t), e = ui(e, l), e.flags |= 134221824;
      return e;
    }
    return t = ma(t.child, {
      mode: l.mode,
      children: l.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function kl(t, e) {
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
    ), l = ar(), t !== null && !Gt ? (lr(t, e, n), pa(t, e, n)) : (lt && l && Bu(e), e.flags |= 1, Zt(t, e, a, n), e.child);
  }
  function xd(t, e, a, l, n, u) {
    return ol(e), e.updateQueue = null, a = _f(
      e,
      l,
      a,
      n
    ), wf(t), l = ar(), t !== null && !Gt ? (lr(t, e, u), pa(t, e, u)) : (lt && l && Bu(e), e.flags |= 1, Zt(t, e, a, u), e.child);
  }
  function Sd(t, e, a, l, n) {
    if (ol(e), e.stateNode === null) {
      var u = Bl, i = a.contextType;
      typeof i == "object" && i !== null && (u = It(i)), u = new a(l, u), e.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = yr, e.stateNode = u, u._reactInternals = e, u = e.stateNode, u.props = l, u.state = e.memoizedState, u.refs = {}, Kc(e), i = a.contextType, u.context = typeof i == "object" && i !== null ? It(i) : Bl, u.state = e.memoizedState, i = a.getDerivedStateFromProps, typeof i == "function" && (gr(
        e,
        a,
        i,
        l
      ), u.state = e.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (i = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), i !== u.state && yr.enqueueReplaceState(u, u.state, null), qn(e, l, u, n), Bn(), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308), l = !0;
    } else if (t === null) {
      u = e.stateNode;
      var c = e.memoizedProps, f = yl(a, c);
      u.props = f;
      var p = u.context, w = a.contextType;
      i = Bl, typeof w == "object" && w !== null && (i = It(w));
      var T = a.getDerivedStateFromProps;
      w = typeof T == "function" || typeof u.getSnapshotBeforeUpdate == "function", c = e.pendingProps !== c, w || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (c || p !== i) && cd(
        e,
        u,
        l,
        i
      ), Ra = !1;
      var y = e.memoizedState;
      u.state = y, qn(e, l, u, n), Bn(), p = e.memoizedState, c || y !== p || Ra ? (typeof T == "function" && (gr(
        e,
        a,
        T,
        l
      ), p = e.memoizedState), (f = Ra || id(
        e,
        a,
        f,
        l,
        y,
        p,
        i
      )) ? (w || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = l, e.memoizedState = p), u.props = l, u.state = p, u.context = i, l = f) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), l = !1);
    } else {
      u = e.stateNode, kc(t, e), i = e.memoizedProps, w = yl(a, i), u.props = w, T = e.pendingProps, y = u.context, p = a.contextType, f = Bl, typeof p == "object" && p !== null && (f = It(p)), c = a.getDerivedStateFromProps, (p = typeof c == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (i !== T || y !== f) && cd(
        e,
        u,
        l,
        f
      ), Ra = !1, y = e.memoizedState, u.state = y, qn(e, l, u, n), Bn();
      var S = e.memoizedState;
      i !== T || y !== S || Ra || t !== null && t.dependencies !== null && Yu(t.dependencies) ? (typeof c == "function" && (gr(
        e,
        a,
        c,
        l
      ), S = e.memoizedState), (w = Ra || id(
        e,
        a,
        w,
        l,
        y,
        S,
        f
      ) || t !== null && t.dependencies !== null && Yu(t.dependencies)) ? (p || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(l, S, f), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        l,
        S,
        f
      )), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && y === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && y === t.memoizedState || (e.flags |= 1024), e.memoizedProps = l, e.memoizedState = S), u.props = l, u.state = S, u.context = f, l = w) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && y === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && y === t.memoizedState || (e.flags |= 1024), l = !1);
    }
    return u = l, kl(t, e), l = (e.flags & 128) !== 0, u || l ? (u = e.stateNode, a = l && typeof a.getDerivedStateFromError != "function" ? null : u.render(), e.flags |= 1, t !== null && l ? (e.child = vl(
      e,
      t.child,
      null,
      n
    ), e.child = vl(
      e,
      null,
      a,
      n
    )) : Zt(t, e, a, n), e.memoizedState = u.state, t = e.child) : t = pa(
      t,
      e,
      n
    ), t;
  }
  function wd(t, e, a, l) {
    return cl(), e.flags |= 256, Zt(t, e, a, l), e.child;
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
  function _r(t, e, a) {
    return t = t !== null ? t.childLanes & ~a : 0, e && (t |= Ae), t;
  }
  function _d(t, e, a) {
    var l = e.pendingProps, n = !1, u = (e.flags & 128) !== 0, i;
    if ((i = u) || (i = t !== null && t.memoizedState === null ? !1 : (te.current & 2) !== 0), i && (n = !0, e.flags &= -129), i = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (lt) {
        if (n ? qa(e) : Va(), (t = Ct) ? (t = Z0(
          t,
          Be
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Aa !== null ? { id: Fe, overflow: We } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, a = ef(t), a.return = e, e.child = a, kt = e, Ct = null)) : t = null, t === null) throw Oa(e);
        return ws(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return u = l.children, l = l.fallback, n ? (Va(), n = e.mode, u = ii(
        { mode: "hidden", children: u },
        n
      ), l = il(
        l,
        n,
        a,
        null
      ), u.return = e, l.return = e, u.sibling = l, e.child = u, l = e.child, l.memoizedState = wr(a), l.childLanes = _r(
        t,
        i,
        a
      ), e.memoizedState = Sr, Xn(null, l)) : (qa(e), Nr(e, u));
    }
    var c = t.memoizedState;
    if (c !== null) {
      var f = c.dehydrated;
      if (f !== null)
        return Mv(
          t,
          e,
          u,
          i,
          l,
          f,
          c,
          a
        );
    }
    return n ? (Va(), n = l.fallback, u = e.mode, c = t.child, f = c.sibling, l = ma(c, {
      mode: "hidden",
      children: l.children
    }), l.subtreeFlags = c.subtreeFlags & 1206910976, f !== null ? n = ma(f, n) : (n = il(
      n,
      u,
      a,
      null
    ), n.flags |= 2), n.return = e, l.return = e, l.sibling = n, e.child = l, Xn(null, l), l = e.child, n = t.child.memoizedState, n === null ? n = wr(a) : (u = n.cachePool, u !== null ? (c = Yt._currentValue, u = u.parent !== c ? { parent: c, pool: c } : u) : u = ff(), n = {
      baseLanes: n.baseLanes | a,
      cachePool: u
    }), l.memoizedState = n, l.childLanes = _r(
      t,
      i,
      a
    ), e.memoizedState = Sr, Xn(t.child, l)) : (qa(e), a = t.child, t = a.sibling, a = ma(a, {
      mode: "visible",
      children: l.children
    }), a.return = e, a.sibling = null, t !== null && (i = e.deletions, i === null ? (e.deletions = [t], e.flags |= 16) : i.push(t)), e.child = a, e.memoizedState = null, a);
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
  function ci(t, e, a) {
    return vl(e, t.child, null, a), t = Nr(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function Mv(t, e, a, l, n, u, i, c) {
    if (a)
      return e.flags & 256 ? (qa(e), e.flags &= -257, ci(
        t,
        e,
        c
      )) : e.memoizedState !== null ? (Va(), e.child = t.child, e.flags |= 128, null) : (Va(), u = n.fallback, i = e.mode, n = ii(
        { mode: "visible", children: n.children },
        i
      ), u = il(
        u,
        i,
        c,
        null
      ), u.flags |= 2, n.return = e, u.return = e, n.sibling = u, e.child = n, vl(e, t.child, null, c), n = e.child, n.memoizedState = wr(c), n.childLanes = _r(
        t,
        l,
        c
      ), e.memoizedState = Sr, Xn(null, n));
    if (qa(e), ws(u)) {
      if (l = u.nextSibling && u.nextSibling.dataset, l) var f = l.dgst;
      return l = f, l !== "" && (n = Error(o(419)), n.stack = "", n.digest = l, On({ value: n, source: null, stack: null })), ci(
        t,
        e,
        c
      );
    }
    if (Gt || sl(t, e, c, !1), l = (c & t.childLanes) !== 0, Gt || l) {
      if (Ba.current !== null)
        return ci(
          t,
          e,
          c
        );
      if (l = Tt, l !== null && (n = lo(
        l,
        c
      ), n !== 0 && n !== i.retryLane))
        throw i.retryLane = n, ul(t, n), be(l, t, n), pr;
      return Ss(u) || Ti(), ci(
        t,
        e,
        c
      );
    }
    return Ss(u) ? (e.flags |= 192, e.child = t.child, null) : (t = i.treeContext, Ct = Ve(u.nextSibling), kt = e, lt = !0, ja = null, Be = !1, t !== null && nf(e, t), e = Nr(
      e,
      n.children
    ), e.flags |= 134221824, e);
  }
  function Nd(t, e, a) {
    t.lanes |= e;
    var l = t.alternate;
    l !== null && (l.lanes |= e), Vu(t.return, e, a);
  }
  function Td(t) {
    for (var e = null; t !== null; ) {
      var a = t.alternate;
      a !== null && Ju(a) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function ri(t, e, a, l, n, u) {
    var i = t.memoizedState;
    i === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: l,
      tail: a,
      tailMode: n,
      treeForkCount: u
    } : (i.isBackwards = e, i.rendering = null, i.renderingStartTime = 0, i.last = l, i.tail = a, i.tailMode = n, i.treeForkCount = u);
  }
  function Tr(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var a = e.sibling;
      e.sibling = t.child, t.child = e, e = a;
    }
  }
  function zr(t, e, a) {
    var l = e.pendingProps, n = l.revealOrder, u = l.tail;
    l = l.children;
    var i = te.current;
    if (e.flags & 128)
      return Vn(e, i), null;
    var c = (i & 2) !== 0;
    if (c ? (i = i & 1 | 2, e.flags |= 128) : i &= 1, Vn(e, i), n === "backwards" && t !== null ? (Tr(t), Zt(t, e, l, a), Tr(t)) : Zt(t, e, l, a), l = lt ? jn : 0, !c && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && Nd(t, a, e);
        else if (t.tag === 19)
          Nd(t, a, e);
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
        a = Td(e.child), a === null ? (n = e.child, e.child = null) : (n = a.sibling, a.sibling = null, Tr(e)), ri(
          e,
          !0,
          n,
          null,
          u,
          l
        );
        break;
      case "unstable_legacy-backwards":
        for (a = null, n = e.child, e.child = null; n !== null; ) {
          if (t = n.alternate, t !== null && Ju(t) === null) {
            e.child = n;
            break;
          }
          t = n.sibling, n.sibling = a, a = n, n = t;
        }
        ri(
          e,
          !0,
          a,
          null,
          u,
          l
        );
        break;
      case "together":
        ri(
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
        a = Td(e.child), a === null ? (n = e.child, e.child = null) : (n = a.sibling, a.sibling = null), ri(
          e,
          !1,
          n,
          a,
          u,
          l
        );
    }
    return e.child;
  }
  function zd(t, e, a) {
    var l = e.pendingProps;
    return Ma(e, e.type, l.value), Zt(t, e, l.children, a), e.child;
  }
  function pa(t, e, a) {
    if (t !== null && (e.dependencies = t.dependencies), Xa |= e.lanes, (a & e.childLanes) === 0)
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
      for (t = e.child, a = ma(t, t.pendingProps), e.child = a, a.return = e; t.sibling !== null; )
        t = t.sibling, a = a.sibling = ma(t, t.pendingProps), a.return = e;
      a.sibling = null;
    }
    return e.child;
  }
  function Er(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Yu(t)));
  }
  function Dv(t, e, a) {
    switch (e.tag) {
      case 3:
        mu(e, e.stateNode.containerInfo), Ma(e, Yt, t.memoizedState.cache), cl();
        break;
      case 27:
      case 5:
        tc(e);
        break;
      case 4:
        mu(e, e.stateNode.containerInfo);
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
          return l || (a & n) !== 0 ? _d(t, e, a) : (qa(e), t = pa(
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
        if (n = e.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Vn(e, te.current), l) break;
        return null;
      case 22:
        return e.lanes = 0, yd(
          t,
          e,
          a,
          e.pendingProps
        );
      case 24:
        Ma(e, Yt, t.memoizedState.cache);
    }
    return pa(t, e, a);
  }
  function Ed(t, e, a) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Gt = !0;
      else {
        if (!Er(t, a) && (e.flags & 128) === 0)
          return Gt = !1, Dv(
            t,
            e,
            a
          );
        Gt = (t.flags & 131072) !== 0;
      }
    else
      Gt = !1, lt && (e.flags & 1048576) !== 0 && lf(e, jn, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var l = e.pendingProps;
          if (t = ml(e.elementType), e.type = t, typeof t == "function")
            Rc(t) ? (l = yl(t, l), e.tag = 1, e = Sd(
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
              if (n === A) {
                e.tag = 11, e = hd(
                  null,
                  e,
                  t,
                  l,
                  a
                );
                break t;
              } else if (n === pt) {
                e.tag = 14, e = vd(
                  null,
                  e,
                  t,
                  l,
                  a
                );
                break t;
              } else if (n === rt) {
                e.tag = 10, e.type = t, e = zd(
                  null,
                  e,
                  a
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
          if (mu(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(o(387));
          l = e.pendingProps;
          var u = e.memoizedState;
          n = u.element, kc(t, e), qn(e, l, null, a);
          var i = e.memoizedState;
          if (l = i.cache, Ma(e, Yt, l), l !== u.cache && Lc(
            e,
            [Yt],
            a,
            !0
          ), Bn(), l = i.element, u.isDehydrated)
            if (u = {
              element: l,
              isDehydrated: !1,
              cache: i.cache
            }, e.updateQueue.baseState = u, e.memoizedState = u, e.flags & 256) {
              e = wd(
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
              ), On(n), e = wd(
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
              for (Ct = Ve(t.firstChild), kt = e, lt = !0, ja = null, Be = !0, a = yf(
                e,
                null,
                l,
                a
              ), e.child = a; a; )
                a.flags = a.flags & -3 | 134221824, a = a.sibling;
            }
          else {
            if (cl(), l === n) {
              e = pa(
                t,
                e,
                a
              );
              break t;
            }
            Zt(t, e, l, a);
          }
          e = e.child;
        }
        return e;
      case 26:
        return kl(t, e), t === null ? (a = I0(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = a : lt || (e.stateNode = O0(
          e.type,
          e.pendingProps,
          Na.current,
          e
        )) : e.memoizedState = I0(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return tc(e), t === null && lt && (l = e.stateNode = J0(
          e.type,
          e.pendingProps,
          Na.current
        ), kt = e, Be = !0, n = Ct, ka(e.type) ? (_s = n, Ct = Ve(l.firstChild)) : Ct = n), Zt(
          t,
          e,
          e.pendingProps.children,
          a
        ), kl(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && lt && ((n = l = Ct) && (l = E1(
          l,
          e.type,
          e.pendingProps,
          Be
        ), l !== null ? (e.stateNode = l, kt = e, Ct = Ve(l.firstChild), Be = !1, n = !0) : n = !1), n || Oa(e)), tc(e), n = e.type, u = e.pendingProps, i = t !== null ? t.memoizedProps : null, l = u.children, hs(n, u) ? l = null : i !== null && hs(n, i) && (e.flags |= 32), e.memoizedState !== null && (n = er(
          t,
          e,
          wv,
          null,
          null,
          a
        ), dn._currentValue = n), kl(t, e), Zt(t, e, l, a), e.child;
      case 6:
        return t === null && lt && ((t = a = Ct) && (a = C1(
          a,
          e.pendingProps,
          Be
        ), a !== null ? (e.stateNode = a, kt = e, Ct = null, t = !0) : t = !1), t || Oa(e)), null;
      case 13:
        return _d(t, e, a);
      case 4:
        return mu(
          e,
          e.stateNode.containerInfo
        ), l = e.pendingProps, t === null ? e.child = vl(
          e,
          null,
          l,
          a
        ) : Zt(t, e, l, a), e.child;
      case 11:
        return hd(
          t,
          e,
          e.type,
          e.pendingProps,
          a
        );
      case 7:
        return l = e.pendingProps, kl(t, e), Zt(t, e, l, a), e.child;
      case 8:
        return Zt(
          t,
          e,
          e.pendingProps.children,
          a
        ), e.child;
      case 12:
        return Zt(
          t,
          e,
          e.pendingProps.children,
          a
        ), e.child;
      case 10:
        return zd(t, e, a);
      case 9:
        return n = e.type._context, l = e.pendingProps.children, ol(e), n = It(n), l = l(n), e.flags |= 1, Zt(t, e, l, a), e.child;
      case 14:
        return vd(
          t,
          e,
          e.type,
          e.pendingProps,
          a
        );
      case 15:
        return gd(
          t,
          e,
          e.type,
          e.pendingProps,
          a
        );
      case 19:
        return zr(t, e, a);
      case 31:
        return Ov(t, e, a);
      case 22:
        return yd(
          t,
          e,
          a,
          e.pendingProps
        );
      case 24:
        return ol(e), l = It(Yt), t === null ? (n = Qc(), n === null && (n = Tt, u = Gc(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= a), n = u), e.memoizedState = { parent: l, cache: n }, Kc(e), Ma(e, Yt, n)) : ((t.lanes & a) !== 0 && (kc(t, e), qn(e, null, null, a), Bn()), n = t.memoizedState, u = e.memoizedState, n.parent !== l ? (n = { parent: l, cache: l }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), Ma(e, Yt, l)) : (l = u.cache, Ma(e, Yt, l), l !== n.cache && Lc(
          e,
          [Yt],
          a,
          !0
        ))), Zt(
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
        }), l = e.pendingProps, l.name != null && l.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : lt && Bu(e), t !== null && t.memoizedProps.name !== l.name ? e.flags |= 4194816 : kl(t, e), Zt(t, e, l.children, a), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(o(156, e.tag));
  }
  function xa(t) {
    t.flags |= 4;
  }
  function Cr(t, e, a, l, n) {
    var u;
    if ((u = (t.mode & 32) !== 0) && (u = a === null ? am(e, l) : am(e, l) && (l.src !== a.src || l.srcSet !== a.srcSet)), u) {
      if (t.flags |= 16777216, (n & 335544128) === n)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (r0()) t.flags |= 8192;
        else
          throw hl = Qu, Zc;
    } else t.flags &= -16777217;
  }
  function Cd(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !lm(e))
      if (r0()) t.flags |= 8192;
      else
        throw hl = Qu, Zc;
  }
  function si(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? to() : 536870912, t.lanes |= e, Il |= e);
  }
  function Qn(t, e) {
    if (!lt)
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
  function At(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, a = 0, l = 0;
    if (e)
      for (var n = t.child; n !== null; )
        a |= n.lanes | n.childLanes, l |= n.subtreeFlags & 1206910976, l |= n.flags & 1206910976, n.return = t, n = n.sibling;
    else
      for (n = t.child; n !== null; )
        a |= n.lanes | n.childLanes, l |= n.subtreeFlags, l |= n.flags, n.return = t, n = n.sibling;
    return t.subtreeFlags |= l, t.childLanes = a, e;
  }
  function Rv(t, e, a) {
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
        return At(e), null;
      case 1:
        return At(e), null;
      case 3:
        return a = e.stateNode, l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), ga(Yt), Nl(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (t === null || t.child === null) && (Yl(e) ? xa(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Vc())), At(e), null;
      case 26:
        var n = e.type, u = e.memoizedState;
        return t === null ? (xa(e), u !== null ? (At(e), Cd(e, u)) : (At(e), Cr(
          e,
          n,
          null,
          l,
          a
        ))) : u ? u !== t.memoizedState ? (xa(e), At(e), Cd(e, u)) : (At(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== l && xa(e), At(e), Cr(
          e,
          n,
          t,
          l,
          a
        )), null;
      case 27:
        if (hu(e), a = Na.current, n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== l && xa(e);
        else {
          if (!l) {
            if (e.stateNode === null)
              throw Error(o(166));
            return At(e), e.subtreeFlags &= -33554433, null;
          }
          t = Je.current, Yl(e) ? uf(e) : (t = J0(n, l, a), e.stateNode = t, xa(e));
        }
        return At(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (hu(e), n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== l && xa(e);
        else {
          if (!l) {
            if (e.stateNode === null)
              throw Error(o(166));
            return At(e), e.subtreeFlags &= -33554433, null;
          }
          if (u = Je.current, Yl(e))
            uf(e);
          else {
            var i = eu(
              Na.current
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
                    u = typeof l.is == "string" ? i.createElement("select", {
                      is: l.is
                    }) : i.createElement("select"), l.multiple ? u.multiple = !0 : l.size && (u.size = l.size);
                    break;
                  default:
                    u = typeof l.is == "string" ? i.createElement(n, { is: l.is }) : i.createElement(n);
                }
            }
            u[Wt] = e, u[me] = l;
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
            t: switch (ae(u, n, l), n) {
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
            l && xa(e);
          }
        }
        return At(e), e.subtreeFlags &= -33554433, Cr(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          a
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== l && xa(e);
        else {
          if (typeof l != "string" && e.stateNode === null)
            throw Error(o(166));
          if (t = Na.current, Yl(e)) {
            if (t = e.stateNode, a = e.memoizedProps, l = null, n = kt, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  l = n.memoizedProps;
              }
            t[Wt] = e, t = !!(t.nodeValue === a || l !== null && l.suppressHydrationWarning === !0 || E0(t.nodeValue, a)), t || Oa(e, !0);
          } else
            t = eu(t).createTextNode(
              l
            ), t[Wt] = e, e.stateNode = t;
        }
        return At(e), null;
      case 31:
        if (a = e.memoizedState, t === null || t.memoizedState !== null) {
          if (l = Yl(e), a !== null) {
            if (t === null) {
              if (!l) throw Error(o(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(o(557));
              t[Wt] = e;
            } else
              cl(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            At(e), t = !1;
          } else
            a = Vc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = a), t = !0;
          if (!t)
            return e.flags & 256 ? (ze(e), e) : (ze(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(o(558));
        }
        return At(e), null;
      case 13:
        if (l = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (n = Yl(e), l !== null && l.dehydrated !== null) {
            if (t === null) {
              if (!n) throw Error(o(318));
              if (n = e.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(o(317));
              n[Wt] = e;
            } else
              cl(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            At(e), n = !1;
          } else
            n = Vc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return e.flags & 256 ? (ze(e), e) : (ze(e), null);
        }
        return ze(e), (e.flags & 128) !== 0 ? (e.lanes = a, e) : (a = l !== null, t = t !== null && t.memoizedState !== null, a && (l = e.child, n = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (n = l.alternate.memoizedState.cachePool.pool), u = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), u !== n && (l.flags |= 2048)), a !== t && a && (e.child.flags |= 8192), si(e, e.updateQueue), At(e), null);
      case 4:
        return Nl(), t === null && ss(e.stateNode.containerInfo), e.flags |= 67108864, At(e), null;
      case 10:
        return ga(e.type), At(e), null;
      case 19:
        if (Pc(e), l = e.memoizedState, l === null) return At(e), null;
        if (n = (e.flags & 128) !== 0, u = l.rendering, u === null)
          if (n) Qn(l, !1);
          else {
            if (Bt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (u = Ju(t), u !== null) {
                  for (e.flags |= 128, Qn(l, !1), t = u.updateQueue, e.updateQueue = t, si(e, t), e.subtreeFlags = 0, t = a, a = e.child; a !== null; )
                    tf(a, t), a = a.sibling;
                  return Vn(
                    e,
                    te.current & 1 | 2
                  ), lt && ha(e, l.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            l.tail !== null && Se() > Si && (e.flags |= 128, n = !0, Qn(l, !1), e.lanes = 4194304);
          }
        else {
          if (!n)
            if (t = Ju(u), t !== null) {
              if (e.flags |= 128, n = !0, t = t.updateQueue, e.updateQueue = t, si(e, t), Qn(l, !0), l.tail === null && l.tailMode !== "collapsed" && l.tailMode !== "visible" && !u.alternate && !lt)
                return At(e), null;
            } else
              2 * Se() - l.renderingStartTime > Si && a !== 536870912 && (e.flags |= 128, n = !0, Qn(l, !1), e.lanes = 4194304);
          l.isBackwards ? (u.sibling = e.child, e.child = u) : (t = l.last, t !== null ? t.sibling = u : e.child = u, l.last = u);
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
          return l.rendering = t, l.tail = t.sibling, l.renderingStartTime = Se(), t.sibling = null, u = te.current, u = n ? u & 1 | 2 : u & 1, l.tailMode === "visible" || l.tailMode === "collapsed" || !a || lt ? Vn(e, u) : (a = u, Et(Pt, e), Et(te, a), ue === null && (ue = e)), lt && ha(e, l.treeForkCount), t;
        }
        return At(e), null;
      case 22:
      case 23:
        return ze(e), Wc(), l = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== l && (e.flags |= 8192) : l && (e.flags |= 8192), l ? (a & 536870912) !== 0 && (e.flags & 128) === 0 && (At(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : At(e), a = e.updateQueue, a !== null && si(e, a.retryQueue), a = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), l = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), l !== a && (e.flags |= 2048), t !== null && Ft(dl), null;
      case 24:
        return a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), ga(Yt), At(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, At(e), null;
    }
    throw Error(o(156, e.tag));
  }
  function Uv(t, e) {
    switch (Bc(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return ga(Yt), Nl(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return hu(e), null;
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
        return Nl(), null;
      case 10:
        return ga(e.type), null;
      case 22:
      case 23:
        return ze(e), Wc(), t !== null && Ft(dl), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return ga(Yt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Ad(t, e) {
    switch (Bc(e), e.tag) {
      case 3:
        ga(Yt), Nl();
        break;
      case 26:
      case 27:
      case 5:
        hu(e);
        break;
      case 4:
        Nl();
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
        ga(e.type);
        break;
      case 22:
      case 23:
        ze(e), Wc(), t !== null && Ft(dl);
        break;
      case 24:
        ga(Yt);
    }
  }
  function Zn(t, e) {
    try {
      var a = e.updateQueue, l = a !== null ? a.lastEffect : null;
      if (l !== null) {
        var n = l.next;
        a = n;
        do {
          if ((a.tag & t) === t) {
            l = void 0;
            var u = a.create, i = a.inst;
            l = u(), i.destroy = l;
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (c) {
      St(e, e.return, c);
    }
  }
  function Ya(t, e, a) {
    try {
      var l = e.updateQueue, n = l !== null ? l.lastEffect : null;
      if (n !== null) {
        var u = n.next;
        l = u;
        do {
          if ((l.tag & t) === t) {
            var i = l.inst, c = i.destroy;
            if (c !== void 0) {
              i.destroy = void 0, n = e;
              var f = a, p = c;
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
          l = l.next;
        } while (l !== u);
      }
    } catch (w) {
      St(e, e.return, w);
    }
  }
  function jd(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var a = t.stateNode;
      try {
        pf(e, a);
      } catch (l) {
        St(t, t.return, l);
      }
    }
  }
  function Od(t, e, a) {
    a.props = yl(
      t.type,
      t.memoizedProps
    ), a.state = t.memoizedState;
    try {
      a.componentWillUnmount();
    } catch (l) {
      St(t, e, l);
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
            var n = t.stateNode, u = fa(t.memoizedProps, n);
            (n.ref === null || n.ref.name !== u) && (n.ref = q0(u)), l = n.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var i = new Oe(t);
              h(
                t.child,
                !1,
                T1,
                i,
                void 0,
                void 0
              ), t.stateNode = i;
            }
            l = t.stateNode;
            break;
          default:
            l = t.stateNode;
        }
        typeof a == "function" ? t.refCleanup = a(l) : a.current = l;
      }
    } catch (c) {
      St(t, e, c);
    }
  }
  function ee(t, e) {
    var a = t.ref, l = t.refCleanup;
    if (a !== null)
      if (typeof l == "function")
        try {
          l();
        } catch (n) {
          St(t, e, n);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof a == "function")
        try {
          a(null);
        } catch (n) {
          St(t, e, n);
        }
      else a.current = null;
  }
  function oi(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var a = 0; a < e.length; a++)
        Q0(
          t.stateNode,
          e[a]
        );
  }
  function Md(t) {
    for (var e = t.return; e !== null && (jr(e) && Q0(t.stateNode, e.stateNode), !Ar(e)); )
      e = e.return;
  }
  function Kn(t) {
    for (var e = t.return; e !== null && (jr(e) && z1(t.stateNode, e.stateNode), !Ar(e)); )
      e = e.return;
  }
  function Ar(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function jr(t) {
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
      St(t, t.return, n);
    }
  }
  function Mr(t, e, a) {
    try {
      var l = t.stateNode;
      c1(l, t.type, a, e), l[me] = e;
    } catch (n) {
      St(t, t.return, n);
    }
  }
  function Dd(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && ka(t.type) || t.tag === 4;
  }
  function Dr(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Dd(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && ka(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Rr(t, e, a, l) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(n, e) : (e = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, e.appendChild(n), a = a._reactRootContainer, a != null || e.onclick !== null || (e.onclick = $e)), oi(t, l), vt = !0;
    else if (n !== 4 && (n === 27 && (oi(t, l), l = null, ka(t.type) && (a = t.stateNode, e = null)), t = t.child, t !== null))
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
  function fi(t, e, a, l) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? a.insertBefore(n, e) : a.appendChild(n), oi(t, l), vt = !0;
    else if (n !== 4 && (n === 27 && (oi(t, l), l = null, ka(t.type) && (a = t.stateNode)), t = t.child, t !== null))
      for (fi(
        t,
        e,
        a,
        l
      ), t = t.sibling; t !== null; )
        fi(
          t,
          e,
          a,
          l
        ), t = t.sibling;
  }
  function Rd(t) {
    var e = t.stateNode, a = t.memoizedProps;
    try {
      for (var l = t.type, n = e.attributes; n.length; )
        e.removeAttributeNode(n[0]);
      ae(e, l, a), e[Wt] = t, e[me] = a;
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
  function Jl(t, e, a, l, n) {
    return ve = 0, Bd(
      t.child,
      e,
      a,
      l,
      n
    );
  }
  function Bd(t, e, a, l, n) {
    for (var u = !1; t !== null; ) {
      if (t.tag === 5) {
        var i = t.stateNode;
        if (l !== null) {
          var c = ys(i);
          l.push(c), c.view && (u = !0);
        } else
          u || ys(i).view && (u = !0);
        di = !0, H0(
          i,
          ve === 0 ? e : e + "_" + ve,
          a
        ), ve++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && n || Bd(
        t.child,
        e,
        a,
        l,
        n
      ) && (u = !0));
      t = t.sibling;
    }
    return u;
  }
  function ta(t, e) {
    for (; t !== null; )
      t.tag === 5 ? B0(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || ta(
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
          var a = e.name;
          e = da(e.default, e.share), e !== "none" && (Jl(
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
      var a = t.stateNode, l = t.memoizedProps, n = fa(l, a), u = da(
        l.default,
        a.paired ? l.share : l.enter
      );
      u !== "none" ? Jl(t, n, u, null, !1) ? (mi(t), a.paired || e || an(t, l.onEnter)) : ta(t.child, !1) : mi(t);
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
              var a = t.memoizedProps, l = a.name;
              if (l != null && l !== "auto") {
                var n = e.get(l);
                if (n !== void 0) {
                  var u = da(
                    a.default,
                    a.share
                  );
                  if (u !== "none" && (Jl(
                    t,
                    l,
                    u,
                    null,
                    !1
                  ) ? (u = t.stateNode, n.paired = u, u.paired = n, an(t, a.onShare)) : ta(t.child, !1)), e.delete(l), e.size === 0) break;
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
      var e = t.memoizedProps, a = fa(e, t.stateNode), l = Ee !== null ? Ee.get(a) : void 0, n = da(
        e.default,
        l !== void 0 ? e.share : e.exit
      );
      n !== "none" && (Jl(t, a, n, null, !1) ? l !== void 0 ? (n = t.stateNode, l.paired = n, n.paired = l, Ee.delete(a), an(t, e.onShare)) : an(t, e.onExit) : ta(t.child, !1)), Ee !== null && Hr(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Br(t), t = t.sibling;
    else
      Ee !== null && Hr(t);
  }
  function qd(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, a = fa(e, t.stateNode);
        e = da(e.default, e.update), t.flags &= -5, e !== "none" && Jl(
          t,
          a,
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
            e.paired !== null && (e.paired = null, ta(t.child, !1));
          }
          qr(t);
        }
        t = t.sibling;
      }
  }
  function hi(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, ta(t.child, !1), qr(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        hi(t), t = t.sibling;
    else qr(t);
  }
  function Vd(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? ta(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && Vd(t), t = t.sibling;
  }
  function Vr(t, e, a, l, n, u, i) {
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
          ve === 0 ? a : a + "_" + ve,
          n
        ), c && (t.flags & 4) !== 0 || (Pe === null && (Pe = []), Pe.push(
          f,
          ve === 0 ? l : l + "_" + ve,
          e.memoizedProps
        )), ve++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && i ? t.flags |= e.flags & 32 : Vr(
        t,
        e.child,
        a,
        l,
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
        var a = t.memoizedProps, l = t.stateNode, n = fa(a, l), u = da(a.default, a.update), i;
        i = t.memoizedState, t.memoizedState = null, l = t;
        var c = t.child;
        ve = 0, n = Vr(
          l,
          c,
          n,
          n,
          u,
          i,
          !1
        ), (t.flags & 4) !== 0 && n && an(t, a.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && Yd(t);
      t = t.sibling;
    }
  }
  var Jt = !1, bt = !1, ea = !1, Yr = !1, Ld = typeof WeakSet == "function" ? WeakSet : Set, $t = null, aa = !1, kn = !1, vi = !1, Lr = !1;
  function Hv(t, e, a) {
    if (t = t.containerInfo, ds = mn, t = Qo(t), Ec(t)) {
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
            var u = n.anchorOffset, i = n.focusNode;
            n = n.focusOffset;
            try {
              l.nodeType, i.nodeType;
            } catch {
              l = null;
              break t;
            }
            var c = 0, f = -1, p = -1, w = 0, T = 0, y = t, S = null;
            e: for (; ; ) {
              for (var U; y !== l || u !== 0 && y.nodeType !== 3 || (f = c + u), y !== i || n !== 0 && y.nodeType !== 3 || (p = c + n), y.nodeType === 3 && (c += y.nodeValue.length), (U = y.firstChild) !== null; )
                S = y, y = U;
              for (; ; ) {
                if (y === t) break e;
                if (S === l && ++w === u && (f = c), S === i && ++T === n && (p = c), (U = y.nextSibling) !== null) break;
                y = S, S = y.parentNode;
              }
              y = U;
            }
            l = f === -1 || p === -1 ? null : { start: f, end: p };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (ms = { focusedElem: t, selectionRange: l }, mn = !1, a = (a & 335544064) === a, $t = e, e = a ? 9270 : 1024; $t !== null; ) {
      if (t = $t, a && (l = t.deletions, l !== null))
        for (u = 0; u < l.length; u++)
          a && Br(l[u]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        a && Ud(t), gi(a);
      else {
        if (t.tag === 22) {
          if (l = t.alternate, t.memoizedState !== null) {
            l !== null && l.memoizedState === null && a && Br(l), gi(a);
            continue;
          } else if (l !== null && l.memoizedState !== null) {
            a && Ud(t), gi(a);
            continue;
          }
        }
        l = t.child, (t.subtreeFlags & e) !== 0 && l !== null ? (l.return = t, $t = l) : (a && qd(t), gi(a));
      }
    }
    Ee = null;
  }
  function gi(t) {
    for (; $t !== null; ) {
      var e = $t, a = t, l = e.alternate, n = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && l !== null) {
            a = void 0, n = l.memoizedProps, l = l.memoizedState;
            var u = e.stateNode;
            try {
              var i = yl(
                e.type,
                n
              );
              a = u.getSnapshotBeforeUpdate(
                i,
                l
              ), u.__reactInternalSnapshotBeforeUpdate = a;
            } catch (c) {
              St(e, e.return, c);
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
          a && l !== null && (a = fa(
            l.memoizedProps,
            l.stateNode
          ), n = e.memoizedProps, n = da(n.default, n.update), n !== "none" && Jl(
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
        l.return = e.return, $t = l;
        break;
      }
      $t = e.return;
    }
  }
  function Gd(t, e, a) {
    var l = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 15:
        la(t, a), l & 4 && Zn(5, a);
        break;
      case 1:
        if (la(t, a), l & 4)
          if (t = a.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (i) {
              St(a, a.return, i);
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
            } catch (i) {
              St(
                a,
                a.return,
                i
              );
            }
          }
        l & 64 && jd(a), l & 512 && Ie(a, a.return);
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
            pf(t, e);
          } catch (i) {
            St(a, a.return, i);
          }
        }
        break;
      case 27:
        e === null && l & 4 && Rd(a);
      case 26:
      case 5:
        la(t, a), e === null && l & 4 && Or(a), l & 512 && Ie(a, a.return);
        break;
      case 12:
        la(t, a);
        break;
      case 31:
        la(t, a), l & 4 && Kd(t, a);
        break;
      case 13:
        la(t, a), l & 4 && kd(t, a), l & 64 && (t = a.memoizedState, t !== null && (t = t.dehydrated, t !== null && (a = Jv.bind(
          null,
          a
        ), A1(t, a))));
        break;
      case 22:
        if (l = a.memoizedState !== null || Jt, !l) {
          var u = e !== null && e.memoizedState !== null || bt;
          e = Jt, n = bt, Jt = l, (bt = u) && !n ? (l = 2, (a.subtreeFlags & 8772) !== 0 && (l |= 1), Qe(
            t,
            a,
            l
          )) : la(t, a), Jt = e, bt = n;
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
  function Qd(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, Qd(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Su(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Mt = null, ge = !1;
  function Ge(t, e, a) {
    for (a = a.child; a !== null; )
      Zd(t, e, a), a = a.sibling;
  }
  function Zd(t, e, a) {
    if (we && typeof we.onCommitFiberUnmount == "function")
      try {
        we.onCommitFiberUnmount(gn, a);
      } catch {
      }
    switch (a.tag) {
      case 26:
        bt || ee(a, e), Ge(
          t,
          e,
          a
        ), a.memoizedState ? a.memoizedState.count-- : a.stateNode && !bt && (a = a.stateNode, a.parentNode.removeChild(a));
        break;
      case 27:
        bt || ee(a, e), Kn(a);
        var l = Mt, n = ge;
        ka(a.type) && (Mt = a.stateNode, ge = !1), Ge(
          t,
          e,
          a
        ), $0(
          a.stateNode,
          a.type,
          a.memoizedProps
        ), Mt = l, ge = n;
        break;
      case 5:
        bt || ee(a, e), Kn(a);
      case 6:
        if (a.tag === 6 && Kn(a), l = Mt, n = ge, Mt = null, Ge(
          t,
          e,
          a
        ), Mt = l, ge = n, Mt !== null)
          if (ge)
            try {
              (Mt.nodeType === 9 ? Mt.body : Mt.nodeName === "HTML" ? Mt.ownerDocument.body : Mt).removeChild(a.stateNode), vt = !0;
            } catch (u) {
              St(
                a,
                e,
                u
              );
            }
          else
            try {
              Mt.removeChild(a.stateNode), vt = !0;
            } catch (u) {
              St(
                a,
                e,
                u
              );
            }
        break;
      case 18:
        Mt !== null && (ge ? (t = Mt, R0(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          a.stateNode
        ), hn(t)) : R0(Mt, a.stateNode));
        break;
      case 4:
        l = Mt, n = ge, Mt = a.stateNode.containerInfo, ge = !0, Ge(
          t,
          e,
          a
        ), Mt = l, ge = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Ya(2, a, e), bt || Ya(4, a, e), Ge(
          t,
          e,
          a
        );
        break;
      case 1:
        bt || (ee(a, e), l = a.stateNode, typeof l.componentWillUnmount == "function" && Od(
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
        bt = (l = bt) || a.memoizedState !== null, Ge(
          t,
          e,
          a
        ), bt = l;
        break;
      case 30:
        ee(a, e), Ge(
          t,
          e,
          a
        );
        break;
      case 7:
        bt || ee(a, e), Ge(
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
        hn(t);
      } catch (a) {
        St(e, e.return, a);
      }
    }
  }
  function kd(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        hn(t);
      } catch (a) {
        St(e, e.return, a);
      }
  }
  function Bv(t) {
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
    var a = Bv(t);
    e.forEach(function(l) {
      if (!a.has(l)) {
        a.add(l);
        var n = $v.bind(null, t, l);
        l.then(n, n);
      }
    });
  }
  function re(t, e, a) {
    var l = e.deletions;
    if (l !== null)
      for (var n = 0; n < l.length; n++) {
        var u = l[n], i = t, c = e, f = c;
        t: for (; f !== null; ) {
          switch (f.tag) {
            case 27:
              if (ka(f.type)) {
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
        Jd(e, t, a), e = e.sibling;
  }
  var Xe = null;
  function Jd(t, e, a) {
    var l = t.alternate, n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (n & 4 && (l = t.updateQueue, l = l !== null ? l.events : null, l !== null))
          for (var u = 0; u < l.length; u++) {
            var i = l[u];
            i.ref.impl = i.nextImpl;
          }
        re(e, t, a), se(t), n & 4 && (Ya(3, t, t.return), Zn(3, t), Ya(5, t, t.return));
        break;
      case 1:
        re(e, t, a), se(t), n & 512 && (bt || l === null || ee(l, l.return)), n & 64 && Jt && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (a = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = a === null ? e : a.concat(e))));
        break;
      case 26:
        if (u = Xe, re(e, t, a), se(t), n & 512 && (bt || l === null || ee(l, l.return)), n & 4)
          if (n = l !== null ? l.memoizedState : null, a = t.memoizedState, l === null)
            if (a === null)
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
                    e = t.type, a = t.memoizedProps, n = u.ownerDocument || u;
                    e: switch (e) {
                      case "title":
                        l = n.getElementsByTagName("title")[0], (!l || l[pn] || l[Wt] || l.namespaceURI === "http://www.w3.org/2000/svg" || l.hasAttribute("itemprop")) && (l = n.createElement(e), n.head.insertBefore(
                          l,
                          n.querySelector("head > title")
                        )), ae(l, e, a), l[Wt] = t, Kt(l), e = l;
                        break t;
                      case "link":
                        if (u = em(
                          "link",
                          "href",
                          n
                        ).get(e + (a.href || ""))) {
                          for (i = 0; i < u.length; i++)
                            if (l = u[i], l.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && l.getAttribute("rel") === (a.rel == null ? null : a.rel) && l.getAttribute("title") === (a.title == null ? null : a.title) && l.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                              u.splice(i, 1);
                              break e;
                            }
                        }
                        l = n.createElement(e), ae(l, e, a), n.head.appendChild(l);
                        break;
                      case "meta":
                        if (u = em(
                          "meta",
                          "content",
                          n
                        ).get(e + (a.content || ""))) {
                          for (i = 0; i < u.length; i++)
                            if (l = u[i], l.getAttribute("content") === (a.content == null ? null : "" + a.content) && l.getAttribute("name") === (a.name == null ? null : a.name) && l.getAttribute("property") === (a.property == null ? null : a.property) && l.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && l.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                              u.splice(i, 1);
                              break e;
                            }
                        }
                        l = n.createElement(e), ae(l, e, a), n.head.appendChild(l);
                        break;
                      default:
                        throw Error(o(468, e));
                    }
                    l[Wt] = t, Kt(l), e = l;
                  }
                  t.stateNode = e;
                }
              else
                Jt || Es(u, t.type, t.stateNode);
            else
              t.stateNode = tm(
                u,
                a,
                t.memoizedProps
              );
          else
            n !== a ? (n === null ? (e = l.stateNode, e === null || bt || e.parentNode.removeChild(e)) : n.count--, a === null ? Jt || Es(u, t.type, t.stateNode) : tm(u, a, t.memoizedProps)) : a === null && t.stateNode !== null && Mr(
              t,
              t.memoizedProps,
              l.memoizedProps
            );
        break;
      case 27:
        re(e, t, a), se(t), n & 512 && (bt || l === null || ee(l, l.return)), l !== null && n & 4 && Mr(
          t,
          t.memoizedProps,
          l.memoizedProps
        );
        break;
      case 5:
        if (u = ea, ea = !1, re(e, t, a), ea = u, se(t), n & 512 && (bt || l === null || ee(l, l.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            jl(e, ""), vt = !0;
          } catch (w) {
            St(t, t.return, w);
          }
        }
        n & 4 && t.stateNode != null && (e = t.memoizedProps, Mr(
          t,
          e,
          l !== null ? l.memoizedProps : e
        )), n & 1024 && (Yr = !0);
        break;
      case 6:
        if (re(e, t, a), se(t), n & 4) {
          if (t.stateNode === null)
            throw Error(o(162));
          e = t.memoizedProps, a = t.stateNode;
          try {
            a.nodeValue = e, vt = !0;
          } catch (w) {
            St(t, t.return, w);
          }
        }
        break;
      case 3:
        if (vt = !1, Mi = null, u = Xe, Xe = au(e.containerInfo), re(e, t, a), Xe = u, se(t), n & 4 && l !== null && l.memoizedState.isDehydrated)
          try {
            hn(e.containerInfo);
          } catch (w) {
            St(t, t.return, w);
          }
        Yr && (Yr = !1, $d(t)), vt = !1;
        break;
      case 4:
        n = ea, ea = Jt, l = ho(), u = Xe, Xe = au(
          t.stateNode.containerInfo
        ), re(e, t, a), se(t), Xe = u, vt && kn && (vi = !0), vt = l, ea = n;
        break;
      case 12:
        re(e, t, a), se(t);
        break;
      case 31:
        re(e, t, a), se(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, yi(t, e)));
        break;
      case 13:
        re(e, t, a), se(t), t.child.flags & 8192 && t.memoizedState !== null != (l !== null && l.memoizedState !== null) && (xi = Se()), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, yi(t, e)));
        break;
      case 22:
        u = t.memoizedState !== null, i = l !== null && l.memoizedState !== null;
        var c = Jt, f = bt, p = ea;
        Jt = c || u, ea = p || u, bt = f || i, re(e, t, a), bt = f, ea = p, Jt = c, se(t), n & 8192 && (e = t.stateNode, e._visibility = u ? e._visibility & -2 : e._visibility | 1, !u || l === null || i || Jt || bt || (e = i || bt, a = Jt, l = bt, Jt = u || Jt, bt = e, La(t, 2), Jt = a, bt = l), !u && ea || Gr(t, u)), n & 4 && (e = t.updateQueue, e !== null && (a = e.retryQueue, a !== null && (e.retryQueue = null, yi(t, a))));
        break;
      case 19:
        re(e, t, a), se(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, yi(t, e)));
        break;
      case 30:
        n & 512 && (bt || l === null || ee(l, l.return)), n = ho(), u = kn, i = (a & 335544064) === a, c = t.memoizedProps, kn = i && da(
          c.default,
          c.update
        ) !== "none", re(e, t, a), se(t), i && l !== null && vt && (t.flags |= 4), kn = u, vt = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (bt || l === null || ee(l, l.return)), l && l.stateNode !== null && (l.stateNode._fragmentFiber = t);
      default:
        re(e, t, a), se(t);
    }
  }
  function se(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var a, l = t.return; l !== null; ) {
          if (Dd(l)) {
            a = l;
            break;
          }
          l = l.return;
        }
        l = null;
        for (var n = t.return; n !== null; ) {
          if (jr(n)) {
            var u = n.stateNode;
            l === null ? l = [u] : l.push(u);
          }
          if (Ar(n)) break;
          n = n.return;
        }
        var i = l;
        if (a == null) throw Error(o(160));
        switch (a.tag) {
          case 27:
            var c = a.stateNode, f = Dr(t);
            fi(
              t,
              f,
              c,
              i
            );
            break;
          case 5:
            var p = a.stateNode;
            a.flags & 32 && (jl(p, ""), a.flags &= -33);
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
            var T = a.stateNode.containerInfo, y = Dr(t);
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
  function $l(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        Fd(e, t), e = e.sibling;
    else Yd(e);
  }
  function Fd(t, e) {
    var a = t.alternate;
    if (a === null) Ur(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (Lr = aa = !1, Hd(), $l(e, t), !aa && !vi) {
            if (t = Pe, t !== null)
              for (var l = 0; l < t.length; l += 3) {
                a = t[l];
                var n = t[l + 1];
                B0(a, t[l + 2]), a = a.ownerDocument.documentElement, a !== null && a.animate(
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
          l = aa, aa = !1, $l(e, t), aa && (vi = !0), aa = l;
          break;
        case 22:
          t.memoizedState === null && (a.memoizedState !== null ? Ur(t, !1) : $l(e, t));
          break;
        case 30:
          l = aa, n = Hd(), aa = !1, $l(e, t), aa && (t.flags |= 4);
          var u = t.memoizedProps, i = t.stateNode;
          e = fa(u, i), i = fa(a.memoizedProps, i);
          var c = da(u.default, u.update);
          c === "none" ? e = !1 : (u = a.memoizedState, a.memoizedState = null, a = t.child, ve = 0, e = Vr(
            t,
            a,
            e,
            i,
            c,
            u,
            !0
          ), ve !== (u === null ? 0 : u.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (an(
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
        Gd(t, e.alternate, e), e = e.sibling;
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
          ee(a, a.return);
          var n = a.stateNode;
          typeof n.componentWillUnmount == "function" && Od(
            a,
            a.return,
            n
          ), La(
            a,
            l
          );
          break;
        case 27:
          (l & 2) !== 0 && $0(
            a.stateNode,
            a.type,
            a.memoizedProps
          );
        case 5:
          ee(a, a.return), a.tag !== 5 && a.tag !== 27 || Kn(a), La(
            a,
            l
          );
          break;
        case 6:
          Kn(a);
          break;
        case 26:
          ee(a, a.return), n = a.stateNode, a.memoizedState !== null || n === null || bt || n.parentNode.removeChild(n), La(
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
          ee(a, a.return), La(
            a,
            l
          );
          break;
        case 7:
          ee(a, a.return);
        default:
          La(
            a,
            l
          );
      }
      t = t.sibling;
    }
  }
  function Qe(t, e, a) {
    for (a = (e.subtreeFlags & 8772) !== 0 ? a : a & -2, e = e.child; e !== null; ) {
      var l = e.alternate, n = t, u = e, i = u.flags, c = (a & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Qe(
            n,
            u,
            a
          ), Zn(4, u);
          break;
        case 1:
          if (Qe(
            n,
            u,
            a
          ), l = u, n = l.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (w) {
              St(l, l.return, w);
            }
          if (l = u, n = l.updateQueue, n !== null) {
            var f = l.stateNode;
            try {
              var p = n.shared.hiddenCallbacks;
              if (p !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < p.length; n++)
                  bf(p[n], f);
            } catch (w) {
              St(l, l.return, w);
            }
          }
          c && i & 64 && jd(u), Ie(u, u.return);
          break;
        case 27:
          (a & 2) !== 0 && Rd(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || Md(u), Qe(
            n,
            u,
            a
          ), c && l === null && i & 4 && Or(u), Ie(u, u.return);
          break;
        case 6:
          Md(u);
          break;
        case 26:
          f = u.stateNode, u.memoizedState !== null || f === null || Jt || Es(
            au(f.ownerDocument),
            u.type,
            f
          ), Qe(
            n,
            u,
            a
          ), c && l === null && i & 4 && Or(u), Ie(u, u.return);
          break;
        case 12:
          Qe(
            n,
            u,
            a
          );
          break;
        case 31:
          Qe(
            n,
            u,
            a
          ), c && i & 4 && Kd(n, u);
          break;
        case 13:
          Qe(
            n,
            u,
            a
          ), c && i & 4 && kd(n, u);
          break;
        case 22:
          u.memoizedState === null && Qe(
            n,
            u,
            a
          ), Ie(u, u.return);
          break;
        case 30:
          Qe(
            n,
            u,
            a
          ), Ie(u, u.return);
          break;
        case 7:
          Ie(u, u.return);
        default:
          Qe(
            n,
            u,
            a
          );
      }
      e = e.sibling;
    }
  }
  function Qr(t, e) {
    var a = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== a && (t != null && t.refCount++, a != null && Mn(a));
  }
  function Zr(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Mn(t));
  }
  function qe(t, e, a, l) {
    var n = (a & 335544064) === a;
    if (e.subtreeFlags & (n ? 10262 : 10256))
      for (e = e.child; e !== null; )
        Wd(
          t,
          e,
          a,
          l
        ), e = e.sibling;
    else n && Vd(e);
  }
  function Wd(t, e, a, l) {
    var n = (a & 335544064) === a;
    n && e.alternate === null && e.return !== null && e.return.alternate !== null && hi(e);
    var u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        qe(
          t,
          e,
          a,
          l
        ), u & 2048 && Zn(9, e);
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
        ), n && Lr && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), u & 2048 && (u = null, e.alternate !== null && (u = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== u && (e.refCount++, u != null && Mn(u)));
        break;
      case 12:
        if (u & 2048) {
          qe(
            t,
            e,
            a,
            l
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
        i = e.stateNode, c = e.alternate, e.memoizedState !== null ? (n && c !== null && c.memoizedState === null && hi(c), i._visibility & 2 ? qe(
          t,
          e,
          a,
          l
        ) : Jn(
          t,
          e
        )) : (n && c !== null && c.memoizedState !== null && hi(e), i._visibility & 2 ? qe(
          t,
          e,
          a,
          l
        ) : (i._visibility |= 2, Fl(
          t,
          e,
          a,
          l,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && Qr(c, e);
        break;
      case 24:
        qe(
          t,
          e,
          a,
          l
        ), u & 2048 && Zr(e.alternate, e);
        break;
      case 30:
        n && (u = e.alternate, u !== null && (ta(u.child, !0), ta(e.child, !0))), qe(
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
      var u = t, i = e, c = a, f = l, p = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Fl(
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
          i.memoizedState !== null ? w._visibility & 2 ? Fl(
            u,
            i,
            c,
            f,
            n
          ) : Jn(
            u,
            i
          ) : (w._visibility |= 2, Fl(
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
          Fl(
            u,
            i,
            c,
            f,
            n
          ), n && p & 2048 && Zr(i.alternate, i);
          break;
        default:
          Fl(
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
        var a = t, l = e, n = l.flags;
        switch (l.tag) {
          case 22:
            Jn(a, l), n & 2048 && Qr(
              l.alternate,
              l
            );
            break;
          case 24:
            Jn(a, l), n & 2048 && Zr(l.alternate, l);
            break;
          default:
            Jn(a, l);
        }
        e = e.sibling;
      }
  }
  var bl = 8192;
  function pl(t, e, a) {
    if (t.subtreeFlags & bl)
      for (t = t.child; t !== null; )
        Id(
          t,
          e,
          a
        ), t = t.sibling;
  }
  function Id(t, e, a) {
    switch (t.tag) {
      case 26:
        pl(
          t,
          e,
          a
        ), t.flags & bl && (t.memoizedState !== null ? X1(
          a,
          Xe,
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
        var l = Xe;
        Xe = au(t.stateNode.containerInfo), pl(
          t,
          e,
          a
        ), Xe = l;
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
        for (var a = 0; a < e.length; a++) {
          var l = e[a];
          $t = l, e0(
            l,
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
        $n(t), t.flags & 2048 && Ya(9, t, t.return);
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
        for (var a = 0; a < e.length; a++) {
          var l = e[a];
          $t = l, e0(
            l,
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
          Ya(8, e, e.return), bi(e);
          break;
        case 22:
          a = e.stateNode, a._visibility & 2 && (a._visibility &= -3, bi(e));
          break;
        default:
          bi(e);
      }
      t = t.sibling;
    }
  }
  function e0(t, e) {
    for (; $t !== null; ) {
      var a = $t;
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
          Mn(a.memoizedState.cache);
      }
      if (l = a.child, l !== null) l.return = a, $t = l;
      else
        t: for (a = t; $t !== null; ) {
          l = $t;
          var n = l.sibling, u = l.return;
          if (Qd(l), l === a) {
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
  var qv = {
    getCacheForType: function(t) {
      var e = It(Yt), a = e.data.get(t);
      return a === void 0 && (a = t(), e.data.set(t, a)), a;
    },
    cacheSignal: function() {
      return It(Yt).controller.signal;
    }
  }, Vv = typeof WeakMap == "function" ? WeakMap : Map, yt = 0, Tt = null, nt = null, it = 0, xt = 0, Ce = null, Ga = !1, Wl = !1, Kr = !1, Sa = 0, Bt = 0, Xa = 0, xl = 0, pi = 0, Ae = 0, Il = 0, Fn = null, ye = null, kr = !1, xi = 0, a0 = 0, Si = 1 / 0, wi = null, Qa = null, Rt = 0, Ze = null, Sl = null, na = 0, Jr = 0, $r = null, l0 = null, Pl = null, tn = null, en = null, Wn = 0, _i = null;
  function je() {
    return (yt & 2) !== 0 && it !== 0 ? it & -it : V.T !== null ? us() : no();
  }
  function n0() {
    if (Ae === 0)
      if ((it & 536870912) === 0 || lt) {
        var t = yu;
        yu <<= 1, (yu & 3932160) === 0 && (yu = 262144), Ae = t;
      } else Ae = 536870912;
    return t = Pt.current, t !== null && (t.flags |= 32), Ae;
  }
  function an(t, e) {
    if (e != null) {
      var a = t.stateNode, l = a.ref;
      l === null && (l = a.ref = q0(
        fa(t.memoizedProps, a)
      )), tn === null && (tn = []), tn.push(e.bind(null, l));
    }
  }
  function be(t, e, a) {
    (t === Tt && (xt === 2 || xt === 9) || t.cancelPendingCommit !== null) && (ln(t, 0), Za(
      t,
      it,
      Ae,
      !1
    )), bn(t, a), ((yt & 2) === 0 || t !== Tt) && (t === Tt && ((yt & 2) === 0 && (xl |= a), Bt === 4 && Za(
      t,
      it,
      Ae,
      !1
    )), ua(t));
  }
  function u0(t, e, a) {
    if ((yt & 6) !== 0) throw Error(o(327));
    var l = !a && (e & 127) === 0 && (e & t.expiredLanes) === 0 || yn(t, e), n = l ? Gv(t, e) : Wr(t, e, !0), u = l;
    do {
      if (n === 0) {
        Wl && !l && Za(t, e, 0, !1);
        break;
      } else {
        if (a = t.current.alternate, u && !Yv(a)) {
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
              if (f && (ln(c, i).flags |= 256), i = Wr(
                c,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (Kr && !f) {
                  c.errorRecoveryDisabledLanes |= u, xl |= u, n = 4;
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
          ln(t, 0), Za(t, e, 0, !0);
          break;
        }
        t: {
          switch (l = t, u = n, u) {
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
                Ae,
                !Ga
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
            if (Za(
              l,
              e,
              Ae,
              !Ga
            ), pu(l, 0, !0) !== 0) break t;
            na = e, l.timeoutHandle = gs(
              i0.bind(
                null,
                l,
                a,
                ye,
                wi,
                kr,
                e,
                Ae,
                xl,
                Il,
                Ga,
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
            l,
            a,
            ye,
            wi,
            kr,
            e,
            Ae,
            xl,
            Il,
            Ga,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    ua(t);
  }
  function i0(t, e, a, l, n, u, i, c, f, p, w, T, y, S) {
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
    ), q && (U = T, q = t.containerInfo, q = (q.nodeType === 9 ? q : q.ownerDocument).__reactViewTransition, q != null && (U.count++, U.waitingForViewTransition = !0, U = uu.bind(U), q.finished.then(U, U))), U = (u & 62914560) === u ? xi - Se() : (u & 4194048) === u ? a0 - Se() : 0, U = Q1(
      T,
      U
    ), U !== null)) {
      na = u, t.cancelPendingCommit = U(
        h0.bind(
          null,
          t,
          e,
          u,
          a,
          l,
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
      ), Za(t, u, i, !p);
      return;
    }
    h0(
      t,
      e,
      u,
      a,
      l,
      n,
      i,
      c,
      f,
      p,
      w,
      T
    );
  }
  function Yv(t) {
    for (var e = t; ; ) {
      var a = e.tag;
      if ((a === 0 || a === 11 || a === 15) && e.flags & 16384 && (a = e.updateQueue, a !== null && (a = a.stores, a !== null)))
        for (var l = 0; l < a.length; l++) {
          var n = a[l], u = n.getSnapshot;
          n = n.value;
          try {
            if (!Te(u(), n)) return !1;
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
    e = Ps(t, e), e &= ~pi, e &= ~xl, t.suspendedLanes |= e, t.pingedLanes &= ~e, l && (t.warmLanes |= e), l = t.expirationTimes;
    for (var n = e; 0 < n; ) {
      var u = 31 - _e(n), i = 1 << u;
      l[u] = -1, n &= ~i;
    }
    a !== 0 && eo(t, a, e);
  }
  function Ni() {
    return (yt & 6) === 0 ? (In(0), !1) : !0;
  }
  function Fr() {
    if (nt !== null) {
      if (xt === 0)
        var t = nt.return;
      else
        t = nt, va = rl = null, nr(t), Xl = null, Un = 0, t = nt;
      for (; t !== null; )
        Ad(t.alternate, t), t = t.return;
      nt = null;
    }
  }
  function ln(t, e) {
    var a = t.timeoutHandle;
    return a !== -1 && (t.timeoutHandle = -1, o1(a)), a = t.cancelPendingCommit, a !== null && (t.cancelPendingCommit = null, a()), na = 0, Fr(), Tt = t, nt = a = ma(t.current, null), it = e, xt = 0, Ce = null, Ga = !1, Wl = yn(t, e), Kr = !1, Il = Ae = pi = xl = Xa = Bt = 0, ye = Fn = null, kr = !1, Sa = Ps(t, e), Mu(), a;
  }
  function c0(t, e) {
    tt = null, V.H = li, e === Gl || e === Xu ? (e = hf(), xt = 3) : e === Zc ? (e = hf(), xt = 4) : xt = e === pr ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, Ce = e, nt === null && (Bt = 1, ni(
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
    return V.H = li, t === null ? li : t;
  }
  function o0() {
    var t = V.A;
    return V.A = qv, t;
  }
  function Ti() {
    Bt = 4, Ga || (it & 4194048) !== it && Pt.current !== null || (Wl = !0), (Xa & 134217727) === 0 && (xl & 134217727) === 0 || Tt === null || Za(
      Tt,
      it,
      Ae,
      !1
    );
  }
  function Wr(t, e, a) {
    var l = yt;
    yt |= 2;
    var n = s0(), u = o0();
    (Tt !== t || it !== e) && (wi = null, ln(t, e)), e = !1;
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
              if (xt = 0, Ce = null, nn(t, c, f, p), a && Wl) {
                i = 0;
                break t;
              }
              break;
            default:
              p = xt, xt = 0, Ce = null, nn(t, c, f, p);
          }
        }
        Lv(), i = Bt;
        break;
      } catch (w) {
        c0(t, w);
      }
    while (!0);
    return e && t.shellSuspendCounter++, va = rl = null, yt = l, V.H = n, V.A = u, nt === null && (Tt = null, it = 0, Mu()), i;
  }
  function Lv() {
    for (; nt !== null; ) f0(nt);
  }
  function Gv(t, e) {
    var a = yt;
    yt |= 2;
    var l = s0(), n = o0();
    Tt !== t || it !== e ? (wi = null, Si = Se() + 500, ln(t, e)) : Wl = yn(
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
                xt !== 2 && xt !== 9 || Tt !== t || (xt = 7), ua(t);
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
                  if (i ? lm(i) : c.stateNode.complete) {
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
        Xv();
        break;
      } catch (w) {
        c0(t, w);
      }
    while (!0);
    return va = rl = null, V.H = l, V.A = n, yt = a, nt !== null ? 0 : (Tt = null, it = 0, Mu(), Bt);
  }
  function Xv() {
    for (; nt !== null && !ih(); )
      f0(nt);
  }
  function f0(t) {
    var e = Ed(t.alternate, t, Sa);
    t.memoizedProps = t.pendingProps, e === null ? zi(t) : nt = e;
  }
  function d0(t) {
    var e = t, a = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = xd(
          a,
          e,
          e.pendingProps,
          e.type,
          void 0,
          it
        );
        break;
      case 11:
        e = xd(
          a,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          it
        );
        break;
      case 5:
        nr(e);
        var l = e;
        l === kt && (lt ? (qu(l), l.tag === 5 && l.stateNode != null && (Ct = l.stateNode)) : (qu(l), lt = !0));
      default:
        Ad(a, e), e = nt = tf(e, Sa), e = Ed(a, e, Sa);
    }
    t.memoizedProps = t.pendingProps, e === null ? zi(t) : nt = e;
  }
  function nn(t, e, a, l) {
    va = rl = null, nr(e), Xl = null, Un = 0;
    var n = e.return;
    try {
      if (jv(
        t,
        n,
        e,
        a,
        it
      )) {
        Bt = 1, ni(
          t,
          Re(a, t.current)
        ), nt = null;
        return;
      }
    } catch (u) {
      if (n !== null) throw nt = n, u;
      Bt = 1, ni(
        t,
        Re(a, t.current)
      ), nt = null;
      return;
    }
    e.flags & 32768 ? (lt || l === 1 ? t = !0 : Wl || (it & 536870912) !== 0 ? t = !1 : (Ga = t = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = Pt.current, l !== null && l.tag === 13 && (l.flags |= 16384))), m0(e, t)) : zi(e);
  }
  function zi(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        m0(
          e,
          Ga
        );
        return;
      }
      t = e.return;
      var a = Rv(
        e.alternate,
        e,
        Sa
      );
      if (a !== null) {
        nt = a;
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
      var a = Uv(t.alternate, t);
      if (a !== null) {
        a.flags &= 32767, nt = a;
        return;
      }
      if (a = t.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !e && (t = t.sibling, t !== null)) {
        nt = t;
        return;
      }
      nt = t = a;
    } while (t !== null);
    Bt = 6, nt = null;
  }
  function h0(t, e, a, l, n, u, i, c, f, p, w, T) {
    t.cancelPendingCommit = null;
    do
      Ei();
    while (Rt !== 0);
    if ((yt & 6) !== 0) throw Error(o(327));
    if (e !== null) {
      if (e === t.current) throw Error(o(177));
      t === Tt && (nt = Tt = null, it = 0), Sl = e, Ze = t, na = a, $r = n, l0 = l, Qv(
        t,
        e,
        a,
        i,
        c,
        f,
        T
      );
    }
  }
  function Qv(t, e, a, l, n, u, i) {
    var c = e.lanes | e.childLanes;
    if (Jr = c, c |= Mc, gh(
      t,
      a,
      c,
      l,
      n,
      u
    ), tn = null, (a & 335544064) === a ? (en = bv(t), l = 10262) : (en = null, l = 10256), (e.subtreeFlags & l) !== 0 || (e.flags & l) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, Fv(vu, function() {
      return es(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), di = !1, l = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || l) {
      l = V.T, V.T = null, n = $.p, $.p = 2, u = yt, yt |= 4;
      try {
        Hv(t, e, a);
      } finally {
        yt = u, $.p = n, V.T = l;
      }
    }
    Rt = 1, di ? Pl = g1(
      i,
      t.containerInfo,
      en,
      Ir,
      Pr,
      Kv,
      ts,
      es,
      Zv
    ) : (Ir(), Pr(), ts());
  }
  function Zv(t) {
    if (Rt !== 0) {
      var e = Ze.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function Kv() {
    Rt === 3 && (Rt = 0, Fd(Sl, Ze), Rt = 4);
  }
  function Ir() {
    if (Rt === 1) {
      Rt = 0;
      var t = Ze, e = Sl, a = na, l = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || l) {
        l = V.T, V.T = null;
        var n = $.p;
        $.p = 2;
        var u = yt;
        yt |= 4;
        try {
          kn = vi = !1, Jd(e, t, a), a = ms;
          var i = Qo(t.containerInfo), c = a.focusedElem, f = a.selectionRange;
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
          yt = u, $.p = n, V.T = l;
        }
      }
      t.current = e, Rt = 2;
    }
  }
  function Pr() {
    if (Rt === 2) {
      Rt = 0;
      var t = Ze, e = Sl, a = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || a) {
        a = V.T, V.T = null;
        var l = $.p;
        $.p = 2;
        var n = yt;
        yt |= 4;
        try {
          Gd(t, e.alternate, e);
        } finally {
          yt = n, $.p = l, V.T = a;
        }
      }
      Rt = 3;
    }
  }
  function ts() {
    if (Rt === 4 || Rt === 3) {
      Rt = 0;
      var t = Pl;
      Pl = null, ch();
      var e = Ze, a = Sl, l = na, n = l0, u = (l & 335544064) === l ? 10262 : 10256;
      if ((a.subtreeFlags & u) !== 0 || (a.flags & u) !== 0 ? Rt = 5 : (Rt = 0, Sl = Ze = null, v0(e, e.pendingLanes)), u = e.pendingLanes, u === 0 && (Qa = null), sc(l), a = a.stateNode, we && typeof we.onCommitFiberRoot == "function")
        try {
          we.onCommitFiberRoot(
            gn,
            a,
            void 0,
            (a.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        a = V.T, u = $.p, $.p = 2, V.T = null;
        try {
          for (var i = e.onRecoverableError, c = 0; c < n.length; c++) {
            var f = n[c];
            i(f.value, {
              componentStack: f.stack
            });
          }
        } finally {
          V.T = a, $.p = u;
        }
      }
      if (n = tn, i = en, en = null, n !== null && (tn = null, i === null && (i = []), t !== null))
        for (f = 0; f < n.length; f++)
          a = (0, n[f])(
            i
          ), a !== void 0 && t.finished.finally(a);
      (na & 3) !== 0 && Ei(), ua(e), u = e.pendingLanes, (l & 261930) !== 0 && (u & 42) !== 0 ? e === _i ? Wn++ : (Wn = 0, _i = e) : (Wn = 0, _i = null), In(0);
    }
  }
  function v0(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Mn(e)));
  }
  function Ei() {
    return Pl !== null && (Pl.skipTransition(), Pl = null), Ir(), Pr(), ts(), es();
  }
  function es() {
    if (Rt !== 5) return !1;
    var t = Ze, e = Jr;
    Jr = 0;
    var a = sc(na), l = V.T, n = $.p;
    try {
      $.p = 32 > a ? 32 : a, V.T = null, a = $r, $r = null;
      var u = Ze, i = na;
      if (Rt = 0, Sl = Ze = null, na = 0, (yt & 6) !== 0) throw Error(o(331));
      var c = yt;
      if (yt |= 4, t0(u.current), Wd(
        u,
        u.current,
        i,
        a
      ), yt = c, In(0, !1), we && typeof we.onPostCommitFiberRoot == "function")
        try {
          we.onPostCommitFiberRoot(gn, u);
        } catch {
        }
      return !0;
    } finally {
      $.p = n, V.T = l, v0(t, e);
    }
  }
  function g0(t, e, a) {
    e = Re(a, e), e = br(t.stateNode, e, 2), t = Ha(t, e, 2), t !== null && (bn(t, 2), ua(t));
  }
  function St(t, e, a) {
    if (t.tag === 3)
      g0(t, t, a);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          g0(
            e,
            t,
            a
          );
          break;
        } else if (e.tag === 1) {
          var l = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Qa === null || !Qa.has(l))) {
            t = Re(a, t), a = dd(2), l = Ha(e, a, 2), l !== null && (md(
              a,
              l,
              e,
              t
            ), bn(l, 2), ua(l));
            break;
          }
        }
        e = e.return;
      }
  }
  function as(t, e, a) {
    var l = t.pingCache;
    if (l === null) {
      l = t.pingCache = new Vv();
      var n = /* @__PURE__ */ new Set();
      l.set(e, n);
    } else
      n = l.get(e), n === void 0 && (n = /* @__PURE__ */ new Set(), l.set(e, n));
    n.has(a) || (Kr = !0, n.add(a), t = kv.bind(null, t, e, a), e.then(t, t));
  }
  function kv(t, e, a) {
    var l = t.pingCache;
    l !== null && l.delete(e), t.pingedLanes |= t.suspendedLanes & a, t.warmLanes &= ~a, Tt === t && (it & a) === a && ((Bt === 4 || Bt === 3 && (it & 62914560) === it && 300 > Se() - xi) && (yt & 2) === 0 ? ln(t, 0) : pi |= a, Il === it && (Il = 0)), ua(t);
  }
  function y0(t, e) {
    e === 0 && (e = to()), t = ul(t, e), t !== null && (bn(t, e), ua(t));
  }
  function Jv(t) {
    var e = t.memoizedState, a = 0;
    e !== null && (a = e.retryLane), y0(t, a);
  }
  function $v(t, e) {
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
    l !== null && l.delete(e), y0(t, a);
  }
  function Fv(t, e) {
    return uc(t, e);
  }
  var un = null, cn = null, ls = !1, Ci = !1, ns = !1, Ka = 0;
  function ua(t) {
    t !== cn && t.next === null && (cn === null ? un = cn = t : cn = cn.next = t), Ci = !0, ls || (ls = !0, Iv());
  }
  function In(t, e) {
    if (!ns && Ci) {
      ns = !0;
      do
        for (var a = !1, l = un; l !== null; ) {
          if (t !== 0) {
            var n = l.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var i = l.suspendedLanes, c = l.pingedLanes;
              u = (1 << 31 - _e(42 | t) + 1) - 1, u &= n & ~(i & ~c), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (a = !0, S0(l, u));
          } else
            u = it, u = pu(
              l,
              l === Tt ? u : 0,
              l.cancelPendingCommit !== null || l.timeoutHandle !== -1
            ), (u & 3) === 0 || yn(l, u) || (a = !0, S0(l, u));
          l = l.next;
        }
      while (a);
      ns = !1;
    }
  }
  function Wv() {
    b0();
  }
  function b0() {
    Ci = ls = !1;
    var t = 0;
    Ka !== 0 && s1() && (t = Ka);
    for (var e = Se(), a = null, l = un; l !== null; ) {
      var n = l.next, u = p0(l, e);
      u === 0 ? (l.next = null, a === null ? un = n : a.next = n, n === null && (cn = a)) : (a = l, (t !== 0 || (u & 3) !== 0) && (Ci = !0)), l = n;
    }
    Rt !== 0 && Rt !== 5 || In(t), Ka !== 0 && (Ka = 0);
  }
  function p0(t, e) {
    for (var a = t.suspendedLanes, l = t.pingedLanes, n = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
      var i = 31 - _e(u), c = 1 << i, f = n[i];
      f === -1 ? ((c & a) === 0 || (c & l) !== 0) && (n[i] = vh(c, e)) : f <= e && (t.expiredLanes |= c), u &= ~c;
    }
    if (e = Tt, a = it, a = pu(
      t,
      t === e ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), l = t.callbackNode, a === 0 || t === e && (xt === 2 || xt === 9) || t.cancelPendingCommit !== null)
      return l !== null && l !== null && ic(l), t.callbackNode = null, t.callbackPriority = 0;
    if ((a & 3) === 0 || yn(t, a)) {
      if (e = a & -a, e === t.callbackPriority) return e;
      switch (l !== null && ic(l), sc(a)) {
        case 2:
        case 8:
          a = Ws;
          break;
        case 32:
          a = vu;
          break;
        case 268435456:
          a = Is;
          break;
        default:
          a = vu;
      }
      return l = x0.bind(null, t), a = uc(a, l), t.callbackPriority = e, t.callbackNode = a, e;
    }
    return l !== null && l !== null && ic(l), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function x0(t, e) {
    if (Rt !== 0 && Rt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var a = t.callbackNode;
    if (Ei() && t.callbackNode !== a)
      return null;
    var l = it;
    return l = pu(
      t,
      t === Tt ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), l === 0 ? null : (u0(t, l, e), p0(t, Se()), t.callbackNode != null && t.callbackNode === a ? x0.bind(null, t) : null);
  }
  function S0(t, e) {
    if (Ei()) return null;
    u0(t, e, !0);
  }
  function Iv() {
    f1(function() {
      (yt & 6) !== 0 ? uc(
        Fs,
        Wv
      ) : b0();
    });
  }
  function us() {
    if (Ka === 0) {
      var t = fl;
      t === 0 && (t = gu, gu <<= 1, (gu & 261888) === 0 && (gu = 256)), Ka = t;
    }
    return Ka;
  }
  function w0(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Nu(t);
  }
  function Pv(t, e, a, l, n) {
    if (e === "submit" && a && a.stateNode === n) {
      var u = w0(
        (n[me] || null).action
      ), i = l.submitter;
      i && (e = (e = i[me] || null) ? w0(e.formAction) : i.getAttribute("formAction"), e !== null && (u = e, i = null));
      var c = new Cu(
        "action",
        "action",
        null,
        l,
        n
      );
      t.push({
        event: c,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (l.defaultPrevented) {
                if (Ka !== 0) {
                  var f = new FormData(n, i);
                  mr(
                    a,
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
                  a,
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
    var cs = Oc[is], t1 = cs.toLowerCase(), e1 = cs[0].toUpperCase() + cs.slice(1);
    Le(
      t1,
      "on" + e1
    );
  }
  Le(ko, "onAnimationEnd"), Le(Jo, "onAnimationIteration"), Le($o, "onAnimationStart"), Le("dblclick", "onDoubleClick"), Le("focusin", "onFocus"), Le("focusout", "onBlur"), Le(ov, "onTransitionRun"), Le(fv, "onTransitionStart"), Le(dv, "onTransitionCancel"), Le(Fo, "onTransitionEnd"), Cl("onMouseEnter", ["mouseout", "mouseover"]), Cl("onMouseLeave", ["mouseout", "mouseover"]), Cl("onPointerEnter", ["pointerout", "pointerover"]), Cl("onPointerLeave", ["pointerout", "pointerover"]), al(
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
  var Pn = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), a1 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Pn)
  );
  function _0(t, e) {
    e = (e & 4) !== 0;
    for (var a = 0; a < t.length; a++) {
      var l = t[a], n = l.event;
      l = l.listeners;
      t: {
        var u = void 0;
        if (e)
          for (var i = l.length - 1; 0 <= i; i--) {
            var c = l[i], f = c.instance, p = c.currentTarget;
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
          for (i = 0; i < l.length; i++) {
            if (c = l[i], f = c.instance, p = c.currentTarget, c = c.listener, f !== u && n.isPropagationStopped())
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
    var a = e[io];
    a === void 0 && (a = e[io] = /* @__PURE__ */ new Set());
    var l = t + "__bubble";
    a.has(l) || (N0(e, t, 2, !1), a.add(l));
  }
  function rs(t, e, a) {
    var l = 0;
    e && (l |= 4), N0(
      a,
      t,
      l,
      e
    );
  }
  var Ai = "_reactListening" + Math.random().toString(36).slice(2);
  function ss(t) {
    if (!t[Ai]) {
      t[Ai] = !0, so.forEach(function(a) {
        a !== "selectionchange" && (a1.has(a) || rs(a, !1, t), rs(a, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Ai] || (e[Ai] = !0, rs("selectionchange", !1, e));
    }
  }
  function N0(t, e, a, l) {
    switch (mm(e)) {
      case 2:
        var n = J1;
        break;
      case 8:
        n = $1;
        break;
      default:
        n = As;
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
    var u = l;
    if ((e & 1) === 0 && (e & 2) === 0 && l !== null)
      t: for (; ; ) {
        if (l === null) return;
        var i = l.tag;
        if (i === 3 || i === 4) {
          var c = l.stateNode.containerInfo;
          if (c === n) break;
          if (i === 4)
            for (i = l.return; i !== null; ) {
              var f = i.tag;
              if ((f === 3 || f === 4) && i.stateNode.containerInfo === n)
                return;
              i = i.return;
            }
          for (; c !== null; ) {
            if (i = el(c), i === null) return;
            if (f = i.tag, f === 5 || f === 6 || f === 26 || f === 27) {
              l = u = i;
              continue t;
            }
            c = c.parentNode;
          }
        }
        l = l.return;
      }
    _o(function() {
      var p = u, w = vc(a), T = [];
      t: {
        var y = Wo.get(t);
        if (y !== void 0) {
          var S = Cu, U = t;
          switch (t) {
            case "keypress":
              if (zu(a) === 0) break t;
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
              if (a.button === 2) break t;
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
            case ko:
            case Jo:
            case $o:
              S = Oh;
              break;
            case Fo:
              S = kh;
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
            a,
            w
          ), T.push({ event: y, listeners: q }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (S = t === "mouseover" || t === "pointerover", y = t === "mouseout" || t === "pointerout", S && a !== hc && (U = a.relatedTarget || a.fromElement) && (el(U) || U[Tl]))
            break t;
          (y || S) && (U = w.window === w ? w : (S = w.ownerDocument) ? S.defaultView || S.parentWindow : window, y ? (S = a.relatedTarget || a.toElement, y = p, S = S ? el(S) : null, S !== null && (et = _(S), q = S.tag, S !== et || q !== 5 && q !== 27 && q !== 6) && (S = null)) : (y = null, S = p), y !== S && (q = zo, N = "onMouseLeave", b = "onMouseEnter", m = "mouse", (t === "pointerout" || t === "pointerover") && (q = Co, N = "onPointerLeave", b = "onPointerEnter", m = "pointer"), et = y == null ? U : xn(y), x = S == null ? U : xn(S), U = new q(
            N,
            m + "leave",
            y,
            a,
            w
          ), U.target = et, U.relatedTarget = x, N = null, el(w) === p && (q = new q(
            b,
            m + "enter",
            S,
            a,
            w
          ), q.target = x, q.relatedTarget = et, N = q), et = N, q = y && S ? Dt(
            y,
            S,
            l1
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
              B = cv;
            else {
              B = uv;
              var ct = nv;
            }
          else
            S = y.nodeName, !S || S.toLowerCase() !== "input" || y.type !== "checkbox" && y.type !== "radio" ? p && mc(p.elementType) && (B = Ho) : B = iv;
          if (B && (B = B(t, p))) {
            Uo(
              T,
              B,
              a,
              w
            );
            break t;
          }
          ct && ct(t, y, p);
        }
        switch (ct = p ? xn(p) : window, t) {
          case "focusin":
            (Ro(ct) || ct.contentEditable === "true") && (Rl = ct, Cc = p, An = null);
            break;
          case "focusout":
            An = Cc = Rl = null;
            break;
          case "mousedown":
            Ac = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Ac = !1, Zo(T, a, w);
            break;
          case "selectionchange":
            if (sv) break;
          case "keydown":
          case "keyup":
            Zo(T, a, w);
        }
        var Y;
        if (_c)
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
          Dl ? Mo(t, a) && (K = "onCompositionEnd") : t === "keydown" && a.keyCode === 229 && (K = "onCompositionStart");
        K && (Ao && a.locale !== "ko" && (Dl || K !== "onCompositionStart" ? K === "onCompositionEnd" && Dl && (Y = No()) : (Ea = w, bc = "value" in Ea ? Ea.value : Ea.textContent, Dl = !0)), ct = ji(p, K), 0 < ct.length && (K = new Eo(
          K,
          t,
          null,
          a,
          w
        ), T.push({ event: K, listeners: ct }), Y ? K.data = Y : (Y = Do(a), Y !== null && (K.data = Y)))), (Y = Ph ? tv(t, a) : ev(t, a)) && (K = ji(p, "onBeforeInput"), 0 < K.length && (ct = new Eo(
          "onBeforeInput",
          "beforeinput",
          null,
          a,
          w
        ), T.push({
          event: ct,
          listeners: K
        }), ct.data = Y)), Pv(
          T,
          t,
          p,
          a,
          w
        );
      }
      _0(T, e);
    });
  }
  function tu(t, e, a) {
    return {
      instance: t,
      listener: e,
      currentTarget: a
    };
  }
  function ji(t, e) {
    for (var a = e + "Capture", l = []; t !== null; ) {
      var n = t, u = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || u === null || (n = Sn(t, a), n != null && l.unshift(
        tu(t, n, u)
      ), n = Sn(t, e), n != null && l.push(
        tu(t, n, u)
      )), t.tag === 3) return l;
      t = t.return;
    }
    return [];
  }
  function l1(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function T0(t, e, a, l, n) {
    for (var u = e._reactName, i = []; a !== null && a !== l; ) {
      var c = a, f = c.alternate, p = c.stateNode;
      if (c = c.tag, f !== null && f === l) break;
      c !== 5 && c !== 26 && c !== 27 || p === null || (f = p, n ? (p = Sn(a, u), p != null && i.unshift(
        tu(a, p, f)
      )) : n || (p = Sn(a, u), p != null && i.push(
        tu(a, p, f)
      ))), a = a.return;
    }
    i.length !== 0 && t.push({ event: e, listeners: i });
  }
  var n1 = /\r\n?/g, u1 = /\u0000|\uFFFD/g;
  function z0(t) {
    return (typeof t == "string" ? t : "" + t).replace(n1, `
`).replace(u1, "");
  }
  function E0(t, e) {
    return e = z0(e), z0(t) === e;
  }
  function wt(t, e, a, l, n, u) {
    switch (a) {
      case "children":
        if (typeof l == "string")
          e === "body" || e === "textarea" && l === "" || jl(t, l);
        else if (typeof l == "number" || typeof l == "bigint")
          e !== "body" && jl(t, "" + l);
        else return;
        break;
      case "className":
        _u(t, "class", l);
        break;
      case "tabIndex":
        _u(t, "tabindex", l);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        _u(t, a, l);
        break;
      case "style":
        So(t, l, u);
        return;
      case "data":
        if (e !== "object") {
          _u(t, "data", l);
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
        l = Nu(l), t.setAttribute(a, l);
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
          typeof u == "function" && (a === "formAction" ? (e !== "input" && wt(t, e, "name", n.name, n, null), wt(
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
        if (l == null || typeof l == "symbol" || typeof l == "boolean") {
          t.removeAttribute(a);
          break;
        }
        l = Nu(l), t.setAttribute(a, l);
        break;
      case "onClick":
        l != null && (t.onclick = $e);
        return;
      case "onScroll":
        l != null && ut("scroll", t);
        return;
      case "onScrollEnd":
        l != null && ut("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(o(61));
          if (a = l.__html, a != null) {
            if (n.children != null) throw Error(o(60));
            u?.__html !== a && (t.innerHTML = a);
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
        a = Nu(l), t.setAttributeNS(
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
        ut("beforetoggle", t), ut("toggle", t), wu(t, "popover", l);
        break;
      case "xlinkActuate":
        sa(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          l
        );
        break;
      case "xlinkArcrole":
        sa(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          l
        );
        break;
      case "xlinkRole":
        sa(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          l
        );
        break;
      case "xlinkShow":
        sa(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          l
        );
        break;
      case "xlinkTitle":
        sa(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          l
        );
        break;
      case "xlinkType":
        sa(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          l
        );
        break;
      case "xmlBase":
        sa(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          l
        );
        break;
      case "xmlLang":
        sa(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          l
        );
        break;
      case "xmlSpace":
        sa(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          l
        );
        break;
      case "is":
        wu(t, "is", l);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N")
          a = Nh.get(a) || a, wu(t, a, l);
        else return;
    }
    vt = !0;
  }
  function fs(t, e, a, l, n, u) {
    switch (a) {
      case "style":
        So(t, l, u);
        return;
      case "dangerouslySetInnerHTML":
        if (l != null) {
          if (typeof l != "object" || !("__html" in l))
            throw Error(o(61));
          if (a = l.__html, a != null) {
            if (n.children != null) throw Error(o(60));
            u?.__html !== a && (t.innerHTML = a);
          }
        }
        break;
      case "children":
        if (typeof l == "string") jl(t, l);
        else if (typeof l == "number" || typeof l == "bigint")
          jl(t, "" + l);
        else return;
        break;
      case "onScroll":
        l != null && ut("scroll", t);
        return;
      case "onScrollEnd":
        l != null && ut("scrollend", t);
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
        if (!oo.hasOwnProperty(a))
          t: {
            if (a[0] === "o" && a[1] === "n" && (n = a.endsWith("Capture"), u = a.slice(2, n ? a.length - 7 : void 0), e = t[me] || null, e = e != null ? e[a] : null, typeof e == "function" && t.removeEventListener(u, e, n), typeof l == "function")) {
              typeof e != "function" && e !== null && (a in t ? t[a] = null : t.hasAttribute(a) && t.removeAttribute(a)), t.addEventListener(u, l, n);
              break t;
            }
            vt = !0, a in t ? t[a] = l : l === !0 ? t.setAttribute(a, "") : wu(t, a, l);
          }
        return;
    }
    vt = !0;
  }
  function ae(t, e, a) {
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
        var l = !1, n = !1, u;
        for (u in a)
          if (a.hasOwnProperty(u)) {
            var i = a[u];
            if (i != null)
              switch (u) {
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
                  wt(t, e, u, i, a, null);
              }
          }
        n && wt(t, e, "srcSet", a.srcSet, a, null), l && wt(t, e, "src", a.src, a, null);
        return;
      case "input":
        ut("invalid", t);
        var c = u = i = n = null, f = null, p = null;
        for (l in a)
          if (a.hasOwnProperty(l)) {
            var w = a[l];
            if (w != null)
              switch (l) {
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
                  wt(t, e, l, w, a, null);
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
        ut("invalid", t), l = i = u = null;
        for (n in a)
          if (a.hasOwnProperty(n) && (c = a[n], c != null))
            switch (n) {
              case "value":
                u = c;
                break;
              case "defaultValue":
                i = c;
                break;
              case "multiple":
                l = c;
              default:
                wt(t, e, n, c, a, null);
            }
        e = u, a = i, t.multiple = !!l, e != null ? Al(t, !!l, e, !1) : a != null && Al(t, !!l, a, !0);
        return;
      case "textarea":
        ut("invalid", t), u = n = l = null;
        for (i in a)
          if (a.hasOwnProperty(i) && (c = a[i], c != null))
            switch (i) {
              case "value":
                l = c;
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
                wt(t, e, i, c, a, null);
            }
        po(t, l, n, u);
        return;
      case "option":
        for (f in a)
          if (a.hasOwnProperty(f) && (l = a[f], l != null))
            switch (f) {
              case "selected":
                t.selected = l && typeof l != "function" && typeof l != "symbol";
                break;
              default:
                wt(t, e, f, l, a, null);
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
        for (l = 0; l < Pn.length; l++)
          ut(Pn[l], t);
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
        for (p in a)
          if (a.hasOwnProperty(p) && (l = a[p], l != null))
            switch (p) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, e));
              default:
                wt(t, e, p, l, a, null);
            }
        return;
      default:
        if (mc(e)) {
          for (w in a)
            a.hasOwnProperty(w) && (l = a[w], l !== void 0 && fs(
              t,
              e,
              w,
              l,
              a,
              void 0
            ));
          return;
        }
    }
    for (c in a)
      a.hasOwnProperty(c) && (l = a[c], l != null && wt(t, e, c, l, a, null));
  }
  var i1 = {};
  function c1(t, e, a, l) {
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
        for (S in a) {
          var T = a[S];
          if (a.hasOwnProperty(S) && T != null)
            switch (S) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                f = T;
              default:
                l.hasOwnProperty(S) || wt(t, e, S, null, l, T);
            }
        }
        for (var y in l) {
          var S = l[y];
          if (T = a[y], l.hasOwnProperty(y) && (S != null || T != null))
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
                  l,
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
        for (u in a)
          if (f = a[u], a.hasOwnProperty(u) && f != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                S = f;
              default:
                l.hasOwnProperty(u) || wt(
                  t,
                  e,
                  u,
                  null,
                  l,
                  f
                );
            }
        for (n in l)
          if (u = l[n], f = a[n], l.hasOwnProperty(n) && (u != null || f != null))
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
                  l,
                  f
                );
            }
        e = c, a = i, l = S, y != null ? Al(t, !!a, y, !1) : !!l != !!a && (e != null ? Al(t, !!a, e, !0) : Al(t, !!a, a ? [] : "", !1));
        return;
      case "textarea":
        S = y = null;
        for (c in a)
          if (n = a[c], a.hasOwnProperty(c) && n != null && !l.hasOwnProperty(c))
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                wt(t, e, c, null, l, n);
            }
        for (i in l)
          if (n = l[i], u = a[i], l.hasOwnProperty(i) && (n != null || u != null))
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
                n !== u && wt(t, e, i, n, l, u);
            }
        bo(t, y, S);
        return;
      case "option":
        for (var U in a)
          if (y = a[U], a.hasOwnProperty(U) && y != null && !l.hasOwnProperty(U))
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
                  l,
                  y
                );
            }
        for (f in l)
          if (y = l[f], S = a[f], l.hasOwnProperty(f) && y !== S && (y != null || S != null))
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
                  l,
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
        for (var q in a)
          y = a[q], a.hasOwnProperty(q) && y != null && !l.hasOwnProperty(q) && wt(t, e, q, null, l, y);
        for (p in l)
          if (y = l[p], S = a[p], l.hasOwnProperty(p) && y !== S && (y != null || S != null))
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
                  l,
                  S
                );
            }
        return;
      default:
        if (mc(e)) {
          for (var et in a)
            y = a[et], a.hasOwnProperty(et) && y !== void 0 && !l.hasOwnProperty(et) && fs(
              t,
              e,
              et,
              void 0,
              l,
              y
            );
          for (w in l)
            y = l[w], S = a[w], !l.hasOwnProperty(w) || y === S || y === void 0 && S === void 0 || fs(
              t,
              e,
              w,
              y,
              l,
              S
            );
          return;
        }
    }
    for (var b in a)
      y = a[b], a.hasOwnProperty(b) && y != null && !l.hasOwnProperty(b) && wt(t, e, b, null, l, y);
    for (T in l)
      y = l[T], S = a[T], !l.hasOwnProperty(T) || y === S || y == null && S == null || wt(t, e, T, y, l, S);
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
  function r1() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, a = performance.getEntriesByType("resource"), l = 0; l < a.length; l++) {
        var n = a[l], u = n.transferSize, i = n.initiatorType, c = n.duration;
        if (u && c && C0(i)) {
          for (i = 0, c = n.responseEnd, l += 1; l < a.length; l++) {
            var f = a[l], p = f.startTime;
            if (p > c) break;
            var w = f.transferSize, T = f.initiatorType;
            w && C0(T) && (f = f.responseEnd, i += w * (f < c ? 1 : (c - p) / (f - p)));
          }
          if (--l, e += 8 * (u + i) / (n.duration / 1e3), t++, 10 < t) break;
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
  function O0(t, e, a, l) {
    return a = eu(
      a
    ).createElement(t), a[Wt] = l, a[me] = e, ae(a, t, e), Kt(a), a;
  }
  function hs(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var vs = null;
  function s1() {
    var t = window.event;
    return t && t.type === "popstate" ? t === vs ? !1 : (vs = t, !0) : (vs = null, !1);
  }
  var gs = typeof setTimeout == "function" ? setTimeout : void 0, o1 = typeof clearTimeout == "function" ? clearTimeout : void 0, M0 = typeof Promise == "function" ? Promise : void 0, D0 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : gs, f1 = typeof queueMicrotask == "function" ? queueMicrotask : typeof M0 < "u" ? function(t) {
    return M0.resolve(null).then(t).catch(d1);
  } : gs;
  function d1(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function ka(t) {
    return t === "head";
  }
  function R0(t, e) {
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
          Ns(
            t.ownerDocument.documentElement
          );
        else if (a === "head") {
          a = t.ownerDocument.head, Ns(a);
          for (var u = a.firstChild; u; ) {
            var i = u.nextSibling, c = u.nodeName;
            u[pn] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && u.rel.toLowerCase() === "stylesheet" || a.removeChild(u), u = i;
          }
        } else
          a === "body" && Ns(t.ownerDocument.body);
      a = n;
    } while (a);
    hn(e);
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
  function H0(t, e, a) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, a != null && (t.style.viewTransitionClass = a), a = getComputedStyle(t), a.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var l = 1;
      else
        for (var n = l = 0; n < e.length; n++) {
          var u = e[n];
          0 < u.width && 0 < u.height && l++;
        }
      l === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + a.paddingTop, t.marginBottom = "-" + a.paddingBottom);
    }
  }
  function B0(t, e) {
    t = t.style, e = e.style;
    var a = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), a = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = a == null || typeof a == "boolean" ? "" : ("" + a).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (a = e.display, t.display = a == null || typeof a == "boolean" ? "" : a, a = e.margin, a != null ? t.margin = a : (a = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = a == null || typeof a == "boolean" ? "" : a, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function m1(t, e, a) {
    return a = a.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= a.innerHeight && t.left <= a.innerWidth
    };
  }
  function ys(t) {
    var e = t.getBoundingClientRect(), a = getComputedStyle(t);
    return m1(e, a, t);
  }
  function h1(t) {
    return t.documentElement.clientHeight;
  }
  function v1(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function g1(t, e, a, l, n, u, i, c, f) {
    var p = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var w = p.startViewTransition({
        update: function() {
          var y = p.defaultView, S = y.navigation && y.navigation.transition, U = p.fonts.status;
          l();
          var q = [];
          if (U === "loaded" && (h1(p), p.fonts.status === "loading" && q.push(p.fonts.ready)), U = q.length, t !== null)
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
                    v1.bind(x)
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
        types: a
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
            l(), n(), i();
          }
        }
      ), w.finished.finally(function() {
        for (var y = 0; y < T.length; y++)
          T[y].cancel();
        p.__reactViewTransition === w && (p.__reactViewTransition = null), c();
      }), w;
    } catch {
      return l(), n(), i(), null;
    }
  }
  function wl(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  wl.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : J({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, wl.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, a = t.getAnimations({ subtree: !0 }), l = [], n = 0; n < a.length; n++) {
      var u = a[n].effect;
      u !== null && u.target === t && u.pseudoElement === e && l.push(a[n]);
    }
    return l;
  }, wl.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function q0(t) {
    return {
      name: t,
      group: new wl("group", t),
      imagePair: new wl("image-pair", t),
      old: new wl("old", t),
      new: new wl("new", t)
    };
  }
  function Oe(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Oe.prototype.addEventListener = function(t, e, a) {
    var l = null, n = null;
    if (!(a != null && typeof a != "boolean" && (l = a.signal || null, l !== null && l.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (Y0(u, t, e, a) === -1) {
        var i = this, c = e;
        a != null && typeof a != "boolean" && a.once === !0 && (c = function(f) {
          i.removeEventListener(
            t,
            e,
            a
          ), typeof e == "function" ? e.call(this, f) : e.handleEvent(f);
        }), l !== null && (n = i.removeEventListener.bind(
          i,
          t,
          e,
          a
        ), l.addEventListener("abort", n, { once: !0 }), n = l.removeEventListener.bind(l, "abort", n)), l = rn(a), u.push({
          type: t,
          listener: e,
          optionsOrUseCapture: a,
          attachedListener: c,
          cleanup: n
        }), h(
          this._fragmentFiber.child,
          !1,
          y1,
          t,
          c,
          l
        );
      }
      this._eventListeners = u;
    }
  };
  function y1(t, e, a, l) {
    return W(t).addEventListener(
      e,
      a,
      l
    ), !1;
  }
  Oe.prototype.removeEventListener = function(t, e, a) {
    var l = this._eventListeners;
    if (l !== null && (e = Y0(
      l,
      t,
      e,
      a
    ), e !== -1)) {
      var n = l[e];
      a = n.attachedListener;
      var u = n.cleanup;
      n = rn(n.optionsOrUseCapture), h(
        this._fragmentFiber.child,
        !1,
        b1,
        t,
        a,
        n
      ), l.splice(e, 1), u !== null && u();
    }
  };
  function b1(t, e, a, l) {
    return W(t).removeEventListener(
      e,
      a,
      l
    ), !1;
  }
  function rn(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function V0(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function Y0(t, e, a, l) {
    if (t.length === 0) return -1;
    l = V0(l);
    for (var n = 0; n < t.length; n++) {
      var u = t[n];
      if (u.type === e && u.listener === a && V0(u.optionsOrUseCapture) === l)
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
    var a = this._eventListeners;
    if (a !== null && 0 < a.length || !t.bubbles) {
      var l = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (a)
        for (var n = 0; n < a.length; n++) {
          var u = a[n];
          l.addEventListener(
            u.type,
            u.attachedListener,
            rn(u.optionsOrUseCapture)
          );
        }
      if (e.appendChild(l), t = l.dispatchEvent(t), a)
        for (n = 0; n < a.length; n++)
          u = a[n], l.removeEventListener(
            u.type,
            u.attachedListener,
            rn(u.optionsOrUseCapture)
          );
      return e.removeChild(l), t;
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
    return t.tag === 6 ? !1 : (t = W(t), j1(t, e));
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
    for (var a = e.length - 1; 0 <= a && !L0(e[a], t); a--) ;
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
      p1,
      t,
      void 0,
      void 0
    ));
  };
  function p1(t, e) {
    return t.tag === 6 ? !1 : (t = W(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Oe.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), h(
      this._fragmentFiber.child,
      !1,
      x1,
      t,
      void 0,
      void 0
    );
  };
  function x1(t, e) {
    return t.tag === 6 || (t = W(t), e.observe(t)), !1;
  }
  Oe.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), h(
        this._fragmentFiber.child,
        !1,
        S1,
        t,
        void 0,
        void 0
      );
      for (var a = e = 0; a < Ke.length; a++) {
        var l = Ke[a];
        l.fragmentInstance === this && l.observer === t ? t.unobserve(l.instance) : Ke[e++] = l;
      }
      Ke.length = e;
    }
  };
  function S1(t, e) {
    return t.tag === 6 || (t = W(t), e.unobserve(t)), !1;
  }
  var Ke = [], ps = !1;
  function w1(t, e, a) {
    Ke.push({
      fragmentInstance: t,
      observer: e,
      instance: a
    }), ps || (ps = !0, O1(function() {
      ps = !1;
      var l = Ke;
      Ke = [];
      for (var n = 0; n < l.length; n++) {
        var u = l[n];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  Oe.prototype.getClientRects = function() {
    var t = [];
    return h(
      this._fragmentFiber.child,
      !1,
      _1,
      t,
      void 0,
      void 0
    ), t;
  };
  function _1(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var a = t.ownerDocument.createRange();
      a.selectNodeContents(t), e.push.apply(e, a.getClientRects());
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
    var a = [];
    h(
      this._fragmentFiber.child,
      !1,
      bs,
      a,
      void 0,
      void 0
    );
    var l = W(e);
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
      return a === t ? n = Node.DOCUMENT_POSITION_CONTAINS : l & Node.DOCUMENT_POSITION_CONTAINED_BY && (a = Q(e)[1], a === null ? n = Node.DOCUMENT_POSITION_PRECEDING : (t = W(a).compareDocumentPosition(
        t
      ), n = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = W(a[0]), n = W(a[a.length - 1]);
    var u = H(this._fragmentFiber) ? e.parentElement : l;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    l = u.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var i = e.compareDocumentPosition(t), c = n.compareDocumentPosition(t), f = i & Node.DOCUMENT_POSITION_CONTAINED_BY || c & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return c = l && u && i & Node.DOCUMENT_POSITION_FOLLOWING && c & Node.DOCUMENT_POSITION_PRECEDING, e = l && e === t || u && n === t || f || c ? Node.DOCUMENT_POSITION_CONTAINED_BY : !l && e === t || !u && n === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || N1(
      e,
      this._fragmentFiber,
      a[0],
      a[a.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function N1(t, e, a, l, n) {
    var u = el(n);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (a = !!u)
        t: {
          for (; u !== null; ) {
            if (u.tag === 7 && (u === e || u.alternate === e)) {
              a = !0;
              break t;
            }
            u = u.return;
          }
          a = !1;
        }
      return a;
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
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!u) && !(e = u === a) && (e = Dt(
      a,
      u,
      jt
    ), e === null ? e = !1 : (h(
      e,
      !0,
      ne,
      u,
      a
    ), u = ft, ft = null, e = u !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!u) && !(e = u === l) && (e = Dt(
      l,
      u,
      jt
    ), e === null ? e = !1 : (h(
      e,
      !0,
      Qt,
      u,
      l
    ), u = ft, Nt = ft = null, e = u !== null)), e) : !1;
  }
  function G0(t, e) {
    var a = t.ownerDocument.createRange();
    a.selectNodeContents(t), t = a.getBoundingClientRect(), window.scrollTo(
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
    var a = t !== !1;
    if (e.length === 0) {
      var l = Q(
        this._fragmentFiber
      );
      if (l = a ? l[1] || l[0] || C(this._fragmentFiber) : l[0] || l[1], l === null) return;
      if (l.tag === 6) {
        t = W(l), G0(t, a);
        return;
      }
      if (l = W(l), l.nodeType !== 9) {
        if (l.nodeType === 11) {
          a = "host" in l ? l.host : null, a !== null && a.scrollIntoView(t);
          return;
        }
        l.scrollIntoView(t);
      }
    }
    for (l = a ? e.length - 1 : 0; l !== (a ? -1 : e.length); ) {
      var n = e[l];
      n.tag === 6 ? (n = W(n), G0(n, a)) : W(n).scrollIntoView(t), l += a ? -1 : 1;
    }
  };
  function T1(t, e) {
    return t = W(t), X0(t, e), !1;
  }
  function X0(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function Q0(t, e) {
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
    t.nodeType !== 3 && (a = e._observers, a !== null && a.forEach(function(u) {
      for (var i = 0, c = 0; c < Ke.length; c++) {
        var f = Ke[c];
        (f.fragmentInstance !== e || f.observer !== u || f.instance !== t) && (Ke[i++] = f);
      }
      Ke.length = i, u.observe(t);
    }), X0(t, e));
  }
  function z1(t, e) {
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
    t.nodeType !== 3 && (a = e._observers, a !== null && a.forEach(function(u) {
      typeof u.rootMargin == "string" ? w1(
        e,
        u,
        t
      ) : u.unobserve(t);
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
          xs(a), Su(a);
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
  function E1(t, e, a, l) {
    for (; t.nodeType === 1; ) {
      var n = a;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!l && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (l) {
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
  function C1(t, e, a) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !a || (t = Ve(t.nextSibling), t === null)) return null;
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
  function A1(t, e) {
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
  function k0(t) {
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
  function j1(t, e) {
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
  function O1(t) {
    D0(function() {
      D0(function(e) {
        return t(e);
      });
    });
  }
  function J0(t, e, a) {
    switch (e = eu(a), t) {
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
  function $0(t, e, a) {
    for (var l in a) {
      var n = a[l];
      a.hasOwnProperty(l) && n != null && wt(t, e, l, null, i1, n);
    }
    a.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === $e && (t.onclick = null), Su(t);
  }
  function Ns(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Su(t);
  }
  var Ye = /* @__PURE__ */ new Map(), F0 = /* @__PURE__ */ new Set();
  function au(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var wa = $.d;
  $.d = {
    f: M1,
    r: D1,
    D: R1,
    C: U1,
    L: H1,
    m: B1,
    X: V1,
    S: q1,
    M: Y1
  };
  function M1() {
    var t = wa.f(), e = Ni();
    return t || e;
  }
  function D1(t) {
    var e = zl(t);
    e !== null && e.tag === 5 && e.type === "form" ? If(e) : wa.r(t);
  }
  var sn = typeof document > "u" ? null : document;
  function W0(t, e, a) {
    var l = sn;
    if (l && typeof e == "string" && e) {
      var n = Me(e);
      n = 'link[rel="' + t + '"][href="' + n + '"]', typeof a == "string" && (n += '[crossorigin="' + a + '"]'), F0.has(n) || (F0.add(n), t = { rel: t, crossOrigin: a, href: e }, l.querySelector(n) === null && (e = l.createElement("link"), ae(e, "link", t), Kt(e), l.head.appendChild(e)));
    }
  }
  function R1(t) {
    wa.D(t), W0("dns-prefetch", t, null);
  }
  function U1(t, e) {
    wa.C(t, e), W0("preconnect", t, e);
  }
  function H1(t, e, a) {
    wa.L(t, e, a);
    var l = sn;
    if (l && t && e) {
      var n = 'link[rel="preload"][as="' + Me(e) + '"]';
      e === "image" && a && a.imageSrcSet ? (n += '[imagesrcset="' + Me(
        a.imageSrcSet
      ) + '"]', typeof a.imageSizes == "string" && (n += '[imagesizes="' + Me(
        a.imageSizes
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
          href: e === "image" && a && a.imageSrcSet ? void 0 : t,
          as: e
        },
        a
      ), Ye.set(u, t), l.querySelector(n) !== null || e === "style" && l.querySelector(lu(u)) || e === "script" && l.querySelector(nu(u))))) {
        var i = l.createElement("link");
        ae(i, "link", t), e === "style" && (i[xu] = !0, i.onload = i.onerror = function() {
          ro(i);
        }), Kt(i), l.head.appendChild(i);
      }
    }
  }
  function B1(t, e) {
    wa.m(t, e);
    var a = sn;
    if (a && t) {
      var l = e && typeof e.as == "string" ? e.as : "script", n = 'link[rel="modulepreload"][as="' + Me(l) + '"][href="' + Me(t) + '"]', u = n;
      switch (l) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = fn(t);
      }
      if (!Ye.has(u) && (t = J({ rel: "modulepreload", href: t }, e), Ye.set(u, t), a.querySelector(n) === null)) {
        switch (l) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (a.querySelector(nu(u)))
              return;
        }
        l = a.createElement("link"), ae(l, "link", t), Kt(l), a.head.appendChild(l);
      }
    }
  }
  function q1(t, e, a) {
    wa.S(t, e, a);
    var l = sn;
    if (l && t) {
      var n = El(l).hoistableStyles, u = on(t);
      e = e || "default";
      var i = n.get(u);
      if (!i) {
        var c = { loading: 0, preload: null };
        if (i = l.querySelector(
          lu(u)
        ))
          c.loading = 5;
        else {
          t = J(
            { rel: "stylesheet", href: t, "data-precedence": e },
            a
          ), (a = Ye.get(u)) && Ts(t, a);
          var f = i = l.createElement("link");
          Kt(f), ae(f, "link", t), f._p = new Promise(function(p, w) {
            f.onload = p, f.onerror = w;
          }), f.addEventListener("load", function() {
            c.loading |= 1;
          }), f.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, Oi(i, e, l);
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
  function V1(t, e) {
    wa.X(t, e);
    var a = sn;
    if (a && t) {
      var l = El(a).hoistableScripts, n = fn(t), u = l.get(n);
      u || (u = a.querySelector(nu(n)), u || (t = J({ src: t, async: !0 }, e), (e = Ye.get(n)) && zs(t, e), u = a.createElement("script"), Kt(u), ae(u, "link", t), a.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(n, u));
    }
  }
  function Y1(t, e) {
    wa.M(t, e);
    var a = sn;
    if (a && t) {
      var l = El(a).hoistableScripts, n = fn(t), u = l.get(n);
      u || (u = a.querySelector(nu(n)), u || (t = J({ src: t, async: !0, type: "module" }, e), (e = Ye.get(n)) && zs(t, e), u = a.createElement("script"), Kt(u), ae(u, "link", t), a.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, l.set(n, u));
    }
  }
  function I0(t, e, a, l) {
    var n = (n = Na.current) ? au(n) : null;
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
          var u = El(
            n
          ).hoistableStyles, i = u.get(t);
          if (i || (n = n.ownerDocument || n, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(t, i), (u = n.querySelector(
            lu(t)
          )) ? u._p || (i.instance = u, i.state.loading = 5) : (u = Ye.get(t), u || (u = {
            rel: "preload",
            as: "style",
            href: a.href,
            crossOrigin: a.crossOrigin,
            integrity: a.integrity,
            media: a.media,
            hrefLang: a.hrefLang,
            referrerPolicy: a.referrerPolicy
          }, Ye.set(t, u)), L1(
            n,
            t,
            u,
            i.state
          ))), e && l === null)
            throw Error(o(528, ""));
          return i;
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
  function lu(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function P0(t) {
    return J({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function L1(t, e, a, l) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[xu] !== !0) {
        l.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[xu] = !0, e.onload = e.onerror = ro.bind(null, e), ae(e, "link", a), Kt(e), t.head.appendChild(e);
    l.preload = e, e.addEventListener("load", function() {
      return l.loading |= 1;
    }), e.addEventListener("error", function() {
      return l.loading |= 2;
    });
  }
  function fn(t) {
    return '[src="' + Me(t) + '"]';
  }
  function nu(t) {
    return "script[async]" + t;
  }
  function tm(t, e, a) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var l = t.querySelector(
            'style[data-href~="' + Me(a.href) + '"]'
          );
          if (l)
            return e.instance = l, Kt(l), l;
          var n = J({}, a, {
            "data-href": a.href,
            "data-precedence": a.precedence,
            href: null,
            precedence: null
          });
          return l = (t.ownerDocument || t).createElement(
            "style"
          ), Kt(l), ae(l, "style", n), Oi(l, a.precedence, t), e.instance = l;
        case "stylesheet":
          n = on(a.href);
          var u = t.querySelector(
            lu(n)
          );
          if (u)
            return e.state.loading |= 4, e.instance = u, Kt(u), u;
          l = P0(a), (n = Ye.get(n)) && Ts(l, n), u = (t.ownerDocument || t).createElement("link"), Kt(u);
          var i = u;
          return i._p = new Promise(function(c, f) {
            i.onload = c, i.onerror = f;
          }), ae(u, "link", l), e.state.loading |= 4, Oi(u, a.precedence, t), e.instance = u;
        case "script":
          return u = fn(a.src), (n = t.querySelector(
            nu(u)
          )) ? (e.instance = n, Kt(n), n) : (l = a, (n = Ye.get(u)) && (l = J({}, a), zs(l, n)), t = t.ownerDocument || t, n = t.createElement("script"), Kt(n), ae(n, "link", l), t.head.appendChild(n), e.instance = n);
        case "void":
          return null;
        default:
          throw Error(o(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (l = e.instance, e.state.loading |= 4, Oi(l, a.precedence, t));
    return e.instance;
  }
  function Oi(t, e, a) {
    for (var l = a.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = l.length ? l[l.length - 1] : null, u = n, i = 0; i < l.length; i++) {
      var c = l[i];
      if (c.dataset.precedence === e) u = c;
      else if (u !== n) break;
    }
    u ? u.parentNode.insertBefore(t, u.nextSibling) : (e = a.nodeType === 9 ? a.head : a, e.insertBefore(t, e.firstChild));
  }
  function Ts(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function zs(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var Mi = null;
  function em(t, e, a) {
    if (Mi === null) {
      var l = /* @__PURE__ */ new Map(), n = Mi = /* @__PURE__ */ new Map();
      n.set(a, l);
    } else
      n = Mi, l = n.get(a), l || (l = /* @__PURE__ */ new Map(), n.set(a, l));
    if (l.has(t)) return l;
    for (l.set(t, null), a = a.getElementsByTagName(t), n = 0; n < a.length; n++) {
      var u = a[n];
      if (!(u[pn] || u[Wt] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = u.getAttribute(e) || "";
        i = t + i;
        var c = l.get(i);
        c ? c.push(u) : l.set(i, [u]);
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
  function G1(t, e, a) {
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
  function am(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function lm(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function nm(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function um(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += nm(e), t.suspenseyImages.push(e)), t = Z1.bind(t), e.decode().then(t, t));
  }
  function X1(t, e, a, l) {
    if (a.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (a.state.loading & 4) === 0) {
      if (a.instance === null) {
        var n = on(l.href), u = e.querySelector(
          lu(n)
        );
        if (u) {
          e = u._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = uu.bind(t), e.then(t, t)), a.state.loading |= 4, a.instance = u, Kt(u);
          return;
        }
        u = e.ownerDocument || e, l = P0(l), (n = Ye.get(n)) && Ts(l, n), u = u.createElement("link"), Kt(u);
        var i = u;
        i._p = new Promise(function(c, f) {
          i.onload = c, i.onerror = f;
        }), ae(u, "link", l), a.instance = u;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(a, e), (e = a.state.preload) && (a.state.loading & 3) === 0 && (t.count++, a = uu.bind(t), e.addEventListener("load", a), e.addEventListener("error", a));
    }
  }
  var Di = 0;
  function Q1(t, e) {
    return t.stylesheets && t.count === 0 && Ui(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(a) {
      var l = setTimeout(function() {
        if (t.stylesheets && Ui(t, t.stylesheets), t.unsuspend) {
          var u = t.unsuspend;
          t.unsuspend = null, u();
        }
      }, 6e4 + e);
      0 < t.imgBytes && Di === 0 && (Di = 62500 * r1());
      var n = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Ui(t, t.stylesheets), t.unsuspend)) {
            var u = t.unsuspend;
            t.unsuspend = null, u();
          }
        },
        (t.imgBytes > Di ? 50 : 800) + e
      );
      return t.unsuspend = a, function() {
        t.unsuspend = null, clearTimeout(l), clearTimeout(n);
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
  function Z1() {
    this.imgCount--, im(this);
  }
  var Ri = null;
  function Ui(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Ri = /* @__PURE__ */ new Map(), e.forEach(K1, t), Ri = null, uu.call(t));
  }
  function K1(t, e) {
    if (!(e.state.loading & 4)) {
      var a = Ri.get(t);
      if (a) var l = a.get(null);
      else {
        a = /* @__PURE__ */ new Map(), Ri.set(t, a);
        for (var n = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < n.length; u++) {
          var i = n[u];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (a.set(i.dataset.precedence, i), l = i);
        }
        l && a.set(null, l);
      }
      n = e.instance, i = n.getAttribute("data-precedence"), u = a.get(i) || l, u === l && a.set(null, n), a.set(i, n), this.count++, l = uu.bind(this), n.addEventListener("load", l), n.addEventListener("error", l), u ? u.parentNode.insertBefore(n, u.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(n, t.firstChild)), e.state.loading |= 4;
    }
  }
  var dn = {
    $$typeof: rt,
    Provider: null,
    Consumer: null,
    _currentValue: ca,
    _currentValue2: ca,
    _threadCount: 0
  };
  function k1(t, e, a, l, n, u, i, c, f) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = cc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = cc(0), this.hiddenUpdates = cc(null), this.identifierPrefix = l, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = f, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function cm(t, e, a, l, n, u, i, c, f, p, w, T) {
    return t = new k1(
      t,
      e,
      a,
      i,
      f,
      p,
      w,
      T,
      c
    ), e = 1, u === !0 && (e |= 24), u = he(3, null, null, e), t.current = u, u.stateNode = t, e = Gc(), e.refCount++, t.pooledCache = e, e.refCount++, u.memoizedState = {
      element: l,
      isDehydrated: a,
      cache: e
    }, Kc(u), t;
  }
  function rm(t) {
    return t ? (t = Bl, t) : Bl;
  }
  function sm(t, e, a, l, n, u) {
    n = rm(n), l.context === null ? l.context = n : l.pendingContext = n, l = Ua(e), l.payload = { element: a }, u = u === void 0 ? null : u, u !== null && (l.callback = u), a = Ha(t, l, e), a !== null && (be(a, t, e), Hn(a, t, e));
  }
  function om(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var a = t.retryLane;
      t.retryLane = a !== 0 && a < e ? a : e;
    }
  }
  function Cs(t, e) {
    om(t, e), (t = t.alternate) && om(t, e);
  }
  function fm(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = ul(t, 67108864);
      e !== null && be(e, t, 67108864), Cs(t, 67108864);
    }
  }
  function dm(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = je();
      e = rc(e);
      var a = ul(t, e);
      a !== null && be(a, t, e), Cs(t, e);
    }
  }
  var mn = !0;
  function J1(t, e, a, l) {
    var n = V.T;
    V.T = null;
    var u = $.p;
    try {
      $.p = 2, As(t, e, a, l);
    } finally {
      $.p = u, V.T = n;
    }
  }
  function $1(t, e, a, l) {
    var n = V.T;
    V.T = null;
    var u = $.p;
    try {
      $.p = 8, As(t, e, a, l);
    } finally {
      $.p = u, V.T = n;
    }
  }
  function As(t, e, a, l) {
    if (mn) {
      var n = js(l);
      if (n === null)
        os(
          t,
          e,
          l,
          Hi,
          a
        ), hm(t, l);
      else if (W1(
        n,
        t,
        e,
        a,
        l
      ))
        l.stopPropagation();
      else if (hm(t, l), e & 4 && -1 < F1.indexOf(t)) {
        for (; n !== null; ) {
          var u = zl(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var i = tl(u.pendingLanes);
                  if (i !== 0) {
                    var c = u;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; i; ) {
                      var f = 1 << 31 - _e(i);
                      c.entanglements[1] |= f, i &= ~f;
                    }
                    ua(u), (yt & 6) === 0 && (Si = Se() + 500, In(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = ul(u, 2), c !== null && be(c, u, 2), Ni(), Cs(u, 2);
            }
          if (u = js(l), u === null && os(
            t,
            e,
            l,
            Hi,
            a
          ), u === n) break;
          n = u;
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
  function js(t) {
    return t = vc(t), Os(t);
  }
  var Hi = null;
  function Os(t) {
    if (Hi = null, t = el(t), t !== null) {
      var e = _(t);
      if (e === null) t = null;
      else {
        var a = e.tag;
        if (a === 13) {
          if (t = M(e), t !== null) return t;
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
  var Ms = !1, Ja = null, $a = null, Fa = null, iu = /* @__PURE__ */ new Map(), cu = /* @__PURE__ */ new Map(), Wa = [], F1 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function hm(t, e) {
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
        iu.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        cu.delete(e.pointerId);
    }
  }
  function ru(t, e, a, l, n, u) {
    return t === null || t.nativeEvent !== u ? (t = {
      blockedOn: e,
      domEventName: a,
      eventSystemFlags: l,
      nativeEvent: u,
      targetContainers: [n]
    }, e !== null && (e = zl(e), e !== null && fm(e)), t) : (t.eventSystemFlags |= l, e = t.targetContainers, n !== null && e.indexOf(n) === -1 && e.push(n), t);
  }
  function W1(t, e, a, l, n) {
    switch (e) {
      case "focusin":
        return Ja = ru(
          Ja,
          t,
          e,
          a,
          l,
          n
        ), !0;
      case "dragenter":
        return $a = ru(
          $a,
          t,
          e,
          a,
          l,
          n
        ), !0;
      case "mouseover":
        return Fa = ru(
          Fa,
          t,
          e,
          a,
          l,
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
            a,
            l,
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
      var a = _(e);
      if (a !== null) {
        if (e = a.tag, e === 13) {
          if (e = M(a), e !== null) {
            t.blockedOn = e, uo(t.priority, function() {
              dm(a);
            });
            return;
          }
        } else if (e === 31) {
          if (e = R(a), e !== null) {
            t.blockedOn = e, uo(t.priority, function() {
              dm(a);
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
  function Bi(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var a = js(t.nativeEvent);
      if (a === null) {
        a = t.nativeEvent;
        var l = new a.constructor(
          a.type,
          a
        );
        hc = l, a.target.dispatchEvent(l), hc = null;
      } else
        return e = zl(a), e !== null && fm(e), t.blockedOn = a, !1;
      e.shift();
    }
    return !0;
  }
  function gm(t, e, a) {
    Bi(t) && a.delete(e);
  }
  function I1() {
    Ms = !1, Ja !== null && Bi(Ja) && (Ja = null), $a !== null && Bi($a) && ($a = null), Fa !== null && Bi(Fa) && (Fa = null), iu.forEach(gm), cu.forEach(gm);
  }
  function qi(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Ms || (Ms = !0, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      I1
    )));
  }
  var Vi = null;
  function ym(t) {
    Vi !== t && (Vi = t, s.unstable_scheduleCallback(
      s.unstable_NormalPriority,
      function() {
        Vi === t && (Vi = null);
        for (var e = 0; e < t.length; e += 3) {
          var a = t[e], l = t[e + 1], n = t[e + 2];
          if (typeof l != "function") {
            if (Os(l || a) === null)
              continue;
            break;
          }
          var u = zl(a);
          u !== null && (t.splice(e, 3), e -= 3, mr(
            u,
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
      return qi(f, t);
    }
    Ja !== null && qi(Ja, t), $a !== null && qi($a, t), Fa !== null && qi(Fa, t), iu.forEach(e), cu.forEach(e);
    for (var a = 0; a < Wa.length; a++) {
      var l = Wa[a];
      l.blockedOn === t && (l.blockedOn = null);
    }
    for (; 0 < Wa.length && (a = Wa[0], a.blockedOn === null); )
      vm(a), a.blockedOn === null && Wa.shift();
    if (a = (t.ownerDocument || t).$$reactFormReplay, a != null)
      for (l = 0; l < a.length; l += 3) {
        var n = a[l], u = a[l + 1], i = n[me] || null;
        if (typeof u == "function")
          i || ym(a);
        else if (i) {
          var c = null;
          if (u && u.hasAttribute("formAction")) {
            if (n = u, i = u[me] || null)
              c = i.formAction;
            else if (Os(n) !== null) continue;
          } else c = i.action;
          typeof c == "function" ? a[l + 1] = c : (a.splice(l, 3), l -= 3), ym(a);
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
      n !== null && (n(), n = null), l || setTimeout(a, 20);
    }
    function a() {
      if (!l && !navigation.transition) {
        var u = navigation.currentEntry;
        u && u.url != null && navigation.navigate(u.url, {
          state: u.getState(),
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
  Yi.prototype.render = Ds.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(o(409));
    var a = e.current, l = je();
    sm(a, l, t, e, null, null);
  }, Yi.prototype.unmount = Ds.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      sm(t.current, 2, null, t, null, null), Ni(), e[Tl] = null;
    }
  };
  function Yi(t) {
    this._internalRoot = t;
  }
  Yi.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = no();
      t = { blockedOn: null, target: t, priority: e };
      for (var a = 0; a < Wa.length && e !== 0 && e < Wa[a].priority; a++) ;
      Wa.splice(a, 0, t), a === 0 && vm(t);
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
  var P1 = {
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
          P1
        ), we = Li;
      } catch {
      }
  }
  return ou.createRoot = function(t, e) {
    if (!E(t)) throw Error(o(299));
    var a = !1, l = "", n = rd, u = sd, i = od;
    return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (l = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (u = e.onCaughtError), e.onRecoverableError !== void 0 && (i = e.onRecoverableError)), e = cm(
      t,
      1,
      !1,
      null,
      null,
      a,
      l,
      null,
      n,
      u,
      i,
      bm
    ), t[Tl] = e.current, ss(t), new Ds(e);
  }, ou.hydrateRoot = function(t, e, a) {
    if (!E(t)) throw Error(o(299));
    var l = !1, n = "", u = rd, i = sd, c = od, f = null;
    return a != null && (a.unstable_strictMode === !0 && (l = !0), a.identifierPrefix !== void 0 && (n = a.identifierPrefix), a.onUncaughtError !== void 0 && (u = a.onUncaughtError), a.onCaughtError !== void 0 && (i = a.onCaughtError), a.onRecoverableError !== void 0 && (c = a.onRecoverableError), a.formState !== void 0 && (f = a.formState)), e = cm(
      t,
      1,
      !0,
      e,
      a ?? null,
      l,
      n,
      f,
      u,
      i,
      c,
      bm
    ), e.context = rm(null), a = e.current, l = je(), l = rc(l), n = Ua(l), n.callback = null, Ha(a, n, l), a = l, e.current.lanes = a, bn(e, a), ua(e), t[Tl] = e.current, ss(t), new Yi(e);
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
  class R extends HTMLElement {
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
  return R;
}
const jm = (s) => {
  let v;
  const d = /* @__PURE__ */ new Set(), o = (j, z) => {
    const h = typeof j == "function" ? j(v) : j;
    if (!Object.is(h, v)) {
      const C = v;
      v = z ?? (typeof h != "object" || h === null) ? h : Object.assign({}, v, h), d.forEach((H) => H(v, C));
    }
  }, E = () => v, R = { setState: o, getState: E, getInitialState: () => D, subscribe: (j) => (d.add(j), () => d.delete(j)) }, D = v = s(o, E, R);
  return R;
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
async function _a(s, v) {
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
      const R = E.find((D) => D.node_id === d);
      R && _(R.entry_id);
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
          const M = _?.managed_nodes || [], R = _?.unmanaged_candidates || [], D = _?.summary || null;
          s((j) => {
            const { brands: z, versions: h } = Gi(
              M,
              j.selectedBrands,
              j.selectedVersions
            );
            return {
              fleetNodes: M,
              unmanagedCandidates: R,
              fleetSummary: D || j.fleetSummary,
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
    const E = await _a(o, {
      type: "linkerlabs/fleet/get_devices"
    });
    if (!E) {
      s({ isLoading: !1 });
      return;
    }
    const _ = E.managed_nodes || [], M = E.unmanaged_candidates || [], R = E.summary || null;
    s((D) => {
      const { brands: j, versions: z } = Gi(
        _,
        D.selectedBrands,
        D.selectedVersions
      );
      return {
        fleetNodes: _,
        unmanagedCandidates: M,
        fleetSummary: R || D.fleetSummary,
        isLoading: !1,
        selectedBrands: j,
        selectedVersions: z
      };
    });
  },
  refreshFleet: async () => {
    s({ isRefreshing: !0 }), await _a(v().hass, { type: "linkerlabs/fleet/refresh" }), s({ isRefreshing: !1 });
  },
  probeNode: async (d) => {
    const o = { type: "linkerlabs/fleet/probe_node" };
    d && (o.entry_id = d), await _a(v().hass, o);
  },
  flashNode: async (d) => {
    const { hass: o, selectedBrands: E, selectedVersions: _ } = v();
    if (!o?.connection) return;
    const M = E[d.node_id] || d.brand, R = _[d.node_id] || d.latest_version;
    s((D) => ({
      submitting: { ...D.submitting, [d.node_id]: !0 },
      errors: { ...D.errors, [d.node_id]: "" }
    }));
    try {
      await o.connection.sendMessagePromise({
        type: "linkerlabs/fleet/flash_node",
        entry_id: d.entry_id,
        target_brand: M,
        target_version: R
      });
    } catch (D) {
      const j = D instanceof Error ? D.message : String(D);
      s((z) => ({
        errors: { ...z.errors, [d.node_id]: j }
      }));
    } finally {
      s((D) => ({
        submitting: { ...D.submitting, [d.node_id]: !1 }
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
        const R = M instanceof Error ? M.message : String(M);
        s((D) => ({
          errors: { ...D.errors, [d]: R }
        }));
      } finally {
        s((M) => ({
          submitting: { ...M.submitting, [d]: !1 }
        }));
      }
    }
  },
  restartNode: async (d) => (await _a(v().hass, {
    type: "linkerlabs/fleet/restart_node",
    entry_id: d
  }))?.success ?? !1,
  rollbackNode: async (d) => (await _a(v().hass, {
    type: "linkerlabs/fleet/rollback_node",
    entry_id: d
  }))?.success ?? !1,
  cancelFlash: async (d) => (await _a(v().hass, {
    type: "linkerlabs/fleet/cancel_flash",
    entry_id: d
  }))?.success ?? !1,
  adoptCandidate: async (d) => (await _a(v().hass, {
    type: "linkerlabs/fleet/adopt_node",
    candidate_id: d
  }))?.success ?? !1,
  batchFlash: async (d, o, E) => {
    const _ = { type: "linkerlabs/fleet/batch_flash" };
    d && (_.target_version = d), o && (_.target_brand = o), E && E.length > 0 && (_.node_ids = E), await _a(v().hass, _);
  },
  getReleaseNotes: async (d) => {
    const { hass: o, changelogCache: E } = v(), _ = d || "latest";
    if (E[_])
      return E[_];
    const M = { type: "linkerlabs/fleet/get_release_notes" };
    d && (M.version = d);
    const R = await _a(o, M);
    return R?.release_notes && s((D) => ({
      changelogCache: { ...D.changelogCache, [_]: R.release_notes }
    })), R?.release_notes ?? null;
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
  }), R = d && Object.entries(d).reduce((j, z) => {
    let [h, C] = z;
    return C === void 0 || (j[h] = C), j;
  }, {}), D = v == null || (o = v.compoundVariants) === null || o === void 0 ? void 0 : o.reduce((j, z) => {
    let { class: h, className: C, ...H } = z;
    return Object.entries(H).every((Q) => {
      let [ot, W] = Q;
      return Array.isArray(W) ? W.includes({
        ..._,
        ...R
      }[ot]) : {
        ..._,
        ...R
      }[ot] === W;
    }) ? [
      ...j,
      h,
      C
    ] : j;
  }, []);
  return Dm(s, M, D, d?.class, d?.className);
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
    ...R
  }, D) => P.createElement(
    "svg",
    {
      ref: D,
      ...wg,
      width: v,
      height: v,
      stroke: s,
      strokeWidth: o ? Number(d) * 24 / Number(v) : d,
      className: Qm("lucide", E),
      ...R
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
], Km = zt("FileText", Gg);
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
], Kg = zt("History", Zg);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const kg = [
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
], km = zt("Layers", kg);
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
], Ks = zt("RotateCcw", Ig);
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
const ay = [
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
], Jm = zt("Sparkles", ay);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ly = [
  ["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]
], ny = zt("Thermometer", ly);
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
  const v = oe((R) => R.adoptCandidate), [d, o] = P.useState(null), [E, _] = P.useState(/* @__PURE__ */ new Set());
  if (!s || s.length === 0) return null;
  const M = async (R) => {
    o(R.entry_id);
    try {
      await v(R.entry_id) && _((j) => /* @__PURE__ */ new Set([...j, R.entry_id]));
    } finally {
      o(null);
    }
  };
  return /* @__PURE__ */ r.jsx("div", { className: "mb-6 space-y-2", children: s.map((R) => {
    const D = d === R.entry_id, j = E.has(R.entry_id);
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
                  R.title
                ] }),
                /* @__PURE__ */ r.jsx("span", { className: "font-mono text-xs px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-200", children: R.brand.toUpperCase() })
              ] }),
              /* @__PURE__ */ r.jsxs("div", { className: "text-xs text-amber-200/80 mt-0.5", children: [
                "Host: ",
                /* @__PURE__ */ r.jsx("span", { className: "font-mono text-amber-100", children: R.host }),
                " • MAC:",
                " ",
                /* @__PURE__ */ r.jsx("span", { className: "font-mono text-amber-100", children: R.mac }),
                ". Ready for LinkerLabs supervisor adoption."
              ] })
            ] })
          ] }),
          /* @__PURE__ */ r.jsxs(
            fe,
            {
              size: "sm",
              disabled: D || j,
              onClick: () => M(R),
              className: "text-xs bg-amber-600 hover:bg-amber-500 text-white shrink-0 font-medium flex items-center gap-1.5 self-start sm:self-center",
              children: [
                D ? /* @__PURE__ */ r.jsx(Qi, { className: "h-3.5 w-3.5 animate-spin" }) : j ? /* @__PURE__ */ r.jsx(Fi, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
                /* @__PURE__ */ r.jsx("span", { children: j ? "Adopted" : D ? "Adopting..." : "Adopt into LinkerLabs" })
              ]
            }
          )
        ]
      },
      R.entry_id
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
  return /* @__PURE__ */ r.jsx("span", { className: "truncate block font-medium", children: v || s || "Select option..." });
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
        "flex h-10 w-full items-center justify-between rounded-lg border border-[var(--ha-card-border,rgba(255,255,255,0.15))] bg-[var(--ha-card,#111827)] px-3.5 py-2 text-sm text-[var(--ha-text-primary,#f3f4f6)] shadow-sm placeholder:text-[var(--ha-text-secondary,#9ca3af)]/60 focus:outline-none focus:ring-1 focus:ring-sky-500 disabled:cursor-not-allowed disabled:opacity-50",
        s
      ),
      ...d,
      children: [
        /* @__PURE__ */ r.jsx("div", { className: "flex-1 text-left truncate", children: v }),
        /* @__PURE__ */ r.jsx(
          Zs,
          {
            className: de(
              "h-4 w-4 opacity-60 ml-2 shrink-0 transition-transform duration-150",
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
    const R = (j) => {
      const z = j.composedPath();
      if (M.current && !z.includes(M.current)) {
        const h = M.current.parentElement;
        (!h || !z.includes(h)) && _(!1);
      }
    }, D = (j) => {
      j.key === "Escape" && _(!1);
    };
    return window.addEventListener("pointerdown", R), window.addEventListener("keydown", D), () => {
      window.removeEventListener("pointerdown", R), window.removeEventListener("keydown", D);
    };
  }, [E, _]), E ? /* @__PURE__ */ r.jsx(
    "div",
    {
      ref: (R) => {
        M.current = R, typeof o == "function" ? o(R) : o && (o.current = R);
      },
      className: de(
        "absolute top-full left-0 mt-1.5 z-50 w-full min-w-[8rem] max-h-64 overflow-y-auto rounded-lg border border-[var(--ha-card-border,rgba(255,255,255,0.18))] bg-[var(--ha-card,#111827)] text-[var(--ha-text-primary,#f3f4f6)] shadow-2xl p-1.5 animate-in fade-in zoom-in-95 duration-100",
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
      "px-3 py-1.5 text-xs font-semibold text-[var(--ha-text-secondary,#9ca3af)]",
      s
    ),
    ...v
  }
));
gy.displayName = "SelectLabel";
const Xs = P.forwardRef(({ className: s, children: v, value: d, ...o }, E) => {
  const { value: _, onValueChange: M, setOpen: R } = P.useContext(fu), D = _ === d;
  return /* @__PURE__ */ r.jsxs(
    "div",
    {
      ref: E,
      role: "option",
      "aria-selected": D,
      onClick: () => {
        M?.(d), R(!1);
      },
      className: de(
        "relative flex w-full cursor-pointer select-none items-center rounded-md py-2 pl-3 pr-8 text-sm outline-none hover:bg-slate-800 hover:text-white transition-colors",
        D && "bg-slate-800 text-sky-400 font-semibold",
        s
      ),
      ...o,
      children: [
        /* @__PURE__ */ r.jsx("span", { className: "truncate", children: v }),
        D && /* @__PURE__ */ r.jsx("span", { className: "absolute right-2.5 flex h-4 w-4 items-center justify-center", children: /* @__PURE__ */ r.jsx(Fi, { className: "h-4 w-4 text-sky-400" }) })
      ]
    }
  );
});
Xs.displayName = "SelectItem";
const yy = P.forwardRef(({ className: s, ...v }, d) => /* @__PURE__ */ r.jsx(
  "div",
  {
    ref: d,
    className: de("-mx-1 my-1 h-px bg-[var(--ha-card-border,rgba(255,255,255,0.1))]", s),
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
  progress: R,
  statusMessage: D,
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
  const Nt = j.toLowerCase() === s.toLowerCase() && z.toLowerCase() === v.toLowerCase(), ne = o.length > 0 ? o : [s], Qt = E.length > 0 ? E : [v];
  return /* @__PURE__ */ r.jsxs("div", { className: "space-y-3.5 font-sans", children: [
    !ft && /* @__PURE__ */ r.jsxs("div", { className: "text-sm font-semibold text-[var(--ha-text-secondary,#9ca3af)] flex items-center gap-2 mb-1.5", children: [
      /* @__PURE__ */ r.jsx(Wi, { className: "h-4 w-4 text-sky-400" }),
      /* @__PURE__ */ r.jsx("span", { children: "Firmware Lifecycle & Differential Flashing" })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
      /* @__PURE__ */ r.jsxs("div", { children: [
        /* @__PURE__ */ r.jsx("label", { className: "text-xs font-semibold text-[var(--ha-text-secondary,#9ca3af)] mb-1.5 block", children: "HVAC Protocol Engine" }),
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
        /* @__PURE__ */ r.jsx("label", { className: "text-xs font-semibold text-[var(--ha-text-secondary,#9ca3af)] mb-1.5 block", children: "Target Release" }),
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
    M ? /* @__PURE__ */ r.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-sky-500/30 p-3.5 space-y-2.5", children: [
      /* @__PURE__ */ r.jsxs("div", { className: "flex items-center justify-between text-sm font-medium text-sky-300", children: [
        /* @__PURE__ */ r.jsxs("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ r.jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-sky-400 animate-ping" }),
          /* @__PURE__ */ r.jsx("span", { children: D || "Streaming binary over LAN..." })
        ] }),
        /* @__PURE__ */ r.jsxs("span", { className: "font-mono font-semibold", children: [
          Math.round(R),
          "%"
        ] })
      ] }),
      /* @__PURE__ */ r.jsx(Wm, { value: R, className: "h-2.5" })
    ] }) : /* @__PURE__ */ r.jsxs("div", { className: "flex items-center gap-3 pt-1", children: [
      /* @__PURE__ */ r.jsxs(
        fe,
        {
          size: "sm",
          onClick: ot,
          disabled: !_ || h,
          className: "h-10 px-4 text-sm font-medium bg-sky-600 hover:bg-sky-500 text-white flex items-center gap-2 shadow-sm",
          children: [
            /* @__PURE__ */ r.jsx(Yg, { className: "h-4 w-4" }),
            /* @__PURE__ */ r.jsx("span", { children: h ? "Initiating OTA..." : W || (Nt ? "Re-flash Selected Firmware" : "Flash Differential Firmware") })
          ]
        }
      ),
      /* @__PURE__ */ r.jsx("span", { className: "text-xs font-mono text-[var(--ha-text-secondary,#9ca3af)] hidden sm:inline", children: "Port 3232 Direct LAN Push" })
    ] }),
    C && /* @__PURE__ */ r.jsxs("div", { className: "p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm flex items-center gap-2", children: [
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
    }, M = _((I) => I.entity_id.includes("supply_voltage") || I.entity_id.includes("voltage")), D = _((I) => I.entity_id.includes("power_supply_fault")) === "on", j = vy(M), z = _(
      (I) => I.entity_id.includes("bus_cable_disconnected") || I.entity_id.includes("silent")
    ), h = _((I) => I.entity_id.includes("bus_polarity")), C = _((I) => I.entity_id.includes("bus_protocol_port")) || "UART2 (CN105/S21)", H = z === "on", Q = h === "on", ot = !H && !Q, W = _((I) => I.entity_id.includes("reset_reason")) || "Power-on / Normal", ft = _((I) => I.entity_id.includes("boot_count")) || "1", Nt = s.active_slot || "ota_0", ne = _((I) => I.entity_id.includes("outdoor_temperature")), Qt = _((I) => I.entity_id.includes("compressor_frequency")), jt = _((I) => I.entity_id.includes("wifi_signal") || I.entity_id.includes("wifi")), Dt = hy(jt), J = _((I) => I.entity_id.includes("uptime")), at = dy(J), Ut = [];
    return D && Ut.push("24VAC / 3V3 Rail Power Fault Detected"), H && Ut.push("HVAC Comm Cable Disconnected or Silent"), Q && Ut.push("HVAC UART Bus Polarity Reversed"), {
      voltage: {
        raw: M ? `${M} V` : "3.30 V",
        volts: j.volts,
        isFault: D,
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
        activeSlot: Nt
      },
      hvac: {
        outdoorTemp: ne ? `${ne}°C` : null,
        compressorHz: Qt ? `${Qt} Hz` : null
      },
      network: {
        wifiSignal: Dt,
        uptime: at,
        host: s.host,
        port: s.ota_port
      },
      hasAlert: Ut.length > 0,
      alertMessages: Ut
    };
  }, [s, o]);
}
const py = ({
  node: s
}) => {
  const v = by(s), { voltage: d, bus: o, silicon: E, hvac: _, network: M, hasAlert: R, alertMessages: D } = v;
  return /* @__PURE__ */ r.jsxs("div", { className: "space-y-4", children: [
    R && /* @__PURE__ */ r.jsxs("div", { className: "p-3.5 rounded-lg border border-rose-500/30 bg-rose-500/10 text-rose-300 text-sm flex flex-wrap gap-4 items-center", children: [
      /* @__PURE__ */ r.jsxs("div", { className: "flex items-center gap-2 font-semibold text-rose-400", children: [
        /* @__PURE__ */ r.jsx($m, { className: "h-4 w-4" }),
        /* @__PURE__ */ r.jsx("span", { children: "Hardware Diagnostics Alert:" })
      ] }),
      D.map((j, z) => /* @__PURE__ */ r.jsxs("span", { children: [
        "• ",
        j
      ] }, z))
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 text-sm", children: [
      /* @__PURE__ */ r.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3", children: [
        /* @__PURE__ */ r.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ r.jsx(Rm, { className: "h-3.5 w-3.5 text-sky-400" }),
          " LAN Socket"
        ] }),
        /* @__PURE__ */ r.jsxs("span", { className: "font-mono text-[var(--ha-text-primary,#f3f4f6)] font-semibold text-sm mt-1 block truncate", children: [
          M.host,
          ":",
          M.port
        ] })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3", children: [
        /* @__PURE__ */ r.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ r.jsx(km, { className: "h-3.5 w-3.5 text-sky-400" }),
          " Boot Slot"
        ] }),
        /* @__PURE__ */ r.jsxs("span", { className: "font-mono text-sky-400 font-semibold text-sm mt-1 block", children: [
          E.activeSlot,
          " ",
          /* @__PURE__ */ r.jsx("span", { className: "text-xs text-[var(--ha-text-secondary,#9ca3af)] font-normal", children: "(Ping-Pong)" })
        ] })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3", children: [
        /* @__PURE__ */ r.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ r.jsx(
            Fm,
            {
              className: `h-3.5 w-3.5 ${d.isFault ? "text-rose-400" : "text-emerald-400"}`
            }
          ),
          " ",
          "3V3 Rail Voltage"
        ] }),
        /* @__PURE__ */ r.jsxs("span", { className: "font-mono text-[var(--ha-text-primary,#f3f4f6)] font-semibold text-sm mt-1 flex items-center gap-2", children: [
          d.raw,
          /* @__PURE__ */ r.jsx(
            "span",
            {
              className: `text-xs px-1.5 py-0.5 rounded font-sans font-medium ${d.isFault ? "bg-rose-500/20 text-rose-300" : "bg-emerald-500/10 text-emerald-400"}`,
              children: d.health.label
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3", children: [
        /* @__PURE__ */ r.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ r.jsx(
            Cg,
            {
              className: `h-3.5 w-3.5 ${o.isHealthy ? "text-emerald-400" : "text-rose-400"}`
            }
          ),
          " ",
          "HVAC Bus Cable"
        ] }),
        /* @__PURE__ */ r.jsx("span", { className: "text-[var(--ha-text-primary,#f3f4f6)] font-semibold text-sm mt-1 flex items-center gap-1", children: o.cableDisconnected ? /* @__PURE__ */ r.jsx("span", { className: "text-rose-400", children: "Disconnected" }) : o.polarityReversed ? /* @__PURE__ */ r.jsx("span", { className: "text-amber-400", children: "Polarity Inverted" }) : /* @__PURE__ */ r.jsxs("span", { className: "text-emerald-400 flex items-center gap-1.5", children: [
          /* @__PURE__ */ r.jsx(Um, { className: "h-3.5 w-3.5" }),
          o.port ? `Active (${o.port})` : "Active"
        ] }) })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3", children: [
        /* @__PURE__ */ r.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ r.jsx(cy, { className: `h-3.5 w-3.5 ${M.wifiSignal.color}` }),
          " Wi-Fi RSSI"
        ] }),
        /* @__PURE__ */ r.jsx(
          "span",
          {
            className: `font-mono font-semibold text-sm mt-1 block ${M.wifiSignal.color}`,
            children: M.wifiSignal.label
          }
        )
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3", children: [
        /* @__PURE__ */ r.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ r.jsx(qg, { className: "h-3.5 w-3.5 text-[var(--ha-text-secondary,#9ca3af)]" }),
          " Uptime"
        ] }),
        /* @__PURE__ */ r.jsx("span", { className: "text-[var(--ha-text-primary,#f3f4f6)] font-semibold text-sm mt-1 block truncate", children: M.uptime })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3", children: [
        /* @__PURE__ */ r.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ r.jsx(Ks, { className: "h-3.5 w-3.5 text-[var(--ha-text-secondary,#9ca3af)]" }),
          " Reset Reason"
        ] }),
        /* @__PURE__ */ r.jsx("span", { className: "text-[var(--ha-text-primary,#f3f4f6)] font-semibold text-sm mt-1 block truncate", children: E.resetReason })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3", children: [
        /* @__PURE__ */ r.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ r.jsx(Zm, { className: "h-3.5 w-3.5 text-[var(--ha-text-secondary,#9ca3af)]" }),
          " Boot Counter"
        ] }),
        /* @__PURE__ */ r.jsxs("span", { className: "font-mono text-[var(--ha-text-primary,#f3f4f6)] font-semibold text-sm mt-1 block", children: [
          "#",
          E.bootCount
        ] })
      ] }),
      _.outdoorTemp && /* @__PURE__ */ r.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3", children: [
        /* @__PURE__ */ r.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ r.jsx(ny, { className: "h-3.5 w-3.5 text-sky-400" }),
          " Outdoor Temp"
        ] }),
        /* @__PURE__ */ r.jsx("span", { className: "font-mono text-[var(--ha-text-primary,#f3f4f6)] font-semibold text-sm mt-1 block", children: _.outdoorTemp })
      ] }),
      _.compressorHz && /* @__PURE__ */ r.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3", children: [
        /* @__PURE__ */ r.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ r.jsx(Qg, { className: "h-3.5 w-3.5 text-amber-400" }),
          " Compressor"
        ] }),
        /* @__PURE__ */ r.jsx("span", { className: "font-mono text-[var(--ha-text-primary,#f3f4f6)] font-semibold text-sm mt-1 block", children: _.compressorHz })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3", children: [
        /* @__PURE__ */ r.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ r.jsx(Um, { className: "h-3.5 w-3.5 text-emerald-400" }),
          " Factory Calibration"
        ] }),
        /* @__PURE__ */ r.jsx("span", { className: "font-mono text-emerald-400 font-semibold text-sm mt-1 block truncate", children: "0xf000 (Locked)" })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: "rounded-lg bg-[var(--ha-card,#111827)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] p-3", children: [
        /* @__PURE__ */ r.jsxs("span", { className: "text-[var(--ha-text-secondary,#9ca3af)] text-xs font-medium flex items-center gap-1.5", children: [
          /* @__PURE__ */ r.jsx(Rm, { className: "h-3.5 w-3.5 text-[var(--ha-text-secondary,#9ca3af)]" }),
          " Hardware MAC"
        ] }),
        /* @__PURE__ */ r.jsx("span", { className: "font-mono text-[var(--ha-text-primary,#f3f4f6)] font-semibold text-sm mt-1 block truncate", children: s.mac })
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
const Pm = ({ isOnline: s, className: v = "" }) => /* @__PURE__ */ r.jsx("div", { className: `relative flex items-center justify-center shrink-0 ${v}`, children: s ? /* @__PURE__ */ r.jsxs("span", { className: "relative flex h-2.5 w-2.5", children: [
  /* @__PURE__ */ r.jsx("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" }),
  /* @__PURE__ */ r.jsx("span", { className: "relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" })
] }) : /* @__PURE__ */ r.jsx("span", { className: "inline-flex rounded-full h-2.5 w-2.5 bg-rose-500" }) }), Sy = ({ isOnline: s, showLabel: v = !0, className: d = "" }) => /* @__PURE__ */ r.jsxs(
  "div",
  {
    className: `inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium border ${s ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400" : "border-rose-500/20 bg-rose-500/10 text-rose-400"} ${d}`,
    children: [
      /* @__PURE__ */ r.jsx(Pm, { isOnline: s }),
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
), ah = ({ slot: s, className: v = "" }) => /* @__PURE__ */ r.jsxs(Ii, { variant: "slot", className: v, children: [
  /* @__PURE__ */ r.jsx(km, { className: "h-2.5 w-2.5 mr-1" }),
  s
] }), wy = ({ progress: s, className: v = "" }) => /* @__PURE__ */ r.jsx(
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
), _y = ({ rev: s, className: v = "" }) => /* @__PURE__ */ r.jsx(
  "span",
  {
    className: `text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700/60 ${v}`,
    children: s
  }
), Ny = ({
  node: s,
  isExpanded: v,
  selectedBrand: d,
  selectedVersion: o,
  isSubmitting: E,
  errorMessage: _,
  onToggle: M,
  onBrandChange: R,
  onVersionChange: D,
  onFlash: j
}) => {
  const z = oe((Q) => Q.setActiveModal), h = oe((Q) => Q.cancelFlash), C = s.is_online !== !1, H = !!s.latest_version && s.latest_version !== s.installed_version;
  return /* @__PURE__ */ r.jsxs(
    "div",
    {
      className: `rounded-xl border border-[var(--ha-card-border,rgba(255,255,255,0.12))] bg-[var(--ha-card,#111827)] shadow-sm transition-all mb-4 ${v ? "overflow-visible" : "overflow-hidden"}`,
      children: [
        /* @__PURE__ */ r.jsxs(
          "div",
          {
            onClick: () => M(s.node_id),
            className: "flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-4.5 cursor-pointer hover:bg-slate-800/30 transition-colors gap-3 select-none",
            children: [
              /* @__PURE__ */ r.jsxs("div", { className: "flex items-center gap-3.5 min-w-0", children: [
                /* @__PURE__ */ r.jsx(
                  "div",
                  {
                    className: `p-2 rounded-lg border transition-transform duration-200 shrink-0 ${v ? "bg-slate-800 border-slate-700 rotate-180" : "bg-slate-900 border-[var(--ha-card-border,rgba(255,255,255,0.12))]"}`,
                    children: /* @__PURE__ */ r.jsx(Zs, { className: "h-4 w-4 text-[var(--ha-text-secondary,#9ca3af)]" })
                  }
                ),
                /* @__PURE__ */ r.jsx(Pm, { isOnline: C }),
                /* @__PURE__ */ r.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ r.jsxs("div", { className: "text-base font-semibold text-[var(--ha-text-primary,#f3f4f6)] flex items-center gap-2 truncate", children: [
                    /* @__PURE__ */ r.jsx("span", { className: "truncate", children: s.name || "OpenHVAC" }),
                    s.serial_number && /* @__PURE__ */ r.jsxs("span", { className: "font-mono text-sm text-[var(--ha-text-secondary,#9ca3af)] font-normal", children: [
                      "• SN: ",
                      s.serial_number
                    ] })
                  ] }),
                  /* @__PURE__ */ r.jsxs("div", { className: "flex flex-wrap items-center gap-2 text-sm text-[var(--ha-text-secondary,#9ca3af)] mt-0.5 font-mono", children: [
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
                    )
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ r.jsxs("div", { className: "flex flex-wrap items-center gap-2 sm:self-center self-start shrink-0", children: [
                s.ota_in_progress && /* @__PURE__ */ r.jsx(wy, { progress: s.ota_progress }),
                /* @__PURE__ */ r.jsx(th, { brand: s.brand }),
                /* @__PURE__ */ r.jsx(ah, { slot: s.active_slot }),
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
        v && /* @__PURE__ */ r.jsxs("div", { className: "p-4 sm:p-5 pt-3 border-t border-[var(--ha-card-border,rgba(255,255,255,0.12))] bg-[var(--ha-bg,#0b0f19)]/60 space-y-5 overflow-visible animate-in fade-in-50 duration-150", children: [
          /* @__PURE__ */ r.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2.5 pb-3 border-b border-[var(--ha-card-border,rgba(255,255,255,0.1))]", children: [
            /* @__PURE__ */ r.jsxs("div", { className: "flex items-center gap-2.5", children: [
              /* @__PURE__ */ r.jsxs(
                fe,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: (Q) => {
                    Q.stopPropagation(), z("restart", s);
                  },
                  className: "h-9 px-3 text-sm border-[var(--ha-card-border,rgba(255,255,255,0.15))] bg-[var(--ha-card,#111827)] text-[var(--ha-text-primary,#f3f4f6)] hover:bg-slate-800 flex items-center gap-2",
                  children: [
                    /* @__PURE__ */ r.jsx(Ks, { className: "h-4 w-4 text-amber-400" }),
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
                  className: "h-9 px-3 text-sm border-[var(--ha-card-border,rgba(255,255,255,0.15))] bg-[var(--ha-card,#111827)] text-[var(--ha-text-primary,#f3f4f6)] hover:bg-slate-800 flex items-center gap-2",
                  children: [
                    /* @__PURE__ */ r.jsx(Kg, { className: "h-4 w-4 text-sky-400" }),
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
                  className: "h-9 px-3 text-sm border-[var(--ha-card-border,rgba(255,255,255,0.15))] bg-[var(--ha-card,#111827)] text-[var(--ha-text-primary,#f3f4f6)] hover:bg-slate-800 flex items-center gap-2",
                  children: [
                    /* @__PURE__ */ r.jsx(Km, { className: "h-4 w-4 text-[var(--ha-text-secondary,#9ca3af)]" }),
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
                className: "h-9 px-3 text-sm bg-rose-600/20 text-rose-300 border border-rose-500/30 hover:bg-rose-600/40 flex items-center gap-1.5",
                children: [
                  /* @__PURE__ */ r.jsx(zg, { className: "h-4 w-4" }),
                  /* @__PURE__ */ r.jsx("span", { children: "Cancel OTA" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ r.jsxs("div", { children: [
            /* @__PURE__ */ r.jsxs("div", { className: "text-sm font-semibold text-[var(--ha-text-secondary,#9ca3af)] flex items-center gap-2 mb-3", children: [
              /* @__PURE__ */ r.jsx(Zm, { className: "h-4 w-4 text-sky-400" }),
              /* @__PURE__ */ r.jsx("span", { children: "Hardware & Bus Diagnostics" })
            ] }),
            /* @__PURE__ */ r.jsx(py, { node: s })
          ] }),
          /* @__PURE__ */ r.jsx("div", { className: "pt-3 border-t border-[var(--ha-card-border,rgba(255,255,255,0.1))] overflow-visible", children: /* @__PURE__ */ r.jsx(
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
              onBrandChange: (Q) => R(s.node_id, Q),
              onVersionChange: (Q) => D(s.node_id, Q),
              onFlash: () => j(s)
            }
          ) })
        ] })
      ]
    }
  );
};
var Ty = qm();
const ks = P.createContext({}), Ys = ({ open: s, onOpenChange: v, children: d }) => /* @__PURE__ */ r.jsx(ks.Provider, { value: { open: s, onOpenChange: v }, children: d }), lh = P.forwardRef(({ className: s, ...v }, d) => {
  const { onOpenChange: o } = P.useContext(ks);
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
lh.displayName = "DialogOverlay";
const Zi = P.forwardRef(({ className: s, children: v, ...d }, o) => {
  const { open: E, onOpenChange: _ } = P.useContext(ks), M = fg();
  if (P.useEffect(() => {
    if (!E) return;
    const D = (j) => {
      j.key === "Escape" && _?.(!1);
    };
    return window.addEventListener("keydown", D), () => window.removeEventListener("keydown", D);
  }, [E, _]), !E) return null;
  const R = /* @__PURE__ */ r.jsxs("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4", children: [
    /* @__PURE__ */ r.jsx(lh, {}),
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
  return M ? Ty.createPortal(R, M) : R;
});
Zi.displayName = "DialogContent";
const Ki = ({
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
Ki.displayName = "DialogHeader";
const ki = ({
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
ki.displayName = "DialogFooter";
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
const zy = () => {
  const { activeModal: s, setActiveModal: v, restartNode: d, rollbackNode: o, getReleaseNotes: E } = oe(), [_, M] = P.useState(!1), [R, D] = P.useState(null), [j, z] = P.useState(!1), h = s.node, C = s.type !== null && h !== null;
  P.useEffect(() => {
    if (s.type === "changelog" && h) {
      M(!0);
      const W = h.latest_version || h.installed_version;
      E(W).then((ft) => {
        D(ft || "No release notes available for this version.");
      }).finally(() => M(!1));
    } else
      D(null), z(!1);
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
      /* @__PURE__ */ r.jsxs(Ki, { children: [
        /* @__PURE__ */ r.jsx("div", { className: "h-10 w-10 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center mb-2", children: /* @__PURE__ */ r.jsx(Ks, { className: "h-5 w-5" }) }),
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
      /* @__PURE__ */ r.jsxs(ki, { className: "mt-4 gap-2", children: [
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
      /* @__PURE__ */ r.jsxs(Ki, { children: [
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
      /* @__PURE__ */ r.jsxs(ki, { className: "mt-4 gap-2", children: [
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
      /* @__PURE__ */ r.jsxs(Ki, { children: [
        /* @__PURE__ */ r.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ r.jsx(Km, { className: "h-5 w-5 text-sky-400" }),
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
      ] }) : R }),
      /* @__PURE__ */ r.jsx(ki, { children: /* @__PURE__ */ r.jsx(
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
}, Ey = () => {
  const {
    hass: s,
    fleetNodes: v,
    unmanagedCandidates: d,
    isRefreshing: o,
    expandedNodes: E,
    searchQuery: _,
    filterStatus: M,
    selectedBrands: R,
    selectedVersions: D,
    submitting: j,
    errors: z,
    setSearchQuery: h,
    setFilterStatus: C,
    expandAll: H,
    collapseAll: Q,
    subscribeFleet: ot,
    refreshFleet: W,
    probeNode: ft,
    toggleAccordion: Nt,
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
  const at = P.useMemo(() => {
    const Z = _.toLowerCase().trim();
    return v.filter((rt) => {
      if (M === "online" && rt.is_online === !1 || M === "offline" && rt.is_online !== !1 || M === "outdated" && (!rt.latest_version || rt.latest_version === rt.installed_version))
        return !1;
      if (Z) {
        const A = (rt.name || "").toLowerCase().includes(Z), L = (rt.area || "").toLowerCase().includes(Z), k = (rt.host || "").toLowerCase().includes(Z), pt = (rt.mac || "").toLowerCase().includes(Z), mt = (rt.brand || "").toLowerCase().includes(Z), xe = (rt.mac_suffix || "").toLowerCase().includes(Z);
        return A || L || k || pt || mt || xe;
      }
      return !0;
    });
  }, [v, _, M]), Ut = v.length, I = v.filter((Z) => Z.is_online !== !1).length, Vt = Ut - I, Ot = v.filter(
    (Z) => Z.latest_version && Z.latest_version !== Z.installed_version
  ).length, pe = v.length > 0 && E.size === v.length;
  return /* @__PURE__ */ r.jsxs("div", { className: "min-h-full flex flex-col bg-[var(--ha-bg,#0b0f19)] text-[var(--ha-text-primary,#f3f4f6)] font-sans selection:bg-sky-500/30", children: [
    /* @__PURE__ */ r.jsx(zy, {}),
    /* @__PURE__ */ r.jsxs("header", { className: "flex items-center justify-between border-b border-[var(--ha-card-border,rgba(255,255,255,0.12))] bg-[var(--ha-card,#111827)] px-4 sm:px-6 py-4 shadow-sm", children: [
      /* @__PURE__ */ r.jsxs("div", { className: "flex items-center gap-3.5", children: [
        /* @__PURE__ */ r.jsx(
          "div",
          {
            ref: J,
            className: "flex items-center md:hidden"
          }
        ),
        /* @__PURE__ */ r.jsx("div", { className: "h-10 w-10 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0", children: /* @__PURE__ */ r.jsx(Wi, { className: "h-6 w-6" }) }),
        /* @__PURE__ */ r.jsxs("div", { children: [
          /* @__PURE__ */ r.jsx("h1", { className: "text-lg sm:text-xl font-bold text-[var(--ha-text-primary,#f3f4f6)] tracking-tight", children: "LinkerLabs Firmware Supervisory" }),
          /* @__PURE__ */ r.jsx("p", { className: "text-sm text-[var(--ha-text-secondary,#9ca3af)] hidden sm:block", children: "OpenHVAC controller fleet & differential firmware manager" })
        ] })
      ] }),
      /* @__PURE__ */ r.jsxs("div", { className: "flex items-center gap-2.5", children: [
        Ot > 0 && /* @__PURE__ */ r.jsxs(
          fe,
          {
            size: "sm",
            onClick: () => Dt(),
            className: "hidden md:flex text-sm bg-amber-600 hover:bg-amber-500 text-white font-medium items-center gap-2 h-9 px-3.5",
            children: [
              /* @__PURE__ */ r.jsx(Jm, { className: "h-4 w-4" }),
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
            className: "flex items-center gap-2 text-sm border-[var(--ha-card-border,rgba(255,255,255,0.15))] bg-[var(--ha-card,#111827)] text-[var(--ha-text-primary,#f3f4f6)] hover:bg-slate-800 h-9 px-3.5",
            children: [
              /* @__PURE__ */ r.jsx(
                Wg,
                {
                  className: `h-4 w-4 text-sky-400 ${o ? "animate-spin" : ""}`
                }
              ),
              /* @__PURE__ */ r.jsx("span", { className: "hidden sm:inline", children: o ? "Checking Fleet..." : "Refresh" })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ r.jsxs("main", { className: "flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6 space-y-5 pb-32", children: [
      /* @__PURE__ */ r.jsx(fy, { candidates: d }),
      /* @__PURE__ */ r.jsxs("div", { className: "flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[var(--ha-card,#111827)] p-3.5 rounded-xl border border-[var(--ha-card-border,rgba(255,255,255,0.12))]", children: [
        /* @__PURE__ */ r.jsxs("div", { className: "relative flex-1 min-w-[220px]", children: [
          /* @__PURE__ */ r.jsx(ty, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--ha-text-secondary,#9ca3af)]" }),
          /* @__PURE__ */ r.jsx(
            "input",
            {
              type: "text",
              value: _,
              onChange: (Z) => h(Z.target.value),
              placeholder: "Search controllers...",
              className: "w-full pl-10 pr-3.5 py-2 text-sm bg-[var(--ha-bg,#0b0f19)] border border-[var(--ha-card-border,rgba(255,255,255,0.12))] rounded-lg text-[var(--ha-text-primary,#f3f4f6)] placeholder:text-[var(--ha-text-secondary,#9ca3af)]/60 focus:outline-none focus:border-sky-500/50"
            }
          )
        ] }),
        /* @__PURE__ */ r.jsxs("div", { className: "flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 select-none", children: [
          [
            { id: "all", label: "All", count: Ut },
            { id: "outdated", label: "Updates", count: Ot },
            { id: "online", label: "Online", count: I },
            { id: "offline", label: "Offline", count: Vt }
          ].map((Z) => /* @__PURE__ */ r.jsxs(
            "button",
            {
              onClick: () => C(Z.id),
              className: `px-3 py-1.5 text-sm rounded-lg font-medium transition-colors flex items-center gap-2 shrink-0 ${M === Z.id ? "bg-sky-500 text-white shadow-sm" : "bg-[var(--ha-bg,#0b0f19)] text-[var(--ha-text-secondary,#9ca3af)] hover:text-white border border-[var(--ha-card-border,rgba(255,255,255,0.12))]"}`,
              children: [
                /* @__PURE__ */ r.jsx("span", { children: Z.label }),
                /* @__PURE__ */ r.jsx(
                  "span",
                  {
                    className: `text-xs px-2 py-0.5 rounded-full ${M === Z.id ? "bg-white/20 text-white font-semibold" : "bg-slate-800 text-slate-300"}`,
                    children: Z.count
                  }
                )
              ]
            },
            Z.id
          )),
          /* @__PURE__ */ r.jsx("div", { className: "h-5 w-px bg-[var(--ha-card-border,rgba(255,255,255,0.12))] mx-1 shrink-0" }),
          /* @__PURE__ */ r.jsx(
            fe,
            {
              variant: "outline",
              size: "sm",
              onClick: pe ? Q : H,
              className: "h-8 px-2.5 text-xs border-[var(--ha-card-border,rgba(255,255,255,0.12))] bg-[var(--ha-bg,#0b0f19)] text-[var(--ha-text-secondary,#9ca3af)] hover:text-white shrink-0 flex items-center gap-1.5",
              children: pe ? /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
                /* @__PURE__ */ r.jsx(Mg, { className: "h-4 w-4" }),
                /* @__PURE__ */ r.jsx("span", { className: "hidden md:inline", children: "Collapse" })
              ] }) : /* @__PURE__ */ r.jsxs(r.Fragment, { children: [
                /* @__PURE__ */ r.jsx(Zs, { className: "h-4 w-4" }),
                /* @__PURE__ */ r.jsx("span", { className: "hidden md:inline", children: "Expand" })
              ] })
            }
          )
        ] })
      ] }),
      at.length === 0 ? /* @__PURE__ */ r.jsxs("div", { className: "text-center py-16 border border-dashed border-[var(--ha-card-border,rgba(255,255,255,0.12))] rounded-xl bg-[var(--ha-card,#111827)]/40 p-8", children: [
        /* @__PURE__ */ r.jsx(Wi, { className: "h-10 w-10 text-[var(--ha-text-secondary,#9ca3af)] mx-auto mb-3 opacity-50" }),
        /* @__PURE__ */ r.jsx("p", { className: "text-base font-medium text-[var(--ha-text-primary,#f3f4f6)]", children: "No matching OpenHVAC controllers found" }),
        /* @__PURE__ */ r.jsx("p", { className: "text-sm text-[var(--ha-text-secondary,#9ca3af)] mt-1", children: "Try adjusting your search query or filter status." })
      ] }) : /* @__PURE__ */ r.jsx("div", { className: "space-y-4", children: at.map((Z) => /* @__PURE__ */ r.jsx(
        Ny,
        {
          node: Z,
          isExpanded: E.has(Z.node_id),
          selectedBrand: R[Z.node_id] || Z.brand,
          selectedVersion: D[Z.node_id] || Z.latest_version || Z.installed_version,
          isSubmitting: !!j[Z.node_id],
          errorMessage: z[Z.node_id],
          onToggle: Nt,
          onBrandChange: ne,
          onVersionChange: Qt,
          onFlash: jt
        },
        Z.node_id
      )) })
    ] })
  ] });
}, nh = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}.container{width:100%}@media(min-width:640px){.container{max-width:640px}}@media(min-width:768px){.container{max-width:768px}}@media(min-width:1024px){.container{max-width:1024px}}@media(min-width:1280px){.container{max-width:1280px}}@media(min-width:1536px){.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.inset-0{inset:0}.left-0{left:0}.left-3\\.5{left:.875rem}.right-2\\.5{right:.625rem}.right-4{right:1rem}.top-1\\/2{top:50%}.top-4{top:1rem}.top-full{top:100%}.z-50{z-index:50}.m-0{margin:0}.m-2{margin:.5rem}.-mx-1{margin-left:-.25rem;margin-right:-.25rem}.mx-1{margin-left:.25rem;margin-right:.25rem}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.my-3{margin-top:.75rem;margin-bottom:.75rem}.mb-1\\.5{margin-bottom:.375rem}.mb-2{margin-bottom:.5rem}.mb-3{margin-bottom:.75rem}.mb-4{margin-bottom:1rem}.mb-6{margin-bottom:1.5rem}.ml-2{margin-left:.5rem}.ml-3{margin-left:.75rem}.mr-1{margin-right:.25rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-1\\.5{margin-top:.375rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.block{display:block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.h-10{height:2.5rem}.h-2{height:.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-6{height:1.5rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-full{height:100%}.h-px{height:1px}.max-h-64{max-height:16rem}.max-h-\\[80vh\\]{max-height:80vh}.min-h-full{min-height:100%}.min-h-screen{min-height:100vh}.w-10{width:2.5rem}.w-2{width:.5rem}.w-2\\.5{width:.625rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-5{width:1.25rem}.w-6{width:1.5rem}.w-8{width:2rem}.w-9{width:2.25rem}.w-full{width:100%}.w-px{width:1px}.min-w-0{min-width:0px}.min-w-\\[220px\\]{min-width:220px}.min-w-\\[8rem\\]{min-width:8rem}.max-w-6xl{max-width:72rem}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-xl{max-width:36rem}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-180{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes ping{75%,to{transform:scale(2);opacity:0}}.animate-ping{animation:ping 1s cubic-bezier(0,0,.2,1) infinite}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-pointer{cursor:pointer}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.select-text{-webkit-user-select:text;-moz-user-select:text;user-select:text}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-center{align-items:center}.items-stretch{align-items:stretch}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-3\\.5{gap:.875rem}.gap-4{gap:1rem}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-2\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.625rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.625rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-3\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.875rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.875rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.self-start{align-self:flex-start}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.whitespace-pre-wrap{white-space:pre-wrap}.break-all{word-break:break-all}.rounded{border-radius:.25rem}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:var(--radius)}.rounded-md{border-radius:calc(var(--radius) - 2px)}.rounded-sm{border-radius:calc(var(--radius) - 4px)}.rounded-xl{border-radius:.75rem}.border{border-width:1px}.border-b{border-bottom-width:1px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-\\[var\\(--ha-card-border\\,rgba\\(255\\,255\\,255\\,0\\.1\\)\\)\\]{border-color:var(--ha-card-border,rgba(255,255,255,.1))}.border-\\[var\\(--ha-card-border\\,rgba\\(255\\,255\\,255\\,0\\.12\\)\\)\\]{border-color:var(--ha-card-border,rgba(255,255,255,.12))}.border-\\[var\\(--ha-card-border\\,rgba\\(255\\,255\\,255\\,0\\.15\\)\\)\\]{border-color:var(--ha-card-border,rgba(255,255,255,.15))}.border-\\[var\\(--ha-card-border\\,rgba\\(255\\,255\\,255\\,0\\.18\\)\\)\\]{border-color:var(--ha-card-border,rgba(255,255,255,.18))}.border-amber-500\\/30{border-color:#f59e0b4d}.border-amber-500\\/40{border-color:#f59e0b66}.border-border{border-color:hsl(var(--border))}.border-cyan-500\\/30{border-color:#06b6d44d}.border-emerald-500\\/20{border-color:#10b98133}.border-emerald-500\\/30{border-color:#10b9814d}.border-indigo-500\\/30{border-color:#6366f14d}.border-rose-500\\/20{border-color:#f43f5e33}.border-rose-500\\/30{border-color:#f43f5e4d}.border-rose-900\\/50{border-color:#88133780}.border-sky-500\\/30{border-color:#0ea5e94d}.border-sky-500\\/40{border-color:#0ea5e966}.border-slate-700{--tw-border-opacity: 1;border-color:rgb(51 65 85 / var(--tw-border-opacity, 1))}.border-slate-700\\/50{border-color:#33415580}.border-slate-700\\/60{border-color:#33415599}.border-slate-800{--tw-border-opacity: 1;border-color:rgb(30 41 59 / var(--tw-border-opacity, 1))}.border-transparent{border-color:transparent}.bg-\\[var\\(--ha-bg\\,\\#0b0f19\\)\\]{background-color:var(--ha-bg,#0b0f19)}.bg-\\[var\\(--ha-card\\,\\#111827\\)\\]{background-color:var(--ha-card,#111827)}.bg-\\[var\\(--ha-card-border\\,rgba\\(255\\,255\\,255\\,0\\.1\\)\\)\\]{background-color:var(--ha-card-border,rgba(255,255,255,.1))}.bg-\\[var\\(--ha-card-border\\,rgba\\(255\\,255\\,255\\,0\\.12\\)\\)\\]{background-color:var(--ha-card-border,rgba(255,255,255,.12))}.bg-amber-500\\/10{background-color:#f59e0b1a}.bg-amber-500\\/20{background-color:#f59e0b33}.bg-amber-600{--tw-bg-opacity: 1;background-color:rgb(217 119 6 / var(--tw-bg-opacity, 1))}.bg-black\\/80{background-color:#000c}.bg-card{background-color:hsl(var(--card))}.bg-cyan-500\\/10{background-color:#06b6d41a}.bg-destructive{background-color:hsl(var(--destructive))}.bg-emerald-400{--tw-bg-opacity: 1;background-color:rgb(52 211 153 / var(--tw-bg-opacity, 1))}.bg-emerald-500{--tw-bg-opacity: 1;background-color:rgb(16 185 129 / var(--tw-bg-opacity, 1))}.bg-emerald-500\\/10{background-color:#10b9811a}.bg-indigo-500\\/10{background-color:#6366f11a}.bg-primary{background-color:hsl(var(--primary))}.bg-rose-500{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.bg-rose-500\\/10{background-color:#f43f5e1a}.bg-rose-500\\/20{background-color:#f43f5e33}.bg-rose-600{--tw-bg-opacity: 1;background-color:rgb(225 29 72 / var(--tw-bg-opacity, 1))}.bg-rose-600\\/20{background-color:#e11d4833}.bg-rose-950\\/40{background-color:#4c051966}.bg-rose-950\\/60{background-color:#4c051999}.bg-secondary{background-color:hsl(var(--secondary))}.bg-sky-400{--tw-bg-opacity: 1;background-color:rgb(56 189 248 / var(--tw-bg-opacity, 1))}.bg-sky-500{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.bg-sky-500\\/10{background-color:#0ea5e91a}.bg-sky-500\\/15{background-color:#0ea5e926}.bg-sky-600{--tw-bg-opacity: 1;background-color:rgb(2 132 199 / var(--tw-bg-opacity, 1))}.bg-slate-800{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.bg-slate-800\\/80{background-color:#1e293bcc}.bg-slate-900{--tw-bg-opacity: 1;background-color:rgb(15 23 42 / var(--tw-bg-opacity, 1))}.bg-slate-900\\/90{background-color:#0f172ae6}.bg-slate-950{--tw-bg-opacity: 1;background-color:rgb(2 6 23 / var(--tw-bg-opacity, 1))}.bg-transparent{background-color:transparent}.bg-white\\/20{background-color:#fff3}.bg-gradient-to-r{background-image:linear-gradient(to right,var(--tw-gradient-stops))}.from-sky-500{--tw-gradient-from: #0ea5e9 var(--tw-gradient-from-position);--tw-gradient-to: rgb(14 165 233 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.to-blue-600{--tw-gradient-to: #2563eb var(--tw-gradient-to-position)}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1\\.5{padding:.375rem}.p-2{padding:.5rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-6{padding:1.5rem}.p-8{padding:2rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-3\\.5{padding-left:.875rem;padding-right:.875rem}.px-4{padding-left:1rem;padding-right:1rem}.px-8{padding-left:2rem;padding-right:2rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-16{padding-top:4rem;padding-bottom:4rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-4{padding-top:1rem;padding-bottom:1rem}.pb-1{padding-bottom:.25rem}.pb-3{padding-bottom:.75rem}.pb-32{padding-bottom:8rem}.pl-10{padding-left:2.5rem}.pl-3{padding-left:.75rem}.pr-3\\.5{padding-right:.875rem}.pr-8{padding-right:2rem}.pt-0{padding-top:0}.pt-1{padding-top:.25rem}.pt-3{padding-top:.75rem}.text-left{text-align:left}.text-center{text-align:center}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.font-sans{font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-base{font-size:1rem;line-height:1.5rem}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xs{font-size:.75rem;line-height:1rem}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.leading-none{line-height:1}.leading-relaxed{line-height:1.625}.tracking-tight{letter-spacing:-.025em}.tracking-wider{letter-spacing:.05em}.text-\\[var\\(--ha-text-primary\\,\\#f3f4f6\\)\\]{color:var(--ha-text-primary,#f3f4f6)}.text-\\[var\\(--ha-text-secondary\\,\\#9ca3af\\)\\]{color:var(--ha-text-secondary,#9ca3af)}.text-amber-100{--tw-text-opacity: 1;color:rgb(254 243 199 / var(--tw-text-opacity, 1))}.text-amber-200{--tw-text-opacity: 1;color:rgb(253 230 138 / var(--tw-text-opacity, 1))}.text-amber-200\\/80{color:#fde68acc}.text-amber-300{--tw-text-opacity: 1;color:rgb(252 211 77 / var(--tw-text-opacity, 1))}.text-amber-400{--tw-text-opacity: 1;color:rgb(251 191 36 / var(--tw-text-opacity, 1))}.text-card-foreground{color:hsl(var(--card-foreground))}.text-cyan-400{--tw-text-opacity: 1;color:rgb(34 211 238 / var(--tw-text-opacity, 1))}.text-destructive-foreground{color:hsl(var(--destructive-foreground))}.text-emerald-300{--tw-text-opacity: 1;color:rgb(110 231 183 / var(--tw-text-opacity, 1))}.text-emerald-400{--tw-text-opacity: 1;color:rgb(52 211 153 / var(--tw-text-opacity, 1))}.text-foreground{color:hsl(var(--foreground))}.text-indigo-300{--tw-text-opacity: 1;color:rgb(165 180 252 / var(--tw-text-opacity, 1))}.text-muted-foreground{color:hsl(var(--muted-foreground))}.text-primary{color:hsl(var(--primary))}.text-primary-foreground{color:hsl(var(--primary-foreground))}.text-rose-200{--tw-text-opacity: 1;color:rgb(254 205 211 / var(--tw-text-opacity, 1))}.text-rose-300{--tw-text-opacity: 1;color:rgb(253 164 175 / var(--tw-text-opacity, 1))}.text-rose-300\\/80{color:#fda4afcc}.text-rose-400{--tw-text-opacity: 1;color:rgb(251 113 133 / var(--tw-text-opacity, 1))}.text-rose-400\\/60{color:#fb718599}.text-secondary-foreground{color:hsl(var(--secondary-foreground))}.text-sky-300{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.text-sky-400{--tw-text-opacity: 1;color:rgb(56 189 248 / var(--tw-text-opacity, 1))}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-300{--tw-text-opacity: 1;color:rgb(203 213 225 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline-offset-4{text-underline-offset:4px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-75{opacity:.75}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-100{transition-duration:.1s}.duration-150{transition-duration:.15s}.duration-200{transition-duration:.2s}.duration-300{transition-duration:.3s}@keyframes enter{0%{opacity:var(--tw-enter-opacity, 1);transform:translate3d(var(--tw-enter-translate-x, 0),var(--tw-enter-translate-y, 0),0) scale3d(var(--tw-enter-scale, 1),var(--tw-enter-scale, 1),var(--tw-enter-scale, 1)) rotate(var(--tw-enter-rotate, 0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity, 1);transform:translate3d(var(--tw-exit-translate-x, 0),var(--tw-exit-translate-y, 0),0) scale3d(var(--tw-exit-scale, 1),var(--tw-exit-scale, 1),var(--tw-exit-scale, 1)) rotate(var(--tw-exit-rotate, 0))}}.animate-in{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.fade-in{--tw-enter-opacity: 0}.fade-in-50{--tw-enter-opacity: .5}.zoom-in-95{--tw-enter-scale: .95}.duration-100{animation-duration:.1s}.duration-150{animation-duration:.15s}.duration-200{animation-duration:.2s}.duration-300{animation-duration:.3s}:host{display:block;height:100%;box-sizing:border-box;overflow-y:auto;-webkit-overflow-scrolling:touch}:host,:root,.openhvac-scope{--radius: .5rem;--ha-bg: var(--primary-background-color, #0b0f19);--ha-card: var(--card-background-color, var(--ha-card-background, #111827));--ha-card-subtle: var(--secondary-background-color, #1a2234);--ha-card-border: var(--divider-color, rgba(255, 255, 255, .12));--ha-primary: var(--primary-color, #0284c7);--ha-text-primary: var(--primary-text-color, #f3f4f6);--ha-text-secondary: var(--secondary-text-color, #9ca3af);--ha-success: var(--success-color, #10b981);--ha-warning: var(--warning-color, #f59e0b);--ha-error: var(--error-color, #ef4444);font-size:14px;line-height:1.5;font-family:var(--ha-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif);color:var(--ha-text-primary);background-color:var(--ha-bg)}.ha-react-app-root{min-height:100%;width:100%;box-sizing:border-box}*,*:before,*:after{box-sizing:border-box}::-webkit-scrollbar{width:6px;height:6px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#ffffff26;border-radius:3px}::-webkit-scrollbar-thumb:hover{background:#ffffff4d}.selection\\:bg-sky-500 *::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500 *::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30 *::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30 *::selection{background-color:#0ea5e94d}.selection\\:text-white *::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white *::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:bg-sky-500::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30::selection{background-color:#0ea5e94d}.selection\\:text-white::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:bg-accent:hover{background-color:hsl(var(--accent))}.hover\\:bg-amber-500:hover{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.hover\\:bg-destructive\\/80:hover{background-color:hsl(var(--destructive) / .8)}.hover\\:bg-destructive\\/90:hover{background-color:hsl(var(--destructive) / .9)}.hover\\:bg-primary\\/80:hover{background-color:hsl(var(--primary) / .8)}.hover\\:bg-primary\\/90:hover{background-color:hsl(var(--primary) / .9)}.hover\\:bg-rose-500:hover{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.hover\\:bg-rose-500\\/30:hover{background-color:#f43f5e4d}.hover\\:bg-rose-600\\/40:hover{background-color:#e11d4866}.hover\\:bg-secondary\\/80:hover{background-color:hsl(var(--secondary) / .8)}.hover\\:bg-sky-500:hover{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-700:hover{--tw-bg-opacity: 1;background-color:rgb(51 65 85 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-800:hover{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-800\\/30:hover{background-color:#1e293b4d}.hover\\:bg-slate-800\\/40:hover{background-color:#1e293b66}.hover\\:from-sky-400:hover{--tw-gradient-from: #38bdf8 var(--tw-gradient-from-position);--tw-gradient-to: rgb(56 189 248 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.hover\\:to-blue-500:hover{--tw-gradient-to: #3b82f6 var(--tw-gradient-to-position)}.hover\\:text-accent-foreground:hover{color:hsl(var(--accent-foreground))}.hover\\:text-white:hover{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:underline:hover{text-decoration-line:underline}.focus\\:border-sky-500\\/50:focus{border-color:#0ea5e980}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-1:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-ring:focus{--tw-ring-color: hsl(var(--ring))}.focus\\:ring-sky-500:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(14 165 233 / var(--tw-ring-opacity, 1))}.focus\\:ring-offset-2:focus{--tw-ring-offset-width: 2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-1:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-color: hsl(var(--ring))}.active\\:bg-rose-500\\/40:active{background-color:#f43f5e66}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-50:disabled{opacity:.5}@media(min-width:640px){.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:items-center{align-items:center}.sm\\:justify-end{justify-content:flex-end}.sm\\:space-x-2>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(.5rem * var(--tw-space-x-reverse));margin-left:calc(.5rem * calc(1 - var(--tw-space-x-reverse)))}.sm\\:self-center{align-self:center}.sm\\:p-5{padding:1.25rem}.sm\\:p-6{padding:1.5rem}.sm\\:px-6{padding-left:1.5rem;padding-right:1.5rem}.sm\\:pb-0{padding-bottom:0}.sm\\:text-left{text-align:left}.sm\\:text-xl{font-size:1.25rem;line-height:1.75rem}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:hidden{display:none}.md\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}}@media(min-width:1024px){.lg\\:grid-cols-6{grid-template-columns:repeat(6,minmax(0,1fr))}}', Cy = Ym({
  component: Ey,
  styles: nh,
  onHassChange: (s) => oe.getState().setHass(s)
}), Ay = ({
  hass: s,
  config: v
}) => {
  const d = oe((A) => A.hass), o = oe((A) => A.selectedBrands), E = oe((A) => A.selectedVersions), _ = oe((A) => A.submitting), M = oe((A) => A.errors), R = oe((A) => A.setSelectedBrand), D = oe((A) => A.setSelectedVersion), j = oe((A) => A.flashEntity), z = s || d, h = Xi.useMemo(() => {
    if (v?.entity) return v.entity;
    if (z?.states) {
      const A = Object.keys(z.states).find(
        (L) => L.startsWith("update.linkerlabs_") || L.startsWith("update.") && L.includes("openhvac")
      );
      return A || Object.keys(z.states).find((L) => L.startsWith("update."));
    }
  }, [v?.entity, z?.states]), C = h ? z?.states[h] : void 0, H = C?.attributes || {}, Q = !!(C && C.state !== "unavailable"), ot = Math.min(Math.max(H.update_percentage ?? 0, 0), 100), W = !!(H.in_progress || h && _[h]), ft = (H.current_brand || "mitsubishi").toLowerCase(), Nt = H.installed_version || (C?.state !== "off" && C?.state !== "on" && C?.state !== "unavailable" ? C?.state : "v1.0.0") || "v1.0.0", ne = H.hw_revision || "Rev 1.0", Qt = H.active_partition || "ota_0", jt = H.status_message || `Flashing target partition (${ot}%)...`, Dt = H.available_brands && H.available_brands.length > 0 ? H.available_brands : ["mitsubishi", "daikin", "panasonic", "hisense", "midea"], J = H.available_versions && H.available_versions.length > 0 ? H.available_versions : [Nt, H.latest_version].filter(Boolean);
  if (P.useEffect(() => {
    if (h) {
      if (!o[h] && Dt.length > 0) {
        const A = Dt.includes(ft) ? ft : Dt[0];
        R(h, A);
      }
      if (!E[h] && J.length > 0) {
        const A = H.latest_version || Nt;
        D(h, A);
      }
    }
  }, [
    h,
    o,
    E,
    Dt,
    J,
    ft,
    Nt,
    H.latest_version,
    R,
    D
  ]), !z || !h)
    return /* @__PURE__ */ r.jsx("div", { className: "p-4 text-xs text-[var(--ha-text-secondary,#9ca3af)]", children: "Searching for OpenHVAC firmware entities..." });
  if (!C)
    return /* @__PURE__ */ r.jsxs("div", { className: "p-4 text-xs text-rose-400", children: [
      "Entity ",
      /* @__PURE__ */ r.jsx("strong", { children: h }),
      " not found in Home Assistant."
    ] });
  const at = o[h] || ft, Ut = E[h] || H.latest_version || Nt, I = !!_[h], Vt = M[h], Ot = v?.title || H.device_name || (H.mac_suffix ? `OpenHVAC — ${H.mac_suffix}` : "OpenHVAC"), pe = [
    H.serial_number ? `SN: ${H.serial_number}` : "Firmware Manager",
    H.area ? `Area: ${H.area}` : null,
    H.ip_address ? H.ip_address : null
  ].filter(Boolean), Z = () => {
    j(h, at, Ut);
  }, rt = !!H.latest_version && H.latest_version !== Nt;
  return /* @__PURE__ */ r.jsxs("div", { className: "rounded-xl border border-[var(--ha-card-border,rgba(255,255,255,0.12))] bg-[var(--ha-card,#111827)] text-[var(--ha-text-primary,#f3f4f6)] shadow-sm p-4 space-y-4 font-sans select-none", children: [
    /* @__PURE__ */ r.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ r.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ r.jsx("div", { className: "h-8 w-8 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0", children: /* @__PURE__ */ r.jsx(Wi, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ r.jsxs("div", { children: [
          /* @__PURE__ */ r.jsx("h3", { className: "text-sm font-semibold text-[var(--ha-text-primary,#f3f4f6)] tracking-tight", children: Ot }),
          /* @__PURE__ */ r.jsx("p", { className: "text-[11px] text-[var(--ha-text-secondary,#9ca3af)]", children: pe.join(" • ") })
        ] })
      ] }),
      /* @__PURE__ */ r.jsx(_y, { rev: ne })
    ] }),
    /* @__PURE__ */ r.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
      H.mac_suffix && /* @__PURE__ */ r.jsxs("span", { className: "text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700/60", children: [
        "SN: ",
        H.mac_suffix
      ] }),
      /* @__PURE__ */ r.jsx(Sy, { isOnline: Q }),
      /* @__PURE__ */ r.jsx(th, { brand: ft }),
      /* @__PURE__ */ r.jsx(ah, { slot: Qt }),
      /* @__PURE__ */ r.jsx(eh, { version: Nt, hasUpdate: rt }),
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
        currentVersion: Nt,
        latestVersion: H.latest_version,
        availableBrands: Dt,
        availableVersions: J,
        isOnline: Q,
        isFlashing: W,
        progress: ot,
        statusMessage: jt,
        selectedBrand: at,
        selectedVersion: Ut,
        isSubmitting: I,
        errorMessage: Vt,
        onBrandChange: (A) => R(h, A),
        onVersionChange: (A) => D(h, A),
        onFlash: Z,
        buttonLabel: "Flash Engine via LAN",
        compact: !0
      }
    )
  ] });
}, jy = Ym({
  component: Ay,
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
  customElements.get("openhvac-card") || customElements.define("openhvac-card", jy);
} catch {
}
try {
  customElements.get("openhvac-panel") || customElements.define("openhvac-panel", Cy);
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
  jy as OpenHVACCard,
  Cy as OpenHVACPanel,
  Vm as PortalContext,
  dg as PortalProvider,
  vg as adoptStylesheet,
  hg as createAdoptedStylesheet,
  Ym as createHassElement,
  fg as usePortalContainer
};
