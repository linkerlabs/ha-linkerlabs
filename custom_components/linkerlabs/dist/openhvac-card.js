function Fg(o) {
  return o && o.__esModule && Object.prototype.hasOwnProperty.call(o, "default") ? o.default : o;
}
var Uo = { exports: {} }, ru = {};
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
function Wg() {
  if (Sm) return ru;
  Sm = 1;
  var o = Symbol.for("react.transitional.element"), v = Symbol.for("react.fragment");
  function d(r, C, _) {
    var M = null;
    if (_ !== void 0 && (M = "" + _), C.key !== void 0 && (M = "" + C.key), "key" in C) {
      _ = {};
      for (var R in C)
        R !== "key" && (_[R] = C[R]);
    } else _ = C;
    return C = _.ref, {
      $$typeof: o,
      type: r,
      key: M,
      ref: C !== void 0 ? C : null,
      props: _
    };
  }
  return ru.Fragment = v, ru.jsx = d, ru.jsxs = d, ru;
}
var _m;
function Ig() {
  return _m || (_m = 1, Uo.exports = Wg()), Uo.exports;
}
var s = Ig(), Ho = { exports: {} }, fu = {}, Bo = { exports: {} }, qo = {};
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
function Pg() {
  return Nm || (Nm = 1, (function(o) {
    function v(E, V) {
      var k = E.length;
      E.push(V);
      t: for (; 0 < k; ) {
        var bt = k - 1 >>> 1, dt = E[bt];
        if (0 < C(dt, V))
          E[bt] = V, E[k] = dt, k = bt;
        else break t;
      }
    }
    function d(E) {
      return E.length === 0 ? null : E[0];
    }
    function r(E) {
      if (E.length === 0) return null;
      var V = E[0], k = E.pop();
      if (k !== V) {
        E[0] = k;
        t: for (var bt = 0, dt = E.length, pe = dt >>> 1; bt < pe; ) {
          var Le = 2 * (bt + 1) - 1, cl = E[Le], g = Le + 1, O = E[g];
          if (0 > C(cl, k))
            g < dt && 0 > C(O, cl) ? (E[bt] = O, E[g] = k, bt = g) : (E[bt] = cl, E[Le] = k, bt = Le);
          else if (g < dt && 0 > C(O, k))
            E[bt] = O, E[g] = k, bt = g;
          else break t;
        }
      }
      return V;
    }
    function C(E, V) {
      var k = E.sortIndex - V.sortIndex;
      return k !== 0 ? k : E.id - V.id;
    }
    if (o.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var _ = performance;
      o.unstable_now = function() {
        return _.now();
      };
    } else {
      var M = Date, R = M.now();
      o.unstable_now = function() {
        return M.now() - R;
      };
    }
    var D = [], A = [], z = 1, h = null, j = 3, H = !1, Q = !1, ft = !1, W = !1, ot = typeof setTimeout == "function" ? setTimeout : null, Nt = typeof clearTimeout == "function" ? clearTimeout : null, $t = typeof setImmediate < "u" ? setImmediate : null;
    function Xt(E) {
      for (var V = d(A); V !== null; ) {
        if (V.callback === null) r(A);
        else if (V.startTime <= E)
          r(A), V.sortIndex = V.expirationTime, v(D, V);
        else break;
        V = d(A);
      }
    }
    function jt(E) {
      if (ft = !1, Xt(E), !Q)
        if (d(D) !== null)
          Q = !0, Mt || (Mt = !0, Rt());
        else {
          var V = d(A);
          V !== null && K(jt, V.startTime - E);
        }
    }
    var Mt = !1, F = -1, at = 5, At = -1;
    function I() {
      return W ? !0 : !(o.unstable_now() - At < at);
    }
    function Dt() {
      if (W = !1, Mt) {
        var E = o.unstable_now();
        At = E;
        var V = !0;
        try {
          t: {
            Q = !1, ft && (ft = !1, Nt(F), F = -1), H = !0;
            var k = j;
            try {
              e: {
                for (Xt(E), h = d(D); h !== null && !(h.expirationTime > E && I()); ) {
                  var bt = h.callback;
                  if (typeof bt == "function") {
                    h.callback = null, j = h.priorityLevel;
                    var dt = bt(
                      h.expirationTime <= E
                    );
                    if (E = o.unstable_now(), typeof dt == "function") {
                      h.callback = dt, Xt(E), V = !0;
                      break e;
                    }
                    h === d(D) && r(D), Xt(E);
                  } else r(D);
                  h = d(D);
                }
                if (h !== null) V = !0;
                else {
                  var pe = d(A);
                  pe !== null && K(
                    jt,
                    pe.startTime - E
                  ), V = !1;
                }
              }
              break t;
            } finally {
              h = null, j = k, H = !1;
            }
            V = void 0;
          }
        } finally {
          V ? Rt() : Mt = !1;
        }
      }
    }
    var Rt;
    if (typeof $t == "function")
      Rt = function() {
        $t(Dt);
      };
    else if (typeof MessageChannel < "u") {
      var Oe = new MessageChannel(), be = Oe.port2;
      Oe.port1.onmessage = Dt, Rt = function() {
        be.postMessage(null);
      };
    } else
      Rt = function() {
        ot(Dt, 0);
      };
    function K(E, V) {
      F = ot(function() {
        E(o.unstable_now());
      }, V);
    }
    o.unstable_IdlePriority = 5, o.unstable_ImmediatePriority = 1, o.unstable_LowPriority = 4, o.unstable_NormalPriority = 3, o.unstable_Profiling = null, o.unstable_UserBlockingPriority = 2, o.unstable_cancelCallback = function(E) {
      E.callback = null;
    }, o.unstable_forceFrameRate = function(E) {
      0 > E || 125 < E ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : at = 0 < E ? Math.floor(1e3 / E) : 5;
    }, o.unstable_getCurrentPriorityLevel = function() {
      return j;
    }, o.unstable_next = function(E) {
      switch (j) {
        case 1:
        case 2:
        case 3:
          var V = 3;
          break;
        default:
          V = j;
      }
      var k = j;
      j = V;
      try {
        return E();
      } finally {
        j = k;
      }
    }, o.unstable_requestPaint = function() {
      W = !0;
    }, o.unstable_runWithPriority = function(E, V) {
      switch (E) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          E = 3;
      }
      var k = j;
      j = E;
      try {
        return V();
      } finally {
        j = k;
      }
    }, o.unstable_scheduleCallback = function(E, V, k) {
      var bt = o.unstable_now();
      switch (typeof k == "object" && k !== null ? (k = k.delay, k = typeof k == "number" && 0 < k ? bt + k : bt) : k = bt, E) {
        case 1:
          var dt = -1;
          break;
        case 2:
          dt = 250;
          break;
        case 5:
          dt = 1073741823;
          break;
        case 4:
          dt = 1e4;
          break;
        default:
          dt = 5e3;
      }
      return dt = k + dt, E = {
        id: z++,
        callback: V,
        priorityLevel: E,
        startTime: k,
        expirationTime: dt,
        sortIndex: -1
      }, k > bt ? (E.sortIndex = k, v(A, E), d(D) === null && E === d(A) && (ft ? (Nt(F), F = -1) : ft = !0, K(jt, k - bt))) : (E.sortIndex = dt, v(D, E), Q || H || (Q = !0, Mt || (Mt = !0, Rt()))), E;
    }, o.unstable_shouldYield = I, o.unstable_wrapCallback = function(E) {
      var V = j;
      return function() {
        var k = j;
        j = V;
        try {
          return E.apply(this, arguments);
        } finally {
          j = k;
        }
      };
    };
  })(qo)), qo;
}
var Tm;
function tv() {
  return Tm || (Tm = 1, Bo.exports = Pg()), Bo.exports;
}
var Vo = { exports: {} }, $ = {};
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
function ev() {
  if (zm) return $;
  zm = 1;
  var o = Symbol.for("react.transitional.element"), v = Symbol.for("react.portal"), d = Symbol.for("react.fragment"), r = Symbol.for("react.strict_mode"), C = Symbol.for("react.profiler"), _ = Symbol.for("react.consumer"), M = Symbol.for("react.context"), R = Symbol.for("react.forward_ref"), D = Symbol.for("react.suspense"), A = Symbol.for("react.memo"), z = Symbol.for("react.lazy"), h = Symbol.for("react.activity"), j = Symbol.for("react.view_transition"), H = Symbol.iterator;
  function Q(g) {
    return g === null || typeof g != "object" ? null : (g = H && g[H] || g["@@iterator"], typeof g == "function" ? g : null);
  }
  var ft = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, W = Object.assign, ot = {};
  function Nt(g, O, G) {
    this.props = g, this.context = O, this.refs = ot, this.updater = G || ft;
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
  function $t() {
  }
  $t.prototype = Nt.prototype;
  function Xt(g, O, G) {
    this.props = g, this.context = O, this.refs = ot, this.updater = G || ft;
  }
  var jt = Xt.prototype = new $t();
  jt.constructor = Xt, W(jt, Nt.prototype), jt.isPureReactComponent = !0;
  var Mt = Array.isArray;
  function F() {
  }
  var at = { H: null, A: null, T: null, S: null }, At = Object.prototype.hasOwnProperty;
  function I(g, O, G) {
    var X = G.ref;
    return {
      $$typeof: o,
      type: g,
      key: O,
      ref: X !== void 0 ? X : null,
      props: G
    };
  }
  function Dt(g, O) {
    return I(g.type, O, g.props);
  }
  function Rt(g) {
    return typeof g == "object" && g !== null && g.$$typeof === o;
  }
  function Oe(g) {
    var O = { "=": "=0", ":": "=2" };
    return "$" + g.replace(/[=:]/g, function(G) {
      return O[G];
    });
  }
  var be = /\/+/g;
  function K(g, O) {
    return typeof g == "object" && g !== null && g.key != null ? Oe("" + g.key) : O.toString(36);
  }
  function E(g) {
    switch (g.status) {
      case "fulfilled":
        return g.value;
      case "rejected":
        throw g.reason;
      default:
        switch (typeof g.status == "string" ? g.then(F, F) : (g.status = "pending", g.then(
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
  function V(g, O, G, X, rt) {
    var mt = typeof g;
    (mt === "undefined" || mt === "boolean") && (g = null);
    var gt = !1;
    if (g === null) gt = !0;
    else
      switch (mt) {
        case "bigint":
        case "string":
        case "number":
          gt = !0;
          break;
        case "object":
          switch (g.$$typeof) {
            case o:
            case v:
              gt = !0;
              break;
            case z:
              return gt = g._init, V(
                gt(g._payload),
                O,
                G,
                X,
                rt
              );
          }
      }
    if (gt)
      return rt = rt(g), gt = X === "" ? "." + K(g, 0) : X, Mt(rt) ? (G = "", gt != null && (G = gt.replace(be, "$&/") + "/"), V(rt, O, G, "", function(sl) {
        return sl;
      })) : rt != null && (Rt(rt) && (rt = Dt(
        rt,
        G + (rt.key == null || g && g.key === rt.key ? "" : ("" + rt.key).replace(
          be,
          "$&/"
        ) + "/") + gt
      )), O.push(rt)), 1;
    gt = 0;
    var Y = X === "" ? "." : X + ":";
    if (Mt(g))
      for (var J = 0; J < g.length; J++)
        X = g[J], mt = Y + K(X, J), gt += V(
          X,
          O,
          G,
          mt,
          rt
        );
    else if (J = Q(g), typeof J == "function")
      for (g = J.call(g), J = 0; !(X = g.next()).done; )
        X = X.value, mt = Y + K(X, J++), gt += V(
          X,
          O,
          G,
          mt,
          rt
        );
    else if (mt === "object") {
      if (typeof g.then == "function")
        return V(
          E(g),
          O,
          G,
          X,
          rt
        );
      throw O = String(g), Error(
        "Objects are not valid as a React child (found: " + (O === "[object Object]" ? "object with keys {" + Object.keys(g).join(", ") + "}" : O) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return gt;
  }
  function k(g, O, G) {
    if (g == null) return g;
    var X = [], rt = 0;
    return V(g, X, "", "", function(mt) {
      return O.call(G, mt, rt++);
    }), X;
  }
  function bt(g) {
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
  var dt = typeof reportError == "function" ? reportError : function(g) {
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
  function pe(g) {
    var O = at.T, G = {};
    G.types = O !== null ? O.types : null, at.T = G;
    try {
      var X = g(), rt = at.S;
      rt !== null && rt(G, X), typeof X == "object" && X !== null && typeof X.then == "function" && X.then(F, dt);
    } catch (mt) {
      dt(mt);
    } finally {
      O !== null && G.types !== null && (O.types = G.types), at.T = O;
    }
  }
  function Le(g) {
    var O = at.T;
    if (O !== null) {
      var G = O.types;
      G === null ? O.types = [g] : G.indexOf(g) === -1 && G.push(g);
    } else pe(Le.bind(null, g));
  }
  var cl = {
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
      if (!Rt(g))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return g;
    }
  };
  return $.Activity = h, $.Children = cl, $.Component = Nt, $.Fragment = d, $.Profiler = C, $.PureComponent = Xt, $.StrictMode = r, $.Suspense = D, $.ViewTransition = j, $.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = at, $.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(g) {
      return at.H.useMemoCache(g);
    }
  }, $.addTransitionType = Le, $.cache = function(g) {
    return function() {
      return g.apply(null, arguments);
    };
  }, $.cacheSignal = function() {
    return null;
  }, $.cloneElement = function(g, O, G) {
    if (g == null)
      throw Error(
        "The argument must be a React element, but you passed " + g + "."
      );
    var X = W({}, g.props), rt = g.key;
    if (O != null)
      for (mt in O.key !== void 0 && (rt = "" + O.key), O)
        !At.call(O, mt) || mt === "key" || mt === "__self" || mt === "__source" || mt === "ref" && O.ref === void 0 || (X[mt] = O[mt]);
    var mt = arguments.length - 2;
    if (mt === 1) X.children = G;
    else if (1 < mt) {
      for (var gt = Array(mt), Y = 0; Y < mt; Y++)
        gt[Y] = arguments[Y + 2];
      X.children = gt;
    }
    return I(g.type, rt, X);
  }, $.createContext = function(g) {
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
  }, $.createElement = function(g, O, G) {
    var X, rt = {}, mt = null;
    if (O != null)
      for (X in O.key !== void 0 && (mt = "" + O.key), O)
        At.call(O, X) && X !== "key" && X !== "__self" && X !== "__source" && (rt[X] = O[X]);
    var gt = arguments.length - 2;
    if (gt === 1) rt.children = G;
    else if (1 < gt) {
      for (var Y = Array(gt), J = 0; J < gt; J++)
        Y[J] = arguments[J + 2];
      rt.children = Y;
    }
    if (g && g.defaultProps)
      for (X in gt = g.defaultProps, gt)
        rt[X] === void 0 && (rt[X] = gt[X]);
    return I(g, mt, rt);
  }, $.createRef = function() {
    return { current: null };
  }, $.forwardRef = function(g) {
    return { $$typeof: R, render: g };
  }, $.isValidElement = Rt, $.lazy = function(g) {
    return {
      $$typeof: z,
      _payload: { _status: -1, _result: g },
      _init: bt
    };
  }, $.memo = function(g, O) {
    return {
      $$typeof: A,
      type: g,
      compare: O === void 0 ? null : O
    };
  }, $.startTransition = pe, $.unstable_useCacheRefresh = function() {
    return at.H.useCacheRefresh();
  }, $.use = function(g) {
    return at.H.use(g);
  }, $.useActionState = function(g, O, G) {
    return at.H.useActionState(g, O, G);
  }, $.useCallback = function(g, O) {
    return at.H.useCallback(g, O);
  }, $.useContext = function(g) {
    return at.H.useContext(g);
  }, $.useDebugValue = function() {
  }, $.useDeferredValue = function(g, O) {
    return at.H.useDeferredValue(g, O);
  }, $.useEffect = function(g, O) {
    return at.H.useEffect(g, O);
  }, $.useEffectEvent = function(g) {
    return at.H.useEffectEvent(g);
  }, $.useId = function() {
    return at.H.useId();
  }, $.useImperativeHandle = function(g, O, G) {
    return at.H.useImperativeHandle(g, O, G);
  }, $.useInsertionEffect = function(g, O) {
    return at.H.useInsertionEffect(g, O);
  }, $.useLayoutEffect = function(g, O) {
    return at.H.useLayoutEffect(g, O);
  }, $.useMemo = function(g, O) {
    return at.H.useMemo(g, O);
  }, $.useOptimistic = function(g, O) {
    return at.H.useOptimistic(g, O);
  }, $.useReducer = function(g, O, G) {
    return at.H.useReducer(g, O, G);
  }, $.useRef = function(g) {
    return at.H.useRef(g);
  }, $.useState = function(g) {
    return at.H.useState(g);
  }, $.useSyncExternalStore = function(g, O, G) {
    return at.H.useSyncExternalStore(
      g,
      O,
      G
    );
  }, $.useTransition = function() {
    return at.H.useTransition();
  }, $.version = "19.3.1", $;
}
var Em;
function ko() {
  return Em || (Em = 1, Vo.exports = ev()), Vo.exports;
}
var Yo = { exports: {} }, ae = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Cm;
function lv() {
  if (Cm) return ae;
  Cm = 1;
  var o = ko();
  function v(z) {
    var h = "https://react.dev/errors/" + z;
    if (1 < arguments.length) {
      h += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var j = 2; j < arguments.length; j++)
        h += "&args[]=" + encodeURIComponent(arguments[j]);
    }
    return "Minified React error #" + z + "; visit " + h + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function d() {
  }
  var r = {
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
  }, C = Symbol.for("react.portal"), _ = Symbol.for("react.recoverable"), M = Symbol.for("react.optimistic_key");
  function R(z, h, j) {
    var H = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: C,
      key: H == null ? null : H === M ? M : "" + H,
      children: z,
      containerInfo: h,
      implementation: j
    };
  }
  var D = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function A(z, h) {
    if (z === "font") return "";
    if (typeof h == "string")
      return h === "use-credentials" ? h : "";
  }
  return ae.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, ae.browser = function(z) {
    return { $$typeof: _, _reason: z };
  }, ae.createPortal = function(z, h) {
    var j = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!h || h.nodeType !== 1 && h.nodeType !== 9 && h.nodeType !== 11)
      throw Error(v(299));
    return R(z, h, null, j);
  }, ae.flushSync = function(z) {
    var h = D.T, j = r.p;
    try {
      if (D.T = null, r.p = 2, z) return z();
    } finally {
      D.T = h, r.p = j, r.d.f();
    }
  }, ae.preconnect = function(z, h) {
    typeof z == "string" && (h ? (h = h.crossOrigin, h = typeof h == "string" ? h === "use-credentials" ? h : "" : void 0) : h = null, r.d.C(z, h));
  }, ae.prefetchDNS = function(z) {
    typeof z == "string" && r.d.D(z);
  }, ae.preinit = function(z, h) {
    if (typeof z == "string" && h && typeof h.as == "string") {
      var j = h.as, H = A(j, h.crossOrigin), Q = typeof h.integrity == "string" ? h.integrity : void 0, ft = typeof h.fetchPriority == "string" ? h.fetchPriority : void 0;
      j === "style" ? r.d.S(
        z,
        typeof h.precedence == "string" ? h.precedence : void 0,
        {
          crossOrigin: H,
          integrity: Q,
          fetchPriority: ft
        }
      ) : j === "script" && r.d.X(z, {
        crossOrigin: H,
        integrity: Q,
        fetchPriority: ft,
        nonce: typeof h.nonce == "string" ? h.nonce : void 0
      });
    }
  }, ae.preinitModule = function(z, h) {
    if (typeof z == "string")
      if (typeof h == "object" && h !== null) {
        if (h.as == null || h.as === "script") {
          var j = A(
            h.as,
            h.crossOrigin
          );
          r.d.M(z, {
            crossOrigin: j,
            integrity: typeof h.integrity == "string" ? h.integrity : void 0,
            nonce: typeof h.nonce == "string" ? h.nonce : void 0,
            fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0
          });
        }
      } else h == null && r.d.M(z);
  }, ae.preload = function(z, h) {
    if (typeof z == "string" && typeof h == "object" && h !== null && typeof h.as == "string") {
      var j = h.as, H = A(j, h.crossOrigin);
      r.d.L(z, j, {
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
        var j = A(h.as, h.crossOrigin);
        r.d.m(z, {
          as: typeof h.as == "string" && h.as !== "script" ? h.as : void 0,
          crossOrigin: j,
          integrity: typeof h.integrity == "string" ? h.integrity : void 0,
          nonce: typeof h.nonce == "string" ? h.nonce : void 0,
          fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0
        });
      } else r.d.m(z);
  }, ae.requestFormReset = function(z) {
    r.d.r(z);
  }, ae.unstable_batchedUpdates = function(z, h) {
    return z(h);
  }, ae.useFormState = function(z, h, j) {
    return D.H.useFormState(z, h, j);
  }, ae.useFormStatus = function() {
    return D.H.useHostTransitionStatus();
  }, ae.version = "19.3.1", ae;
}
var jm;
function Vm() {
  if (jm) return Yo.exports;
  jm = 1;
  function o() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o);
      } catch (v) {
        console.error(v);
      }
  }
  return o(), Yo.exports = lv(), Yo.exports;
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
function av() {
  if (Am) return fu;
  Am = 1;
  var o = tv(), v = ko(), d = Vm();
  function r(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        e += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function C(t) {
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
  function R(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function D(t) {
    if (_(t) !== t)
      throw Error(r(188));
  }
  function A(t) {
    var e = t.alternate;
    if (!e) {
      if (e = _(t), e === null) throw Error(r(188));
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
          if (u === l) return D(n), t;
          if (u === a) return D(n), e;
          u = u.sibling;
        }
        throw Error(r(188));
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
          if (!i) throw Error(r(189));
        }
      }
      if (l.alternate !== a) throw Error(r(190));
    }
    if (l.tag !== 3) throw Error(r(188));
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
    var e = [null, null], l = j(t);
    return l === null || ft(
      e,
      t,
      l.child,
      { foundSelf: !1 }
    ), e;
  }
  function ft(t, e, l, a) {
    for (; l !== null; ) {
      if (l === e) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return t[1] = l, !0;
        t[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && ft(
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
        throw Error(r(559));
    }
  }
  var ot = null, Nt = null;
  function $t(t, e, l) {
    return t === l ? !0 : t === e ? (ot = t, !0) : !1;
  }
  function Xt(t, e, l) {
    return t === l ? (Nt = t, !1) : t === e ? (Nt !== null && (ot = t), !0) : !1;
  }
  function jt(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function Mt(t, e, l) {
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
  var F = Object.assign, at = Symbol.for("react.element"), At = Symbol.for("react.transitional.element"), I = Symbol.for("react.portal"), Dt = Symbol.for("react.fragment"), Rt = Symbol.for("react.strict_mode"), Oe = Symbol.for("react.profiler"), be = Symbol.for("react.consumer"), K = Symbol.for("react.context"), E = Symbol.for("react.forward_ref"), V = Symbol.for("react.suspense"), k = Symbol.for("react.suspense_list"), bt = Symbol.for("react.memo"), dt = Symbol.for("react.lazy"), pe = Symbol.for("react.activity"), Le = Symbol.for("react.legacy_hidden"), cl = Symbol.for("react.memo_cache_sentinel"), g = Symbol.for("react.view_transition"), O = Symbol.for("react.recoverable"), G = Symbol.iterator;
  function X(t) {
    return t === null || typeof t != "object" ? null : (t = G && t[G] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var rt = Symbol.for("react.client.reference");
  function mt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === rt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case Dt:
        return "Fragment";
      case Oe:
        return "Profiler";
      case Rt:
        return "StrictMode";
      case V:
        return "Suspense";
      case k:
        return "SuspenseList";
      case pe:
        return "Activity";
      case g:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case I:
          return "Portal";
        case K:
          return t.displayName || "Context";
        case be:
          return (t._context.displayName || "Context") + ".Consumer";
        case E:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case bt:
          return e = t.displayName || null, e !== null ? e : mt(t.type) || "Memo";
        case dt:
          e = t._payload, t = t._init;
          try {
            return mt(t(e));
          } catch {
          }
      }
    return null;
  }
  var gt = Array.isArray, Y = v.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, J = d.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, sl = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Pi = [], Na = -1;
  function Je(t) {
    return { current: t };
  }
  function Ft(t) {
    0 > Na || (t.current = Pi[Na], Pi[Na] = null, Na--);
  }
  function zt(t, e) {
    Na++, Pi[Na] = t.current, t.current = e;
  }
  var $e = Je(null), vn = Je(null), zl = Je(null), mu = Je(null);
  function hu(t, e) {
    switch (zt(zl, e), zt(vn, t), zt($e, null), e.nodeType) {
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
    Ft($e), zt($e, t);
  }
  function Ta() {
    Ft($e), Ft(vn), Ft(zl);
  }
  function tc(t) {
    var e = t.memoizedState;
    e !== null && (mn._currentValue = e.memoizedState, zt(mu, t)), e = $e.current;
    var l = M0(e, t.type);
    e !== l && (zt(vn, t), zt($e, l));
  }
  function gu(t) {
    vn.current === t && (Ft($e), Ft(vn)), mu.current === t && (Ft(mu), mn._currentValue = sl);
  }
  var ec, Wo;
  function El(t) {
    if (ec === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        ec = e && e[1] || "", Wo = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + ec + t + Wo;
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
                  var w = Object.getOwnPropertyDescriptor(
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
                  T && (w !== void 0 ? Object.defineProperty(t.prototype, "props", w) : delete t.prototype.props);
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
    return (l = t ? t.displayName || t.name : "") ? El(l) : "";
  }
  function th(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return El(t.type);
      case 16:
        return El("Lazy");
      case 13:
        return t.child !== e && e !== null ? El("Suspense Fallback") : El("Suspense");
      case 19:
        return El("SuspenseList");
      case 0:
      case 15:
        return ac(t.type, !1);
      case 11:
        return ac(t.type.render, !1);
      case 1:
        return ac(t.type, !0);
      case 31:
        return El("Activity");
      case 30:
        return El("ViewTransition");
      default:
        return "";
    }
  }
  function Io(t) {
    try {
      var e = "", l = null;
      do
        e += th(t, l), l = t, t = t.return;
      while (t);
      return e;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var nc = Object.prototype.hasOwnProperty, uc = o.unstable_scheduleCallback, ic = o.unstable_cancelCallback, eh = o.unstable_shouldYield, lh = o.unstable_requestPaint, xe = o.unstable_now, ah = o.unstable_getCurrentPriorityLevel, Po = o.unstable_ImmediatePriority, tr = o.unstable_UserBlockingPriority, vu = o.unstable_NormalPriority, nh = o.unstable_LowPriority, er = o.unstable_IdlePriority, uh = o.log, ih = o.unstable_setDisableYieldValue, yn = null, we = null;
  function Cl(t) {
    if (typeof uh == "function" && ih(t), we && typeof we.setStrictMode == "function")
      try {
        we.setStrictMode(yn, t);
      } catch {
      }
  }
  var Se = Math.clz32 ? Math.clz32 : oh, ch = Math.log, sh = Math.LN2;
  function oh(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (ch(t) / sh | 0) | 0;
  }
  var yu = 256, bu = 262144, pu = 4194304;
  function ea(t) {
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
  function xu(t, e, l) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var n = 0, u = t.suspendedLanes, i = t.pingedLanes;
    t = t.warmLanes;
    var c = a & 134217727;
    return c !== 0 ? (a = c & ~u, a !== 0 ? n = ea(a) : (i &= c, i !== 0 ? n = ea(i) : l || (l = c & ~t, l !== 0 && (n = ea(l))))) : (c = a & ~u, c !== 0 ? n = ea(c) : i !== 0 ? n = ea(i) : l || (l = a & ~t, l !== 0 && (n = ea(l)))), n === 0 ? 0 : e !== 0 && e !== n && (e & u) === 0 && (u = n & -n, l = e & -e, u >= l || u === 32 && (l & 4194048) !== 0) ? e : n;
  }
  function bn(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function lr(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var l = t.entangledLanes;
    if (l !== 0)
      for (t = t.entanglements, l &= e; 0 < l; ) {
        var a = 31 - Se(l), n = 1 << a;
        e |= t[a], l &= ~n;
      }
    return e;
  }
  function rh(t, e) {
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
  function ar() {
    var t = pu;
    return pu <<= 1, (pu & 62914560) === 0 && (pu = 4194304), t;
  }
  function cc(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function pn(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function fh(t, e, l, a, n, u) {
    var i = t.pendingLanes;
    t.pendingLanes = l, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= l, t.entangledLanes &= l, t.errorRecoveryDisabledLanes &= l, t.shellSuspendCounter = 0;
    var c = t.entanglements, f = t.expirationTimes, p = t.hiddenUpdates;
    for (l = i & ~l; 0 < l; ) {
      var S = 31 - Se(l), T = 1 << S;
      c[S] = 0, f[S] = -1;
      var y = p[S];
      if (y !== null)
        for (p[S] = null, S = 0; S < y.length; S++) {
          var w = y[S];
          w !== null && (w.lane &= -536870913);
        }
      l &= ~T;
    }
    a !== 0 && nr(t, a, 0), u !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(i & ~e));
  }
  function nr(t, e, l) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - Se(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | l & 261930;
  }
  function ur(t, e) {
    var l = t.entangledLanes |= e;
    for (t = t.entanglements; l; ) {
      var a = 31 - Se(l), n = 1 << a;
      n & e | t[a] & e && (t[a] |= e), l &= ~n;
    }
  }
  function ir(t, e) {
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
  function oc(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function cr() {
    var t = J.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : gm(t.type));
  }
  function sr(t, e) {
    var l = J.p;
    try {
      return J.p = t, e();
    } finally {
      J.p = l;
    }
  }
  var ol = Math.random().toString(36).slice(2), Wt = "__reactFiber$" + ol, de = "__reactProps$" + ol, za = "__reactContainer$" + ol, or = "__reactEvents$" + ol, dh = "__reactListeners$" + ol, mh = "__reactHandles$" + ol, rr = "__reactResources$" + ol, xn = "__reactMarker$" + ol, wu = "__reactLoad$" + ol;
  function Su(t) {
    delete t[Wt], delete t[de], delete t[dh], delete t[mh];
  }
  function la(t) {
    var e;
    if (e = t[Wt]) return e;
    for (var l = t.parentNode; l; ) {
      if (e = l[za] || l[Wt]) {
        if (l = e.alternate, e.child !== null || l !== null && l.child !== null)
          for (t = $0(t); t !== null; ) {
            if (l = t[Wt]) return l;
            t = $0(t);
          }
        return e;
      }
      t = l, l = t.parentNode;
    }
    return null;
  }
  function Ea(t) {
    if (t = t[Wt] || t[za]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function wn(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(r(33));
  }
  function Ca(t) {
    var e = t[rr];
    return e || (e = t[rr] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function Zt(t) {
    t[xn] = !0;
  }
  function fr(t) {
    t[wu] = void 0;
  }
  var dr = /* @__PURE__ */ new Set(), mr = {};
  function aa(t, e) {
    ja(t, e), ja(t + "Capture", e);
  }
  function ja(t, e) {
    for (mr[t] = e, t = 0; t < e.length; t++)
      dr.add(e[t]);
  }
  var hh = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), hr = {}, gr = {};
  function gh(t) {
    return nc.call(gr, t) ? !0 : nc.call(hr, t) ? !1 : hh.test(t) ? gr[t] = !0 : (hr[t] = !0, !1);
  }
  var ht = !1;
  function vr() {
    var t = ht;
    return ht = !1, t;
  }
  function _u(t, e, l) {
    if (gh(e))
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
  function Nu(t, e, l) {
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
  function rl(t, e, l, a) {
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
  function yr(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function vh(t, e, l) {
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
  function rc(t) {
    if (!t._valueTracker) {
      var e = yr(t) ? "checked" : "value";
      t._valueTracker = vh(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function br(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(), a = "";
    return t && (a = yr(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== l ? (e.setValue(t), !0) : !1;
  }
  var yh = /[\n"\\]/g;
  function Me(t) {
    return t.replace(
      yh,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function fc(t, e, l, a, n, u, i, c) {
    t.name = "", i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" ? t.type = i : t.removeAttribute("type"), e != null ? i === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + _e(e)) : t.value !== "" + _e(e) && (t.value = "" + _e(e)) : i !== "submit" && i !== "reset" || t.removeAttribute("value"), e != null ? i === "number" && t.value == e ? dc(t, _e(t.value)) : dc(t, _e(e)) : l != null ? dc(t, _e(l)) : a != null && t.removeAttribute("value"), n == null && u != null && (t.defaultChecked = !!u), n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"), c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? t.name = "" + _e(c) : t.removeAttribute("name");
  }
  function pr(t, e, l, a, n, u, i, c) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), e != null || l != null) {
      if (!(u !== "submit" && u !== "reset" || e != null)) {
        rc(t);
        return;
      }
      l = l != null ? "" + _e(l) : "", e = e != null ? "" + _e(e) : l, c || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? n, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = c ? t.checked : !!a, t.defaultChecked = !!a, i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.name = i), rc(t);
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
  function xr(t, e, l) {
    if (e != null && (e = "" + _e(e), e !== t.value && (t.value = e), l == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + _e(l) : "";
  }
  function wr(t, e, l, a) {
    if (e == null) {
      if (a != null) {
        if (l != null) throw Error(r(92));
        if (gt(a)) {
          if (1 < a.length) throw Error(r(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), e = l;
    }
    l = _e(e), t.defaultValue = l, a = t.textContent, a === l && a !== "" && a !== null && (t.value = a), rc(t);
  }
  function Oa(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var bh = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Sr(t, e, l) {
    var a = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, l) : typeof l != "number" || l === 0 || bh.has(e) ? e === "float" ? t.cssFloat = l : t[e] = ("" + l).trim() : t[e] = l + "px";
  }
  function _r(t, e, l) {
    if (e != null && typeof e != "object")
      throw Error(r(62));
    if (t = t.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", ht = !0);
      for (var n in e)
        a = e[n], e.hasOwnProperty(n) && l[n] !== a && (Sr(t, n, a), ht = !0);
    } else
      for (var u in e)
        e.hasOwnProperty(u) && Sr(t, u, e[u]);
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
  var ph = /* @__PURE__ */ new Map([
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
  ]), xh = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Tu(t) {
    return xh.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function Fe() {
  }
  var hc = null;
  function gc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Ma = null, Da = null;
  function Nr(t) {
    var e = Ea(t);
    if (e && (t = e.stateNode)) {
      var l = t[de] || null;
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
                var n = a[de] || null;
                if (!n) throw Error(r(90));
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
              a = l[e], a.form === t.form && br(a);
          }
          break t;
        case "textarea":
          xr(t, l.value, l.defaultValue);
          break t;
        case "select":
          e = l.value, e != null && Aa(t, !!l.multiple, e, !1);
      }
    }
  }
  var vc = !1;
  function Tr(t, e, l) {
    if (vc) return t(e, l);
    vc = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (vc = !1, (Ma !== null || Da !== null) && (Ti(), Ma && (e = Ma, t = Da, Da = Ma = null, Nr(e), t)))
        for (e = 0; e < t.length; e++) Nr(t[e]);
    }
  }
  function Sn(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var a = l[de] || null;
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
        r(231, e, typeof l)
      );
    return l;
  }
  var fl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), yc = !1;
  if (fl)
    try {
      var _n = {};
      Object.defineProperty(_n, "passive", {
        get: function() {
          yc = !0;
        }
      }), window.addEventListener("test", _n, _n), window.removeEventListener("test", _n, _n);
    } catch {
      yc = !1;
    }
  var jl = null, bc = null, zu = null;
  function zr() {
    if (zu) return zu;
    var t, e = bc, l = e.length, a, n = "value" in jl ? jl.value : jl.textContent, u = n.length;
    for (t = 0; t < l && e[t] === n[t]; t++) ;
    var i = l - t;
    for (a = 1; a <= i && e[l - a] === n[u - a]; a++) ;
    return zu = n.slice(t, 1 < a ? 1 - a : void 0);
  }
  function Eu(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Cu() {
    return !0;
  }
  function Er() {
    return !1;
  }
  function ue(t) {
    function e(l, a, n, u, i) {
      this._reactName = l, this._targetInst = n, this.type = a, this.nativeEvent = u, this.target = i, this.currentTarget = null;
      for (var c in t)
        t.hasOwnProperty(c) && (l = t[c], this[c] = l ? l(u) : u[c]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Cu : Er, this.isPropagationStopped = Er, this;
    }
    return F(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = Cu);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = Cu);
      },
      persist: function() {
      },
      isPersistent: Cu
    }), e;
  }
  var Al = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, ju = ue(Al), Nn = F({}, Al, { view: 0, detail: 0 }), wh = ue(Nn), pc, xc, Tn, Au = F({}, Nn, {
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
  }), Cr = ue(Au), Sh = F({}, Au, { dataTransfer: 0 }), _h = ue(Sh), Nh = F({}, Nn, { relatedTarget: 0 }), wc = ue(Nh), Th = F({}, Al, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), zh = ue(Th), Eh = F({}, Al, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), Ch = ue(Eh), jh = F({}, Al, { data: 0 }), jr = ue(jh), Ah = {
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
  }, Oh = {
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
  }, Mh = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Dh(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = Mh[t]) ? !!e[t] : !1;
  }
  function Sc() {
    return Dh;
  }
  var Rh = F({}, Nn, {
    key: function(t) {
      if (t.key) {
        var e = Ah[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Eu(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? Oh[t.keyCode] || "Unidentified" : "";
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
      return t.type === "keypress" ? Eu(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? Eu(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), Uh = ue(Rh), Hh = F({}, Au, {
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
  }), Ar = ue(Hh), Bh = F({}, Al, { submitter: 0 }), qh = ue(Bh), Vh = F({}, Nn, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Sc
  }), Yh = ue(Vh), Lh = F({}, Al, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Gh = ue(Lh), Xh = F({}, Au, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Qh = ue(Xh), Zh = F({}, Al, {
    newState: 0,
    oldState: 0,
    source: 0
  }), kh = ue(Zh), Kh = [9, 13, 27, 32], _c = fl && "CompositionEvent" in window, zn = null;
  fl && "documentMode" in document && (zn = document.documentMode);
  var Jh = fl && "TextEvent" in window && !zn, Or = fl && (!_c || zn && 8 < zn && 11 >= zn), Mr = " ", Dr = !1;
  function Rr(t, e) {
    switch (t) {
      case "keyup":
        return Kh.indexOf(e.keyCode) !== -1;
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
  function Ur(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Ra = !1;
  function $h(t, e) {
    switch (t) {
      case "compositionend":
        return Ur(e);
      case "keypress":
        return e.which !== 32 ? null : (Dr = !0, Mr);
      case "textInput":
        return t = e.data, t === Mr && Dr ? null : t;
      default:
        return null;
    }
  }
  function Fh(t, e) {
    if (Ra)
      return t === "compositionend" || !_c && Rr(t, e) ? (t = zr(), zu = bc = jl = null, Ra = !1, t) : null;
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
        return Or && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var Wh = {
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
  function Hr(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!Wh[t.type] : e === "textarea";
  }
  function Br(t, e, l, a) {
    Ma ? Da ? Da.push(a) : Da = [a] : Ma = a, e = Oi(e, "onChange"), 0 < e.length && (l = new ju(
      "onChange",
      "change",
      null,
      l,
      a
    ), t.push({ event: l, listeners: e }));
  }
  var En = null, Cn = null;
  function Ih(t) {
    T0(t, 0);
  }
  function Ou(t) {
    var e = wn(t);
    if (br(e)) return t;
  }
  function qr(t, e) {
    if (t === "change") return e;
  }
  var Vr = !1;
  if (fl) {
    var Nc;
    if (fl) {
      var Tc = "oninput" in document;
      if (!Tc) {
        var Yr = document.createElement("div");
        Yr.setAttribute("oninput", "return;"), Tc = typeof Yr.oninput == "function";
      }
      Nc = Tc;
    } else Nc = !1;
    Vr = Nc && (!document.documentMode || 9 < document.documentMode);
  }
  function Lr() {
    En && (En.detachEvent("onpropertychange", Gr), Cn = En = null);
  }
  function Gr(t) {
    if (t.propertyName === "value" && Ou(Cn)) {
      var e = [];
      Br(
        e,
        Cn,
        t,
        gc(t)
      ), Tr(Ih, e);
    }
  }
  function Ph(t, e, l) {
    t === "focusin" ? (Lr(), En = e, Cn = l, En.attachEvent("onpropertychange", Gr)) : t === "focusout" && Lr();
  }
  function t1(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Ou(Cn);
  }
  function e1(t, e) {
    if (t === "click") return Ou(e);
  }
  function l1(t, e) {
    if (t === "input" || t === "change")
      return Ou(e);
  }
  function a1(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var Ne = typeof Object.is == "function" ? Object.is : a1;
  function jn(t, e) {
    if (Ne(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var l = Object.keys(t), a = Object.keys(e);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var n = l[a];
      if (!nc.call(e, n) || !Ne(t[n], e[n]))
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
  function Xr(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Qr(t, e) {
    var l = Xr(t);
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
      l = Xr(l);
    }
  }
  function Zr(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Zr(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function kr(t) {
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
  var n1 = fl && "documentMode" in document && 11 >= document.documentMode, Ua = null, Cc = null, An = null, jc = !1;
  function Kr(t, e, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    jc || Ua == null || Ua !== zc(a) || (a = Ua, "selectionStart" in a && Ec(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), An && jn(An, a) || (An = a, a = Oi(Cc, "onSelect"), 0 < a.length && (e = new ju(
      "onSelect",
      "select",
      null,
      e,
      l
    ), t.push({ event: e, listeners: a }), e.target = Ua)));
  }
  function na(t, e) {
    var l = {};
    return l[t.toLowerCase()] = e.toLowerCase(), l["Webkit" + t] = "webkit" + e, l["Moz" + t] = "moz" + e, l;
  }
  var Ha = {
    animationend: na("Animation", "AnimationEnd"),
    animationiteration: na("Animation", "AnimationIteration"),
    animationstart: na("Animation", "AnimationStart"),
    transitionrun: na("Transition", "TransitionRun"),
    transitionstart: na("Transition", "TransitionStart"),
    transitioncancel: na("Transition", "TransitionCancel"),
    transitionend: na("Transition", "TransitionEnd")
  }, Ac = {}, Jr = {};
  fl && (Jr = document.createElement("div").style, "AnimationEvent" in window || (delete Ha.animationend.animation, delete Ha.animationiteration.animation, delete Ha.animationstart.animation), "TransitionEvent" in window || delete Ha.transitionend.transition);
  function ua(t) {
    if (Ac[t]) return Ac[t];
    if (!Ha[t]) return t;
    var e = Ha[t], l;
    for (l in e)
      if (e.hasOwnProperty(l) && l in Jr)
        return Ac[t] = e[l];
    return t;
  }
  var $r = ua("animationend"), Fr = ua("animationiteration"), Wr = ua("animationstart"), u1 = ua("transitionrun"), i1 = ua("transitionstart"), c1 = ua("transitioncancel"), Ir = ua("transitionend"), Pr = /* @__PURE__ */ new Map(), Oc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Oc.push("scrollEnd");
  function Ge(t, e) {
    Pr.set(t, e), aa(e, [t]);
  }
  var s1 = 0;
  function dl(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = ke.identifierPrefix;
    var l = s1++;
    return t = "_" + t + "t_" + l.toString(32) + "_", e.autoName = t;
  }
  function tf(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, l = ln;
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
  var Mu = typeof reportError == "function" ? reportError : function(t) {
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
  }, De = [], Ba = 0, Mc = 0;
  function Du() {
    for (var t = Ba, e = Mc = Ba = 0; e < t; ) {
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
      u !== 0 && ef(l, n, u);
    }
  }
  function Ru(t, e, l, a) {
    De[Ba++] = t, De[Ba++] = e, De[Ba++] = l, De[Ba++] = a, Mc |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function Dc(t, e, l, a) {
    return Ru(t, e, l, a), Uu(t);
  }
  function ia(t, e) {
    return Ru(t, null, null, e), Uu(t);
  }
  function ef(t, e, l) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l);
    for (var n = !1, u = t.return; u !== null; )
      u.childLanes |= l, a = u.alternate, a !== null && (a.childLanes |= l), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (n = !0)), t = u, u = u.return;
    return t.tag === 3 ? (u = t.stateNode, n && e !== null && (n = 31 - Se(l), t = u.hiddenUpdates, a = t[n], a === null ? t[n] = [e] : a.push(e), e.lane = l | 536870912), u) : null;
  }
  function Uu(t) {
    if (50 < In)
      throw In = 0, Ni = null, Error(r(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var qa = {};
  function o1(t, e, l, a) {
    this.tag = t, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function me(t, e, l, a) {
    return new o1(t, e, l, a);
  }
  function Rc(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function hl(t, e) {
    var l = t.alternate;
    return l === null ? (l = me(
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
  function Hu(t, e, l, a, n, u) {
    var i = 0;
    if (a = t, typeof a == "function") Rc(a) && (i = 1);
    else if (typeof a == "string")
      i = Bg(
        t,
        l,
        $e.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case pe:
          return t = me(31, l, e, n), t.elementType = pe, t.lanes = u, t;
        case Dt:
          return ca(l.children, n, u, e);
        case Rt:
          i = 8, n |= 24;
          break;
        case Oe:
          return t = me(12, l, e, n | 2), t.elementType = Oe, t.lanes = u, t;
        case V:
          return t = me(13, l, e, n), t.elementType = V, t.lanes = u, t;
        case k:
          return t = me(19, l, e, n), t.elementType = k, t.lanes = u, t;
        case Le:
        case g:
          return t = n | 32, t = me(30, l, e, t), t.elementType = g, t.lanes = u, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case K:
                i = 10;
                break t;
              case be:
                i = 9;
                break t;
              case E:
                i = 11;
                break t;
              case bt:
                i = 14;
                break t;
              case dt:
                i = 16, a = null;
                break t;
            }
          i = 29, l = Error(
            r(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = me(i, l, e, n), e.elementType = t, e.type = a, e.lanes = u, e;
  }
  function ca(t, e, l, a) {
    return t = me(7, t, a, e), t.lanes = l, t;
  }
  function Uc(t, e, l) {
    return t = me(6, t, null, e), t.lanes = l, t;
  }
  function af(t) {
    var e = me(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function Hc(t, e, l) {
    return e = me(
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
        stack: Io(e)
      }, nf.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: Io(e)
    };
  }
  var Va = [], Ya = 0, Bu = null, On = 0, Ue = [], He = 0, Ol = null, We = 1, Ie = "";
  function gl(t, e) {
    Va[Ya++] = On, Va[Ya++] = Bu, Bu = t, On = e;
  }
  function uf(t, e, l) {
    Ue[He++] = We, Ue[He++] = Ie, Ue[He++] = Ol, Ol = t;
    var a = We;
    t = Ie;
    var n = 32 - Se(a) - 1;
    a &= ~(1 << n), l += 1;
    var u = 32 - Se(e) + n;
    if (30 < u) {
      var i = n - n % 5;
      u = (a & (1 << i) - 1).toString(32), a >>= i, n -= i, We = 1 << 32 - Se(e) + n | l << n | a, Ie = u + t;
    } else
      We = 1 << u | l << n | a, Ie = t;
  }
  function qu(t) {
    t.return !== null && (gl(t, 1), uf(t, 1, 0));
  }
  function Bc(t) {
    for (; t === Bu; )
      Bu = Va[--Ya], Va[Ya] = null, On = Va[--Ya], Va[Ya] = null;
    for (; t === Ol; )
      Ol = Ue[--He], Ue[He] = null, Ie = Ue[--He], Ue[He] = null, We = Ue[--He], Ue[He] = null;
  }
  function cf(t, e) {
    Ue[He++] = We, Ue[He++] = Ie, Ue[He++] = Ol, We = e.id, Ie = e.overflow, Ol = t;
  }
  var kt = null, Et = null, lt = !1, Ml = null, Be = !1, qc = Error(r(519));
  function Dl(t) {
    var e = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Mn(Re(e, t)), qc;
  }
  function sf(t) {
    var e = t.stateNode, l = t.type, a = t.memoizedProps;
    switch (e[Wt] = t, e[de] = a, l) {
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
        for (l = 0; l < tu.length; l++)
          ut(tu[l], e);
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
        ut("invalid", e), pr(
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
        ut("invalid", e), wr(e, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || e.textContent === "" + l || a.suppressHydrationWarning === !0 || j0(e.textContent, l) ? (a.popover != null && (ut("beforetoggle", e), ut("toggle", e)), a.onScroll != null && ut("scroll", e), a.onScrollEnd != null && ut("scrollend", e), a.onClick != null && (e.onclick = Fe), e = !0) : e = !1, e || Dl(t, !0);
  }
  function Vu(t) {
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
  function La(t) {
    if (t !== kt) return !1;
    if (!lt) return Vu(t), lt = !0, !1;
    var e = t.tag, l;
    if ((l = e !== 3 && e !== 27) && ((l = e === 5) && (l = t.type, l = !(l !== "form" && l !== "button") || go(t.type, t.memoizedProps)), l = !l), l && Et && Dl(t), Vu(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(317));
      Et = J0(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(317));
      Et = J0(t);
    } else
      e === 27 ? (e = Et, $l(t.type) ? (t = No, No = null, Et = t) : Et = e) : Et = kt ? Ve(t.stateNode.nextSibling) : null;
    return !0;
  }
  function sa() {
    Et = kt = null, lt = !1;
  }
  function Vc() {
    var t = Ml;
    return t !== null && (ve === null ? ve = t : ve.push.apply(
      ve,
      t
    ), Ml = null), t;
  }
  function Mn(t) {
    Ml === null ? Ml = [t] : Ml.push(t);
  }
  var Yc = Je(null), oa = null, vl = null;
  function Rl(t, e, l) {
    zt(Yc, e._currentValue), e._currentValue = l;
  }
  function yl(t) {
    t._currentValue = Yc.current, Ft(Yc);
  }
  function Yu(t, e, l) {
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
              u.lanes |= l, c = u.alternate, c !== null && (c.lanes |= l), Yu(
                u.return,
                l,
                t
              ), a || (i = null);
              break t;
            }
          u = c.next;
        }
      } else if (n.tag === 18) {
        if (i = n.return, i === null) throw Error(r(341));
        i.lanes |= l, u = i.alternate, u !== null && (u.lanes |= l), Yu(i, l, t), i = null;
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null ? (n.lanes |= l, i = n.alternate, i !== null && (i.lanes |= l), Yu(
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
  function ra(t, e, l, a) {
    t = null;
    for (var n = e, u = !1; n !== null; ) {
      if (!u) {
        if ((n.flags & 524288) !== 0) u = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var i = n.alternate;
        if (i === null) throw Error(r(387));
        if (i = i.memoizedProps, i !== null) {
          var c = n.type;
          Ne(n.pendingProps.value, i.value) || (t !== null ? t.push(c) : t = [c]);
        }
      } else if (n === mu.current) {
        if (i = n.alternate, i === null) throw Error(r(387));
        i.memoizedState.memoizedState !== n.memoizedState.memoizedState && (t !== null ? t.push(mn) : t = [mn]);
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
  function Lu(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!Ne(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function fa(t) {
    oa = t, vl = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function It(t) {
    return of(oa, t);
  }
  function Gu(t, e) {
    return oa === null && fa(t), of(t, e);
  }
  function of(t, e) {
    var l = e._currentValue;
    if (e = { context: e, memoizedValue: l, next: null }, vl === null) {
      if (t === null) throw Error(r(308));
      vl = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else vl = vl.next = e;
    return l;
  }
  var r1 = typeof AbortController < "u" ? AbortController : function() {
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
  }, f1 = o.unstable_scheduleCallback, d1 = o.unstable_NormalPriority, Vt = {
    $$typeof: K,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Gc() {
    return {
      controller: new r1(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Dn(t) {
    t.refCount--, t.refCount === 0 && f1(d1, function() {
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
  var Rn = null;
  function m1(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Un = null, Xc = 0, da = 0, Ga = null;
  function h1(t, e) {
    if (Un === null) {
      var l = Un = [];
      Xc = 0, da = uo(), Ga = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return Xc++, e.then(ff, ff), e;
  }
  function ff() {
    if (--Xc === 0 && (Rn = null, Un !== null)) {
      Ga !== null && (Ga.status = "fulfilled");
      var t = Un;
      Un = null, da = 0, Ga = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function g1(t, e) {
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
    if (n0 = xe(), typeof e == "object" && e !== null && typeof e.then == "function" && h1(t, e), Rn !== null)
      for (var l = cn; l !== null; )
        rf(l, Rn), l = l.next;
    if (l = t.types, l !== null) {
      for (var a = cn; a !== null; )
        rf(a, l), a = a.next;
      if (da !== 0) {
        a = Rn, a === null && (a = Rn = []);
        for (var n = 0; n < l.length; n++) {
          var u = l[n];
          a.indexOf(u) === -1 && a.push(u);
        }
      }
    }
    df !== null && df(t, e);
  };
  var ma = Je(null);
  function Qc() {
    var t = ma.current;
    return t !== null ? t : Tt.pooledCache;
  }
  function Xu(t, e) {
    e === null ? zt(ma, ma.current) : zt(ma, e.pool);
  }
  function mf() {
    var t = Qc();
    return t === null ? null : { parent: Vt._currentValue, pool: t };
  }
  var Xa = Error(r(460)), Zc = Error(r(474)), Qu = Error(r(542)), Zu = { then: function() {
  } };
  function hf(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function gf(t, e, l) {
    switch (l = t[l], l === void 0 ? t.push(e) : l !== e && (e.then(Fe, Fe), e = l), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, yf(t), t === void 0 && !("reason" in e) ? Error(r(600)) : t;
      default:
        if (typeof e.status == "string") e.then(Fe, Fe);
        else {
          if (t = Tt, t !== null && 100 < t.shellSuspendCounter)
            throw Error(r(482));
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
        throw ga = e, Xa;
    }
  }
  function ha(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (ga = l, Xa) : l;
    }
  }
  var ga = null;
  function vf() {
    if (ga === null) throw Error(r(459));
    var t = ga;
    return ga = null, t;
  }
  function yf(t) {
    if (t === Xa || t === Qu)
      throw Error(r(483));
  }
  var Qa = null, Hn = 0;
  function ku(t) {
    var e = Hn;
    return Hn += 1, Qa === null && (Qa = []), gf(Qa, t, e);
  }
  function Ul(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function Ku(t, e) {
    throw e.$$typeof === at ? Error(r(525)) : (t = Object.prototype.toString.call(e), Error(
      r(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function bf(t) {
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
      return b = hl(b, m), b.index = 0, b.sibling = null, b;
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
      return B === Dt ? (b = S(
        b,
        m,
        x.props.children,
        N,
        x.key
      ), Ul(b, x), b) : m !== null && (m.elementType === B || typeof B == "object" && B !== null && B.$$typeof === dt && ha(B) === m.type) ? (m = n(m, x.props), Ul(m, x), m.return = b, m) : (m = Hu(
        x.type,
        x.key,
        x.props,
        null,
        b.mode,
        N
      ), Ul(m, x), m.return = b, m);
    }
    function p(b, m, x, N) {
      return m === null || m.tag !== 4 || m.stateNode.containerInfo !== x.containerInfo || m.stateNode.implementation !== x.implementation ? (m = Hc(x, b.mode, N), m.return = b, m) : (m = n(m, x.children || []), m.return = b, m);
    }
    function S(b, m, x, N, B) {
      return m === null || m.tag !== 7 ? (m = ca(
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
          case At:
            return x = Hu(
              m.type,
              m.key,
              m.props,
              null,
              b.mode,
              x
            ), Ul(x, m), x.return = b, x;
          case I:
            return m = Hc(
              m,
              b.mode,
              x
            ), m.return = b, m;
          case dt:
            return m = ha(m), T(b, m, x);
        }
        if (gt(m) || X(m))
          return m = ca(
            m,
            b.mode,
            x,
            null
          ), m.return = b, m;
        if (typeof m.then == "function")
          return T(b, ku(m), x);
        if (m.$$typeof === K)
          return T(
            b,
            Gu(b, m),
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
          case At:
            return x.key === B ? f(b, m, x, N) : null;
          case I:
            return x.key === B ? p(b, m, x, N) : null;
          case dt:
            return x = ha(x), y(b, m, x, N);
        }
        if (gt(x) || X(x))
          return B !== null ? null : S(b, m, x, N, null);
        if (typeof x.then == "function")
          return y(
            b,
            m,
            ku(x),
            N
          );
        if (x.$$typeof === K)
          return y(
            b,
            m,
            Gu(b, x),
            N
          );
        Ku(b, x);
      }
      return null;
    }
    function w(b, m, x, N, B) {
      if (typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint")
        return b = b.get(x) || null, c(m, b, "" + N, B);
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case At:
            return b = b.get(
              N.key === null ? x : N.key
            ) || null, f(m, b, N, B);
          case I:
            return b = b.get(
              N.key === null ? x : N.key
            ) || null, p(m, b, N, B);
          case dt:
            return N = ha(N), w(
              b,
              m,
              x,
              N,
              B
            );
        }
        if (gt(N) || X(N))
          return b = b.get(x) || null, S(m, b, N, B, null);
        if (typeof N.then == "function")
          return w(
            b,
            m,
            x,
            ku(N),
            B
          );
        if (N.$$typeof === K)
          return w(
            b,
            m,
            x,
            Gu(m, N),
            B
          );
        Ku(m, N);
      }
      return null;
    }
    function U(b, m, x, N) {
      for (var B = null, ct = null, L = m, Z = m = 0, Gt = null; L !== null && Z < x.length; Z++) {
        L.index > Z ? (Gt = L, L = null) : Gt = L.sibling;
        var st = y(
          b,
          L,
          x[Z],
          N
        );
        if (st === null) {
          L === null && (L = Gt);
          break;
        }
        t && L && st.alternate === null && e(b, L), m = u(st, m, Z), ct === null ? B = st : ct.sibling = st, ct = st, L = Gt;
      }
      if (Z === x.length)
        return l(b, L), lt && gl(b, Z), B;
      if (L === null) {
        for (; Z < x.length; Z++)
          L = T(b, x[Z], N), L !== null && (m = u(
            L,
            m,
            Z
          ), ct === null ? B = L : ct.sibling = L, ct = L);
        return lt && gl(b, Z), B;
      }
      for (L = a(L); Z < x.length; Z++)
        Gt = w(
          L,
          b,
          Z,
          x[Z],
          N
        ), Gt !== null && (t && (st = Gt.alternate, st !== null && L.delete(st.key === null ? Z : st.key)), m = u(
          Gt,
          m,
          Z
        ), ct === null ? B = Gt : ct.sibling = Gt, ct = Gt);
      return t && L.forEach(function(ta) {
        return e(b, ta);
      }), lt && gl(b, Z), B;
    }
    function q(b, m, x, N) {
      if (x == null) throw Error(r(151));
      for (var B = null, ct = null, L = m, Z = m = 0, Gt = null, st = x.next(); L !== null && !st.done; Z++, st = x.next()) {
        L.index > Z ? (Gt = L, L = null) : Gt = L.sibling;
        var ta = y(b, L, st.value, N);
        if (ta === null) {
          L === null && (L = Gt);
          break;
        }
        t && L && ta.alternate === null && e(b, L), m = u(ta, m, Z), ct === null ? B = ta : ct.sibling = ta, ct = ta, L = Gt;
      }
      if (st.done)
        return l(b, L), lt && gl(b, Z), B;
      if (L === null) {
        for (; !st.done; Z++, st = x.next())
          st = T(b, st.value, N), st !== null && (m = u(st, m, Z), ct === null ? B = st : ct.sibling = st, ct = st);
        return lt && gl(b, Z), B;
      }
      for (L = a(L); !st.done; Z++, st = x.next())
        st = w(L, b, Z, st.value, N), st !== null && (t && (Gt = st.alternate, Gt !== null && L.delete(
          Gt.key === null ? Z : Gt.key
        )), m = u(st, m, Z), ct === null ? B = st : ct.sibling = st, ct = st);
      return t && L.forEach(function($g) {
        return e(b, $g);
      }), lt && gl(b, Z), B;
    }
    function et(b, m, x, N) {
      if (typeof x == "object" && x !== null && x.type === Dt && x.key === null && x.props.ref === void 0 && (x = x.props.children), typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case At:
            t: {
              for (var B = x.key; m !== null; ) {
                if (m.key === B) {
                  if (B = x.type, B === Dt) {
                    if (m.tag === 7) {
                      l(
                        b,
                        m.sibling
                      ), N = n(
                        m,
                        x.props.children
                      ), Ul(N, x), N.return = b, b = N;
                      break t;
                    }
                  } else if (m.elementType === B || typeof B == "object" && B !== null && B.$$typeof === dt && ha(B) === m.type) {
                    l(
                      b,
                      m.sibling
                    ), N = n(m, x.props), Ul(N, x), N.return = b, b = N;
                    break t;
                  }
                  l(b, m);
                  break;
                } else e(b, m);
                m = m.sibling;
              }
              x.type === Dt ? (N = ca(
                x.props.children,
                b.mode,
                N,
                x.key
              ), Ul(N, x), N.return = b, b = N) : (N = Hu(
                x.type,
                x.key,
                x.props,
                null,
                b.mode,
                N
              ), Ul(N, x), N.return = b, b = N);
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
          case dt:
            return x = ha(x), et(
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
          if (B = X(x), typeof B != "function") throw Error(r(150));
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
            ku(x),
            N
          );
        if (x.$$typeof === K)
          return et(
            b,
            m,
            Gu(b, x),
            N
          );
        Ku(b, x);
      }
      return typeof x == "string" && x !== "" || typeof x == "number" || typeof x == "bigint" ? (x = "" + x, m !== null && m.tag === 6 ? (l(b, m.sibling), N = n(m, x), N.return = b, b = N) : (l(b, m), N = Uc(x, b.mode, N), N.return = b, b = N), i(b)) : l(b, m);
    }
    return function(b, m, x, N) {
      try {
        Hn = 0;
        var B = et(
          b,
          m,
          x,
          N
        );
        return Qa = null, B;
      } catch (L) {
        if (L === Xa || L === Qu) throw L;
        var ct = me(29, L, null, b.mode);
        return ct.lanes = N, ct.return = b, ct;
      } finally {
      }
    };
  }
  var va = bf(!0), pf = bf(!1), Hl = !1;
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
  function Bl(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function ql(t, e, l) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (vt & 2) !== 0) {
      var n = a.pending;
      return n === null ? e.next = e : (e.next = n.next, n.next = e), a.pending = e, e = Uu(t), ef(t, null, l), e;
    }
    return Ru(t, a, e, l), Uu(t);
  }
  function Bn(t, e, l) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (l & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, ur(t, l);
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
  function qn() {
    if ($c) {
      var t = Ga;
      if (t !== null) throw t;
    }
  }
  function Vn(t, e, l, a) {
    $c = !1;
    var n = t.updateQueue;
    Hl = !1;
    var u = n.firstBaseUpdate, i = n.lastBaseUpdate, c = n.shared.pending;
    if (c !== null) {
      n.shared.pending = null;
      var f = c, p = f.next;
      f.next = null, i === null ? u = p : i.next = p, i = f;
      var S = t.alternate;
      S !== null && (S = S.updateQueue, c = S.lastBaseUpdate, c !== i && (c === null ? S.firstBaseUpdate = p : c.next = p, S.lastBaseUpdate = f));
    }
    if (u !== null) {
      var T = n.baseState;
      i = 0, S = p = f = null, c = u;
      do {
        var y = c.lane & -536870913, w = y !== c.lane;
        if (w ? (it & y) === y : (a & y) === y) {
          y !== 0 && y === da && ($c = !0), S !== null && (S = S.next = {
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
                T = F({}, T, y);
                break t;
              case 2:
                Hl = !0;
            }
          }
          y = c.callback, y !== null && (t.flags |= 64, w && (t.flags |= 8192), w = n.callbacks, w === null ? n.callbacks = [y] : w.push(y));
        } else
          w = {
            lane: y,
            tag: c.tag,
            payload: c.payload,
            callback: c.callback,
            next: null
          }, S === null ? (p = S = w, f = T) : S = S.next = w, i |= y;
        if (c = c.next, c === null) {
          if (c = n.shared.pending, c === null)
            break;
          w = c, c = w.next, w.next = null, n.lastBaseUpdate = w, n.shared.pending = null;
        }
      } while (!0);
      S === null && (f = T), n.baseState = f, n.firstBaseUpdate = p, n.lastBaseUpdate = S, u === null && (n.shared.lanes = 0), Zl |= i, t.lanes = i, t.memoizedState = T;
    }
  }
  function xf(t, e) {
    if (typeof t != "function")
      throw Error(r(191, t));
    t.call(e);
  }
  function wf(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++)
        xf(l[t], e);
  }
  var Vl = Je(null), Ju = Je(0);
  function Sf(t, e) {
    t = Sl, zt(Ju, t), zt(Vl, e), Sl = t | e.baseLanes;
  }
  function Fc() {
    zt(Ju, Sl), zt(Vl, Vl.current);
  }
  function Wc() {
    Sl = Ju.current, Ft(Vl), Ft(Ju);
  }
  var Pt = Je(null), ne = null;
  function Yl(t) {
    var e = t.alternate;
    zt(te, te.current & 1), zt(Pt, t), ne === null && (e === null || Vl.current !== null || e.memoizedState !== null) && (ne = t);
  }
  function Ic(t) {
    zt(te, te.current), zt(Pt, t), ne === null && (ne = t);
  }
  function _f(t) {
    t.tag === 22 ? (zt(te, te.current), zt(Pt, t), ne === null && (ne = t)) : Ll();
  }
  function Ll() {
    zt(te, te.current), zt(Pt, Pt.current);
  }
  function Te(t) {
    Ft(Pt), ne === t && (ne = null), Ft(te);
  }
  var te = Je(0);
  function Yn(t, e) {
    zt(Pt, Pt.current), zt(te, e);
  }
  function Pc(t) {
    Ft(te), Ft(Pt), ne === t && (ne = null);
  }
  function $u(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || So(l) || _o(l)))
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
  var bl = 0, tt = null, _t = null, Yt = null, Fu = !1, Za = !1, ya = !1, Wu = 0, Ln = 0, ka = null, v1 = 0;
  function Ht() {
    throw Error(r(321));
  }
  function ts(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!Ne(t[l], e[l])) return !1;
    return !0;
  }
  function es(t, e, l, a, n, u) {
    return bl = u, tt = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, Y.H = t === null || t.memoizedState === null ? id : cd, ya = !1, u = l(a, n), ya = !1, Za && (u = Tf(
      e,
      l,
      a,
      n
    )), Nf(t), u;
  }
  function Nf(t) {
    Y.H = ni;
    var e = _t !== null && _t.next !== null;
    if (bl = 0, Yt = _t = tt = null, Fu = !1, Ln = 0, ka = null, e) throw Error(r(300));
    t === null || Lt || (t = t.dependencies, t !== null && Lu(t) && (Lt = !0));
  }
  function Tf(t, e, l, a) {
    tt = t;
    var n = 0;
    do {
      if (Za && (ka = null), Ln = 0, Za = !1, 25 <= n) throw Error(r(301));
      if (n += 1, Yt = _t = null, t.updateQueue != null) {
        var u = t.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      Y.H = N1, u = e(l, a);
    } while (Za);
    return u;
  }
  function y1() {
    var t = Y.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Gn(e) : e, t = t.useState()[0], (_t !== null ? _t.memoizedState : null) !== t && (tt.flags |= 1024), e;
  }
  function ls() {
    var t = Wu !== 0;
    return Wu = 0, t;
  }
  function as(t, e, l) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~l;
  }
  function ns(t) {
    if (Fu) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      Fu = !1;
    }
    bl = 0, Yt = _t = tt = null, Za = !1, Ln = Wu = 0, ka = null;
  }
  function ie() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Yt === null ? tt.memoizedState = Yt = t : Yt = Yt.next = t, Yt;
  }
  function qt() {
    if (_t === null) {
      var t = tt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = _t.next;
    var e = Yt === null ? tt.memoizedState : Yt.next;
    if (e !== null)
      Yt = e, _t = t;
    else {
      if (t === null)
        throw tt.alternate === null ? Error(r(467)) : Error(r(310));
      _t = t, t = {
        memoizedState: _t.memoizedState,
        baseState: _t.baseState,
        baseQueue: _t.baseQueue,
        queue: _t.queue,
        next: null
      }, Yt === null ? tt.memoizedState = Yt = t : Yt = Yt.next = t;
    }
    return Yt;
  }
  function Iu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Gn(t) {
    var e = Ln;
    return Ln += 1, ka === null && (ka = []), t = gf(ka, t, e), e = tt, (Yt === null ? e.memoizedState : Yt.next) === null && (e = e.alternate, Y.H = e === null || e.memoizedState === null ? id : cd), t;
  }
  function Pu(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Gn(t);
      if (t.$$typeof === O) return;
      if (t.$$typeof === K) return It(t);
    }
    throw Error(r(438, String(t)));
  }
  function us(t) {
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
    if (e == null && (e = { data: [], index: 0 }), l === null && (l = Iu(), tt.updateQueue = l), l.memoCache = e, l = e.data[e.index], l === void 0)
      for (l = e.data[e.index] = Array(t), a = 0; a < t; a++)
        l[a] = cl;
    return e.index++, l;
  }
  function pl(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function ti(t) {
    var e = qt();
    return is(e, _t, t);
  }
  function is(t, e, l) {
    var a = t.queue;
    if (a === null) throw Error(r(311));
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
      var c = i = null, f = null, p = e, S = !1;
      do {
        var T = p.lane & -536870913;
        if (T !== p.lane ? (it & T) === T : (bl & T) === T) {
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
            }), T === da && (S = !0);
          else if ((bl & y) === y) {
            p = p.next, y === da && (S = !0);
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
            }, f === null ? (c = f = T, i = u) : f = f.next = T, tt.lanes |= y, Zl |= y;
          T = p.action, ya && l(u, T), u = p.hasEagerState ? p.eagerState : l(u, T);
        } else
          y = {
            lane: T,
            revertLane: p.revertLane,
            gesture: p.gesture,
            action: p.action,
            hasEagerState: p.hasEagerState,
            eagerState: p.eagerState,
            next: null
          }, f === null ? (c = f = y, i = u) : f = f.next = y, tt.lanes |= T, Zl |= T;
        p = p.next;
      } while (p !== null && p !== e);
      if (f === null ? i = u : f.next = c, !Ne(u, t.memoizedState) && (Lt = !0, S && (l = Ga, l !== null)))
        throw l;
      t.memoizedState = u, t.baseState = i, t.baseQueue = f, a.lastRenderedState = u;
    }
    return n === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function cs(t) {
    var e = qt(), l = e.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = t;
    var a = l.dispatch, n = l.pending, u = e.memoizedState;
    if (n !== null) {
      l.pending = null;
      var i = n = n.next;
      do
        u = t(u, i.action), i = i.next;
      while (i !== n);
      Ne(u, e.memoizedState) || (Lt = !0), e.memoizedState = u, e.baseQueue === null && (e.baseState = u), l.lastRenderedState = u;
    }
    return [u, a];
  }
  function zf(t, e, l) {
    var a = tt, n = qt(), u = lt;
    if (u) {
      if (l === void 0) throw Error(r(407));
      l = l();
    } else l = e();
    var i = !Ne(
      (_t || n).memoizedState,
      l
    );
    if (i && (n.memoizedState = l, Lt = !0), n = n.queue, rs(jf.bind(null, a, n, t), [
      t
    ]), t = n.getSnapshot !== e || i || Yt !== null && (Yt.memoizedState.tag & 1) !== 0, Ka(
      t ? 9 : 8,
      { destroy: void 0 },
      Cf.bind(null, a, n, l, e),
      null
    ), t) {
      if (a.flags |= 2048, Tt === null) throw Error(r(349));
      u || (bl & 127) !== 0 || Ef(a, e, l);
    }
    return l;
  }
  function Ef(t, e, l) {
    t.flags |= 16384, t = { getSnapshot: e, value: l }, e = tt.updateQueue, e === null ? (e = Iu(), tt.updateQueue = e, e.stores = [t]) : (l = e.stores, l === null ? e.stores = [t] : l.push(t));
  }
  function Cf(t, e, l, a) {
    e.value = l, e.getSnapshot = a, Af(e) && Of(t);
  }
  function jf(t, e, l) {
    return l(function() {
      Af(e) && Of(t);
    });
  }
  function Af(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !Ne(t, l);
    } catch {
      return !0;
    }
  }
  function Of(t) {
    var e = ia(t, 2);
    e !== null && ye(e, t, 2);
  }
  function ss(t) {
    var e = ie();
    if (typeof t == "function") {
      var l = t;
      if (t = l(), ya) {
        Cl(!0);
        try {
          l();
        } finally {
          Cl(!1);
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
    return t.baseState = l, is(
      t,
      _t,
      typeof a == "function" ? a : pl
    );
  }
  function b1(t, e, l, a, n) {
    if (ai(t)) throw Error(r(485));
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
      Y.T !== null ? l(!0) : u.isTransition = !1, a(u), l = e.pending, l === null ? (u.next = e.pending = u, Df(e, u)) : (u.next = l.next, e.pending = l.next = u);
    }
  }
  function Df(t, e) {
    var l = e.action, a = e.payload, n = t.state;
    if (e.isTransition) {
      var u = Y.T, i = {};
      i.types = u !== null ? u.types : null, Y.T = i;
      try {
        var c = l(n, a), f = Y.S;
        f !== null && f(i, c), Rf(t, e, c);
      } catch (p) {
        os(t, e, p);
      } finally {
        u !== null && i.types !== null && (u.types = i.types), Y.T = u;
      }
    } else
      try {
        u = l(n, a), Rf(t, e, u);
      } catch (p) {
        os(t, e, p);
      }
  }
  function Rf(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        Uf(t, e, a);
      },
      function(a) {
        return os(t, e, a);
      }
    ) : Uf(t, e, l);
  }
  function Uf(t, e, l) {
    e.status = "fulfilled", e.value = l, Hf(e), t.state = l, e = t.pending, e !== null && (l = e.next, l === e ? t.pending = null : (l = l.next, e.next = l, Df(t, l)));
  }
  function os(t, e, l) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = l, Hf(e), e = e.next;
      while (e !== a);
    }
    t.action = null;
  }
  function Hf(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Bf(t, e) {
    return e;
  }
  function qf(t, e) {
    if (lt) {
      var l = Tt.formState;
      if (l !== null) {
        t: {
          var a = tt;
          if (lt) {
            if (Et) {
              e: {
                for (var n = Et, u = Be; n.nodeType !== 8; ) {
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
                Et = Ve(
                  n.nextSibling
                ), a = n.data === "F!";
                break t;
              }
            }
            Dl(a);
          }
          a = !1;
        }
        a && (e = l[0]);
      }
    }
    return l = ie(), l.memoizedState = l.baseState = e, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Bf,
      lastRenderedState: e
    }, l.queue = a, l = ad.bind(
      null,
      tt,
      a
    ), a.dispatch = l, a = ss(!1), u = gs.bind(
      null,
      tt,
      !1,
      a.queue
    ), a = ie(), n = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = n, l = b1.bind(
      null,
      tt,
      n,
      u,
      l
    ), n.dispatch = l, a.memoizedState = t, [e, l, !1];
  }
  function Vf(t) {
    var e = qt();
    return Yf(e, _t, t);
  }
  function Yf(t, e, l) {
    if (e = is(
      t,
      e,
      Bf
    )[0], t = ti(pl)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = Gn(e);
      } catch (i) {
        throw i === Xa ? Qu : i;
      }
    else a = e;
    e = qt();
    var n = e.queue, u = n.dispatch;
    return l !== e.memoizedState && (tt.flags |= 2048, Ka(
      9,
      { destroy: void 0 },
      p1.bind(null, n, l),
      null
    )), [a, u, t];
  }
  function p1(t, e) {
    t.action = e;
  }
  function Lf(t) {
    var e = qt(), l = _t;
    if (l !== null)
      return Yf(e, l, t);
    qt(), e = e.memoizedState, l = qt();
    var a = l.queue.dispatch;
    return l.memoizedState = t, [e, a, !1];
  }
  function Ka(t, e, l, a) {
    return t = { tag: t, create: l, deps: a, inst: e, next: null }, e = tt.updateQueue, e === null && (e = Iu(), tt.updateQueue = e), l = e.lastEffect, l === null ? e.lastEffect = t.next = t : (a = l.next, l.next = t, t.next = a, e.lastEffect = t), t;
  }
  function Gf() {
    return qt().memoizedState;
  }
  function ei(t, e, l, a) {
    var n = ie();
    tt.flags |= t, n.memoizedState = Ka(
      1 | e,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function li(t, e, l, a) {
    var n = qt();
    a = a === void 0 ? null : a;
    var u = n.memoizedState.inst;
    _t !== null && a !== null && ts(a, _t.memoizedState.deps) ? n.memoizedState = Ka(e, u, l, a) : (tt.flags |= t, n.memoizedState = Ka(
      1 | e,
      u,
      l,
      a
    ));
  }
  function Xf(t, e) {
    ei(8390656, 8, t, e);
  }
  function rs(t, e) {
    li(2048, 8, t, e);
  }
  function x1(t) {
    tt.flags |= 4;
    var e = tt.updateQueue;
    if (e === null)
      e = Iu(), tt.updateQueue = e, e.events = [t];
    else {
      var l = e.events;
      l === null ? e.events = [t] : l.push(t);
    }
  }
  function Qf(t) {
    var e = qt().memoizedState;
    return x1({ ref: e, nextImpl: t }), function() {
      if ((vt & 2) !== 0) throw Error(r(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function Zf(t, e) {
    return li(4, 2, t, e);
  }
  function kf(t, e) {
    return li(4, 4, t, e);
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
    l = l != null ? l.concat([t]) : null, li(4, 4, Kf.bind(null, e, t), l);
  }
  function fs() {
  }
  function $f(t, e) {
    var l = qt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    return e !== null && ts(e, a[1]) ? a[0] : (l.memoizedState = [t, e], t);
  }
  function Ff(t, e) {
    var l = qt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    if (e !== null && ts(e, a[1]))
      return a[0];
    if (a = t(), ya) {
      Cl(!0);
      try {
        t();
      } finally {
        Cl(!1);
      }
    }
    return l.memoizedState = [a, e], a;
  }
  function ds(t, e, l) {
    return l === void 0 || (bl & 1073741824) !== 0 && (it & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = l, t = i0(), tt.lanes |= t, Zl |= t, l);
  }
  function Wf(t, e, l, a) {
    return Ne(l, e) ? l : Vl.current !== null ? (t = ds(t, l, a), Ne(t, e) || (Lt = !0), t) : (bl & 106) === 0 || (bl & 1073741824) !== 0 && (it & 261930) === 0 ? (Lt = !0, t.memoizedState = l) : (t = i0(), tt.lanes |= t, Zl |= t, e);
  }
  function If(t, e, l, a, n) {
    var u = J.p;
    J.p = u !== 0 && 8 > u ? u : 8;
    var i = Y.T, c = {};
    c.types = i !== null ? i.types : null, Y.T = c, gs(t, !1, e, l);
    try {
      var f = n(), p = Y.S;
      if (p !== null && p(c, f), f !== null && typeof f == "object" && typeof f.then == "function") {
        var S = g1(
          f,
          a
        );
        Xn(
          t,
          e,
          S,
          je(t)
        );
      } else
        Xn(
          t,
          e,
          a,
          je(t)
        );
    } catch (T) {
      Xn(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: T },
        je()
      );
    } finally {
      J.p = u, i !== null && c.types !== null && (i.types = c.types), Y.T = i;
    }
  }
  function w1() {
  }
  function ms(t, e, l, a) {
    if (t.tag !== 5) throw Error(r(476));
    var n = Pf(t).queue;
    If(
      t,
      n,
      e,
      sl,
      l === null ? w1 : function() {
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
    e.next === null && (e = t.alternate.memoizedState), Xn(
      t,
      e.next.queue,
      {},
      je()
    );
  }
  function hs() {
    return It(mn);
  }
  function ed() {
    return qt().memoizedState;
  }
  function ld() {
    return qt().memoizedState;
  }
  function S1(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = je();
          t = Bl(l);
          var a = ql(e, t, l);
          a !== null && (ye(a, e, l), Bn(a, e, l)), e = { cache: Gc() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function _1(t, e, l) {
    var a = je();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ai(t) ? nd(e, l) : (l = Dc(t, e, l, a), l !== null && (ye(l, t, a), ud(l, e, a)));
  }
  function ad(t, e, l) {
    var a = je();
    Xn(t, e, l, a);
  }
  function Xn(t, e, l, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (ai(t)) nd(e, n);
    else {
      var u = t.alternate;
      if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = e.lastRenderedReducer, u !== null))
        try {
          var i = e.lastRenderedState, c = u(i, l);
          if (n.hasEagerState = !0, n.eagerState = c, Ne(c, i))
            return Ru(t, e, n, 0), Tt === null && Du(), !1;
        } catch {
        } finally {
        }
      if (l = Dc(t, e, n, a), l !== null)
        return ye(l, t, a), ud(l, e, a), !0;
    }
    return !1;
  }
  function gs(t, e, l, a) {
    if (a = {
      lane: 2,
      revertLane: uo(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ai(t)) {
      if (e) throw Error(r(479));
    } else
      e = Dc(
        t,
        l,
        a,
        2
      ), e !== null && ye(e, t, 2);
  }
  function ai(t) {
    var e = t.alternate;
    return t === tt || e !== null && e === tt;
  }
  function nd(t, e) {
    Za = Fu = !0;
    var l = t.pending;
    l === null ? e.next = e : (e.next = l.next, l.next = e), t.pending = e;
  }
  function ud(t, e, l) {
    if ((l & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, l |= a, e.lanes = l, ur(t, l);
    }
  }
  var ni = {
    readContext: It,
    use: Pu,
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
  }, id = {
    readContext: It,
    use: Pu,
    useCallback: function(t, e) {
      return ie().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: It,
    useEffect: Xf,
    useImperativeHandle: function(t, e, l) {
      l = l != null ? l.concat([t]) : null, ei(
        4194308,
        4,
        Kf.bind(null, e, t),
        l
      );
    },
    useLayoutEffect: function(t, e) {
      return ei(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      ei(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var l = ie();
      e = e === void 0 ? null : e;
      var a = t();
      if (ya) {
        Cl(!0);
        try {
          t();
        } finally {
          Cl(!1);
        }
      }
      return l.memoizedState = [a, e], a;
    },
    useReducer: function(t, e, l) {
      var a = ie();
      if (l !== void 0) {
        var n = l(e);
        if (ya) {
          Cl(!0);
          try {
            l(e);
          } finally {
            Cl(!1);
          }
        }
      } else n = e;
      return a.memoizedState = a.baseState = n, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: n
      }, a.queue = t, t = t.dispatch = _1.bind(
        null,
        tt,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var e = ie();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = ss(t);
      var e = t.queue, l = ad.bind(null, tt, e);
      return e.dispatch = l, [t.memoizedState, l];
    },
    useDebugValue: fs,
    useDeferredValue: function(t, e) {
      var l = ie();
      return ds(l, t, e);
    },
    useTransition: function() {
      var t = ss(!1);
      return t = If.bind(
        null,
        tt,
        t.queue,
        !0,
        !1
      ), ie().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, l) {
      var a = tt, n = ie();
      if (lt) {
        if (l === void 0)
          throw Error(r(407));
        l = l();
      } else {
        if (l = e(), Tt === null)
          throw Error(r(349));
        (it & 127) !== 0 || Ef(a, e, l);
      }
      n.memoizedState = l;
      var u = { value: l, getSnapshot: e };
      return n.queue = u, Xf(jf.bind(null, a, u, t), [
        t
      ]), a.flags |= 2048, Ka(
        9,
        { destroy: void 0 },
        Cf.bind(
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
      var t = ie(), e = Tt.identifierPrefix;
      if (lt) {
        var l = Ie, a = We;
        l = (a & ~(1 << 32 - Se(a) - 1)).toString(32) + l, e = "_" + e + "R_" + l, l = Wu++, 0 < l && (e += "H" + l.toString(32)), e += "_";
      } else
        l = v1++, e = "_" + e + "r_" + l.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: hs,
    useFormState: qf,
    useActionState: qf,
    useOptimistic: function(t) {
      var e = ie();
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
        tt,
        !0,
        l
      ), l.dispatch = e, [t, e];
    },
    useMemoCache: us,
    useCacheRefresh: function() {
      return ie().memoizedState = S1.bind(
        null,
        tt
      );
    },
    useEffectEvent: function(t) {
      var e = ie(), l = { impl: t };
      return e.memoizedState = l, function() {
        if ((vt & 2) !== 0)
          throw Error(r(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, cd = {
    readContext: It,
    use: Pu,
    useCallback: $f,
    useContext: It,
    useEffect: rs,
    useImperativeHandle: Jf,
    useInsertionEffect: Zf,
    useLayoutEffect: kf,
    useMemo: Ff,
    useReducer: ti,
    useRef: Gf,
    useState: function() {
      return ti(pl);
    },
    useDebugValue: fs,
    useDeferredValue: function(t, e) {
      var l = qt();
      return Wf(
        l,
        _t.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = ti(pl)[0], e = qt().memoizedState;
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
      var l = qt();
      return Mf(l, _t, t, e);
    },
    useMemoCache: us,
    useCacheRefresh: ld,
    useEffectEvent: Qf
  }, N1 = {
    readContext: It,
    use: Pu,
    useCallback: $f,
    useContext: It,
    useEffect: rs,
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
      var l = qt();
      return _t === null ? ds(l, t, e) : Wf(
        l,
        _t.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = cs(pl)[0], e = qt().memoizedState;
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
      var l = qt();
      return _t !== null ? Mf(l, _t, t, e) : (l.baseState = t, [t, l.queue.dispatch]);
    },
    useMemoCache: us,
    useCacheRefresh: ld,
    useEffectEvent: Qf
  };
  function vs(t, e, l, a) {
    e = t.memoizedState, l = l(a, e), l = l == null ? e : F({}, e, l), t.memoizedState = l, t.lanes === 0 && (t.updateQueue.baseState = l);
  }
  var ys = {
    enqueueSetState: function(t, e, l) {
      t = t._reactInternals;
      var a = je(), n = Bl(a);
      n.payload = e, l != null && (n.callback = l), e = ql(t, n, a), e !== null && (ye(e, t, a), Bn(e, t, a));
    },
    enqueueReplaceState: function(t, e, l) {
      t = t._reactInternals;
      var a = je(), n = Bl(a);
      n.tag = 1, n.payload = e, l != null && (n.callback = l), e = ql(t, n, a), e !== null && (ye(e, t, a), Bn(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var l = je(), a = Bl(l);
      a.tag = 2, e != null && (a.callback = e), e = ql(t, a, l), e !== null && (ye(e, t, l), Bn(e, t, l));
    }
  };
  function sd(t, e, l, a, n, u, i) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, u, i) : e.prototype && e.prototype.isPureReactComponent ? !jn(l, a) || !jn(n, u) : !0;
  }
  function od(t, e, l, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(l, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(l, a), e.state !== t && ys.enqueueReplaceState(e, e.state, null);
  }
  function ba(t, e) {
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
  function rd(t) {
    Mu(t);
  }
  function fd(t) {
    console.error(t);
  }
  function dd(t) {
    Mu(t);
  }
  function ui(t, e) {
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
    return l = Bl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      ui(t, e);
    }, l;
  }
  function hd(t) {
    return t = Bl(t), t.tag = 3, t;
  }
  function gd(t, e, l, a) {
    var n = l.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = a.value;
      t.payload = function() {
        return n(u);
      }, t.callback = function() {
        md(e, l, a);
      };
    }
    var i = l.stateNode;
    i !== null && typeof i.componentDidCatch == "function" && (t.callback = function() {
      md(e, l, a), typeof n != "function" && (kl === null ? kl = /* @__PURE__ */ new Set([this]) : kl.add(this));
      var c = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: c !== null ? c : ""
      });
    });
  }
  function T1(t, e, l, a, n) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (e = l.alternate, e !== null && ra(
        e,
        l,
        n,
        !0
      ), l = Pt.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return ne === null ? zi() : l.alternate === null && Bt === 0 && (Bt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = n, a === Zu ? l.flags |= 16384 : (e = l.updateQueue, e === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), lo(t, a, n)), !1;
          case 22:
            return l.flags |= 65536, a === Zu ? l.flags |= 16384 : (e = l.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = e) : (l = e.retryQueue, l === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), lo(t, a, n)), !1;
        }
        throw Error(r(435, l.tag));
      }
      return lo(t, a, n), zi(), !1;
    }
    if (lt)
      return e = Pt.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = n, a !== qc && (t = Error(r(422), { cause: a }), Mn(Re(t, l)))) : (a !== qc && (e = Error(r(423), {
        cause: a
      }), Mn(
        Re(e, l)
      )), t = t.current.alternate, t.flags |= 65536, n &= -n, t.lanes |= n, a = Re(a, l), n = bs(
        t.stateNode,
        a,
        n
      ), Jc(t, n), Bt !== 4 && (Bt = 2)), !1;
    var u = Error(r(520), { cause: a });
    if (u = Re(u, l), Wn === null ? Wn = [u] : Wn.push(u), Bt !== 4 && (Bt = 2), e === null) return !0;
    a = Re(a, l), l = e;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, t = n & -n, l.lanes |= t, t = bs(l.stateNode, a, t), Jc(l, t), !1;
        case 1:
          if (e = l.type, u = l.stateNode, (l.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (kl === null || !kl.has(u))))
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
  var ps = Error(r(461)), Lt = !1;
  function Qt(t, e, l, a) {
    e.child = t === null ? pf(e, null, l, a) : va(
      e,
      t.child,
      l,
      a
    );
  }
  function vd(t, e, l, a, n) {
    l = l.render;
    var u = e.ref;
    if ("ref" in a) {
      var i = {};
      for (var c in a)
        c !== "ref" && (i[c] = a[c]);
    } else i = a;
    return fa(e), a = es(
      t,
      e,
      l,
      i,
      u,
      n
    ), c = ls(), t !== null && !Lt ? (as(t, e, n), xl(t, e, n)) : (lt && c && qu(e), e.flags |= 1, Qt(t, e, a, n), e.child);
  }
  function yd(t, e, l, a, n) {
    if (t === null) {
      var u = l.type;
      return typeof u == "function" && !Rc(u) && u.defaultProps === void 0 && l.compare === null ? (e.tag = 15, e.type = u, bd(
        t,
        e,
        u,
        a,
        n
      )) : (t = Hu(
        l.type,
        null,
        a,
        e,
        e.mode,
        n
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (u = t.child, !Es(t, n)) {
      var i = u.memoizedProps;
      if (l = l.compare, l = l !== null ? l : jn, l(i, a) && t.ref === e.ref)
        return xl(t, e, n);
    }
    return e.flags |= 1, t = hl(u, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function bd(t, e, l, a, n) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (jn(u, a) && t.ref === e.ref)
        if (Lt = !1, e.pendingProps = a = u, Es(t, n))
          (t.flags & 131072) !== 0 && (Lt = !0);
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
        return xd(
          t,
          e,
          u,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Xu(
          e,
          u !== null ? u.cachePool : null
        ), u !== null ? Sf(e, u) : Fc(), _f(e);
      else
        return a = e.lanes = 536870912, xd(
          t,
          e,
          u !== null ? u.baseLanes | l : l,
          l,
          a
        );
    } else
      u !== null ? (Xu(e, u.cachePool), Sf(e, u), Ll(), e.memoizedState = null) : (t !== null && Xu(e, null), Fc(), Ll());
    return Qt(t, e, n, l), e.child;
  }
  function Qn(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function xd(t, e, l, a, n) {
    var u = Qc();
    return u = u === null ? null : { parent: Vt._currentValue, pool: u }, e.memoizedState = {
      baseLanes: l,
      cachePool: u
    }, t !== null && Xu(e, null), Fc(), _f(e), t !== null && ra(t, e, a, !0), e.childLanes = n, null;
  }
  function ii(t, e) {
    return e = ci(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function wd(t, e, l) {
    return va(e, t.child, null, l), t = ii(e, e.pendingProps), t.flags |= 2, Te(e), e.memoizedState = null, t;
  }
  function z1(t, e, l) {
    var a = e.pendingProps, n = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (lt) {
        if (a.mode === "hidden")
          return t = ii(e, a), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Qn(null, t);
        if (Ic(e), (t = Et) ? (t = K0(
          t,
          Be
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Ol !== null ? { id: We, overflow: Ie } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = af(t), l.return = e, e.child = l, kt = e, Et = null)) : t = null, t === null) throw Dl(e);
        return e.lanes = 536870912, null;
      }
      return ii(e, a);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var i = u.dehydrated;
      if (Ic(e), n)
        if (e.flags & 256)
          e.flags &= -257, e = wd(
            t,
            e,
            l
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(r(558));
      else if (Lt || ra(t, e, l, !1), n = (l & t.childLanes) !== 0, Lt || n) {
        if (Vl.current === null) {
          if (a = Tt, a !== null && (i = ir(a, l), i !== 0 && i !== u.retryLane))
            throw u.retryLane = i, ia(t, i), ye(a, t, i), ps;
          zi();
        }
        e = wd(
          t,
          e,
          l
        );
      } else
        t = u.treeContext, Et = Ve(i.nextSibling), kt = e, lt = !0, Ml = null, Be = !1, t !== null && cf(e, t), e = ii(e, a), e.flags |= 134221824;
      return e;
    }
    return t = hl(t.child, {
      mode: a.mode,
      children: a.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Ja(t, e) {
    var l = e.ref;
    if (l === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(r(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function xs(t, e, l, a, n) {
    return fa(e), l = es(
      t,
      e,
      l,
      a,
      void 0,
      n
    ), a = ls(), t !== null && !Lt ? (as(t, e, n), xl(t, e, n)) : (lt && a && qu(e), e.flags |= 1, Qt(t, e, l, n), e.child);
  }
  function Sd(t, e, l, a, n, u) {
    return fa(e), e.updateQueue = null, l = Tf(
      e,
      a,
      l,
      n
    ), Nf(t), a = ls(), t !== null && !Lt ? (as(t, e, u), xl(t, e, u)) : (lt && a && qu(e), e.flags |= 1, Qt(t, e, l, u), e.child);
  }
  function _d(t, e, l, a, n) {
    if (fa(e), e.stateNode === null) {
      var u = qa, i = l.contextType;
      typeof i == "object" && i !== null && (u = It(i)), u = new l(a, u), e.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = ys, e.stateNode = u, u._reactInternals = e, u = e.stateNode, u.props = a, u.state = e.memoizedState, u.refs = {}, kc(e), i = l.contextType, u.context = typeof i == "object" && i !== null ? It(i) : qa, u.state = e.memoizedState, i = l.getDerivedStateFromProps, typeof i == "function" && (vs(
        e,
        l,
        i,
        a
      ), u.state = e.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (i = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), i !== u.state && ys.enqueueReplaceState(u, u.state, null), Vn(e, a, u, n), qn(), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      u = e.stateNode;
      var c = e.memoizedProps, f = ba(l, c);
      u.props = f;
      var p = u.context, S = l.contextType;
      i = qa, typeof S == "object" && S !== null && (i = It(S));
      var T = l.getDerivedStateFromProps;
      S = typeof T == "function" || typeof u.getSnapshotBeforeUpdate == "function", c = e.pendingProps !== c, S || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (c || p !== i) && od(
        e,
        u,
        a,
        i
      ), Hl = !1;
      var y = e.memoizedState;
      u.state = y, Vn(e, a, u, n), qn(), p = e.memoizedState, c || y !== p || Hl ? (typeof T == "function" && (vs(
        e,
        l,
        T,
        a
      ), p = e.memoizedState), (f = Hl || sd(
        e,
        l,
        f,
        a,
        y,
        p,
        i
      )) ? (S || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = p), u.props = a, u.state = p, u.context = i, a = f) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      u = e.stateNode, Kc(t, e), i = e.memoizedProps, S = ba(l, i), u.props = S, T = e.pendingProps, y = u.context, p = l.contextType, f = qa, typeof p == "object" && p !== null && (f = It(p)), c = l.getDerivedStateFromProps, (p = typeof c == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (i !== T || y !== f) && od(
        e,
        u,
        a,
        f
      ), Hl = !1, y = e.memoizedState, u.state = y, Vn(e, a, u, n), qn();
      var w = e.memoizedState;
      i !== T || y !== w || Hl || t !== null && t.dependencies !== null && Lu(t.dependencies) ? (typeof c == "function" && (vs(
        e,
        l,
        c,
        a
      ), w = e.memoizedState), (S = Hl || sd(
        e,
        l,
        S,
        a,
        y,
        w,
        f
      ) || t !== null && t.dependencies !== null && Lu(t.dependencies)) ? (p || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, w, f), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        w,
        f
      )), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && y === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && y === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = w), u.props = a, u.state = w, u.context = f, a = S) : (typeof u.componentDidUpdate != "function" || i === t.memoizedProps && y === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || i === t.memoizedProps && y === t.memoizedState || (e.flags |= 1024), a = !1);
    }
    return u = a, Ja(t, e), a = (e.flags & 128) !== 0, u || a ? (u = e.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : u.render(), e.flags |= 1, t !== null && a ? (e.child = va(
      e,
      t.child,
      null,
      n
    ), e.child = va(
      e,
      null,
      l,
      n
    )) : Qt(t, e, l, n), e.memoizedState = u.state, t = e.child) : t = xl(
      t,
      e,
      n
    ), t;
  }
  function Nd(t, e, l, a) {
    return sa(), e.flags |= 256, Qt(t, e, l, a), e.child;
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
  function _s(t, e, l) {
    return t = t !== null ? t.childLanes & ~l : 0, e && (t |= Ce), t;
  }
  function Td(t, e, l) {
    var a = e.pendingProps, n = !1, u = (e.flags & 128) !== 0, i;
    if ((i = u) || (i = t !== null && t.memoizedState === null ? !1 : (te.current & 2) !== 0), i && (n = !0, e.flags &= -129), i = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (lt) {
        if (n ? Yl(e) : Ll(), (t = Et) ? (t = K0(
          t,
          Be
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Ol !== null ? { id: We, overflow: Ie } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = af(t), l.return = e, e.child = l, kt = e, Et = null)) : t = null, t === null) throw Dl(e);
        return _o(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return u = a.children, a = a.fallback, n ? (Ll(), n = e.mode, u = ci(
        { mode: "hidden", children: u },
        n
      ), a = ca(
        a,
        n,
        l,
        null
      ), u.return = e, a.return = e, u.sibling = a, e.child = u, a = e.child, a.memoizedState = Ss(l), a.childLanes = _s(
        t,
        i,
        l
      ), e.memoizedState = ws, Qn(null, a)) : (Yl(e), Ns(e, u));
    }
    var c = t.memoizedState;
    if (c !== null) {
      var f = c.dehydrated;
      if (f !== null)
        return E1(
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
    return n ? (Ll(), n = a.fallback, u = e.mode, c = t.child, f = c.sibling, a = hl(c, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = c.subtreeFlags & 1206910976, f !== null ? n = hl(f, n) : (n = ca(
      n,
      u,
      l,
      null
    ), n.flags |= 2), n.return = e, a.return = e, a.sibling = n, e.child = a, Qn(null, a), a = e.child, n = t.child.memoizedState, n === null ? n = Ss(l) : (u = n.cachePool, u !== null ? (c = Vt._currentValue, u = u.parent !== c ? { parent: c, pool: c } : u) : u = mf(), n = {
      baseLanes: n.baseLanes | l,
      cachePool: u
    }), a.memoizedState = n, a.childLanes = _s(
      t,
      i,
      l
    ), e.memoizedState = ws, Qn(t.child, a)) : (Yl(e), l = t.child, t = l.sibling, l = hl(l, {
      mode: "visible",
      children: a.children
    }), l.return = e, l.sibling = null, t !== null && (i = e.deletions, i === null ? (e.deletions = [t], e.flags |= 16) : i.push(t)), e.child = l, e.memoizedState = null, l);
  }
  function Ns(t, e) {
    return e = ci(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function ci(t, e) {
    return t = me(22, t, null, e), t.lanes = 0, t;
  }
  function si(t, e, l) {
    return va(e, t.child, null, l), t = Ns(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function E1(t, e, l, a, n, u, i, c) {
    if (l)
      return e.flags & 256 ? (Yl(e), e.flags &= -257, si(
        t,
        e,
        c
      )) : e.memoizedState !== null ? (Ll(), e.child = t.child, e.flags |= 128, null) : (Ll(), u = n.fallback, i = e.mode, n = ci(
        { mode: "visible", children: n.children },
        i
      ), u = ca(
        u,
        i,
        c,
        null
      ), u.flags |= 2, n.return = e, u.return = e, n.sibling = u, e.child = n, va(e, t.child, null, c), n = e.child, n.memoizedState = Ss(c), n.childLanes = _s(
        t,
        a,
        c
      ), e.memoizedState = ws, Qn(null, n));
    if (Yl(e), _o(u)) {
      if (a = u.nextSibling && u.nextSibling.dataset, a) var f = a.dgst;
      return a = f, a !== "" && (n = Error(r(419)), n.stack = "", n.digest = a, Mn({ value: n, source: null, stack: null })), si(
        t,
        e,
        c
      );
    }
    if (Lt || ra(t, e, c, !1), a = (c & t.childLanes) !== 0, Lt || a) {
      if (Vl.current !== null)
        return si(
          t,
          e,
          c
        );
      if (a = Tt, a !== null && (n = ir(
        a,
        c
      ), n !== 0 && n !== i.retryLane))
        throw i.retryLane = n, ia(t, n), ye(a, t, n), ps;
      return So(u) || zi(), si(
        t,
        e,
        c
      );
    }
    return So(u) ? (e.flags |= 192, e.child = t.child, null) : (t = i.treeContext, Et = Ve(u.nextSibling), kt = e, lt = !0, Ml = null, Be = !1, t !== null && cf(e, t), e = Ns(
      e,
      n.children
    ), e.flags |= 134221824, e);
  }
  function zd(t, e, l) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), Yu(t.return, e, l);
  }
  function Ed(t) {
    for (var e = null; t !== null; ) {
      var l = t.alternate;
      l !== null && $u(l) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function oi(t, e, l, a, n, u) {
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
  function Ts(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var l = e.sibling;
      e.sibling = t.child, t.child = e, e = l;
    }
  }
  function zs(t, e, l) {
    var a = e.pendingProps, n = a.revealOrder, u = a.tail;
    a = a.children;
    var i = te.current;
    if (e.flags & 128)
      return Yn(e, i), null;
    var c = (i & 2) !== 0;
    if (c ? (i = i & 1 | 2, e.flags |= 128) : i &= 1, Yn(e, i), n === "backwards" && t !== null ? (Ts(t), Qt(t, e, a, l), Ts(t)) : Qt(t, e, a, l), a = lt ? On : 0, !c && t !== null && (t.flags & 128) !== 0)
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
        l = Ed(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null, Ts(e)), oi(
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
          if (t = n.alternate, t !== null && $u(t) === null) {
            e.child = n;
            break;
          }
          t = n.sibling, n.sibling = l, l = n, n = t;
        }
        oi(
          e,
          !0,
          l,
          null,
          u,
          a
        );
        break;
      case "together":
        oi(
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
        l = Ed(e.child), l === null ? (n = e.child, e.child = null) : (n = l.sibling, l.sibling = null), oi(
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
  function Cd(t, e, l) {
    var a = e.pendingProps;
    return Rl(e, e.type, a.value), Qt(t, e, a.children, l), e.child;
  }
  function xl(t, e, l) {
    if (t !== null && (e.dependencies = t.dependencies), Zl |= e.lanes, (l & e.childLanes) === 0)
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
      throw Error(r(153));
    if (e.child !== null) {
      for (t = e.child, l = hl(t, t.pendingProps), e.child = l, l.return = e; t.sibling !== null; )
        t = t.sibling, l = l.sibling = hl(t, t.pendingProps), l.return = e;
      l.sibling = null;
    }
    return e.child;
  }
  function Es(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Lu(t)));
  }
  function C1(t, e, l) {
    switch (e.tag) {
      case 3:
        hu(e, e.stateNode.containerInfo), Rl(e, Vt, t.memoizedState.cache), sa();
        break;
      case 27:
      case 5:
        tc(e);
        break;
      case 4:
        hu(e, e.stateNode.containerInfo);
        break;
      case 10:
        Rl(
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
            return Yl(e), e.flags |= 128, null;
          a = ra(
            t,
            e,
            l,
            !1
          );
          var n = e.child.childLanes;
          return a || (l & n) !== 0 ? Td(t, e, l) : (Yl(e), t = xl(
            t,
            e,
            l
          ), t !== null ? t.sibling : null);
        }
        Yl(e);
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
        if (n = e.memoizedState, n !== null && (n.rendering = null, n.tail = null, n.lastEffect = null), Yn(e, te.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, pd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        Rl(e, Vt, t.memoizedState.cache);
    }
    return xl(t, e, l);
  }
  function jd(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Lt = !0;
      else {
        if (!Es(t, l) && (e.flags & 128) === 0)
          return Lt = !1, C1(
            t,
            e,
            l
          );
        Lt = (t.flags & 131072) !== 0;
      }
    else
      Lt = !1, lt && (e.flags & 1048576) !== 0 && uf(e, On, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = ha(e.elementType), e.type = t, typeof t == "function")
            Rc(t) ? (a = ba(t, a), e.tag = 1, e = _d(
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
              if (n === E) {
                e.tag = 11, e = vd(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === bt) {
                e.tag = 14, e = yd(
                  null,
                  e,
                  t,
                  a,
                  l
                );
                break t;
              } else if (n === K) {
                e.tag = 10, e.type = t, e = Cd(
                  null,
                  e,
                  l
                );
                break t;
              }
            }
            throw e = mt(t) || t, Error(r(306, e, ""));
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
        return a = e.type, n = ba(
          a,
          e.pendingProps
        ), _d(
          t,
          e,
          a,
          n,
          l
        );
      case 3:
        t: {
          if (hu(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(r(387));
          a = e.pendingProps;
          var u = e.memoizedState;
          n = u.element, Kc(t, e), Vn(e, a, null, l);
          var i = e.memoizedState;
          if (a = i.cache, Rl(e, Vt, a), a !== u.cache && Lc(
            e,
            [Vt],
            l,
            !0
          ), qn(), a = i.element, u.isDehydrated)
            if (u = {
              element: a,
              isDehydrated: !1,
              cache: i.cache
            }, e.updateQueue.baseState = u, e.memoizedState = u, e.flags & 256) {
              e = Nd(
                t,
                e,
                a,
                l
              );
              break t;
            } else if (a !== n) {
              n = Re(
                Error(r(424)),
                e
              ), Mn(n), e = Nd(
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
              for (Et = Ve(t.firstChild), kt = e, lt = !0, Ml = null, Be = !0, l = pf(
                e,
                null,
                a,
                l
              ), e.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
            }
          else {
            if (sa(), a === n) {
              e = xl(
                t,
                e,
                l
              );
              break t;
            }
            Qt(t, e, a, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return Ja(t, e), t === null ? (l = tm(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = l : lt || (e.stateNode = D0(
          e.type,
          e.pendingProps,
          zl.current,
          e
        )) : e.memoizedState = tm(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return tc(e), t === null && lt && (a = e.stateNode = F0(
          e.type,
          e.pendingProps,
          zl.current
        ), kt = e, Be = !0, n = Et, $l(e.type) ? (No = n, Et = Ve(a.firstChild)) : Et = n), Qt(
          t,
          e,
          e.pendingProps.children,
          l
        ), Ja(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && lt && ((n = a = Et) && (a = Sg(
          a,
          e.type,
          e.pendingProps,
          Be
        ), a !== null ? (e.stateNode = a, kt = e, Et = Ve(a.firstChild), Be = !1, n = !0) : n = !1), n || Dl(e)), tc(e), n = e.type, u = e.pendingProps, i = t !== null ? t.memoizedProps : null, a = u.children, go(n, u) ? a = null : i !== null && go(n, i) && (e.flags |= 32), e.memoizedState !== null && (n = es(
          t,
          e,
          y1,
          null,
          null,
          l
        ), mn._currentValue = n), Ja(t, e), Qt(t, e, a, l), e.child;
      case 6:
        return t === null && lt && ((t = l = Et) && (l = _g(
          l,
          e.pendingProps,
          Be
        ), l !== null ? (e.stateNode = l, kt = e, Et = null, t = !0) : t = !1), t || Dl(e)), null;
      case 13:
        return Td(t, e, l);
      case 4:
        return hu(
          e,
          e.stateNode.containerInfo
        ), a = e.pendingProps, t === null ? e.child = va(
          e,
          null,
          a,
          l
        ) : Qt(t, e, a, l), e.child;
      case 11:
        return vd(
          t,
          e,
          e.type,
          e.pendingProps,
          l
        );
      case 7:
        return a = e.pendingProps, Ja(t, e), Qt(t, e, a, l), e.child;
      case 8:
        return Qt(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 12:
        return Qt(
          t,
          e,
          e.pendingProps.children,
          l
        ), e.child;
      case 10:
        return Cd(t, e, l);
      case 9:
        return n = e.type._context, a = e.pendingProps.children, fa(e), n = It(n), a = a(n), e.flags |= 1, Qt(t, e, a, l), e.child;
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
        return z1(t, e, l);
      case 22:
        return pd(
          t,
          e,
          l,
          e.pendingProps
        );
      case 24:
        return fa(e), a = It(Vt), t === null ? (n = Qc(), n === null && (n = Tt, u = Gc(), n.pooledCache = u, u.refCount++, u !== null && (n.pooledCacheLanes |= l), n = u), e.memoizedState = { parent: a, cache: n }, kc(e), Rl(e, Vt, n)) : ((t.lanes & l) !== 0 && (Kc(t, e), Vn(e, null, null, l), qn()), n = t.memoizedState, u = e.memoizedState, n.parent !== a ? (n = { parent: a, cache: a }, e.memoizedState = n, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = n), Rl(e, Vt, a)) : (a = u.cache, Rl(e, Vt, a), a !== n.cache && Lc(
          e,
          [Vt],
          l,
          !0
        ))), Qt(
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
        }), a = e.pendingProps, a.name != null && a.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : lt && qu(e), t !== null && t.memoizedProps.name !== a.name ? e.flags |= 4194816 : Ja(t, e), Qt(t, e, a.children, l), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(r(156, e.tag));
  }
  function wl(t) {
    t.flags |= 4;
  }
  function Cs(t, e, l, a, n) {
    var u;
    if ((u = (t.mode & 32) !== 0) && (u = l === null ? nm(e, a) : nm(e, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), u) {
      if (t.flags |= 16777216, (n & 335544128) === n)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (r0()) t.flags |= 8192;
        else
          throw ga = Zu, Zc;
    } else t.flags &= -16777217;
  }
  function Ad(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !um(e))
      if (r0()) t.flags |= 8192;
      else
        throw ga = Zu, Zc;
  }
  function ri(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? ar() : 536870912, t.lanes |= e, Pa |= e);
  }
  function Zn(t, e) {
    if (!lt)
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
  function Ct(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, l = 0, a = 0;
    if (e)
      for (var n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags & 1206910976, a |= n.flags & 1206910976, n.return = t, n = n.sibling;
    else
      for (n = t.child; n !== null; )
        l |= n.lanes | n.childLanes, a |= n.subtreeFlags, a |= n.flags, n.return = t, n = n.sibling;
    return t.subtreeFlags |= a, t.childLanes = l, e;
  }
  function j1(t, e, l) {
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
        return Ct(e), null;
      case 1:
        return Ct(e), null;
      case 3:
        return l = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), yl(Vt), Ta(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (t === null || t.child === null) && (La(e) ? wl(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Vc())), Ct(e), null;
      case 26:
        var n = e.type, u = e.memoizedState;
        return t === null ? (wl(e), u !== null ? (Ct(e), Ad(e, u)) : (Ct(e), Cs(
          e,
          n,
          null,
          a,
          l
        ))) : u ? u !== t.memoizedState ? (wl(e), Ct(e), Ad(e, u)) : (Ct(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && wl(e), Ct(e), Cs(
          e,
          n,
          t,
          a,
          l
        )), null;
      case 27:
        if (gu(e), l = zl.current, n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && wl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(r(166));
            return Ct(e), e.subtreeFlags &= -33554433, null;
          }
          t = $e.current, La(e) ? sf(e) : (t = F0(n, a, l), e.stateNode = t, wl(e));
        }
        return Ct(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (gu(e), n = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && wl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(r(166));
            return Ct(e), e.subtreeFlags &= -33554433, null;
          }
          if (u = $e.current, La(e))
            sf(e);
          else {
            var i = lu(
              zl.current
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
            u[Wt] = e, u[de] = a;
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
            a && wl(e);
          }
        }
        return Ct(e), e.subtreeFlags &= -33554433, Cs(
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
            throw Error(r(166));
          if (t = zl.current, La(e)) {
            if (t = e.stateNode, l = e.memoizedProps, a = null, n = kt, n !== null)
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            t[Wt] = e, t = !!(t.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || j0(t.nodeValue, l)), t || Dl(e, !0);
          } else
            t = lu(t).createTextNode(
              a
            ), t[Wt] = e, e.stateNode = t;
        }
        return Ct(e), null;
      case 31:
        if (l = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = La(e), l !== null) {
            if (t === null) {
              if (!a) throw Error(r(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(557));
              t[Wt] = e;
            } else
              sa(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Ct(e), t = !1;
          } else
            l = Vc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), t = !0;
          if (!t)
            return e.flags & 256 ? (Te(e), e) : (Te(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(r(558));
        }
        return Ct(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (n = La(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!n) throw Error(r(318));
              if (n = e.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(r(317));
              n[Wt] = e;
            } else
              sa(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Ct(e), n = !1;
          } else
            n = Vc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), n = !0;
          if (!n)
            return e.flags & 256 ? (Te(e), e) : (Te(e), null);
        }
        return Te(e), (e.flags & 128) !== 0 ? (e.lanes = l, e) : (l = a !== null, t = t !== null && t.memoizedState !== null, l && (a = e.child, n = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (n = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== n && (a.flags |= 2048)), l !== t && l && (e.child.flags |= 8192), ri(e, e.updateQueue), Ct(e), null);
      case 4:
        return Ta(), t === null && oo(e.stateNode.containerInfo), e.flags |= 67108864, Ct(e), null;
      case 10:
        return yl(e.type), Ct(e), null;
      case 19:
        if (Pc(e), a = e.memoizedState, a === null) return Ct(e), null;
        if (n = (e.flags & 128) !== 0, u = a.rendering, u === null)
          if (n) Zn(a, !1);
          else {
            if (Bt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (u = $u(t), u !== null) {
                  for (e.flags |= 128, Zn(a, !1), t = u.updateQueue, e.updateQueue = t, ri(e, t), e.subtreeFlags = 0, t = l, l = e.child; l !== null; )
                    lf(l, t), l = l.sibling;
                  return Yn(
                    e,
                    te.current & 1 | 2
                  ), lt && gl(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && xe() > Si && (e.flags |= 128, n = !0, Zn(a, !1), e.lanes = 4194304);
          }
        else {
          if (!n)
            if (t = $u(u), t !== null) {
              if (e.flags |= 128, n = !0, t = t.updateQueue, e.updateQueue = t, ri(e, t), Zn(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !u.alternate && !lt)
                return Ct(e), null;
            } else
              2 * xe() - a.renderingStartTime > Si && l !== 536870912 && (e.flags |= 128, n = !0, Zn(a, !1), e.lanes = 4194304);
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
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = xe(), t.sibling = null, u = te.current, u = n ? u & 1 | 2 : u & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || lt ? Yn(e, u) : (l = u, zt(Pt, e), zt(te, l), ne === null && (ne = e)), lt && gl(e, a.treeForkCount), t;
        }
        return Ct(e), null;
      case 22:
      case 23:
        return Te(e), Wc(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (l & 536870912) !== 0 && (e.flags & 128) === 0 && (Ct(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Ct(e), l = e.updateQueue, l !== null && ri(e, l.retryQueue), l = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (l = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== l && (e.flags |= 2048), t !== null && Ft(ma), null;
      case 24:
        return l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), yl(Vt), Ct(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, Ct(e), null;
    }
    throw Error(r(156, e.tag));
  }
  function A1(t, e) {
    switch (Bc(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return yl(Vt), Ta(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return gu(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (Te(e), e.alternate === null)
            throw Error(r(340));
          sa();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (Te(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(r(340));
          sa();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return Pc(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return Ta(), null;
      case 10:
        return yl(e.type), null;
      case 22:
      case 23:
        return Te(e), Wc(), t !== null && Ft(ma), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return yl(Vt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Od(t, e) {
    switch (Bc(e), e.tag) {
      case 3:
        yl(Vt), Ta();
        break;
      case 26:
      case 27:
      case 5:
        gu(e);
        break;
      case 4:
        Ta();
        break;
      case 31:
        e.memoizedState !== null && Te(e);
        break;
      case 13:
        Te(e);
        break;
      case 19:
        Pc(e);
        break;
      case 10:
        yl(e.type);
        break;
      case 22:
      case 23:
        Te(e), Wc(), t !== null && Ft(ma);
        break;
      case 24:
        yl(Vt);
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
            var u = l.create, i = l.inst;
            a = u(), i.destroy = a;
          }
          l = l.next;
        } while (l !== n);
      }
    } catch (c) {
      xt(e, e.return, c);
    }
  }
  function Gl(t, e, l) {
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
              } catch (S) {
                xt(
                  n,
                  f,
                  S
                );
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (S) {
      xt(e, e.return, S);
    }
  }
  function Md(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        wf(e, l);
      } catch (a) {
        xt(t, t.return, a);
      }
    }
  }
  function Dd(t, e, l) {
    l.props = ba(
      t.type,
      t.memoizedProps
    ), l.state = t.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      xt(t, e, a);
    }
  }
  function Pe(t, e) {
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
            var n = t.stateNode, u = dl(t.memoizedProps, n);
            (n.ref === null || n.ref.name !== u) && (n.ref = Y0(u)), a = n.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var i = new Ae(t);
              h(
                t.child,
                !1,
                xg,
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
      xt(t, e, c);
    }
  }
  function ee(t, e) {
    var l = t.ref, a = t.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          xt(t, e, n);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (n) {
          xt(t, e, n);
        }
      else l.current = null;
  }
  function fi(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var l = 0; l < e.length; l++)
        k0(
          t.stateNode,
          e[l]
        );
  }
  function Rd(t) {
    for (var e = t.return; e !== null && (As(e) && k0(t.stateNode, e.stateNode), !js(e)); )
      e = e.return;
  }
  function Kn(t) {
    for (var e = t.return; e !== null && (As(e) && wg(t.stateNode, e.stateNode), !js(e)); )
      e = e.return;
  }
  function js(t) {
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
      xt(t, t.return, n);
    }
  }
  function Ms(t, e, l) {
    try {
      var a = t.stateNode;
      lg(a, t.type, l, e), a[de] = e;
    } catch (n) {
      xt(t, t.return, n);
    }
  }
  function Ud(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && $l(t.type) || t.tag === 4;
  }
  function Ds(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || Ud(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && $l(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Rs(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(n, e) : (e = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, e.appendChild(n), l = l._reactRootContainer, l != null || e.onclick !== null || (e.onclick = Fe)), fi(t, a), ht = !0;
    else if (n !== 4 && (n === 27 && (fi(t, a), a = null, $l(t.type) && (l = t.stateNode, e = null)), t = t.child, t !== null))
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
  function di(t, e, l, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      n = t.stateNode, e ? l.insertBefore(n, e) : l.appendChild(n), fi(t, a), ht = !0;
    else if (n !== 4 && (n === 27 && (fi(t, a), a = null, $l(t.type) && (l = t.stateNode)), t = t.child, t !== null))
      for (di(
        t,
        e,
        l,
        a
      ), t = t.sibling; t !== null; )
        di(
          t,
          e,
          l,
          a
        ), t = t.sibling;
  }
  function Hd(t) {
    var e = t.stateNode, l = t.memoizedProps;
    try {
      for (var a = t.type, n = e.attributes; n.length; )
        e.removeAttributeNode(n[0]);
      le(e, a, l), e[Wt] = t, e[de] = l;
    } catch (u) {
      xt(t, t.return, u);
    }
  }
  var mi = !1, ze = null;
  function Bd(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (mi = !0);
  }
  var tl = null;
  function qd() {
    var t = tl;
    return tl = null, t;
  }
  var he = 0;
  function $a(t, e, l, a, n) {
    return he = 0, Vd(
      t.child,
      e,
      l,
      a,
      n
    );
  }
  function Vd(t, e, l, a, n) {
    for (var u = !1; t !== null; ) {
      if (t.tag === 5) {
        var i = t.stateNode;
        if (a !== null) {
          var c = bo(i);
          a.push(c), c.view && (u = !0);
        } else
          u || bo(i).view && (u = !0);
        mi = !0, q0(
          i,
          he === 0 ? e : e + "_" + he,
          l
        ), he++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && n || Vd(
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
  function el(t, e) {
    for (; t !== null; )
      t.tag === 5 ? V0(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || el(
        t.child,
        e
      )), t = t.sibling;
  }
  function hi(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (hi(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(r(544));
          var l = e.name;
          e = ml(e.default, e.share), e !== "none" && ($a(
            t,
            l,
            e,
            null,
            !1
          ) || el(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function Us(t, e) {
    if (t.tag === 30) {
      var l = t.stateNode, a = t.memoizedProps, n = dl(a, l), u = ml(
        a.default,
        l.paired ? a.share : a.enter
      );
      u !== "none" ? $a(t, n, u, null, !1) ? (hi(t), l.paired || e || an(t, a.onEnter)) : el(t.child, !1) : hi(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Us(t, e), t = t.sibling;
    else hi(t);
  }
  function Hs(t) {
    if (ze !== null && ze.size !== 0) {
      var e = ze;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var l = t.memoizedProps, a = l.name;
              if (a != null && a !== "auto") {
                var n = e.get(a);
                if (n !== void 0) {
                  var u = ml(
                    l.default,
                    l.share
                  );
                  if (u !== "none" && ($a(
                    t,
                    a,
                    u,
                    null,
                    !1
                  ) ? (u = t.stateNode, n.paired = u, u.paired = n, an(t, l.onShare)) : el(t.child, !1)), e.delete(a), e.size === 0) break;
                }
              }
            }
            Hs(t);
          }
          t = t.sibling;
        }
    }
  }
  function Bs(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, l = dl(e, t.stateNode), a = ze !== null ? ze.get(l) : void 0, n = ml(
        e.default,
        a !== void 0 ? e.share : e.exit
      );
      n !== "none" && ($a(t, l, n, null, !1) ? a !== void 0 ? (n = t.stateNode, a.paired = n, n.paired = a, ze.delete(l), an(t, e.onShare)) : an(t, e.onExit) : el(t.child, !1)), ze !== null && Hs(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Bs(t), t = t.sibling;
    else
      ze !== null && Hs(t);
  }
  function Yd(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, l = dl(e, t.stateNode);
        e = ml(e.default, e.update), t.flags &= -5, e !== "none" && $a(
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
            e.paired !== null && (e.paired = null, el(t.child, !1));
          }
          qs(t);
        }
        t = t.sibling;
      }
  }
  function gi(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, el(t.child, !1), qs(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        gi(t), t = t.sibling;
    else qs(t);
  }
  function Ld(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? el(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && Ld(t), t = t.sibling;
  }
  function Vs(t, e, l, a, n, u, i) {
    for (var c = !1; e !== null; ) {
      if (e.tag === 5) {
        var f = e.stateNode;
        if (u !== null && he < u.length) {
          var p = u[he], S = bo(f);
          (p.view || S.view) && (c = !0);
          var T;
          if (T = (t.flags & 4) === 0)
            if (S.clip) T = !0;
            else {
              T = p.rect;
              var y = S.rect;
              T = T.y !== y.y || T.x !== y.x || T.height !== y.height || T.width !== y.width;
            }
          T && (t.flags |= 4), S.abs ? S = !p.abs : (p = p.rect, S = S.rect, S = p.height !== S.height || p.width !== S.width), S && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && q0(
          f,
          he === 0 ? l : l + "_" + he,
          n
        ), c && (t.flags & 4) !== 0 || (tl === null && (tl = []), tl.push(
          f,
          he === 0 ? a : a + "_" + he,
          e.memoizedProps
        )), he++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && i ? t.flags |= e.flags & 32 : Vs(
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
  function Gd(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, a = t.stateNode, n = dl(l, a), u = ml(l.default, l.update), i;
        i = t.memoizedState, t.memoizedState = null, a = t;
        var c = t.child;
        he = 0, n = Vs(
          a,
          c,
          n,
          n,
          u,
          i,
          !1
        ), (t.flags & 4) !== 0 && n && an(t, l.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && Gd(t);
      t = t.sibling;
    }
  }
  var Kt = !1, yt = !1, ll = !1, Ys = !1, Xd = typeof WeakSet == "function" ? WeakSet : Set, Jt = null, al = !1, Jn = !1, vi = !1, Ls = !1;
  function O1(t, e, l) {
    if (t = t.containerInfo, mo = hn, t = kr(t), Ec(t)) {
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
            var c = 0, f = -1, p = -1, S = 0, T = 0, y = t, w = null;
            e: for (; ; ) {
              for (var U; y !== a || u !== 0 && y.nodeType !== 3 || (f = c + u), y !== i || n !== 0 && y.nodeType !== 3 || (p = c + n), y.nodeType === 3 && (c += y.nodeValue.length), (U = y.firstChild) !== null; )
                w = y, y = U;
              for (; ; ) {
                if (y === t) break e;
                if (w === a && ++S === u && (f = c), w === i && ++T === n && (p = c), (U = y.nextSibling) !== null) break;
                y = w, w = y.parentNode;
              }
              y = U;
            }
            a = f === -1 || p === -1 ? null : { start: f, end: p };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (ho = { focusedElem: t, selectionRange: a }, hn = !1, l = (l & 335544064) === l, Jt = e, e = l ? 9270 : 1024; Jt !== null; ) {
      if (t = Jt, l && (a = t.deletions, a !== null))
        for (u = 0; u < a.length; u++)
          l && Bs(a[u]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        l && Bd(t), yi(l);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && Bs(a), yi(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && Bd(t), yi(l);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & e) !== 0 && a !== null ? (a.return = t, Jt = a) : (l && Yd(t), yi(l));
      }
    }
    ze = null;
  }
  function yi(t) {
    for (; Jt !== null; ) {
      var e = Jt, l = t, a = e.alternate, n = e.flags;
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
              var i = ba(
                e.type,
                n
              );
              l = u.getSnapshotBeforeUpdate(
                i,
                a
              ), u.__reactInternalSnapshotBeforeUpdate = l;
            } catch (c) {
              xt(e, e.return, c);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (a = e.stateNode.containerInfo, l = a.nodeType, l === 9)
              wo(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  wo(a);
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
          ), n = e.memoizedProps, n = ml(n.default, n.update), n !== "none" && $a(
            a,
            l,
            n,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((n & 1024) !== 0) throw Error(r(163));
      }
      if (a = e.sibling, a !== null) {
        a.return = e.return, Jt = a;
        break;
      }
      Jt = e.return;
    }
  }
  function Qd(t, e, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        nl(t, l), a & 4 && kn(5, l);
        break;
      case 1:
        if (nl(t, l), a & 4)
          if (t = l.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (i) {
              xt(l, l.return, i);
            }
          else {
            var n = ba(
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
              xt(
                l,
                l.return,
                i
              );
            }
          }
        a & 64 && Md(l), a & 512 && Pe(l, l.return);
        break;
      case 3:
        if (nl(t, l), a & 64 && (t = l.updateQueue, t !== null)) {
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
          } catch (i) {
            xt(l, l.return, i);
          }
        }
        break;
      case 27:
        e === null && a & 4 && Hd(l);
      case 26:
      case 5:
        nl(t, l), e === null && a & 4 && Os(l), a & 512 && Pe(l, l.return);
        break;
      case 12:
        nl(t, l);
        break;
      case 31:
        nl(t, l), a & 4 && Jd(t, l);
        break;
      case 13:
        nl(t, l), a & 4 && $d(t, l), a & 64 && (t = l.memoizedState, t !== null && (t = t.dehydrated, t !== null && (l = X1.bind(
          null,
          l
        ), Ng(t, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || Kt, !a) {
          var u = e !== null && e.memoizedState !== null || yt;
          e = Kt, n = yt, Kt = a, (yt = u) && !n ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), Ze(
            t,
            l,
            a
          )) : nl(t, l), Kt = e, yt = n;
        }
        break;
      case 30:
        nl(t, l), a & 512 && Pe(l, l.return);
        break;
      case 7:
        a & 512 && Pe(l, l.return);
      default:
        nl(t, l);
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
            var n = t.stateNode, u = t.memoizedProps.style, i = u != null && u.hasOwnProperty("display") ? u.display : null;
            n.style.display = i == null || typeof i == "boolean" ? "" : ("" + i).trim();
          }
        } catch (f) {
          xt(t, t.return, f);
        }
        Xs(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, ht = !0;
        } catch (f) {
          xt(t, t.return, f);
        }
        break;
      case 18:
        try {
          var c = t.stateNode;
          e ? B0(c, !0) : B0(t.stateNode, !1);
        } catch (f) {
          xt(t, t.return, f);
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
  function Xs(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var l = t, a = e;
          switch (l.tag) {
            case 4:
              Zd(l, a);
              break t;
            case 22:
              l.memoizedState === null && Xs(l, a);
              break t;
            default:
              Xs(l, a);
          }
        }
        t = t.sibling;
      }
  }
  function kd(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, kd(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Su(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Ot = null, ge = !1;
  function Xe(t, e, l) {
    for (l = l.child; l !== null; )
      Kd(t, e, l), l = l.sibling;
  }
  function Kd(t, e, l) {
    if (we && typeof we.onCommitFiberUnmount == "function")
      try {
        we.onCommitFiberUnmount(yn, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        yt || ee(l, e), Xe(
          t,
          e,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !yt && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        yt || ee(l, e), Kn(l);
        var a = Ot, n = ge;
        $l(l.type) && (Ot = l.stateNode, ge = !1), Xe(
          t,
          e,
          l
        ), W0(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Ot = a, ge = n;
        break;
      case 5:
        yt || ee(l, e), Kn(l);
      case 6:
        if (l.tag === 6 && Kn(l), a = Ot, n = ge, Ot = null, Xe(
          t,
          e,
          l
        ), Ot = a, ge = n, Ot !== null)
          if (ge)
            try {
              (Ot.nodeType === 9 ? Ot.body : Ot.nodeName === "HTML" ? Ot.ownerDocument.body : Ot).removeChild(l.stateNode), ht = !0;
            } catch (u) {
              xt(
                l,
                e,
                u
              );
            }
          else
            try {
              Ot.removeChild(l.stateNode), ht = !0;
            } catch (u) {
              xt(
                l,
                e,
                u
              );
            }
        break;
      case 18:
        Ot !== null && (ge ? (t = Ot, H0(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          l.stateNode
        ), gn(t)) : H0(Ot, l.stateNode));
        break;
      case 4:
        a = Ot, n = ge, Ot = l.stateNode.containerInfo, ge = !0, Xe(
          t,
          e,
          l
        ), Ot = a, ge = n;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Gl(2, l, e), yt || Gl(4, l, e), Xe(
          t,
          e,
          l
        );
        break;
      case 1:
        yt || (ee(l, e), a = l.stateNode, typeof a.componentWillUnmount == "function" && Dd(
          l,
          e,
          a
        )), Xe(
          t,
          e,
          l
        );
        break;
      case 21:
        Xe(
          t,
          e,
          l
        );
        break;
      case 22:
        yt = (a = yt) || l.memoizedState !== null, Xe(
          t,
          e,
          l
        ), yt = a;
        break;
      case 30:
        ee(l, e), Xe(
          t,
          e,
          l
        );
        break;
      case 7:
        yt || ee(l, e), Xe(
          t,
          e,
          l
        );
        break;
      default:
        Xe(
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
        gn(t);
      } catch (l) {
        xt(e, e.return, l);
      }
    }
  }
  function $d(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        gn(t);
      } catch (l) {
        xt(e, e.return, l);
      }
  }
  function M1(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new Xd()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new Xd()), e;
      default:
        throw Error(r(435, t.tag));
    }
  }
  function bi(t, e) {
    var l = M1(t);
    e.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var n = Q1.bind(null, t, a);
        a.then(n, n);
      }
    });
  }
  function ce(t, e, l) {
    var a = e.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var u = a[n], i = t, c = e, f = c;
        t: for (; f !== null; ) {
          switch (f.tag) {
            case 27:
              if ($l(f.type)) {
                Ot = f.stateNode, ge = !1;
                break t;
              }
              break;
            case 5:
              Ot = f.stateNode, ge = !1;
              break t;
            case 3:
            case 4:
              Ot = f.stateNode.containerInfo, ge = !0;
              break t;
          }
          f = f.return;
        }
        if (Ot === null) throw Error(r(160));
        Kd(i, c, u), Ot = null, ge = !1, i = u.alternate, i !== null && (i.return = null), u.return = null;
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
          for (var u = 0; u < a.length; u++) {
            var i = a[u];
            i.ref.impl = i.nextImpl;
          }
        ce(e, t, l), se(t), n & 4 && (Gl(3, t, t.return), kn(3, t), Gl(5, t, t.return));
        break;
      case 1:
        ce(e, t, l), se(t), n & 512 && (yt || a === null || ee(a, a.return)), n & 64 && Kt && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (l = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = l === null ? e : l.concat(e))));
        break;
      case 26:
        if (u = Qe, ce(e, t, l), se(t), n & 512 && (yt || a === null || ee(a, a.return)), n & 4)
          if (n = a !== null ? a.memoizedState : null, l = t.memoizedState, a === null)
            if (l === null)
              if (t.stateNode === null)
                if (Kt)
                  t.stateNode = D0(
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
                        a = n.getElementsByTagName("title")[0], (!a || a[xn] || a[Wt] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = n.createElement(e), n.head.insertBefore(
                          a,
                          n.querySelector("head > title")
                        )), le(a, e, l), a[Wt] = t, Zt(a), e = a;
                        break t;
                      case "link":
                        if (u = am(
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
                        if (u = am(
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
                        throw Error(r(468, e));
                    }
                    a[Wt] = t, Zt(a), e = a;
                  }
                  t.stateNode = e;
                }
              else
                Kt || Co(u, t.type, t.stateNode);
            else
              t.stateNode = lm(
                u,
                l,
                t.memoizedProps
              );
          else
            n !== l ? (n === null ? (e = a.stateNode, e === null || yt || e.parentNode.removeChild(e)) : n.count--, l === null ? Kt || Co(u, t.type, t.stateNode) : lm(u, l, t.memoizedProps)) : l === null && t.stateNode !== null && Ms(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        ce(e, t, l), se(t), n & 512 && (yt || a === null || ee(a, a.return)), a !== null && n & 4 && Ms(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (u = ll, ll = !1, ce(e, t, l), ll = u, se(t), n & 512 && (yt || a === null || ee(a, a.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Oa(e, ""), ht = !0;
          } catch (S) {
            xt(t, t.return, S);
          }
        }
        n & 4 && t.stateNode != null && (e = t.memoizedProps, Ms(
          t,
          e,
          a !== null ? a.memoizedProps : e
        )), n & 1024 && (Ys = !0);
        break;
      case 6:
        if (ce(e, t, l), se(t), n & 4) {
          if (t.stateNode === null)
            throw Error(r(162));
          e = t.memoizedProps, l = t.stateNode;
          try {
            l.nodeValue = e, ht = !0;
          } catch (S) {
            xt(t, t.return, S);
          }
        }
        break;
      case 3:
        if (ht = !1, Di = null, u = Qe, Qe = au(e.containerInfo), ce(e, t, l), Qe = u, se(t), n & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            gn(e.containerInfo);
          } catch (S) {
            xt(t, t.return, S);
          }
        Ys && (Ys = !1, Wd(t)), ht = !1;
        break;
      case 4:
        n = ll, ll = Kt, a = vr(), u = Qe, Qe = au(
          t.stateNode.containerInfo
        ), ce(e, t, l), se(t), Qe = u, ht && Jn && (vi = !0), ht = a, ll = n;
        break;
      case 12:
        ce(e, t, l), se(t);
        break;
      case 31:
        ce(e, t, l), se(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, bi(t, e)));
        break;
      case 13:
        ce(e, t, l), se(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (wi = xe()), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, bi(t, e)));
        break;
      case 22:
        u = t.memoizedState !== null, i = a !== null && a.memoizedState !== null;
        var c = Kt, f = yt, p = ll;
        Kt = c || u, ll = p || u, yt = f || i, ce(e, t, l), yt = f, ll = p, Kt = c, se(t), n & 8192 && (e = t.stateNode, e._visibility = u ? e._visibility & -2 : e._visibility | 1, !u || a === null || i || Kt || yt || (e = i || yt, l = Kt, a = yt, Kt = u || Kt, yt = e, Xl(t, 2), Kt = l, yt = a), !u && ll || Gs(t, u)), n & 4 && (e = t.updateQueue, e !== null && (l = e.retryQueue, l !== null && (e.retryQueue = null, bi(t, l))));
        break;
      case 19:
        ce(e, t, l), se(t), n & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, bi(t, e)));
        break;
      case 30:
        n & 512 && (yt || a === null || ee(a, a.return)), n = vr(), u = Jn, i = (l & 335544064) === l, c = t.memoizedProps, Jn = i && ml(
          c.default,
          c.update
        ) !== "none", ce(e, t, l), se(t), i && a !== null && ht && (t.flags |= 4), Jn = u, ht = n;
        break;
      case 21:
        break;
      case 7:
        n & 512 && (yt || a === null || ee(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        ce(e, t, l), se(t);
    }
  }
  function se(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, a = t.return; a !== null; ) {
          if (Ud(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = t.return; n !== null; ) {
          if (As(n)) {
            var u = n.stateNode;
            a === null ? a = [u] : a.push(u);
          }
          if (js(n)) break;
          n = n.return;
        }
        var i = a;
        if (l == null) throw Error(r(160));
        switch (l.tag) {
          case 27:
            var c = l.stateNode, f = Ds(t);
            di(
              t,
              f,
              c,
              i
            );
            break;
          case 5:
            var p = l.stateNode;
            l.flags & 32 && (Oa(p, ""), l.flags &= -33);
            var S = Ds(t);
            di(
              t,
              S,
              p,
              i
            );
            break;
          case 3:
          case 4:
            var T = l.stateNode.containerInfo, y = Ds(t);
            Rs(
              t,
              y,
              T,
              i
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (w) {
        xt(t, t.return, w);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function Wd(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        Wd(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, hn = !0, e.reset(), hn = !1), t = t.sibling;
      }
  }
  function Fa(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        Id(e, t), e = e.sibling;
    else Gd(e);
  }
  function Id(t, e) {
    var l = t.alternate;
    if (l === null) Us(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (Ls = al = !1, qd(), Fa(e, t), !al && !vi) {
            if (t = tl, t !== null)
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
          tl = null;
          break;
        case 5:
          Fa(e, t);
          break;
        case 4:
          a = al, al = !1, Fa(e, t), al && (vi = !0), al = a;
          break;
        case 22:
          t.memoizedState === null && (l.memoizedState !== null ? Us(t, !1) : Fa(e, t));
          break;
        case 30:
          a = al, n = qd(), al = !1, Fa(e, t), al && (t.flags |= 4);
          var u = t.memoizedProps, i = t.stateNode;
          e = dl(u, i), i = dl(l.memoizedProps, i);
          var c = ml(u.default, u.update);
          c === "none" ? e = !1 : (u = l.memoizedState, l.memoizedState = null, l = t.child, he = 0, e = Vs(
            t,
            l,
            e,
            i,
            c,
            u,
            !0
          ), he !== (u === null ? 0 : u.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (an(
            t,
            t.memoizedProps.onUpdate
          ), tl = n) : n !== null && (n.push.apply(n, tl), tl = n), al = (t.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Fa(e, t);
      }
  }
  function nl(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        Qd(t, e.alternate, e), e = e.sibling;
  }
  function Xl(t, e) {
    for (t = t.child; t !== null; ) {
      var l = t, a = e;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Gl(4, l, l.return), Xl(
            l,
            a
          );
          break;
        case 1:
          ee(l, l.return);
          var n = l.stateNode;
          typeof n.componentWillUnmount == "function" && Dd(
            l,
            l.return,
            n
          ), Xl(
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
          ee(l, l.return), l.tag !== 5 && l.tag !== 27 || Kn(l), Xl(
            l,
            a
          );
          break;
        case 6:
          Kn(l);
          break;
        case 26:
          ee(l, l.return), n = l.stateNode, l.memoizedState !== null || n === null || yt || n.parentNode.removeChild(n), Xl(
            l,
            a
          );
          break;
        case 22:
          l.memoizedState === null && Xl(
            l,
            a
          );
          break;
        case 30:
          ee(l, l.return), Xl(
            l,
            a
          );
          break;
        case 7:
          ee(l, l.return);
        default:
          Xl(
            l,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Ze(t, e, l) {
    for (l = (e.subtreeFlags & 8772) !== 0 ? l : l & -2, e = e.child; e !== null; ) {
      var a = e.alternate, n = t, u = e, i = u.flags, c = (l & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Ze(
            n,
            u,
            l
          ), kn(4, u);
          break;
        case 1:
          if (Ze(
            n,
            u,
            l
          ), a = u, n = a.stateNode, typeof n.componentDidMount == "function")
            try {
              n.componentDidMount();
            } catch (S) {
              xt(a, a.return, S);
            }
          if (a = u, n = a.updateQueue, n !== null) {
            var f = a.stateNode;
            try {
              var p = n.shared.hiddenCallbacks;
              if (p !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < p.length; n++)
                  xf(p[n], f);
            } catch (S) {
              xt(a, a.return, S);
            }
          }
          c && i & 64 && Md(u), Pe(u, u.return);
          break;
        case 27:
          (l & 2) !== 0 && Hd(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || Rd(u), Ze(
            n,
            u,
            l
          ), c && a === null && i & 4 && Os(u), Pe(u, u.return);
          break;
        case 6:
          Rd(u);
          break;
        case 26:
          f = u.stateNode, u.memoizedState !== null || f === null || Kt || Co(
            au(f.ownerDocument),
            u.type,
            f
          ), Ze(
            n,
            u,
            l
          ), c && a === null && i & 4 && Os(u), Pe(u, u.return);
          break;
        case 12:
          Ze(
            n,
            u,
            l
          );
          break;
        case 31:
          Ze(
            n,
            u,
            l
          ), c && i & 4 && Jd(n, u);
          break;
        case 13:
          Ze(
            n,
            u,
            l
          ), c && i & 4 && $d(n, u);
          break;
        case 22:
          u.memoizedState === null && Ze(
            n,
            u,
            l
          ), Pe(u, u.return);
          break;
        case 30:
          Ze(
            n,
            u,
            l
          ), Pe(u, u.return);
          break;
        case 7:
          Pe(u, u.return);
        default:
          Ze(
            n,
            u,
            l
          );
      }
      e = e.sibling;
    }
  }
  function Qs(t, e) {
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
    n && e.alternate === null && e.return !== null && e.return.alternate !== null && gi(e);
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
        ), u & 2048 && kn(9, e);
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
        ), n && Ls && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), u & 2048 && (u = null, e.alternate !== null && (u = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== u && (e.refCount++, u != null && Dn(u)));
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
            xt(e, e.return, p);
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
        i = e.stateNode, c = e.alternate, e.memoizedState !== null ? (n && c !== null && c.memoizedState === null && gi(c), i._visibility & 2 ? qe(
          t,
          e,
          l,
          a
        ) : $n(
          t,
          e
        )) : (n && c !== null && c.memoizedState !== null && gi(e), i._visibility & 2 ? qe(
          t,
          e,
          l,
          a
        ) : (i._visibility |= 2, Wa(
          t,
          e,
          l,
          a,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && Qs(c, e);
        break;
      case 24:
        qe(
          t,
          e,
          l,
          a
        ), u & 2048 && Zs(e.alternate, e);
        break;
      case 30:
        n && (u = e.alternate, u !== null && (el(u.child, !0), el(e.child, !0))), qe(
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
  function Wa(t, e, l, a, n) {
    for (n = n && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var u = t, i = e, c = l, f = a, p = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Wa(
            u,
            i,
            c,
            f,
            n
          ), kn(8, i);
          break;
        case 23:
          break;
        case 22:
          var S = i.stateNode;
          i.memoizedState !== null ? S._visibility & 2 ? Wa(
            u,
            i,
            c,
            f,
            n
          ) : $n(
            u,
            i
          ) : (S._visibility |= 2, Wa(
            u,
            i,
            c,
            f,
            n
          )), n && p & 2048 && Qs(
            i.alternate,
            i
          );
          break;
        case 24:
          Wa(
            u,
            i,
            c,
            f,
            n
          ), n && p & 2048 && Zs(i.alternate, i);
          break;
        default:
          Wa(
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
  function $n(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t, a = e, n = a.flags;
        switch (a.tag) {
          case 22:
            $n(l, a), n & 2048 && Qs(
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
  var pa = 8192;
  function xa(t, e, l) {
    if (t.subtreeFlags & pa)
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
        xa(
          t,
          e,
          l
        ), t.flags & pa && (t.memoizedState !== null ? qg(
          l,
          Qe,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && cm(l, t)));
        break;
      case 5:
        xa(
          t,
          e,
          l
        ), t.flags & pa && (t = t.stateNode, (e & 335544128) === e && cm(l, t));
        break;
      case 3:
      case 4:
        var a = Qe;
        Qe = au(t.stateNode.containerInfo), xa(
          t,
          e,
          l
        ), Qe = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = pa, pa = 16777216, xa(
          t,
          e,
          l
        ), pa = a) : xa(
          t,
          e,
          l
        ));
        break;
      case 30:
        if ((t.flags & pa) !== 0 && (a = t.memoizedProps.name, a != null && a !== "auto")) {
          var n = t.stateNode;
          n.paired = null, ze === null && (ze = /* @__PURE__ */ new Map()), ze.set(a, n);
        }
        xa(
          t,
          e,
          l
        );
        break;
      default:
        xa(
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
          Jt = a, a0(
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
        Fn(t), t.flags & 2048 && Gl(9, t, t.return);
        break;
      case 3:
        Fn(t);
        break;
      case 12:
        Fn(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, pi(t)) : Fn(t);
        break;
      default:
        Fn(t);
    }
  }
  function pi(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          Jt = a, a0(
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
          Gl(8, e, e.return), pi(e);
          break;
        case 22:
          l = e.stateNode, l._visibility & 2 && (l._visibility &= -3, pi(e));
          break;
        default:
          pi(e);
      }
      t = t.sibling;
    }
  }
  function a0(t, e) {
    for (; Jt !== null; ) {
      var l = Jt;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Gl(8, l, e);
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
      if (a = l.child, a !== null) a.return = l, Jt = a;
      else
        t: for (l = t; Jt !== null; ) {
          a = Jt;
          var n = a.sibling, u = a.return;
          if (kd(a), a === l) {
            Jt = null;
            break t;
          }
          if (n !== null) {
            n.return = u, Jt = n;
            break t;
          }
          Jt = u;
        }
    }
  }
  var D1 = {
    getCacheForType: function(t) {
      var e = It(Vt), l = e.data.get(t);
      return l === void 0 && (l = t(), e.data.set(t, l)), l;
    },
    cacheSignal: function() {
      return It(Vt).controller.signal;
    }
  }, R1 = typeof WeakMap == "function" ? WeakMap : Map, vt = 0, Tt = null, nt = null, it = 0, pt = 0, Ee = null, Ql = !1, Ia = !1, ks = !1, Sl = 0, Bt = 0, Zl = 0, wa = 0, xi = 0, Ce = 0, Pa = 0, Wn = null, ve = null, Ks = !1, wi = 0, n0 = 0, Si = 1 / 0, _i = null, kl = null, Ut = 0, ke = null, Sa = null, ul = 0, Js = 0, $s = null, u0 = null, tn = null, en = null, ln = null, In = 0, Ni = null;
  function je() {
    return (vt & 2) !== 0 && it !== 0 ? it & -it : Y.T !== null ? uo() : cr();
  }
  function i0() {
    if (Ce === 0)
      if ((it & 536870912) === 0 || lt) {
        var t = bu;
        bu <<= 1, (bu & 3932160) === 0 && (bu = 262144), Ce = t;
      } else Ce = 536870912;
    return t = Pt.current, t !== null && (t.flags |= 32), Ce;
  }
  function an(t, e) {
    if (e != null) {
      var l = t.stateNode, a = l.ref;
      a === null && (a = l.ref = Y0(
        dl(t.memoizedProps, l)
      )), en === null && (en = []), en.push(e.bind(null, a));
    }
  }
  function ye(t, e, l) {
    (t === Tt && (pt === 2 || pt === 9) || t.cancelPendingCommit !== null) && (nn(t, 0), Kl(
      t,
      it,
      Ce,
      !1
    )), pn(t, l), ((vt & 2) === 0 || t !== Tt) && (t === Tt && ((vt & 2) === 0 && (wa |= l), Bt === 4 && Kl(
      t,
      it,
      Ce,
      !1
    )), il(t));
  }
  function c0(t, e, l) {
    if ((vt & 6) !== 0) throw Error(r(327));
    var a = !l && (e & 127) === 0 && (e & t.expiredLanes) === 0 || bn(t, e), n = a ? B1(t, e) : Ws(t, e, !0), u = a;
    do {
      if (n === 0) {
        Ia && !a && Kl(t, e, 0, !1);
        break;
      } else {
        if (l = t.current.alternate, u && !U1(l)) {
          n = Ws(t, e, !1), u = !1;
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
              n = Wn;
              var f = c.current.memoizedState.isDehydrated;
              if (f && (nn(c, i).flags |= 256), i = Ws(
                c,
                i,
                !1
              ), i !== 2 && i !== 6) {
                if (ks && !f) {
                  c.errorRecoveryDisabledLanes |= u, wa |= u, n = 4;
                  break t;
                }
                u = ve, ve = n, u !== null && (ve === null ? ve = u : ve.push.apply(
                  ve,
                  u
                ));
              }
              n = i;
            }
            if (u = !1, n !== 2) continue;
          }
        }
        if (n === 1) {
          nn(t, 0), Kl(t, e, 0, !0);
          break;
        }
        t: {
          switch (a = t, u = n, u) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              Kl(
                a,
                e,
                Ce,
                !Ql
              );
              break t;
            case 2:
              ve = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((e & 62914560) === e && (n = wi + 300 - xe(), 10 < n)) {
            if (Kl(
              a,
              e,
              Ce,
              !Ql
            ), xu(a, 0, !0) !== 0) break t;
            ul = e, a.timeoutHandle = yo(
              s0.bind(
                null,
                a,
                l,
                ve,
                _i,
                Ks,
                e,
                Ce,
                wa,
                Pa,
                Ql,
                u,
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
            ve,
            _i,
            Ks,
            e,
            Ce,
            wa,
            Pa,
            Ql,
            u,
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
  function s0(t, e, l, a, n, u, i, c, f, p, S, T, y, w) {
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
      unsuspend: Fe
    }, ze = null, t0(
      e,
      u,
      T
    ), q && (U = T, q = t.containerInfo, q = (q.nodeType === 9 ? q : q.ownerDocument).__reactViewTransition, q != null && (U.count++, U.waitingForViewTransition = !0, U = iu.bind(U), q.finished.then(U, U))), U = (u & 62914560) === u ? wi - xe() : (u & 4194048) === u ? n0 - xe() : 0, U = Vg(
      T,
      U
    ), U !== null)) {
      ul = u, t.cancelPendingCommit = U(
        v0.bind(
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
          S,
          T,
          null,
          y,
          w
        )
      ), Kl(t, u, i, !p);
      return;
    }
    v0(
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
      S,
      T
    );
  }
  function U1(t) {
    for (var e = t; ; ) {
      var l = e.tag;
      if ((l === 0 || l === 11 || l === 15) && e.flags & 16384 && (l = e.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var n = l[a], u = n.getSnapshot;
          n = n.value;
          try {
            if (!Ne(u(), n)) return !1;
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
  function Kl(t, e, l, a) {
    e = lr(t, e), e &= ~xi, e &= ~wa, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var n = e; 0 < n; ) {
      var u = 31 - Se(n), i = 1 << u;
      a[u] = -1, n &= ~i;
    }
    l !== 0 && nr(t, l, e);
  }
  function Ti() {
    return (vt & 6) === 0 ? (Pn(0), !1) : !0;
  }
  function Fs() {
    if (nt !== null) {
      if (pt === 0)
        var t = nt.return;
      else
        t = nt, vl = oa = null, ns(t), Qa = null, Hn = 0, t = nt;
      for (; t !== null; )
        Od(t.alternate, t), t = t.return;
      nt = null;
    }
  }
  function nn(t, e) {
    var l = t.timeoutHandle;
    return l !== -1 && (t.timeoutHandle = -1, ug(l)), l = t.cancelPendingCommit, l !== null && (t.cancelPendingCommit = null, l()), ul = 0, Fs(), Tt = t, nt = l = hl(t.current, null), it = e, pt = 0, Ee = null, Ql = !1, Ia = bn(t, e), ks = !1, Pa = Ce = xi = wa = Zl = Bt = 0, ve = Wn = null, Ks = !1, Sl = lr(t, e), Du(), l;
  }
  function o0(t, e) {
    tt = null, Y.H = ni, e === Xa || e === Qu ? (e = vf(), pt = 3) : e === Zc ? (e = vf(), pt = 4) : pt = e === ps ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, Ee = e, nt === null && (Bt = 1, ui(
      t,
      Re(e, t.current)
    ));
  }
  function r0() {
    var t = Pt.current;
    return t === null ? !0 : (it & 4194048) === it ? ne === null : (it & 62914560) === it || (it & 536870912) !== 0 ? t === ne : !1;
  }
  function f0() {
    var t = Y.H;
    return Y.H = ni, t === null ? ni : t;
  }
  function d0() {
    var t = Y.A;
    return Y.A = D1, t;
  }
  function zi() {
    Bt = 4, Ql || (it & 4194048) !== it && Pt.current !== null || (Ia = !0), (Zl & 134217727) === 0 && (wa & 134217727) === 0 || Tt === null || Kl(
      Tt,
      it,
      Ce,
      !1
    );
  }
  function Ws(t, e, l) {
    var a = vt;
    vt |= 2;
    var n = f0(), u = d0();
    (Tt !== t || it !== e) && (_i = null, nn(t, e)), e = !1;
    var i = Bt;
    t: do
      try {
        if (pt !== 0 && nt !== null) {
          var c = nt, f = Ee;
          switch (pt) {
            case 8:
              Fs(), i = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              Pt.current === null && (e = !0);
              var p = pt;
              if (pt = 0, Ee = null, un(t, c, f, p), l && Ia) {
                i = 0;
                break t;
              }
              break;
            default:
              p = pt, pt = 0, Ee = null, un(t, c, f, p);
          }
        }
        H1(), i = Bt;
        break;
      } catch (S) {
        o0(t, S);
      }
    while (!0);
    return e && t.shellSuspendCounter++, vl = oa = null, vt = a, Y.H = n, Y.A = u, nt === null && (Tt = null, it = 0, Du()), i;
  }
  function H1() {
    for (; nt !== null; ) m0(nt);
  }
  function B1(t, e) {
    var l = vt;
    vt |= 2;
    var a = f0(), n = d0();
    Tt !== t || it !== e ? (_i = null, Si = xe() + 500, nn(t, e)) : Ia = bn(
      t,
      e
    );
    t: do
      try {
        if (pt !== 0 && nt !== null) {
          e = nt;
          var u = Ee;
          e: switch (pt) {
            case 1:
              pt = 0, Ee = null, un(t, e, u, 1);
              break;
            case 2:
            case 9:
              if (hf(u)) {
                pt = 0, Ee = null, h0(e);
                break;
              }
              e = function() {
                pt !== 2 && pt !== 9 || Tt !== t || (pt = 7), il(t);
              }, u.then(e, e);
              break t;
            case 3:
              pt = 7;
              break t;
            case 4:
              pt = 5;
              break t;
            case 7:
              hf(u) ? (pt = 0, Ee = null, h0(e)) : (pt = 0, Ee = null, un(t, e, u, 7));
              break;
            case 5:
              var i = null;
              switch (nt.tag) {
                case 26:
                  i = nt.memoizedState;
                case 5:
                case 27:
                  var c = nt;
                  if (i ? um(i) : c.stateNode.complete) {
                    pt = 0, Ee = null;
                    var f = c.sibling;
                    if (f !== null) nt = f;
                    else {
                      var p = c.return;
                      p !== null ? (nt = p, Ei(p)) : nt = null;
                    }
                    break e;
                  }
              }
              pt = 0, Ee = null, un(t, e, u, 5);
              break;
            case 6:
              pt = 0, Ee = null, un(t, e, u, 6);
              break;
            case 8:
              Fs(), Bt = 6;
              break t;
            default:
              throw Error(r(462));
          }
        }
        q1();
        break;
      } catch (S) {
        o0(t, S);
      }
    while (!0);
    return vl = oa = null, Y.H = a, Y.A = n, vt = l, nt !== null ? 0 : (Tt = null, it = 0, Du(), Bt);
  }
  function q1() {
    for (; nt !== null && !eh(); )
      m0(nt);
  }
  function m0(t) {
    var e = jd(t.alternate, t, Sl);
    t.memoizedProps = t.pendingProps, e === null ? Ei(t) : nt = e;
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
          it
        );
        break;
      case 11:
        e = Sd(
          l,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          it
        );
        break;
      case 5:
        ns(e);
        var a = e;
        a === kt && (lt ? (Vu(a), a.tag === 5 && a.stateNode != null && (Et = a.stateNode)) : (Vu(a), lt = !0));
      default:
        Od(l, e), e = nt = lf(e, Sl), e = jd(l, e, Sl);
    }
    t.memoizedProps = t.pendingProps, e === null ? Ei(t) : nt = e;
  }
  function un(t, e, l, a) {
    vl = oa = null, ns(e), Qa = null, Hn = 0;
    var n = e.return;
    try {
      if (T1(
        t,
        n,
        e,
        l,
        it
      )) {
        Bt = 1, ui(
          t,
          Re(l, t.current)
        ), nt = null;
        return;
      }
    } catch (u) {
      if (n !== null) throw nt = n, u;
      Bt = 1, ui(
        t,
        Re(l, t.current)
      ), nt = null;
      return;
    }
    e.flags & 32768 ? (lt || a === 1 ? t = !0 : Ia || (it & 536870912) !== 0 ? t = !1 : (Ql = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Pt.current, a !== null && a.tag === 13 && (a.flags |= 16384))), g0(e, t)) : Ei(e);
  }
  function Ei(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        g0(
          e,
          Ql
        );
        return;
      }
      t = e.return;
      var l = j1(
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
  function g0(t, e) {
    do {
      var l = A1(t.alternate, t);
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
  function v0(t, e, l, a, n, u, i, c, f, p, S, T) {
    t.cancelPendingCommit = null;
    do
      Ci();
    while (Ut !== 0);
    if ((vt & 6) !== 0) throw Error(r(327));
    if (e !== null) {
      if (e === t.current) throw Error(r(177));
      t === Tt && (nt = Tt = null, it = 0), Sa = e, ke = t, ul = l, $s = n, u0 = a, V1(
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
  function V1(t, e, l, a, n, u, i) {
    var c = e.lanes | e.childLanes;
    if (Js = c, c |= Mc, fh(
      t,
      l,
      c,
      a,
      n,
      u
    ), en = null, (l & 335544064) === l ? (ln = m1(t), a = 10262) : (ln = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, Z1(vu, function() {
      return eo(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), mi = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = Y.T, Y.T = null, n = J.p, J.p = 2, u = vt, vt |= 4;
      try {
        O1(t, e, l);
      } finally {
        vt = u, J.p = n, Y.T = a;
      }
    }
    Ut = 1, mi ? tn = fg(
      i,
      t.containerInfo,
      ln,
      Is,
      Ps,
      L1,
      to,
      eo,
      Y1
    ) : (Is(), Ps(), to());
  }
  function Y1(t) {
    if (Ut !== 0) {
      var e = ke.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function L1() {
    Ut === 3 && (Ut = 0, Id(Sa, ke), Ut = 4);
  }
  function Is() {
    if (Ut === 1) {
      Ut = 0;
      var t = ke, e = Sa, l = ul, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = Y.T, Y.T = null;
        var n = J.p;
        J.p = 2;
        var u = vt;
        vt |= 4;
        try {
          Jn = vi = !1, Fd(e, t, l), l = ho;
          var i = kr(t.containerInfo), c = l.focusedElem, f = l.selectionRange;
          if (i !== c && c && c.ownerDocument && Zr(
            c.ownerDocument.documentElement,
            c
          )) {
            if (f !== null && Ec(c)) {
              var p = f.start, S = f.end;
              if (S === void 0 && (S = p), "selectionStart" in c)
                c.selectionStart = p, c.selectionEnd = Math.min(
                  S,
                  c.value.length
                );
              else {
                var T = c.ownerDocument || document, y = T && T.defaultView || window;
                if (y.getSelection) {
                  var w = y.getSelection(), U = c.textContent.length, q = Math.min(f.start, U), et = f.end === void 0 ? q : Math.min(f.end, U);
                  !w.extend && q > et && (i = et, et = q, q = i);
                  var b = Qr(
                    c,
                    q
                  ), m = Qr(
                    c,
                    et
                  );
                  if (b && m && (w.rangeCount !== 1 || w.anchorNode !== b.node || w.anchorOffset !== b.offset || w.focusNode !== m.node || w.focusOffset !== m.offset)) {
                    var x = T.createRange();
                    x.setStart(b.node, b.offset), w.removeAllRanges(), q > et ? (w.addRange(x), w.extend(m.node, m.offset)) : (x.setEnd(m.node, m.offset), w.addRange(x));
                  }
                }
              }
            }
            for (T = [], w = c; w = w.parentNode; )
              w.nodeType === 1 && T.push({
                element: w,
                left: w.scrollLeft,
                top: w.scrollTop
              });
            for (typeof c.focus == "function" && c.focus(), c = 0; c < T.length; c++) {
              var N = T[c];
              N.element.scrollLeft = N.left, N.element.scrollTop = N.top;
            }
          }
          hn = !!mo, ho = mo = null;
        } finally {
          vt = u, J.p = n, Y.T = a;
        }
      }
      t.current = e, Ut = 2;
    }
  }
  function Ps() {
    if (Ut === 2) {
      Ut = 0;
      var t = ke, e = Sa, l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        l = Y.T, Y.T = null;
        var a = J.p;
        J.p = 2;
        var n = vt;
        vt |= 4;
        try {
          Qd(t, e.alternate, e);
        } finally {
          vt = n, J.p = a, Y.T = l;
        }
      }
      Ut = 3;
    }
  }
  function to() {
    if (Ut === 4 || Ut === 3) {
      Ut = 0;
      var t = tn;
      tn = null, lh();
      var e = ke, l = Sa, a = ul, n = u0, u = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & u) !== 0 || (l.flags & u) !== 0 ? Ut = 5 : (Ut = 0, Sa = ke = null, y0(e, e.pendingLanes)), u = e.pendingLanes, u === 0 && (kl = null), oc(a), l = l.stateNode, we && typeof we.onCommitFiberRoot == "function")
        try {
          we.onCommitFiberRoot(
            yn,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (n !== null) {
        l = Y.T, u = J.p, J.p = 2, Y.T = null;
        try {
          for (var i = e.onRecoverableError, c = 0; c < n.length; c++) {
            var f = n[c];
            i(f.value, {
              componentStack: f.stack
            });
          }
        } finally {
          Y.T = l, J.p = u;
        }
      }
      if (n = en, i = ln, ln = null, n !== null && (en = null, i === null && (i = []), t !== null))
        for (f = 0; f < n.length; f++)
          l = (0, n[f])(
            i
          ), l !== void 0 && t.finished.finally(l);
      (ul & 3) !== 0 && Ci(), il(e), u = e.pendingLanes, (a & 261930) !== 0 && (u & 42) !== 0 ? e === Ni ? In++ : (In = 0, Ni = e) : (In = 0, Ni = null), Pn(0);
    }
  }
  function y0(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Dn(e)));
  }
  function Ci() {
    return tn !== null && (tn.skipTransition(), tn = null), Is(), Ps(), to(), eo();
  }
  function eo() {
    if (Ut !== 5) return !1;
    var t = ke, e = Js;
    Js = 0;
    var l = oc(ul), a = Y.T, n = J.p;
    try {
      J.p = 32 > l ? 32 : l, Y.T = null, l = $s, $s = null;
      var u = ke, i = ul;
      if (Ut = 0, Sa = ke = null, ul = 0, (vt & 6) !== 0) throw Error(r(331));
      var c = vt;
      if (vt |= 4, l0(u.current), Pd(
        u,
        u.current,
        i,
        l
      ), vt = c, Pn(0, !1), we && typeof we.onPostCommitFiberRoot == "function")
        try {
          we.onPostCommitFiberRoot(yn, u);
        } catch {
        }
      return !0;
    } finally {
      J.p = n, Y.T = a, y0(t, e);
    }
  }
  function b0(t, e, l) {
    e = Re(l, e), e = bs(t.stateNode, e, 2), t = ql(t, e, 2), t !== null && (pn(t, 2), il(t));
  }
  function xt(t, e, l) {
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
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (kl === null || !kl.has(a))) {
            t = Re(l, t), l = hd(2), a = ql(e, l, 2), a !== null && (gd(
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
  function lo(t, e, l) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new R1();
      var n = /* @__PURE__ */ new Set();
      a.set(e, n);
    } else
      n = a.get(e), n === void 0 && (n = /* @__PURE__ */ new Set(), a.set(e, n));
    n.has(l) || (ks = !0, n.add(l), t = G1.bind(null, t, e, l), e.then(t, t));
  }
  function G1(t, e, l) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & l, t.warmLanes &= ~l, Tt === t && (it & l) === l && ((Bt === 4 || Bt === 3 && (it & 62914560) === it && 300 > xe() - wi) && (vt & 2) === 0 ? nn(t, 0) : xi |= l, Pa === it && (Pa = 0)), il(t);
  }
  function p0(t, e) {
    e === 0 && (e = ar()), t = ia(t, e), t !== null && (pn(t, e), il(t));
  }
  function X1(t) {
    var e = t.memoizedState, l = 0;
    e !== null && (l = e.retryLane), p0(t, l);
  }
  function Q1(t, e) {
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
        throw Error(r(314));
    }
    a !== null && a.delete(e), p0(t, l);
  }
  function Z1(t, e) {
    return uc(t, e);
  }
  var cn = null, sn = null, ao = !1, ji = !1, no = !1, Jl = 0;
  function il(t) {
    t !== sn && t.next === null && (sn === null ? cn = sn = t : sn = sn.next = t), ji = !0, ao || (ao = !0, K1());
  }
  function Pn(t, e) {
    if (!no && ji) {
      no = !0;
      do
        for (var l = !1, a = cn; a !== null; ) {
          if (t !== 0) {
            var n = a.pendingLanes;
            if (n === 0) var u = 0;
            else {
              var i = a.suspendedLanes, c = a.pingedLanes;
              u = (1 << 31 - Se(42 | t) + 1) - 1, u &= n & ~(i & ~c), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (l = !0, _0(a, u));
          } else
            u = it, u = xu(
              a,
              a === Tt ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || bn(a, u) || (l = !0, _0(a, u));
          a = a.next;
        }
      while (l);
      no = !1;
    }
  }
  function k1() {
    x0();
  }
  function x0() {
    ji = ao = !1;
    var t = 0;
    Jl !== 0 && ng() && (t = Jl);
    for (var e = xe(), l = null, a = cn; a !== null; ) {
      var n = a.next, u = w0(a, e);
      u === 0 ? (a.next = null, l === null ? cn = n : l.next = n, n === null && (sn = l)) : (l = a, (t !== 0 || (u & 3) !== 0) && (ji = !0)), a = n;
    }
    Ut !== 0 && Ut !== 5 || Pn(t), Jl !== 0 && (Jl = 0);
  }
  function w0(t, e) {
    for (var l = t.suspendedLanes, a = t.pingedLanes, n = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
      var i = 31 - Se(u), c = 1 << i, f = n[i];
      f === -1 ? ((c & l) === 0 || (c & a) !== 0) && (n[i] = rh(c, e)) : f <= e && (t.expiredLanes |= c), u &= ~c;
    }
    if (e = Tt, l = it, l = xu(
      t,
      t === e ? l : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, l === 0 || t === e && (pt === 2 || pt === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && ic(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((l & 3) === 0 || bn(t, l)) {
      if (e = l & -l, e === t.callbackPriority) return e;
      switch (a !== null && ic(a), oc(l)) {
        case 2:
        case 8:
          l = tr;
          break;
        case 32:
          l = vu;
          break;
        case 268435456:
          l = er;
          break;
        default:
          l = vu;
      }
      return a = S0.bind(null, t), l = uc(l, a), t.callbackPriority = e, t.callbackNode = l, e;
    }
    return a !== null && a !== null && ic(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function S0(t, e) {
    if (Ut !== 0 && Ut !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var l = t.callbackNode;
    if (Ci() && t.callbackNode !== l)
      return null;
    var a = it;
    return a = xu(
      t,
      t === Tt ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (c0(t, a, e), w0(t, xe()), t.callbackNode != null && t.callbackNode === l ? S0.bind(null, t) : null);
  }
  function _0(t, e) {
    if (Ci()) return null;
    c0(t, e, !0);
  }
  function K1() {
    ig(function() {
      (vt & 6) !== 0 ? uc(
        Po,
        k1
      ) : x0();
    });
  }
  function uo() {
    if (Jl === 0) {
      var t = da;
      t === 0 && (t = yu, yu <<= 1, (yu & 261888) === 0 && (yu = 256)), Jl = t;
    }
    return Jl;
  }
  function N0(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Tu(t);
  }
  function J1(t, e, l, a, n) {
    if (e === "submit" && l && l.stateNode === n) {
      var u = N0(
        (n[de] || null).action
      ), i = a.submitter;
      i && (e = (e = i[de] || null) ? N0(e.formAction) : i.getAttribute("formAction"), e !== null && (u = e, i = null));
      var c = new ju(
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
                if (Jl !== 0) {
                  var f = new FormData(n, i);
                  ms(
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
                typeof u == "function" && (c.preventDefault(), f = new FormData(n, i), ms(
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
  for (var io = 0; io < Oc.length; io++) {
    var co = Oc[io], $1 = co.toLowerCase(), F1 = co[0].toUpperCase() + co.slice(1);
    Ge(
      $1,
      "on" + F1
    );
  }
  Ge($r, "onAnimationEnd"), Ge(Fr, "onAnimationIteration"), Ge(Wr, "onAnimationStart"), Ge("dblclick", "onDoubleClick"), Ge("focusin", "onFocus"), Ge("focusout", "onBlur"), Ge(u1, "onTransitionRun"), Ge(i1, "onTransitionStart"), Ge(c1, "onTransitionCancel"), Ge(Ir, "onTransitionEnd"), ja("onMouseEnter", ["mouseout", "mouseover"]), ja("onMouseLeave", ["mouseout", "mouseover"]), ja("onPointerEnter", ["pointerout", "pointerover"]), ja("onPointerLeave", ["pointerout", "pointerover"]), aa(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), aa(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), aa("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), aa(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), aa(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), aa(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var tu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), W1 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(tu)
  );
  function T0(t, e) {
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
            } catch (S) {
              Mu(S);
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
            } catch (S) {
              Mu(S);
            }
            n.currentTarget = null, u = f;
          }
      }
    }
  }
  function ut(t, e) {
    var l = e[or];
    l === void 0 && (l = e[or] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    l.has(a) || (z0(e, t, 2, !1), l.add(a));
  }
  function so(t, e, l) {
    var a = 0;
    e && (a |= 4), z0(
      l,
      t,
      a,
      e
    );
  }
  var Ai = "_reactListening" + Math.random().toString(36).slice(2);
  function oo(t) {
    if (!t[Ai]) {
      t[Ai] = !0, dr.forEach(function(l) {
        l !== "selectionchange" && (W1.has(l) || so(l, !1, t), so(l, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Ai] || (e[Ai] = !0, so("selectionchange", !1, e));
    }
  }
  function z0(t, e, l, a) {
    switch (gm(e)) {
      case 2:
        var n = Xg;
        break;
      case 8:
        n = Qg;
        break;
      default:
        n = Ao;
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
  function ro(t, e, l, a, n) {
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
            if (i = la(c), i === null) return;
            if (f = i.tag, f === 5 || f === 6 || f === 26 || f === 27) {
              a = u = i;
              continue t;
            }
            c = c.parentNode;
          }
        }
        a = a.return;
      }
    Tr(function() {
      var p = u, S = gc(l), T = [];
      t: {
        var y = Pr.get(t);
        if (y !== void 0) {
          var w = ju, U = t;
          switch (t) {
            case "keypress":
              if (Eu(l) === 0) break t;
            case "keydown":
            case "keyup":
              w = Uh;
              break;
            case "focusin":
              U = "focus", w = wc;
              break;
            case "focusout":
              U = "blur", w = wc;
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
              w = Cr;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              w = _h;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              w = Yh;
              break;
            case $r:
            case Fr:
            case Wr:
              w = zh;
              break;
            case Ir:
              w = Gh;
              break;
            case "scroll":
            case "scrollend":
              w = wh;
              break;
            case "wheel":
              w = Qh;
              break;
            case "copy":
            case "cut":
            case "paste":
              w = Ch;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              w = Ar;
              break;
            case "submit":
              w = qh;
              break;
            case "toggle":
            case "beforetoggle":
              w = kh;
          }
          var q = (e & 4) !== 0, et = !q && (t === "scroll" || t === "scrollend"), b = q ? y !== null ? y + "Capture" : null : y;
          q = [];
          for (var m = p, x; m !== null; ) {
            var N = m;
            if (x = N.stateNode, N = N.tag, N !== 5 && N !== 26 && N !== 27 || x === null || b === null || (N = Sn(m, b), N != null && q.push(
              eu(m, N, x)
            )), et) break;
            m = m.return;
          }
          0 < q.length && (y = new w(
            y,
            U,
            null,
            l,
            S
          ), T.push({ event: y, listeners: q }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (w = t === "mouseover" || t === "pointerover", y = t === "mouseout" || t === "pointerout", w && l !== hc && (U = l.relatedTarget || l.fromElement) && (la(U) || U[za]))
            break t;
          (y || w) && (U = S.window === S ? S : (w = S.ownerDocument) ? w.defaultView || w.parentWindow : window, y ? (w = l.relatedTarget || l.toElement, y = p, w = w ? la(w) : null, w !== null && (et = _(w), q = w.tag, w !== et || q !== 5 && q !== 27 && q !== 6) && (w = null)) : (y = null, w = p), y !== w && (q = Cr, N = "onMouseLeave", b = "onMouseEnter", m = "mouse", (t === "pointerout" || t === "pointerover") && (q = Ar, N = "onPointerLeave", b = "onPointerEnter", m = "pointer"), et = y == null ? U : wn(y), x = w == null ? U : wn(w), U = new q(
            N,
            m + "leave",
            y,
            l,
            S
          ), U.target = et, U.relatedTarget = x, N = null, la(S) === p && (q = new q(
            b,
            m + "enter",
            w,
            l,
            S
          ), q.target = x, q.relatedTarget = et, N = q), et = N, q = y && w ? Mt(
            y,
            w,
            I1
          ) : null, y !== null && E0(
            T,
            U,
            y,
            q,
            !1
          ), w !== null && et !== null && E0(
            T,
            et,
            w,
            q,
            !0
          )));
        }
        t: {
          if (y = p ? wn(p) : window, w = y.nodeName && y.nodeName.toLowerCase(), w === "select" || w === "input" && y.type === "file")
            var B = qr;
          else if (Hr(y))
            if (Vr)
              B = l1;
            else {
              B = t1;
              var ct = Ph;
            }
          else
            w = y.nodeName, !w || w.toLowerCase() !== "input" || y.type !== "checkbox" && y.type !== "radio" ? p && mc(p.elementType) && (B = qr) : B = e1;
          if (B && (B = B(t, p))) {
            Br(
              T,
              B,
              l,
              S
            );
            break t;
          }
          ct && ct(t, y, p);
        }
        switch (ct = p ? wn(p) : window, t) {
          case "focusin":
            (Hr(ct) || ct.contentEditable === "true") && (Ua = ct, Cc = p, An = null);
            break;
          case "focusout":
            An = Cc = Ua = null;
            break;
          case "mousedown":
            jc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            jc = !1, Kr(T, l, S);
            break;
          case "selectionchange":
            if (n1) break;
          case "keydown":
          case "keyup":
            Kr(T, l, S);
        }
        var L;
        if (_c)
          t: {
            switch (t) {
              case "compositionstart":
                var Z = "onCompositionStart";
                break t;
              case "compositionend":
                Z = "onCompositionEnd";
                break t;
              case "compositionupdate":
                Z = "onCompositionUpdate";
                break t;
            }
            Z = void 0;
          }
        else
          Ra ? Rr(t, l) && (Z = "onCompositionEnd") : t === "keydown" && l.keyCode === 229 && (Z = "onCompositionStart");
        Z && (Or && l.locale !== "ko" && (Ra || Z !== "onCompositionStart" ? Z === "onCompositionEnd" && Ra && (L = zr()) : (jl = S, bc = "value" in jl ? jl.value : jl.textContent, Ra = !0)), ct = Oi(p, Z), 0 < ct.length && (Z = new jr(
          Z,
          t,
          null,
          l,
          S
        ), T.push({ event: Z, listeners: ct }), L ? Z.data = L : (L = Ur(l), L !== null && (Z.data = L)))), (L = Jh ? $h(t, l) : Fh(t, l)) && (Z = Oi(p, "onBeforeInput"), 0 < Z.length && (ct = new jr(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          S
        ), T.push({
          event: ct,
          listeners: Z
        }), ct.data = L)), J1(
          T,
          t,
          p,
          l,
          S
        );
      }
      T0(T, e);
    });
  }
  function eu(t, e, l) {
    return {
      instance: t,
      listener: e,
      currentTarget: l
    };
  }
  function Oi(t, e) {
    for (var l = e + "Capture", a = []; t !== null; ) {
      var n = t, u = n.stateNode;
      if (n = n.tag, n !== 5 && n !== 26 && n !== 27 || u === null || (n = Sn(t, l), n != null && a.unshift(
        eu(t, n, u)
      ), n = Sn(t, e), n != null && a.push(
        eu(t, n, u)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function I1(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function E0(t, e, l, a, n) {
    for (var u = e._reactName, i = []; l !== null && l !== a; ) {
      var c = l, f = c.alternate, p = c.stateNode;
      if (c = c.tag, f !== null && f === a) break;
      c !== 5 && c !== 26 && c !== 27 || p === null || (f = p, n ? (p = Sn(l, u), p != null && i.unshift(
        eu(l, p, f)
      )) : n || (p = Sn(l, u), p != null && i.push(
        eu(l, p, f)
      ))), l = l.return;
    }
    i.length !== 0 && t.push({ event: e, listeners: i });
  }
  var P1 = /\r\n?/g, tg = /\u0000|\uFFFD/g;
  function C0(t) {
    return (typeof t == "string" ? t : "" + t).replace(P1, `
`).replace(tg, "");
  }
  function j0(t, e) {
    return e = C0(e), C0(t) === e;
  }
  function wt(t, e, l, a, n, u) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          e === "body" || e === "textarea" && a === "" || Oa(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          e !== "body" && Oa(t, "" + a);
        else return;
        break;
      case "className":
        Nu(t, "class", a);
        break;
      case "tabIndex":
        Nu(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Nu(t, l, a);
        break;
      case "style":
        _r(t, a, u);
        return;
      case "data":
        if (e !== "object") {
          Nu(t, "data", a);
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
        a = Tu(a), t.setAttribute(l, a);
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
        a = Tu(a), t.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (t.onclick = Fe);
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
            throw Error(r(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(r(60));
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
        l = Tu(a), t.setAttributeNS(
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
        ut("beforetoggle", t), ut("toggle", t), _u(t, "popover", a);
        break;
      case "xlinkActuate":
        rl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        rl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        rl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        rl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        rl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        rl(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        rl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        rl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        rl(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        _u(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = ph.get(l) || l, _u(t, l, a);
        else return;
    }
    ht = !0;
  }
  function fo(t, e, l, a, n, u) {
    switch (l) {
      case "style":
        _r(t, a, u);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(r(61));
          if (l = a.__html, l != null) {
            if (n.children != null) throw Error(r(60));
            u?.__html !== l && (t.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Oa(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Oa(t, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && ut("scroll", t);
        return;
      case "onScrollEnd":
        a != null && ut("scrollend", t);
        return;
      case "onClick":
        a != null && (t.onclick = Fe);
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
        if (!mr.hasOwnProperty(l))
          t: {
            if (l[0] === "o" && l[1] === "n" && (n = l.endsWith("Capture"), u = l.slice(2, n ? l.length - 7 : void 0), e = t[de] || null, e = e != null ? e[l] : null, typeof e == "function" && t.removeEventListener(u, e, n), typeof a == "function")) {
              typeof e != "function" && e !== null && (l in t ? t[l] = null : t.hasAttribute(l) && t.removeAttribute(l)), t.addEventListener(u, a, n);
              break t;
            }
            ht = !0, l in t ? t[l] = a : a === !0 ? t.setAttribute(l, "") : _u(t, l, a);
          }
        return;
    }
    ht = !0;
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
                  throw Error(r(137, e));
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
            var S = l[a];
            if (S != null)
              switch (a) {
                case "name":
                  n = S;
                  break;
                case "type":
                  i = S;
                  break;
                case "checked":
                  f = S;
                  break;
                case "defaultChecked":
                  p = S;
                  break;
                case "value":
                  u = S;
                  break;
                case "defaultValue":
                  c = S;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (S != null)
                    throw Error(r(137, e));
                  break;
                default:
                  wt(t, e, a, S, l, null);
              }
          }
        pr(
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
                if (c != null) throw Error(r(91));
                break;
              default:
                wt(t, e, i, c, l, null);
            }
        wr(t, a, n, u);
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
        for (a = 0; a < tu.length; a++)
          ut(tu[a], t);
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
                throw Error(r(137, e));
              default:
                wt(t, e, p, a, l, null);
            }
        return;
      default:
        if (mc(e)) {
          for (S in l)
            l.hasOwnProperty(S) && (a = l[S], a !== void 0 && fo(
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
    for (c in l)
      l.hasOwnProperty(c) && (a = l[c], a != null && wt(t, e, c, a, l, null));
  }
  var eg = {};
  function lg(t, e, l, a) {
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
        var n = null, u = null, i = null, c = null, f = null, p = null, S = null;
        for (w in l) {
          var T = l[w];
          if (l.hasOwnProperty(w) && T != null)
            switch (w) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                f = T;
              default:
                a.hasOwnProperty(w) || wt(t, e, w, null, a, T);
            }
        }
        for (var y in a) {
          var w = a[y];
          if (T = l[y], a.hasOwnProperty(y) && (w != null || T != null))
            switch (y) {
              case "type":
                w !== T && (ht = !0), u = w;
                break;
              case "name":
                w !== T && (ht = !0), n = w;
                break;
              case "checked":
                w !== T && (ht = !0), p = w;
                break;
              case "defaultChecked":
                w !== T && (ht = !0), S = w;
                break;
              case "value":
                w !== T && (ht = !0), i = w;
                break;
              case "defaultValue":
                w !== T && (ht = !0), c = w;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (w != null)
                  throw Error(r(137, e));
                break;
              default:
                w !== T && wt(
                  t,
                  e,
                  y,
                  w,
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
          S,
          u,
          n
        );
        return;
      case "select":
        w = i = c = y = null;
        for (u in l)
          if (f = l[u], l.hasOwnProperty(u) && f != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                w = f;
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
                u !== f && (ht = !0), y = u;
                break;
              case "defaultValue":
                u !== f && (ht = !0), c = u;
                break;
              case "multiple":
                u !== f && (ht = !0), i = u;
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
        e = c, l = i, a = w, y != null ? Aa(t, !!l, y, !1) : !!a != !!l && (e != null ? Aa(t, !!l, e, !0) : Aa(t, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        w = y = null;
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
                n !== u && (ht = !0), y = n;
                break;
              case "defaultValue":
                n !== u && (ht = !0), w = n;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(r(91));
                break;
              default:
                n !== u && wt(t, e, i, n, a, u);
            }
        xr(t, y, w);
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
          if (y = a[f], w = l[f], a.hasOwnProperty(f) && y !== w && (y != null || w != null))
            switch (f) {
              case "selected":
                y !== w && (ht = !0), t.selected = y && typeof y != "function" && typeof y != "symbol";
                break;
              default:
                wt(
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
        for (var q in l)
          y = l[q], l.hasOwnProperty(q) && y != null && !a.hasOwnProperty(q) && wt(t, e, q, null, a, y);
        for (p in a)
          if (y = a[p], w = l[p], a.hasOwnProperty(p) && y !== w && (y != null || w != null))
            switch (p) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (y != null)
                  throw Error(r(137, e));
                break;
              default:
                wt(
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
          for (var et in l)
            y = l[et], l.hasOwnProperty(et) && y !== void 0 && !a.hasOwnProperty(et) && fo(
              t,
              e,
              et,
              void 0,
              a,
              y
            );
          for (S in a)
            y = a[S], w = l[S], !a.hasOwnProperty(S) || y === w || y === void 0 && w === void 0 || fo(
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
      y = l[b], l.hasOwnProperty(b) && y != null && !a.hasOwnProperty(b) && wt(t, e, b, null, a, y);
    for (T in a)
      y = a[T], w = l[T], !a.hasOwnProperty(T) || y === w || y == null && w == null || wt(t, e, T, y, a, w);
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
  function ag() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var n = l[a], u = n.transferSize, i = n.initiatorType, c = n.duration;
        if (u && c && A0(i)) {
          for (i = 0, c = n.responseEnd, a += 1; a < l.length; a++) {
            var f = l[a], p = f.startTime;
            if (p > c) break;
            var S = f.transferSize, T = f.initiatorType;
            S && A0(T) && (f = f.responseEnd, i += S * (f < c ? 1 : (c - p) / (f - p)));
          }
          if (--a, e += 8 * (u + i) / (n.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var mo = null, ho = null;
  function lu(t) {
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
    return l = lu(
      l
    ).createElement(t), l[Wt] = a, l[de] = e, le(l, t, e), Zt(l), l;
  }
  function go(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var vo = null;
  function ng() {
    var t = window.event;
    return t && t.type === "popstate" ? t === vo ? !1 : (vo = t, !0) : (vo = null, !1);
  }
  var yo = typeof setTimeout == "function" ? setTimeout : void 0, ug = typeof clearTimeout == "function" ? clearTimeout : void 0, R0 = typeof Promise == "function" ? Promise : void 0, U0 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : yo, ig = typeof queueMicrotask == "function" ? queueMicrotask : typeof R0 < "u" ? function(t) {
    return R0.resolve(null).then(t).catch(cg);
  } : yo;
  function cg(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function $l(t) {
    return t === "head";
  }
  function H0(t, e) {
    var l = e, a = 0;
    do {
      var n = l.nextSibling;
      if (t.removeChild(l), n && n.nodeType === 8)
        if (l = n.data, l === "/$" || l === "/&") {
          if (a === 0) {
            t.removeChild(n), gn(e);
            return;
          }
          a--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          a++;
        else if (l === "html")
          To(
            t.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = t.ownerDocument.head, To(l);
          for (var u = l.firstChild; u; ) {
            var i = u.nextSibling, c = u.nodeName;
            u[xn] || c === "SCRIPT" || c === "STYLE" || c === "LINK" && u.rel.toLowerCase() === "stylesheet" || l.removeChild(u), u = i;
          }
        } else
          l === "body" && To(t.ownerDocument.body);
      l = n;
    } while (l);
    gn(e);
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
          var u = e[n];
          0 < u.width && 0 < u.height && a++;
        }
      a === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + l.paddingTop, t.marginBottom = "-" + l.paddingBottom);
    }
  }
  function V0(t, e) {
    t = t.style, e = e.style;
    var l = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (l = e.display, t.display = l == null || typeof l == "boolean" ? "" : l, l = e.margin, l != null ? t.margin = l : (l = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = l == null || typeof l == "boolean" ? "" : l, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function sg(t, e, l) {
    return l = l.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= l.innerHeight && t.left <= l.innerWidth
    };
  }
  function bo(t) {
    var e = t.getBoundingClientRect(), l = getComputedStyle(t);
    return sg(e, l, t);
  }
  function og(t) {
    return t.documentElement.clientHeight;
  }
  function rg(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function fg(t, e, l, a, n, u, i, c, f) {
    var p = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var S = p.startViewTransition({
        update: function() {
          var y = p.defaultView, w = y.navigation && y.navigation.transition, U = p.fonts.status;
          a();
          var q = [];
          if (U === "loaded" && (og(p), p.fonts.status === "loading" && q.push(p.fonts.ready)), U = q.length, t !== null)
            for (var et = t.suspenseyImages, b = 0, m = 0; m < et.length; m++) {
              var x = et[m];
              if (!x.complete) {
                var N = x.getBoundingClientRect();
                if (0 < N.bottom && 0 < N.right && N.top < y.innerHeight && N.left < y.innerWidth) {
                  if (b += im(x), b > Ri) {
                    q.length = U;
                    break;
                  }
                  x = new Promise(
                    rg.bind(x)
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
            ]).then(n, n), (w ? Promise.allSettled([w.finished, y]) : y).then(u, u);
          if (n(), w)
            return w.finished.then(
              u,
              u
            );
          u();
        },
        types: l
      });
      p.__reactViewTransition = S;
      var T = [];
      return S.ready.then(
        function() {
          for (var y = p.documentElement.getAnimations({
            subtree: !0
          }), w = 0; w < y.length; w++) {
            var U = y[w], q = U.effect, et = q.pseudoElement;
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
          p.__reactViewTransition === S && (p.__reactViewTransition = null);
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
      ), S.finished.finally(function() {
        for (var y = 0; y < T.length; y++)
          T[y].cancel();
        p.__reactViewTransition === S && (p.__reactViewTransition = null), c();
      }), S;
    } catch {
      return a(), n(), i(), null;
    }
  }
  function _a(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  _a.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : F({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, _a.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, l = t.getAnimations({ subtree: !0 }), a = [], n = 0; n < l.length; n++) {
      var u = l[n].effect;
      u !== null && u.target === t && u.pseudoElement === e && a.push(l[n]);
    }
    return a;
  }, _a.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Y0(t) {
    return {
      name: t,
      group: new _a("group", t),
      imagePair: new _a("image-pair", t),
      old: new _a("old", t),
      new: new _a("new", t)
    };
  }
  function Ae(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Ae.prototype.addEventListener = function(t, e, l) {
    var a = null, n = null;
    if (!(l != null && typeof l != "boolean" && (a = l.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (G0(u, t, e, l) === -1) {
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
        ), a.addEventListener("abort", n, { once: !0 }), n = a.removeEventListener.bind(a, "abort", n)), a = on(l), u.push({
          type: t,
          listener: e,
          optionsOrUseCapture: l,
          attachedListener: c,
          cleanup: n
        }), h(
          this._fragmentFiber.child,
          !1,
          dg,
          t,
          c,
          a
        );
      }
      this._eventListeners = u;
    }
  };
  function dg(t, e, l, a) {
    return W(t).addEventListener(
      e,
      l,
      a
    ), !1;
  }
  Ae.prototype.removeEventListener = function(t, e, l) {
    var a = this._eventListeners;
    if (a !== null && (e = G0(
      a,
      t,
      e,
      l
    ), e !== -1)) {
      var n = a[e];
      l = n.attachedListener;
      var u = n.cleanup;
      n = on(n.optionsOrUseCapture), h(
        this._fragmentFiber.child,
        !1,
        mg,
        t,
        l,
        n
      ), a.splice(e, 1), u !== null && u();
    }
  };
  function mg(t, e, l, a) {
    return W(t).removeEventListener(
      e,
      l,
      a
    ), !1;
  }
  function on(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function L0(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function G0(t, e, l, a) {
    if (t.length === 0) return -1;
    a = L0(a);
    for (var n = 0; n < t.length; n++) {
      var u = t[n];
      if (u.type === e && u.listener === l && L0(u.optionsOrUseCapture) === a)
        return n;
    }
    return -1;
  }
  Ae.prototype.dispatchEvent = function(t) {
    var e = j(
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
            on(u.optionsOrUseCapture)
          );
        }
      if (e.appendChild(a), t = a.dispatchEvent(t), l)
        for (n = 0; n < l.length; n++)
          u = l[n], a.removeEventListener(
            u.type,
            u.attachedListener,
            on(u.optionsOrUseCapture)
          );
      return e.removeChild(a), t;
    }
    return e.dispatchEvent(t);
  }, Ae.prototype.focus = function(t) {
    h(
      this._fragmentFiber.child,
      !0,
      X0,
      t,
      void 0,
      void 0
    );
  };
  function X0(t, e) {
    return t.tag === 6 ? !1 : (t = W(t), Tg(t, e));
  }
  Ae.prototype.focusLast = function(t) {
    var e = [];
    h(
      this._fragmentFiber.child,
      !0,
      po,
      e,
      void 0,
      void 0
    );
    for (var l = e.length - 1; 0 <= l && !X0(e[l], t); l--) ;
  };
  function po(t, e) {
    return e.push(t), !1;
  }
  Ae.prototype.blur = function() {
    var t = j(
      this._fragmentFiber
    );
    t !== null && (t = W(t), t = lu(t).activeElement, t !== null && h(
      this._fragmentFiber.child,
      !1,
      hg,
      t,
      void 0,
      void 0
    ));
  };
  function hg(t, e) {
    return t.tag === 6 ? !1 : (t = W(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Ae.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), h(
      this._fragmentFiber.child,
      !1,
      gg,
      t,
      void 0,
      void 0
    );
  };
  function gg(t, e) {
    return t.tag === 6 || (t = W(t), e.observe(t)), !1;
  }
  Ae.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), h(
        this._fragmentFiber.child,
        !1,
        vg,
        t,
        void 0,
        void 0
      );
      for (var l = e = 0; l < Ke.length; l++) {
        var a = Ke[l];
        a.fragmentInstance === this && a.observer === t ? t.unobserve(a.instance) : Ke[e++] = a;
      }
      Ke.length = e;
    }
  };
  function vg(t, e) {
    return t.tag === 6 || (t = W(t), e.unobserve(t)), !1;
  }
  var Ke = [], xo = !1;
  function yg(t, e, l) {
    Ke.push({
      fragmentInstance: t,
      observer: e,
      instance: l
    }), xo || (xo = !0, zg(function() {
      xo = !1;
      var a = Ke;
      Ke = [];
      for (var n = 0; n < a.length; n++) {
        var u = a[n];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  Ae.prototype.getClientRects = function() {
    var t = [];
    return h(
      this._fragmentFiber.child,
      !1,
      bg,
      t,
      void 0,
      void 0
    ), t;
  };
  function bg(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var l = t.ownerDocument.createRange();
      l.selectNodeContents(t), e.push.apply(e, l.getClientRects());
    } else
      t = W(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  Ae.prototype.getRootNode = function(t) {
    var e = j(
      this._fragmentFiber
    );
    return e === null ? this : W(e).getRootNode(t);
  }, Ae.prototype.compareDocumentPosition = function(t) {
    var e = j(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    h(
      this._fragmentFiber.child,
      !1,
      po,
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
    return c = a && u && i & Node.DOCUMENT_POSITION_FOLLOWING && c & Node.DOCUMENT_POSITION_PRECEDING, e = a && e === t || u && n === t || f || c ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && e === t || !u && n === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : i, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || pg(
      e,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function pg(t, e, l, a, n) {
    var u = la(n);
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
        for (u = e, e = j(e); u !== null; ) {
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
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!u) && !(e = u === l) && (e = Mt(
      l,
      u,
      jt
    ), e === null ? e = !1 : (h(
      e,
      !0,
      $t,
      u,
      l
    ), u = ot, ot = null, e = u !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!u) && !(e = u === a) && (e = Mt(
      a,
      u,
      jt
    ), e === null ? e = !1 : (h(
      e,
      !0,
      Xt,
      u,
      a
    ), u = ot, Nt = ot = null, e = u !== null)), e) : !1;
  }
  function Q0(t, e) {
    var l = t.ownerDocument.createRange();
    l.selectNodeContents(t), t = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Ae.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(r(566));
    var e = [];
    h(
      this._fragmentFiber.child,
      !1,
      po,
      e,
      void 0,
      void 0
    );
    var l = t !== !1;
    if (e.length === 0) {
      var a = Q(
        this._fragmentFiber
      );
      if (a = l ? a[1] || a[0] || j(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        t = W(a), Q0(t, l);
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
      n.tag === 6 ? (n = W(n), Q0(n, l)) : W(n).scrollIntoView(t), a += l ? -1 : 1;
    }
  };
  function xg(t, e) {
    return t = W(t), Z0(t, e), !1;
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
          on(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(u) {
      for (var i = 0, c = 0; c < Ke.length; c++) {
        var f = Ke[c];
        (f.fragmentInstance !== e || f.observer !== u || f.instance !== t) && (Ke[i++] = f);
      }
      Ke.length = i, u.observe(t);
    }), Z0(t, e));
  }
  function wg(t, e) {
    var l = e._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var n = l[a];
        t.removeEventListener(
          n.type,
          n.attachedListener,
          on(n.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (l = e._observers, l !== null && l.forEach(function(u) {
      typeof u.rootMargin == "string" ? yg(
        e,
        u,
        t
      ) : u.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function wo(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (e = e.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          wo(l), Su(l);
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
  function Sg(t, e, l, a) {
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
  function _g(t, e, l) {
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
  function So(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function _o(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function Ng(t, e) {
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
  var No = null;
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
  function Tg(t, e) {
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
  function zg(t) {
    U0(function() {
      U0(function(e) {
        return t(e);
      });
    });
  }
  function F0(t, e, l) {
    switch (e = lu(l), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(r(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(r(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(r(454));
        return t;
      default:
        throw Error(r(451));
    }
  }
  function W0(t, e, l) {
    for (var a in l) {
      var n = l[a];
      l.hasOwnProperty(a) && n != null && wt(t, e, a, null, eg, n);
    }
    l.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === Fe && (t.onclick = null), Su(t);
  }
  function To(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    Su(t);
  }
  var Ye = /* @__PURE__ */ new Map(), I0 = /* @__PURE__ */ new Set();
  function au(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var _l = J.d;
  J.d = {
    f: Eg,
    r: Cg,
    D: jg,
    C: Ag,
    L: Og,
    m: Mg,
    X: Rg,
    S: Dg,
    M: Ug
  };
  function Eg() {
    var t = _l.f(), e = Ti();
    return t || e;
  }
  function Cg(t) {
    var e = Ea(t);
    e !== null && e.tag === 5 && e.type === "form" ? td(e) : _l.r(t);
  }
  var rn = typeof document > "u" ? null : document;
  function P0(t, e, l) {
    var a = rn;
    if (a && typeof e == "string" && e) {
      var n = Me(e);
      n = 'link[rel="' + t + '"][href="' + n + '"]', typeof l == "string" && (n += '[crossorigin="' + l + '"]'), I0.has(n) || (I0.add(n), t = { rel: t, crossOrigin: l, href: e }, a.querySelector(n) === null && (e = a.createElement("link"), le(e, "link", t), Zt(e), a.head.appendChild(e)));
    }
  }
  function jg(t) {
    _l.D(t), P0("dns-prefetch", t, null);
  }
  function Ag(t, e) {
    _l.C(t, e), P0("preconnect", t, e);
  }
  function Og(t, e, l) {
    _l.L(t, e, l);
    var a = rn;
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
          u = fn(t);
          break;
        case "script":
          u = dn(t);
      }
      if (!(Ye.has(u) || (t = F(
        {
          rel: "preload",
          href: e === "image" && l && l.imageSrcSet ? void 0 : t,
          as: e
        },
        l
      ), Ye.set(u, t), a.querySelector(n) !== null || e === "style" && a.querySelector(nu(u)) || e === "script" && a.querySelector(uu(u))))) {
        var i = a.createElement("link");
        le(i, "link", t), e === "style" && (i[wu] = !0, i.onload = i.onerror = function() {
          fr(i);
        }), Zt(i), a.head.appendChild(i);
      }
    }
  }
  function Mg(t, e) {
    _l.m(t, e);
    var l = rn;
    if (l && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", n = 'link[rel="modulepreload"][as="' + Me(a) + '"][href="' + Me(t) + '"]', u = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = dn(t);
      }
      if (!Ye.has(u) && (t = F({ rel: "modulepreload", href: t }, e), Ye.set(u, t), l.querySelector(n) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(uu(u)))
              return;
        }
        a = l.createElement("link"), le(a, "link", t), Zt(a), l.head.appendChild(a);
      }
    }
  }
  function Dg(t, e, l) {
    _l.S(t, e, l);
    var a = rn;
    if (a && t) {
      var n = Ca(a).hoistableStyles, u = fn(t);
      e = e || "default";
      var i = n.get(u);
      if (!i) {
        var c = { loading: 0, preload: null };
        if (i = a.querySelector(
          nu(u)
        ))
          c.loading = 5;
        else {
          t = F(
            { rel: "stylesheet", href: t, "data-precedence": e },
            l
          ), (l = Ye.get(u)) && zo(t, l);
          var f = i = a.createElement("link");
          Zt(f), le(f, "link", t), f._p = new Promise(function(p, S) {
            f.onload = p, f.onerror = S;
          }), f.addEventListener("load", function() {
            c.loading |= 1;
          }), f.addEventListener("error", function() {
            c.loading |= 2;
          }), c.loading |= 4, Mi(i, e, a);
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
  function Rg(t, e) {
    _l.X(t, e);
    var l = rn;
    if (l && t) {
      var a = Ca(l).hoistableScripts, n = dn(t), u = a.get(n);
      u || (u = l.querySelector(uu(n)), u || (t = F({ src: t, async: !0 }, e), (e = Ye.get(n)) && Eo(t, e), u = l.createElement("script"), Zt(u), le(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function Ug(t, e) {
    _l.M(t, e);
    var l = rn;
    if (l && t) {
      var a = Ca(l).hoistableScripts, n = dn(t), u = a.get(n);
      u || (u = l.querySelector(uu(n)), u || (t = F({ src: t, async: !0, type: "module" }, e), (e = Ye.get(n)) && Eo(t, e), u = l.createElement("script"), Zt(u), le(u, "link", t), l.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(n, u));
    }
  }
  function tm(t, e, l, a) {
    var n = (n = zl.current) ? au(n) : null;
    if (!n) throw Error(r(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = fn(l.href), e = Ca(
          n
        ).hoistableStyles, a = e.get(l), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          t = fn(l.href);
          var u = Ca(
            n
          ).hoistableStyles, i = u.get(t);
          if (i || (n = n.ownerDocument || n, i = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(t, i), (u = n.querySelector(
            nu(t)
          )) ? u._p || (i.instance = u, i.state.loading = 5) : (u = Ye.get(t), u || (u = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Ye.set(t, u)), Hg(
            n,
            t,
            u,
            i.state
          ))), e && a === null)
            throw Error(r(528, ""));
          return i;
        }
        if (e && a !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return e = l.async, l = l.src, typeof l == "string" && e && typeof e != "function" && typeof e != "symbol" ? (l = dn(l), e = Ca(
          n
        ).hoistableScripts, a = e.get(l), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, e.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(r(444, t));
    }
  }
  function fn(t) {
    return 'href="' + Me(t) + '"';
  }
  function nu(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function em(t) {
    return F({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function Hg(t, e, l, a) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[wu] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[wu] = !0, e.onload = e.onerror = fr.bind(null, e), le(e, "link", l), Zt(e), t.head.appendChild(e);
    a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function dn(t) {
    return '[src="' + Me(t) + '"]';
  }
  function uu(t) {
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
            return e.instance = a, Zt(a), a;
          var n = F({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), Zt(a), le(a, "style", n), Mi(a, l.precedence, t), e.instance = a;
        case "stylesheet":
          n = fn(l.href);
          var u = t.querySelector(
            nu(n)
          );
          if (u)
            return e.state.loading |= 4, e.instance = u, Zt(u), u;
          a = em(l), (n = Ye.get(n)) && zo(a, n), u = (t.ownerDocument || t).createElement("link"), Zt(u);
          var i = u;
          return i._p = new Promise(function(c, f) {
            i.onload = c, i.onerror = f;
          }), le(u, "link", a), e.state.loading |= 4, Mi(u, l.precedence, t), e.instance = u;
        case "script":
          return u = dn(l.src), (n = t.querySelector(
            uu(u)
          )) ? (e.instance = n, Zt(n), n) : (a = l, (n = Ye.get(u)) && (a = F({}, l), Eo(a, n)), t = t.ownerDocument || t, n = t.createElement("script"), Zt(n), le(n, "link", a), t.head.appendChild(n), e.instance = n);
        case "void":
          return null;
        default:
          throw Error(r(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, Mi(a, l.precedence, t));
    return e.instance;
  }
  function Mi(t, e, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), n = a.length ? a[a.length - 1] : null, u = n, i = 0; i < a.length; i++) {
      var c = a[i];
      if (c.dataset.precedence === e) u = c;
      else if (u !== n) break;
    }
    u ? u.parentNode.insertBefore(t, u.nextSibling) : (e = l.nodeType === 9 ? l.head : l, e.insertBefore(t, e.firstChild));
  }
  function zo(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function Eo(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var Di = null;
  function am(t, e, l) {
    if (Di === null) {
      var a = /* @__PURE__ */ new Map(), n = Di = /* @__PURE__ */ new Map();
      n.set(l, a);
    } else
      n = Di, a = n.get(l), a || (a = /* @__PURE__ */ new Map(), n.set(l, a));
    if (a.has(t)) return a;
    for (a.set(t, null), l = l.getElementsByTagName(t), n = 0; n < l.length; n++) {
      var u = l[n];
      if (!(u[xn] || u[Wt] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var i = u.getAttribute(e) || "";
        i = t + i;
        var c = a.get(i);
        c ? c.push(u) : a.set(i, [u]);
      }
    }
    return a;
  }
  function Co(t, e, l) {
    t = t.ownerDocument || t, t.head.insertBefore(
      l,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function Bg(t, e, l) {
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
  function um(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function im(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function cm(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += im(e), t.suspenseyImages.push(e)), t = Yg.bind(t), e.decode().then(t, t));
  }
  function qg(t, e, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var n = fn(a.href), u = e.querySelector(
          nu(n)
        );
        if (u) {
          e = u._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = iu.bind(t), e.then(t, t)), l.state.loading |= 4, l.instance = u, Zt(u);
          return;
        }
        u = e.ownerDocument || e, a = em(a), (n = Ye.get(n)) && zo(a, n), u = u.createElement("link"), Zt(u);
        var i = u;
        i._p = new Promise(function(c, f) {
          i.onload = c, i.onerror = f;
        }), le(u, "link", a), l.instance = u;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(l, e), (e = l.state.preload) && (l.state.loading & 3) === 0 && (t.count++, l = iu.bind(t), e.addEventListener("load", l), e.addEventListener("error", l));
    }
  }
  var Ri = 0;
  function Vg(t, e) {
    return t.stylesheets && t.count === 0 && Hi(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (t.stylesheets && Hi(t, t.stylesheets), t.unsuspend) {
          var u = t.unsuspend;
          t.unsuspend = null, u();
        }
      }, 6e4 + e);
      0 < t.imgBytes && Ri === 0 && (Ri = 62500 * ag());
      var n = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Hi(t, t.stylesheets), t.unsuspend)) {
            var u = t.unsuspend;
            t.unsuspend = null, u();
          }
        },
        (t.imgBytes > Ri ? 50 : 800) + e
      );
      return t.unsuspend = l, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(n);
      };
    } : null;
  }
  function sm(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Hi(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function iu() {
    this.count--, sm(this);
  }
  function Yg() {
    this.imgCount--, sm(this);
  }
  var Ui = null;
  function Hi(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Ui = /* @__PURE__ */ new Map(), e.forEach(Lg, t), Ui = null, iu.call(t));
  }
  function Lg(t, e) {
    if (!(e.state.loading & 4)) {
      var l = Ui.get(t);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), Ui.set(t, l);
        for (var n = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < n.length; u++) {
          var i = n[u];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") && (l.set(i.dataset.precedence, i), a = i);
        }
        a && l.set(null, a);
      }
      n = e.instance, i = n.getAttribute("data-precedence"), u = l.get(i) || a, u === a && l.set(null, n), l.set(i, n), this.count++, a = iu.bind(this), n.addEventListener("load", a), n.addEventListener("error", a), u ? u.parentNode.insertBefore(n, u.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(n, t.firstChild)), e.state.loading |= 4;
    }
  }
  var mn = {
    $$typeof: K,
    Provider: null,
    Consumer: null,
    _currentValue: sl,
    _currentValue2: sl,
    _threadCount: 0
  };
  function Gg(t, e, l, a, n, u, i, c, f) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = cc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = cc(0), this.hiddenUpdates = cc(null), this.identifierPrefix = a, this.onUncaughtError = n, this.onCaughtError = u, this.onRecoverableError = i, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = f, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function om(t, e, l, a, n, u, i, c, f, p, S, T) {
    return t = new Gg(
      t,
      e,
      l,
      i,
      f,
      p,
      S,
      T,
      c
    ), e = 1, u === !0 && (e |= 24), u = me(3, null, null, e), t.current = u, u.stateNode = t, e = Gc(), e.refCount++, t.pooledCache = e, e.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: e
    }, kc(u), t;
  }
  function rm(t) {
    return t ? (t = qa, t) : qa;
  }
  function fm(t, e, l, a, n, u) {
    n = rm(n), a.context === null ? a.context = n : a.pendingContext = n, a = Bl(e), a.payload = { element: l }, u = u === void 0 ? null : u, u !== null && (a.callback = u), l = ql(t, a, e), l !== null && (ye(l, t, e), Bn(l, t, e));
  }
  function dm(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function jo(t, e) {
    dm(t, e), (t = t.alternate) && dm(t, e);
  }
  function mm(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = ia(t, 67108864);
      e !== null && ye(e, t, 67108864), jo(t, 67108864);
    }
  }
  function hm(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = je();
      e = sc(e);
      var l = ia(t, e);
      l !== null && ye(l, t, e), jo(t, e);
    }
  }
  var hn = !0;
  function Xg(t, e, l, a) {
    var n = Y.T;
    Y.T = null;
    var u = J.p;
    try {
      J.p = 2, Ao(t, e, l, a);
    } finally {
      J.p = u, Y.T = n;
    }
  }
  function Qg(t, e, l, a) {
    var n = Y.T;
    Y.T = null;
    var u = J.p;
    try {
      J.p = 8, Ao(t, e, l, a);
    } finally {
      J.p = u, Y.T = n;
    }
  }
  function Ao(t, e, l, a) {
    if (hn) {
      var n = Oo(a);
      if (n === null)
        ro(
          t,
          e,
          a,
          Bi,
          l
        ), vm(t, a);
      else if (kg(
        n,
        t,
        e,
        l,
        a
      ))
        a.stopPropagation();
      else if (vm(t, a), e & 4 && -1 < Zg.indexOf(t)) {
        for (; n !== null; ) {
          var u = Ea(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var i = ea(u.pendingLanes);
                  if (i !== 0) {
                    var c = u;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; i; ) {
                      var f = 1 << 31 - Se(i);
                      c.entanglements[1] |= f, i &= ~f;
                    }
                    il(u), (vt & 6) === 0 && (Si = xe() + 500, Pn(0));
                  }
                }
                break;
              case 31:
              case 13:
                c = ia(u, 2), c !== null && ye(c, u, 2), Ti(), jo(u, 2);
            }
          if (u = Oo(a), u === null && ro(
            t,
            e,
            a,
            Bi,
            l
          ), u === n) break;
          n = u;
        }
        n !== null && a.stopPropagation();
      } else
        ro(
          t,
          e,
          a,
          null,
          l
        );
    }
  }
  function Oo(t) {
    return t = gc(t), Mo(t);
  }
  var Bi = null;
  function Mo(t) {
    if (Bi = null, t = la(t), t !== null) {
      var e = _(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (t = M(e), t !== null) return t;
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
    return Bi = t, null;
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
        switch (ah()) {
          case Po:
            return 2;
          case tr:
            return 8;
          case vu:
          case nh:
            return 32;
          case er:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Do = !1, Fl = null, Wl = null, Il = null, cu = /* @__PURE__ */ new Map(), su = /* @__PURE__ */ new Map(), Pl = [], Zg = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function vm(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        Fl = null;
        break;
      case "dragenter":
      case "dragleave":
        Wl = null;
        break;
      case "mouseover":
      case "mouseout":
        Il = null;
        break;
      case "pointerover":
      case "pointerout":
        cu.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        su.delete(e.pointerId);
    }
  }
  function ou(t, e, l, a, n, u) {
    return t === null || t.nativeEvent !== u ? (t = {
      blockedOn: e,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: u,
      targetContainers: [n]
    }, e !== null && (e = Ea(e), e !== null && mm(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, n !== null && e.indexOf(n) === -1 && e.push(n), t);
  }
  function kg(t, e, l, a, n) {
    switch (e) {
      case "focusin":
        return Fl = ou(
          Fl,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "dragenter":
        return Wl = ou(
          Wl,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "mouseover":
        return Il = ou(
          Il,
          t,
          e,
          l,
          a,
          n
        ), !0;
      case "pointerover":
        var u = n.pointerId;
        return cu.set(
          u,
          ou(
            cu.get(u) || null,
            t,
            e,
            l,
            a,
            n
          )
        ), !0;
      case "gotpointercapture":
        return u = n.pointerId, su.set(
          u,
          ou(
            su.get(u) || null,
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
    var e = la(t.target);
    if (e !== null) {
      var l = _(e);
      if (l !== null) {
        if (e = l.tag, e === 13) {
          if (e = M(l), e !== null) {
            t.blockedOn = e, sr(t.priority, function() {
              hm(l);
            });
            return;
          }
        } else if (e === 31) {
          if (e = R(l), e !== null) {
            t.blockedOn = e, sr(t.priority, function() {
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
  function qi(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var l = Oo(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        hc = a, l.target.dispatchEvent(a), hc = null;
      } else
        return e = Ea(l), e !== null && mm(e), t.blockedOn = l, !1;
      e.shift();
    }
    return !0;
  }
  function bm(t, e, l) {
    qi(t) && l.delete(e);
  }
  function Kg() {
    Do = !1, Fl !== null && qi(Fl) && (Fl = null), Wl !== null && qi(Wl) && (Wl = null), Il !== null && qi(Il) && (Il = null), cu.forEach(bm), su.forEach(bm);
  }
  function Vi(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Do || (Do = !0, o.unstable_scheduleCallback(
      o.unstable_NormalPriority,
      Kg
    )));
  }
  var Yi = null;
  function pm(t) {
    Yi !== t && (Yi = t, o.unstable_scheduleCallback(
      o.unstable_NormalPriority,
      function() {
        Yi === t && (Yi = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e], a = t[e + 1], n = t[e + 2];
          if (typeof a != "function") {
            if (Mo(a || l) === null)
              continue;
            break;
          }
          var u = Ea(l);
          u !== null && (t.splice(e, 3), e -= 3, ms(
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
  function gn(t) {
    function e(f) {
      return Vi(f, t);
    }
    Fl !== null && Vi(Fl, t), Wl !== null && Vi(Wl, t), Il !== null && Vi(Il, t), cu.forEach(e), su.forEach(e);
    for (var l = 0; l < Pl.length; l++) {
      var a = Pl[l];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < Pl.length && (l = Pl[0], l.blockedOn === null); )
      ym(l), l.blockedOn === null && Pl.shift();
    if (l = (t.ownerDocument || t).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var n = l[a], u = l[a + 1], i = n[de] || null;
        if (typeof u == "function")
          i || pm(l);
        else if (i) {
          var c = null;
          if (u && u.hasAttribute("formAction")) {
            if (n = u, i = u[de] || null)
              c = i.formAction;
            else if (Mo(n) !== null) continue;
          } else c = i.action;
          typeof c == "function" ? l[a + 1] = c : (l.splice(a, 3), a -= 3), pm(l);
        }
      }
  }
  function xm() {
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
  function Ro(t) {
    this._internalRoot = t;
  }
  Li.prototype.render = Ro.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(r(409));
    var l = e.current, a = je();
    fm(l, a, t, e, null, null);
  }, Li.prototype.unmount = Ro.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      fm(t.current, 2, null, t, null, null), Ti(), e[za] = null;
    }
  };
  function Li(t) {
    this._internalRoot = t;
  }
  Li.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = cr();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < Pl.length && e !== 0 && e < Pl[l].priority; l++) ;
      Pl.splice(l, 0, t), l === 0 && ym(t);
    }
  };
  var wm = v.version;
  if (wm !== "19.3.1")
    throw Error(
      r(
        527,
        wm,
        "19.3.1"
      )
    );
  J.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(r(188)) : (t = Object.keys(t).join(","), Error(r(268, t)));
    return t = A(e), t = t !== null ? z(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var Jg = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: Y,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Gi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Gi.isDisabled && Gi.supportsFiber)
      try {
        yn = Gi.inject(
          Jg
        ), we = Gi;
      } catch {
      }
  }
  return fu.createRoot = function(t, e) {
    if (!C(t)) throw Error(r(299));
    var l = !1, a = "", n = rd, u = fd, i = dd;
    return e != null && (e.unstable_strictMode === !0 && (l = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (n = e.onUncaughtError), e.onCaughtError !== void 0 && (u = e.onCaughtError), e.onRecoverableError !== void 0 && (i = e.onRecoverableError)), e = om(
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
      xm
    ), t[za] = e.current, oo(t), new Ro(e);
  }, fu.hydrateRoot = function(t, e, l) {
    if (!C(t)) throw Error(r(299));
    var a = !1, n = "", u = rd, i = fd, c = dd, f = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (u = l.onUncaughtError), l.onCaughtError !== void 0 && (i = l.onCaughtError), l.onRecoverableError !== void 0 && (c = l.onRecoverableError), l.formState !== void 0 && (f = l.formState)), e = om(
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
      xm
    ), e.context = rm(null), l = e.current, a = je(), a = sc(a), n = Bl(a), n.callback = null, ql(l, n, a), l = a, e.current.lanes = l, pn(e, l), il(e), t[za] = e.current, oo(t), new Li(e);
  }, fu.version = "19.3.1", fu;
}
var Om;
function nv() {
  if (Om) return Ho.exports;
  Om = 1;
  function o() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o);
      } catch (v) {
        console.error(v);
      }
  }
  return o(), Ho.exports = av(), Ho.exports;
}
var uv = nv(), P = ko();
const Qi = /* @__PURE__ */ Fg(P), Ym = P.createContext(null);
function iv() {
  return P.useContext(Ym) ?? void 0;
}
const cv = ({ container: o, children: v }) => /* @__PURE__ */ s.jsx(Ym.Provider, { value: o, children: v });
class sv extends P.Component {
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
      return /* @__PURE__ */ s.jsxs("div", { className: "p-4 rounded-xl border border-rose-500/30 bg-rose-950/40 text-rose-200 text-xs font-sans space-y-3 m-2 select-none", children: [
        /* @__PURE__ */ s.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-2 font-semibold text-rose-400", children: [
            /* @__PURE__ */ s.jsx("span", { className: "text-sm", children: "⚠️" }),
            /* @__PURE__ */ s.jsxs("span", { children: [
              v,
              " Render Failure"
            ] })
          ] }),
          /* @__PURE__ */ s.jsx(
            "button",
            {
              onClick: this.handleRetry,
              className: "px-2.5 py-1 text-[11px] font-medium rounded-md bg-rose-500/20 hover:bg-rose-500/30 active:bg-rose-500/40 text-rose-300 border border-rose-500/30 transition-colors",
              children: "Retry Render"
            }
          )
        ] }),
        /* @__PURE__ */ s.jsx("p", { className: "font-mono text-[11px] text-rose-300/80 bg-rose-950/60 p-2 rounded border border-rose-900/50 break-all", children: d }),
        /* @__PURE__ */ s.jsx("p", { className: "text-[10px] text-rose-400/60", children: "The rest of your Home Assistant dashboard remains active. If this error persists, inspect your browser console logs for the full trace." })
      ] });
    }
    return this.props.children;
  }
}
function ov(o) {
  const v = new CSSStyleSheet();
  try {
    v.replaceSync(o);
  } catch (d) {
    console.warn("[HassBridge] Failed to construct CSSStyleSheet synchronously:", d);
  }
  return v;
}
function rv(o, v, d) {
  if ("adoptedStyleSheets" in o && Array.isArray(o.adoptedStyleSheets))
    o.adoptedStyleSheets = [...o.adoptedStyleSheets, v];
  else {
    const r = document.createElement("style");
    r.textContent = d, o.appendChild(r);
  }
}
function Lm(o) {
  const { component: v, styles: d, onHassChange: r, cardSize: C = 4, getStubConfig: _ } = o, M = ov(d);
  class R extends HTMLElement {
    constructor() {
      super(), this._shadowRoot = this.attachShadow({ mode: "open" }), rv(this._shadowRoot, M, d), this._appContainer = document.createElement("div"), this._appContainer.className = "ha-react-app-root w-full min-h-full dark", this._portalContainer = document.createElement("div"), this._portalContainer.className = "ha-react-portal-root dark", this._shadowRoot.appendChild(this._appContainer), this._shadowRoot.appendChild(this._portalContainer);
    }
    // --- Home Assistant Card Lifecycle ---
    setConfig(A) {
      this._config = A, this._render();
    }
    getCardSize() {
      return typeof C == "function" && this._config ? C(this._config) : typeof C == "number" ? C : 4;
    }
    static getStubConfig(A, z) {
      return _ ? _(A, z) : {};
    }
    // --- Home Assistant Panel & Card State Sync ---
    set hass(A) {
      this._hass = A, this._syncTheme(), r && r(A), this._render();
    }
    set narrow(A) {
      this._narrow = A, this._render();
    }
    set panel(A) {
      this._panel = A, this._render();
    }
    // --- Web Component Mount / Unmount ---
    connectedCallback() {
      this._root || (this._root = uv.createRoot(this._appContainer)), this._syncTheme(), this._render();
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
      }, z = v.displayName || v.name || "OpenHVAC";
      this._root.render(
        /* @__PURE__ */ s.jsx(sv, { name: z, children: /* @__PURE__ */ s.jsx(cv, { container: this._portalContainer, children: /* @__PURE__ */ s.jsx(v, { ...A }) }) })
      );
    }
  }
  return R;
}
const Mm = (o) => {
  let v;
  const d = /* @__PURE__ */ new Set(), r = (A, z) => {
    const h = typeof A == "function" ? A(v) : A;
    if (!Object.is(h, v)) {
      const j = v;
      v = z ?? (typeof h != "object" || h === null) ? h : Object.assign({}, v, h), d.forEach((H) => H(v, j));
    }
  }, C = () => v, R = { setState: r, getState: C, getInitialState: () => D, subscribe: (A) => (d.add(A), () => d.delete(A)) }, D = v = o(r, C, R);
  return R;
}, fv = ((o) => o ? Mm(o) : Mm), dv = (o) => o;
function mv(o, v = dv) {
  const d = Qi.useSyncExternalStore(
    o.subscribe,
    Qi.useCallback(() => v(o.getState()), [o, v]),
    () => v(o.getInitialState())
  );
  return Qi.useDebugValue(d), d;
}
const Dm = (o) => {
  const v = fv(o), d = (r) => mv(v, r);
  return Object.assign(d, v), d;
}, hv = ((o) => o ? Dm(o) : Dm);
async function Nl(o, v) {
  if (!o?.connection) return null;
  try {
    return await o.connection.sendMessagePromise(v);
  } catch (d) {
    return console.error(`WebSocket RPC failed [${v.type}]:`, d), null;
  }
}
function Xi(o, v, d) {
  const r = { ...v }, C = { ...d };
  for (const _ of o)
    r[_.node_id] || (r[_.node_id] = _.brand), C[_.node_id] || (C[_.node_id] = _.latest_version || _.installed_version);
  return { brands: r, versions: C };
}
const oe = hv((o, v) => ({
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
    o({ hass: d });
  },
  setSearchQuery: (d) => o({ searchQuery: d }),
  setFilterStatus: (d) => o({ filterStatus: d }),
  toggleAccordion: (d) => {
    const { expandedNodes: r, fleetNodes: C, probeNode: _ } = v(), M = new Set(r);
    if (M.has(d))
      M.delete(d);
    else {
      M.add(d);
      const R = C.find((D) => D.node_id === d);
      R && _(R.entry_id);
    }
    o({ expandedNodes: M });
  },
  expandAll: () => {
    const { fleetNodes: d } = v();
    o({ expandedNodes: new Set(d.map((r) => r.node_id)) });
  },
  collapseAll: () => {
    o({ expandedNodes: /* @__PURE__ */ new Set() });
  },
  setActiveModal: (d, r = null) => {
    o({ activeModal: { type: d, node: r } });
  },
  setSelectedBrand: (d, r) => {
    o((C) => ({
      selectedBrands: { ...C.selectedBrands, [d]: r }
    }));
  },
  setSelectedVersion: (d, r) => {
    o((C) => ({
      selectedVersions: { ...C.selectedVersions, [d]: r }
    }));
  },
  subscribeFleet: async () => {
    const { hass: d, fetchFleet: r } = v();
    if (!d?.connection) return () => {
    };
    o({ isLoading: !0 });
    try {
      return await d.connection.subscribeMessage(
        (_) => {
          if (_ && typeof _ == "object" && "event" in _) {
            const A = _.event, z = _.data;
            if (A === "snapshot") {
              const h = z?.managed_nodes || _.managed_nodes || [], j = z?.unmanaged_candidates || _.unmanaged_candidates || [], H = z?.summary || _.summary || null;
              o((Q) => {
                const { brands: ft, versions: W } = Xi(
                  h,
                  Q.selectedBrands,
                  Q.selectedVersions
                );
                return {
                  fleetNodes: h,
                  unmanagedCandidates: j,
                  fleetSummary: H || Q.fleetSummary,
                  isLoading: !1,
                  selectedBrands: ft,
                  selectedVersions: W
                };
              });
              return;
            }
            if (A === "ota_progress" && z) {
              o((h) => ({
                fleetNodes: h.fleetNodes.map(
                  (j) => j.node_id === z.node_id || j.entry_id === z.entry_id ? {
                    ...j,
                    ota_in_progress: z.in_progress,
                    ota_progress: z.progress,
                    status_message: z.status
                  } : j
                )
              }));
              return;
            }
            if (A === "node_status" && z) {
              o((h) => ({
                fleetNodes: h.fleetNodes.map(
                  (j) => j.node_id === z.node_id || j.entry_id === z.entry_id ? {
                    ...j,
                    is_online: z.is_online,
                    latency_ms: z.latency_ms ?? j.latency_ms
                  } : j
                )
              }));
              return;
            }
            if (A === "node_registered" && z?.node) {
              const h = z.node;
              o((j) => {
                const Q = j.fleetNodes.some((ot) => ot.node_id === h.node_id) ? j.fleetNodes.map((ot) => ot.node_id === h.node_id ? h : ot) : [...j.fleetNodes, h], { brands: ft, versions: W } = Xi(
                  Q,
                  j.selectedBrands,
                  j.selectedVersions
                );
                return {
                  fleetNodes: Q,
                  selectedBrands: ft,
                  selectedVersions: W
                };
              });
              return;
            }
            if (A === "node_unregistered" && z) {
              o((h) => ({
                fleetNodes: h.fleetNodes.filter(
                  (j) => j.node_id !== z.node_id && j.entry_id !== z.entry_id
                )
              }));
              return;
            }
            if (A === "node_updated" && z?.node) {
              const h = z.node;
              o((j) => ({
                fleetNodes: j.fleetNodes.map(
                  (H) => H.node_id === h.node_id ? h : H
                )
              }));
              return;
            }
            if (A === "candidates_updated" && z) {
              o({ unmanagedCandidates: z.candidates || [] });
              return;
            }
          }
          const M = _?.managed_nodes || [], R = _?.unmanaged_candidates || [], D = _?.summary || null;
          o((A) => {
            const { brands: z, versions: h } = Xi(
              M,
              A.selectedBrands,
              A.selectedVersions
            );
            return {
              fleetNodes: M,
              unmanagedCandidates: R,
              fleetSummary: D || A.fleetSummary,
              isLoading: !1,
              selectedBrands: z,
              selectedVersions: h
            };
          });
        },
        { type: "linkerlabs/fleet/subscribe" }
      );
    } catch (C) {
      return console.warn("WebSocket subscription fallback to polling:", C), await r(), () => {
      };
    }
  },
  fetchFleet: async (d = !1) => {
    const { hass: r } = v();
    d || o({ isLoading: !0 });
    const C = await Nl(r, {
      type: "linkerlabs/fleet/get_devices"
    });
    if (!C) {
      o({ isLoading: !1 });
      return;
    }
    const _ = C.managed_nodes || [], M = C.unmanaged_candidates || [], R = C.summary || null;
    o((D) => {
      const { brands: A, versions: z } = Xi(
        _,
        D.selectedBrands,
        D.selectedVersions
      );
      return {
        fleetNodes: _,
        unmanagedCandidates: M,
        fleetSummary: R || D.fleetSummary,
        isLoading: !1,
        selectedBrands: A,
        selectedVersions: z
      };
    });
  },
  refreshFleet: async () => {
    o({ isRefreshing: !0 }), await Nl(v().hass, { type: "linkerlabs/fleet/refresh" }), o({ isRefreshing: !1 });
  },
  probeNode: async (d) => {
    const r = { type: "linkerlabs/fleet/probe_node" };
    d && (r.entry_id = d), await Nl(v().hass, r);
  },
  flashNode: async (d) => {
    const { hass: r, selectedBrands: C, selectedVersions: _ } = v();
    if (!r?.connection) return;
    const M = C[d.node_id] || d.brand, R = _[d.node_id] || d.latest_version;
    o((D) => ({
      submitting: { ...D.submitting, [d.node_id]: !0 },
      errors: { ...D.errors, [d.node_id]: "" }
    }));
    try {
      await r.connection.sendMessagePromise({
        type: "linkerlabs/fleet/flash_node",
        entry_id: d.entry_id,
        target_brand: M,
        target_version: R
      });
    } catch (D) {
      const A = D instanceof Error ? D.message : String(D);
      o((z) => ({
        errors: { ...z.errors, [d.node_id]: A }
      }));
    } finally {
      o((D) => ({
        submitting: { ...D.submitting, [d.node_id]: !1 }
      }));
    }
  },
  flashEntity: async (d, r, C) => {
    const { hass: _ } = v();
    if (_) {
      o((M) => ({
        submitting: { ...M.submitting, [d]: !0 },
        errors: { ...M.errors, [d]: "" }
      }));
      try {
        await _.callService("linkerlabs", "flash_firmware", {
          entity_id: d,
          target_brand: r,
          target_version: C
        });
      } catch (M) {
        const R = M instanceof Error ? M.message : String(M);
        o((D) => ({
          errors: { ...D.errors, [d]: R }
        }));
      } finally {
        o((M) => ({
          submitting: { ...M.submitting, [d]: !1 }
        }));
      }
    }
  },
  restartNode: async (d) => (await Nl(v().hass, {
    type: "linkerlabs/fleet/restart_node",
    entry_id: d
  }))?.success ?? !1,
  rollbackNode: async (d) => (await Nl(v().hass, {
    type: "linkerlabs/fleet/rollback_node",
    entry_id: d
  }))?.success ?? !1,
  cancelFlash: async (d) => (await Nl(v().hass, {
    type: "linkerlabs/fleet/cancel_flash",
    entry_id: d
  }))?.success ?? !1,
  adoptCandidate: async (d) => (await Nl(v().hass, {
    type: "linkerlabs/fleet/adopt_node",
    candidate_id: d
  }))?.success ?? !1,
  batchFlash: async (d, r, C) => {
    const _ = { type: "linkerlabs/fleet/batch_flash" };
    d && (_.target_version = d), r && (_.target_brand = r), C && C.length > 0 && (_.node_ids = C), await Nl(v().hass, _);
  },
  getReleaseNotes: async (d) => {
    const { hass: r, changelogCache: C } = v(), _ = d || "latest";
    if (C[_])
      return C[_];
    const M = { type: "linkerlabs/fleet/get_release_notes" };
    d && (M.version = d);
    const R = await Nl(r, M);
    return R?.release_notes && o((D) => ({
      changelogCache: { ...D.changelogCache, [_]: R.release_notes }
    })), R?.release_notes ?? null;
  }
}));
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gv = (o) => o.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Gm = (...o) => o.filter((v, d, r) => !!v && v.trim() !== "" && r.indexOf(v) === d).join(" ").trim();
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var vv = {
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
const yv = P.forwardRef(
  ({
    color: o = "currentColor",
    size: v = 24,
    strokeWidth: d = 2,
    absoluteStrokeWidth: r,
    className: C = "",
    children: _,
    iconNode: M,
    ...R
  }, D) => P.createElement(
    "svg",
    {
      ref: D,
      ...vv,
      width: v,
      height: v,
      stroke: o,
      strokeWidth: r ? Number(d) * 24 / Number(v) : d,
      className: Gm("lucide", C),
      ...R
    },
    [
      ...M.map(([A, z]) => P.createElement(A, z)),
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
const St = (o, v) => {
  const d = P.forwardRef(
    ({ className: r, ...C }, _) => P.createElement(yv, {
      ref: _,
      iconNode: v,
      className: Gm(`lucide-${gv(o)}`, r),
      ...C
    })
  );
  return d.displayName = `${o}`, d;
};
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bv = [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
], Ko = St("Activity", bv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pv = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m4.9 4.9 14.2 14.2", key: "1m5liu" }]
], xv = St("Ban", pv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wv = [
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
], Sv = St("Cable", wv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _v = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], Wi = St("Check", _v);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Nv = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], Jo = St("ChevronDown", Nv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Tv = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]], zv = St("ChevronUp", Tv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ev = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
], Cv = St("CircleAlert", Ev);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jv = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], Av = St("CircleCheck", jv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ov = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
], Mv = St("Clock", Ov);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Dv = [
  ["path", { d: "M12 13v8", key: "1l5pq0" }],
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "m8 17 4-4 4 4", key: "1quai1" }]
], Rv = St("CloudUpload", Dv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Uv = [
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
], Ii = St("Cpu", Uv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Hv = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
], Xm = St("FileText", Hv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Bv = [
  ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
  ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
], qv = St("Gauge", Bv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Vv = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
], Yv = St("History", Vv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Lv = [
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
], Qm = St("Layers", Lv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Gv = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]], Zi = St("LoaderCircle", Gv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xv = [
  ["path", { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9", key: "1vaf9d" }],
  ["path", { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5", key: "u1ii0m" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ["path", { d: "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5", key: "1j5fej" }],
  ["path", { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19", key: "10b0cb" }]
], Rm = St("Radio", Xv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qv = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], Zv = St("RefreshCw", Qv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const kv = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], $o = St("RotateCcw", kv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Kv = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
], Jv = St("Search", Kv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $v = [
  ["path", { d: "M7 2h13a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-5", key: "bt2siv" }],
  ["path", { d: "M10 10 2.5 2.5C2 2 2 2.5 2 5v3a2 2 0 0 0 2 2h6z", key: "1hjrv1" }],
  ["path", { d: "M22 17v-1a2 2 0 0 0-2-2h-1", key: "1iynyr" }],
  ["path", { d: "M4 14a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16.5l1-.5.5.5-8-8H4z", key: "161ggg" }],
  ["path", { d: "M6 18h.01", key: "uhywen" }],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
], Fv = St("ServerOff", $v);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Wv = [
  ["rect", { width: "20", height: "8", x: "2", y: "2", rx: "2", ry: "2", key: "ngkwjq" }],
  ["rect", { width: "20", height: "8", x: "2", y: "14", rx: "2", ry: "2", key: "iecqi9" }],
  ["line", { x1: "6", x2: "6.01", y1: "6", y2: "6", key: "16zg32" }],
  ["line", { x1: "6", x2: "6.01", y1: "18", y2: "18", key: "nzw8ys" }]
], Iv = St("Server", Wv);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Pv = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], Go = St("ShieldCheck", Pv);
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
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
], ey = St("Sparkles", ty);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ly = [
  ["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]
], ay = St("Thermometer", ly);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ny = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
], Zm = St("TriangleAlert", ny);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const uy = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
], iy = St("Wifi", uy);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const cy = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], sy = St("X", cy);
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
], km = St("Zap", oy), ry = ({ fleetNodes: o }) => {
  const v = o.filter((M) => M.is_online !== !1).length, d = o.length - v, r = o.filter(
    (M) => M.latest_version && M.latest_version !== M.installed_version
  ).length, C = d === 0 ? "success" : v > 0 ? "warning" : "error", _ = o.length === 0 ? "0 Nodes" : d === 0 ? `${v} Online` : v === 0 ? `${d} Offline` : `${v} Online • ${d} Offline`;
  return /* @__PURE__ */ s.jsxs("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-3 mb-6", children: [
    /* @__PURE__ */ s.jsxs("div", { className: "rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 flex flex-col justify-between shadow-sm", children: [
      /* @__PURE__ */ s.jsxs("div", { className: "flex items-center justify-between text-muted-foreground text-xs font-medium", children: [
        /* @__PURE__ */ s.jsx("span", { children: "Managed Nodes" }),
        /* @__PURE__ */ s.jsx(Iv, { className: "h-3.5 w-3.5 opacity-60" })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "mt-2 flex items-center gap-2", children: [
        /* @__PURE__ */ s.jsx(
          "span",
          {
            className: `inline-block h-2 w-2 rounded-full ${C === "success" ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]" : C === "warning" ? "bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.6)]" : "bg-rose-400 shadow-[0_0_8px_rgba(244,63,94,0.6)]"}`
          }
        ),
        /* @__PURE__ */ s.jsx("span", { className: "text-sm font-semibold text-foreground", children: _ })
      ] })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 flex flex-col justify-between shadow-sm", children: [
      /* @__PURE__ */ s.jsxs("div", { className: "flex items-center justify-between text-muted-foreground text-xs font-medium", children: [
        /* @__PURE__ */ s.jsx("span", { children: "Firmware Lifecycle" }),
        /* @__PURE__ */ s.jsx(Ko, { className: "h-3.5 w-3.5 opacity-60" })
      ] }),
      /* @__PURE__ */ s.jsx("div", { className: "mt-2", children: /* @__PURE__ */ s.jsx(
        "span",
        {
          className: `text-sm font-semibold ${r > 0 ? "text-amber-400" : "text-emerald-400"}`,
          children: r > 0 ? `${r} Update Available` : "All Up to Date"
        }
      ) })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 flex flex-col justify-between shadow-sm", children: [
      /* @__PURE__ */ s.jsxs("div", { className: "flex items-center justify-between text-muted-foreground text-xs font-medium", children: [
        /* @__PURE__ */ s.jsx("span", { children: "LAN Socket Push" }),
        /* @__PURE__ */ s.jsx(Ii, { className: "h-3.5 w-3.5 opacity-60" })
      ] }),
      /* @__PURE__ */ s.jsx("div", { className: "mt-2 text-sm font-semibold text-foreground", children: "Port 3232 (Direct)" })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 flex flex-col justify-between shadow-sm", children: [
      /* @__PURE__ */ s.jsxs("div", { className: "flex items-center justify-between text-muted-foreground text-xs font-medium", children: [
        /* @__PURE__ */ s.jsx("span", { children: "Hardware Profile" }),
        /* @__PURE__ */ s.jsx(Go, { className: "h-3.5 w-3.5 opacity-60" })
      ] }),
      /* @__PURE__ */ s.jsx("div", { className: "mt-2 text-sm font-semibold text-foreground", children: "Rev 1.0 (ESP32)" })
    ] })
  ] });
};
function Km(o) {
  var v, d, r = "";
  if (typeof o == "string" || typeof o == "number") r += o;
  else if (typeof o == "object") if (Array.isArray(o)) {
    var C = o.length;
    for (v = 0; v < C; v++) o[v] && (d = Km(o[v])) && (r && (r += " "), r += d);
  } else for (d in o) o[d] && (r && (r += " "), r += d);
  return r;
}
function Jm() {
  for (var o, v, d = 0, r = "", C = arguments.length; d < C; d++) (o = arguments[d]) && (v = Km(o)) && (r && (r += " "), r += v);
  return r;
}
const Um = (o) => typeof o == "boolean" ? `${o}` : o === 0 ? "0" : o, Hm = Jm, $m = (o, v) => (d) => {
  var r;
  if (v?.variants == null) return Hm(o, d?.class, d?.className);
  const { variants: C, defaultVariants: _ } = v, M = Object.keys(C).map((A) => {
    const z = d?.[A], h = _?.[A];
    if (z === null) return null;
    const j = Um(z) || Um(h);
    return C[A][j];
  }), R = d && Object.entries(d).reduce((A, z) => {
    let [h, j] = z;
    return j === void 0 || (A[h] = j), A;
  }, {}), D = v == null || (r = v.compoundVariants) === null || r === void 0 ? void 0 : r.reduce((A, z) => {
    let { class: h, className: j, ...H } = z;
    return Object.entries(H).every((Q) => {
      let [ft, W] = Q;
      return Array.isArray(W) ? W.includes({
        ..._,
        ...R
      }[ft]) : {
        ..._,
        ...R
      }[ft] === W;
    }) ? [
      ...A,
      h,
      j
    ] : A;
  }, []);
  return Hm(o, M, D, d?.class, d?.className);
};
function fe(...o) {
  return Jm(o);
}
const fy = $m(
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
), re = P.forwardRef(
  ({ className: o, variant: v, size: d, ...r }, C) => /* @__PURE__ */ s.jsx(
    "button",
    {
      className: fe(fy({ variant: v, size: d, className: o })),
      ref: C,
      ...r
    }
  )
);
re.displayName = "Button";
const dy = ({ candidates: o }) => {
  const v = oe((R) => R.adoptCandidate), [d, r] = P.useState(null), [C, _] = P.useState(/* @__PURE__ */ new Set());
  if (!o || o.length === 0) return null;
  const M = async (R) => {
    r(R.entry_id);
    try {
      await v(R.entry_id) && _((A) => /* @__PURE__ */ new Set([...A, R.entry_id]));
    } finally {
      r(null);
    }
  };
  return /* @__PURE__ */ s.jsx("div", { className: "mb-6 space-y-2", children: o.map((R) => {
    const D = d === R.entry_id, A = C.has(R.entry_id);
    return /* @__PURE__ */ s.jsxs(
      "div",
      {
        className: "rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3",
        children: [
          /* @__PURE__ */ s.jsxs("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ s.jsx("div", { className: "p-2 rounded-lg bg-amber-500/20 text-amber-400 shrink-0", children: /* @__PURE__ */ s.jsx(km, { className: "h-4 w-4" }) }),
            /* @__PURE__ */ s.jsxs("div", { children: [
              /* @__PURE__ */ s.jsxs("div", { className: "text-sm font-semibold text-amber-300 flex items-center gap-2", children: [
                /* @__PURE__ */ s.jsxs("span", { children: [
                  "Unmanaged Controller Detected: ",
                  R.title
                ] }),
                /* @__PURE__ */ s.jsx("span", { className: "font-mono text-xs px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-200", children: R.brand.toUpperCase() })
              ] }),
              /* @__PURE__ */ s.jsxs("div", { className: "text-xs text-amber-200/80 mt-0.5", children: [
                "Host: ",
                /* @__PURE__ */ s.jsx("span", { className: "font-mono text-amber-100", children: R.host }),
                " • MAC:",
                " ",
                /* @__PURE__ */ s.jsx("span", { className: "font-mono text-amber-100", children: R.mac }),
                ". Ready for LinkerLabs supervisor adoption."
              ] })
            ] })
          ] }),
          /* @__PURE__ */ s.jsxs(
            re,
            {
              size: "sm",
              disabled: D || A,
              onClick: () => M(R),
              className: "text-xs bg-amber-600 hover:bg-amber-500 text-white shrink-0 font-medium flex items-center gap-1.5 self-start sm:self-center",
              children: [
                D ? /* @__PURE__ */ s.jsx(Zi, { className: "h-3.5 w-3.5 animate-spin" }) : A ? /* @__PURE__ */ s.jsx(Wi, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
                /* @__PURE__ */ s.jsx("span", { children: A ? "Adopted" : D ? "Adopting..." : "Adopt into LinkerLabs" })
              ]
            }
          )
        ]
      },
      R.entry_id
    );
  }) });
}, my = $m(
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
function Tl({ className: o, variant: v, ...d }) {
  return /* @__PURE__ */ s.jsx("div", { className: fe(my({ variant: v }), o), ...d });
}
function hy(o) {
  if (o == null || o === "") return "N/A";
  const v = typeof o == "number" ? o : parseInt(String(o), 10);
  if (isNaN(v)) return String(o);
  const d = Math.floor(v / 3600), r = Math.floor(v % 3600 / 60);
  return d > 24 ? `${Math.floor(d / 24)}d ${d % 24}h` : `${d}h ${r}m`;
}
function gy(o) {
  return {
    mitsubishi: "Mitsubishi Electric (CN105)",
    daikin: "Daikin (S21)",
    midea: "Midea / Carrier / Pioneer",
    panasonic: "Panasonic (CZ-TACG1)",
    hisense: "Hisense (UART)"
  }[o.toLowerCase()] || o.toUpperCase();
}
function vy(o) {
  if (o == null || o === "")
    return { bars: 0, label: "Unknown", raw: "N/A", color: "text-slate-500" };
  const v = String(o), d = typeof o == "number" ? o : parseInt(v, 10);
  return isNaN(d) ? { bars: 0, label: v, raw: v, color: "text-slate-500" } : d >= -60 ? { bars: 4, label: `${d} dBm (Excellent)`, raw: `${d} dBm`, color: "text-emerald-400" } : d >= -70 ? { bars: 3, label: `${d} dBm (Good)`, raw: `${d} dBm`, color: "text-emerald-400" } : d >= -80 ? { bars: 2, label: `${d} dBm (Fair)`, raw: `${d} dBm`, color: "text-amber-400" } : { bars: 1, label: `${d} dBm (Weak)`, raw: `${d} dBm`, color: "text-rose-400" };
}
function yy(o) {
  if (o == null || o === "")
    return { status: "normal", label: "N/A", volts: null, badgeClass: "text-slate-400" };
  const v = typeof o == "number" ? o : parseFloat(String(o));
  return isNaN(v) ? { status: "normal", label: String(o), volts: null, badgeClass: "text-slate-400" } : v >= 3.15 && v <= 3.45 ? { status: "normal", label: `${v.toFixed(2)}V`, volts: v, badgeClass: "text-emerald-400" } : v >= 3 && v <= 3.6 ? { status: "warning", label: `${v.toFixed(2)}V (Marginal)`, volts: v, badgeClass: "text-amber-400" } : { status: "critical", label: `${v.toFixed(2)}V (Fault)`, volts: v, badgeClass: "text-rose-400 font-bold" };
}
const Fm = P.forwardRef(
  ({ className: o, value: v = 0, ...d }, r) => /* @__PURE__ */ s.jsx(
    "div",
    {
      ref: r,
      role: "progressbar",
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": v,
      className: fe(
        "relative h-2.5 w-full overflow-hidden rounded-full bg-slate-800/80 border border-slate-700/50",
        o
      ),
      ...d,
      children: /* @__PURE__ */ s.jsx(
        "div",
        {
          className: "h-full bg-gradient-to-r from-sky-500 to-blue-600 transition-all duration-300",
          style: { width: `${Math.min(Math.max(v || 0, 0), 100)}%` }
        }
      )
    }
  )
);
Fm.displayName = "Progress";
const du = P.createContext({
  open: !1,
  setOpen: () => {
  }
}), Bm = ({ value: o, onValueChange: v, disabled: d, children: r }) => {
  const [C, _] = P.useState(!1);
  return /* @__PURE__ */ s.jsx(
    du.Provider,
    {
      value: {
        value: o,
        onValueChange: v,
        open: C,
        setOpen: _,
        disabled: d
      },
      children: /* @__PURE__ */ s.jsx("div", { className: "relative w-full", children: r })
    }
  );
}, qm = ({ placeholder: o }) => {
  const { value: v } = P.useContext(du);
  return /* @__PURE__ */ s.jsx("span", { className: "truncate block", children: v || o || "Select option..." });
}, Xo = P.forwardRef(({ className: o, children: v, ...d }, r) => {
  const { open: C, setOpen: _, disabled: M } = P.useContext(du);
  return /* @__PURE__ */ s.jsxs(
    "button",
    {
      ref: r,
      type: "button",
      disabled: M,
      onClick: () => !M && _(!C),
      className: fe(
        "flex h-9 w-full items-center justify-between rounded-md border border-slate-700 bg-slate-900/90 px-3 py-2 text-sm text-foreground shadow-sm placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-sky-500 disabled:cursor-not-allowed disabled:opacity-50",
        o
      ),
      ...d,
      children: [
        /* @__PURE__ */ s.jsx("div", { className: "flex-1 text-left truncate", children: v }),
        /* @__PURE__ */ s.jsx(
          Jo,
          {
            className: fe(
              "h-4 w-4 opacity-50 ml-2 shrink-0 transition-transform duration-150",
              C && "rotate-180"
            )
          }
        )
      ]
    }
  );
});
Xo.displayName = "SelectTrigger";
const Qo = P.forwardRef(({ className: o, children: v, ...d }, r) => {
  const { open: C, setOpen: _ } = P.useContext(du), M = P.useRef(null);
  return P.useEffect(() => {
    if (!C) return;
    const R = (A) => {
      const z = A.composedPath();
      if (M.current && !z.includes(M.current)) {
        const h = M.current.parentElement;
        (!h || !z.includes(h)) && _(!1);
      }
    }, D = (A) => {
      A.key === "Escape" && _(!1);
    };
    return window.addEventListener("pointerdown", R), window.addEventListener("keydown", D), () => {
      window.removeEventListener("pointerdown", R), window.removeEventListener("keydown", D);
    };
  }, [C, _]), C ? /* @__PURE__ */ s.jsx(
    "div",
    {
      ref: (R) => {
        M.current = R, typeof r == "function" ? r(R) : r && (r.current = R);
      },
      className: fe(
        "absolute top-full left-0 mt-1 z-50 w-full min-w-[8rem] max-h-60 overflow-y-auto rounded-md border border-slate-700 bg-slate-900 text-foreground shadow-xl p-1 animate-in fade-in zoom-in-95 duration-100",
        o
      ),
      ...d,
      children: v
    }
  ) : null;
});
Qo.displayName = "SelectContent";
const by = P.forwardRef(({ className: o, ...v }, d) => /* @__PURE__ */ s.jsx(
  "div",
  {
    ref: d,
    className: fe(
      "px-2 py-1.5 text-xs font-semibold text-muted-foreground",
      o
    ),
    ...v
  }
));
by.displayName = "SelectLabel";
const Zo = P.forwardRef(({ className: o, children: v, value: d, ...r }, C) => {
  const { value: _, onValueChange: M, setOpen: R } = P.useContext(du), D = _ === d;
  return /* @__PURE__ */ s.jsxs(
    "div",
    {
      ref: C,
      role: "option",
      "aria-selected": D,
      onClick: () => {
        M?.(d), R(!1);
      },
      className: fe(
        "relative flex w-full cursor-pointer select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none hover:bg-slate-800 hover:text-white transition-colors",
        D && "bg-slate-800 text-sky-400 font-medium",
        o
      ),
      ...r,
      children: [
        /* @__PURE__ */ s.jsx("span", { className: "truncate", children: v }),
        D && /* @__PURE__ */ s.jsx("span", { className: "absolute right-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ s.jsx(Wi, { className: "h-4 w-4 text-sky-400" }) })
      ]
    }
  );
});
Zo.displayName = "SelectItem";
const py = P.forwardRef(({ className: o, ...v }, d) => /* @__PURE__ */ s.jsx(
  "div",
  {
    ref: d,
    className: fe("-mx-1 my-1 h-px bg-slate-800", o),
    ...v
  }
));
py.displayName = "SelectSeparator";
const Wm = ({
  currentBrand: o,
  currentVersion: v,
  latestVersion: d,
  availableBrands: r,
  availableVersions: C,
  isOnline: _,
  isFlashing: M,
  progress: R,
  statusMessage: D,
  selectedBrand: A,
  selectedVersion: z,
  isSubmitting: h,
  errorMessage: j,
  onBrandChange: H,
  onVersionChange: Q,
  onFlash: ft,
  buttonLabel: W,
  compact: ot = !1
}) => {
  const Nt = A.toLowerCase() === o.toLowerCase() && z.toLowerCase() === v.toLowerCase(), $t = r.length > 0 ? r : [o], Xt = C.length > 0 ? C : [v];
  return /* @__PURE__ */ s.jsxs("div", { className: "space-y-3 font-sans", children: [
    !ot && /* @__PURE__ */ s.jsxs("div", { className: "text-xs font-semibold text-slate-400 flex items-center gap-1.5 mb-1", children: [
      /* @__PURE__ */ s.jsx(Ii, { className: "h-3.5 w-3.5 text-sky-400" }),
      /* @__PURE__ */ s.jsx("span", { children: "Firmware Lifecycle & Differential Flashing" })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5", children: [
      /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx("label", { className: "text-[11px] font-medium text-muted-foreground mb-1 block", children: "HVAC Protocol Engine" }),
        /* @__PURE__ */ s.jsxs(
          Bm,
          {
            value: A,
            disabled: M || h,
            onValueChange: H,
            children: [
              /* @__PURE__ */ s.jsx(Xo, { children: /* @__PURE__ */ s.jsx(qm, { placeholder: "Select HVAC brand" }) }),
              /* @__PURE__ */ s.jsx(Qo, { children: $t.map((jt) => /* @__PURE__ */ s.jsx(Zo, { value: jt, children: gy(jt) }, jt)) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx("label", { className: "text-[11px] font-medium text-muted-foreground mb-1 block", children: "Target Release" }),
        /* @__PURE__ */ s.jsxs(
          Bm,
          {
            value: z,
            disabled: M || h,
            onValueChange: Q,
            children: [
              /* @__PURE__ */ s.jsx(Xo, { children: /* @__PURE__ */ s.jsx(qm, { placeholder: "Select release" }) }),
              /* @__PURE__ */ s.jsx(Qo, { children: Xt.map((jt) => /* @__PURE__ */ s.jsxs(Zo, { value: jt, children: [
                jt,
                " ",
                jt === d ? "(Latest)" : ""
              ] }, jt)) })
            ]
          }
        )
      ] })
    ] }),
    M ? /* @__PURE__ */ s.jsxs("div", { className: "rounded-lg bg-slate-950/80 border border-sky-500/30 p-3 space-y-2", children: [
      /* @__PURE__ */ s.jsxs("div", { className: "flex items-center justify-between text-xs font-medium text-sky-300", children: [
        /* @__PURE__ */ s.jsxs("span", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ s.jsx("span", { className: "h-2 w-2 rounded-full bg-sky-400 animate-ping" }),
          D || `Flashing target partition (${R}%)...`
        ] }),
        /* @__PURE__ */ s.jsxs("span", { className: "font-mono", children: [
          R,
          "%"
        ] })
      ] }),
      /* @__PURE__ */ s.jsx(Fm, { value: R })
    ] }) : /* @__PURE__ */ s.jsxs(
      re,
      {
        variant: "flash",
        size: "default",
        className: "w-full flex items-center justify-center gap-2",
        disabled: !_ || Nt || h,
        onClick: ft,
        children: [
          /* @__PURE__ */ s.jsx(Rv, { className: "h-4 w-4" }),
          _ ? Nt ? "Target Protocol Engine Already Active" : W || "Flash Engine via LAN (Port 3232)" : "Device Offline (Port 3232 Unreachable)"
        ]
      }
    ),
    j && /* @__PURE__ */ s.jsxs("div", { className: "rounded-md border border-rose-500/30 bg-rose-500/10 p-2.5 text-xs text-rose-300 flex items-center gap-2", children: [
      /* @__PURE__ */ s.jsx(Cv, { className: "h-4 w-4 shrink-0 text-rose-400" }),
      /* @__PURE__ */ s.jsx("span", { children: j })
    ] })
  ] });
};
function xy(o, v) {
  const r = oe((C) => C.hass);
  return P.useMemo(() => {
    const C = Object.values(o.diagnostics || {}), _ = (I) => {
      const Dt = C.find(I);
      if (!Dt) return null;
      const Rt = r?.states?.[Dt.entity_id];
      return Rt && Rt.state !== "unavailable" && Rt.state !== "unknown" ? Rt.state : Dt.state || null;
    }, M = _((I) => I.entity_id.includes("supply_voltage") || I.entity_id.includes("voltage")), D = _((I) => I.entity_id.includes("power_supply_fault")) === "on", A = yy(M), z = _(
      (I) => I.entity_id.includes("bus_cable_disconnected") || I.entity_id.includes("silent")
    ), h = _((I) => I.entity_id.includes("bus_polarity")), j = _((I) => I.entity_id.includes("bus_protocol_port")) || "UART2 (CN105/S21)", H = z === "on", Q = h === "on", ft = !H && !Q, W = _((I) => I.entity_id.includes("reset_reason")) || "Power-on / Normal", ot = _((I) => I.entity_id.includes("boot_count")) || "1", Nt = o.active_slot || "ota_0", $t = _((I) => I.entity_id.includes("outdoor_temperature")), Xt = _((I) => I.entity_id.includes("compressor_frequency")), jt = _((I) => I.entity_id.includes("wifi_signal") || I.entity_id.includes("wifi")), Mt = vy(jt), F = _((I) => I.entity_id.includes("uptime")), at = hy(F), At = [];
    return D && At.push("24VAC / 3V3 Rail Power Fault Detected"), H && At.push("HVAC Comm Cable Disconnected or Silent"), Q && At.push("HVAC UART Bus Polarity Reversed"), {
      voltage: {
        raw: M ? `${M} V` : "3.30 V",
        volts: A.volts,
        isFault: D,
        health: A
      },
      bus: {
        cableDisconnected: H,
        polarityReversed: Q,
        port: j,
        isHealthy: ft
      },
      silicon: {
        resetReason: W,
        bootCount: ot,
        activeSlot: Nt
      },
      hvac: {
        outdoorTemp: $t ? `${$t}°C` : null,
        compressorHz: Xt ? `${Xt} Hz` : null
      },
      network: {
        wifiSignal: Mt,
        uptime: at,
        host: o.host,
        port: o.ota_port
      },
      hasAlert: At.length > 0,
      alertMessages: At
    };
  }, [o, r]);
}
const wy = ({ node: o }) => {
  const v = xy(o), { voltage: d, bus: r, silicon: C, hvac: _, network: M, hasAlert: R, alertMessages: D } = v;
  return /* @__PURE__ */ s.jsxs("div", { className: "space-y-4", children: [
    R && /* @__PURE__ */ s.jsxs("div", { className: "p-3 rounded-lg border border-rose-500/30 bg-rose-500/10 text-rose-300 text-xs flex flex-wrap gap-4 items-center", children: [
      /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-1.5 font-semibold text-rose-400", children: [
        /* @__PURE__ */ s.jsx(Zm, { className: "h-4 w-4" }),
        /* @__PURE__ */ s.jsx("span", { children: "Hardware Diagnostics Alert:" })
      ] }),
      D.map((A, z) => /* @__PURE__ */ s.jsxs("span", { children: [
        "• ",
        A
      ] }, z))
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5 text-xs", children: [
      /* @__PURE__ */ s.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ s.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ s.jsx(Rm, { className: "h-3 w-3 text-sky-400" }),
          " LAN Socket"
        ] }),
        /* @__PURE__ */ s.jsxs("span", { className: "font-mono text-slate-200 font-semibold text-xs mt-1 block truncate", children: [
          M.host,
          ":",
          M.port
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ s.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ s.jsx(Qm, { className: "h-3 w-3 text-sky-400" }),
          " Boot Slot"
        ] }),
        /* @__PURE__ */ s.jsxs("span", { className: "font-mono text-sky-400 font-semibold text-xs mt-1 block", children: [
          C.activeSlot,
          " ",
          /* @__PURE__ */ s.jsx("span", { className: "text-[10px] text-slate-400 font-normal", children: "(Ping-Pong)" })
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ s.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ s.jsx(km, { className: `h-3 w-3 ${d.isFault ? "text-rose-400" : "text-emerald-400"}` }),
          " 3V3 Rail Voltage"
        ] }),
        /* @__PURE__ */ s.jsxs("span", { className: "font-mono text-slate-200 font-semibold text-xs mt-1 flex items-center gap-1.5", children: [
          d.raw,
          /* @__PURE__ */ s.jsx(
            "span",
            {
              className: `text-[10px] px-1 py-0.2 rounded font-sans font-medium ${d.isFault ? "bg-rose-500/20 text-rose-300" : "bg-emerald-500/10 text-emerald-400"}`,
              children: d.health.label
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ s.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ s.jsx(Sv, { className: `h-3 w-3 ${r.isHealthy ? "text-emerald-400" : "text-rose-400"}` }),
          " HVAC Bus Cable"
        ] }),
        /* @__PURE__ */ s.jsx("span", { className: "text-slate-200 font-semibold text-xs mt-1 flex items-center gap-1", children: r.cableDisconnected ? /* @__PURE__ */ s.jsx("span", { className: "text-rose-400", children: "Disconnected" }) : r.polarityReversed ? /* @__PURE__ */ s.jsx("span", { className: "text-amber-400", children: "Polarity Inverted" }) : /* @__PURE__ */ s.jsxs("span", { className: "text-emerald-400 flex items-center gap-1", children: [
          /* @__PURE__ */ s.jsx(Go, { className: "h-3 w-3" }),
          r.port ? `Active (${r.port})` : "Active / Verified"
        ] }) })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ s.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ s.jsx(iy, { className: `h-3 w-3 ${M.wifiSignal.color}` }),
          " Wi-Fi RSSI"
        ] }),
        /* @__PURE__ */ s.jsx("span", { className: `font-mono font-semibold text-xs mt-1 block ${M.wifiSignal.color}`, children: M.wifiSignal.label })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ s.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ s.jsx(Mv, { className: "h-3 w-3 text-slate-400" }),
          " Uptime"
        ] }),
        /* @__PURE__ */ s.jsx("span", { className: "text-slate-200 font-semibold text-xs mt-1 block truncate", children: M.uptime })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ s.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ s.jsx($o, { className: "h-3 w-3 text-slate-400" }),
          " Reset Reason"
        ] }),
        /* @__PURE__ */ s.jsx("span", { className: "text-slate-300 font-semibold text-xs mt-1 block truncate", children: C.resetReason })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ s.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ s.jsx(Ko, { className: "h-3 w-3 text-slate-400" }),
          " Boot Counter"
        ] }),
        /* @__PURE__ */ s.jsxs("span", { className: "font-mono text-slate-300 font-semibold text-xs mt-1 block", children: [
          "#",
          C.bootCount
        ] })
      ] }),
      _.outdoorTemp && /* @__PURE__ */ s.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ s.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ s.jsx(ay, { className: "h-3 w-3 text-sky-400" }),
          " Outdoor Temp"
        ] }),
        /* @__PURE__ */ s.jsx("span", { className: "font-mono text-slate-200 font-semibold text-xs mt-1 block", children: _.outdoorTemp })
      ] }),
      _.compressorHz && /* @__PURE__ */ s.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ s.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ s.jsx(qv, { className: "h-3 w-3 text-amber-400" }),
          " Compressor"
        ] }),
        /* @__PURE__ */ s.jsx("span", { className: "font-mono text-slate-200 font-semibold text-xs mt-1 block", children: _.compressorHz })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ s.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ s.jsx(Go, { className: "h-3 w-3 text-emerald-400" }),
          " Factory Calibration"
        ] }),
        /* @__PURE__ */ s.jsx("span", { className: "font-mono text-emerald-400 font-semibold text-xs mt-1 block truncate", children: "0xf000 (Locked)" })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ s.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ s.jsx(Rm, { className: "h-3 w-3 text-slate-400" }),
          " Hardware MAC"
        ] }),
        /* @__PURE__ */ s.jsx("span", { className: "font-mono text-slate-300 font-semibold text-xs mt-1 block truncate", children: o.mac })
      ] })
    ] })
  ] });
}, Sy = ({
  node: o,
  isExpanded: v,
  selectedBrand: d,
  selectedVersion: r,
  isSubmitting: C,
  errorMessage: _,
  onToggle: M,
  onBrandChange: R,
  onVersionChange: D,
  onFlash: A
}) => {
  const z = oe((Q) => Q.setActiveModal), h = oe((Q) => Q.cancelFlash), j = o.is_online !== !1, H = !!o.latest_version && o.latest_version !== o.installed_version;
  return /* @__PURE__ */ s.jsxs("div", { className: "rounded-xl border border-slate-800 bg-slate-900/90 shadow-sm transition-all overflow-hidden mb-3", children: [
    /* @__PURE__ */ s.jsxs(
      "div",
      {
        onClick: () => M(o.node_id),
        className: "flex flex-col sm:flex-row sm:items-center justify-between p-4 cursor-pointer hover:bg-slate-800/40 transition-colors gap-3 select-none",
        children: [
          /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
            /* @__PURE__ */ s.jsx(
              "div",
              {
                className: `p-1.5 rounded-lg border transition-transform duration-200 shrink-0 ${v ? "bg-slate-800 border-slate-700 rotate-180" : "bg-slate-900 border-slate-800"}`,
                children: /* @__PURE__ */ s.jsx(Jo, { className: "h-4 w-4 text-slate-400" })
              }
            ),
            /* @__PURE__ */ s.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ s.jsxs("div", { className: "text-sm font-semibold text-slate-100 flex items-center gap-2 truncate", children: [
                /* @__PURE__ */ s.jsx("span", { className: "truncate", children: o.name || "OpenHVAC" }),
                /* @__PURE__ */ s.jsxs("span", { className: "font-mono text-xs text-slate-400 font-normal", children: [
                  "(",
                  o.mac_suffix,
                  ")"
                ] })
              ] }),
              /* @__PURE__ */ s.jsxs("div", { className: "flex flex-wrap items-center gap-2 text-xs text-slate-400 mt-0.5 font-mono", children: [
                /* @__PURE__ */ s.jsx("span", { className: "text-slate-300 font-sans", children: o.area || "Unassigned" }),
                /* @__PURE__ */ s.jsx("span", { children: "•" }),
                /* @__PURE__ */ s.jsxs("span", { className: j ? "text-slate-300" : "text-rose-400 font-semibold", children: [
                  o.host,
                  !j && " (Offline)"
                ] }),
                /* @__PURE__ */ s.jsx("span", { children: "•" }),
                /* @__PURE__ */ s.jsxs("span", { className: "text-slate-400 text-[11px] hidden md:inline", children: [
                  "SN: ",
                  o.serial_number
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ s.jsxs("div", { className: "flex flex-wrap items-center gap-1.5 sm:self-center self-start shrink-0", children: [
            o.ota_in_progress && /* @__PURE__ */ s.jsx(Tl, { variant: "flashing", className: "flex items-center gap-1.5 animate-pulse", children: /* @__PURE__ */ s.jsxs("span", { children: [
              "Flashing ",
              Math.round(o.ota_progress),
              "%"
            ] }) }),
            /* @__PURE__ */ s.jsxs(Tl, { variant: j ? "online" : "offline", children: [
              "● ",
              j ? "Online" : "Offline"
            ] }),
            /* @__PURE__ */ s.jsx(Tl, { variant: "brand", children: o.brand.toUpperCase() }),
            /* @__PURE__ */ s.jsxs(Tl, { variant: "slot", children: [
              /* @__PURE__ */ s.jsx(Qm, { className: "h-2.5 w-2.5 mr-1" }),
              o.active_slot
            ] }),
            /* @__PURE__ */ s.jsxs(Tl, { variant: H ? "version" : "outline", className: H ? "border-amber-500/40 text-amber-300" : "", children: [
              "v",
              o.installed_version,
              H && " (Update)"
            ] })
          ] })
        ]
      }
    ),
    v && /* @__PURE__ */ s.jsxs("div", { className: "p-4 pt-3 border-t border-slate-800/80 bg-slate-950/70 space-y-5 animate-in fade-in-50 duration-150", children: [
      /* @__PURE__ */ s.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-800/60", children: [
        /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ s.jsxs(
            re,
            {
              variant: "outline",
              size: "sm",
              onClick: (Q) => {
                Q.stopPropagation(), z("restart", o);
              },
              className: "h-8 px-2.5 text-xs border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ s.jsx($o, { className: "h-3.5 w-3.5 text-amber-400" }),
                /* @__PURE__ */ s.jsx("span", { children: "Restart" })
              ]
            }
          ),
          /* @__PURE__ */ s.jsxs(
            re,
            {
              variant: "outline",
              size: "sm",
              onClick: (Q) => {
                Q.stopPropagation(), z("rollback", o);
              },
              className: "h-8 px-2.5 text-xs border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ s.jsx(Yv, { className: "h-3.5 w-3.5 text-sky-400" }),
                /* @__PURE__ */ s.jsx("span", { children: "Slot Rollback" })
              ]
            }
          ),
          /* @__PURE__ */ s.jsxs(
            re,
            {
              variant: "outline",
              size: "sm",
              onClick: (Q) => {
                Q.stopPropagation(), z("changelog", o);
              },
              className: "h-8 px-2.5 text-xs border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ s.jsx(Xm, { className: "h-3.5 w-3.5 text-slate-400" }),
                /* @__PURE__ */ s.jsx("span", { children: "Changelog" })
              ]
            }
          )
        ] }),
        o.ota_in_progress && /* @__PURE__ */ s.jsxs(
          re,
          {
            variant: "destructive",
            size: "sm",
            onClick: (Q) => {
              Q.stopPropagation(), h(o.entry_id);
            },
            className: "h-8 px-2.5 text-xs bg-rose-600/20 text-rose-300 border border-rose-500/30 hover:bg-rose-600/40 flex items-center gap-1",
            children: [
              /* @__PURE__ */ s.jsx(xv, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ s.jsx("span", { children: "Cancel OTA" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsxs("div", { className: "text-xs font-semibold text-slate-400 flex items-center gap-1.5 mb-2.5", children: [
          /* @__PURE__ */ s.jsx(Ko, { className: "h-3.5 w-3.5 text-sky-400" }),
          /* @__PURE__ */ s.jsx("span", { children: "Hardware & Bus Physical Layer Diagnostics" })
        ] }),
        /* @__PURE__ */ s.jsx(wy, { node: o })
      ] }),
      /* @__PURE__ */ s.jsx("div", { className: "pt-2 border-t border-slate-800/60", children: /* @__PURE__ */ s.jsx(
        Wm,
        {
          id: o.node_id,
          currentBrand: o.brand,
          currentVersion: o.installed_version,
          latestVersion: o.latest_version,
          availableBrands: o.available_brands || [o.brand],
          availableVersions: o.available_versions || [o.installed_version],
          isOnline: j,
          isFlashing: o.ota_in_progress,
          progress: o.ota_progress,
          statusMessage: o.status_message,
          selectedBrand: d,
          selectedVersion: r,
          isSubmitting: C,
          errorMessage: _,
          onBrandChange: (Q) => R(o.node_id, Q),
          onVersionChange: (Q) => D(o.node_id, Q),
          onFlash: () => A(o)
        }
      ) })
    ] })
  ] });
};
var _y = Vm();
const Fo = P.createContext({}), Lo = ({ open: o, onOpenChange: v, children: d }) => /* @__PURE__ */ s.jsx(Fo.Provider, { value: { open: o, onOpenChange: v }, children: d }), Im = P.forwardRef(({ className: o, ...v }, d) => {
  const { onOpenChange: r } = P.useContext(Fo);
  return /* @__PURE__ */ s.jsx(
    "div",
    {
      ref: d,
      onClick: () => r?.(!1),
      className: fe(
        "fixed inset-0 z-50 bg-black/80 backdrop-blur-xs transition-opacity animate-in fade-in duration-150",
        o
      ),
      ...v
    }
  );
});
Im.displayName = "DialogOverlay";
const ki = P.forwardRef(({ className: o, children: v, ...d }, r) => {
  const { open: C, onOpenChange: _ } = P.useContext(Fo), M = iv();
  if (P.useEffect(() => {
    if (!C) return;
    const D = (A) => {
      A.key === "Escape" && _?.(!1);
    };
    return window.addEventListener("keydown", D), () => window.removeEventListener("keydown", D);
  }, [C, _]), !C) return null;
  const R = /* @__PURE__ */ s.jsxs("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4", children: [
    /* @__PURE__ */ s.jsx(Im, {}),
    /* @__PURE__ */ s.jsxs(
      "div",
      {
        ref: r,
        role: "dialog",
        "aria-modal": "true",
        className: fe(
          "relative z-50 grid w-full max-w-lg gap-4 border border-slate-800 bg-slate-900 p-6 shadow-2xl rounded-xl animate-in zoom-in-95 fade-in duration-150",
          o
        ),
        ...d,
        children: [
          v,
          /* @__PURE__ */ s.jsxs(
            "button",
            {
              onClick: () => _?.(!1),
              className: "absolute right-4 top-4 rounded-sm text-slate-400 hover:text-white transition-opacity focus:outline-none",
              children: [
                /* @__PURE__ */ s.jsx(sy, { className: "h-4 w-4" }),
                /* @__PURE__ */ s.jsx("span", { className: "sr-only", children: "Close" })
              ]
            }
          )
        ]
      }
    )
  ] });
  return M ? _y.createPortal(R, M) : R;
});
ki.displayName = "DialogContent";
const Ki = ({
  className: o,
  ...v
}) => /* @__PURE__ */ s.jsx(
  "div",
  {
    className: fe(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      o
    ),
    ...v
  }
);
Ki.displayName = "DialogHeader";
const Ji = ({
  className: o,
  ...v
}) => /* @__PURE__ */ s.jsx(
  "div",
  {
    className: fe(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      o
    ),
    ...v
  }
);
Ji.displayName = "DialogFooter";
const $i = P.forwardRef(({ className: o, ...v }, d) => /* @__PURE__ */ s.jsx(
  "h2",
  {
    ref: d,
    className: fe(
      "text-lg font-semibold leading-none tracking-tight text-foreground",
      o
    ),
    ...v
  }
));
$i.displayName = "DialogTitle";
const Fi = P.forwardRef(({ className: o, ...v }, d) => /* @__PURE__ */ s.jsx(
  "p",
  {
    ref: d,
    className: fe("text-sm text-muted-foreground", o),
    ...v
  }
));
Fi.displayName = "DialogDescription";
const Ny = () => {
  const { activeModal: o, setActiveModal: v, restartNode: d, rollbackNode: r, getReleaseNotes: C } = oe(), [_, M] = P.useState(!1), [R, D] = P.useState(null), [A, z] = P.useState(!1), h = o.node, j = o.type !== null && h !== null;
  P.useEffect(() => {
    if (o.type === "changelog" && h) {
      M(!0);
      const W = h.latest_version || h.installed_version;
      C(W).then((ot) => {
        D(ot || "No release notes available for this version.");
      }).finally(() => M(!1));
    } else
      D(null), z(!1);
  }, [o.type, h, C]);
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
  }, ft = async () => {
    if (h) {
      M(!0);
      try {
        await r(h.entry_id), z(!0), setTimeout(() => H(), 1200);
      } finally {
        M(!1);
      }
    }
  };
  return !j || !h ? null : /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    o.type === "restart" && /* @__PURE__ */ s.jsx(Lo, { open: !0, onOpenChange: H, children: /* @__PURE__ */ s.jsxs(ki, { className: "max-w-md bg-slate-900 border-slate-800 text-slate-100", children: [
      /* @__PURE__ */ s.jsxs(Ki, { children: [
        /* @__PURE__ */ s.jsx("div", { className: "h-10 w-10 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center mb-2", children: /* @__PURE__ */ s.jsx($o, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ s.jsxs($i, { className: "text-base text-white", children: [
          "Restart Controller (",
          h.mac_suffix,
          ")?"
        ] }),
        /* @__PURE__ */ s.jsxs(Fi, { className: "text-xs text-slate-400 pt-1", children: [
          "This triggers a software reboot of ",
          /* @__PURE__ */ s.jsx("strong", { children: h.name }),
          " on IP ",
          h.host,
          ". HVAC communication will momentarily pause and resume in ~5 seconds."
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs(Ji, { className: "mt-4 gap-2", children: [
        /* @__PURE__ */ s.jsx(
          re,
          {
            variant: "outline",
            size: "sm",
            disabled: _,
            onClick: H,
            className: "text-xs border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ s.jsxs(
          re,
          {
            size: "sm",
            disabled: _ || A,
            onClick: Q,
            className: "text-xs bg-amber-600 hover:bg-amber-500 text-white font-medium flex items-center gap-1.5",
            children: [
              _ ? /* @__PURE__ */ s.jsx(Zi, { className: "h-3.5 w-3.5 animate-spin" }) : A ? /* @__PURE__ */ s.jsx(Wi, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
              /* @__PURE__ */ s.jsx("span", { children: A ? "Rebooting..." : "Confirm Restart" })
            ]
          }
        )
      ] })
    ] }) }),
    o.type === "rollback" && /* @__PURE__ */ s.jsx(Lo, { open: !0, onOpenChange: H, children: /* @__PURE__ */ s.jsxs(ki, { className: "max-w-md bg-slate-900 border-slate-800 text-slate-100", children: [
      /* @__PURE__ */ s.jsxs(Ki, { children: [
        /* @__PURE__ */ s.jsx("div", { className: "h-10 w-10 rounded-full bg-rose-500/10 text-rose-400 flex items-center justify-center mb-2", children: /* @__PURE__ */ s.jsx(Zm, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ s.jsx($i, { className: "text-base text-white", children: "Rollback Active Boot Partition?" }),
        /* @__PURE__ */ s.jsxs(Fi, { className: "text-xs text-slate-400 pt-1", children: [
          "The controller will immediately toggle its active partition from",
          " ",
          /* @__PURE__ */ s.jsx("span", { className: "font-mono text-sky-300 font-semibold", children: h.active_slot }),
          " to the alternate slot",
          " ",
          /* @__PURE__ */ s.jsx("span", { className: "font-mono text-sky-300 font-semibold", children: h.active_slot === "ota_0" ? "ota_1" : "ota_0" }),
          ". Use this if a recent firmware or brand change resulted in communication errors."
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs(Ji, { className: "mt-4 gap-2", children: [
        /* @__PURE__ */ s.jsx(
          re,
          {
            variant: "outline",
            size: "sm",
            disabled: _,
            onClick: H,
            className: "text-xs border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ s.jsxs(
          re,
          {
            size: "sm",
            disabled: _ || A,
            onClick: ft,
            className: "text-xs bg-rose-600 hover:bg-rose-500 text-white font-medium flex items-center gap-1.5",
            children: [
              _ ? /* @__PURE__ */ s.jsx(Zi, { className: "h-3.5 w-3.5 animate-spin" }) : A ? /* @__PURE__ */ s.jsx(Wi, { className: "h-3.5 w-3.5" }) : null,
              /* @__PURE__ */ s.jsx("span", { children: A ? "Partition Toggled" : "Execute Rollback" })
            ]
          }
        )
      ] })
    ] }) }),
    o.type === "changelog" && /* @__PURE__ */ s.jsx(Lo, { open: !0, onOpenChange: H, children: /* @__PURE__ */ s.jsxs(ki, { className: "max-w-xl bg-slate-900 border-slate-800 text-slate-100 max-h-[80vh] flex flex-col", children: [
      /* @__PURE__ */ s.jsxs(Ki, { children: [
        /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ s.jsx(Xm, { className: "h-5 w-5 text-sky-400" }),
          /* @__PURE__ */ s.jsxs($i, { className: "text-base text-white", children: [
            "Firmware Changelog — ",
            h.latest_version || h.installed_version
          ] })
        ] }),
        /* @__PURE__ */ s.jsx(Fi, { className: "text-xs text-slate-400", children: "Official release notes and differential update summary from GitHub Releases." })
      ] }),
      /* @__PURE__ */ s.jsx("div", { className: "flex-1 overflow-y-auto my-3 p-3.5 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed select-text", children: _ ? /* @__PURE__ */ s.jsxs("div", { className: "flex items-center justify-center p-8 gap-2 text-slate-400", children: [
        /* @__PURE__ */ s.jsx(Zi, { className: "h-4 w-4 animate-spin text-sky-400" }),
        /* @__PURE__ */ s.jsx("span", { children: "Loading release notes..." })
      ] }) : R }),
      /* @__PURE__ */ s.jsx(Ji, { children: /* @__PURE__ */ s.jsx(
        re,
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
}, Ty = () => {
  const {
    hass: o,
    fleetNodes: v,
    unmanagedCandidates: d,
    fleetSummary: r,
    isLoading: C,
    isRefreshing: _,
    expandedNodes: M,
    searchQuery: R,
    filterStatus: D,
    selectedBrands: A,
    selectedVersions: z,
    submitting: h,
    errors: j,
    setSearchQuery: H,
    setFilterStatus: Q,
    expandAll: ft,
    collapseAll: W,
    subscribeFleet: ot,
    refreshFleet: Nt,
    probeNode: $t,
    toggleAccordion: Xt,
    setSelectedBrand: jt,
    setSelectedVersion: Mt,
    flashNode: F,
    batchFlash: at
  } = oe(), At = P.useRef(null);
  P.useEffect(() => {
    let E;
    return ot().then((V) => {
      E = V;
    }), $t(), () => {
      E && E();
    };
  }, [ot, $t]), P.useEffect(() => {
    if (At.current) {
      At.current.innerHTML = "";
      const E = document.createElement("ha-menu-button");
      o && (E.hass = o), At.current.appendChild(E);
    }
  }, [o]);
  const I = P.useMemo(() => {
    const E = R.toLowerCase().trim();
    return v.filter((V) => {
      if (D === "online" && V.is_online === !1 || D === "offline" && V.is_online !== !1 || D === "outdated" && (!V.latest_version || V.latest_version === V.installed_version))
        return !1;
      if (E) {
        const k = (V.name || "").toLowerCase().includes(E), bt = (V.area || "").toLowerCase().includes(E), dt = (V.host || "").toLowerCase().includes(E), pe = (V.mac || "").toLowerCase().includes(E), Le = (V.brand || "").toLowerCase().includes(E), cl = (V.mac_suffix || "").toLowerCase().includes(E);
        return k || bt || dt || pe || Le || cl;
      }
      return !0;
    });
  }, [v, R, D]), Dt = v.length, Rt = v.filter((E) => E.is_online !== !1).length, Oe = Dt - Rt, be = v.filter(
    (E) => E.latest_version && E.latest_version !== E.installed_version
  ).length, K = v.length > 0 && M.size === v.length;
  return /* @__PURE__ */ s.jsxs("div", { className: "min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-sky-500/30", children: [
    /* @__PURE__ */ s.jsx(Ny, {}),
    /* @__PURE__ */ s.jsxs("header", { className: "sticky top-0 z-30 flex items-center justify-between border-b border-slate-800/80 bg-slate-900/95 backdrop-blur-md px-4 sm:px-6 py-3", children: [
      /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ s.jsx("div", { ref: At, className: "flex items-center md:hidden" }),
        /* @__PURE__ */ s.jsx("div", { className: "h-9 w-9 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0", children: /* @__PURE__ */ s.jsx(Ii, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ s.jsxs("div", { children: [
          /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ s.jsx("h1", { className: "text-base font-bold text-white tracking-tight", children: "LinkerLabs OpenHVAC" }),
            /* @__PURE__ */ s.jsx("span", { className: "text-[11px] font-mono font-medium px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/30", children: "ENTERPRISE" })
          ] }),
          /* @__PURE__ */ s.jsx("p", { className: "text-xs text-slate-400 hidden sm:block", children: "Commercial HVAC Protocol, Diagnostics & Differential OTA Supervisor" })
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-2", children: [
        be > 0 && /* @__PURE__ */ s.jsxs(
          re,
          {
            size: "sm",
            onClick: () => at(),
            className: "hidden md:flex text-xs bg-amber-600/90 hover:bg-amber-500 text-white font-medium items-center gap-1.5 h-8",
            children: [
              /* @__PURE__ */ s.jsx(ey, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ s.jsxs("span", { children: [
                "Update All (",
                be,
                ")"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ s.jsxs(
          re,
          {
            variant: "outline",
            size: "sm",
            disabled: _,
            onClick: () => Nt(),
            className: "flex items-center gap-2 text-xs border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white h-8 px-3",
            children: [
              /* @__PURE__ */ s.jsx(
                Zv,
                {
                  className: `h-3.5 w-3.5 text-sky-400 ${_ ? "animate-spin" : ""}`
                }
              ),
              /* @__PURE__ */ s.jsx("span", { className: "hidden sm:inline", children: _ ? "Checking Fleet..." : "Refresh" })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ s.jsxs("main", { className: "flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6 space-y-6", children: [
      /* @__PURE__ */ s.jsx(ry, { fleetNodes: v }),
      /* @__PURE__ */ s.jsx(dy, { candidates: d }),
      /* @__PURE__ */ s.jsxs("div", { className: "flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-slate-900/60 p-3 rounded-xl border border-slate-800/80", children: [
        /* @__PURE__ */ s.jsxs("div", { className: "relative flex-1 min-w-[200px]", children: [
          /* @__PURE__ */ s.jsx(Jv, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" }),
          /* @__PURE__ */ s.jsx(
            "input",
            {
              type: "text",
              value: R,
              onChange: (E) => H(E.target.value),
              placeholder: "Filter by name, area, IP, brand, or MAC...",
              className: "w-full pl-9 pr-3 py-1.5 text-xs bg-slate-950 border border-slate-800 rounded-lg text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-sky-500/50"
            }
          )
        ] }),
        /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 select-none", children: [
          [
            { id: "all", label: `All (${Dt})` },
            { id: "outdated", label: `Update (${be})` },
            { id: "online", label: `Online (${Rt})` },
            { id: "offline", label: `Offline (${Oe})` }
          ].map((E) => /* @__PURE__ */ s.jsx(
            "button",
            {
              onClick: () => Q(E.id),
              className: `px-2.5 py-1 text-xs rounded-lg font-medium transition-colors shrink-0 ${D === E.id ? "bg-sky-500/20 text-sky-300 border border-sky-500/40" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,
              children: E.label
            },
            E.id
          )),
          /* @__PURE__ */ s.jsx("div", { className: "h-4 w-px bg-slate-800 mx-1 hidden sm:block shrink-0" }),
          /* @__PURE__ */ s.jsx(
            re,
            {
              variant: "ghost",
              size: "sm",
              onClick: K ? W : ft,
              className: "h-7 px-2 text-xs text-slate-400 hover:text-slate-200 shrink-0 hidden sm:flex items-center gap-1",
              children: K ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
                /* @__PURE__ */ s.jsx(zv, { className: "h-3.5 w-3.5" }),
                /* @__PURE__ */ s.jsx("span", { children: "Collapse All" })
              ] }) : /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
                /* @__PURE__ */ s.jsx(Jo, { className: "h-3.5 w-3.5" }),
                /* @__PURE__ */ s.jsx("span", { children: "Expand All" })
              ] })
            }
          )
        ] })
      ] }),
      I.length === 0 ? /* @__PURE__ */ s.jsxs("div", { className: "rounded-xl border border-dashed border-slate-800 bg-slate-900/40 p-12 text-center my-6 flex flex-col items-center justify-center", children: [
        /* @__PURE__ */ s.jsx("div", { className: "p-3 rounded-full bg-slate-800 text-slate-400 mb-3", children: /* @__PURE__ */ s.jsx(Fv, { className: "h-8 w-8" }) }),
        /* @__PURE__ */ s.jsx("h3", { className: "text-sm font-semibold text-slate-200", children: Dt === 0 ? "No OpenHVAC Controllers Found" : "No Matching Controllers" }),
        /* @__PURE__ */ s.jsx("p", { className: "text-xs text-slate-400 max-w-sm mt-1", children: Dt === 0 ? "Ensure your LinkerLabs OpenHVAC controllers are powered on and connected to the local network with Zeroconf active." : "No controllers matched your active filter or search criteria." })
      ] }) : /* @__PURE__ */ s.jsx("div", { className: "space-y-3", children: I.map((E) => /* @__PURE__ */ s.jsx(
        Sy,
        {
          node: E,
          isExpanded: M.has(E.node_id),
          selectedBrand: A[E.node_id] || E.brand,
          selectedVersion: z[E.node_id] || E.latest_version || E.installed_version,
          isSubmitting: h[E.node_id] || !1,
          errorMessage: j[E.node_id],
          onToggle: Xt,
          onBrandChange: jt,
          onVersionChange: Mt,
          onFlash: F
        },
        E.node_id
      )) })
    ] })
  ] });
}, Pm = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}.container{width:100%}@media(min-width:640px){.container{max-width:640px}}@media(min-width:768px){.container{max-width:768px}}@media(min-width:1024px){.container{max-width:1024px}}@media(min-width:1280px){.container{max-width:1280px}}@media(min-width:1536px){.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.sticky{position:sticky}.inset-0{inset:0}.left-0{left:0}.left-3{left:.75rem}.right-2{right:.5rem}.right-4{right:1rem}.top-0{top:0}.top-1\\/2{top:50%}.top-4{top:1rem}.top-full{top:100%}.z-30{z-index:30}.z-50{z-index:50}.m-0{margin:0}.m-2{margin:.5rem}.-mx-1{margin-left:-.25rem;margin-right:-.25rem}.mx-1{margin-left:.25rem;margin-right:.25rem}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.my-3{margin-top:.75rem;margin-bottom:.75rem}.my-6{margin-top:1.5rem;margin-bottom:1.5rem}.mb-1{margin-bottom:.25rem}.mb-2{margin-bottom:.5rem}.mb-2\\.5{margin-bottom:.625rem}.mb-3{margin-bottom:.75rem}.mb-6{margin-bottom:1.5rem}.ml-2{margin-left:.5rem}.ml-3{margin-left:.75rem}.mr-1{margin-right:.25rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-2{margin-top:.5rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.block{display:block}.inline-block{display:inline-block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.h-10{height:2.5rem}.h-2{height:.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-7{height:1.75rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-full{height:100%}.h-px{height:1px}.max-h-60{max-height:15rem}.max-h-\\[80vh\\]{max-height:80vh}.min-h-full{min-height:100%}.min-h-screen{min-height:100vh}.w-10{width:2.5rem}.w-2{width:.5rem}.w-2\\.5{width:.625rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-5{width:1.25rem}.w-8{width:2rem}.w-9{width:2.25rem}.w-full{width:100%}.w-px{width:1px}.min-w-0{min-width:0px}.min-w-\\[200px\\]{min-width:200px}.min-w-\\[8rem\\]{min-width:8rem}.max-w-6xl{max-width:72rem}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-sm{max-width:24rem}.max-w-xl{max-width:36rem}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-180{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes ping{75%,to{transform:scale(2);opacity:0}}.animate-ping{animation:ping 1s cubic-bezier(0,0,.2,1) infinite}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-pointer{cursor:pointer}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.select-text{-webkit-user-select:text;-moz-user-select:text;user-select:text}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-center{align-items:center}.items-stretch{align-items:stretch}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-4{gap:1rem}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.space-y-6>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.5rem * var(--tw-space-y-reverse))}.self-start{align-self:flex-start}.overflow-hidden{overflow:hidden}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.whitespace-pre-wrap{white-space:pre-wrap}.break-all{word-break:break-all}.rounded{border-radius:.25rem}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:var(--radius)}.rounded-md{border-radius:calc(var(--radius) - 2px)}.rounded-sm{border-radius:calc(var(--radius) - 4px)}.rounded-xl{border-radius:.75rem}.border{border-width:1px}.border-b{border-bottom-width:1px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-amber-500\\/30{border-color:#f59e0b4d}.border-amber-500\\/40{border-color:#f59e0b66}.border-border{border-color:hsl(var(--border))}.border-cyan-500\\/30{border-color:#06b6d44d}.border-emerald-500\\/30{border-color:#10b9814d}.border-indigo-500\\/30{border-color:#6366f14d}.border-rose-500\\/30{border-color:#f43f5e4d}.border-rose-900\\/50{border-color:#88133780}.border-sky-500\\/30{border-color:#0ea5e94d}.border-sky-500\\/40{border-color:#0ea5e966}.border-slate-700{--tw-border-opacity: 1;border-color:rgb(51 65 85 / var(--tw-border-opacity, 1))}.border-slate-700\\/50{border-color:#33415580}.border-slate-700\\/60{border-color:#33415599}.border-slate-800{--tw-border-opacity: 1;border-color:rgb(30 41 59 / var(--tw-border-opacity, 1))}.border-slate-800\\/60{border-color:#1e293b99}.border-slate-800\\/80{border-color:#1e293bcc}.border-transparent{border-color:transparent}.bg-amber-400{--tw-bg-opacity: 1;background-color:rgb(251 191 36 / var(--tw-bg-opacity, 1))}.bg-amber-500\\/10{background-color:#f59e0b1a}.bg-amber-500\\/20{background-color:#f59e0b33}.bg-amber-600{--tw-bg-opacity: 1;background-color:rgb(217 119 6 / var(--tw-bg-opacity, 1))}.bg-amber-600\\/90{background-color:#d97706e6}.bg-black\\/80{background-color:#000c}.bg-card{background-color:hsl(var(--card))}.bg-cyan-500\\/10{background-color:#06b6d41a}.bg-destructive{background-color:hsl(var(--destructive))}.bg-emerald-400{--tw-bg-opacity: 1;background-color:rgb(52 211 153 / var(--tw-bg-opacity, 1))}.bg-emerald-500\\/10{background-color:#10b9811a}.bg-indigo-500\\/10{background-color:#6366f11a}.bg-primary{background-color:hsl(var(--primary))}.bg-rose-400{--tw-bg-opacity: 1;background-color:rgb(251 113 133 / var(--tw-bg-opacity, 1))}.bg-rose-500\\/10{background-color:#f43f5e1a}.bg-rose-500\\/20{background-color:#f43f5e33}.bg-rose-600{--tw-bg-opacity: 1;background-color:rgb(225 29 72 / var(--tw-bg-opacity, 1))}.bg-rose-600\\/20{background-color:#e11d4833}.bg-rose-950\\/40{background-color:#4c051966}.bg-rose-950\\/60{background-color:#4c051999}.bg-secondary{background-color:hsl(var(--secondary))}.bg-sky-400{--tw-bg-opacity: 1;background-color:rgb(56 189 248 / var(--tw-bg-opacity, 1))}.bg-sky-500{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.bg-sky-500\\/10{background-color:#0ea5e91a}.bg-sky-500\\/15{background-color:#0ea5e926}.bg-sky-500\\/20{background-color:#0ea5e933}.bg-slate-800{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.bg-slate-800\\/80{background-color:#1e293bcc}.bg-slate-900{--tw-bg-opacity: 1;background-color:rgb(15 23 42 / var(--tw-bg-opacity, 1))}.bg-slate-900\\/40{background-color:#0f172a66}.bg-slate-900\\/60{background-color:#0f172a99}.bg-slate-900\\/80{background-color:#0f172acc}.bg-slate-900\\/90{background-color:#0f172ae6}.bg-slate-900\\/95{background-color:#0f172af2}.bg-slate-950{--tw-bg-opacity: 1;background-color:rgb(2 6 23 / var(--tw-bg-opacity, 1))}.bg-slate-950\\/70{background-color:#020617b3}.bg-slate-950\\/80{background-color:#020617cc}.bg-transparent{background-color:transparent}.bg-gradient-to-r{background-image:linear-gradient(to right,var(--tw-gradient-stops))}.from-sky-500{--tw-gradient-from: #0ea5e9 var(--tw-gradient-from-position);--tw-gradient-to: rgb(14 165 233 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.to-blue-600{--tw-gradient-to: #2563eb var(--tw-gradient-to-position)}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1{padding:.25rem}.p-1\\.5{padding:.375rem}.p-12{padding:3rem}.p-2{padding:.5rem}.p-2\\.5{padding:.625rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-6{padding:1.5rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-4{padding-left:1rem;padding-right:1rem}.px-8{padding-left:2rem;padding-right:2rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-3{padding-top:.75rem;padding-bottom:.75rem}.pb-1{padding-bottom:.25rem}.pb-2{padding-bottom:.5rem}.pl-2{padding-left:.5rem}.pl-9{padding-left:2.25rem}.pr-3{padding-right:.75rem}.pr-8{padding-right:2rem}.pt-0{padding-top:0}.pt-1{padding-top:.25rem}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.text-left{text-align:left}.text-center{text-align:center}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.font-sans{font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-base{font-size:1rem;line-height:1.5rem}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xs{font-size:.75rem;line-height:1rem}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.leading-none{line-height:1}.leading-relaxed{line-height:1.625}.tracking-tight{letter-spacing:-.025em}.tracking-wider{letter-spacing:.05em}.text-amber-100{--tw-text-opacity: 1;color:rgb(254 243 199 / var(--tw-text-opacity, 1))}.text-amber-200{--tw-text-opacity: 1;color:rgb(253 230 138 / var(--tw-text-opacity, 1))}.text-amber-200\\/80{color:#fde68acc}.text-amber-300{--tw-text-opacity: 1;color:rgb(252 211 77 / var(--tw-text-opacity, 1))}.text-amber-400{--tw-text-opacity: 1;color:rgb(251 191 36 / var(--tw-text-opacity, 1))}.text-card-foreground{color:hsl(var(--card-foreground))}.text-cyan-400{--tw-text-opacity: 1;color:rgb(34 211 238 / var(--tw-text-opacity, 1))}.text-destructive-foreground{color:hsl(var(--destructive-foreground))}.text-emerald-300{--tw-text-opacity: 1;color:rgb(110 231 183 / var(--tw-text-opacity, 1))}.text-emerald-400{--tw-text-opacity: 1;color:rgb(52 211 153 / var(--tw-text-opacity, 1))}.text-foreground{color:hsl(var(--foreground))}.text-indigo-300{--tw-text-opacity: 1;color:rgb(165 180 252 / var(--tw-text-opacity, 1))}.text-muted-foreground{color:hsl(var(--muted-foreground))}.text-primary{color:hsl(var(--primary))}.text-primary-foreground{color:hsl(var(--primary-foreground))}.text-rose-200{--tw-text-opacity: 1;color:rgb(254 205 211 / var(--tw-text-opacity, 1))}.text-rose-300{--tw-text-opacity: 1;color:rgb(253 164 175 / var(--tw-text-opacity, 1))}.text-rose-300\\/80{color:#fda4afcc}.text-rose-400{--tw-text-opacity: 1;color:rgb(251 113 133 / var(--tw-text-opacity, 1))}.text-rose-400\\/60{color:#fb718599}.text-secondary-foreground{color:hsl(var(--secondary-foreground))}.text-sky-300{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.text-sky-400{--tw-text-opacity: 1;color:rgb(56 189 248 / var(--tw-text-opacity, 1))}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-200{--tw-text-opacity: 1;color:rgb(226 232 240 / var(--tw-text-opacity, 1))}.text-slate-300{--tw-text-opacity: 1;color:rgb(203 213 225 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline-offset-4{text-underline-offset:4px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-\\[0_0_8px_rgba\\(244\\,63\\,94\\,0\\.6\\)\\]{--tw-shadow: 0 0 8px rgba(244,63,94,.6);--tw-shadow-colored: 0 0 8px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-\\[0_0_8px_rgba\\(251\\,191\\,36\\,0\\.6\\)\\]{--tw-shadow: 0 0 8px rgba(251,191,36,.6);--tw-shadow-colored: 0 0 8px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-\\[0_0_8px_rgba\\(52\\,211\\,153\\,0\\.6\\)\\]{--tw-shadow: 0 0 8px rgba(52,211,153,.6);--tw-shadow-colored: 0 0 8px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-md{--tw-shadow: 0 4px 6px -1px rgb(0 0 0 / .1), 0 2px 4px -2px rgb(0 0 0 / .1);--tw-shadow-colored: 0 4px 6px -1px var(--tw-shadow-color), 0 2px 4px -2px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-xl{--tw-shadow: 0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1);--tw-shadow-colored: 0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.backdrop-blur-md{--tw-backdrop-blur: blur(12px);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-100{transition-duration:.1s}.duration-150{transition-duration:.15s}.duration-200{transition-duration:.2s}.duration-300{transition-duration:.3s}@keyframes enter{0%{opacity:var(--tw-enter-opacity, 1);transform:translate3d(var(--tw-enter-translate-x, 0),var(--tw-enter-translate-y, 0),0) scale3d(var(--tw-enter-scale, 1),var(--tw-enter-scale, 1),var(--tw-enter-scale, 1)) rotate(var(--tw-enter-rotate, 0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity, 1);transform:translate3d(var(--tw-exit-translate-x, 0),var(--tw-exit-translate-y, 0),0) scale3d(var(--tw-exit-scale, 1),var(--tw-exit-scale, 1),var(--tw-exit-scale, 1)) rotate(var(--tw-exit-rotate, 0))}}.animate-in{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.fade-in{--tw-enter-opacity: 0}.fade-in-50{--tw-enter-opacity: .5}.zoom-in-95{--tw-enter-scale: .95}.duration-100{animation-duration:.1s}.duration-150{animation-duration:.15s}.duration-200{animation-duration:.2s}.duration-300{animation-duration:.3s}:host,:root,.openhvac-scope{--radius: .5rem;--background: 222.2 84% 4.9%;--foreground: 210 40% 98%;--card: 222.2 84% 4.9%;--card-foreground: 210 40% 98%;--popover: 222.2 84% 4.9%;--popover-foreground: 210 40% 98%;--primary: 199 89% 48%;--primary-foreground: 210 40% 98%;--secondary: 217.2 32.6% 17.5%;--secondary-foreground: 210 40% 98%;--muted: 217.2 32.6% 17.5%;--muted-foreground: 215 20.2% 65.1%;--accent: 217.2 32.6% 17.5%;--accent-foreground: 210 40% 98%;--destructive: 0 62.8% 30.6%;--destructive-foreground: 210 40% 98%;--border: 217.2 32.6% 17.5%;--input: 217.2 32.6% 17.5%;--ring: 199 89% 48%;display:block;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,sans-serif;color-scheme:dark}*,*:before,*:after{box-sizing:border-box}::-webkit-scrollbar{width:6px;height:6px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#ffffff26;border-radius:3px}::-webkit-scrollbar-thumb:hover{background:#ffffff4d}.selection\\:bg-sky-500 *::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500 *::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30 *::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30 *::selection{background-color:#0ea5e94d}.selection\\:text-white *::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white *::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:bg-sky-500::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30::selection{background-color:#0ea5e94d}.selection\\:text-white::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.placeholder\\:text-muted-foreground::-moz-placeholder{color:hsl(var(--muted-foreground))}.placeholder\\:text-muted-foreground::placeholder{color:hsl(var(--muted-foreground))}.placeholder\\:text-slate-500::-moz-placeholder{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.placeholder\\:text-slate-500::placeholder{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.hover\\:bg-accent:hover{background-color:hsl(var(--accent))}.hover\\:bg-amber-500:hover{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.hover\\:bg-destructive\\/80:hover{background-color:hsl(var(--destructive) / .8)}.hover\\:bg-destructive\\/90:hover{background-color:hsl(var(--destructive) / .9)}.hover\\:bg-primary\\/80:hover{background-color:hsl(var(--primary) / .8)}.hover\\:bg-primary\\/90:hover{background-color:hsl(var(--primary) / .9)}.hover\\:bg-rose-500:hover{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.hover\\:bg-rose-500\\/30:hover{background-color:#f43f5e4d}.hover\\:bg-rose-600\\/40:hover{background-color:#e11d4866}.hover\\:bg-secondary\\/80:hover{background-color:hsl(var(--secondary) / .8)}.hover\\:bg-slate-700:hover{--tw-bg-opacity: 1;background-color:rgb(51 65 85 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-800:hover{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-800\\/40:hover{background-color:#1e293b66}.hover\\:from-sky-400:hover{--tw-gradient-from: #38bdf8 var(--tw-gradient-from-position);--tw-gradient-to: rgb(56 189 248 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.hover\\:to-blue-500:hover{--tw-gradient-to: #3b82f6 var(--tw-gradient-to-position)}.hover\\:text-accent-foreground:hover{color:hsl(var(--accent-foreground))}.hover\\:text-slate-200:hover{--tw-text-opacity: 1;color:rgb(226 232 240 / var(--tw-text-opacity, 1))}.hover\\:text-white:hover{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:underline:hover{text-decoration-line:underline}.focus\\:border-sky-500\\/50:focus{border-color:#0ea5e980}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-1:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-ring:focus{--tw-ring-color: hsl(var(--ring))}.focus\\:ring-sky-500:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(14 165 233 / var(--tw-ring-opacity, 1))}.focus\\:ring-offset-2:focus{--tw-ring-offset-width: 2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-1:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-color: hsl(var(--ring))}.active\\:bg-rose-500\\/40:active{background-color:#f43f5e66}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-50:disabled{opacity:.5}@media(min-width:640px){.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:flex{display:flex}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:items-center{align-items:center}.sm\\:justify-end{justify-content:flex-end}.sm\\:space-x-2>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(.5rem * var(--tw-space-x-reverse));margin-left:calc(.5rem * calc(1 - var(--tw-space-x-reverse)))}.sm\\:self-center{align-self:center}.sm\\:p-6{padding:1.5rem}.sm\\:px-6{padding-left:1.5rem;padding-right:1.5rem}.sm\\:pb-0{padding-bottom:0}.sm\\:text-left{text-align:left}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:hidden{display:none}.md\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}}@media(min-width:1024px){.lg\\:grid-cols-6{grid-template-columns:repeat(6,minmax(0,1fr))}}', zy = Lm({
  component: Ty,
  styles: Pm,
  onHassChange: (o) => oe.getState().setHass(o)
}), Ey = ({
  hass: o,
  config: v
}) => {
  const d = oe((K) => K.hass), r = oe((K) => K.selectedBrands), C = oe((K) => K.selectedVersions), _ = oe((K) => K.submitting), M = oe((K) => K.errors), R = oe((K) => K.setSelectedBrand), D = oe((K) => K.setSelectedVersion), A = oe((K) => K.flashEntity), z = o || d, h = Qi.useMemo(() => {
    if (v?.entity) return v.entity;
    if (z?.states) {
      const K = Object.keys(z.states).find(
        (E) => E.startsWith("update.linkerlabs_") || E.startsWith("update.") && E.includes("openhvac")
      );
      return K || Object.keys(z.states).find((E) => E.startsWith("update."));
    }
  }, [v?.entity, z?.states]), j = h ? z?.states[h] : void 0, H = j?.attributes || {}, Q = !!(j && j.state !== "unavailable"), ft = Math.min(Math.max(H.update_percentage ?? 0, 0), 100), W = !!(H.in_progress || h && _[h]), ot = (H.current_brand || "mitsubishi").toLowerCase(), Nt = H.installed_version || (j?.state !== "off" && j?.state !== "on" && j?.state !== "unavailable" ? j?.state : "v1.0.0") || "v1.0.0", $t = H.hw_revision || "Rev 1.0", Xt = H.active_partition || "ota_0", jt = H.status_message || `Flashing target partition (${ft}%)...`, Mt = H.available_brands && H.available_brands.length > 0 ? H.available_brands : ["mitsubishi", "daikin", "panasonic", "hisense", "midea"], F = H.available_versions && H.available_versions.length > 0 ? H.available_versions : [Nt, H.latest_version].filter(Boolean);
  if (P.useEffect(() => {
    if (h) {
      if (!r[h] && Mt.length > 0) {
        const K = Mt.includes(ot) ? ot : Mt[0];
        R(h, K);
      }
      if (!C[h] && F.length > 0) {
        const K = H.latest_version || Nt;
        D(h, K);
      }
    }
  }, [
    h,
    r,
    C,
    Mt,
    F,
    ot,
    Nt,
    H.latest_version,
    R,
    D
  ]), !z || !h)
    return /* @__PURE__ */ s.jsx("div", { className: "p-4 text-xs text-muted-foreground", children: "Searching for OpenHVAC firmware entities..." });
  if (!j)
    return /* @__PURE__ */ s.jsxs("div", { className: "p-4 text-xs text-rose-400", children: [
      "Entity ",
      /* @__PURE__ */ s.jsx("strong", { children: h }),
      " not found in Home Assistant."
    ] });
  const at = r[h] || ot, At = C[h] || H.latest_version || Nt, I = !!_[h], Dt = M[h], Rt = v?.title || H.device_name || (H.mac_suffix ? `OpenHVAC — ${H.mac_suffix}` : "OpenHVAC"), Oe = [
    H.serial_number ? `SN: ${H.serial_number}` : "Firmware Lifecycle Supervisor",
    H.area ? `Area: ${H.area}` : null,
    H.ip_address ? H.ip_address : null
  ].filter(Boolean), be = () => {
    A(h, at, At);
  };
  return /* @__PURE__ */ s.jsxs("div", { className: "rounded-xl border border-slate-800 bg-slate-900/95 text-card-foreground shadow-md p-4 space-y-4 font-sans select-none", children: [
    /* @__PURE__ */ s.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ s.jsx("div", { className: "h-8 w-8 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0", children: /* @__PURE__ */ s.jsx(Ii, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ s.jsxs("div", { children: [
          /* @__PURE__ */ s.jsx("h3", { className: "text-sm font-semibold text-foreground tracking-tight", children: Rt }),
          /* @__PURE__ */ s.jsx("p", { className: "text-[11px] text-muted-foreground", children: Oe.join(" • ") })
        ] })
      ] }),
      /* @__PURE__ */ s.jsx("span", { className: "text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700/60", children: $t })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
      H.mac_suffix && /* @__PURE__ */ s.jsxs("span", { className: "text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700/60", children: [
        "SN: ",
        H.mac_suffix
      ] }),
      /* @__PURE__ */ s.jsxs(Tl, { variant: Q ? "online" : "offline", children: [
        "● ",
        Q ? "Online" : "Offline"
      ] }),
      /* @__PURE__ */ s.jsx(Tl, { variant: "brand", children: ot.toUpperCase() }),
      /* @__PURE__ */ s.jsxs(Tl, { variant: "version", children: [
        "v",
        Nt
      ] }),
      /* @__PURE__ */ s.jsxs(Tl, { variant: "slot", children: [
        "Slot: ",
        Xt
      ] }),
      /* @__PURE__ */ s.jsxs("span", { className: "text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1 font-medium", children: [
        /* @__PURE__ */ s.jsx(Av, { className: "h-3 w-3" }),
        " CRC-32 OK"
      ] })
    ] }),
    /* @__PURE__ */ s.jsx(
      Wm,
      {
        id: h,
        currentBrand: ot,
        currentVersion: Nt,
        latestVersion: H.latest_version,
        availableBrands: Mt,
        availableVersions: F,
        isOnline: Q,
        isFlashing: W,
        progress: ft,
        statusMessage: jt,
        selectedBrand: at,
        selectedVersion: At,
        isSubmitting: I,
        errorMessage: Dt,
        onBrandChange: (K) => R(h, K),
        onVersionChange: (K) => D(h, K),
        onFlash: be,
        buttonLabel: "Flash Engine via LAN",
        compact: !0
      }
    )
  ] });
}, Cy = Lm({
  component: Ey,
  styles: Pm,
  cardSize: 4,
  getStubConfig: (o, v) => {
    if (v && v.length > 0) {
      const d = v.find(
        (r) => r.includes("firmware") || r.startsWith("update.")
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
  customElements.get("openhvac-card") || customElements.define("openhvac-card", Cy);
} catch {
}
try {
  customElements.get("openhvac-panel") || customElements.define("openhvac-panel", zy);
} catch {
}
window.customCards = window.customCards || [];
window.customCards.some((o) => o.type === "openhvac-card") || window.customCards.push({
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
  sv as HassErrorBoundary,
  Cy as OpenHVACCard,
  zy as OpenHVACPanel,
  Ym as PortalContext,
  cv as PortalProvider,
  rv as adoptStylesheet,
  ov as createAdoptedStylesheet,
  Lm as createHassElement,
  iv as usePortalContainer
};
