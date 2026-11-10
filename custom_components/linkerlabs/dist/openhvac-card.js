function Aw(l, r) {
  for (var s = 0; s < r.length; s++) {
    const c = r[s];
    if (typeof c != "string" && !Array.isArray(c)) {
      for (const u in c)
        if (u !== "default" && !(u in l)) {
          const d = Object.getOwnPropertyDescriptor(c, u);
          d && Object.defineProperty(l, u, d.get ? d : {
            enumerable: !0,
            get: () => c[u]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(l, Symbol.toStringTag, { value: "Module" }));
}
function Rw(l) {
  return l && l.__esModule && Object.prototype.hasOwnProperty.call(l, "default") ? l.default : l;
}
var jf = { exports: {} }, wr = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var dp;
function zw() {
  if (dp) return wr;
  dp = 1;
  var l = Symbol.for("react.transitional.element"), r = Symbol.for("react.fragment");
  function s(c, u, d) {
    var m = null;
    if (d !== void 0 && (m = "" + d), u.key !== void 0 && (m = "" + u.key), "key" in u) {
      d = {};
      for (var p in u)
        p !== "key" && (d[p] = u[p]);
    } else d = u;
    return u = d.ref, {
      $$typeof: l,
      type: c,
      key: m,
      ref: u !== void 0 ? u : null,
      props: d
    };
  }
  return wr.Fragment = r, wr.jsx = s, wr.jsxs = s, wr;
}
var mp;
function jw() {
  return mp || (mp = 1, jf.exports = zw()), jf.exports;
}
var h = jw(), Mf = { exports: {} }, Sr = {}, Df = { exports: {} }, kf = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var hp;
function Mw() {
  return hp || (hp = 1, (function(l) {
    function r(D, I) {
      var J = D.length;
      D.push(I);
      e: for (; 0 < J; ) {
        var se = J - 1 >>> 1, X = D[se];
        if (0 < u(X, I))
          D[se] = I, D[J] = X, J = se;
        else break e;
      }
    }
    function s(D) {
      return D.length === 0 ? null : D[0];
    }
    function c(D) {
      if (D.length === 0) return null;
      var I = D[0], J = D.pop();
      if (J !== I) {
        D[0] = J;
        e: for (var se = 0, X = D.length, we = X >>> 1; se < we; ) {
          var je = 2 * (se + 1) - 1, Xe = D[je], O = je + 1, Q = D[O];
          if (0 > u(Xe, J))
            O < X && 0 > u(Q, Xe) ? (D[se] = Q, D[O] = J, se = O) : (D[se] = Xe, D[je] = J, se = je);
          else if (O < X && 0 > u(Q, J))
            D[se] = Q, D[O] = J, se = O;
          else break e;
        }
      }
      return I;
    }
    function u(D, I) {
      var J = D.sortIndex - I.sortIndex;
      return J !== 0 ? J : D.id - I.id;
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
    var b = [], y = [], x = 1, g = null, S = 3, _ = !1, N = !1, A = !1, E = !1, M = typeof setTimeout == "function" ? setTimeout : null, Y = typeof clearTimeout == "function" ? clearTimeout : null, H = typeof setImmediate < "u" ? setImmediate : null;
    function L(D) {
      for (var I = s(y); I !== null; ) {
        if (I.callback === null) c(y);
        else if (I.startTime <= D)
          c(y), I.sortIndex = I.expirationTime, r(b, I);
        else break;
        I = s(y);
      }
    }
    function P(D) {
      if (A = !1, L(D), !N)
        if (s(b) !== null)
          N = !0, q || (q = !0, ne());
        else {
          var I = s(y);
          I !== null && W(P, I.startTime - D);
        }
    }
    var q = !1, G = -1, V = 5, ee = -1;
    function F() {
      return E ? !0 : !(l.unstable_now() - ee < V);
    }
    function re() {
      if (E = !1, q) {
        var D = l.unstable_now();
        ee = D;
        var I = !0;
        try {
          e: {
            N = !1, A && (A = !1, Y(G), G = -1), _ = !0;
            var J = S;
            try {
              t: {
                for (L(D), g = s(b); g !== null && !(g.expirationTime > D && F()); ) {
                  var se = g.callback;
                  if (typeof se == "function") {
                    g.callback = null, S = g.priorityLevel;
                    var X = se(
                      g.expirationTime <= D
                    );
                    if (D = l.unstable_now(), typeof X == "function") {
                      g.callback = X, L(D), I = !0;
                      break t;
                    }
                    g === s(b) && c(b), L(D);
                  } else c(b);
                  g = s(b);
                }
                if (g !== null) I = !0;
                else {
                  var we = s(y);
                  we !== null && W(
                    P,
                    we.startTime - D
                  ), I = !1;
                }
              }
              break e;
            } finally {
              g = null, S = J, _ = !1;
            }
            I = void 0;
          }
        } finally {
          I ? ne() : q = !1;
        }
      }
    }
    var ne;
    if (typeof H == "function")
      ne = function() {
        H(re);
      };
    else if (typeof MessageChannel < "u") {
      var ge = new MessageChannel(), he = ge.port2;
      ge.port1.onmessage = re, ne = function() {
        he.postMessage(null);
      };
    } else
      ne = function() {
        M(re, 0);
      };
    function W(D, I) {
      G = M(function() {
        D(l.unstable_now());
      }, I);
    }
    l.unstable_IdlePriority = 5, l.unstable_ImmediatePriority = 1, l.unstable_LowPriority = 4, l.unstable_NormalPriority = 3, l.unstable_Profiling = null, l.unstable_UserBlockingPriority = 2, l.unstable_cancelCallback = function(D) {
      D.callback = null;
    }, l.unstable_forceFrameRate = function(D) {
      0 > D || 125 < D ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : V = 0 < D ? Math.floor(1e3 / D) : 5;
    }, l.unstable_getCurrentPriorityLevel = function() {
      return S;
    }, l.unstable_next = function(D) {
      switch (S) {
        case 1:
        case 2:
        case 3:
          var I = 3;
          break;
        default:
          I = S;
      }
      var J = S;
      S = I;
      try {
        return D();
      } finally {
        S = J;
      }
    }, l.unstable_requestPaint = function() {
      E = !0;
    }, l.unstable_runWithPriority = function(D, I) {
      switch (D) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          D = 3;
      }
      var J = S;
      S = D;
      try {
        return I();
      } finally {
        S = J;
      }
    }, l.unstable_scheduleCallback = function(D, I, J) {
      var se = l.unstable_now();
      switch (typeof J == "object" && J !== null ? (J = J.delay, J = typeof J == "number" && 0 < J ? se + J : se) : J = se, D) {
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
      return X = J + X, D = {
        id: x++,
        callback: I,
        priorityLevel: D,
        startTime: J,
        expirationTime: X,
        sortIndex: -1
      }, J > se ? (D.sortIndex = J, r(y, D), s(b) === null && D === s(y) && (A ? (Y(G), G = -1) : A = !0, W(P, J - se))) : (D.sortIndex = X, r(b, D), N || _ || (N = !0, q || (q = !0, ne()))), D;
    }, l.unstable_shouldYield = F, l.unstable_wrapCallback = function(D) {
      var I = S;
      return function() {
        var J = S;
        S = I;
        try {
          return D.apply(this, arguments);
        } finally {
          S = J;
        }
      };
    };
  })(kf)), kf;
}
var gp;
function Dw() {
  return gp || (gp = 1, Df.exports = Mw()), Df.exports;
}
var Uf = { exports: {} }, xe = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var pp;
function kw() {
  if (pp) return xe;
  pp = 1;
  var l = Symbol.for("react.transitional.element"), r = Symbol.for("react.portal"), s = Symbol.for("react.fragment"), c = Symbol.for("react.strict_mode"), u = Symbol.for("react.profiler"), d = Symbol.for("react.consumer"), m = Symbol.for("react.context"), p = Symbol.for("react.forward_ref"), b = Symbol.for("react.suspense"), y = Symbol.for("react.memo"), x = Symbol.for("react.lazy"), g = Symbol.for("react.activity"), S = Symbol.for("react.view_transition"), _ = Symbol.iterator;
  function N(O) {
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
  }, E = Object.assign, M = {};
  function Y(O, Q, $) {
    this.props = O, this.context = Q, this.refs = M, this.updater = $ || A;
  }
  Y.prototype.isReactComponent = {}, Y.prototype.setState = function(O, Q) {
    if (typeof O != "object" && typeof O != "function" && O != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, O, Q, "setState");
  }, Y.prototype.forceUpdate = function(O) {
    this.updater.enqueueForceUpdate(this, O, "forceUpdate");
  };
  function H() {
  }
  H.prototype = Y.prototype;
  function L(O, Q, $) {
    this.props = O, this.context = Q, this.refs = M, this.updater = $ || A;
  }
  var P = L.prototype = new H();
  P.constructor = L, E(P, Y.prototype), P.isPureReactComponent = !0;
  var q = Array.isArray;
  function G() {
  }
  var V = { H: null, A: null, T: null, S: null }, ee = Object.prototype.hasOwnProperty;
  function F(O, Q, $) {
    var oe = $.ref;
    return {
      $$typeof: l,
      type: O,
      key: Q,
      ref: oe !== void 0 ? oe : null,
      props: $
    };
  }
  function re(O, Q) {
    return F(O.type, Q, O.props);
  }
  function ne(O) {
    return typeof O == "object" && O !== null && O.$$typeof === l;
  }
  function ge(O) {
    var Q = { "=": "=0", ":": "=2" };
    return "$" + O.replace(/[=:]/g, function($) {
      return Q[$];
    });
  }
  var he = /\/+/g;
  function W(O, Q) {
    return typeof O == "object" && O !== null && O.key != null ? ge("" + O.key) : Q.toString(36);
  }
  function D(O) {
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
  function I(O, Q, $, oe, be) {
    var me = typeof O;
    (me === "undefined" || me === "boolean") && (O = null);
    var ae = !1;
    if (O === null) ae = !0;
    else
      switch (me) {
        case "bigint":
        case "string":
        case "number":
          ae = !0;
          break;
        case "object":
          switch (O.$$typeof) {
            case l:
            case r:
              ae = !0;
              break;
            case x:
              return ae = O._init, I(
                ae(O._payload),
                Q,
                $,
                oe,
                be
              );
          }
      }
    if (ae)
      return be = be(O), ae = oe === "" ? "." + W(O, 0) : oe, q(be) ? ($ = "", ae != null && ($ = ae.replace(he, "$&/") + "/"), I(be, Q, $, "", function(ye) {
        return ye;
      })) : be != null && (ne(be) && (be = re(
        be,
        $ + (be.key == null || O && O.key === be.key ? "" : ("" + be.key).replace(
          he,
          "$&/"
        ) + "/") + ae
      )), Q.push(be)), 1;
    ae = 0;
    var te = oe === "" ? "." : oe + ":";
    if (q(O))
      for (var ie = 0; ie < O.length; ie++)
        oe = O[ie], me = te + W(oe, ie), ae += I(
          oe,
          Q,
          $,
          me,
          be
        );
    else if (ie = N(O), typeof ie == "function")
      for (O = ie.call(O), ie = 0; !(oe = O.next()).done; )
        oe = oe.value, me = te + W(oe, ie++), ae += I(
          oe,
          Q,
          $,
          me,
          be
        );
    else if (me === "object") {
      if (typeof O.then == "function")
        return I(
          D(O),
          Q,
          $,
          oe,
          be
        );
      throw Q = String(O), Error(
        "Objects are not valid as a React child (found: " + (Q === "[object Object]" ? "object with keys {" + Object.keys(O).join(", ") + "}" : Q) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ae;
  }
  function J(O, Q, $) {
    if (O == null) return O;
    var oe = [], be = 0;
    return I(O, oe, "", "", function(me) {
      return Q.call($, me, be++);
    }), oe;
  }
  function se(O) {
    if (O._status === -1) {
      var Q = O._result, $ = Q();
      $.then(
        function(oe) {
          (O._status === 0 || O._status === -1) && (O._status = 1, O._result = oe, $.status === void 0 && ($.status = "fulfilled", $.value = oe));
        },
        function(oe) {
          (O._status === 0 || O._status === -1) && (O._status = 2, O._result = oe, $.status === void 0 && ($.status = "rejected", $.reason = oe));
        }
      ), O._status === -1 && (O._status = 0, O._result = $);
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
    var Q = V.T, $ = {};
    $.types = Q !== null ? Q.types : null, V.T = $;
    try {
      var oe = O(), be = V.S;
      be !== null && be($, oe), typeof oe == "object" && oe !== null && typeof oe.then == "function" && oe.then(G, X);
    } catch (me) {
      X(me);
    } finally {
      Q !== null && $.types !== null && (Q.types = $.types), V.T = Q;
    }
  }
  function je(O) {
    var Q = V.T;
    if (Q !== null) {
      var $ = Q.types;
      $ === null ? Q.types = [O] : $.indexOf(O) === -1 && $.push(O);
    } else we(je.bind(null, O));
  }
  var Xe = {
    map: J,
    forEach: function(O, Q, $) {
      J(
        O,
        function() {
          Q.apply(this, arguments);
        },
        $
      );
    },
    count: function(O) {
      var Q = 0;
      return J(O, function() {
        Q++;
      }), Q;
    },
    toArray: function(O) {
      return J(O, function(Q) {
        return Q;
      }) || [];
    },
    only: function(O) {
      if (!ne(O))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return O;
    }
  };
  return xe.Activity = g, xe.Children = Xe, xe.Component = Y, xe.Fragment = s, xe.Profiler = u, xe.PureComponent = L, xe.StrictMode = c, xe.Suspense = b, xe.ViewTransition = S, xe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = V, xe.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(O) {
      return V.H.useMemoCache(O);
    }
  }, xe.addTransitionType = je, xe.cache = function(O) {
    return function() {
      return O.apply(null, arguments);
    };
  }, xe.cacheSignal = function() {
    return null;
  }, xe.cloneElement = function(O, Q, $) {
    if (O == null)
      throw Error(
        "The argument must be a React element, but you passed " + O + "."
      );
    var oe = E({}, O.props), be = O.key;
    if (Q != null)
      for (me in Q.key !== void 0 && (be = "" + Q.key), Q)
        !ee.call(Q, me) || me === "key" || me === "__self" || me === "__source" || me === "ref" && Q.ref === void 0 || (oe[me] = Q[me]);
    var me = arguments.length - 2;
    if (me === 1) oe.children = $;
    else if (1 < me) {
      for (var ae = Array(me), te = 0; te < me; te++)
        ae[te] = arguments[te + 2];
      oe.children = ae;
    }
    return F(O.type, be, oe);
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
  }, xe.createElement = function(O, Q, $) {
    var oe, be = {}, me = null;
    if (Q != null)
      for (oe in Q.key !== void 0 && (me = "" + Q.key), Q)
        ee.call(Q, oe) && oe !== "key" && oe !== "__self" && oe !== "__source" && (be[oe] = Q[oe]);
    var ae = arguments.length - 2;
    if (ae === 1) be.children = $;
    else if (1 < ae) {
      for (var te = Array(ae), ie = 0; ie < ae; ie++)
        te[ie] = arguments[ie + 2];
      be.children = te;
    }
    if (O && O.defaultProps)
      for (oe in ae = O.defaultProps, ae)
        be[oe] === void 0 && (be[oe] = ae[oe]);
    return F(O, me, be);
  }, xe.createRef = function() {
    return { current: null };
  }, xe.forwardRef = function(O) {
    return { $$typeof: p, render: O };
  }, xe.isValidElement = ne, xe.lazy = function(O) {
    return {
      $$typeof: x,
      _payload: { _status: -1, _result: O },
      _init: se
    };
  }, xe.memo = function(O, Q) {
    return {
      $$typeof: y,
      type: O,
      compare: Q === void 0 ? null : Q
    };
  }, xe.startTransition = we, xe.unstable_useCacheRefresh = function() {
    return V.H.useCacheRefresh();
  }, xe.use = function(O) {
    return V.H.use(O);
  }, xe.useActionState = function(O, Q, $) {
    return V.H.useActionState(O, Q, $);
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
  }, xe.useImperativeHandle = function(O, Q, $) {
    return V.H.useImperativeHandle(O, Q, $);
  }, xe.useInsertionEffect = function(O, Q) {
    return V.H.useInsertionEffect(O, Q);
  }, xe.useLayoutEffect = function(O, Q) {
    return V.H.useLayoutEffect(O, Q);
  }, xe.useMemo = function(O, Q) {
    return V.H.useMemo(O, Q);
  }, xe.useOptimistic = function(O, Q) {
    return V.H.useOptimistic(O, Q);
  }, xe.useReducer = function(O, Q, $) {
    return V.H.useReducer(O, Q, $);
  }, xe.useRef = function(O) {
    return V.H.useRef(O);
  }, xe.useState = function(O) {
    return V.H.useState(O);
  }, xe.useSyncExternalStore = function(O, Q, $) {
    return V.H.useSyncExternalStore(
      O,
      Q,
      $
    );
  }, xe.useTransition = function() {
    return V.H.useTransition();
  }, xe.version = "19.3.1", xe;
}
var vp;
function pd() {
  return vp || (vp = 1, Uf.exports = kw()), Uf.exports;
}
var Hf = { exports: {} }, Ct = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var yp;
function Uw() {
  if (yp) return Ct;
  yp = 1;
  var l = pd();
  function r(x) {
    var g = "https://react.dev/errors/" + x;
    if (1 < arguments.length) {
      g += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var S = 2; S < arguments.length; S++)
        g += "&args[]=" + encodeURIComponent(arguments[S]);
    }
    return "Minified React error #" + x + "; visit " + g + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function s() {
  }
  var c = {
    d: {
      f: s,
      r: function() {
        throw Error(r(522));
      },
      D: s,
      C: s,
      L: s,
      m: s,
      X: s,
      S: s,
      M: s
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
  return Ct.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = c, Ct.browser = function(x) {
    return { $$typeof: d, _reason: x };
  }, Ct.createPortal = function(x, g) {
    var S = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!g || g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11)
      throw Error(r(299));
    return p(x, g, null, S);
  }, Ct.flushSync = function(x) {
    var g = b.T, S = c.p;
    try {
      if (b.T = null, c.p = 2, x) return x();
    } finally {
      b.T = g, c.p = S, c.d.f();
    }
  }, Ct.preconnect = function(x, g) {
    typeof x == "string" && (g ? (g = g.crossOrigin, g = typeof g == "string" ? g === "use-credentials" ? g : "" : void 0) : g = null, c.d.C(x, g));
  }, Ct.prefetchDNS = function(x) {
    typeof x == "string" && c.d.D(x);
  }, Ct.preinit = function(x, g) {
    if (typeof x == "string" && g && typeof g.as == "string") {
      var S = g.as, _ = y(S, g.crossOrigin), N = typeof g.integrity == "string" ? g.integrity : void 0, A = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
      S === "style" ? c.d.S(
        x,
        typeof g.precedence == "string" ? g.precedence : void 0,
        {
          crossOrigin: _,
          integrity: N,
          fetchPriority: A
        }
      ) : S === "script" && c.d.X(x, {
        crossOrigin: _,
        integrity: N,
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
          c.d.M(x, {
            crossOrigin: S,
            integrity: typeof g.integrity == "string" ? g.integrity : void 0,
            nonce: typeof g.nonce == "string" ? g.nonce : void 0,
            fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0
          });
        }
      } else g == null && c.d.M(x);
  }, Ct.preload = function(x, g) {
    if (typeof x == "string" && typeof g == "object" && g !== null && typeof g.as == "string") {
      var S = g.as, _ = y(S, g.crossOrigin);
      c.d.L(x, S, {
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
        c.d.m(x, {
          as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
          crossOrigin: S,
          integrity: typeof g.integrity == "string" ? g.integrity : void 0,
          nonce: typeof g.nonce == "string" ? g.nonce : void 0,
          fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0
        });
      } else c.d.m(x);
  }, Ct.requestFormReset = function(x) {
    c.d.r(x);
  }, Ct.unstable_batchedUpdates = function(x, g) {
    return x(g);
  }, Ct.useFormState = function(x, g, S) {
    return b.H.useFormState(x, g, S);
  }, Ct.useFormStatus = function() {
    return b.H.useHostTransitionStatus();
  }, Ct.version = "19.3.1", Ct;
}
var bp;
function fv() {
  if (bp) return Hf.exports;
  bp = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (r) {
        console.error(r);
      }
  }
  return l(), Hf.exports = Uw(), Hf.exports;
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
var xp;
function Hw() {
  if (xp) return Sr;
  xp = 1;
  var l = Dw(), r = pd(), s = fv();
  function c(e) {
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
      throw Error(c(188));
  }
  function y(e) {
    var t = e.alternate;
    if (!t) {
      if (t = d(e), t === null) throw Error(c(188));
      return t !== e ? null : e;
    }
    for (var n = e, a = t; ; ) {
      var o = n.return;
      if (o === null) break;
      var i = o.alternate;
      if (i === null) {
        if (a = o.return, a !== null) {
          n = a;
          continue;
        }
        break;
      }
      if (o.child === i.child) {
        for (i = o.child; i; ) {
          if (i === n) return b(o), e;
          if (i === a) return b(o), t;
          i = i.sibling;
        }
        throw Error(c(188));
      }
      if (n.return !== a.return) n = o, a = i;
      else {
        for (var f = !1, v = o.child; v; ) {
          if (v === n) {
            f = !0, n = o, a = i;
            break;
          }
          if (v === a) {
            f = !0, a = o, n = i;
            break;
          }
          v = v.sibling;
        }
        if (!f) {
          for (v = i.child; v; ) {
            if (v === n) {
              f = !0, n = i, a = o;
              break;
            }
            if (v === a) {
              f = !0, a = i, n = o;
              break;
            }
            v = v.sibling;
          }
          if (!f) throw Error(c(189));
        }
      }
      if (n.alternate !== a) throw Error(c(190));
    }
    if (n.tag !== 3) throw Error(c(188));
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
  function g(e, t, n, a, o, i) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, a, o, i) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && g(
        e.child,
        t,
        n,
        a,
        o,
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
  function _(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function N(e) {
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
        throw Error(c(559));
    }
  }
  var M = null, Y = null;
  function H(e, t, n) {
    return e === n ? !0 : e === t ? (M = e, !0) : !1;
  }
  function L(e, t, n) {
    return e === n ? (Y = e, !1) : e === t ? (Y !== null && (M = e), !0) : !1;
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
    for (var i = t; i; i = n(i)) o++;
    for (; 0 < a - o; ) e = n(e), a--;
    for (; 0 < o - a; ) t = n(t), o--;
    for (; a--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = n(e), t = n(t);
    }
    return null;
  }
  var G = Object.assign, V = Symbol.for("react.element"), ee = Symbol.for("react.transitional.element"), F = Symbol.for("react.portal"), re = Symbol.for("react.fragment"), ne = Symbol.for("react.strict_mode"), ge = Symbol.for("react.profiler"), he = Symbol.for("react.consumer"), W = Symbol.for("react.context"), D = Symbol.for("react.forward_ref"), I = Symbol.for("react.suspense"), J = Symbol.for("react.suspense_list"), se = Symbol.for("react.memo"), X = Symbol.for("react.lazy"), we = Symbol.for("react.activity"), je = Symbol.for("react.legacy_hidden"), Xe = Symbol.for("react.memo_cache_sentinel"), O = Symbol.for("react.view_transition"), Q = Symbol.for("react.recoverable"), $ = Symbol.iterator;
  function oe(e) {
    return e === null || typeof e != "object" ? null : (e = $ && e[$] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var be = Symbol.for("react.client.reference");
  function me(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === be ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case re:
        return "Fragment";
      case ge:
        return "Profiler";
      case ne:
        return "StrictMode";
      case I:
        return "Suspense";
      case J:
        return "SuspenseList";
      case we:
        return "Activity";
      case O:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case F:
          return "Portal";
        case W:
          return e.displayName || "Context";
        case he:
          return (e._context.displayName || "Context") + ".Consumer";
        case D:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case se:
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
  var ae = Array.isArray, te = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ie = s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ye = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Oe = [], ke = -1;
  function jt(e) {
    return { current: e };
  }
  function nt(e) {
    0 > ke || (e.current = Oe[ke], Oe[ke] = null, ke--);
  }
  function He(e, t) {
    ke++, Oe[ke] = e.current, e.current = t;
  }
  var vn = jt(null), To = jt(null), ia = jt(null), jr = jt(null);
  function Mr(e, t) {
    switch (He(ia, t), He(To, e), He(vn, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? wg(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = wg(t), e = Sg(t, e);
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
  function Cl() {
    nt(vn), nt(To), nt(ia);
  }
  function Fs(e) {
    var t = e.memoizedState;
    t !== null && (uo._currentValue = t.memoizedState, He(jr, e)), t = vn.current;
    var n = Sg(t, e.type);
    t !== n && (He(To, e), He(vn, n));
  }
  function Dr(e) {
    To.current === e && (nt(vn), nt(To)), jr.current === e && (nt(jr), uo._currentValue = ye);
  }
  var $s, qd;
  function sa(e) {
    if ($s === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        $s = t && t[1] || "", qd = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + $s + e + qd;
  }
  var Ws = !1;
  function ec(e, t) {
    if (!e || Ws) return "";
    Ws = !0;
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
                } catch (le) {
                  var R = le;
                }
                Reflect.construct(e, [], K);
              } else {
                try {
                  K.call();
                } catch (le) {
                  R = le;
                }
                K = !1;
                try {
                  var U = Object.getOwnPropertyDescriptor(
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
                  K && (U !== void 0 ? Object.defineProperty(e.prototype, "props", U) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (le) {
                R = le;
              }
              (K = e()) && typeof K.catch == "function" && K.catch(function() {
              });
            }
          } catch (le) {
            if (le && R && typeof le.stack == "string")
              return [le.stack, R.stack];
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
      var i = a.DetermineComponentFrameRoot(), f = i[0], v = i[1];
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
      Ws = !1, Error.prepareStackTrace = n;
    }
    return (n = e ? e.displayName || e.name : "") ? sa(n) : "";
  }
  function Mb(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return sa(e.type);
      case 16:
        return sa("Lazy");
      case 13:
        return e.child !== t && t !== null ? sa("Suspense Fallback") : sa("Suspense");
      case 19:
        return sa("SuspenseList");
      case 0:
      case 15:
        return ec(e.type, !1);
      case 11:
        return ec(e.type.render, !1);
      case 1:
        return ec(e.type, !0);
      case 31:
        return sa("Activity");
      case 30:
        return sa("ViewTransition");
      default:
        return "";
    }
  }
  function Gd(e) {
    try {
      var t = "", n = null;
      do
        t += Mb(e, n), n = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var tc = Object.prototype.hasOwnProperty, nc = l.unstable_scheduleCallback, ac = l.unstable_cancelCallback, Db = l.unstable_shouldYield, kb = l.unstable_requestPaint, Vt = l.unstable_now, Ub = l.unstable_getCurrentPriorityLevel, Xd = l.unstable_ImmediatePriority, Qd = l.unstable_UserBlockingPriority, kr = l.unstable_NormalPriority, Hb = l.unstable_LowPriority, Zd = l.unstable_IdlePriority, Lb = l.log, Bb = l.unstable_setDisableYieldValue, Oo = null, Yt = null;
  function ca(e) {
    if (typeof Lb == "function" && Bb(e), Yt && typeof Yt.setStrictMode == "function")
      try {
        Yt.setStrictMode(Oo, e);
      } catch {
      }
  }
  var qt = Math.clz32 ? Math.clz32 : qb, Vb = Math.log, Yb = Math.LN2;
  function qb(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Vb(e) / Yb | 0) | 0;
  }
  var Ur = 256, Hr = 262144, Lr = 4194304;
  function Qa(e) {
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
  function Br(e, t, n) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var o = 0, i = e.suspendedLanes, f = e.pingedLanes;
    e = e.warmLanes;
    var v = a & 134217727;
    return v !== 0 ? (a = v & ~i, a !== 0 ? o = Qa(a) : (f &= v, f !== 0 ? o = Qa(f) : n || (n = v & ~e, n !== 0 && (o = Qa(n))))) : (v = a & ~i, v !== 0 ? o = Qa(v) : f !== 0 ? o = Qa(f) : n || (n = a & ~e, n !== 0 && (o = Qa(n)))), o === 0 ? 0 : t !== 0 && t !== o && (t & i) === 0 && (i = o & -o, n = t & -t, i >= n || i === 32 && (n & 4194048) !== 0) ? t : o;
  }
  function Ao(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Kd(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n; ) {
        var a = 31 - qt(n), o = 1 << a;
        t |= e[a], n &= ~o;
      }
    return t;
  }
  function Gb(e, t) {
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
  function Pd() {
    var e = Lr;
    return Lr <<= 1, (Lr & 62914560) === 0 && (Lr = 4194304), e;
  }
  function lc(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Ro(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Xb(e, t, n, a, o, i) {
    var f = e.pendingLanes;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
    var v = e.entanglements, C = e.expirationTimes, j = e.hiddenUpdates;
    for (n = f & ~n; 0 < n; ) {
      var B = 31 - qt(n), K = 1 << B;
      v[B] = 0, C[B] = -1;
      var R = j[B];
      if (R !== null)
        for (j[B] = null, B = 0; B < R.length; B++) {
          var U = R[B];
          U !== null && (U.lane &= -536870913);
        }
      n &= ~K;
    }
    a !== 0 && Jd(e, a, 0), i !== 0 && o === 0 && e.tag !== 0 && (e.suspendedLanes |= i & ~(f & ~t));
  }
  function Jd(e, t, n) {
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
  function Fd(e, t) {
    var n = t & -t;
    return n = (n & 42) !== 0 ? 1 : oc(n), (n & (e.suspendedLanes | t)) !== 0 ? 0 : n;
  }
  function oc(e) {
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
  function rc(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function $d() {
    var e = ie.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : op(e.type));
  }
  function Wd(e, t) {
    var n = ie.p;
    try {
      return ie.p = e, t();
    } finally {
      ie.p = n;
    }
  }
  var Un = Math.random().toString(36).slice(2), vt = "__reactFiber$" + Un, Mt = "__reactProps$" + Un, _l = "__reactContainer$" + Un, em = "__reactEvents$" + Un, Qb = "__reactListeners$" + Un, Zb = "__reactHandles$" + Un, tm = "__reactResources$" + Un, zo = "__reactMarker$" + Un, Vr = "__reactLoad$" + Un;
  function Yr(e) {
    delete e[vt], delete e[Mt], delete e[Qb], delete e[Zb];
  }
  function Za(e) {
    var t;
    if (t = e[vt]) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[_l] || n[vt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
          for (e = Bg(e); e !== null; ) {
            if (n = e[vt]) return n;
            e = Bg(e);
          }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function El(e) {
    if (e = e[vt] || e[_l]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function jo(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(c(33));
  }
  function Nl(e) {
    var t = e[tm];
    return t || (t = e[tm] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function dt(e) {
    e[zo] = !0;
  }
  function nm(e) {
    e[Vr] = void 0;
  }
  var am = /* @__PURE__ */ new Set(), lm = {};
  function Ka(e, t) {
    Tl(e, t), Tl(e + "Capture", t);
  }
  function Tl(e, t) {
    for (lm[e] = t, e = 0; e < t.length; e++)
      am.add(t[e]);
  }
  var Kb = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), om = {}, rm = {};
  function Pb(e) {
    return tc.call(rm, e) ? !0 : tc.call(om, e) ? !1 : Kb.test(e) ? rm[e] = !0 : (om[e] = !0, !1);
  }
  var De = !1;
  function im() {
    var e = De;
    return De = !1, e;
  }
  function qr(e, t, n) {
    if (Pb(t))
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
  function Gr(e, t, n) {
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
  function sm(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Jb(e, t, n) {
    var a = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var o = a.get, i = a.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return o.call(this);
        },
        set: function(f) {
          n = "" + f, i.call(this, f);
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
  function ic(e) {
    if (!e._valueTracker) {
      var t = sm(e) ? "checked" : "value";
      e._valueTracker = Jb(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function cm(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), a = "";
    return e && (a = sm(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== n ? (t.setValue(e), !0) : !1;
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
  function sc(e, t, n, a, o, i, f, v) {
    e.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? e.type = f : e.removeAttribute("type"), t != null ? f === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Gt(t)) : e.value !== "" + Gt(t) && (e.value = "" + Gt(t)) : f !== "submit" && f !== "reset" || e.removeAttribute("value"), t != null ? f === "number" && e.value == t ? cc(e, Gt(e.value)) : cc(e, Gt(t)) : n != null ? cc(e, Gt(n)) : a != null && e.removeAttribute("value"), o == null && i != null && (e.defaultChecked = !!i), o != null && (e.checked = o && typeof o != "function" && typeof o != "symbol"), v != null && typeof v != "function" && typeof v != "symbol" && typeof v != "boolean" ? e.name = "" + Gt(v) : e.removeAttribute("name");
  }
  function um(e, t, n, a, o, i, f, v) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (e.type = i), t != null || n != null) {
      if (!(i !== "submit" && i !== "reset" || t != null)) {
        ic(e);
        return;
      }
      n = n != null ? "" + Gt(n) : "", t = t != null ? "" + Gt(t) : n, v || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? o, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = v ? e.checked : !!a, e.defaultChecked = !!a, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (e.name = f), ic(e);
  }
  function cc(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function Ol(e, t, n, a) {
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
  function fm(e, t, n) {
    if (t != null && (t = "" + Gt(t), t !== e.value && (e.value = t), n == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + Gt(n) : "";
  }
  function dm(e, t, n, a) {
    if (t == null) {
      if (a != null) {
        if (n != null) throw Error(c(92));
        if (ae(a)) {
          if (1 < a.length) throw Error(c(93));
          a = a[0];
        }
        n = a;
      }
      n == null && (n = ""), t = n;
    }
    n = Gt(t), e.defaultValue = n, a = e.textContent, a === n && a !== "" && a !== null && (e.value = a), ic(e);
  }
  function Al(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Fb = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function mm(e, t, n) {
    var a = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Fb.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
  }
  function hm(e, t, n) {
    if (t != null && typeof t != "object")
      throw Error(c(62));
    if (e = e.style, n != null) {
      for (var a in n)
        !n.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", De = !0);
      for (var o in t)
        a = t[o], t.hasOwnProperty(o) && n[o] !== a && (mm(e, o, a), De = !0);
    } else
      for (var i in t)
        t.hasOwnProperty(i) && mm(e, i, t[i]);
  }
  function uc(e) {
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
  var $b = /* @__PURE__ */ new Map([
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
  ]), Wb = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Xr(e) {
    return Wb.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function yn() {
  }
  var fc = null;
  function dc(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Rl = null, zl = null;
  function gm(e) {
    var t = El(e);
    if (t && (e = t.stateNode)) {
      var n = e[Mt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (sc(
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
                if (!o) throw Error(c(90));
                sc(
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
              a = n[t], a.form === e.form && cm(a);
          }
          break e;
        case "textarea":
          fm(e, n.value, n.defaultValue);
          break e;
        case "select":
          t = n.value, t != null && Ol(e, !!n.multiple, t, !1);
      }
    }
  }
  var mc = !1;
  function pm(e, t, n) {
    if (mc) return e(t, n);
    mc = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (mc = !1, (Rl !== null || zl !== null) && (Xi(), Rl && (t = Rl, e = zl, zl = Rl = null, gm(t), e)))
        for (t = 0; t < e.length; t++) gm(e[t]);
    }
  }
  function Mo(e, t) {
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
        c(231, t, typeof n)
      );
    return n;
  }
  var Ln = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), hc = !1;
  if (Ln)
    try {
      var Do = {};
      Object.defineProperty(Do, "passive", {
        get: function() {
          hc = !0;
        }
      }), window.addEventListener("test", Do, Do), window.removeEventListener("test", Do, Do);
    } catch {
      hc = !1;
    }
  var ua = null, gc = null, Qr = null;
  function vm() {
    if (Qr) return Qr;
    var e, t = gc, n = t.length, a, o = "value" in ua ? ua.value : ua.textContent, i = o.length;
    for (e = 0; e < n && t[e] === o[e]; e++) ;
    var f = n - e;
    for (a = 1; a <= f && t[n - a] === o[i - a]; a++) ;
    return Qr = o.slice(e, 1 < a ? 1 - a : void 0);
  }
  function Zr(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Kr() {
    return !0;
  }
  function ym() {
    return !1;
  }
  function Nt(e) {
    function t(n, a, o, i, f) {
      this._reactName = n, this._targetInst = o, this.type = a, this.nativeEvent = i, this.target = f, this.currentTarget = null;
      for (var v in e)
        e.hasOwnProperty(v) && (n = e[v], this[v] = n ? n(i) : i[v]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? Kr : ym, this.isPropagationStopped = ym, this;
    }
    return G(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Kr);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Kr);
      },
      persist: function() {
      },
      isPersistent: Kr
    }), t;
  }
  var fa = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Pr = Nt(fa), ko = G({}, fa, { view: 0, detail: 0 }), ex = Nt(ko), pc, vc, Uo, Jr = G({}, ko, {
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
    getModifierState: bc,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Uo && (Uo && e.type === "mousemove" ? (pc = e.screenX - Uo.screenX, vc = e.screenY - Uo.screenY) : vc = pc = 0, Uo = e), pc);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : vc;
    }
  }), bm = Nt(Jr), tx = G({}, Jr, { dataTransfer: 0 }), nx = Nt(tx), ax = G({}, ko, { relatedTarget: 0 }), yc = Nt(ax), lx = G({}, fa, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), ox = Nt(lx), rx = G({}, fa, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), ix = Nt(rx), sx = G({}, fa, { data: 0 }), xm = Nt(sx), cx = {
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
  }, ux = {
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
  }, fx = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function dx(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = fx[e]) ? !!t[e] : !1;
  }
  function bc() {
    return dx;
  }
  var mx = G({}, ko, {
    key: function(e) {
      if (e.key) {
        var t = cx[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Zr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? ux[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: bc,
    charCode: function(e) {
      return e.type === "keypress" ? Zr(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Zr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), hx = Nt(mx), gx = G({}, Jr, {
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
  }), wm = Nt(gx), px = G({}, fa, { submitter: 0 }), vx = Nt(px), yx = G({}, ko, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: bc
  }), bx = Nt(yx), xx = G({}, fa, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), wx = Nt(xx), Sx = G({}, Jr, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Cx = Nt(Sx), _x = G({}, fa, {
    newState: 0,
    oldState: 0,
    source: 0
  }), Ex = Nt(_x), Nx = [9, 13, 27, 32], xc = Ln && "CompositionEvent" in window, Ho = null;
  Ln && "documentMode" in document && (Ho = document.documentMode);
  var Tx = Ln && "TextEvent" in window && !Ho, Sm = Ln && (!xc || Ho && 8 < Ho && 11 >= Ho), Cm = " ", _m = !1;
  function Em(e, t) {
    switch (e) {
      case "keyup":
        return Nx.indexOf(t.keyCode) !== -1;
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
  function Nm(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var jl = !1;
  function Ox(e, t) {
    switch (e) {
      case "compositionend":
        return Nm(t);
      case "keypress":
        return t.which !== 32 ? null : (_m = !0, Cm);
      case "textInput":
        return e = t.data, e === Cm && _m ? null : e;
      default:
        return null;
    }
  }
  function Ax(e, t) {
    if (jl)
      return e === "compositionend" || !xc && Em(e, t) ? (e = vm(), Qr = gc = ua = null, jl = !1, e) : null;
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
        return Sm && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Rx = {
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
  function Tm(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Rx[e.type] : t === "textarea";
  }
  function Om(e, t, n, a) {
    Rl ? zl ? zl.push(a) : zl = [a] : Rl = a, t = Ii(t, "onChange"), 0 < t.length && (n = new Pr(
      "onChange",
      "change",
      null,
      n,
      a
    ), e.push({ event: n, listeners: t }));
  }
  var Lo = null, Bo = null;
  function zx(e) {
    gg(e, 0);
  }
  function Ir(e) {
    var t = jo(e);
    if (cm(t)) return e;
  }
  function Am(e, t) {
    if (e === "change") return t;
  }
  var Rm = !1;
  if (Ln) {
    var wc;
    if (Ln) {
      var Sc = "oninput" in document;
      if (!Sc) {
        var zm = document.createElement("div");
        zm.setAttribute("oninput", "return;"), Sc = typeof zm.oninput == "function";
      }
      wc = Sc;
    } else wc = !1;
    Rm = wc && (!document.documentMode || 9 < document.documentMode);
  }
  function jm() {
    Lo && (Lo.detachEvent("onpropertychange", Mm), Bo = Lo = null);
  }
  function Mm(e) {
    if (e.propertyName === "value" && Ir(Bo)) {
      var t = [];
      Om(
        t,
        Bo,
        e,
        dc(e)
      ), pm(zx, t);
    }
  }
  function jx(e, t, n) {
    e === "focusin" ? (jm(), Lo = t, Bo = n, Lo.attachEvent("onpropertychange", Mm)) : e === "focusout" && jm();
  }
  function Mx(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Ir(Bo);
  }
  function Dx(e, t) {
    if (e === "click") return Ir(t);
  }
  function kx(e, t) {
    if (e === "input" || e === "change")
      return Ir(t);
  }
  function Ux(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Xt = typeof Object.is == "function" ? Object.is : Ux;
  function Vo(e, t) {
    if (Xt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var n = Object.keys(e), a = Object.keys(t);
    if (n.length !== a.length) return !1;
    for (a = 0; a < n.length; a++) {
      var o = n[a];
      if (!tc.call(t, o) || !Xt(e[o], t[o]))
        return !1;
    }
    return !0;
  }
  function Cc(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Dm(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function km(e, t) {
    var n = Dm(e);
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
      n = Dm(n);
    }
  }
  function Um(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Um(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Hm(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Cc(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = Cc(e.document);
    }
    return t;
  }
  function _c(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var Hx = Ln && "documentMode" in document && 11 >= document.documentMode, Ml = null, Ec = null, Yo = null, Nc = !1;
  function Lm(e, t, n) {
    var a = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Nc || Ml == null || Ml !== Cc(a) || (a = Ml, "selectionStart" in a && _c(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Yo && Vo(Yo, a) || (Yo = a, a = Ii(Ec, "onSelect"), 0 < a.length && (t = new Pr(
      "onSelect",
      "select",
      null,
      t,
      n
    ), e.push({ event: t, listeners: a }), t.target = Ml)));
  }
  function Pa(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Dl = {
    animationend: Pa("Animation", "AnimationEnd"),
    animationiteration: Pa("Animation", "AnimationIteration"),
    animationstart: Pa("Animation", "AnimationStart"),
    transitionrun: Pa("Transition", "TransitionRun"),
    transitionstart: Pa("Transition", "TransitionStart"),
    transitioncancel: Pa("Transition", "TransitionCancel"),
    transitionend: Pa("Transition", "TransitionEnd")
  }, Tc = {}, Bm = {};
  Ln && (Bm = document.createElement("div").style, "AnimationEvent" in window || (delete Dl.animationend.animation, delete Dl.animationiteration.animation, delete Dl.animationstart.animation), "TransitionEvent" in window || delete Dl.transitionend.transition);
  function Ja(e) {
    if (Tc[e]) return Tc[e];
    if (!Dl[e]) return e;
    var t = Dl[e], n;
    for (n in t)
      if (t.hasOwnProperty(n) && n in Bm)
        return Tc[e] = t[n];
    return e;
  }
  var Vm = Ja("animationend"), Ym = Ja("animationiteration"), qm = Ja("animationstart"), Lx = Ja("transitionrun"), Bx = Ja("transitionstart"), Vx = Ja("transitioncancel"), Gm = Ja("transitionend"), Xm = /* @__PURE__ */ new Map(), Oc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Oc.push("scrollEnd");
  function un(e, t) {
    Xm.set(e, t), Ka(t, [e]);
  }
  var Yx = 0;
  function Bn(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = hn.identifierPrefix;
    var n = Yx++;
    return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
  }
  function Qm(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, n = eo;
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
    return e = Qm(e), t = Qm(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var Fr = typeof reportError == "function" ? reportError : function(e) {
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
  }, en = [], kl = 0, Ac = 0;
  function $r() {
    for (var e = kl, t = Ac = kl = 0; t < e; ) {
      var n = en[t];
      en[t++] = null;
      var a = en[t];
      en[t++] = null;
      var o = en[t];
      en[t++] = null;
      var i = en[t];
      if (en[t++] = null, a !== null && o !== null) {
        var f = a.pending;
        f === null ? o.next = o : (o.next = f.next, f.next = o), a.pending = o;
      }
      i !== 0 && Zm(n, o, i);
    }
  }
  function Wr(e, t, n, a) {
    en[kl++] = e, en[kl++] = t, en[kl++] = n, en[kl++] = a, Ac |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function Rc(e, t, n, a) {
    return Wr(e, t, n, a), ei(e);
  }
  function Ia(e, t) {
    return Wr(e, null, null, t), ei(e);
  }
  function Zm(e, t, n) {
    e.lanes |= n;
    var a = e.alternate;
    a !== null && (a.lanes |= n);
    for (var o = !1, i = e.return; i !== null; )
      i.childLanes |= n, a = i.alternate, a !== null && (a.childLanes |= n), i.tag === 22 && (e = i.stateNode, e === null || e._visibility & 1 || (o = !0)), e = i, i = i.return;
    return e.tag === 3 ? (i = e.stateNode, o && t !== null && (o = 31 - qt(n), e = i.hiddenUpdates, a = e[o], a === null ? e[o] = [t] : a.push(t), t.lane = n | 536870912), i) : null;
  }
  function ei(e) {
    if (50 < cr)
      throw cr = 0, Gi = null, Error(c(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Ul = {};
  function qx(e, t, n, a) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Dt(e, t, n, a) {
    return new qx(e, t, n, a);
  }
  function zc(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Yn(e, t) {
    var n = e.alternate;
    return n === null ? (n = Dt(
      e.tag,
      t,
      e.key,
      e.mode
    ), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 1206910976, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
  }
  function Km(e, t) {
    e.flags &= 1206910978;
    var n = e.alternate;
    return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function ti(e, t, n, a, o, i) {
    var f = 0;
    if (a = e, typeof a == "function") zc(a) && (f = 1);
    else if (typeof a == "string")
      f = pw(
        e,
        n,
        vn.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case we:
          return e = Dt(31, n, t, o), e.elementType = we, e.lanes = i, e;
        case re:
          return Fa(n.children, o, i, t);
        case ne:
          f = 8, o |= 24;
          break;
        case ge:
          return e = Dt(12, n, t, o | 2), e.elementType = ge, e.lanes = i, e;
        case I:
          return e = Dt(13, n, t, o), e.elementType = I, e.lanes = i, e;
        case J:
          return e = Dt(19, n, t, o), e.elementType = J, e.lanes = i, e;
        case je:
        case O:
          return e = o | 32, e = Dt(30, n, t, e), e.elementType = O, e.lanes = i, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case W:
                f = 10;
                break e;
              case he:
                f = 9;
                break e;
              case D:
                f = 11;
                break e;
              case se:
                f = 14;
                break e;
              case X:
                f = 16, a = null;
                break e;
            }
          f = 29, n = Error(
            c(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = Dt(f, n, t, o), t.elementType = e, t.type = a, t.lanes = i, t;
  }
  function Fa(e, t, n, a) {
    return e = Dt(7, e, a, t), e.lanes = n, e;
  }
  function jc(e, t, n) {
    return e = Dt(6, e, null, t), e.lanes = n, e;
  }
  function Pm(e) {
    var t = Dt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Mc(e, t, n) {
    return t = Dt(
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
  var Jm = /* @__PURE__ */ new WeakMap();
  function tn(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = Jm.get(e);
      return n !== void 0 ? n : (t = {
        value: e,
        source: t,
        stack: Gd(t)
      }, Jm.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Gd(t)
    };
  }
  var Hl = [], Ll = 0, ni = null, qo = 0, nn = [], an = 0, da = null, bn = 1, xn = "";
  function qn(e, t) {
    Hl[Ll++] = qo, Hl[Ll++] = ni, ni = e, qo = t;
  }
  function Im(e, t, n) {
    nn[an++] = bn, nn[an++] = xn, nn[an++] = da, da = e;
    var a = bn;
    e = xn;
    var o = 32 - qt(a) - 1;
    a &= ~(1 << o), n += 1;
    var i = 32 - qt(t) + o;
    if (30 < i) {
      var f = o - o % 5;
      i = (a & (1 << f) - 1).toString(32), a >>= f, o -= f, bn = 1 << 32 - qt(t) + o | n << o | a, xn = i + e;
    } else
      bn = 1 << i | n << o | a, xn = e;
  }
  function ai(e) {
    e.return !== null && (qn(e, 1), Im(e, 1, 0));
  }
  function Dc(e) {
    for (; e === ni; )
      ni = Hl[--Ll], Hl[Ll] = null, qo = Hl[--Ll], Hl[Ll] = null;
    for (; e === da; )
      da = nn[--an], nn[an] = null, xn = nn[--an], nn[an] = null, bn = nn[--an], nn[an] = null;
  }
  function Fm(e, t) {
    nn[an++] = bn, nn[an++] = xn, nn[an++] = da, bn = t.id, xn = t.overflow, da = e;
  }
  var mt = null, Ze = null, _e = !1, ma = null, ln = !1, kc = Error(c(519));
  function ha(e) {
    var t = Error(
      c(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Go(tn(t, e)), kc;
  }
  function $m(e) {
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
        for (n = 0; n < fr.length; n++)
          Te(fr[n], t);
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
        Te("invalid", t), um(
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
        Te("invalid", t), dm(t, a.value, a.defaultValue, a.children);
    }
    n = a.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || a.suppressHydrationWarning === !0 || bg(t.textContent, n) ? (a.popover != null && (Te("beforetoggle", t), Te("toggle", t)), a.onScroll != null && Te("scroll", t), a.onScrollEnd != null && Te("scrollend", t), a.onClick != null && (t.onclick = yn), t = !0) : t = !1, t || ha(e, !0);
  }
  function li(e) {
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
  function Bl(e) {
    if (e !== mt) return !1;
    if (!_e) return li(e), _e = !0, !1;
    var t = e.tag, n;
    if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || df(e.type, e.memoizedProps)), n = !n), n && Ze && ha(e), li(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(c(317));
      Ze = Lg(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(c(317));
      Ze = Lg(e);
    } else
      t === 27 ? (t = Ze, Ra(e.type) ? (e = wf, wf = null, Ze = e) : Ze = t) : Ze = mt ? rn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function $a() {
    Ze = mt = null, _e = !1;
  }
  function Uc() {
    var e = ma;
    return e !== null && (Ht === null ? Ht = e : Ht.push.apply(
      Ht,
      e
    ), ma = null), e;
  }
  function Go(e) {
    ma === null ? ma = [e] : ma.push(e);
  }
  var Hc = jt(null), Wa = null, Gn = null;
  function ga(e, t, n) {
    He(Hc, t._currentValue), t._currentValue = n;
  }
  function Xn(e) {
    e._currentValue = Hc.current, nt(Hc);
  }
  function oi(e, t, n) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Lc(e, t, n, a) {
    var o = e.child;
    for (o !== null && (o.return = e); o !== null; ) {
      var i = o.dependencies;
      if (i !== null) {
        var f = o.child;
        i = i.firstContext;
        e: for (; i !== null; ) {
          var v = i;
          i = o;
          for (var C = 0; C < t.length; C++)
            if (v.context === t[C]) {
              i.lanes |= n, v = i.alternate, v !== null && (v.lanes |= n), oi(
                i.return,
                n,
                e
              ), a || (f = null);
              break e;
            }
          i = v.next;
        }
      } else if (o.tag === 18) {
        if (f = o.return, f === null) throw Error(c(341));
        f.lanes |= n, i = f.alternate, i !== null && (i.lanes |= n), oi(f, n, e), f = null;
      } else
        o.tag === 13 && o.memoizedState !== null && o.memoizedState.dehydrated === null ? (o.lanes |= n, f = o.alternate, f !== null && (f.lanes |= n), oi(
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
  function el(e, t, n, a) {
    e = null;
    for (var o = t, i = !1; o !== null; ) {
      if (!i) {
        if ((o.flags & 524288) !== 0) i = !0;
        else if ((o.flags & 262144) !== 0) break;
      }
      if (o.tag === 10) {
        var f = o.alternate;
        if (f === null) throw Error(c(387));
        if (f = f.memoizedProps, f !== null) {
          var v = o.type;
          Xt(o.pendingProps.value, f.value) || (e !== null ? e.push(v) : e = [v]);
        }
      } else if (o === jr.current) {
        if (f = o.alternate, f === null) throw Error(c(387));
        f.memoizedState.memoizedState !== o.memoizedState.memoizedState && (e !== null ? e.push(uo) : e = [uo]);
      }
      o = o.return;
    }
    return e !== null && Lc(
      t,
      e,
      n,
      a
    ), t.flags |= 262144, e !== null;
  }
  function ri(e) {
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
  function tl(e) {
    Wa = e, Gn = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function yt(e) {
    return Wm(Wa, e);
  }
  function ii(e, t) {
    return Wa === null && tl(e), Wm(e, t);
  }
  function Wm(e, t) {
    var n = t._currentValue;
    if (t = { context: t, memoizedValue: n, next: null }, Gn === null) {
      if (e === null) throw Error(c(308));
      Gn = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Gn = Gn.next = t;
    return n;
  }
  var Gx = typeof AbortController < "u" ? AbortController : function() {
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
  }, Xx = l.unstable_scheduleCallback, Qx = l.unstable_NormalPriority, lt = {
    $$typeof: W,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Bc() {
    return {
      controller: new Gx(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Xo(e) {
    e.refCount--, e.refCount === 0 && Xx(Qx, function() {
      e.controller.abort();
    });
  }
  function eh(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var n = e.transitionTypes;
      for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var a = t[e];
        n.indexOf(a) === -1 && n.push(a);
      }
    }
  }
  var Qo = null;
  function Zx(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var Zo = null, Vc = 0, nl = 0, Vl = null;
  function Kx(e, t) {
    if (Zo === null) {
      var n = Zo = [];
      Vc = 0, nl = nf(), Vl = {
        status: "pending",
        value: void 0,
        then: function(a) {
          n.push(a);
        }
      };
    }
    return Vc++, t.then(th, th), t;
  }
  function th() {
    if (--Vc === 0 && (Qo = null, Zo !== null)) {
      Vl !== null && (Vl.status = "fulfilled");
      var e = Zo;
      Zo = null, nl = 0, Vl = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function Px(e, t) {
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
  var nh = te.S;
  te.S = function(e, t) {
    if (P0 = Vt(), typeof t == "object" && t !== null && typeof t.then == "function" && Kx(e, t), Qo !== null)
      for (var n = lo; n !== null; )
        eh(n, Qo), n = n.next;
    if (n = e.types, n !== null) {
      for (var a = lo; a !== null; )
        eh(a, n), a = a.next;
      if (nl !== 0) {
        a = Qo, a === null && (a = Qo = []);
        for (var o = 0; o < n.length; o++) {
          var i = n[o];
          a.indexOf(i) === -1 && a.push(i);
        }
      }
    }
    nh !== null && nh(e, t);
  };
  var al = jt(null);
  function Yc() {
    var e = al.current;
    return e !== null ? e : Qe.pooledCache;
  }
  function si(e, t) {
    t === null ? He(al, al.current) : He(al, t.pool);
  }
  function ah() {
    var e = Yc();
    return e === null ? null : { parent: lt._currentValue, pool: e };
  }
  var Yl = Error(c(460)), qc = Error(c(474)), ci = Error(c(542)), ui = { then: function() {
  } };
  function lh(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function oh(e, t, n) {
    switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(yn, yn), t = n), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, ih(e), e === void 0 && !("reason" in t) ? Error(c(600)) : e;
      default:
        if (typeof t.status == "string") t.then(yn, yn);
        else {
          if (e = Qe, e !== null && 100 < e.shellSuspendCounter)
            throw Error(c(482));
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
            throw e = t.reason, ih(e), e;
        }
        throw ol = t, Yl;
    }
  }
  function ll(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (ol = n, Yl) : n;
    }
  }
  var ol = null;
  function rh() {
    if (ol === null) throw Error(c(459));
    var e = ol;
    return ol = null, e;
  }
  function ih(e) {
    if (e === Yl || e === ci)
      throw Error(c(483));
  }
  var ql = null, Ko = 0;
  function fi(e) {
    var t = Ko;
    return Ko += 1, ql === null && (ql = []), oh(ql, e, t);
  }
  function pa(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function di(e, t) {
    throw t.$$typeof === V ? Error(c(525)) : (e = Object.prototype.toString.call(t), Error(
      c(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function sh(e) {
    function t(z, T) {
      if (e) {
        var k = z.deletions;
        k === null ? (z.deletions = [T], z.flags |= 16) : k.push(T);
      }
    }
    function n(z, T) {
      if (!e) return null;
      for (; T !== null; )
        t(z, T), T = T.sibling;
      return null;
    }
    function a(z) {
      for (var T = /* @__PURE__ */ new Map(); z !== null; )
        z.key === null ? T.set(z.index, z) : T.set(z.key, z), z = z.sibling;
      return T;
    }
    function o(z, T) {
      return z = Yn(z, T), z.index = 0, z.sibling = null, z;
    }
    function i(z, T, k) {
      return z.index = k, e ? (k = z.alternate, k !== null ? (k = k.index, k < T ? (z.flags |= 2, T) : k) : (z.flags |= 134217730, T)) : (z.flags |= 1048576, T);
    }
    function f(z) {
      return e && z.alternate === null && (z.flags |= 134217730), z;
    }
    function v(z, T, k, Z) {
      return T === null || T.tag !== 6 ? (T = jc(k, z.mode, Z), T.return = z, T) : (T = o(T, k), T.return = z, T);
    }
    function C(z, T, k, Z) {
      var ce = k.type;
      return ce === re ? (z = B(
        z,
        T,
        k.props.children,
        Z,
        k.key
      ), pa(z, k), z) : T !== null && (T.elementType === ce || typeof ce == "object" && ce !== null && ce.$$typeof === X && ll(ce) === T.type) ? (T = o(T, k.props), pa(T, k), T.return = z, T) : (T = ti(
        k.type,
        k.key,
        k.props,
        null,
        z.mode,
        Z
      ), pa(T, k), T.return = z, T);
    }
    function j(z, T, k, Z) {
      return T === null || T.tag !== 4 || T.stateNode.containerInfo !== k.containerInfo || T.stateNode.implementation !== k.implementation ? (T = Mc(k, z.mode, Z), T.return = z, T) : (T = o(T, k.children || []), T.return = z, T);
    }
    function B(z, T, k, Z, ce) {
      return T === null || T.tag !== 7 ? (T = Fa(
        k,
        z.mode,
        Z,
        ce
      ), T.return = z, T) : (T = o(T, k), T.return = z, T);
    }
    function K(z, T, k) {
      if (typeof T == "string" && T !== "" || typeof T == "number" || typeof T == "bigint")
        return T = jc(
          "" + T,
          z.mode,
          k
        ), T.return = z, T;
      if (typeof T == "object" && T !== null) {
        switch (T.$$typeof) {
          case ee:
            return k = ti(
              T.type,
              T.key,
              T.props,
              null,
              z.mode,
              k
            ), pa(k, T), k.return = z, k;
          case F:
            return T = Mc(
              T,
              z.mode,
              k
            ), T.return = z, T;
          case X:
            return T = ll(T), K(z, T, k);
        }
        if (ae(T) || oe(T))
          return T = Fa(
            T,
            z.mode,
            k,
            null
          ), T.return = z, T;
        if (typeof T.then == "function")
          return K(z, fi(T), k);
        if (T.$$typeof === W)
          return K(
            z,
            ii(z, T),
            k
          );
        di(z, T);
      }
      return null;
    }
    function R(z, T, k, Z) {
      var ce = T !== null ? T.key : null;
      if (typeof k == "string" && k !== "" || typeof k == "number" || typeof k == "bigint")
        return ce !== null ? null : v(z, T, "" + k, Z);
      if (typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case ee:
            return k.key === ce ? C(z, T, k, Z) : null;
          case F:
            return k.key === ce ? j(z, T, k, Z) : null;
          case X:
            return k = ll(k), R(z, T, k, Z);
        }
        if (ae(k) || oe(k))
          return ce !== null ? null : B(z, T, k, Z, null);
        if (typeof k.then == "function")
          return R(
            z,
            T,
            fi(k),
            Z
          );
        if (k.$$typeof === W)
          return R(
            z,
            T,
            ii(z, k),
            Z
          );
        di(z, k);
      }
      return null;
    }
    function U(z, T, k, Z, ce) {
      if (typeof Z == "string" && Z !== "" || typeof Z == "number" || typeof Z == "bigint")
        return z = z.get(k) || null, v(T, z, "" + Z, ce);
      if (typeof Z == "object" && Z !== null) {
        switch (Z.$$typeof) {
          case ee:
            return z = z.get(
              Z.key === null ? k : Z.key
            ) || null, C(T, z, Z, ce);
          case F:
            return z = z.get(
              Z.key === null ? k : Z.key
            ) || null, j(T, z, Z, ce);
          case X:
            return Z = ll(Z), U(
              z,
              T,
              k,
              Z,
              ce
            );
        }
        if (ae(Z) || oe(Z))
          return z = z.get(k) || null, B(T, z, Z, ce, null);
        if (typeof Z.then == "function")
          return U(
            z,
            T,
            k,
            fi(Z),
            ce
          );
        if (Z.$$typeof === W)
          return U(
            z,
            T,
            k,
            ii(T, Z),
            ce
          );
        di(T, Z);
      }
      return null;
    }
    function le(z, T, k, Z) {
      for (var ce = null, Re = null, pe = T, ve = T = 0, it = null; pe !== null && ve < k.length; ve++) {
        pe.index > ve ? (it = pe, pe = null) : it = pe.sibling;
        var Me = R(
          z,
          pe,
          k[ve],
          Z
        );
        if (Me === null) {
          pe === null && (pe = it);
          break;
        }
        e && pe && Me.alternate === null && t(z, pe), T = i(Me, T, ve), Re === null ? ce = Me : Re.sibling = Me, Re = Me, pe = it;
      }
      if (ve === k.length)
        return n(z, pe), _e && qn(z, ve), ce;
      if (pe === null) {
        for (; ve < k.length; ve++)
          pe = K(z, k[ve], Z), pe !== null && (T = i(
            pe,
            T,
            ve
          ), Re === null ? ce = pe : Re.sibling = pe, Re = pe);
        return _e && qn(z, ve), ce;
      }
      for (pe = a(pe); ve < k.length; ve++)
        it = U(
          pe,
          z,
          ve,
          k[ve],
          Z
        ), it !== null && (e && (Me = it.alternate, Me !== null && pe.delete(Me.key === null ? ve : Me.key)), T = i(
          it,
          T,
          ve
        ), Re === null ? ce = it : Re.sibling = it, Re = it);
      return e && pe.forEach(function(ka) {
        return t(z, ka);
      }), _e && qn(z, ve), ce;
    }
    function de(z, T, k, Z) {
      if (k == null) throw Error(c(151));
      for (var ce = null, Re = null, pe = T, ve = T = 0, it = null, Me = k.next(); pe !== null && !Me.done; ve++, Me = k.next()) {
        pe.index > ve ? (it = pe, pe = null) : it = pe.sibling;
        var ka = R(z, pe, Me.value, Z);
        if (ka === null) {
          pe === null && (pe = it);
          break;
        }
        e && pe && ka.alternate === null && t(z, pe), T = i(ka, T, ve), Re === null ? ce = ka : Re.sibling = ka, Re = ka, pe = it;
      }
      if (Me.done)
        return n(z, pe), _e && qn(z, ve), ce;
      if (pe === null) {
        for (; !Me.done; ve++, Me = k.next())
          Me = K(z, Me.value, Z), Me !== null && (T = i(Me, T, ve), Re === null ? ce = Me : Re.sibling = Me, Re = Me);
        return _e && qn(z, ve), ce;
      }
      for (pe = a(pe); !Me.done; ve++, Me = k.next())
        Me = U(pe, z, ve, Me.value, Z), Me !== null && (e && (it = Me.alternate, it !== null && pe.delete(
          it.key === null ? ve : it.key
        )), T = i(Me, T, ve), Re === null ? ce = Me : Re.sibling = Me, Re = Me);
      return e && pe.forEach(function(Ow) {
        return t(z, Ow);
      }), _e && qn(z, ve), ce;
    }
    function Ce(z, T, k, Z) {
      if (typeof k == "object" && k !== null && k.type === re && k.key === null && k.props.ref === void 0 && (k = k.props.children), typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case ee:
            e: {
              for (var ce = k.key; T !== null; ) {
                if (T.key === ce) {
                  if (ce = k.type, ce === re) {
                    if (T.tag === 7) {
                      n(
                        z,
                        T.sibling
                      ), Z = o(
                        T,
                        k.props.children
                      ), pa(Z, k), Z.return = z, z = Z;
                      break e;
                    }
                  } else if (T.elementType === ce || typeof ce == "object" && ce !== null && ce.$$typeof === X && ll(ce) === T.type) {
                    n(
                      z,
                      T.sibling
                    ), Z = o(T, k.props), pa(Z, k), Z.return = z, z = Z;
                    break e;
                  }
                  n(z, T);
                  break;
                } else t(z, T);
                T = T.sibling;
              }
              k.type === re ? (Z = Fa(
                k.props.children,
                z.mode,
                Z,
                k.key
              ), pa(Z, k), Z.return = z, z = Z) : (Z = ti(
                k.type,
                k.key,
                k.props,
                null,
                z.mode,
                Z
              ), pa(Z, k), Z.return = z, z = Z);
            }
            return f(z);
          case F:
            e: {
              for (ce = k.key; T !== null; ) {
                if (T.key === ce)
                  if (T.tag === 4 && T.stateNode.containerInfo === k.containerInfo && T.stateNode.implementation === k.implementation) {
                    n(
                      z,
                      T.sibling
                    ), Z = o(T, k.children || []), Z.return = z, z = Z;
                    break e;
                  } else {
                    n(z, T);
                    break;
                  }
                else t(z, T);
                T = T.sibling;
              }
              Z = Mc(k, z.mode, Z), Z.return = z, z = Z;
            }
            return f(z);
          case X:
            return k = ll(k), Ce(
              z,
              T,
              k,
              Z
            );
        }
        if (ae(k))
          return le(
            z,
            T,
            k,
            Z
          );
        if (oe(k)) {
          if (ce = oe(k), typeof ce != "function") throw Error(c(150));
          return k = ce.call(k), de(
            z,
            T,
            k,
            Z
          );
        }
        if (typeof k.then == "function")
          return Ce(
            z,
            T,
            fi(k),
            Z
          );
        if (k.$$typeof === W)
          return Ce(
            z,
            T,
            ii(z, k),
            Z
          );
        di(z, k);
      }
      return typeof k == "string" && k !== "" || typeof k == "number" || typeof k == "bigint" ? (k = "" + k, T !== null && T.tag === 6 ? (n(z, T.sibling), Z = o(T, k), Z.return = z, z = Z) : (n(z, T), Z = jc(k, z.mode, Z), Z.return = z, z = Z), f(z)) : n(z, T);
    }
    return function(z, T, k, Z) {
      try {
        Ko = 0;
        var ce = Ce(
          z,
          T,
          k,
          Z
        );
        return ql = null, ce;
      } catch (pe) {
        if (pe === Yl || pe === ci) throw pe;
        var Re = Dt(29, pe, null, z.mode);
        return Re.lanes = Z, Re.return = z, Re;
      } finally {
      }
    };
  }
  var rl = sh(!0), ch = sh(!1), va = !1;
  function Gc(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Xc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function ya(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function ba(e, t, n) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Ue & 2) !== 0) {
      var o = a.pending;
      return o === null ? t.next = t : (t.next = o.next, o.next = t), a.pending = t, t = ei(e), Zm(e, null, n), t;
    }
    return Wr(e, a, t, n), ei(e);
  }
  function Po(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, Id(e, n);
    }
  }
  function Qc(e, t) {
    var n = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, n === a)) {
      var o = null, i = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var f = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          i === null ? o = i = f : i = i.next = f, n = n.next;
        } while (n !== null);
        i === null ? o = i = t : i = i.next = t;
      } else o = i = t;
      n = {
        baseState: a.baseState,
        firstBaseUpdate: o,
        lastBaseUpdate: i,
        shared: a.shared,
        callbacks: a.callbacks
      }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  var Zc = !1;
  function Jo() {
    if (Zc) {
      var e = Vl;
      if (e !== null) throw e;
    }
  }
  function Io(e, t, n, a) {
    Zc = !1;
    var o = e.updateQueue;
    va = !1;
    var i = o.firstBaseUpdate, f = o.lastBaseUpdate, v = o.shared.pending;
    if (v !== null) {
      o.shared.pending = null;
      var C = v, j = C.next;
      C.next = null, f === null ? i = j : f.next = j, f = C;
      var B = e.alternate;
      B !== null && (B = B.updateQueue, v = B.lastBaseUpdate, v !== f && (v === null ? B.firstBaseUpdate = j : v.next = j, B.lastBaseUpdate = C));
    }
    if (i !== null) {
      var K = o.baseState;
      f = 0, B = j = C = null, v = i;
      do {
        var R = v.lane & -536870913, U = R !== v.lane;
        if (U ? (Ae & R) === R : (a & R) === R) {
          R !== 0 && R === nl && (Zc = !0), B !== null && (B = B.next = {
            lane: 0,
            tag: v.tag,
            payload: v.payload,
            callback: null,
            next: null
          });
          e: {
            var le = e, de = v;
            R = t;
            var Ce = n;
            switch (de.tag) {
              case 1:
                if (le = de.payload, typeof le == "function") {
                  K = le.call(Ce, K, R);
                  break e;
                }
                K = le;
                break e;
              case 3:
                le.flags = le.flags & -65537 | 128;
              case 0:
                if (le = de.payload, R = typeof le == "function" ? le.call(Ce, K, R) : le, R == null) break e;
                K = G({}, K, R);
                break e;
              case 2:
                va = !0;
            }
          }
          R = v.callback, R !== null && (e.flags |= 64, U && (e.flags |= 8192), U = o.callbacks, U === null ? o.callbacks = [R] : U.push(R));
        } else
          U = {
            lane: R,
            tag: v.tag,
            payload: v.payload,
            callback: v.callback,
            next: null
          }, B === null ? (j = B = U, C = K) : B = B.next = U, f |= R;
        if (v = v.next, v === null) {
          if (v = o.shared.pending, v === null)
            break;
          U = v, v = U.next, U.next = null, o.lastBaseUpdate = U, o.shared.pending = null;
        }
      } while (!0);
      B === null && (C = K), o.baseState = C, o.firstBaseUpdate = j, o.lastBaseUpdate = B, i === null && (o.shared.lanes = 0), Na |= f, e.lanes = f, e.memoizedState = K;
    }
  }
  function uh(e, t) {
    if (typeof e != "function")
      throw Error(c(191, e));
    e.call(t);
  }
  function fh(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++)
        uh(n[e], t);
  }
  var xa = jt(null), mi = jt(0);
  function dh(e, t) {
    e = Jn, He(mi, e), He(xa, t), Jn = e | t.baseLanes;
  }
  function Kc() {
    He(mi, Jn), He(xa, xa.current);
  }
  function Pc() {
    Jn = mi.current, nt(xa), nt(mi);
  }
  var bt = jt(null), Et = null;
  function wa(e) {
    var t = e.alternate;
    He(xt, xt.current & 1), He(bt, e), Et === null && (t === null || xa.current !== null || t.memoizedState !== null) && (Et = e);
  }
  function Jc(e) {
    He(xt, xt.current), He(bt, e), Et === null && (Et = e);
  }
  function mh(e) {
    e.tag === 22 ? (He(xt, xt.current), He(bt, e), Et === null && (Et = e)) : Sa();
  }
  function Sa() {
    He(xt, xt.current), He(bt, bt.current);
  }
  function Qt(e) {
    nt(bt), Et === e && (Et = null), nt(xt);
  }
  var xt = jt(0);
  function Fo(e, t) {
    He(bt, bt.current), He(xt, t);
  }
  function Ic(e) {
    nt(xt), nt(bt), Et === e && (Et = null);
  }
  function hi(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || bf(n) || xf(n)))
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
  var Qn = 0, Se = null, Ge = null, ot = null, gi = !1, Gl = !1, il = !1, pi = 0, $o = 0, Xl = null, Jx = 0;
  function We() {
    throw Error(c(321));
  }
  function Fc(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!Xt(e[n], t[n])) return !1;
    return !0;
  }
  function $c(e, t, n, a, o, i) {
    return Qn = i, Se = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, te.H = e === null || e.memoizedState === null ? Ih : Fh, il = !1, i = n(a, o), il = !1, Gl && (i = gh(
      t,
      n,
      a,
      o
    )), hh(e), i;
  }
  function hh(e) {
    te.H = Ci;
    var t = Ge !== null && Ge.next !== null;
    if (Qn = 0, ot = Ge = Se = null, gi = !1, $o = 0, Xl = null, t) throw Error(c(300));
    e === null || rt || (e = e.dependencies, e !== null && ri(e) && (rt = !0));
  }
  function gh(e, t, n, a) {
    Se = e;
    var o = 0;
    do {
      if (Gl && (Xl = null), $o = 0, Gl = !1, 25 <= o) throw Error(c(301));
      if (o += 1, ot = Ge = null, e.updateQueue != null) {
        var i = e.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      te.H = a1, i = t(n, a);
    } while (Gl);
    return i;
  }
  function Ix() {
    var e = te.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Wo(t) : t, e = e.useState()[0], (Ge !== null ? Ge.memoizedState : null) !== e && (Se.flags |= 1024), t;
  }
  function Wc() {
    var e = pi !== 0;
    return pi = 0, e;
  }
  function eu(e, t, n) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
  }
  function tu(e) {
    if (gi) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      gi = !1;
    }
    Qn = 0, ot = Ge = Se = null, Gl = !1, $o = pi = 0, Xl = null;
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
        throw Se.alternate === null ? Error(c(467)) : Error(c(310));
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
  function vi() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Wo(e) {
    var t = $o;
    return $o += 1, Xl === null && (Xl = []), e = oh(Xl, e, t), t = Se, (ot === null ? t.memoizedState : ot.next) === null && (t = t.alternate, te.H = t === null || t.memoizedState === null ? Ih : Fh), e;
  }
  function yi(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Wo(e);
      if (e.$$typeof === Q) return;
      if (e.$$typeof === W) return yt(e);
    }
    throw Error(c(438, String(e)));
  }
  function nu(e) {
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
    if (t == null && (t = { data: [], index: 0 }), n === null && (n = vi(), Se.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
      for (n = t.data[t.index] = Array(e), a = 0; a < e; a++)
        n[a] = Xe;
    return t.index++, n;
  }
  function Zn(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function bi(e) {
    var t = at();
    return au(t, Ge, e);
  }
  function au(e, t, n) {
    var a = e.queue;
    if (a === null) throw Error(c(311));
    a.lastRenderedReducer = n;
    var o = e.baseQueue, i = a.pending;
    if (i !== null) {
      if (o !== null) {
        var f = o.next;
        o.next = i.next, i.next = f;
      }
      t.baseQueue = o = i, a.pending = null;
    }
    if (i = e.baseState, o === null) e.memoizedState = i;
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
            }), K === nl && (B = !0);
          else if ((Qn & R) === R) {
            j = j.next, R === nl && (B = !0);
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
            }, C === null ? (v = C = K, f = i) : C = C.next = K, Se.lanes |= R, Na |= R;
          K = j.action, il && n(i, K), i = j.hasEagerState ? j.eagerState : n(i, K);
        } else
          R = {
            lane: K,
            revertLane: j.revertLane,
            gesture: j.gesture,
            action: j.action,
            hasEagerState: j.hasEagerState,
            eagerState: j.eagerState,
            next: null
          }, C === null ? (v = C = R, f = i) : C = C.next = R, Se.lanes |= K, Na |= K;
        j = j.next;
      } while (j !== null && j !== t);
      if (C === null ? f = i : C.next = v, !Xt(i, e.memoizedState) && (rt = !0, B && (n = Vl, n !== null)))
        throw n;
      e.memoizedState = i, e.baseState = f, e.baseQueue = C, a.lastRenderedState = i;
    }
    return o === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function lu(e) {
    var t = at(), n = t.queue;
    if (n === null) throw Error(c(311));
    n.lastRenderedReducer = e;
    var a = n.dispatch, o = n.pending, i = t.memoizedState;
    if (o !== null) {
      n.pending = null;
      var f = o = o.next;
      do
        i = e(i, f.action), f = f.next;
      while (f !== o);
      Xt(i, t.memoizedState) || (rt = !0), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), n.lastRenderedState = i;
    }
    return [i, a];
  }
  function ph(e, t, n) {
    var a = Se, o = at(), i = _e;
    if (i) {
      if (n === void 0) throw Error(c(407));
      n = n();
    } else n = t();
    var f = !Xt(
      (Ge || o).memoizedState,
      n
    );
    if (f && (o.memoizedState = n, rt = !0), o = o.queue, iu(bh.bind(null, a, o, e), [
      e
    ]), e = o.getSnapshot !== t || f || ot !== null && (ot.memoizedState.tag & 1) !== 0, Ql(
      e ? 9 : 8,
      { destroy: void 0 },
      yh.bind(null, a, o, n, t),
      null
    ), e) {
      if (a.flags |= 2048, Qe === null) throw Error(c(349));
      i || (Qn & 127) !== 0 || vh(a, t, n);
    }
    return n;
  }
  function vh(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Se.updateQueue, t === null ? (t = vi(), Se.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function yh(e, t, n, a) {
    t.value = n, t.getSnapshot = a, xh(t) && wh(e);
  }
  function bh(e, t, n) {
    return n(function() {
      xh(t) && wh(e);
    });
  }
  function xh(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !Xt(e, n);
    } catch {
      return !0;
    }
  }
  function wh(e) {
    var t = Ia(e, 2);
    t !== null && Lt(t, e, 2);
  }
  function ou(e) {
    var t = Tt();
    if (typeof e == "function") {
      var n = e;
      if (e = n(), il) {
        ca(!0);
        try {
          n();
        } finally {
          ca(!1);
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
  function Sh(e, t, n, a) {
    return e.baseState = n, au(
      e,
      Ge,
      typeof a == "function" ? a : Zn
    );
  }
  function Fx(e, t, n, a, o) {
    if (Si(e)) throw Error(c(485));
    if (e = t.action, e !== null) {
      var i = {
        payload: o,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(f) {
          i.listeners.push(f);
        }
      };
      te.T !== null ? n(!0) : i.isTransition = !1, a(i), n = t.pending, n === null ? (i.next = t.pending = i, Ch(t, i)) : (i.next = n.next, t.pending = n.next = i);
    }
  }
  function Ch(e, t) {
    var n = t.action, a = t.payload, o = e.state;
    if (t.isTransition) {
      var i = te.T, f = {};
      f.types = i !== null ? i.types : null, te.T = f;
      try {
        var v = n(o, a), C = te.S;
        C !== null && C(f, v), _h(e, t, v);
      } catch (j) {
        ru(e, t, j);
      } finally {
        i !== null && f.types !== null && (i.types = f.types), te.T = i;
      }
    } else
      try {
        i = n(o, a), _h(e, t, i);
      } catch (j) {
        ru(e, t, j);
      }
  }
  function _h(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(a) {
        Eh(e, t, a);
      },
      function(a) {
        return ru(e, t, a);
      }
    ) : Eh(e, t, n);
  }
  function Eh(e, t, n) {
    t.status = "fulfilled", t.value = n, Nh(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Ch(e, n)));
  }
  function ru(e, t, n) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = n, Nh(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function Nh(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Th(e, t) {
    return t;
  }
  function Oh(e, t) {
    if (_e) {
      var n = Qe.formState;
      if (n !== null) {
        e: {
          var a = Se;
          if (_e) {
            if (Ze) {
              t: {
                for (var o = Ze, i = ln; o.nodeType !== 8; ) {
                  if (!i) {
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
                i = o.data, o = i === "F!" || i === "F" ? o : null;
              }
              if (o) {
                Ze = rn(
                  o.nextSibling
                ), a = o.data === "F!";
                break e;
              }
            }
            ha(a);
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
      lastRenderedReducer: Th,
      lastRenderedState: t
    }, n.queue = a, n = Kh.bind(
      null,
      Se,
      a
    ), a.dispatch = n, a = ou(!1), i = du.bind(
      null,
      Se,
      !1,
      a.queue
    ), a = Tt(), o = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = o, n = Fx.bind(
      null,
      Se,
      o,
      i,
      n
    ), o.dispatch = n, a.memoizedState = e, [t, n, !1];
  }
  function Ah(e) {
    var t = at();
    return Rh(t, Ge, e);
  }
  function Rh(e, t, n) {
    if (t = au(
      e,
      t,
      Th
    )[0], e = bi(Zn)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Wo(t);
      } catch (f) {
        throw f === Yl ? ci : f;
      }
    else a = t;
    t = at();
    var o = t.queue, i = o.dispatch;
    return n !== t.memoizedState && (Se.flags |= 2048, Ql(
      9,
      { destroy: void 0 },
      $x.bind(null, o, n),
      null
    )), [a, i, e];
  }
  function $x(e, t) {
    e.action = t;
  }
  function zh(e) {
    var t = at(), n = Ge;
    if (n !== null)
      return Rh(t, n, e);
    at(), t = t.memoizedState, n = at();
    var a = n.queue.dispatch;
    return n.memoizedState = e, [t, a, !1];
  }
  function Ql(e, t, n, a) {
    return e = { tag: e, create: n, deps: a, inst: t, next: null }, t = Se.updateQueue, t === null && (t = vi(), Se.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (a = n.next, n.next = e, e.next = a, t.lastEffect = e), e;
  }
  function jh() {
    return at().memoizedState;
  }
  function xi(e, t, n, a) {
    var o = Tt();
    Se.flags |= e, o.memoizedState = Ql(
      1 | t,
      { destroy: void 0 },
      n,
      a === void 0 ? null : a
    );
  }
  function wi(e, t, n, a) {
    var o = at();
    a = a === void 0 ? null : a;
    var i = o.memoizedState.inst;
    Ge !== null && a !== null && Fc(a, Ge.memoizedState.deps) ? o.memoizedState = Ql(t, i, n, a) : (Se.flags |= e, o.memoizedState = Ql(
      1 | t,
      i,
      n,
      a
    ));
  }
  function Mh(e, t) {
    xi(8390656, 8, e, t);
  }
  function iu(e, t) {
    wi(2048, 8, e, t);
  }
  function Wx(e) {
    Se.flags |= 4;
    var t = Se.updateQueue;
    if (t === null)
      t = vi(), Se.updateQueue = t, t.events = [e];
    else {
      var n = t.events;
      n === null ? t.events = [e] : n.push(e);
    }
  }
  function Dh(e) {
    var t = at().memoizedState;
    return Wx({ ref: t, nextImpl: e }), function() {
      if ((Ue & 2) !== 0) throw Error(c(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function kh(e, t) {
    return wi(4, 2, e, t);
  }
  function Uh(e, t) {
    return wi(4, 4, e, t);
  }
  function Hh(e, t) {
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
  function Lh(e, t, n) {
    n = n != null ? n.concat([e]) : null, wi(4, 4, Hh.bind(null, t, e), n);
  }
  function su() {
  }
  function Bh(e, t) {
    var n = at();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    return t !== null && Fc(t, a[1]) ? a[0] : (n.memoizedState = [e, t], e);
  }
  function Vh(e, t) {
    var n = at();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    if (t !== null && Fc(t, a[1]))
      return a[0];
    if (a = e(), il) {
      ca(!0);
      try {
        e();
      } finally {
        ca(!1);
      }
    }
    return n.memoizedState = [a, t], a;
  }
  function cu(e, t, n) {
    return n === void 0 || (Qn & 1073741824) !== 0 && (Ae & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = I0(), Se.lanes |= e, Na |= e, n);
  }
  function Yh(e, t, n, a) {
    return Xt(n, t) ? n : xa.current !== null ? (e = cu(e, n, a), Xt(e, t) || (rt = !0), e) : (Qn & 106) === 0 || (Qn & 1073741824) !== 0 && (Ae & 261930) === 0 ? (rt = !0, e.memoizedState = n) : (e = I0(), Se.lanes |= e, Na |= e, t);
  }
  function qh(e, t, n, a, o) {
    var i = ie.p;
    ie.p = i !== 0 && 8 > i ? i : 8;
    var f = te.T, v = {};
    v.types = f !== null ? f.types : null, te.T = v, du(e, !1, t, n);
    try {
      var C = o(), j = te.S;
      if (j !== null && j(v, C), C !== null && typeof C == "object" && typeof C.then == "function") {
        var B = Px(
          C,
          a
        );
        er(
          e,
          t,
          B,
          Jt(e)
        );
      } else
        er(
          e,
          t,
          a,
          Jt(e)
        );
    } catch (K) {
      er(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: K },
        Jt()
      );
    } finally {
      ie.p = i, f !== null && v.types !== null && (f.types = v.types), te.T = f;
    }
  }
  function e1() {
  }
  function uu(e, t, n, a) {
    if (e.tag !== 5) throw Error(c(476));
    var o = Gh(e).queue;
    qh(
      e,
      o,
      t,
      ye,
      n === null ? e1 : function() {
        return Xh(e), n(a);
      }
    );
  }
  function Gh(e) {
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
  function Xh(e) {
    var t = Gh(e);
    t.next === null && (t = e.alternate.memoizedState), er(
      e,
      t.next.queue,
      {},
      Jt()
    );
  }
  function fu() {
    return yt(uo);
  }
  function Qh() {
    return at().memoizedState;
  }
  function Zh() {
    return at().memoizedState;
  }
  function t1(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = Jt();
          e = ya(n);
          var a = ba(t, e, n);
          a !== null && (Lt(a, t, n), Po(a, t, n)), t = { cache: Bc() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function n1(e, t, n) {
    var a = Jt();
    n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Si(e) ? Ph(t, n) : (n = Rc(e, t, n, a), n !== null && (Lt(n, e, a), Jh(n, t, a)));
  }
  function Kh(e, t, n) {
    var a = Jt();
    er(e, t, n, a);
  }
  function er(e, t, n, a) {
    var o = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Si(e)) Ph(t, o);
    else {
      var i = e.alternate;
      if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null))
        try {
          var f = t.lastRenderedState, v = i(f, n);
          if (o.hasEagerState = !0, o.eagerState = v, Xt(v, f))
            return Wr(e, t, o, 0), Qe === null && $r(), !1;
        } catch {
        } finally {
        }
      if (n = Rc(e, t, o, a), n !== null)
        return Lt(n, e, a), Jh(n, t, a), !0;
    }
    return !1;
  }
  function du(e, t, n, a) {
    if (a = {
      lane: 2,
      revertLane: nf(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Si(e)) {
      if (t) throw Error(c(479));
    } else
      t = Rc(
        e,
        n,
        a,
        2
      ), t !== null && Lt(t, e, 2);
  }
  function Si(e) {
    var t = e.alternate;
    return e === Se || t !== null && t === Se;
  }
  function Ph(e, t) {
    Gl = gi = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Jh(e, t, n) {
    if ((n & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, Id(e, n);
    }
  }
  var Ci = {
    readContext: yt,
    use: yi,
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
    use: yi,
    useCallback: function(e, t) {
      return Tt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: yt,
    useEffect: Mh,
    useImperativeHandle: function(e, t, n) {
      n = n != null ? n.concat([e]) : null, xi(
        4194308,
        4,
        Hh.bind(null, t, e),
        n
      );
    },
    useLayoutEffect: function(e, t) {
      return xi(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      xi(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var n = Tt();
      t = t === void 0 ? null : t;
      var a = e();
      if (il) {
        ca(!0);
        try {
          e();
        } finally {
          ca(!1);
        }
      }
      return n.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, n) {
      var a = Tt();
      if (n !== void 0) {
        var o = n(t);
        if (il) {
          ca(!0);
          try {
            n(t);
          } finally {
            ca(!1);
          }
        }
      } else o = t;
      return a.memoizedState = a.baseState = o, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: o
      }, a.queue = e, e = e.dispatch = n1.bind(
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
      e = ou(e);
      var t = e.queue, n = Kh.bind(null, Se, t);
      return t.dispatch = n, [e.memoizedState, n];
    },
    useDebugValue: su,
    useDeferredValue: function(e, t) {
      var n = Tt();
      return cu(n, e, t);
    },
    useTransition: function() {
      var e = ou(!1);
      return e = qh.bind(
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
          throw Error(c(407));
        n = n();
      } else {
        if (n = t(), Qe === null)
          throw Error(c(349));
        (Ae & 127) !== 0 || vh(a, t, n);
      }
      o.memoizedState = n;
      var i = { value: n, getSnapshot: t };
      return o.queue = i, Mh(bh.bind(null, a, i, e), [
        e
      ]), a.flags |= 2048, Ql(
        9,
        { destroy: void 0 },
        yh.bind(
          null,
          a,
          i,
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
        n = (a & ~(1 << 32 - qt(a) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = pi++, 0 < n && (t += "H" + n.toString(32)), t += "_";
      } else
        n = Jx++, t = "_" + t + "r_" + n.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: fu,
    useFormState: Oh,
    useActionState: Oh,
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
      return t.queue = n, t = du.bind(
        null,
        Se,
        !0,
        n
      ), n.dispatch = t, [e, t];
    },
    useMemoCache: nu,
    useCacheRefresh: function() {
      return Tt().memoizedState = t1.bind(
        null,
        Se
      );
    },
    useEffectEvent: function(e) {
      var t = Tt(), n = { impl: e };
      return t.memoizedState = n, function() {
        if ((Ue & 2) !== 0)
          throw Error(c(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, Fh = {
    readContext: yt,
    use: yi,
    useCallback: Bh,
    useContext: yt,
    useEffect: iu,
    useImperativeHandle: Lh,
    useInsertionEffect: kh,
    useLayoutEffect: Uh,
    useMemo: Vh,
    useReducer: bi,
    useRef: jh,
    useState: function() {
      return bi(Zn);
    },
    useDebugValue: su,
    useDeferredValue: function(e, t) {
      var n = at();
      return Yh(
        n,
        Ge.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = bi(Zn)[0], t = at().memoizedState;
      return [
        typeof e == "boolean" ? e : Wo(e),
        t
      ];
    },
    useSyncExternalStore: ph,
    useId: Qh,
    useHostTransitionStatus: fu,
    useFormState: Ah,
    useActionState: Ah,
    useOptimistic: function(e, t) {
      var n = at();
      return Sh(n, Ge, e, t);
    },
    useMemoCache: nu,
    useCacheRefresh: Zh,
    useEffectEvent: Dh
  }, a1 = {
    readContext: yt,
    use: yi,
    useCallback: Bh,
    useContext: yt,
    useEffect: iu,
    useImperativeHandle: Lh,
    useInsertionEffect: kh,
    useLayoutEffect: Uh,
    useMemo: Vh,
    useReducer: lu,
    useRef: jh,
    useState: function() {
      return lu(Zn);
    },
    useDebugValue: su,
    useDeferredValue: function(e, t) {
      var n = at();
      return Ge === null ? cu(n, e, t) : Yh(
        n,
        Ge.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = lu(Zn)[0], t = at().memoizedState;
      return [
        typeof e == "boolean" ? e : Wo(e),
        t
      ];
    },
    useSyncExternalStore: ph,
    useId: Qh,
    useHostTransitionStatus: fu,
    useFormState: zh,
    useActionState: zh,
    useOptimistic: function(e, t) {
      var n = at();
      return Ge !== null ? Sh(n, Ge, e, t) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: nu,
    useCacheRefresh: Zh,
    useEffectEvent: Dh
  };
  function mu(e, t, n, a) {
    t = e.memoizedState, n = n(a, t), n = n == null ? t : G({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var hu = {
    enqueueSetState: function(e, t, n) {
      e = e._reactInternals;
      var a = Jt(), o = ya(a);
      o.payload = t, n != null && (o.callback = n), t = ba(e, o, a), t !== null && (Lt(t, e, a), Po(t, e, a));
    },
    enqueueReplaceState: function(e, t, n) {
      e = e._reactInternals;
      var a = Jt(), o = ya(a);
      o.tag = 1, o.payload = t, n != null && (o.callback = n), t = ba(e, o, a), t !== null && (Lt(t, e, a), Po(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var n = Jt(), a = ya(n);
      a.tag = 2, t != null && (a.callback = t), t = ba(e, a, n), t !== null && (Lt(t, e, n), Po(t, e, n));
    }
  };
  function $h(e, t, n, a, o, i, f) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, i, f) : t.prototype && t.prototype.isPureReactComponent ? !Vo(n, a) || !Vo(o, i) : !0;
  }
  function Wh(e, t, n, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, a), t.state !== e && hu.enqueueReplaceState(t, t.state, null);
  }
  function sl(e, t) {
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
  function e0(e) {
    Fr(e);
  }
  function t0(e) {
    console.error(e);
  }
  function n0(e) {
    Fr(e);
  }
  function _i(e, t) {
    try {
      var n = e.onUncaughtError;
      n(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function a0(e, t, n) {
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
  function gu(e, t, n) {
    return n = ya(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      _i(e, t);
    }, n;
  }
  function l0(e) {
    return e = ya(e), e.tag = 3, e;
  }
  function o0(e, t, n, a) {
    var o = n.type.getDerivedStateFromError;
    if (typeof o == "function") {
      var i = a.value;
      e.payload = function() {
        return o(i);
      }, e.callback = function() {
        a0(t, n, a);
      };
    }
    var f = n.stateNode;
    f !== null && typeof f.componentDidCatch == "function" && (e.callback = function() {
      a0(t, n, a), typeof o != "function" && (Ta === null ? Ta = /* @__PURE__ */ new Set([this]) : Ta.add(this));
      var v = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: v !== null ? v : ""
      });
    });
  }
  function l1(e, t, n, a, o) {
    if (n.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = n.alternate, t !== null && el(
        t,
        n,
        o,
        !0
      ), n = bt.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return Et === null ? Qi() : n.alternate === null && et === 0 && (et = 3), n.flags &= -257, n.flags |= 65536, n.lanes = o, a === ui ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Wu(e, a, o)), !1;
          case 22:
            return n.flags |= 65536, a === ui ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : n.add(a)), Wu(e, a, o)), !1;
        }
        throw Error(c(435, n.tag));
      }
      return Wu(e, a, o), Qi(), !1;
    }
    if (_e)
      return t = bt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = o, a !== kc && (e = Error(c(422), { cause: a }), Go(tn(e, n)))) : (a !== kc && (t = Error(c(423), {
        cause: a
      }), Go(
        tn(t, n)
      )), e = e.current.alternate, e.flags |= 65536, o &= -o, e.lanes |= o, a = tn(a, n), o = gu(
        e.stateNode,
        a,
        o
      ), Qc(e, o), et !== 4 && (et = 2)), !1;
    var i = Error(c(520), { cause: a });
    if (i = tn(i, n), sr === null ? sr = [i] : sr.push(i), et !== 4 && (et = 2), t === null) return !0;
    a = tn(a, n), n = t;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, e = o & -o, n.lanes |= e, e = gu(n.stateNode, a, e), Qc(n, e), !1;
        case 1:
          if (t = n.type, i = n.stateNode, (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (Ta === null || !Ta.has(i))))
            return n.flags |= 65536, o &= -o, n.lanes |= o, o = l0(o), o0(
              o,
              e,
              n,
              a
            ), Qc(n, o), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var pu = Error(c(461)), rt = !1;
  function ct(e, t, n, a) {
    t.child = e === null ? ch(t, null, n, a) : rl(
      t,
      e.child,
      n,
      a
    );
  }
  function r0(e, t, n, a, o) {
    n = n.render;
    var i = t.ref;
    if ("ref" in a) {
      var f = {};
      for (var v in a)
        v !== "ref" && (f[v] = a[v]);
    } else f = a;
    return tl(t), a = $c(
      e,
      t,
      n,
      f,
      i,
      o
    ), v = Wc(), e !== null && !rt ? (eu(e, t, o), Kn(e, t, o)) : (_e && v && ai(t), t.flags |= 1, ct(e, t, a, o), t.child);
  }
  function i0(e, t, n, a, o) {
    if (e === null) {
      var i = n.type;
      return typeof i == "function" && !zc(i) && i.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = i, s0(
        e,
        t,
        i,
        a,
        o
      )) : (e = ti(
        n.type,
        null,
        a,
        t,
        t.mode,
        o
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (i = e.child, !_u(e, o)) {
      var f = i.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Vo, n(f, a) && e.ref === t.ref)
        return Kn(e, t, o);
    }
    return t.flags |= 1, e = Yn(i, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function s0(e, t, n, a, o) {
    if (e !== null) {
      var i = e.memoizedProps;
      if (Vo(i, a) && e.ref === t.ref)
        if (rt = !1, t.pendingProps = a = i, _u(e, o))
          (e.flags & 131072) !== 0 && (rt = !0);
        else
          return t.lanes = e.lanes, Kn(e, t, o);
    }
    return vu(
      e,
      t,
      n,
      a,
      o
    );
  }
  function c0(e, t, n, a) {
    var o = a.children, i = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (i = i !== null ? i.baseLanes | n : n, e !== null) {
          for (a = t.child = e.child, o = 0; a !== null; )
            o = o | a.lanes | a.childLanes, a = a.sibling;
          a = o & ~i;
        } else a = 0, t.child = null;
        return u0(
          e,
          t,
          i,
          n,
          a
        );
      }
      if ((n & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && si(
          t,
          i !== null ? i.cachePool : null
        ), i !== null ? dh(t, i) : Kc(), mh(t);
      else
        return a = t.lanes = 536870912, u0(
          e,
          t,
          i !== null ? i.baseLanes | n : n,
          n,
          a
        );
    } else
      i !== null ? (si(t, i.cachePool), dh(t, i), Sa(), t.memoizedState = null) : (e !== null && si(t, null), Kc(), Sa());
    return ct(e, t, o, n), t.child;
  }
  function tr(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function u0(e, t, n, a, o) {
    var i = Yc();
    return i = i === null ? null : { parent: lt._currentValue, pool: i }, t.memoizedState = {
      baseLanes: n,
      cachePool: i
    }, e !== null && si(t, null), Kc(), mh(t), e !== null && el(e, t, a, !0), t.childLanes = o, null;
  }
  function Ei(e, t) {
    return t = Ni(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function f0(e, t, n) {
    return rl(t, e.child, null, n), e = Ei(t, t.pendingProps), e.flags |= 2, Qt(t), t.memoizedState = null, e;
  }
  function o1(e, t, n) {
    var a = t.pendingProps, o = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (_e) {
        if (a.mode === "hidden")
          return e = Ei(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, tr(null, e);
        if (Jc(t), (e = Ze) ? (e = Hg(
          e,
          ln
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: da !== null ? { id: bn, overflow: xn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Pm(e), n.return = t, t.child = n, mt = t, Ze = null)) : e = null, e === null) throw ha(t);
        return t.lanes = 536870912, null;
      }
      return Ei(t, a);
    }
    var i = e.memoizedState;
    if (i !== null) {
      var f = i.dehydrated;
      if (Jc(t), o)
        if (t.flags & 256)
          t.flags &= -257, t = f0(
            e,
            t,
            n
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(c(558));
      else if (rt || el(e, t, n, !1), o = (n & e.childLanes) !== 0, rt || o) {
        if (xa.current === null) {
          if (a = Qe, a !== null && (f = Fd(a, n), f !== 0 && f !== i.retryLane))
            throw i.retryLane = f, Ia(e, f), Lt(a, e, f), pu;
          Qi();
        }
        t = f0(
          e,
          t,
          n
        );
      } else
        e = i.treeContext, Ze = rn(f.nextSibling), mt = t, _e = !0, ma = null, ln = !1, e !== null && Fm(t, e), t = Ei(t, a), t.flags |= 134221824;
      return t;
    }
    return e = Yn(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Zl(e, t) {
    var n = t.ref;
    if (n === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(c(284));
      (e === null || e.ref !== n) && (t.flags |= 4194816);
    }
  }
  function vu(e, t, n, a, o) {
    return tl(t), n = $c(
      e,
      t,
      n,
      a,
      void 0,
      o
    ), a = Wc(), e !== null && !rt ? (eu(e, t, o), Kn(e, t, o)) : (_e && a && ai(t), t.flags |= 1, ct(e, t, n, o), t.child);
  }
  function d0(e, t, n, a, o, i) {
    return tl(t), t.updateQueue = null, n = gh(
      t,
      a,
      n,
      o
    ), hh(e), a = Wc(), e !== null && !rt ? (eu(e, t, i), Kn(e, t, i)) : (_e && a && ai(t), t.flags |= 1, ct(e, t, n, i), t.child);
  }
  function m0(e, t, n, a, o) {
    if (tl(t), t.stateNode === null) {
      var i = Ul, f = n.contextType;
      typeof f == "object" && f !== null && (i = yt(f)), i = new n(a, i), t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = hu, t.stateNode = i, i._reactInternals = t, i = t.stateNode, i.props = a, i.state = t.memoizedState, i.refs = {}, Gc(t), f = n.contextType, i.context = typeof f == "object" && f !== null ? yt(f) : Ul, i.state = t.memoizedState, f = n.getDerivedStateFromProps, typeof f == "function" && (mu(
        t,
        n,
        f,
        a
      ), i.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (f = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), f !== i.state && hu.enqueueReplaceState(i, i.state, null), Io(t, a, i, o), Jo(), i.state = t.memoizedState), typeof i.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      i = t.stateNode;
      var v = t.memoizedProps, C = sl(n, v);
      i.props = C;
      var j = i.context, B = n.contextType;
      f = Ul, typeof B == "object" && B !== null && (f = yt(B));
      var K = n.getDerivedStateFromProps;
      B = typeof K == "function" || typeof i.getSnapshotBeforeUpdate == "function", v = t.pendingProps !== v, B || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (v || j !== f) && Wh(
        t,
        i,
        a,
        f
      ), va = !1;
      var R = t.memoizedState;
      i.state = R, Io(t, a, i, o), Jo(), j = t.memoizedState, v || R !== j || va ? (typeof K == "function" && (mu(
        t,
        n,
        K,
        a
      ), j = t.memoizedState), (C = va || $h(
        t,
        n,
        C,
        a,
        R,
        j,
        f
      )) ? (B || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = j), i.props = a, i.state = j, i.context = f, a = C) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      i = t.stateNode, Xc(e, t), f = t.memoizedProps, B = sl(n, f), i.props = B, K = t.pendingProps, R = i.context, j = n.contextType, C = Ul, typeof j == "object" && j !== null && (C = yt(j)), v = n.getDerivedStateFromProps, (j = typeof v == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (f !== K || R !== C) && Wh(
        t,
        i,
        a,
        C
      ), va = !1, R = t.memoizedState, i.state = R, Io(t, a, i, o), Jo();
      var U = t.memoizedState;
      f !== K || R !== U || va || e !== null && e.dependencies !== null && ri(e.dependencies) ? (typeof v == "function" && (mu(
        t,
        n,
        v,
        a
      ), U = t.memoizedState), (B = va || $h(
        t,
        n,
        B,
        a,
        R,
        U,
        C
      ) || e !== null && e.dependencies !== null && ri(e.dependencies)) ? (j || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(a, U, C), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        a,
        U,
        C
      )), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || f === e.memoizedProps && R === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || f === e.memoizedProps && R === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = U), i.props = a, i.state = U, i.context = C, a = B) : (typeof i.componentDidUpdate != "function" || f === e.memoizedProps && R === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || f === e.memoizedProps && R === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return i = a, Zl(e, t), a = (t.flags & 128) !== 0, i || a ? (i = t.stateNode, n = a && typeof n.getDerivedStateFromError != "function" ? null : i.render(), t.flags |= 1, e !== null && a ? (t.child = rl(
      t,
      e.child,
      null,
      o
    ), t.child = rl(
      t,
      null,
      n,
      o
    )) : ct(e, t, n, o), t.memoizedState = i.state, e = t.child) : e = Kn(
      e,
      t,
      o
    ), e;
  }
  function h0(e, t, n, a) {
    return $a(), t.flags |= 256, ct(e, t, n, a), t.child;
  }
  var yu = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function bu(e) {
    return { baseLanes: e, cachePool: ah() };
  }
  function xu(e, t, n) {
    return e = e !== null ? e.childLanes & ~n : 0, t && (e |= Pt), e;
  }
  function g0(e, t, n) {
    var a = t.pendingProps, o = !1, i = (t.flags & 128) !== 0, f;
    if ((f = i) || (f = e !== null && e.memoizedState === null ? !1 : (xt.current & 2) !== 0), f && (o = !0, t.flags &= -129), f = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (_e) {
        if (o ? wa(t) : Sa(), (e = Ze) ? (e = Hg(
          e,
          ln
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: da !== null ? { id: bn, overflow: xn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Pm(e), n.return = t, t.child = n, mt = t, Ze = null)) : e = null, e === null) throw ha(t);
        return xf(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return i = a.children, a = a.fallback, o ? (Sa(), o = t.mode, i = Ni(
        { mode: "hidden", children: i },
        o
      ), a = Fa(
        a,
        o,
        n,
        null
      ), i.return = t, a.return = t, i.sibling = a, t.child = i, a = t.child, a.memoizedState = bu(n), a.childLanes = xu(
        e,
        f,
        n
      ), t.memoizedState = yu, tr(null, a)) : (wa(t), wu(t, i));
    }
    var v = e.memoizedState;
    if (v !== null) {
      var C = v.dehydrated;
      if (C !== null)
        return r1(
          e,
          t,
          i,
          f,
          a,
          C,
          v,
          n
        );
    }
    return o ? (Sa(), o = a.fallback, i = t.mode, v = e.child, C = v.sibling, a = Yn(v, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = v.subtreeFlags & 1206910976, C !== null ? o = Yn(C, o) : (o = Fa(
      o,
      i,
      n,
      null
    ), o.flags |= 2), o.return = t, a.return = t, a.sibling = o, t.child = a, tr(null, a), a = t.child, o = e.child.memoizedState, o === null ? o = bu(n) : (i = o.cachePool, i !== null ? (v = lt._currentValue, i = i.parent !== v ? { parent: v, pool: v } : i) : i = ah(), o = {
      baseLanes: o.baseLanes | n,
      cachePool: i
    }), a.memoizedState = o, a.childLanes = xu(
      e,
      f,
      n
    ), t.memoizedState = yu, tr(e.child, a)) : (wa(t), n = e.child, e = n.sibling, n = Yn(n, {
      mode: "visible",
      children: a.children
    }), n.return = t, n.sibling = null, e !== null && (f = t.deletions, f === null ? (t.deletions = [e], t.flags |= 16) : f.push(e)), t.child = n, t.memoizedState = null, n);
  }
  function wu(e, t) {
    return t = Ni(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Ni(e, t) {
    return e = Dt(22, e, null, t), e.lanes = 0, e;
  }
  function Ti(e, t, n) {
    return rl(t, e.child, null, n), e = wu(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function r1(e, t, n, a, o, i, f, v) {
    if (n)
      return t.flags & 256 ? (wa(t), t.flags &= -257, Ti(
        e,
        t,
        v
      )) : t.memoizedState !== null ? (Sa(), t.child = e.child, t.flags |= 128, null) : (Sa(), i = o.fallback, f = t.mode, o = Ni(
        { mode: "visible", children: o.children },
        f
      ), i = Fa(
        i,
        f,
        v,
        null
      ), i.flags |= 2, o.return = t, i.return = t, o.sibling = i, t.child = o, rl(t, e.child, null, v), o = t.child, o.memoizedState = bu(v), o.childLanes = xu(
        e,
        a,
        v
      ), t.memoizedState = yu, tr(null, o));
    if (wa(t), xf(i)) {
      if (a = i.nextSibling && i.nextSibling.dataset, a) var C = a.dgst;
      return a = C, a !== "" && (o = Error(c(419)), o.stack = "", o.digest = a, Go({ value: o, source: null, stack: null })), Ti(
        e,
        t,
        v
      );
    }
    if (rt || el(e, t, v, !1), a = (v & e.childLanes) !== 0, rt || a) {
      if (xa.current !== null)
        return Ti(
          e,
          t,
          v
        );
      if (a = Qe, a !== null && (o = Fd(
        a,
        v
      ), o !== 0 && o !== f.retryLane))
        throw f.retryLane = o, Ia(e, o), Lt(a, e, o), pu;
      return bf(i) || Qi(), Ti(
        e,
        t,
        v
      );
    }
    return bf(i) ? (t.flags |= 192, t.child = e.child, null) : (e = f.treeContext, Ze = rn(i.nextSibling), mt = t, _e = !0, ma = null, ln = !1, e !== null && Fm(t, e), t = wu(
      t,
      o.children
    ), t.flags |= 134221824, t);
  }
  function p0(e, t, n) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), oi(e.return, t, n);
  }
  function v0(e) {
    for (var t = null; e !== null; ) {
      var n = e.alternate;
      n !== null && hi(n) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function Oi(e, t, n, a, o, i) {
    var f = e.memoizedState;
    f === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: n,
      tailMode: o,
      treeForkCount: i
    } : (f.isBackwards = t, f.rendering = null, f.renderingStartTime = 0, f.last = a, f.tail = n, f.tailMode = o, f.treeForkCount = i);
  }
  function Su(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var n = t.sibling;
      t.sibling = e.child, e.child = t, t = n;
    }
  }
  function Cu(e, t, n) {
    var a = t.pendingProps, o = a.revealOrder, i = a.tail;
    a = a.children;
    var f = xt.current;
    if (t.flags & 128)
      return Fo(t, f), null;
    var v = (f & 2) !== 0;
    if (v ? (f = f & 1 | 2, t.flags |= 128) : f &= 1, Fo(t, f), o === "backwards" && e !== null ? (Su(e), ct(e, t, a, n), Su(e)) : ct(e, t, a, n), a = _e ? qo : 0, !v && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && p0(e, n, t);
        else if (e.tag === 19)
          p0(e, n, t);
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
        n = v0(t.child), n === null ? (o = t.child, t.child = null) : (o = n.sibling, n.sibling = null, Su(t)), Oi(
          t,
          !0,
          o,
          null,
          i,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (n = null, o = t.child, t.child = null; o !== null; ) {
          if (e = o.alternate, e !== null && hi(e) === null) {
            t.child = o;
            break;
          }
          e = o.sibling, o.sibling = n, n = o, o = e;
        }
        Oi(
          t,
          !0,
          n,
          null,
          i,
          a
        );
        break;
      case "together":
        Oi(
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
        n = v0(t.child), n === null ? (o = t.child, t.child = null) : (o = n.sibling, n.sibling = null), Oi(
          t,
          !1,
          o,
          n,
          i,
          a
        );
    }
    return t.child;
  }
  function y0(e, t, n) {
    var a = t.pendingProps;
    return ga(t, t.type, a.value), ct(e, t, a.children, n), t.child;
  }
  function Kn(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Na |= t.lanes, (n & t.childLanes) === 0)
      if (e !== null) {
        if (el(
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
      for (e = t.child, n = Yn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; )
        e = e.sibling, n = n.sibling = Yn(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function _u(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && ri(e)));
  }
  function i1(e, t, n) {
    switch (t.tag) {
      case 3:
        Mr(t, t.stateNode.containerInfo), ga(t, lt, e.memoizedState.cache), $a();
        break;
      case 27:
      case 5:
        Fs(t);
        break;
      case 4:
        Mr(t, t.stateNode.containerInfo);
        break;
      case 10:
        ga(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Jc(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return wa(t), t.flags |= 128, null;
          a = el(
            e,
            t,
            n,
            !1
          );
          var o = t.child.childLanes;
          return a || (n & o) !== 0 ? g0(e, t, n) : (wa(t), e = Kn(
            e,
            t,
            n
          ), e !== null ? e.sibling : null);
        }
        wa(t);
        break;
      case 19:
        if (t.flags & 128)
          return Cu(
            e,
            t,
            n
          );
        if (o = (e.flags & 128) !== 0, a = (n & t.childLanes) !== 0, a || (el(
          e,
          t,
          n,
          !1
        ), a = (n & t.childLanes) !== 0), o) {
          if (a)
            return Cu(
              e,
              t,
              n
            );
          t.flags |= 128;
        }
        if (o = t.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), Fo(t, xt.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, c0(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        ga(t, lt, e.memoizedState.cache);
    }
    return Kn(e, t, n);
  }
  function b0(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        rt = !0;
      else {
        if (!_u(e, n) && (t.flags & 128) === 0)
          return rt = !1, i1(
            e,
            t,
            n
          );
        rt = (e.flags & 131072) !== 0;
      }
    else
      rt = !1, _e && (t.flags & 1048576) !== 0 && Im(t, qo, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = ll(t.elementType), t.type = e, typeof e == "function")
            zc(e) ? (a = sl(e, a), t.tag = 1, t = m0(
              null,
              t,
              e,
              a,
              n
            )) : (t.tag = 0, t = vu(
              null,
              t,
              e,
              a,
              n
            ));
          else {
            if (e != null) {
              var o = e.$$typeof;
              if (o === D) {
                t.tag = 11, t = r0(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (o === se) {
                t.tag = 14, t = i0(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (o === W) {
                t.tag = 10, t.type = e, t = y0(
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
        return vu(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 1:
        return a = t.type, o = sl(
          a,
          t.pendingProps
        ), m0(
          e,
          t,
          a,
          o,
          n
        );
      case 3:
        e: {
          if (Mr(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(c(387));
          a = t.pendingProps;
          var i = t.memoizedState;
          o = i.element, Xc(e, t), Io(t, a, null, n);
          var f = t.memoizedState;
          if (a = f.cache, ga(t, lt, a), a !== i.cache && Lc(
            t,
            [lt],
            n,
            !0
          ), Jo(), a = f.element, i.isDehydrated)
            if (i = {
              element: a,
              isDehydrated: !1,
              cache: f.cache
            }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
              t = h0(
                e,
                t,
                a,
                n
              );
              break e;
            } else if (a !== o) {
              o = tn(
                Error(c(424)),
                t
              ), Go(o), t = h0(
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
              for (Ze = rn(e.firstChild), mt = t, _e = !0, ma = null, ln = !0, n = ch(
                t,
                null,
                a,
                n
              ), t.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
            }
          else {
            if ($a(), a === o) {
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
        return Zl(e, t), e === null ? (n = Xg(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = n : _e || (t.stateNode = Cg(
          t.type,
          t.pendingProps,
          ia.current,
          t
        )) : t.memoizedState = Xg(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Fs(t), e === null && _e && (a = t.stateNode = Vg(
          t.type,
          t.pendingProps,
          ia.current
        ), mt = t, ln = !0, o = Ze, Ra(t.type) ? (wf = o, Ze = rn(a.firstChild)) : Ze = o), ct(
          e,
          t,
          t.pendingProps.children,
          n
        ), Zl(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && _e && ((o = a = Ze) && (a = tw(
          a,
          t.type,
          t.pendingProps,
          ln
        ), a !== null ? (t.stateNode = a, mt = t, Ze = rn(a.firstChild), ln = !1, o = !0) : o = !1), o || ha(t)), Fs(t), o = t.type, i = t.pendingProps, f = e !== null ? e.memoizedProps : null, a = i.children, df(o, i) ? a = null : f !== null && df(o, f) && (t.flags |= 32), t.memoizedState !== null && (o = $c(
          e,
          t,
          Ix,
          null,
          null,
          n
        ), uo._currentValue = o), Zl(e, t), ct(e, t, a, n), t.child;
      case 6:
        return e === null && _e && ((e = n = Ze) && (n = nw(
          n,
          t.pendingProps,
          ln
        ), n !== null ? (t.stateNode = n, mt = t, Ze = null, e = !0) : e = !1), e || ha(t)), null;
      case 13:
        return g0(e, t, n);
      case 4:
        return Mr(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = rl(
          t,
          null,
          a,
          n
        ) : ct(e, t, a, n), t.child;
      case 11:
        return r0(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 7:
        return a = t.pendingProps, Zl(e, t), ct(e, t, a, n), t.child;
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
        return y0(e, t, n);
      case 9:
        return o = t.type._context, a = t.pendingProps.children, tl(t), o = yt(o), a = a(o), t.flags |= 1, ct(e, t, a, n), t.child;
      case 14:
        return i0(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 15:
        return s0(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 19:
        return Cu(e, t, n);
      case 31:
        return o1(e, t, n);
      case 22:
        return c0(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        return tl(t), a = yt(lt), e === null ? (o = Yc(), o === null && (o = Qe, i = Bc(), o.pooledCache = i, i.refCount++, i !== null && (o.pooledCacheLanes |= n), o = i), t.memoizedState = { parent: a, cache: o }, Gc(t), ga(t, lt, o)) : ((e.lanes & n) !== 0 && (Xc(e, t), Io(t, null, null, n), Jo()), o = e.memoizedState, i = t.memoizedState, o.parent !== a ? (o = { parent: a, cache: a }, t.memoizedState = o, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = o), ga(t, lt, a)) : (a = i.cache, ga(t, lt, a), a !== o.cache && Lc(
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
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : _e && ai(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : Zl(e, t), ct(e, t, a.children, n), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(c(156, t.tag));
  }
  function Pn(e) {
    e.flags |= 4;
  }
  function Eu(e, t, n, a, o) {
    var i;
    if ((i = (e.mode & 32) !== 0) && (i = n === null ? Pg(t, a) : Pg(t, a) && (a.src !== n.src || a.srcSet !== n.srcSet)), i) {
      if (e.flags |= 16777216, (o & 335544128) === o)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (eg()) e.flags |= 8192;
        else
          throw ol = ui, qc;
    } else e.flags &= -16777217;
  }
  function x0(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Jg(t))
      if (eg()) e.flags |= 8192;
      else
        throw ol = ui, qc;
  }
  function Ai(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Pd() : 536870912, e.lanes |= t, Fl |= t);
  }
  function nr(e, t) {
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
  function s1(e, t, n) {
    var a = t.pendingProps;
    switch (Dc(t), t.tag) {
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
        return n = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Xn(lt), Cl(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Bl(t) ? Pn(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Uc())), Ke(t), null;
      case 26:
        var o = t.type, i = t.memoizedState;
        return e === null ? (Pn(t), i !== null ? (Ke(t), x0(t, i)) : (Ke(t), Eu(
          t,
          o,
          null,
          a,
          n
        ))) : i ? i !== e.memoizedState ? (Pn(t), Ke(t), x0(t, i)) : (Ke(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && Pn(t), Ke(t), Eu(
          t,
          o,
          e,
          a,
          n
        )), null;
      case 27:
        if (Dr(t), n = ia.current, o = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Pn(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(c(166));
            return Ke(t), t.subtreeFlags &= -33554433, null;
          }
          e = vn.current, Bl(t) ? $m(t) : (e = Vg(o, a, n), t.stateNode = e, Pn(t));
        }
        return Ke(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (Dr(t), o = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Pn(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(c(166));
            return Ke(t), t.subtreeFlags &= -33554433, null;
          }
          if (i = vn.current, Bl(t))
            $m(t);
          else {
            var f = mr(
              ia.current
            );
            switch (i) {
              case 1:
                i = f.createElementNS(
                  "http://www.w3.org/2000/svg",
                  o
                );
                break;
              case 2:
                i = f.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  o
                );
                break;
              default:
                switch (o) {
                  case "svg":
                    i = f.createElementNS(
                      "http://www.w3.org/2000/svg",
                      o
                    );
                    break;
                  case "math":
                    i = f.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      o
                    );
                    break;
                  case "script":
                    i = f.createElement("div"), i.innerHTML = "<script><\/script>", i = i.removeChild(
                      i.firstChild
                    );
                    break;
                  case "select":
                    i = typeof a.is == "string" ? f.createElement("select", {
                      is: a.is
                    }) : f.createElement("select"), a.multiple ? i.multiple = !0 : a.size && (i.size = a.size);
                    break;
                  default:
                    i = typeof a.is == "string" ? f.createElement(o, { is: a.is }) : f.createElement(o);
                }
            }
            i[vt] = t, i[Mt] = a;
            e: for (f = t.child; f !== null; ) {
              if (f.tag === 5 || f.tag === 6)
                i.appendChild(f.stateNode);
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
            t.stateNode = i;
            e: switch (St(i, o, a), o) {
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
        return Ke(t), t.subtreeFlags &= -33554433, Eu(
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
            throw Error(c(166));
          if (e = ia.current, Bl(t)) {
            if (e = t.stateNode, n = t.memoizedProps, a = null, o = mt, o !== null)
              switch (o.tag) {
                case 27:
                case 5:
                  a = o.memoizedProps;
              }
            e[vt] = t, e = !!(e.nodeValue === n || a !== null && a.suppressHydrationWarning === !0 || bg(e.nodeValue, n)), e || ha(t, !0);
          } else
            e = mr(e).createTextNode(
              a
            ), e[vt] = t, t.stateNode = e;
        }
        return Ke(t), null;
      case 31:
        if (n = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = Bl(t), n !== null) {
            if (e === null) {
              if (!a) throw Error(c(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(c(557));
              e[vt] = t;
            } else
              $a(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ke(t), e = !1;
          } else
            n = Uc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
          if (!e)
            return t.flags & 256 ? (Qt(t), t) : (Qt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(c(558));
        }
        return Ke(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (o = Bl(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!o) throw Error(c(318));
              if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(c(317));
              o[vt] = t;
            } else
              $a(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ke(t), o = !1;
          } else
            o = Uc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = o), o = !0;
          if (!o)
            return t.flags & 256 ? (Qt(t), t) : (Qt(t), null);
        }
        return Qt(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = a !== null, e = e !== null && e.memoizedState !== null, n && (a = t.child, o = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (o = a.alternate.memoizedState.cachePool.pool), i = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (i = a.memoizedState.cachePool.pool), i !== o && (a.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Ai(t, t.updateQueue), Ke(t), null);
      case 4:
        return Cl(), e === null && rf(t.stateNode.containerInfo), t.flags |= 67108864, Ke(t), null;
      case 10:
        return Xn(t.type), Ke(t), null;
      case 19:
        if (Ic(t), a = t.memoizedState, a === null) return Ke(t), null;
        if (o = (t.flags & 128) !== 0, i = a.rendering, i === null)
          if (o) nr(a, !1);
          else {
            if (et !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (i = hi(e), i !== null) {
                  for (t.flags |= 128, nr(a, !1), e = i.updateQueue, t.updateQueue = e, Ai(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null; )
                    Km(n, e), n = n.sibling;
                  return Fo(
                    t,
                    xt.current & 1 | 2
                  ), _e && qn(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && Vt() > Yi && (t.flags |= 128, o = !0, nr(a, !1), t.lanes = 4194304);
          }
        else {
          if (!o)
            if (e = hi(i), e !== null) {
              if (t.flags |= 128, o = !0, e = e.updateQueue, t.updateQueue = e, Ai(t, e), nr(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !i.alternate && !_e)
                return Ke(t), null;
            } else
              2 * Vt() - a.renderingStartTime > Yi && n !== 536870912 && (t.flags |= 128, o = !0, nr(a, !1), t.lanes = 4194304);
          a.isBackwards ? (i.sibling = t.child, t.child = i) : (e = a.last, e !== null ? e.sibling = i : t.child = i, a.last = i);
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
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = Vt(), e.sibling = null, i = xt.current, i = o ? i & 1 | 2 : i & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !n || _e ? Fo(t, i) : (n = i, He(bt, t), He(xt, n), Et === null && (Et = t)), _e && qn(t, a.treeForkCount), e;
        }
        return Ke(t), null;
      case 22:
      case 23:
        return Qt(t), Pc(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (Ke(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ke(t), n = t.updateQueue, n !== null && Ai(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== n && (t.flags |= 2048), e !== null && nt(al), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Xn(lt), Ke(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Ke(t), null;
    }
    throw Error(c(156, t.tag));
  }
  function c1(e, t) {
    switch (Dc(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Xn(lt), Cl(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Dr(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Qt(t), t.alternate === null)
            throw Error(c(340));
          $a();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Qt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(c(340));
          $a();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Ic(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Cl(), null;
      case 10:
        return Xn(t.type), null;
      case 22:
      case 23:
        return Qt(t), Pc(), e !== null && nt(al), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Xn(lt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function w0(e, t) {
    switch (Dc(t), t.tag) {
      case 3:
        Xn(lt), Cl();
        break;
      case 26:
      case 27:
      case 5:
        Dr(t);
        break;
      case 4:
        Cl();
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
        Qt(t), Pc(), e !== null && nt(al);
        break;
      case 24:
        Xn(lt);
    }
  }
  function ar(e, t) {
    try {
      var n = t.updateQueue, a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var o = a.next;
        n = o;
        do {
          if ((n.tag & e) === e) {
            a = void 0;
            var i = n.create, f = n.inst;
            a = i(), f.destroy = a;
          }
          n = n.next;
        } while (n !== o);
      }
    } catch (v) {
      Ve(t, t.return, v);
    }
  }
  function Ca(e, t, n) {
    try {
      var a = t.updateQueue, o = a !== null ? a.lastEffect : null;
      if (o !== null) {
        var i = o.next;
        a = i;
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
        } while (a !== i);
      }
    } catch (B) {
      Ve(t, t.return, B);
    }
  }
  function S0(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        fh(t, n);
      } catch (a) {
        Ve(e, e.return, a);
      }
    }
  }
  function C0(e, t, n) {
    n.props = sl(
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
            var o = e.stateNode, i = Bn(e.memoizedProps, o);
            (o.ref === null || o.ref.name !== i) && (o.ref = Rg(i)), a = o.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var f = new It(e);
              g(
                e.child,
                !1,
                W1,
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
  function Ri(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var n = 0; n < t.length; n++)
        Ug(
          e.stateNode,
          t[n]
        );
  }
  function _0(e) {
    for (var t = e.return; t !== null && (Tu(t) && Ug(e.stateNode, t.stateNode), !Nu(t)); )
      t = t.return;
  }
  function lr(e) {
    for (var t = e.return; t !== null && (Tu(t) && ew(e.stateNode, t.stateNode), !Nu(t)); )
      t = t.return;
  }
  function Nu(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Tu(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function Ou(e) {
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
  function Au(e, t, n) {
    try {
      var a = e.stateNode;
      k1(a, e.type, n, t), a[Mt] = t;
    } catch (o) {
      Ve(e, e.return, o);
    }
  }
  function E0(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Ra(e.type) || e.tag === 4;
  }
  function Ru(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || E0(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Ra(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function zu(e, t, n, a) {
    var o = e.tag;
    if (o === 5 || o === 6)
      o = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(o, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(o), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = yn)), Ri(e, a), De = !0;
    else if (o !== 4 && (o === 27 && (Ri(e, a), a = null, Ra(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null))
      for (zu(
        e,
        t,
        n,
        a
      ), e = e.sibling; e !== null; )
        zu(
          e,
          t,
          n,
          a
        ), e = e.sibling;
  }
  function zi(e, t, n, a) {
    var o = e.tag;
    if (o === 5 || o === 6)
      o = e.stateNode, t ? n.insertBefore(o, t) : n.appendChild(o), Ri(e, a), De = !0;
    else if (o !== 4 && (o === 27 && (Ri(e, a), a = null, Ra(e.type) && (n = e.stateNode)), e = e.child, e !== null))
      for (zi(
        e,
        t,
        n,
        a
      ), e = e.sibling; e !== null; )
        zi(
          e,
          t,
          n,
          a
        ), e = e.sibling;
  }
  function N0(e) {
    var t = e.stateNode, n = e.memoizedProps;
    try {
      for (var a = e.type, o = t.attributes; o.length; )
        t.removeAttributeNode(o[0]);
      St(t, a, n), t[vt] = e, t[Mt] = n;
    } catch (i) {
      Ve(e, e.return, i);
    }
  }
  var ji = !1, Zt = null;
  function T0(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (ji = !0);
  }
  var Sn = null;
  function O0() {
    var e = Sn;
    return Sn = null, e;
  }
  var kt = 0;
  function Kl(e, t, n, a, o) {
    return kt = 0, A0(
      e.child,
      t,
      n,
      a,
      o
    );
  }
  function A0(e, t, n, a, o) {
    for (var i = !1; e !== null; ) {
      if (e.tag === 5) {
        var f = e.stateNode;
        if (a !== null) {
          var v = gf(f);
          a.push(v), v.view && (i = !0);
        } else
          i || gf(f).view && (i = !0);
        ji = !0, Og(
          f,
          kt === 0 ? t : t + "_" + kt,
          n
        ), kt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && o || A0(
        e.child,
        t,
        n,
        a,
        o
      ) && (i = !0));
      e = e.sibling;
    }
    return i;
  }
  function Cn(e, t) {
    for (; e !== null; )
      e.tag === 5 ? Ag(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || Cn(
        e.child,
        t
      )), e = e.sibling;
  }
  function Mi(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (Mi(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(c(544));
          var n = t.name;
          t = Vn(t.default, t.share), t !== "none" && (Kl(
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
  function ju(e, t) {
    if (e.tag === 30) {
      var n = e.stateNode, a = e.memoizedProps, o = Bn(a, n), i = Vn(
        a.default,
        n.paired ? a.share : a.enter
      );
      i !== "none" ? Kl(e, o, i, null, !1) ? (Mi(e), n.paired || t || to(e, a.onEnter)) : Cn(e.child, !1) : Mi(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        ju(e, t), e = e.sibling;
    else Mi(e);
  }
  function Mu(e) {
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
                  var i = Vn(
                    n.default,
                    n.share
                  );
                  if (i !== "none" && (Kl(
                    e,
                    a,
                    i,
                    null,
                    !1
                  ) ? (i = e.stateNode, o.paired = i, i.paired = o, to(e, n.onShare)) : Cn(e.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            Mu(e);
          }
          e = e.sibling;
        }
    }
  }
  function Du(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, n = Bn(t, e.stateNode), a = Zt !== null ? Zt.get(n) : void 0, o = Vn(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      o !== "none" && (Kl(e, n, o, null, !1) ? a !== void 0 ? (o = e.stateNode, a.paired = o, o.paired = a, Zt.delete(n), to(e, t.onShare)) : to(e, t.onExit) : Cn(e.child, !1)), Zt !== null && Mu(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Du(e), e = e.sibling;
    else
      Zt !== null && Mu(e);
  }
  function R0(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, n = Bn(t, e.stateNode);
        t = Vn(t.default, t.update), e.flags &= -5, t !== "none" && Kl(
          e,
          n,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && R0(e);
      e = e.sibling;
    }
  }
  function ku(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, Cn(e.child, !1));
          }
          ku(e);
        }
        e = e.sibling;
      }
  }
  function Di(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Cn(e.child, !1), ku(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Di(e), e = e.sibling;
    else ku(e);
  }
  function z0(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Cn(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && z0(e), e = e.sibling;
  }
  function Uu(e, t, n, a, o, i, f) {
    for (var v = !1; t !== null; ) {
      if (t.tag === 5) {
        var C = t.stateNode;
        if (i !== null && kt < i.length) {
          var j = i[kt], B = gf(C);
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
        (e.flags & 4) !== 0 && Og(
          C,
          kt === 0 ? n : n + "_" + kt,
          o
        ), v && (e.flags & 4) !== 0 || (Sn === null && (Sn = []), Sn.push(
          C,
          kt === 0 ? a : a + "_" + kt,
          t.memoizedProps
        )), kt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && f ? e.flags |= t.flags & 32 : Uu(
        e,
        t.child,
        n,
        a,
        o,
        i,
        f
      ) && (v = !0));
      t = t.sibling;
    }
    return v;
  }
  function j0(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var n = e.memoizedProps, a = e.stateNode, o = Bn(n, a), i = Vn(n.default, n.update), f;
        f = e.memoizedState, e.memoizedState = null, a = e;
        var v = e.child;
        kt = 0, o = Uu(
          a,
          v,
          o,
          o,
          i,
          f,
          !1
        ), (e.flags & 4) !== 0 && o && to(e, n.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && j0(e);
      e = e.sibling;
    }
  }
  var ht = !1, Le = !1, _n = !1, Hu = !1, M0 = typeof WeakSet == "function" ? WeakSet : Set, gt = null, En = !1, or = !1, ki = !1, Lu = !1;
  function u1(e, t, n) {
    if (e = e.containerInfo, uf = fo, e = Hm(e), _c(e)) {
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
            var i = o.anchorOffset, f = o.focusNode;
            o = o.focusOffset;
            try {
              a.nodeType, f.nodeType;
            } catch {
              a = null;
              break e;
            }
            var v = 0, C = -1, j = -1, B = 0, K = 0, R = e, U = null;
            t: for (; ; ) {
              for (var le; R !== a || i !== 0 && R.nodeType !== 3 || (C = v + i), R !== f || o !== 0 && R.nodeType !== 3 || (j = v + o), R.nodeType === 3 && (v += R.nodeValue.length), (le = R.firstChild) !== null; )
                U = R, R = le;
              for (; ; ) {
                if (R === e) break t;
                if (U === a && ++B === i && (C = v), U === f && ++K === o && (j = v), (le = R.nextSibling) !== null) break;
                R = U, U = R.parentNode;
              }
              R = le;
            }
            a = C === -1 || j === -1 ? null : { start: C, end: j };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (ff = { focusedElem: e, selectionRange: a }, fo = !1, n = (n & 335544064) === n, gt = t, t = n ? 9270 : 1024; gt !== null; ) {
      if (e = gt, n && (a = e.deletions, a !== null))
        for (i = 0; i < a.length; i++)
          n && Du(a[i]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        n && T0(e), Ui(n);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && n && Du(a), Ui(n);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            n && T0(e), Ui(n);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & t) !== 0 && a !== null ? (a.return = e, gt = a) : (n && R0(e), Ui(n));
      }
    }
    Zt = null;
  }
  function Ui(e) {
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
            var i = t.stateNode;
            try {
              var f = sl(
                t.type,
                o
              );
              n = i.getSnapshotBeforeUpdate(
                f,
                a
              ), i.__reactInternalSnapshotBeforeUpdate = n;
            } catch (v) {
              Ve(t, t.return, v);
            }
          }
          break;
        case 3:
          if ((o & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, n = a.nodeType, n === 9)
              yf(a);
            else if (n === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  yf(a);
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
          ), o = t.memoizedProps, o = Vn(o.default, o.update), o !== "none" && Kl(
            a,
            n,
            o,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((o & 1024) !== 0) throw Error(c(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, gt = a;
        break;
      }
      gt = t.return;
    }
  }
  function D0(e, t, n) {
    var a = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        Nn(e, n), a & 4 && ar(5, n);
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
            var o = sl(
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
        a & 64 && S0(n), a & 512 && wn(n, n.return);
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
            fh(e, t);
          } catch (f) {
            Ve(n, n.return, f);
          }
        }
        break;
      case 27:
        t === null && a & 4 && N0(n);
      case 26:
      case 5:
        Nn(e, n), t === null && a & 4 && Ou(n), a & 512 && wn(n, n.return);
        break;
      case 12:
        Nn(e, n);
        break;
      case 31:
        Nn(e, n), a & 4 && L0(e, n);
        break;
      case 13:
        Nn(e, n), a & 4 && B0(e, n), a & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = S1.bind(
          null,
          n
        ), aw(e, n))));
        break;
      case 22:
        if (a = n.memoizedState !== null || ht, !a) {
          var i = t !== null && t.memoizedState !== null || Le;
          t = ht, o = Le, ht = a, (Le = i) && !o ? (a = 2, (n.subtreeFlags & 8772) !== 0 && (a |= 1), mn(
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
  function Bu(e, t) {
    for (e = e.child; e !== null; )
      k0(e, t), e = e.sibling;
  }
  function k0(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var n = e.stateNode;
          if (t) {
            var a = n.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var o = e.stateNode, i = e.memoizedProps.style, f = i != null && i.hasOwnProperty("display") ? i.display : null;
            o.style.display = f == null || typeof f == "boolean" ? "" : ("" + f).trim();
          }
        } catch (C) {
          Ve(e, e.return, C);
        }
        Vu(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, De = !0;
        } catch (C) {
          Ve(e, e.return, C);
        }
        break;
      case 18:
        try {
          var v = e.stateNode;
          t ? Tg(v, !0) : Tg(e.stateNode, !1);
        } catch (C) {
          Ve(e, e.return, C);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && Bu(e, t);
        break;
      default:
        Bu(e, t);
    }
  }
  function Vu(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var n = e, a = t;
          switch (n.tag) {
            case 4:
              k0(n, a);
              break e;
            case 22:
              n.memoizedState === null && Vu(n, a);
              break e;
            default:
              Vu(n, a);
          }
        }
        e = e.sibling;
      }
  }
  function U0(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, U0(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Yr(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Je = null, Ut = !1;
  function fn(e, t, n) {
    for (n = n.child; n !== null; )
      H0(e, t, n), n = n.sibling;
  }
  function H0(e, t, n) {
    if (Yt && typeof Yt.onCommitFiberUnmount == "function")
      try {
        Yt.onCommitFiberUnmount(Oo, n);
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
        Le || wt(n, t), lr(n);
        var a = Je, o = Ut;
        Ra(n.type) && (Je = n.stateNode, Ut = !1), fn(
          e,
          t,
          n
        ), Yg(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), Je = a, Ut = o;
        break;
      case 5:
        Le || wt(n, t), lr(n);
      case 6:
        if (n.tag === 6 && lr(n), a = Je, o = Ut, Je = null, fn(
          e,
          t,
          n
        ), Je = a, Ut = o, Je !== null)
          if (Ut)
            try {
              (Je.nodeType === 9 ? Je.body : Je.nodeName === "HTML" ? Je.ownerDocument.body : Je).removeChild(n.stateNode), De = !0;
            } catch (i) {
              Ve(
                n,
                t,
                i
              );
            }
          else
            try {
              Je.removeChild(n.stateNode), De = !0;
            } catch (i) {
              Ve(
                n,
                t,
                i
              );
            }
        break;
      case 18:
        Je !== null && (Ut ? (e = Je, Ng(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          n.stateNode
        ), mo(e)) : Ng(Je, n.stateNode));
        break;
      case 4:
        a = Je, o = Ut, Je = n.stateNode.containerInfo, Ut = !0, fn(
          e,
          t,
          n
        ), Je = a, Ut = o;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Ca(2, n, t), Le || Ca(4, n, t), fn(
          e,
          t,
          n
        );
        break;
      case 1:
        Le || (wt(n, t), a = n.stateNode, typeof a.componentWillUnmount == "function" && C0(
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
  function L0(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        mo(e);
      } catch (n) {
        Ve(t, t.return, n);
      }
    }
  }
  function B0(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        mo(e);
      } catch (n) {
        Ve(t, t.return, n);
      }
  }
  function f1(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new M0()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new M0()), t;
      default:
        throw Error(c(435, e.tag));
    }
  }
  function Hi(e, t) {
    var n = f1(e);
    t.forEach(function(a) {
      if (!n.has(a)) {
        n.add(a);
        var o = C1.bind(null, e, a);
        a.then(o, o);
      }
    });
  }
  function Ot(e, t, n) {
    var a = t.deletions;
    if (a !== null)
      for (var o = 0; o < a.length; o++) {
        var i = a[o], f = e, v = t, C = v;
        e: for (; C !== null; ) {
          switch (C.tag) {
            case 27:
              if (Ra(C.type)) {
                Je = C.stateNode, Ut = !1;
                break e;
              }
              break;
            case 5:
              Je = C.stateNode, Ut = !1;
              break e;
            case 3:
            case 4:
              Je = C.stateNode.containerInfo, Ut = !0;
              break e;
          }
          C = C.return;
        }
        if (Je === null) throw Error(c(160));
        H0(f, v, i), Je = null, Ut = !1, f = i.alternate, f !== null && (f.return = null), i.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        V0(t, e, n), t = t.sibling;
  }
  var dn = null;
  function V0(e, t, n) {
    var a = e.alternate, o = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (o & 4 && (a = e.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var i = 0; i < a.length; i++) {
            var f = a[i];
            f.ref.impl = f.nextImpl;
          }
        Ot(t, e, n), At(e), o & 4 && (Ca(3, e, e.return), ar(3, e), Ca(5, e, e.return));
        break;
      case 1:
        Ot(t, e, n), At(e), o & 512 && (Le || a === null || wt(a, a.return)), o & 64 && ht && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
        break;
      case 26:
        if (i = dn, Ot(t, e, n), At(e), o & 512 && (Le || a === null || wt(a, a.return)), o & 4)
          if (o = a !== null ? a.memoizedState : null, n = e.memoizedState, a === null)
            if (n === null)
              if (e.stateNode === null)
                if (ht)
                  e.stateNode = Cg(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, n = e.memoizedProps, o = i.ownerDocument || i;
                    t: switch (t) {
                      case "title":
                        a = o.getElementsByTagName("title")[0], (!a || a[zo] || a[vt] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = o.createElement(t), o.head.insertBefore(
                          a,
                          o.querySelector("head > title")
                        )), St(a, t, n), a[vt] = e, dt(a), t = a;
                        break e;
                      case "link":
                        if (i = Kg(
                          "link",
                          "href",
                          o
                        ).get(t + (n.href || ""))) {
                          for (f = 0; f < i.length; f++)
                            if (a = i[f], a.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && a.getAttribute("rel") === (n.rel == null ? null : n.rel) && a.getAttribute("title") === (n.title == null ? null : n.title) && a.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              i.splice(f, 1);
                              break t;
                            }
                        }
                        a = o.createElement(t), St(a, t, n), o.head.appendChild(a);
                        break;
                      case "meta":
                        if (i = Kg(
                          "meta",
                          "content",
                          o
                        ).get(t + (n.content || ""))) {
                          for (f = 0; f < i.length; f++)
                            if (a = i[f], a.getAttribute("content") === (n.content == null ? null : "" + n.content) && a.getAttribute("name") === (n.name == null ? null : n.name) && a.getAttribute("property") === (n.property == null ? null : n.property) && a.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && a.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              i.splice(f, 1);
                              break t;
                            }
                        }
                        a = o.createElement(t), St(a, t, n), o.head.appendChild(a);
                        break;
                      default:
                        throw Error(c(468, t));
                    }
                    a[vt] = e, dt(a), t = a;
                  }
                  e.stateNode = t;
                }
              else
                ht || Ef(i, e.type, e.stateNode);
            else
              e.stateNode = Zg(
                i,
                n,
                e.memoizedProps
              );
          else
            o !== n ? (o === null ? (t = a.stateNode, t === null || Le || t.parentNode.removeChild(t)) : o.count--, n === null ? ht || Ef(i, e.type, e.stateNode) : Zg(i, n, e.memoizedProps)) : n === null && e.stateNode !== null && Au(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        Ot(t, e, n), At(e), o & 512 && (Le || a === null || wt(a, a.return)), a !== null && o & 4 && Au(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (i = _n, _n = !1, Ot(t, e, n), _n = i, At(e), o & 512 && (Le || a === null || wt(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            Al(t, ""), De = !0;
          } catch (B) {
            Ve(e, e.return, B);
          }
        }
        o & 4 && e.stateNode != null && (t = e.memoizedProps, Au(
          e,
          t,
          a !== null ? a.memoizedProps : t
        )), o & 1024 && (Hu = !0);
        break;
      case 6:
        if (Ot(t, e, n), At(e), o & 4) {
          if (e.stateNode === null)
            throw Error(c(162));
          t = e.memoizedProps, n = e.stateNode;
          try {
            n.nodeValue = t, De = !0;
          } catch (B) {
            Ve(e, e.return, B);
          }
        }
        break;
      case 3:
        if (De = !1, $i = null, i = dn, dn = hr(t.containerInfo), Ot(t, e, n), dn = i, At(e), o & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            mo(t.containerInfo);
          } catch (B) {
            Ve(e, e.return, B);
          }
        Hu && (Hu = !1, Y0(e)), De = !1;
        break;
      case 4:
        o = _n, _n = ht, a = im(), i = dn, dn = hr(
          e.stateNode.containerInfo
        ), Ot(t, e, n), At(e), dn = i, De && or && (ki = !0), De = a, _n = o;
        break;
      case 12:
        Ot(t, e, n), At(e);
        break;
      case 31:
        Ot(t, e, n), At(e), o & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Hi(e, t)));
        break;
      case 13:
        Ot(t, e, n), At(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Vi = Vt()), o & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Hi(e, t)));
        break;
      case 22:
        i = e.memoizedState !== null, f = a !== null && a.memoizedState !== null;
        var v = ht, C = Le, j = _n;
        ht = v || i, _n = j || i, Le = C || f, Ot(t, e, n), Le = C, _n = j, ht = v, At(e), o & 8192 && (t = e.stateNode, t._visibility = i ? t._visibility & -2 : t._visibility | 1, !i || a === null || f || ht || Le || (t = f || Le, n = ht, a = Le, ht = i || ht, Le = t, _a(e, 2), ht = n, Le = a), !i && _n || Bu(e, i)), o & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, Hi(e, n))));
        break;
      case 19:
        Ot(t, e, n), At(e), o & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Hi(e, t)));
        break;
      case 30:
        o & 512 && (Le || a === null || wt(a, a.return)), o = im(), i = or, f = (n & 335544064) === n, v = e.memoizedProps, or = f && Vn(
          v.default,
          v.update
        ) !== "none", Ot(t, e, n), At(e), f && a !== null && De && (e.flags |= 4), or = i, De = o;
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
          if (E0(a)) {
            n = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var o = e.return; o !== null; ) {
          if (Tu(o)) {
            var i = o.stateNode;
            a === null ? a = [i] : a.push(i);
          }
          if (Nu(o)) break;
          o = o.return;
        }
        var f = a;
        if (n == null) throw Error(c(160));
        switch (n.tag) {
          case 27:
            var v = n.stateNode, C = Ru(e);
            zi(
              e,
              C,
              v,
              f
            );
            break;
          case 5:
            var j = n.stateNode;
            n.flags & 32 && (Al(j, ""), n.flags &= -33);
            var B = Ru(e);
            zi(
              e,
              B,
              j,
              f
            );
            break;
          case 3:
          case 4:
            var K = n.stateNode.containerInfo, R = Ru(e);
            zu(
              e,
              R,
              K,
              f
            );
            break;
          default:
            throw Error(c(161));
        }
      } catch (U) {
        Ve(e, e.return, U);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Y0(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        Y0(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, fo = !0, t.reset(), fo = !1), e = e.sibling;
      }
  }
  function Pl(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        q0(t, e), t = t.sibling;
    else j0(t);
  }
  function q0(e, t) {
    var n = e.alternate;
    if (n === null) ju(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Lu = En = !1, O0(), Pl(t, e), !En && !ki) {
            if (e = Sn, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                n = e[a];
                var o = e[a + 1];
                Ag(n, e[a + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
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
            )), Lu = !0;
          }
          Sn = null;
          break;
        case 5:
          Pl(t, e);
          break;
        case 4:
          a = En, En = !1, Pl(t, e), En && (ki = !0), En = a;
          break;
        case 22:
          e.memoizedState === null && (n.memoizedState !== null ? ju(e, !1) : Pl(t, e));
          break;
        case 30:
          a = En, o = O0(), En = !1, Pl(t, e), En && (e.flags |= 4);
          var i = e.memoizedProps, f = e.stateNode;
          t = Bn(i, f), f = Bn(n.memoizedProps, f);
          var v = Vn(i.default, i.update);
          v === "none" ? t = !1 : (i = n.memoizedState, n.memoizedState = null, n = e.child, kt = 0, t = Uu(
            e,
            n,
            t,
            f,
            v,
            i,
            !0
          ), kt !== (i === null ? 0 : i.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (to(
            e,
            e.memoizedProps.onUpdate
          ), Sn = o) : o !== null && (o.push.apply(o, Sn), Sn = o), En = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Pl(t, e);
      }
  }
  function Nn(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        D0(e, t.alternate, t), t = t.sibling;
  }
  function _a(e, t) {
    for (e = e.child; e !== null; ) {
      var n = e, a = t;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Ca(4, n, n.return), _a(
            n,
            a
          );
          break;
        case 1:
          wt(n, n.return);
          var o = n.stateNode;
          typeof o.componentWillUnmount == "function" && C0(
            n,
            n.return,
            o
          ), _a(
            n,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Yg(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          wt(n, n.return), n.tag !== 5 && n.tag !== 27 || lr(n), _a(
            n,
            a
          );
          break;
        case 6:
          lr(n);
          break;
        case 26:
          wt(n, n.return), o = n.stateNode, n.memoizedState !== null || o === null || Le || o.parentNode.removeChild(o), _a(
            n,
            a
          );
          break;
        case 22:
          n.memoizedState === null && _a(
            n,
            a
          );
          break;
        case 30:
          wt(n, n.return), _a(
            n,
            a
          );
          break;
        case 7:
          wt(n, n.return);
        default:
          _a(
            n,
            a
          );
      }
      e = e.sibling;
    }
  }
  function mn(e, t, n) {
    for (n = (t.subtreeFlags & 8772) !== 0 ? n : n & -2, t = t.child; t !== null; ) {
      var a = t.alternate, o = e, i = t, f = i.flags, v = (n & 1) !== 0;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          mn(
            o,
            i,
            n
          ), ar(4, i);
          break;
        case 1:
          if (mn(
            o,
            i,
            n
          ), a = i, o = a.stateNode, typeof o.componentDidMount == "function")
            try {
              o.componentDidMount();
            } catch (B) {
              Ve(a, a.return, B);
            }
          if (a = i, o = a.updateQueue, o !== null) {
            var C = a.stateNode;
            try {
              var j = o.shared.hiddenCallbacks;
              if (j !== null)
                for (o.shared.hiddenCallbacks = null, o = 0; o < j.length; o++)
                  uh(j[o], C);
            } catch (B) {
              Ve(a, a.return, B);
            }
          }
          v && f & 64 && S0(i), wn(i, i.return);
          break;
        case 27:
          (n & 2) !== 0 && N0(i);
        case 5:
          i.tag !== 5 && i.tag !== 27 || _0(i), mn(
            o,
            i,
            n
          ), v && a === null && f & 4 && Ou(i), wn(i, i.return);
          break;
        case 6:
          _0(i);
          break;
        case 26:
          C = i.stateNode, i.memoizedState !== null || C === null || ht || Ef(
            hr(C.ownerDocument),
            i.type,
            C
          ), mn(
            o,
            i,
            n
          ), v && a === null && f & 4 && Ou(i), wn(i, i.return);
          break;
        case 12:
          mn(
            o,
            i,
            n
          );
          break;
        case 31:
          mn(
            o,
            i,
            n
          ), v && f & 4 && L0(o, i);
          break;
        case 13:
          mn(
            o,
            i,
            n
          ), v && f & 4 && B0(o, i);
          break;
        case 22:
          i.memoizedState === null && mn(
            o,
            i,
            n
          ), wn(i, i.return);
          break;
        case 30:
          mn(
            o,
            i,
            n
          ), wn(i, i.return);
          break;
        case 7:
          wn(i, i.return);
        default:
          mn(
            o,
            i,
            n
          );
      }
      t = t.sibling;
    }
  }
  function Yu(e, t) {
    var n = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Xo(n));
  }
  function qu(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Xo(e));
  }
  function on(e, t, n, a) {
    var o = (n & 335544064) === n;
    if (t.subtreeFlags & (o ? 10262 : 10256))
      for (t = t.child; t !== null; )
        G0(
          e,
          t,
          n,
          a
        ), t = t.sibling;
    else o && z0(t);
  }
  function G0(e, t, n, a) {
    var o = (n & 335544064) === n;
    o && t.alternate === null && t.return !== null && t.return.alternate !== null && Di(t);
    var i = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        on(
          e,
          t,
          n,
          a
        ), i & 2048 && ar(9, t);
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
        ), o && Lu && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), i & 2048 && (i = null, t.alternate !== null && (i = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== i && (t.refCount++, i != null && Xo(i)));
        break;
      case 12:
        if (i & 2048) {
          on(
            e,
            t,
            n,
            a
          ), i = t.stateNode;
          try {
            var f = t.memoizedProps, v = f.id, C = f.onPostCommit;
            typeof C == "function" && C(
              v,
              t.alternate === null ? "mount" : "update",
              i.passiveEffectDuration,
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
        f = t.stateNode, v = t.alternate, t.memoizedState !== null ? (o && v !== null && v.memoizedState === null && Di(v), f._visibility & 2 ? on(
          e,
          t,
          n,
          a
        ) : rr(
          e,
          t
        )) : (o && v !== null && v.memoizedState !== null && Di(t), f._visibility & 2 ? on(
          e,
          t,
          n,
          a
        ) : (f._visibility |= 2, Jl(
          e,
          t,
          n,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), i & 2048 && Yu(v, t);
        break;
      case 24:
        on(
          e,
          t,
          n,
          a
        ), i & 2048 && qu(t.alternate, t);
        break;
      case 30:
        o && (i = t.alternate, i !== null && (Cn(i.child, !0), Cn(t.child, !0))), on(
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
  function Jl(e, t, n, a, o) {
    for (o = o && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var i = e, f = t, v = n, C = a, j = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          Jl(
            i,
            f,
            v,
            C,
            o
          ), ar(8, f);
          break;
        case 23:
          break;
        case 22:
          var B = f.stateNode;
          f.memoizedState !== null ? B._visibility & 2 ? Jl(
            i,
            f,
            v,
            C,
            o
          ) : rr(
            i,
            f
          ) : (B._visibility |= 2, Jl(
            i,
            f,
            v,
            C,
            o
          )), o && j & 2048 && Yu(
            f.alternate,
            f
          );
          break;
        case 24:
          Jl(
            i,
            f,
            v,
            C,
            o
          ), o && j & 2048 && qu(f.alternate, f);
          break;
        default:
          Jl(
            i,
            f,
            v,
            C,
            o
          );
      }
      t = t.sibling;
    }
  }
  function rr(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var n = e, a = t, o = a.flags;
        switch (a.tag) {
          case 22:
            rr(n, a), o & 2048 && Yu(
              a.alternate,
              a
            );
            break;
          case 24:
            rr(n, a), o & 2048 && qu(a.alternate, a);
            break;
          default:
            rr(n, a);
        }
        t = t.sibling;
      }
  }
  var cl = 8192;
  function ul(e, t, n) {
    if (e.subtreeFlags & cl)
      for (e = e.child; e !== null; )
        X0(
          e,
          t,
          n
        ), e = e.sibling;
  }
  function X0(e, t, n) {
    switch (e.tag) {
      case 26:
        ul(
          e,
          t,
          n
        ), e.flags & cl && (e.memoizedState !== null ? vw(
          n,
          dn,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && Fg(n, e)));
        break;
      case 5:
        ul(
          e,
          t,
          n
        ), e.flags & cl && (e = e.stateNode, (t & 335544128) === t && Fg(n, e));
        break;
      case 3:
      case 4:
        var a = dn;
        dn = hr(e.stateNode.containerInfo), ul(
          e,
          t,
          n
        ), dn = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = cl, cl = 16777216, ul(
          e,
          t,
          n
        ), cl = a) : ul(
          e,
          t,
          n
        ));
        break;
      case 30:
        if ((e.flags & cl) !== 0 && (a = e.memoizedProps.name, a != null && a !== "auto")) {
          var o = e.stateNode;
          o.paired = null, Zt === null && (Zt = /* @__PURE__ */ new Map()), Zt.set(a, o);
        }
        ul(
          e,
          t,
          n
        );
        break;
      default:
        ul(
          e,
          t,
          n
        );
    }
  }
  function Q0(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function ir(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          gt = a, K0(
            a,
            e
          );
        }
      Q0(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Z0(e), e = e.sibling;
  }
  function Z0(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        ir(e), e.flags & 2048 && Ca(9, e, e.return);
        break;
      case 3:
        ir(e);
        break;
      case 12:
        ir(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Li(e)) : ir(e);
        break;
      default:
        ir(e);
    }
  }
  function Li(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          gt = a, K0(
            a,
            e
          );
        }
      Q0(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Ca(8, t, t.return), Li(t);
          break;
        case 22:
          n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Li(t));
          break;
        default:
          Li(t);
      }
      e = e.sibling;
    }
  }
  function K0(e, t) {
    for (; gt !== null; ) {
      var n = gt;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Ca(8, n, t);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var a = n.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Xo(n.memoizedState.cache);
      }
      if (a = n.child, a !== null) a.return = n, gt = a;
      else
        e: for (n = e; gt !== null; ) {
          a = gt;
          var o = a.sibling, i = a.return;
          if (U0(a), a === n) {
            gt = null;
            break e;
          }
          if (o !== null) {
            o.return = i, gt = o;
            break e;
          }
          gt = i;
        }
    }
  }
  var d1 = {
    getCacheForType: function(e) {
      var t = yt(lt), n = t.data.get(e);
      return n === void 0 && (n = e(), t.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return yt(lt).controller.signal;
    }
  }, m1 = typeof WeakMap == "function" ? WeakMap : Map, Ue = 0, Qe = null, Ne = null, Ae = 0, Be = 0, Kt = null, Ea = !1, Il = !1, Gu = !1, Jn = 0, et = 0, Na = 0, fl = 0, Bi = 0, Pt = 0, Fl = 0, sr = null, Ht = null, Xu = !1, Vi = 0, P0 = 0, Yi = 1 / 0, qi = null, Ta = null, Ie = 0, hn = null, dl = null, Tn = 0, Qu = 0, Zu = null, J0 = null, $l = null, Wl = null, eo = null, cr = 0, Gi = null;
  function Jt() {
    return (Ue & 2) !== 0 && Ae !== 0 ? Ae & -Ae : te.T !== null ? nf() : $d();
  }
  function I0() {
    if (Pt === 0)
      if ((Ae & 536870912) === 0 || _e) {
        var e = Hr;
        Hr <<= 1, (Hr & 3932160) === 0 && (Hr = 262144), Pt = e;
      } else Pt = 536870912;
    return e = bt.current, e !== null && (e.flags |= 32), Pt;
  }
  function to(e, t) {
    if (t != null) {
      var n = e.stateNode, a = n.ref;
      a === null && (a = n.ref = Rg(
        Bn(e.memoizedProps, n)
      )), Wl === null && (Wl = []), Wl.push(t.bind(null, a));
    }
  }
  function Lt(e, t, n) {
    (e === Qe && (Be === 2 || Be === 9) || e.cancelPendingCommit !== null) && (no(e, 0), Oa(
      e,
      Ae,
      Pt,
      !1
    )), Ro(e, n), ((Ue & 2) === 0 || e !== Qe) && (e === Qe && ((Ue & 2) === 0 && (fl |= n), et === 4 && Oa(
      e,
      Ae,
      Pt,
      !1
    )), On(e));
  }
  function F0(e, t, n) {
    if ((Ue & 6) !== 0) throw Error(c(327));
    var a = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Ao(e, t), o = a ? p1(e, t) : Pu(e, t, !0), i = a;
    do {
      if (o === 0) {
        Il && !a && Oa(e, t, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, i && !h1(n)) {
          o = Pu(e, t, !1), i = !1;
          continue;
        }
        if (o === 2) {
          if (i = t, e.errorRecoveryDisabledLanes & i)
            var f = 0;
          else
            f = e.pendingLanes & -536870913, f = f !== 0 ? f : f & 536870912 ? 536870912 : 0;
          if (f !== 0) {
            t = f;
            e: {
              var v = e;
              o = sr;
              var C = v.current.memoizedState.isDehydrated;
              if (C && (no(v, f).flags |= 256), f = Pu(
                v,
                f,
                !1
              ), f !== 2 && f !== 6) {
                if (Gu && !C) {
                  v.errorRecoveryDisabledLanes |= i, fl |= i, o = 4;
                  break e;
                }
                i = Ht, Ht = o, i !== null && (Ht === null ? Ht = i : Ht.push.apply(
                  Ht,
                  i
                ));
              }
              o = f;
            }
            if (i = !1, o !== 2) continue;
          }
        }
        if (o === 1) {
          no(e, 0), Oa(e, t, 0, !0);
          break;
        }
        e: {
          switch (a = e, i = o, i) {
            case 0:
            case 1:
              throw Error(c(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Oa(
                a,
                t,
                Pt,
                !Ea
              );
              break e;
            case 2:
              Ht = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(c(329));
          }
          if ((t & 62914560) === t && (o = Vi + 300 - Vt(), 10 < o)) {
            if (Oa(
              a,
              t,
              Pt,
              !Ea
            ), Br(a, 0, !0) !== 0) break e;
            Tn = t, a.timeoutHandle = hf(
              $0.bind(
                null,
                a,
                n,
                Ht,
                qi,
                Xu,
                t,
                Pt,
                fl,
                Fl,
                Ea,
                i,
                "Throttled",
                -0,
                0
              ),
              o
            );
            break e;
          }
          $0(
            a,
            n,
            Ht,
            qi,
            Xu,
            t,
            Pt,
            fl,
            Fl,
            Ea,
            i,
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
  function $0(e, t, n, a, o, i, f, v, C, j, B, K, R, U) {
    e.timeoutHandle = -1;
    var le = t.subtreeFlags, de = (i & 335544064) === i;
    if (K = null, (de || le & 8192 || (le & 16785408) === 16785408) && (K = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: yn
    }, Zt = null, X0(
      t,
      i,
      K
    ), de && (le = K, de = e.containerInfo, de = (de.nodeType === 9 ? de : de.ownerDocument).__reactViewTransition, de != null && (le.count++, le.waitingForViewTransition = !0, le = vr.bind(le), de.finished.then(le, le))), le = (i & 62914560) === i ? Vi - Vt() : (i & 4194048) === i ? P0 - Vt() : 0, le = yw(
      K,
      le
    ), le !== null)) {
      Tn = i, e.cancelPendingCommit = le(
        rg.bind(
          null,
          e,
          t,
          i,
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
          U
        )
      ), Oa(e, i, f, !j);
      return;
    }
    rg(
      e,
      t,
      i,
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
  function h1(e) {
    for (var t = e; ; ) {
      var n = t.tag;
      if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var a = 0; a < n.length; a++) {
          var o = n[a], i = o.getSnapshot;
          o = o.value;
          try {
            if (!Xt(i(), o)) return !1;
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
  function Oa(e, t, n, a) {
    t = Kd(e, t), t &= ~Bi, t &= ~fl, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var o = t; 0 < o; ) {
      var i = 31 - qt(o), f = 1 << i;
      a[i] = -1, o &= ~f;
    }
    n !== 0 && Jd(e, n, t);
  }
  function Xi() {
    return (Ue & 6) === 0 ? (ur(0), !1) : !0;
  }
  function Ku() {
    if (Ne !== null) {
      if (Be === 0)
        var e = Ne.return;
      else
        e = Ne, Gn = Wa = null, tu(e), ql = null, Ko = 0, e = Ne;
      for (; e !== null; )
        w0(e.alternate, e), e = e.return;
      Ne = null;
    }
  }
  function no(e, t) {
    var n = e.timeoutHandle;
    return n !== -1 && (e.timeoutHandle = -1, L1(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Tn = 0, Ku(), Qe = e, Ne = n = Yn(e.current, null), Ae = t, Be = 0, Kt = null, Ea = !1, Il = Ao(e, t), Gu = !1, Fl = Pt = Bi = fl = Na = et = 0, Ht = sr = null, Xu = !1, Jn = Kd(e, t), $r(), n;
  }
  function W0(e, t) {
    Se = null, te.H = Ci, t === Yl || t === ci ? (t = rh(), Be = 3) : t === qc ? (t = rh(), Be = 4) : Be = t === pu ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Kt = t, Ne === null && (et = 1, _i(
      e,
      tn(t, e.current)
    ));
  }
  function eg() {
    var e = bt.current;
    return e === null ? !0 : (Ae & 4194048) === Ae ? Et === null : (Ae & 62914560) === Ae || (Ae & 536870912) !== 0 ? e === Et : !1;
  }
  function tg() {
    var e = te.H;
    return te.H = Ci, e === null ? Ci : e;
  }
  function ng() {
    var e = te.A;
    return te.A = d1, e;
  }
  function Qi() {
    et = 4, Ea || (Ae & 4194048) !== Ae && bt.current !== null || (Il = !0), (Na & 134217727) === 0 && (fl & 134217727) === 0 || Qe === null || Oa(
      Qe,
      Ae,
      Pt,
      !1
    );
  }
  function Pu(e, t, n) {
    var a = Ue;
    Ue |= 2;
    var o = tg(), i = ng();
    (Qe !== e || Ae !== t) && (qi = null, no(e, t)), t = !1;
    var f = et;
    e: do
      try {
        if (Be !== 0 && Ne !== null) {
          var v = Ne, C = Kt;
          switch (Be) {
            case 8:
              Ku(), f = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              bt.current === null && (t = !0);
              var j = Be;
              if (Be = 0, Kt = null, ao(e, v, C, j), n && Il) {
                f = 0;
                break e;
              }
              break;
            default:
              j = Be, Be = 0, Kt = null, ao(e, v, C, j);
          }
        }
        g1(), f = et;
        break;
      } catch (B) {
        W0(e, B);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Gn = Wa = null, Ue = a, te.H = o, te.A = i, Ne === null && (Qe = null, Ae = 0, $r()), f;
  }
  function g1() {
    for (; Ne !== null; ) ag(Ne);
  }
  function p1(e, t) {
    var n = Ue;
    Ue |= 2;
    var a = tg(), o = ng();
    Qe !== e || Ae !== t ? (qi = null, Yi = Vt() + 500, no(e, t)) : Il = Ao(
      e,
      t
    );
    e: do
      try {
        if (Be !== 0 && Ne !== null) {
          t = Ne;
          var i = Kt;
          t: switch (Be) {
            case 1:
              Be = 0, Kt = null, ao(e, t, i, 1);
              break;
            case 2:
            case 9:
              if (lh(i)) {
                Be = 0, Kt = null, lg(t);
                break;
              }
              t = function() {
                Be !== 2 && Be !== 9 || Qe !== e || (Be = 7), On(e);
              }, i.then(t, t);
              break e;
            case 3:
              Be = 7;
              break e;
            case 4:
              Be = 5;
              break e;
            case 7:
              lh(i) ? (Be = 0, Kt = null, lg(t)) : (Be = 0, Kt = null, ao(e, t, i, 7));
              break;
            case 5:
              var f = null;
              switch (Ne.tag) {
                case 26:
                  f = Ne.memoizedState;
                case 5:
                case 27:
                  var v = Ne;
                  if (f ? Jg(f) : v.stateNode.complete) {
                    Be = 0, Kt = null;
                    var C = v.sibling;
                    if (C !== null) Ne = C;
                    else {
                      var j = v.return;
                      j !== null ? (Ne = j, Zi(j)) : Ne = null;
                    }
                    break t;
                  }
              }
              Be = 0, Kt = null, ao(e, t, i, 5);
              break;
            case 6:
              Be = 0, Kt = null, ao(e, t, i, 6);
              break;
            case 8:
              Ku(), et = 6;
              break e;
            default:
              throw Error(c(462));
          }
        }
        v1();
        break;
      } catch (B) {
        W0(e, B);
      }
    while (!0);
    return Gn = Wa = null, te.H = a, te.A = o, Ue = n, Ne !== null ? 0 : (Qe = null, Ae = 0, $r(), et);
  }
  function v1() {
    for (; Ne !== null && !Db(); )
      ag(Ne);
  }
  function ag(e) {
    var t = b0(e.alternate, e, Jn);
    e.memoizedProps = e.pendingProps, t === null ? Zi(e) : Ne = t;
  }
  function lg(e) {
    var t = e, n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = d0(
          n,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Ae
        );
        break;
      case 11:
        t = d0(
          n,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Ae
        );
        break;
      case 5:
        tu(t);
        var a = t;
        a === mt && (_e ? (li(a), a.tag === 5 && a.stateNode != null && (Ze = a.stateNode)) : (li(a), _e = !0));
      default:
        w0(n, t), t = Ne = Km(t, Jn), t = b0(n, t, Jn);
    }
    e.memoizedProps = e.pendingProps, t === null ? Zi(e) : Ne = t;
  }
  function ao(e, t, n, a) {
    Gn = Wa = null, tu(t), ql = null, Ko = 0;
    var o = t.return;
    try {
      if (l1(
        e,
        o,
        t,
        n,
        Ae
      )) {
        et = 1, _i(
          e,
          tn(n, e.current)
        ), Ne = null;
        return;
      }
    } catch (i) {
      if (o !== null) throw Ne = o, i;
      et = 1, _i(
        e,
        tn(n, e.current)
      ), Ne = null;
      return;
    }
    t.flags & 32768 ? (_e || a === 1 ? e = !0 : Il || (Ae & 536870912) !== 0 ? e = !1 : (Ea = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = bt.current, a !== null && a.tag === 13 && (a.flags |= 16384))), og(t, e)) : Zi(t);
  }
  function Zi(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        og(
          t,
          Ea
        );
        return;
      }
      e = t.return;
      var n = s1(
        t.alternate,
        t,
        Jn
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
  function og(e, t) {
    do {
      var n = c1(e.alternate, e);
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
  function rg(e, t, n, a, o, i, f, v, C, j, B, K) {
    e.cancelPendingCommit = null;
    do
      Ki();
    while (Ie !== 0);
    if ((Ue & 6) !== 0) throw Error(c(327));
    if (t !== null) {
      if (t === e.current) throw Error(c(177));
      e === Qe && (Ne = Qe = null, Ae = 0), dl = t, hn = e, Tn = n, Zu = o, J0 = a, y1(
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
  function y1(e, t, n, a, o, i, f) {
    var v = t.lanes | t.childLanes;
    if (Qu = v, v |= Ac, Xb(
      e,
      n,
      v,
      a,
      o,
      i
    ), Wl = null, (n & 335544064) === n ? (eo = Zx(e), a = 10262) : (eo = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, _1(kr, function() {
      return $u(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), ji = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = te.T, te.T = null, o = ie.p, ie.p = 2, i = Ue, Ue |= 4;
      try {
        u1(e, t, n);
      } finally {
        Ue = i, ie.p = o, te.T = a;
      }
    }
    Ie = 1, ji ? $l = X1(
      f,
      e.containerInfo,
      eo,
      Ju,
      Iu,
      x1,
      Fu,
      $u,
      b1
    ) : (Ju(), Iu(), Fu());
  }
  function b1(e) {
    if (Ie !== 0) {
      var t = hn.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function x1() {
    Ie === 3 && (Ie = 0, q0(dl, hn), Ie = 4);
  }
  function Ju() {
    if (Ie === 1) {
      Ie = 0;
      var e = hn, t = dl, n = Tn, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = te.T, te.T = null;
        var o = ie.p;
        ie.p = 2;
        var i = Ue;
        Ue |= 4;
        try {
          or = ki = !1, V0(t, e, n), n = ff;
          var f = Hm(e.containerInfo), v = n.focusedElem, C = n.selectionRange;
          if (f !== v && v && v.ownerDocument && Um(
            v.ownerDocument.documentElement,
            v
          )) {
            if (C !== null && _c(v)) {
              var j = C.start, B = C.end;
              if (B === void 0 && (B = j), "selectionStart" in v)
                v.selectionStart = j, v.selectionEnd = Math.min(
                  B,
                  v.value.length
                );
              else {
                var K = v.ownerDocument || document, R = K && K.defaultView || window;
                if (R.getSelection) {
                  var U = R.getSelection(), le = v.textContent.length, de = Math.min(C.start, le), Ce = C.end === void 0 ? de : Math.min(C.end, le);
                  !U.extend && de > Ce && (f = Ce, Ce = de, de = f);
                  var z = km(
                    v,
                    de
                  ), T = km(
                    v,
                    Ce
                  );
                  if (z && T && (U.rangeCount !== 1 || U.anchorNode !== z.node || U.anchorOffset !== z.offset || U.focusNode !== T.node || U.focusOffset !== T.offset)) {
                    var k = K.createRange();
                    k.setStart(z.node, z.offset), U.removeAllRanges(), de > Ce ? (U.addRange(k), U.extend(T.node, T.offset)) : (k.setEnd(T.node, T.offset), U.addRange(k));
                  }
                }
              }
            }
            for (K = [], U = v; U = U.parentNode; )
              U.nodeType === 1 && K.push({
                element: U,
                left: U.scrollLeft,
                top: U.scrollTop
              });
            for (typeof v.focus == "function" && v.focus(), v = 0; v < K.length; v++) {
              var Z = K[v];
              Z.element.scrollLeft = Z.left, Z.element.scrollTop = Z.top;
            }
          }
          fo = !!uf, ff = uf = null;
        } finally {
          Ue = i, ie.p = o, te.T = a;
        }
      }
      e.current = t, Ie = 2;
    }
  }
  function Iu() {
    if (Ie === 2) {
      Ie = 0;
      var e = hn, t = dl, n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        n = te.T, te.T = null;
        var a = ie.p;
        ie.p = 2;
        var o = Ue;
        Ue |= 4;
        try {
          D0(e, t.alternate, t);
        } finally {
          Ue = o, ie.p = a, te.T = n;
        }
      }
      Ie = 3;
    }
  }
  function Fu() {
    if (Ie === 4 || Ie === 3) {
      Ie = 0;
      var e = $l;
      $l = null, kb();
      var t = hn, n = dl, a = Tn, o = J0, i = (a & 335544064) === a ? 10262 : 10256;
      if ((n.subtreeFlags & i) !== 0 || (n.flags & i) !== 0 ? Ie = 5 : (Ie = 0, dl = hn = null, ig(t, t.pendingLanes)), i = t.pendingLanes, i === 0 && (Ta = null), rc(a), n = n.stateNode, Yt && typeof Yt.onCommitFiberRoot == "function")
        try {
          Yt.onCommitFiberRoot(
            Oo,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (o !== null) {
        n = te.T, i = ie.p, ie.p = 2, te.T = null;
        try {
          for (var f = t.onRecoverableError, v = 0; v < o.length; v++) {
            var C = o[v];
            f(C.value, {
              componentStack: C.stack
            });
          }
        } finally {
          te.T = n, ie.p = i;
        }
      }
      if (o = Wl, f = eo, eo = null, o !== null && (Wl = null, f === null && (f = []), e !== null))
        for (C = 0; C < o.length; C++)
          n = (0, o[C])(
            f
          ), n !== void 0 && e.finished.finally(n);
      (Tn & 3) !== 0 && Ki(), On(t), i = t.pendingLanes, (a & 261930) !== 0 && (i & 42) !== 0 ? t === Gi ? cr++ : (cr = 0, Gi = t) : (cr = 0, Gi = null), ur(0);
    }
  }
  function ig(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Xo(t)));
  }
  function Ki() {
    return $l !== null && ($l.skipTransition(), $l = null), Ju(), Iu(), Fu(), $u();
  }
  function $u() {
    if (Ie !== 5) return !1;
    var e = hn, t = Qu;
    Qu = 0;
    var n = rc(Tn), a = te.T, o = ie.p;
    try {
      ie.p = 32 > n ? 32 : n, te.T = null, n = Zu, Zu = null;
      var i = hn, f = Tn;
      if (Ie = 0, dl = hn = null, Tn = 0, (Ue & 6) !== 0) throw Error(c(331));
      var v = Ue;
      if (Ue |= 4, Z0(i.current), G0(
        i,
        i.current,
        f,
        n
      ), Ue = v, ur(0, !1), Yt && typeof Yt.onPostCommitFiberRoot == "function")
        try {
          Yt.onPostCommitFiberRoot(Oo, i);
        } catch {
        }
      return !0;
    } finally {
      ie.p = o, te.T = a, ig(e, t);
    }
  }
  function sg(e, t, n) {
    t = tn(n, t), t = gu(e.stateNode, t, 2), e = ba(e, t, 2), e !== null && (Ro(e, 2), On(e));
  }
  function Ve(e, t, n) {
    if (e.tag === 3)
      sg(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          sg(
            t,
            e,
            n
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Ta === null || !Ta.has(a))) {
            e = tn(n, e), n = l0(2), a = ba(t, n, 2), a !== null && (o0(
              n,
              a,
              t,
              e
            ), Ro(a, 2), On(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Wu(e, t, n) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new m1();
      var o = /* @__PURE__ */ new Set();
      a.set(t, o);
    } else
      o = a.get(t), o === void 0 && (o = /* @__PURE__ */ new Set(), a.set(t, o));
    o.has(n) || (Gu = !0, o.add(n), e = w1.bind(null, e, t, n), t.then(e, e));
  }
  function w1(e, t, n) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Qe === e && (Ae & n) === n && ((et === 4 || et === 3 && (Ae & 62914560) === Ae && 300 > Vt() - Vi) && (Ue & 2) === 0 ? no(e, 0) : Bi |= n, Fl === Ae && (Fl = 0)), On(e);
  }
  function cg(e, t) {
    t === 0 && (t = Pd()), e = Ia(e, t), e !== null && (Ro(e, t), On(e));
  }
  function S1(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), cg(e, n);
  }
  function C1(e, t) {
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
        throw Error(c(314));
    }
    a !== null && a.delete(t), cg(e, n);
  }
  function _1(e, t) {
    return nc(e, t);
  }
  var lo = null, oo = null, ef = !1, Pi = !1, tf = !1, Aa = 0;
  function On(e) {
    e !== oo && e.next === null && (oo === null ? lo = oo = e : oo = oo.next = e), Pi = !0, ef || (ef = !0, N1());
  }
  function ur(e, t) {
    if (!tf && Pi) {
      tf = !0;
      do
        for (var n = !1, a = lo; a !== null; ) {
          if (e !== 0) {
            var o = a.pendingLanes;
            if (o === 0) var i = 0;
            else {
              var f = a.suspendedLanes, v = a.pingedLanes;
              i = (1 << 31 - qt(42 | e) + 1) - 1, i &= o & ~(f & ~v), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (n = !0, mg(a, i));
          } else
            i = Ae, i = Br(
              a,
              a === Qe ? i : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (i & 3) === 0 || Ao(a, i) || (n = !0, mg(a, i));
          a = a.next;
        }
      while (n);
      tf = !1;
    }
  }
  function E1() {
    ug();
  }
  function ug() {
    Pi = ef = !1;
    var e = 0;
    Aa !== 0 && H1() && (e = Aa);
    for (var t = Vt(), n = null, a = lo; a !== null; ) {
      var o = a.next, i = fg(a, t);
      i === 0 ? (a.next = null, n === null ? lo = o : n.next = o, o === null && (oo = n)) : (n = a, (e !== 0 || (i & 3) !== 0) && (Pi = !0)), a = o;
    }
    Ie !== 0 && Ie !== 5 || ur(e), Aa !== 0 && (Aa = 0);
  }
  function fg(e, t) {
    for (var n = e.suspendedLanes, a = e.pingedLanes, o = e.expirationTimes, i = e.pendingLanes & -62914561; 0 < i; ) {
      var f = 31 - qt(i), v = 1 << f, C = o[f];
      C === -1 ? ((v & n) === 0 || (v & a) !== 0) && (o[f] = Gb(v, t)) : C <= t && (e.expiredLanes |= v), i &= ~v;
    }
    if (t = Qe, n = Ae, n = Br(
      e,
      e === t ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, n === 0 || e === t && (Be === 2 || Be === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && ac(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((n & 3) === 0 || Ao(e, n)) {
      if (t = n & -n, t === e.callbackPriority) return t;
      switch (a !== null && ac(a), rc(n)) {
        case 2:
        case 8:
          n = Qd;
          break;
        case 32:
          n = kr;
          break;
        case 268435456:
          n = Zd;
          break;
        default:
          n = kr;
      }
      return a = dg.bind(null, e), n = nc(n, a), e.callbackPriority = t, e.callbackNode = n, t;
    }
    return a !== null && a !== null && ac(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function dg(e, t) {
    if (Ie !== 0 && Ie !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var n = e.callbackNode;
    if (Ki() && e.callbackNode !== n)
      return null;
    var a = Ae;
    return a = Br(
      e,
      e === Qe ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (F0(e, a, t), fg(e, Vt()), e.callbackNode != null && e.callbackNode === n ? dg.bind(null, e) : null);
  }
  function mg(e, t) {
    if (Ki()) return null;
    F0(e, t, !0);
  }
  function N1() {
    B1(function() {
      (Ue & 6) !== 0 ? nc(
        Xd,
        E1
      ) : ug();
    });
  }
  function nf() {
    if (Aa === 0) {
      var e = nl;
      e === 0 && (e = Ur, Ur <<= 1, (Ur & 261888) === 0 && (Ur = 256)), Aa = e;
    }
    return Aa;
  }
  function hg(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Xr(e);
  }
  function T1(e, t, n, a, o) {
    if (t === "submit" && n && n.stateNode === o) {
      var i = hg(
        (o[Mt] || null).action
      ), f = a.submitter;
      f && (t = (t = f[Mt] || null) ? hg(t.formAction) : f.getAttribute("formAction"), t !== null && (i = t, f = null));
      var v = new Pr(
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
                if (Aa !== 0) {
                  var C = new FormData(o, f);
                  uu(
                    n,
                    {
                      pending: !0,
                      data: C,
                      method: o.method,
                      action: i
                    },
                    null,
                    C
                  );
                }
              } else
                typeof i == "function" && (v.preventDefault(), C = new FormData(o, f), uu(
                  n,
                  {
                    pending: !0,
                    data: C,
                    method: o.method,
                    action: i
                  },
                  i,
                  C
                ));
            },
            currentTarget: o
          }
        ]
      });
    }
  }
  for (var af = 0; af < Oc.length; af++) {
    var lf = Oc[af], O1 = lf.toLowerCase(), A1 = lf[0].toUpperCase() + lf.slice(1);
    un(
      O1,
      "on" + A1
    );
  }
  un(Vm, "onAnimationEnd"), un(Ym, "onAnimationIteration"), un(qm, "onAnimationStart"), un("dblclick", "onDoubleClick"), un("focusin", "onFocus"), un("focusout", "onBlur"), un(Lx, "onTransitionRun"), un(Bx, "onTransitionStart"), un(Vx, "onTransitionCancel"), un(Gm, "onTransitionEnd"), Tl("onMouseEnter", ["mouseout", "mouseover"]), Tl("onMouseLeave", ["mouseout", "mouseover"]), Tl("onPointerEnter", ["pointerout", "pointerover"]), Tl("onPointerLeave", ["pointerout", "pointerover"]), Ka(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Ka(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Ka("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Ka(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Ka(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Ka(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var fr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), R1 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(fr)
  );
  function gg(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var a = e[n], o = a.event;
      a = a.listeners;
      e: {
        var i = void 0;
        if (t)
          for (var f = a.length - 1; 0 <= f; f--) {
            var v = a[f], C = v.instance, j = v.currentTarget;
            if (v = v.listener, C !== i && o.isPropagationStopped())
              break e;
            i = v, o.currentTarget = j;
            try {
              i(o);
            } catch (B) {
              Fr(B);
            }
            o.currentTarget = null, i = C;
          }
        else
          for (f = 0; f < a.length; f++) {
            if (v = a[f], C = v.instance, j = v.currentTarget, v = v.listener, C !== i && o.isPropagationStopped())
              break e;
            i = v, o.currentTarget = j;
            try {
              i(o);
            } catch (B) {
              Fr(B);
            }
            o.currentTarget = null, i = C;
          }
      }
    }
  }
  function Te(e, t) {
    var n = t[em];
    n === void 0 && (n = t[em] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    n.has(a) || (pg(t, e, 2, !1), n.add(a));
  }
  function of(e, t, n) {
    var a = 0;
    t && (a |= 4), pg(
      n,
      e,
      a,
      t
    );
  }
  var Ji = "_reactListening" + Math.random().toString(36).slice(2);
  function rf(e) {
    if (!e[Ji]) {
      e[Ji] = !0, am.forEach(function(n) {
        n !== "selectionchange" && (R1.has(n) || of(n, !1, e), of(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Ji] || (t[Ji] = !0, of("selectionchange", !1, t));
    }
  }
  function pg(e, t, n, a) {
    switch (op(t)) {
      case 2:
        var o = Sw;
        break;
      case 8:
        o = Cw;
        break;
      default:
        o = Tf;
    }
    n = o.bind(
      null,
      t,
      n,
      e
    ), o = void 0, !hc || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (o = !0), a ? o !== void 0 ? e.addEventListener(t, n, {
      capture: !0,
      passive: o
    }) : e.addEventListener(t, n, !0) : o !== void 0 ? e.addEventListener(t, n, {
      passive: o
    }) : e.addEventListener(t, n, !1);
  }
  function sf(e, t, n, a, o) {
    var i = a;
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
            if (f = Za(v), f === null) return;
            if (C = f.tag, C === 5 || C === 6 || C === 26 || C === 27) {
              a = i = f;
              continue e;
            }
            v = v.parentNode;
          }
        }
        a = a.return;
      }
    pm(function() {
      var j = i, B = dc(n), K = [];
      e: {
        var R = Xm.get(e);
        if (R !== void 0) {
          var U = Pr, le = e;
          switch (e) {
            case "keypress":
              if (Zr(n) === 0) break e;
            case "keydown":
            case "keyup":
              U = hx;
              break;
            case "focusin":
              le = "focus", U = yc;
              break;
            case "focusout":
              le = "blur", U = yc;
              break;
            case "beforeblur":
            case "afterblur":
              U = yc;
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
              U = bm;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              U = nx;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              U = bx;
              break;
            case Vm:
            case Ym:
            case qm:
              U = ox;
              break;
            case Gm:
              U = wx;
              break;
            case "scroll":
            case "scrollend":
              U = ex;
              break;
            case "wheel":
              U = Cx;
              break;
            case "copy":
            case "cut":
            case "paste":
              U = ix;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              U = wm;
              break;
            case "submit":
              U = vx;
              break;
            case "toggle":
            case "beforetoggle":
              U = Ex;
          }
          var de = (t & 4) !== 0, Ce = !de && (e === "scroll" || e === "scrollend"), z = de ? R !== null ? R + "Capture" : null : R;
          de = [];
          for (var T = j, k; T !== null; ) {
            var Z = T;
            if (k = Z.stateNode, Z = Z.tag, Z !== 5 && Z !== 26 && Z !== 27 || k === null || z === null || (Z = Mo(T, z), Z != null && de.push(
              dr(T, Z, k)
            )), Ce) break;
            T = T.return;
          }
          0 < de.length && (R = new U(
            R,
            le,
            null,
            n,
            B
          ), K.push({ event: R, listeners: de }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (U = e === "mouseover" || e === "pointerover", R = e === "mouseout" || e === "pointerout", U && n !== fc && (le = n.relatedTarget || n.fromElement) && (Za(le) || le[_l]))
            break e;
          (R || U) && (le = B.window === B ? B : (U = B.ownerDocument) ? U.defaultView || U.parentWindow : window, R ? (U = n.relatedTarget || n.toElement, R = j, U = U ? Za(U) : null, U !== null && (Ce = d(U), de = U.tag, U !== Ce || de !== 5 && de !== 27 && de !== 6) && (U = null)) : (R = null, U = j), R !== U && (de = bm, Z = "onMouseLeave", z = "onMouseEnter", T = "mouse", (e === "pointerout" || e === "pointerover") && (de = wm, Z = "onPointerLeave", z = "onPointerEnter", T = "pointer"), Ce = R == null ? le : jo(R), k = U == null ? le : jo(U), le = new de(
            Z,
            T + "leave",
            R,
            n,
            B
          ), le.target = Ce, le.relatedTarget = k, Z = null, Za(B) === j && (de = new de(
            z,
            T + "enter",
            U,
            n,
            B
          ), de.target = k, de.relatedTarget = Ce, Z = de), Ce = Z, de = R && U ? q(
            R,
            U,
            z1
          ) : null, R !== null && vg(
            K,
            le,
            R,
            de,
            !1
          ), U !== null && Ce !== null && vg(
            K,
            Ce,
            U,
            de,
            !0
          )));
        }
        e: {
          if (R = j ? jo(j) : window, U = R.nodeName && R.nodeName.toLowerCase(), U === "select" || U === "input" && R.type === "file")
            var ce = Am;
          else if (Tm(R))
            if (Rm)
              ce = kx;
            else {
              ce = Mx;
              var Re = jx;
            }
          else
            U = R.nodeName, !U || U.toLowerCase() !== "input" || R.type !== "checkbox" && R.type !== "radio" ? j && uc(j.elementType) && (ce = Am) : ce = Dx;
          if (ce && (ce = ce(e, j))) {
            Om(
              K,
              ce,
              n,
              B
            );
            break e;
          }
          Re && Re(e, R, j);
        }
        switch (Re = j ? jo(j) : window, e) {
          case "focusin":
            (Tm(Re) || Re.contentEditable === "true") && (Ml = Re, Ec = j, Yo = null);
            break;
          case "focusout":
            Yo = Ec = Ml = null;
            break;
          case "mousedown":
            Nc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Nc = !1, Lm(K, n, B);
            break;
          case "selectionchange":
            if (Hx) break;
          case "keydown":
          case "keyup":
            Lm(K, n, B);
        }
        var pe;
        if (xc)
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
          jl ? Em(e, n) && (ve = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (ve = "onCompositionStart");
        ve && (Sm && n.locale !== "ko" && (jl || ve !== "onCompositionStart" ? ve === "onCompositionEnd" && jl && (pe = vm()) : (ua = B, gc = "value" in ua ? ua.value : ua.textContent, jl = !0)), Re = Ii(j, ve), 0 < Re.length && (ve = new xm(
          ve,
          e,
          null,
          n,
          B
        ), K.push({ event: ve, listeners: Re }), pe ? ve.data = pe : (pe = Nm(n), pe !== null && (ve.data = pe)))), (pe = Tx ? Ox(e, n) : Ax(e, n)) && (ve = Ii(j, "onBeforeInput"), 0 < ve.length && (Re = new xm(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          B
        ), K.push({
          event: Re,
          listeners: ve
        }), Re.data = pe)), T1(
          K,
          e,
          j,
          n,
          B
        );
      }
      gg(K, t);
    });
  }
  function dr(e, t, n) {
    return {
      instance: e,
      listener: t,
      currentTarget: n
    };
  }
  function Ii(e, t) {
    for (var n = t + "Capture", a = []; e !== null; ) {
      var o = e, i = o.stateNode;
      if (o = o.tag, o !== 5 && o !== 26 && o !== 27 || i === null || (o = Mo(e, n), o != null && a.unshift(
        dr(e, o, i)
      ), o = Mo(e, t), o != null && a.push(
        dr(e, o, i)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function z1(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function vg(e, t, n, a, o) {
    for (var i = t._reactName, f = []; n !== null && n !== a; ) {
      var v = n, C = v.alternate, j = v.stateNode;
      if (v = v.tag, C !== null && C === a) break;
      v !== 5 && v !== 26 && v !== 27 || j === null || (C = j, o ? (j = Mo(n, i), j != null && f.unshift(
        dr(n, j, C)
      )) : o || (j = Mo(n, i), j != null && f.push(
        dr(n, j, C)
      ))), n = n.return;
    }
    f.length !== 0 && e.push({ event: t, listeners: f });
  }
  var j1 = /\r\n?/g, M1 = /\u0000|\uFFFD/g;
  function yg(e) {
    return (typeof e == "string" ? e : "" + e).replace(j1, `
`).replace(M1, "");
  }
  function bg(e, t) {
    return t = yg(t), yg(e) === t;
  }
  function Ye(e, t, n, a, o, i) {
    switch (n) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || Al(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && Al(e, "" + a);
        else return;
        break;
      case "className":
        Gr(e, "class", a);
        break;
      case "tabIndex":
        Gr(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Gr(e, n, a);
        break;
      case "style":
        hm(e, a, i);
        return;
      case "data":
        if (t !== "object") {
          Gr(e, "data", a);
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
        a = Xr(a), e.setAttribute(n, a);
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
          typeof i == "function" && (n === "formAction" ? (t !== "input" && Ye(e, t, "name", o.name, o, null), Ye(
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
        a = Xr(a), e.setAttribute(n, a);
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
            throw Error(c(61));
          if (n = a.__html, n != null) {
            if (o.children != null) throw Error(c(60));
            i?.__html !== n && (e.innerHTML = n);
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
        n = Xr(a), e.setAttributeNS(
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
        Te("beforetoggle", e), Te("toggle", e), qr(e, "popover", a);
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
        qr(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = $b.get(n) || n, qr(e, n, a);
        else return;
    }
    De = !0;
  }
  function cf(e, t, n, a, o, i) {
    switch (n) {
      case "style":
        hm(e, a, i);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(c(61));
          if (n = a.__html, n != null) {
            if (o.children != null) throw Error(c(60));
            i?.__html !== n && (e.innerHTML = n);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Al(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Al(e, "" + a);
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
        if (!lm.hasOwnProperty(n))
          e: {
            if (n[0] === "o" && n[1] === "n" && (o = n.endsWith("Capture"), i = n.slice(2, o ? n.length - 7 : void 0), t = e[Mt] || null, t = t != null ? t[n] : null, typeof t == "function" && e.removeEventListener(i, t, o), typeof a == "function")) {
              typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(i, a, o);
              break e;
            }
            De = !0, n in e ? e[n] = a : a === !0 ? e.setAttribute(n, "") : qr(e, n, a);
          }
        return;
    }
    De = !0;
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
        var a = !1, o = !1, i;
        for (i in n)
          if (n.hasOwnProperty(i)) {
            var f = n[i];
            if (f != null)
              switch (i) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  o = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(c(137, t));
                default:
                  Ye(e, t, i, f, n, null);
              }
          }
        o && Ye(e, t, "srcSet", n.srcSet, n, null), a && Ye(e, t, "src", n.src, n, null);
        return;
      case "input":
        Te("invalid", e);
        var v = i = f = o = null, C = null, j = null;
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
                  i = B;
                  break;
                case "defaultValue":
                  v = B;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (B != null)
                    throw Error(c(137, t));
                  break;
                default:
                  Ye(e, t, a, B, n, null);
              }
          }
        um(
          e,
          i,
          v,
          C,
          j,
          f,
          o,
          !1
        );
        return;
      case "select":
        Te("invalid", e), a = f = i = null;
        for (o in n)
          if (n.hasOwnProperty(o) && (v = n[o], v != null))
            switch (o) {
              case "value":
                i = v;
                break;
              case "defaultValue":
                f = v;
                break;
              case "multiple":
                a = v;
              default:
                Ye(e, t, o, v, n, null);
            }
        t = i, n = f, e.multiple = !!a, t != null ? Ol(e, !!a, t, !1) : n != null && Ol(e, !!a, n, !0);
        return;
      case "textarea":
        Te("invalid", e), i = o = a = null;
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
                i = v;
                break;
              case "dangerouslySetInnerHTML":
                if (v != null) throw Error(c(91));
                break;
              default:
                Ye(e, t, f, v, n, null);
            }
        dm(e, a, o, i);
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
        for (a = 0; a < fr.length; a++)
          Te(fr[a], e);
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
                throw Error(c(137, t));
              default:
                Ye(e, t, j, a, n, null);
            }
        return;
      default:
        if (uc(t)) {
          for (B in n)
            n.hasOwnProperty(B) && (a = n[B], a !== void 0 && cf(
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
  var D1 = {};
  function k1(e, t, n, a) {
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
        var o = null, i = null, f = null, v = null, C = null, j = null, B = null;
        for (U in n) {
          var K = n[U];
          if (n.hasOwnProperty(U) && K != null)
            switch (U) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                C = K;
              default:
                a.hasOwnProperty(U) || Ye(e, t, U, null, a, K);
            }
        }
        for (var R in a) {
          var U = a[R];
          if (K = n[R], a.hasOwnProperty(R) && (U != null || K != null))
            switch (R) {
              case "type":
                U !== K && (De = !0), i = U;
                break;
              case "name":
                U !== K && (De = !0), o = U;
                break;
              case "checked":
                U !== K && (De = !0), j = U;
                break;
              case "defaultChecked":
                U !== K && (De = !0), B = U;
                break;
              case "value":
                U !== K && (De = !0), f = U;
                break;
              case "defaultValue":
                U !== K && (De = !0), v = U;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (U != null)
                  throw Error(c(137, t));
                break;
              default:
                U !== K && Ye(
                  e,
                  t,
                  R,
                  U,
                  a,
                  K
                );
            }
        }
        sc(
          e,
          f,
          v,
          C,
          j,
          B,
          i,
          o
        );
        return;
      case "select":
        U = f = v = R = null;
        for (i in n)
          if (C = n[i], n.hasOwnProperty(i) && C != null)
            switch (i) {
              case "value":
                break;
              case "multiple":
                U = C;
              default:
                a.hasOwnProperty(i) || Ye(
                  e,
                  t,
                  i,
                  null,
                  a,
                  C
                );
            }
        for (o in a)
          if (i = a[o], C = n[o], a.hasOwnProperty(o) && (i != null || C != null))
            switch (o) {
              case "value":
                i !== C && (De = !0), R = i;
                break;
              case "defaultValue":
                i !== C && (De = !0), v = i;
                break;
              case "multiple":
                i !== C && (De = !0), f = i;
              default:
                i !== C && Ye(
                  e,
                  t,
                  o,
                  i,
                  a,
                  C
                );
            }
        t = v, n = f, a = U, R != null ? Ol(e, !!n, R, !1) : !!a != !!n && (t != null ? Ol(e, !!n, t, !0) : Ol(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        U = R = null;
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
          if (o = a[f], i = n[f], a.hasOwnProperty(f) && (o != null || i != null))
            switch (f) {
              case "value":
                o !== i && (De = !0), R = o;
                break;
              case "defaultValue":
                o !== i && (De = !0), U = o;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (o != null) throw Error(c(91));
                break;
              default:
                o !== i && Ye(e, t, f, o, a, i);
            }
        fm(e, R, U);
        return;
      case "option":
        for (var le in n)
          if (R = n[le], n.hasOwnProperty(le) && R != null && !a.hasOwnProperty(le))
            switch (le) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Ye(
                  e,
                  t,
                  le,
                  null,
                  a,
                  R
                );
            }
        for (C in a)
          if (R = a[C], U = n[C], a.hasOwnProperty(C) && R !== U && (R != null || U != null))
            switch (C) {
              case "selected":
                R !== U && (De = !0), e.selected = R && typeof R != "function" && typeof R != "symbol";
                break;
              default:
                Ye(
                  e,
                  t,
                  C,
                  R,
                  a,
                  U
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
          if (R = a[j], U = n[j], a.hasOwnProperty(j) && R !== U && (R != null || U != null))
            switch (j) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (R != null)
                  throw Error(c(137, t));
                break;
              default:
                Ye(
                  e,
                  t,
                  j,
                  R,
                  a,
                  U
                );
            }
        return;
      default:
        if (uc(t)) {
          for (var Ce in n)
            R = n[Ce], n.hasOwnProperty(Ce) && R !== void 0 && !a.hasOwnProperty(Ce) && cf(
              e,
              t,
              Ce,
              void 0,
              a,
              R
            );
          for (B in a)
            R = a[B], U = n[B], !a.hasOwnProperty(B) || R === U || R === void 0 && U === void 0 || cf(
              e,
              t,
              B,
              R,
              a,
              U
            );
          return;
        }
    }
    for (var z in n)
      R = n[z], n.hasOwnProperty(z) && R != null && !a.hasOwnProperty(z) && Ye(e, t, z, null, a, R);
    for (K in a)
      R = a[K], U = n[K], !a.hasOwnProperty(K) || R === U || R == null && U == null || Ye(e, t, K, R, a, U);
  }
  function xg(e) {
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
  function U1() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), a = 0; a < n.length; a++) {
        var o = n[a], i = o.transferSize, f = o.initiatorType, v = o.duration;
        if (i && v && xg(f)) {
          for (f = 0, v = o.responseEnd, a += 1; a < n.length; a++) {
            var C = n[a], j = C.startTime;
            if (j > v) break;
            var B = C.transferSize, K = C.initiatorType;
            B && xg(K) && (C = C.responseEnd, f += B * (C < v ? 1 : (v - j) / (C - j)));
          }
          if (--a, t += 8 * (i + f) / (o.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var uf = null, ff = null;
  function mr(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function wg(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Sg(e, t) {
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
  function Cg(e, t, n, a) {
    return n = mr(
      n
    ).createElement(e), n[vt] = a, n[Mt] = t, St(n, e, t), dt(n), n;
  }
  function df(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var mf = null;
  function H1() {
    var e = window.event;
    return e && e.type === "popstate" ? e === mf ? !1 : (mf = e, !0) : (mf = null, !1);
  }
  var hf = typeof setTimeout == "function" ? setTimeout : void 0, L1 = typeof clearTimeout == "function" ? clearTimeout : void 0, _g = typeof Promise == "function" ? Promise : void 0, Eg = typeof requestAnimationFrame == "function" ? requestAnimationFrame : hf, B1 = typeof queueMicrotask == "function" ? queueMicrotask : typeof _g < "u" ? function(e) {
    return _g.resolve(null).then(e).catch(V1);
  } : hf;
  function V1(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Ra(e) {
    return e === "head";
  }
  function Ng(e, t) {
    var n = t, a = 0;
    do {
      var o = n.nextSibling;
      if (e.removeChild(n), o && o.nodeType === 8)
        if (n = o.data, n === "/$" || n === "/&") {
          if (a === 0) {
            e.removeChild(o), mo(t);
            return;
          }
          a--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          a++;
        else if (n === "html")
          Sf(
            e.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = e.ownerDocument.head, Sf(n);
          for (var i = n.firstChild; i; ) {
            var f = i.nextSibling, v = i.nodeName;
            i[zo] || v === "SCRIPT" || v === "STYLE" || v === "LINK" && i.rel.toLowerCase() === "stylesheet" || n.removeChild(i), i = f;
          }
        } else
          n === "body" && Sf(e.ownerDocument.body);
      n = o;
    } while (n);
    mo(t);
  }
  function Tg(e, t) {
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
  function Og(e, t, n) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var a = 1;
      else
        for (var o = a = 0; o < t.length; o++) {
          var i = t[o];
          0 < i.width && 0 < i.height && a++;
        }
      a === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
    }
  }
  function Ag(e, t) {
    e = e.style, t = t.style;
    var n = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n != null ? e.margin = n : (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function Y1(e, t, n) {
    return n = n.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
    };
  }
  function gf(e) {
    var t = e.getBoundingClientRect(), n = getComputedStyle(e);
    return Y1(t, n, e);
  }
  function q1(e) {
    return e.documentElement.clientHeight;
  }
  function G1(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function X1(e, t, n, a, o, i, f, v, C) {
    var j = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var B = j.startViewTransition({
        update: function() {
          var R = j.defaultView, U = R.navigation && R.navigation.transition, le = j.fonts.status;
          a();
          var de = [];
          if (le === "loaded" && (q1(j), j.fonts.status === "loading" && de.push(j.fonts.ready)), le = de.length, e !== null)
            for (var Ce = e.suspenseyImages, z = 0, T = 0; T < Ce.length; T++) {
              var k = Ce[T];
              if (!k.complete) {
                var Z = k.getBoundingClientRect();
                if (0 < Z.bottom && 0 < Z.right && Z.top < R.innerHeight && Z.left < R.innerWidth) {
                  if (z += Ig(k), z > Wi) {
                    de.length = le;
                    break;
                  }
                  k = new Promise(
                    G1.bind(k)
                  ), de.push(k);
                }
              }
            }
          if (0 < de.length)
            return R = Promise.race([
              Promise.all(de),
              new Promise(function(ce) {
                return setTimeout(ce, 500);
              })
            ]).then(o, o), (U ? Promise.allSettled([U.finished, R]) : R).then(i, i);
          if (o(), U)
            return U.finished.then(
              i,
              i
            );
          i();
        },
        types: n
      });
      j.__reactViewTransition = B;
      var K = [];
      return B.ready.then(
        function() {
          for (var R = j.documentElement.getAnimations({
            subtree: !0
          }), U = 0; U < R.length; U++) {
            var le = R[U], de = le.effect, Ce = de.pseudoElement;
            if (Ce != null && Ce.startsWith("::view-transition")) {
              K.push(le), le = de.getKeyframes();
              for (var z = Ce = void 0, T = !0, k = 0; k < le.length; k++) {
                var Z = le[k], ce = Z.width;
                if (Ce === void 0) Ce = ce;
                else if (Ce !== ce) {
                  T = !1;
                  break;
                }
                if (ce = Z.height, z === void 0) z = ce;
                else if (z !== ce) {
                  T = !1;
                  break;
                }
                delete Z.width, delete Z.height, Z.transform === "none" && delete Z.transform;
              }
              T && Ce !== void 0 && z !== void 0 && (de.setKeyframes(le), T = getComputedStyle(
                de.target,
                de.pseudoElement
              ), T.width !== Ce || T.height !== z) && (T = le[0], T.width = Ce, T.height = z, T = le[le.length - 1], T.width = Ce, T.height = z, de.setKeyframes(le));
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
  function ml(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  ml.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : G({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, ml.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), a = [], o = 0; o < n.length; o++) {
      var i = n[o].effect;
      i !== null && i.target === e && i.pseudoElement === t && a.push(n[o]);
    }
    return a;
  }, ml.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Rg(e) {
    return {
      name: e,
      group: new ml("group", e),
      imagePair: new ml("image-pair", e),
      old: new ml("old", e),
      new: new ml("new", e)
    };
  }
  function It(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  It.prototype.addEventListener = function(e, t, n) {
    var a = null, o = null;
    if (!(n != null && typeof n != "boolean" && (a = n.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var i = this._eventListeners;
      if (jg(i, e, t, n) === -1) {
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
        ), a.addEventListener("abort", o, { once: !0 }), o = a.removeEventListener.bind(a, "abort", o)), a = ro(n), i.push({
          type: e,
          listener: t,
          optionsOrUseCapture: n,
          attachedListener: v,
          cleanup: o
        }), g(
          this._fragmentFiber.child,
          !1,
          Q1,
          e,
          v,
          a
        );
      }
      this._eventListeners = i;
    }
  };
  function Q1(e, t, n, a) {
    return E(e).addEventListener(
      t,
      n,
      a
    ), !1;
  }
  It.prototype.removeEventListener = function(e, t, n) {
    var a = this._eventListeners;
    if (a !== null && (t = jg(
      a,
      e,
      t,
      n
    ), t !== -1)) {
      var o = a[t];
      n = o.attachedListener;
      var i = o.cleanup;
      o = ro(o.optionsOrUseCapture), g(
        this._fragmentFiber.child,
        !1,
        Z1,
        e,
        n,
        o
      ), a.splice(t, 1), i !== null && i();
    }
  };
  function Z1(e, t, n, a) {
    return E(e).removeEventListener(
      t,
      n,
      a
    ), !1;
  }
  function ro(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function zg(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function jg(e, t, n, a) {
    if (e.length === 0) return -1;
    a = zg(a);
    for (var o = 0; o < e.length; o++) {
      var i = e[o];
      if (i.type === t && i.listener === n && zg(i.optionsOrUseCapture) === a)
        return o;
    }
    return -1;
  }
  It.prototype.dispatchEvent = function(e) {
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
          var i = n[o];
          a.addEventListener(
            i.type,
            i.attachedListener,
            ro(i.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), e = a.dispatchEvent(e), n)
        for (o = 0; o < n.length; o++)
          i = n[o], a.removeEventListener(
            i.type,
            i.attachedListener,
            ro(i.optionsOrUseCapture)
          );
      return t.removeChild(a), e;
    }
    return t.dispatchEvent(e);
  }, It.prototype.focus = function(e) {
    g(
      this._fragmentFiber.child,
      !0,
      Mg,
      e,
      void 0,
      void 0
    );
  };
  function Mg(e, t) {
    return e.tag === 6 ? !1 : (e = E(e), lw(e, t));
  }
  It.prototype.focusLast = function(e) {
    var t = [];
    g(
      this._fragmentFiber.child,
      !0,
      pf,
      t,
      void 0,
      void 0
    );
    for (var n = t.length - 1; 0 <= n && !Mg(t[n], e); n--) ;
  };
  function pf(e, t) {
    return t.push(e), !1;
  }
  It.prototype.blur = function() {
    var e = S(
      this._fragmentFiber
    );
    e !== null && (e = E(e), e = mr(e).activeElement, e !== null && g(
      this._fragmentFiber.child,
      !1,
      K1,
      e,
      void 0,
      void 0
    ));
  };
  function K1(e, t) {
    return e.tag === 6 ? !1 : (e = E(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  It.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), g(
      this._fragmentFiber.child,
      !1,
      P1,
      e,
      void 0,
      void 0
    );
  };
  function P1(e, t) {
    return e.tag === 6 || (e = E(e), t.observe(e)), !1;
  }
  It.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), g(
        this._fragmentFiber.child,
        !1,
        J1,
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
  function J1(e, t) {
    return e.tag === 6 || (e = E(e), t.unobserve(e)), !1;
  }
  var gn = [], vf = !1;
  function I1(e, t, n) {
    gn.push({
      fragmentInstance: e,
      observer: t,
      instance: n
    }), vf || (vf = !0, ow(function() {
      vf = !1;
      var a = gn;
      gn = [];
      for (var o = 0; o < a.length; o++) {
        var i = a[o];
        i.observer.unobserve(i.instance);
      }
    }));
  }
  It.prototype.getClientRects = function() {
    var e = [];
    return g(
      this._fragmentFiber.child,
      !1,
      F1,
      e,
      void 0,
      void 0
    ), e;
  };
  function F1(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var n = e.ownerDocument.createRange();
      n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
    } else
      e = E(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  It.prototype.getRootNode = function(e) {
    var t = S(
      this._fragmentFiber
    );
    return t === null ? this : E(t).getRootNode(e);
  }, It.prototype.compareDocumentPosition = function(e) {
    var t = S(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    g(
      this._fragmentFiber.child,
      !1,
      pf,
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
      return n === e ? o = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = N(t)[1], n === null ? o = Node.DOCUMENT_POSITION_PRECEDING : (e = E(n).compareDocumentPosition(
        e
      ), o = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), o |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = E(n[0]), o = E(n[n.length - 1]);
    var i = _(this._fragmentFiber) ? t.parentElement : a;
    if (i == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = i.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, i = i.compareDocumentPosition(o) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var f = t.compareDocumentPosition(e), v = o.compareDocumentPosition(e), C = f & Node.DOCUMENT_POSITION_CONTAINED_BY || v & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return v = a && i && f & Node.DOCUMENT_POSITION_FOLLOWING && v & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === e || i && o === e || C || v ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === e || !i && o === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : f, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || $1(
      t,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function $1(e, t, n, a, o) {
    var i = Za(o);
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
        return i = o.ownerDocument, o === i || o === i.documentElement || o === i.body;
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
      P
    ), t === null ? t = !1 : (g(
      t,
      !0,
      H,
      i,
      n
    ), i = M, M = null, t = i !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!i) && !(t = i === a) && (t = q(
      a,
      i,
      P
    ), t === null ? t = !1 : (g(
      t,
      !0,
      L,
      i,
      a
    ), i = M, Y = M = null, t = i !== null)), t) : !1;
  }
  function Dg(e, t) {
    var n = e.ownerDocument.createRange();
    n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  It.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(c(566));
    var t = [];
    g(
      this._fragmentFiber.child,
      !1,
      pf,
      t,
      void 0,
      void 0
    );
    var n = e !== !1;
    if (t.length === 0) {
      var a = N(
        this._fragmentFiber
      );
      if (a = n ? a[1] || a[0] || S(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = E(a), Dg(e, n);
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
      o.tag === 6 ? (o = E(o), Dg(o, n)) : E(o).scrollIntoView(e), a += n ? -1 : 1;
    }
  };
  function W1(e, t) {
    return e = E(e), kg(e, t), !1;
  }
  function kg(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function Ug(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var o = n[a];
        e.addEventListener(
          o.type,
          o.attachedListener,
          ro(o.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(i) {
      for (var f = 0, v = 0; v < gn.length; v++) {
        var C = gn[v];
        (C.fragmentInstance !== t || C.observer !== i || C.instance !== e) && (gn[f++] = C);
      }
      gn.length = f, i.observe(e);
    }), kg(e, t));
  }
  function ew(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var o = n[a];
        e.removeEventListener(
          o.type,
          o.attachedListener,
          ro(o.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(i) {
      typeof i.rootMargin == "string" ? I1(
        t,
        i,
        e
      ) : i.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function yf(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var n = t;
      switch (t = t.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          yf(n), Yr(n);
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
  function tw(e, t, n, a) {
    for (; e.nodeType === 1; ) {
      var o = n;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[zo])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (i = e.getAttribute("rel"), i === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (i !== o.rel || e.getAttribute("href") !== (o.href == null || o.href === "" ? null : o.href) || e.getAttribute("crossorigin") !== (o.crossOrigin == null ? null : o.crossOrigin) || e.getAttribute("title") !== (o.title == null ? null : o.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (i = e.getAttribute("src"), (i !== (o.src == null ? null : o.src) || e.getAttribute("type") !== (o.type == null ? null : o.type) || e.getAttribute("crossorigin") !== (o.crossOrigin == null ? null : o.crossOrigin)) && i && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var i = o.name == null ? null : "" + o.name;
        if (o.type === "hidden" && e.getAttribute("name") === i)
          return e;
      } else return e;
      if (e = rn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function nw(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = rn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Hg(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = rn(e.nextSibling), e === null)) return null;
    return e;
  }
  function bf(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function xf(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function aw(e, t) {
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
  var wf = null;
  function Lg(e) {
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
  function Bg(e) {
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
  function lw(e, t) {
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
  function ow(e) {
    Eg(function() {
      Eg(function(t) {
        return e(t);
      });
    });
  }
  function Vg(e, t, n) {
    switch (t = mr(n), e) {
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
  function Yg(e, t, n) {
    for (var a in n) {
      var o = n[a];
      n.hasOwnProperty(a) && o != null && Ye(e, t, a, null, D1, o);
    }
    n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === yn && (e.onclick = null), Yr(e);
  }
  function Sf(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Yr(e);
  }
  var sn = /* @__PURE__ */ new Map(), qg = /* @__PURE__ */ new Set();
  function hr(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var In = ie.d;
  ie.d = {
    f: rw,
    r: iw,
    D: sw,
    C: cw,
    L: uw,
    m: fw,
    X: mw,
    S: dw,
    M: hw
  };
  function rw() {
    var e = In.f(), t = Xi();
    return e || t;
  }
  function iw(e) {
    var t = El(e);
    t !== null && t.tag === 5 && t.type === "form" ? Xh(t) : In.r(e);
  }
  var io = typeof document > "u" ? null : document;
  function Gg(e, t, n) {
    var a = io;
    if (a && typeof t == "string" && t) {
      var o = Wt(t);
      o = 'link[rel="' + e + '"][href="' + o + '"]', typeof n == "string" && (o += '[crossorigin="' + n + '"]'), qg.has(o) || (qg.add(o), e = { rel: e, crossOrigin: n, href: t }, a.querySelector(o) === null && (t = a.createElement("link"), St(t, "link", e), dt(t), a.head.appendChild(t)));
    }
  }
  function sw(e) {
    In.D(e), Gg("dns-prefetch", e, null);
  }
  function cw(e, t) {
    In.C(e, t), Gg("preconnect", e, t);
  }
  function uw(e, t, n) {
    In.L(e, t, n);
    var a = io;
    if (a && e && t) {
      var o = 'link[rel="preload"][as="' + Wt(t) + '"]';
      t === "image" && n && n.imageSrcSet ? (o += '[imagesrcset="' + Wt(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (o += '[imagesizes="' + Wt(
        n.imageSizes
      ) + '"]')) : o += '[href="' + Wt(e) + '"]';
      var i = o;
      switch (t) {
        case "style":
          i = so(e);
          break;
        case "script":
          i = co(e);
      }
      if (!(sn.has(i) || (e = G(
        {
          rel: "preload",
          href: t === "image" && n && n.imageSrcSet ? void 0 : e,
          as: t
        },
        n
      ), sn.set(i, e), a.querySelector(o) !== null || t === "style" && a.querySelector(gr(i)) || t === "script" && a.querySelector(pr(i))))) {
        var f = a.createElement("link");
        St(f, "link", e), t === "style" && (f[Vr] = !0, f.onload = f.onerror = function() {
          nm(f);
        }), dt(f), a.head.appendChild(f);
      }
    }
  }
  function fw(e, t) {
    In.m(e, t);
    var n = io;
    if (n && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", o = 'link[rel="modulepreload"][as="' + Wt(a) + '"][href="' + Wt(e) + '"]', i = o;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = co(e);
      }
      if (!sn.has(i) && (e = G({ rel: "modulepreload", href: e }, t), sn.set(i, e), n.querySelector(o) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(pr(i)))
              return;
        }
        a = n.createElement("link"), St(a, "link", e), dt(a), n.head.appendChild(a);
      }
    }
  }
  function dw(e, t, n) {
    In.S(e, t, n);
    var a = io;
    if (a && e) {
      var o = Nl(a).hoistableStyles, i = so(e);
      t = t || "default";
      var f = o.get(i);
      if (!f) {
        var v = { loading: 0, preload: null };
        if (f = a.querySelector(
          gr(i)
        ))
          v.loading = 5;
        else {
          e = G(
            { rel: "stylesheet", href: e, "data-precedence": t },
            n
          ), (n = sn.get(i)) && Cf(e, n);
          var C = f = a.createElement("link");
          dt(C), St(C, "link", e), C._p = new Promise(function(j, B) {
            C.onload = j, C.onerror = B;
          }), C.addEventListener("load", function() {
            v.loading |= 1;
          }), C.addEventListener("error", function() {
            v.loading |= 2;
          }), v.loading |= 4, Fi(f, t, a);
        }
        f = {
          type: "stylesheet",
          instance: f,
          count: 1,
          state: v
        }, o.set(i, f);
      }
    }
  }
  function mw(e, t) {
    In.X(e, t);
    var n = io;
    if (n && e) {
      var a = Nl(n).hoistableScripts, o = co(e), i = a.get(o);
      i || (i = n.querySelector(pr(o)), i || (e = G({ src: e, async: !0 }, t), (t = sn.get(o)) && _f(e, t), i = n.createElement("script"), dt(i), St(i, "link", e), n.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(o, i));
    }
  }
  function hw(e, t) {
    In.M(e, t);
    var n = io;
    if (n && e) {
      var a = Nl(n).hoistableScripts, o = co(e), i = a.get(o);
      i || (i = n.querySelector(pr(o)), i || (e = G({ src: e, async: !0, type: "module" }, t), (t = sn.get(o)) && _f(e, t), i = n.createElement("script"), dt(i), St(i, "link", e), n.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(o, i));
    }
  }
  function Xg(e, t, n, a) {
    var o = (o = ia.current) ? hr(o) : null;
    if (!o) throw Error(c(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = so(n.href), t = Nl(
          o
        ).hoistableStyles, a = t.get(n), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          e = so(n.href);
          var i = Nl(
            o
          ).hoistableStyles, f = i.get(e);
          if (f || (o = o.ownerDocument || o, f = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, i.set(e, f), (i = o.querySelector(
            gr(e)
          )) ? i._p || (f.instance = i, f.state.loading = 5) : (i = sn.get(e), i || (i = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, sn.set(e, i)), gw(
            o,
            e,
            i,
            f.state
          ))), t && a === null)
            throw Error(c(528, ""));
          return f;
        }
        if (t && a !== null)
          throw Error(c(529, ""));
        return null;
      case "script":
        return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = co(n), t = Nl(
          o
        ).hoistableScripts, a = t.get(n), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(c(444, e));
    }
  }
  function so(e) {
    return 'href="' + Wt(e) + '"';
  }
  function gr(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Qg(e) {
    return G({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function gw(e, t, n, a) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[Vr] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[Vr] = !0, t.onload = t.onerror = nm.bind(null, t), St(t, "link", n), dt(t), e.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function co(e) {
    return '[src="' + Wt(e) + '"]';
  }
  function pr(e) {
    return "script[async]" + e;
  }
  function Zg(e, t, n) {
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
          ), dt(a), St(a, "style", o), Fi(a, n.precedence, e), t.instance = a;
        case "stylesheet":
          o = so(n.href);
          var i = e.querySelector(
            gr(o)
          );
          if (i)
            return t.state.loading |= 4, t.instance = i, dt(i), i;
          a = Qg(n), (o = sn.get(o)) && Cf(a, o), i = (e.ownerDocument || e).createElement("link"), dt(i);
          var f = i;
          return f._p = new Promise(function(v, C) {
            f.onload = v, f.onerror = C;
          }), St(i, "link", a), t.state.loading |= 4, Fi(i, n.precedence, e), t.instance = i;
        case "script":
          return i = co(n.src), (o = e.querySelector(
            pr(i)
          )) ? (t.instance = o, dt(o), o) : (a = n, (o = sn.get(i)) && (a = G({}, n), _f(a, o)), e = e.ownerDocument || e, o = e.createElement("script"), dt(o), St(o, "link", a), e.head.appendChild(o), t.instance = o);
        case "void":
          return null;
        default:
          throw Error(c(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Fi(a, n.precedence, e));
    return t.instance;
  }
  function Fi(e, t, n) {
    for (var a = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), o = a.length ? a[a.length - 1] : null, i = o, f = 0; f < a.length; f++) {
      var v = a[f];
      if (v.dataset.precedence === t) i = v;
      else if (i !== o) break;
    }
    i ? i.parentNode.insertBefore(e, i.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
  }
  function Cf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function _f(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var $i = null;
  function Kg(e, t, n) {
    if ($i === null) {
      var a = /* @__PURE__ */ new Map(), o = $i = /* @__PURE__ */ new Map();
      o.set(n, a);
    } else
      o = $i, a = o.get(n), a || (a = /* @__PURE__ */ new Map(), o.set(n, a));
    if (a.has(e)) return a;
    for (a.set(e, null), n = n.getElementsByTagName(e), o = 0; o < n.length; o++) {
      var i = n[o];
      if (!(i[zo] || i[vt] || e === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
        var f = i.getAttribute(t) || "";
        f = e + f;
        var v = a.get(f);
        v ? v.push(i) : a.set(f, [i]);
      }
    }
    return a;
  }
  function Ef(e, t, n) {
    e = e.ownerDocument || e, e.head.insertBefore(
      n,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function pw(e, t, n) {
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
  function Pg(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Jg(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Ig(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Fg(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Ig(t), e.suspenseyImages.push(t)), e = bw.bind(e), t.decode().then(e, e));
  }
  function vw(e, t, n, a) {
    if (n.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var o = so(a.href), i = t.querySelector(
          gr(o)
        );
        if (i) {
          t = i._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = vr.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = i, dt(i);
          return;
        }
        i = t.ownerDocument || t, a = Qg(a), (o = sn.get(o)) && Cf(a, o), i = i.createElement("link"), dt(i);
        var f = i;
        f._p = new Promise(function(v, C) {
          f.onload = v, f.onerror = C;
        }), St(i, "link", a), n.instance = i;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = vr.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
    }
  }
  var Wi = 0;
  function yw(e, t) {
    return e.stylesheets && e.count === 0 && ts(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var a = setTimeout(function() {
        if (e.stylesheets && ts(e, e.stylesheets), e.unsuspend) {
          var i = e.unsuspend;
          e.unsuspend = null, i();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Wi === 0 && (Wi = 62500 * U1());
      var o = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && ts(e, e.stylesheets), e.unsuspend)) {
            var i = e.unsuspend;
            e.unsuspend = null, i();
          }
        },
        (e.imgBytes > Wi ? 50 : 800) + t
      );
      return e.unsuspend = n, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(o);
      };
    } : null;
  }
  function $g(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) ts(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function vr() {
    this.count--, $g(this);
  }
  function bw() {
    this.imgCount--, $g(this);
  }
  var es = null;
  function ts(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, es = /* @__PURE__ */ new Map(), t.forEach(xw, e), es = null, vr.call(e));
  }
  function xw(e, t) {
    if (!(t.state.loading & 4)) {
      var n = es.get(e);
      if (n) var a = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), es.set(e, n);
        for (var o = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), i = 0; i < o.length; i++) {
          var f = o[i];
          (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") && (n.set(f.dataset.precedence, f), a = f);
        }
        a && n.set(null, a);
      }
      o = t.instance, f = o.getAttribute("data-precedence"), i = n.get(f) || a, i === a && n.set(null, o), n.set(f, o), this.count++, a = vr.bind(this), o.addEventListener("load", a), o.addEventListener("error", a), i ? i.parentNode.insertBefore(o, i.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(o, e.firstChild)), t.state.loading |= 4;
    }
  }
  var uo = {
    $$typeof: W,
    Provider: null,
    Consumer: null,
    _currentValue: ye,
    _currentValue2: ye,
    _threadCount: 0
  };
  function ww(e, t, n, a, o, i, f, v, C) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = lc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = lc(0), this.hiddenUpdates = lc(null), this.identifierPrefix = a, this.onUncaughtError = o, this.onCaughtError = i, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = C, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Wg(e, t, n, a, o, i, f, v, C, j, B, K) {
    return e = new ww(
      e,
      t,
      n,
      f,
      C,
      j,
      B,
      K,
      v
    ), t = 1, i === !0 && (t |= 24), i = Dt(3, null, null, t), e.current = i, i.stateNode = e, t = Bc(), t.refCount++, e.pooledCache = t, t.refCount++, i.memoizedState = {
      element: a,
      isDehydrated: n,
      cache: t
    }, Gc(i), e;
  }
  function ep(e) {
    return e ? (e = Ul, e) : Ul;
  }
  function tp(e, t, n, a, o, i) {
    o = ep(o), a.context === null ? a.context = o : a.pendingContext = o, a = ya(t), a.payload = { element: n }, i = i === void 0 ? null : i, i !== null && (a.callback = i), n = ba(e, a, t), n !== null && (Lt(n, e, t), Po(n, e, t));
  }
  function np(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Nf(e, t) {
    np(e, t), (e = e.alternate) && np(e, t);
  }
  function ap(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Ia(e, 67108864);
      t !== null && Lt(t, e, 67108864), Nf(e, 67108864);
    }
  }
  function lp(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Jt();
      t = oc(t);
      var n = Ia(e, t);
      n !== null && Lt(n, e, t), Nf(e, t);
    }
  }
  var fo = !0;
  function Sw(e, t, n, a) {
    var o = te.T;
    te.T = null;
    var i = ie.p;
    try {
      ie.p = 2, Tf(e, t, n, a);
    } finally {
      ie.p = i, te.T = o;
    }
  }
  function Cw(e, t, n, a) {
    var o = te.T;
    te.T = null;
    var i = ie.p;
    try {
      ie.p = 8, Tf(e, t, n, a);
    } finally {
      ie.p = i, te.T = o;
    }
  }
  function Tf(e, t, n, a) {
    if (fo) {
      var o = Of(a);
      if (o === null)
        sf(
          e,
          t,
          a,
          ns,
          n
        ), rp(e, a);
      else if (Ew(
        o,
        e,
        t,
        n,
        a
      ))
        a.stopPropagation();
      else if (rp(e, a), t & 4 && -1 < _w.indexOf(e)) {
        for (; o !== null; ) {
          var i = El(o);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var f = Qa(i.pendingLanes);
                  if (f !== 0) {
                    var v = i;
                    for (v.pendingLanes |= 2, v.entangledLanes |= 2; f; ) {
                      var C = 1 << 31 - qt(f);
                      v.entanglements[1] |= C, f &= ~C;
                    }
                    On(i), (Ue & 6) === 0 && (Yi = Vt() + 500, ur(0));
                  }
                }
                break;
              case 31:
              case 13:
                v = Ia(i, 2), v !== null && Lt(v, i, 2), Xi(), Nf(i, 2);
            }
          if (i = Of(a), i === null && sf(
            e,
            t,
            a,
            ns,
            n
          ), i === o) break;
          o = i;
        }
        o !== null && a.stopPropagation();
      } else
        sf(
          e,
          t,
          a,
          null,
          n
        );
    }
  }
  function Of(e) {
    return e = dc(e), Af(e);
  }
  var ns = null;
  function Af(e) {
    if (ns = null, e = Za(e), e !== null) {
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
    return ns = e, null;
  }
  function op(e) {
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
        switch (Ub()) {
          case Xd:
            return 2;
          case Qd:
            return 8;
          case kr:
          case Hb:
            return 32;
          case Zd:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Rf = !1, za = null, ja = null, Ma = null, yr = /* @__PURE__ */ new Map(), br = /* @__PURE__ */ new Map(), Da = [], _w = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function rp(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        za = null;
        break;
      case "dragenter":
      case "dragleave":
        ja = null;
        break;
      case "mouseover":
      case "mouseout":
        Ma = null;
        break;
      case "pointerover":
      case "pointerout":
        yr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        br.delete(t.pointerId);
    }
  }
  function xr(e, t, n, a, o, i) {
    return e === null || e.nativeEvent !== i ? (e = {
      blockedOn: t,
      domEventName: n,
      eventSystemFlags: a,
      nativeEvent: i,
      targetContainers: [o]
    }, t !== null && (t = El(t), t !== null && ap(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, o !== null && t.indexOf(o) === -1 && t.push(o), e);
  }
  function Ew(e, t, n, a, o) {
    switch (t) {
      case "focusin":
        return za = xr(
          za,
          e,
          t,
          n,
          a,
          o
        ), !0;
      case "dragenter":
        return ja = xr(
          ja,
          e,
          t,
          n,
          a,
          o
        ), !0;
      case "mouseover":
        return Ma = xr(
          Ma,
          e,
          t,
          n,
          a,
          o
        ), !0;
      case "pointerover":
        var i = o.pointerId;
        return yr.set(
          i,
          xr(
            yr.get(i) || null,
            e,
            t,
            n,
            a,
            o
          )
        ), !0;
      case "gotpointercapture":
        return i = o.pointerId, br.set(
          i,
          xr(
            br.get(i) || null,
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
  function ip(e) {
    var t = Za(e.target);
    if (t !== null) {
      var n = d(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = m(n), t !== null) {
            e.blockedOn = t, Wd(e.priority, function() {
              lp(n);
            });
            return;
          }
        } else if (t === 31) {
          if (t = p(n), t !== null) {
            e.blockedOn = t, Wd(e.priority, function() {
              lp(n);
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
  function as(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Of(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var a = new n.constructor(
          n.type,
          n
        );
        fc = a, n.target.dispatchEvent(a), fc = null;
      } else
        return t = El(n), t !== null && ap(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function sp(e, t, n) {
    as(e) && n.delete(t);
  }
  function Nw() {
    Rf = !1, za !== null && as(za) && (za = null), ja !== null && as(ja) && (ja = null), Ma !== null && as(Ma) && (Ma = null), yr.forEach(sp), br.forEach(sp);
  }
  function ls(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Rf || (Rf = !0, l.unstable_scheduleCallback(
      l.unstable_NormalPriority,
      Nw
    )));
  }
  var os = null;
  function cp(e) {
    os !== e && (os = e, l.unstable_scheduleCallback(
      l.unstable_NormalPriority,
      function() {
        os === e && (os = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t], a = e[t + 1], o = e[t + 2];
          if (typeof a != "function") {
            if (Af(a || n) === null)
              continue;
            break;
          }
          var i = El(n);
          i !== null && (e.splice(t, 3), t -= 3, uu(
            i,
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
  function mo(e) {
    function t(C) {
      return ls(C, e);
    }
    za !== null && ls(za, e), ja !== null && ls(ja, e), Ma !== null && ls(Ma, e), yr.forEach(t), br.forEach(t);
    for (var n = 0; n < Da.length; n++) {
      var a = Da[n];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < Da.length && (n = Da[0], n.blockedOn === null); )
      ip(n), n.blockedOn === null && Da.shift();
    if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
      for (a = 0; a < n.length; a += 3) {
        var o = n[a], i = n[a + 1], f = o[Mt] || null;
        if (typeof i == "function")
          f || cp(n);
        else if (f) {
          var v = null;
          if (i && i.hasAttribute("formAction")) {
            if (o = i, f = i[Mt] || null)
              v = f.formAction;
            else if (Af(o) !== null) continue;
          } else v = f.action;
          typeof v == "function" ? n[a + 1] = v : (n.splice(a, 3), a -= 3), cp(n);
        }
      }
  }
  function up() {
    function e(i) {
      i.canIntercept && i.info === "react-transition" && i.intercept({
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
        var i = navigation.currentEntry;
        i && i.url != null && navigation.navigate(i.url, {
          state: i.getState(),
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
  function zf(e) {
    this._internalRoot = e;
  }
  rs.prototype.render = zf.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(c(409));
    var n = t.current, a = Jt();
    tp(n, a, e, t, null, null);
  }, rs.prototype.unmount = zf.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      tp(e.current, 2, null, e, null, null), Xi(), t[_l] = null;
    }
  };
  function rs(e) {
    this._internalRoot = e;
  }
  rs.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = $d();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Da.length && t !== 0 && t < Da[n].priority; n++) ;
      Da.splice(n, 0, e), n === 0 && ip(e);
    }
  };
  var fp = r.version;
  if (fp !== "19.3.1")
    throw Error(
      c(
        527,
        fp,
        "19.3.1"
      )
    );
  ie.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(c(188)) : (e = Object.keys(e).join(","), Error(c(268, e)));
    return e = y(t), e = e !== null ? x(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var Tw = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: te,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var is = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!is.isDisabled && is.supportsFiber)
      try {
        Oo = is.inject(
          Tw
        ), Yt = is;
      } catch {
      }
  }
  return Sr.createRoot = function(e, t) {
    if (!u(e)) throw Error(c(299));
    var n = !1, a = "", o = e0, i = t0, f = n0;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (i = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError)), t = Wg(
      e,
      1,
      !1,
      null,
      null,
      n,
      a,
      null,
      o,
      i,
      f,
      up
    ), e[_l] = t.current, rf(e), new zf(t);
  }, Sr.hydrateRoot = function(e, t, n) {
    if (!u(e)) throw Error(c(299));
    var a = !1, o = "", i = e0, f = t0, v = n0, C = null;
    return n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onUncaughtError !== void 0 && (i = n.onUncaughtError), n.onCaughtError !== void 0 && (f = n.onCaughtError), n.onRecoverableError !== void 0 && (v = n.onRecoverableError), n.formState !== void 0 && (C = n.formState)), t = Wg(
      e,
      1,
      !0,
      t,
      n ?? null,
      a,
      o,
      C,
      i,
      f,
      v,
      up
    ), t.context = ep(null), n = t.current, a = Jt(), a = oc(a), o = ya(a), o.callback = null, ba(n, o, a), n = a, t.current.lanes = n, Ro(t, n), On(t), e[_l] = t.current, rf(e), new rs(t);
  }, Sr.version = "19.3.1", Sr;
}
var wp;
function Lw() {
  if (wp) return Mf.exports;
  wp = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (r) {
        console.error(r);
      }
  }
  return l(), Mf.exports = Hw(), Mf.exports;
}
var Bw = Lw(), w = pd();
const _r = /* @__PURE__ */ Rw(w), Co = /* @__PURE__ */ Aw({
  __proto__: null,
  default: _r
}, [w]), dv = w.createContext(null);
function mv() {
  return w.useContext(dv) ?? void 0;
}
const Vw = ({ container: l, children: r }) => /* @__PURE__ */ h.jsx(dv.Provider, { value: l, children: r });
class Yw extends w.Component {
  constructor() {
    super(...arguments), this.state = {
      hasError: !1,
      error: null
    }, this.handleRetry = () => {
      this.setState({ hasError: !1, error: null });
    };
  }
  static getDerivedStateFromError(r) {
    return { hasError: !0, error: r };
  }
  componentDidCatch(r, s) {
    console.error(
      `[OpenHVAC] React render exception caught in <${this.props.name || "HassComponent"}>:`,
      r,
      s
    );
  }
  render() {
    if (this.state.hasError) {
      const r = this.props.name || "OpenHVAC Component", s = this.state.error?.message || "An unexpected rendering error occurred.";
      return /* @__PURE__ */ h.jsxs("div", { className: "p-4 rounded-xl border border-rose-500/30 bg-rose-950/40 text-rose-200 text-xs font-sans space-y-3 m-2 select-none", children: [
        /* @__PURE__ */ h.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ h.jsxs("div", { className: "flex items-center gap-2 font-semibold text-rose-400", children: [
            /* @__PURE__ */ h.jsx("span", { className: "text-sm", children: "⚠️" }),
            /* @__PURE__ */ h.jsxs("span", { children: [
              r,
              " Render Failure"
            ] })
          ] }),
          /* @__PURE__ */ h.jsx(
            "button",
            {
              onClick: this.handleRetry,
              className: "px-2.5 py-1 text-[11px] font-medium rounded-md bg-rose-500/20 hover:bg-rose-500/30 active:bg-rose-500/40 text-rose-300 border border-rose-500/30 transition-colors",
              children: "Retry Render"
            }
          )
        ] }),
        /* @__PURE__ */ h.jsx("p", { className: "font-mono text-[11px] text-rose-300/80 bg-rose-950/60 p-2 rounded border border-rose-900/50 break-all", children: s }),
        /* @__PURE__ */ h.jsx("p", { className: "text-[10px] text-rose-400/60", children: "The rest of your Home Assistant dashboard remains active. If this error persists, inspect your browser console logs for the full trace." })
      ] });
    }
    return this.props.children;
  }
}
function qw(l) {
  const r = new CSSStyleSheet();
  try {
    r.replaceSync(l);
  } catch (s) {
    console.warn("[HassBridge] Failed to construct CSSStyleSheet synchronously:", s);
  }
  return r;
}
function Gw(l, r, s) {
  if ("adoptedStyleSheets" in l && Array.isArray(l.adoptedStyleSheets))
    l.adoptedStyleSheets = [...l.adoptedStyleSheets, r];
  else {
    const c = document.createElement("style");
    c.textContent = s, l.appendChild(c);
  }
}
function hv(l) {
  const { component: r, styles: s, onHassChange: c, cardSize: u = 4, getStubConfig: d } = l, m = qw(s);
  class p extends HTMLElement {
    constructor() {
      super(), this._shadowRoot = this.attachShadow({ mode: "open" }), Gw(this._shadowRoot, m, s), this._appContainer = document.createElement("div"), this._appContainer.className = "ha-react-app-root w-full min-h-full dark", this._portalContainer = document.createElement("div"), this._portalContainer.className = "ha-react-portal-root dark", this._shadowRoot.appendChild(this._appContainer), this._shadowRoot.appendChild(this._portalContainer);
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
      this._hass = y, this._syncTheme(), c && c(y), this._render();
    }
    set narrow(y) {
      this._narrow = y, this._render();
    }
    set panel(y) {
      this._panel = y, this._render();
    }
    // --- Web Component Mount / Unmount ---
    connectedCallback() {
      this._root || (this._root = Bw.createRoot(this._appContainer)), this._syncTheme(), this._render();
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
      }, x = r.displayName || r.name || "OpenHVAC";
      this._root.render(
        /* @__PURE__ */ h.jsx(Yw, { name: x, children: /* @__PURE__ */ h.jsx(Vw, { container: this._portalContainer, children: /* @__PURE__ */ h.jsx(r, { ...y }) }) })
      );
    }
  }
  return p;
}
const Sp = (l) => {
  let r;
  const s = /* @__PURE__ */ new Set(), c = (y, x) => {
    const g = typeof y == "function" ? y(r) : y;
    if (!Object.is(g, r)) {
      const S = r;
      r = x ?? (typeof g != "object" || g === null) ? g : Object.assign({}, r, g), s.forEach((_) => _(r, S));
    }
  }, u = () => r, p = { setState: c, getState: u, getInitialState: () => b, subscribe: (y) => (s.add(y), () => s.delete(y)) }, b = r = l(c, u, p);
  return p;
}, Xw = ((l) => l ? Sp(l) : Sp), Qw = (l) => l;
function Zw(l, r = Qw) {
  const s = _r.useSyncExternalStore(
    l.subscribe,
    _r.useCallback(() => r(l.getState()), [l, r]),
    () => r(l.getInitialState())
  );
  return _r.useDebugValue(s), s;
}
const Cp = (l) => {
  const r = Xw(l), s = (c) => Zw(r, c);
  return Object.assign(s, r), s;
}, Kw = ((l) => l ? Cp(l) : Cp);
async function Fn(l, r) {
  if (!l?.connection) return null;
  try {
    return await l.connection.sendMessagePromise(r);
  } catch (s) {
    return console.error(`WebSocket RPC failed [${r.type}]:`, s), null;
  }
}
function ss(l, r, s) {
  const c = { ...r }, u = { ...s };
  for (const d of l)
    c[d.node_id] || (c[d.node_id] = d.brand), u[d.node_id] || (u[d.node_id] = d.latest_version || d.installed_version);
  return { brands: c, versions: u };
}
const Rt = Kw((l, r) => ({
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
  setHass: (s) => {
    l({ hass: s });
  },
  setSearchQuery: (s) => l({ searchQuery: s }),
  setFilterStatus: (s) => l({ filterStatus: s }),
  toggleAccordion: (s) => {
    const { expandedNodes: c, fleetNodes: u, probeNode: d } = r(), m = new Set(c);
    if (m.has(s))
      m.delete(s);
    else {
      m.add(s);
      const p = u.find((b) => b.node_id === s);
      p && d(p.entry_id);
    }
    l({ expandedNodes: m });
  },
  expandAll: () => {
    const { fleetNodes: s } = r();
    l({ expandedNodes: new Set(s.map((c) => c.node_id)) });
  },
  collapseAll: () => {
    l({ expandedNodes: /* @__PURE__ */ new Set() });
  },
  setActiveModal: (s, c = null) => {
    l({ activeModal: { type: s, node: c } });
  },
  setSelectedBrand: (s, c) => {
    l((u) => ({
      selectedBrands: { ...u.selectedBrands, [s]: c }
    }));
  },
  setSelectedVersion: (s, c) => {
    l((u) => ({
      selectedVersions: { ...u.selectedVersions, [s]: c }
    }));
  },
  subscribeFleet: async () => {
    const { hass: s, fetchFleet: c } = r();
    if (!s?.connection) return () => {
    };
    l({ isLoading: !0 });
    try {
      return await s.connection.subscribeMessage(
        (d) => {
          if (d && typeof d == "object" && "event" in d) {
            const y = d.event, x = d.data;
            if (y === "snapshot") {
              const g = x?.managed_nodes || d.managed_nodes || [], S = x?.unmanaged_candidates || d.unmanaged_candidates || [], _ = x?.summary || d.summary || null;
              l((N) => {
                const { brands: A, versions: E } = ss(
                  g,
                  N.selectedBrands,
                  N.selectedVersions
                );
                return {
                  fleetNodes: g,
                  unmanagedCandidates: S,
                  fleetSummary: _ || N.fleetSummary,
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
                const N = S.fleetNodes.some((M) => M.node_id === g.node_id) ? S.fleetNodes.map((M) => M.node_id === g.node_id ? g : M) : [...S.fleetNodes, g], { brands: A, versions: E } = ss(
                  N,
                  S.selectedBrands,
                  S.selectedVersions
                );
                return {
                  fleetNodes: N,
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
            const { brands: x, versions: g } = ss(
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
      return console.warn("WebSocket subscription fallback to polling:", u), await c(), () => {
      };
    }
  },
  fetchFleet: async (s = !1) => {
    const { hass: c } = r();
    s || l({ isLoading: !0 });
    const u = await Fn(c, {
      type: "linkerlabs/fleet/get_devices"
    });
    if (!u) {
      l({ isLoading: !1 });
      return;
    }
    const d = u.managed_nodes || [], m = u.unmanaged_candidates || [], p = u.summary || null;
    l((b) => {
      const { brands: y, versions: x } = ss(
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
  },
  refreshFleet: async () => {
    l({ isRefreshing: !0 }), await Fn(r().hass, { type: "linkerlabs/fleet/refresh" }), l({ isRefreshing: !1 });
  },
  probeNode: async (s) => {
    const c = { type: "linkerlabs/fleet/probe_node" };
    s && (c.entry_id = s), await Fn(r().hass, c);
  },
  flashNode: async (s) => {
    const { hass: c, selectedBrands: u, selectedVersions: d } = r();
    if (!c?.connection) return;
    const m = u[s.node_id] || s.brand, p = d[s.node_id] || s.latest_version;
    l((b) => ({
      submitting: { ...b.submitting, [s.node_id]: !0 },
      errors: { ...b.errors, [s.node_id]: "" }
    }));
    try {
      await c.connection.sendMessagePromise({
        type: "linkerlabs/fleet/flash_node",
        entry_id: s.entry_id,
        target_brand: m,
        target_version: p
      });
    } catch (b) {
      const y = b instanceof Error ? b.message : String(b);
      l((x) => ({
        errors: { ...x.errors, [s.node_id]: y }
      }));
    } finally {
      l((b) => ({
        submitting: { ...b.submitting, [s.node_id]: !1 }
      }));
    }
  },
  flashEntity: async (s, c, u) => {
    const { hass: d } = r();
    if (d) {
      l((m) => ({
        submitting: { ...m.submitting, [s]: !0 },
        errors: { ...m.errors, [s]: "" }
      }));
      try {
        await d.callService("linkerlabs", "flash_firmware", {
          entity_id: s,
          target_brand: c,
          target_version: u
        });
      } catch (m) {
        const p = m instanceof Error ? m.message : String(m);
        l((b) => ({
          errors: { ...b.errors, [s]: p }
        }));
      } finally {
        l((m) => ({
          submitting: { ...m.submitting, [s]: !1 }
        }));
      }
    }
  },
  restartNode: async (s) => (await Fn(r().hass, {
    type: "linkerlabs/fleet/restart_node",
    entry_id: s
  }))?.success ?? !1,
  rollbackNode: async (s) => (await Fn(r().hass, {
    type: "linkerlabs/fleet/rollback_node",
    entry_id: s
  }))?.success ?? !1,
  cancelFlash: async (s) => (await Fn(r().hass, {
    type: "linkerlabs/fleet/cancel_flash",
    entry_id: s
  }))?.success ?? !1,
  adoptCandidate: async (s) => (await Fn(r().hass, {
    type: "linkerlabs/fleet/adopt_node",
    candidate_id: s
  }))?.success ?? !1,
  batchFlash: async (s, c, u) => {
    const d = { type: "linkerlabs/fleet/batch_flash" };
    s && (d.target_version = s), c && (d.target_brand = c), u && u.length > 0 && (d.node_ids = u), await Fn(r().hass, d);
  },
  getReleaseNotes: async (s) => {
    const { hass: c, changelogCache: u } = r(), d = s || "latest";
    if (u[d])
      return u[d];
    const m = { type: "linkerlabs/fleet/get_release_notes" };
    s && (m.version = s);
    const p = await Fn(c, m);
    return p?.release_notes && l((b) => ({
      changelogCache: { ...b.changelogCache, [d]: p.release_notes }
    })), p?.release_notes ?? null;
  }
}));
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Pw = (l) => l.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), gv = (...l) => l.filter((r, s, c) => !!r && r.trim() !== "" && c.indexOf(r) === s).join(" ").trim();
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Jw = {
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
const Iw = w.forwardRef(
  ({
    color: l = "currentColor",
    size: r = 24,
    strokeWidth: s = 2,
    absoluteStrokeWidth: c,
    className: u = "",
    children: d,
    iconNode: m,
    ...p
  }, b) => w.createElement(
    "svg",
    {
      ref: b,
      ...Jw,
      width: r,
      height: r,
      stroke: l,
      strokeWidth: c ? Number(s) * 24 / Number(r) : s,
      className: gv("lucide", u),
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
const qe = (l, r) => {
  const s = w.forwardRef(
    ({ className: c, ...u }, d) => w.createElement(Iw, {
      ref: d,
      iconNode: r,
      className: gv(`lucide-${Pw(l)}`, c),
      ...u
    })
  );
  return s.displayName = `${l}`, s;
};
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fw = [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
], vd = qe("Activity", Fw);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $w = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m4.9 4.9 14.2 14.2", key: "1m5liu" }]
], Ww = qe("Ban", $w);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const e2 = [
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
], t2 = qe("Cable", e2);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const n2 = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]], Rs = qe("Check", n2);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const a2 = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]], Ls = qe("ChevronDown", a2);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const l2 = [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]], pv = qe("ChevronUp", l2);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const o2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
], r2 = qe("CircleAlert", o2);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const i2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], s2 = qe("CircleCheck", i2);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const c2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
], u2 = qe("Clock", c2);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const f2 = [
  ["path", { d: "M12 13v8", key: "1l5pq0" }],
  ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242", key: "1pljnt" }],
  ["path", { d: "m8 17 4-4 4 4", key: "1quai1" }]
], d2 = qe("CloudUpload", f2);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const m2 = [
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
], Bs = qe("Cpu", m2);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const h2 = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
], vv = qe("FileText", h2);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const g2 = [
  ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
  ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
], p2 = qe("Gauge", g2);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const v2 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
], y2 = qe("History", v2);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const b2 = [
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
], yv = qe("Layers", b2);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const x2 = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]], bs = qe("LoaderCircle", x2);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const w2 = [
  ["path", { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9", key: "1vaf9d" }],
  ["path", { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5", key: "u1ii0m" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ["path", { d: "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5", key: "1j5fej" }],
  ["path", { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19", key: "10b0cb" }]
], _p = qe("Radio", w2);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const S2 = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
], C2 = qe("RefreshCw", S2);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _2 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
], yd = qe("RotateCcw", _2);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const E2 = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
], N2 = qe("Search", E2);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const T2 = [
  ["path", { d: "M7 2h13a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-5", key: "bt2siv" }],
  ["path", { d: "M10 10 2.5 2.5C2 2 2 2.5 2 5v3a2 2 0 0 0 2 2h6z", key: "1hjrv1" }],
  ["path", { d: "M22 17v-1a2 2 0 0 0-2-2h-1", key: "1iynyr" }],
  ["path", { d: "M4 14a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16.5l1-.5.5.5-8-8H4z", key: "161ggg" }],
  ["path", { d: "M6 18h.01", key: "uhywen" }],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
], O2 = qe("ServerOff", T2);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const A2 = [
  ["rect", { width: "20", height: "8", x: "2", y: "2", rx: "2", ry: "2", key: "ngkwjq" }],
  ["rect", { width: "20", height: "8", x: "2", y: "14", rx: "2", ry: "2", key: "iecqi9" }],
  ["line", { x1: "6", x2: "6.01", y1: "6", y2: "6", key: "16zg32" }],
  ["line", { x1: "6", x2: "6.01", y1: "18", y2: "18", key: "nzw8ys" }]
], R2 = qe("Server", A2);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const z2 = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
], Jf = qe("ShieldCheck", z2);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const j2 = [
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
], M2 = qe("Sparkles", j2);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const D2 = [
  ["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]
], k2 = qe("Thermometer", D2);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const U2 = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
], bv = qe("TriangleAlert", U2);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const H2 = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
], L2 = qe("Wifi", H2);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const B2 = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
], V2 = qe("X", B2);
/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Y2 = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
], xv = qe("Zap", Y2), q2 = ({ fleetNodes: l }) => {
  const r = l.filter((m) => m.is_online !== !1).length, s = l.length - r, c = l.filter(
    (m) => m.latest_version && m.latest_version !== m.installed_version
  ).length, u = s === 0 ? "success" : r > 0 ? "warning" : "error", d = l.length === 0 ? "0 Nodes" : s === 0 ? `${r} Online` : r === 0 ? `${s} Offline` : `${r} Online • ${s} Offline`;
  return /* @__PURE__ */ h.jsxs("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-3 mb-6", children: [
    /* @__PURE__ */ h.jsxs("div", { className: "rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 flex flex-col justify-between shadow-sm", children: [
      /* @__PURE__ */ h.jsxs("div", { className: "flex items-center justify-between text-muted-foreground text-xs font-medium", children: [
        /* @__PURE__ */ h.jsx("span", { children: "Managed Nodes" }),
        /* @__PURE__ */ h.jsx(R2, { className: "h-3.5 w-3.5 opacity-60" })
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
        /* @__PURE__ */ h.jsx(vd, { className: "h-3.5 w-3.5 opacity-60" })
      ] }),
      /* @__PURE__ */ h.jsx("div", { className: "mt-2", children: /* @__PURE__ */ h.jsx(
        "span",
        {
          className: `text-sm font-semibold ${c > 0 ? "text-amber-400" : "text-emerald-400"}`,
          children: c > 0 ? `${c} Update Available` : "All Up to Date"
        }
      ) })
    ] }),
    /* @__PURE__ */ h.jsxs("div", { className: "rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 flex flex-col justify-between shadow-sm", children: [
      /* @__PURE__ */ h.jsxs("div", { className: "flex items-center justify-between text-muted-foreground text-xs font-medium", children: [
        /* @__PURE__ */ h.jsx("span", { children: "LAN Socket Push" }),
        /* @__PURE__ */ h.jsx(Bs, { className: "h-3.5 w-3.5 opacity-60" })
      ] }),
      /* @__PURE__ */ h.jsx("div", { className: "mt-2 text-sm font-semibold text-foreground", children: "Port 3232 (Direct)" })
    ] }),
    /* @__PURE__ */ h.jsxs("div", { className: "rounded-xl border border-slate-800 bg-slate-900/80 p-3.5 flex flex-col justify-between shadow-sm", children: [
      /* @__PURE__ */ h.jsxs("div", { className: "flex items-center justify-between text-muted-foreground text-xs font-medium", children: [
        /* @__PURE__ */ h.jsx("span", { children: "Hardware Profile" }),
        /* @__PURE__ */ h.jsx(Jf, { className: "h-3.5 w-3.5 opacity-60" })
      ] }),
      /* @__PURE__ */ h.jsx("div", { className: "mt-2 text-sm font-semibold text-foreground", children: "Rev 1.0 (ESP32)" })
    ] })
  ] });
};
function wv(l) {
  var r, s, c = "";
  if (typeof l == "string" || typeof l == "number") c += l;
  else if (typeof l == "object") if (Array.isArray(l)) {
    var u = l.length;
    for (r = 0; r < u; r++) l[r] && (s = wv(l[r])) && (c && (c += " "), c += s);
  } else for (s in l) l[s] && (c && (c += " "), c += s);
  return c;
}
function Sv() {
  for (var l, r, s = 0, c = "", u = arguments.length; s < u; s++) (l = arguments[s]) && (r = wv(l)) && (c && (c += " "), c += r);
  return c;
}
const Ep = (l) => typeof l == "boolean" ? `${l}` : l === 0 ? "0" : l, Np = Sv, Cv = (l, r) => (s) => {
  var c;
  if (r?.variants == null) return Np(l, s?.class, s?.className);
  const { variants: u, defaultVariants: d } = r, m = Object.keys(u).map((y) => {
    const x = s?.[y], g = d?.[y];
    if (x === null) return null;
    const S = Ep(x) || Ep(g);
    return u[y][S];
  }), p = s && Object.entries(s).reduce((y, x) => {
    let [g, S] = x;
    return S === void 0 || (y[g] = S), y;
  }, {}), b = r == null || (c = r.compoundVariants) === null || c === void 0 ? void 0 : c.reduce((y, x) => {
    let { class: g, className: S, ..._ } = x;
    return Object.entries(_).every((N) => {
      let [A, E] = N;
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
  return Np(l, m, b, s?.class, s?.className);
}, G2 = (l, r) => {
  const s = new Array(l.length + r.length);
  for (let c = 0; c < l.length; c++)
    s[c] = l[c];
  for (let c = 0; c < r.length; c++)
    s[l.length + c] = r[c];
  return s;
}, X2 = (l, r) => ({
  classGroupId: l,
  validator: r
}), _v = (l = /* @__PURE__ */ new Map(), r = null, s) => ({
  nextPart: l,
  validators: r,
  classGroupId: s
}), zs = "-", Tp = [], Q2 = "arbitrary..", Z2 = (l) => {
  const r = P2(l), {
    conflictingClassGroups: s,
    conflictingClassGroupModifiers: c
  } = l;
  return {
    getClassGroupId: (m) => {
      if (m.startsWith("[") && m.endsWith("]"))
        return K2(m);
      const p = m.split(zs), b = p[0] === "" && p.length > 1 ? 1 : 0;
      return Ev(p, b, r);
    },
    getConflictingClassGroupIds: (m, p) => {
      if (p) {
        const b = c[m], y = s[m];
        return b ? y ? G2(y, b) : b : y || Tp;
      }
      return s[m] || Tp;
    }
  };
}, Ev = (l, r, s) => {
  if (l.length - r === 0)
    return s.classGroupId;
  const u = l[r], d = s.nextPart.get(u);
  if (d) {
    const y = Ev(l, r + 1, d);
    if (y) return y;
  }
  const m = s.validators;
  if (m === null)
    return;
  const p = r === 0 ? l.join(zs) : l.slice(r).join(zs), b = m.length;
  for (let y = 0; y < b; y++) {
    const x = m[y];
    if (x.validator(p))
      return x.classGroupId;
  }
}, K2 = (l) => l.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const r = l.slice(1, -1), s = r.indexOf(":"), c = r.slice(0, s);
  return c ? Q2 + c : void 0;
})(), P2 = (l) => {
  const {
    theme: r,
    classGroups: s
  } = l;
  return J2(s, r);
}, J2 = (l, r) => {
  const s = _v();
  for (const c in l) {
    const u = l[c];
    bd(u, s, c, r);
  }
  return s;
}, bd = (l, r, s, c) => {
  const u = l.length;
  for (let d = 0; d < u; d++) {
    const m = l[d];
    I2(m, r, s, c);
  }
}, I2 = (l, r, s, c) => {
  if (typeof l == "string") {
    F2(l, r, s);
    return;
  }
  if (typeof l == "function") {
    $2(l, r, s, c);
    return;
  }
  W2(l, r, s, c);
}, F2 = (l, r, s) => {
  const c = l === "" ? r : Nv(r, l);
  c.classGroupId = s;
}, $2 = (l, r, s, c) => {
  if (eS(l)) {
    bd(l(c), r, s, c);
    return;
  }
  r.validators === null && (r.validators = []), r.validators.push(X2(s, l));
}, W2 = (l, r, s, c) => {
  const u = Object.entries(l), d = u.length;
  for (let m = 0; m < d; m++) {
    const [p, b] = u[m];
    bd(b, Nv(r, p), s, c);
  }
}, Nv = (l, r) => {
  let s = l;
  const c = r.split(zs), u = c.length;
  for (let d = 0; d < u; d++) {
    const m = c[d];
    let p = s.nextPart.get(m);
    p || (p = _v(), s.nextPart.set(m, p)), s = p;
  }
  return s;
}, eS = (l) => "isThemeGetter" in l && l.isThemeGetter === !0, tS = (l) => {
  if (l < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let r = 0, s = /* @__PURE__ */ Object.create(null), c = /* @__PURE__ */ Object.create(null);
  const u = (d, m) => {
    s[d] = m, r++, r > l && (r = 0, c = s, s = /* @__PURE__ */ Object.create(null));
  };
  return {
    get(d) {
      let m = s[d];
      if (m !== void 0)
        return m;
      if ((m = c[d]) !== void 0)
        return u(d, m), m;
    },
    set(d, m) {
      d in s ? s[d] = m : u(d, m);
    }
  };
}, If = "!", Op = ":", nS = [], Ap = (l, r, s, c, u) => ({
  modifiers: l,
  hasImportantModifier: r,
  baseClassName: s,
  maybePostfixModifierPosition: c,
  isExternal: u
}), aS = (l) => {
  const {
    prefix: r,
    experimentalParseClassName: s
  } = l;
  let c = (u) => {
    const d = [];
    let m = 0, p = 0, b = 0, y;
    const x = u.length;
    for (let A = 0; A < x; A++) {
      const E = u[A];
      if (m === 0 && p === 0) {
        if (E === Op) {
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
    const N = y && y > b ? y - b : void 0;
    return Ap(d, _, S, N);
  };
  if (r) {
    const u = r + Op, d = c;
    c = (m) => m.startsWith(u) ? d(m.slice(u.length)) : Ap(nS, !1, m, void 0, !0);
  }
  if (s) {
    const u = c;
    c = (d) => s({
      className: d,
      parseClassName: u
    });
  }
  return c;
}, lS = (l) => {
  const r = /* @__PURE__ */ new Map();
  return l.orderSensitiveModifiers.forEach((s, c) => {
    r.set(s, 1e6 + c);
  }), (s) => {
    const c = [];
    let u = [];
    for (let d = 0; d < s.length; d++) {
      const m = s[d], p = m[0] === "[", b = r.has(m);
      p || b ? (u.length > 0 && (u.sort(), c.push(...u), u = []), c.push(m)) : u.push(m);
    }
    return u.length > 0 && (u.sort(), c.push(...u)), c;
  };
}, oS = (l) => ({
  cache: tS(l.cacheSize),
  parseClassName: aS(l),
  sortModifiers: lS(l),
  postfixLookupClassGroupIds: rS(l),
  ...Z2(l)
}), rS = (l) => {
  const r = /* @__PURE__ */ Object.create(null), s = l.postfixLookupClassGroups;
  if (s)
    for (let c = 0; c < s.length; c++)
      r[s[c]] = !0;
  return r;
}, iS = /\s+/, sS = (l, r) => {
  const {
    parseClassName: s,
    getClassGroupId: c,
    getConflictingClassGroupIds: u,
    sortModifiers: d,
    postfixLookupClassGroupIds: m
  } = r, p = [], b = l.trim().split(iS);
  let y = "";
  for (let x = b.length - 1; x >= 0; x -= 1) {
    const g = b[x], {
      isExternal: S,
      modifiers: _,
      hasImportantModifier: N,
      baseClassName: A,
      maybePostfixModifierPosition: E
    } = s(g);
    if (S) {
      y = g + (y.length > 0 ? " " + y : y);
      continue;
    }
    let M = !!E, Y;
    if (M) {
      const G = A.substring(0, E);
      Y = c(G);
      const V = Y && m[Y] ? c(A) : void 0;
      V && V !== Y && (Y = V, M = !1);
    } else
      Y = c(A);
    if (!Y) {
      if (!M) {
        y = g + (y.length > 0 ? " " + y : y);
        continue;
      }
      if (Y = c(A), !Y) {
        y = g + (y.length > 0 ? " " + y : y);
        continue;
      }
      M = !1;
    }
    const H = _.length === 0 ? "" : _.length === 1 ? _[0] : d(_).join(":"), L = N ? H + If : H, P = L + Y;
    if (p.indexOf(P) > -1)
      continue;
    p.push(P);
    const q = u(Y, M);
    for (let G = 0; G < q.length; ++G) {
      const V = q[G];
      p.push(L + V);
    }
    y = g + (y.length > 0 ? " " + y : y);
  }
  return y;
}, cS = (...l) => {
  let r = 0, s, c, u = "";
  for (; r < l.length; )
    (s = l[r++]) && (c = Tv(s)) && (u && (u += " "), u += c);
  return u;
}, Tv = (l) => {
  if (typeof l == "string")
    return l;
  let r, s = "";
  for (let c = 0; c < l.length; c++)
    l[c] && (r = Tv(l[c])) && (s && (s += " "), s += r);
  return s;
}, uS = (l, ...r) => {
  let s, c, u, d;
  const m = (b) => {
    const y = r.reduce((x, g) => g(x), l());
    return s = oS(y), c = s.cache.get, u = s.cache.set, d = p, p(b);
  }, p = (b) => {
    const y = c(b);
    if (y)
      return y;
    const x = sS(b, s);
    return u(b, x), x;
  };
  return d = m, (...b) => d(cS(...b));
}, fS = [], ut = (l) => {
  const r = (s) => s[l] || fS;
  return r.isThemeGetter = !0, r.themeKey = l, r;
}, Ov = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Av = /^\((?:(\w[\w-]*):)?(.+)\)$/i, dS = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, mS = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, hS = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, gS = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark)\(.+\)$/, pS = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, vS = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Ua = (l) => dS.test(l), Ee = (l) => !!l && !Number.isNaN(Number(l)), An = (l) => !!l && Number.isInteger(Number(l)), Lf = (l) => l.endsWith("%") && Ee(l.slice(0, -1)), $n = (l) => mS.test(l), Rv = () => !0, yS = (l) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  hS.test(l) && !gS.test(l)
), xd = () => !1, bS = (l) => pS.test(l), xS = (l) => vS.test(l), wS = (l) => !ue(l) && !fe(l), SS = (l) => l.startsWith("@container") && (l[10] === "/" && l[11] !== void 0 || l[11] === "s" && l[16] !== void 0 && l.startsWith("-size/", 10) || l[11] === "n" && l[18] !== void 0 && l.startsWith("-normal/", 10)), CS = (l) => qa(l, Mv, xd), ue = (l) => Ov.test(l), hl = (l) => qa(l, Dv, yS), Rp = (l) => qa(l, zS, Ee), _S = (l) => qa(l, Uv, Rv), ES = (l) => qa(l, kv, xd), zp = (l) => qa(l, zv, xd), NS = (l) => qa(l, jv, xS), cs = (l) => qa(l, Hv, bS), fe = (l) => Av.test(l), Cr = (l) => bl(l, Dv), TS = (l) => bl(l, kv), jp = (l) => bl(l, zv), OS = (l) => bl(l, Mv), AS = (l) => bl(l, jv), us = (l) => bl(l, Hv, !0), RS = (l) => bl(l, Uv, !0), qa = (l, r, s) => {
  const c = Ov.exec(l);
  return c ? c[1] ? r(c[1]) : s(c[2]) : !1;
}, bl = (l, r, s = !1) => {
  const c = Av.exec(l);
  return c ? c[1] ? r(c[1]) : s : !1;
}, zv = (l) => l === "position" || l === "percentage", jv = (l) => l === "image" || l === "url", Mv = (l) => l === "length" || l === "size" || l === "bg-size", Dv = (l) => l === "length", zS = (l) => l === "number", kv = (l) => l === "family-name", Uv = (l) => l === "number" || l === "weight", Hv = (l) => l === "shadow", jS = () => {
  const l = ut("color"), r = ut("font"), s = ut("text"), c = ut("font-weight"), u = ut("tracking"), d = ut("leading"), m = ut("breakpoint"), p = ut("container"), b = ut("spacing"), y = ut("radius"), x = ut("shadow"), g = ut("inset-shadow"), S = ut("text-shadow"), _ = ut("drop-shadow"), N = ut("blur"), A = ut("perspective"), E = ut("aspect"), M = ut("ease"), Y = ut("animate"), H = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], L = () => [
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
  ], P = () => [...L(), fe, ue], q = () => ["auto", "hidden", "clip", "visible", "scroll"], G = () => ["auto", "contain", "none"], V = () => [fe, ue, b], ee = () => [Ua, "full", "auto", ...V()], F = () => [An, "none", "subgrid", fe, ue], re = () => ["auto", {
    span: ["full", An, fe, ue]
  }, An, fe, ue], ne = () => [An, "auto", fe, ue], ge = () => ["auto", "min", "max", "fr", fe, ue], he = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], W = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], D = () => ["auto", ...V()], I = () => [Ua, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...V()], J = () => [p, Ua, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...V()], se = () => [Ua, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...V()], X = () => [l, fe, ue], we = () => [...L(), jp, zp, {
    position: [fe, ue]
  }], je = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], Xe = () => ["auto", "cover", "contain", OS, CS, {
    size: [fe, ue]
  }], O = () => [Lf, Cr, hl], Q = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    y,
    fe,
    ue
  ], $ = () => ["", Ee, Cr, hl], oe = () => ["solid", "dashed", "dotted", "double"], be = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], me = () => [Ee, Lf, jp, zp], ae = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    N,
    fe,
    ue
  ], te = () => ["none", Ee, fe, ue], ie = () => ["none", Ee, fe, ue], ye = () => [Ee, fe, ue], Oe = () => [Ua, "full", ...V()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [$n],
      breakpoint: [$n],
      color: [Rv],
      container: [$n],
      "drop-shadow": [$n],
      ease: ["in", "out", "in-out"],
      font: [wS],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [$n],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [$n],
      shadow: [$n],
      spacing: ["px", Ee],
      text: [$n],
      "text-shadow": [$n],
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
        aspect: ["auto", "square", Ua, ue, fe, E]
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
      "container-named": [SS],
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
        "break-after": H()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": H()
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
        basis: [Ua, "full", "auto", p, ...V()]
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
        flex: [Ee, Ua, "auto", "initial", "none", ue]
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
        "grid-cols": F()
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: re()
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
        "grid-rows": F()
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: re()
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
        justify: [...he(), "normal"]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": [...W(), "normal"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", ...W()]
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
        items: [...W(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", ...W(), {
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
        "place-items": [...W(), "baseline"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", ...W()]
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
        m: D()
      }],
      /**
       * Margin Inline
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: D()
      }],
      /**
       * Margin Block
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: D()
      }],
      /**
       * Margin Inline Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: D()
      }],
      /**
       * Margin Inline End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: D()
      }],
      /**
       * Margin Block Start
       * @see https://tailwindcss.com/docs/margin
       */
      mbs: [{
        mbs: D()
      }],
      /**
       * Margin Block End
       * @see https://tailwindcss.com/docs/margin
       */
      mbe: [{
        mbe: D()
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: D()
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: D()
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: D()
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: D()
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
        size: I()
      }],
      /**
       * Inline Size
       * @see https://tailwindcss.com/docs/inline-size
       */
      "inline-size": [{
        inline: ["auto", ...J()]
      }],
      /**
       * Min-Inline Size
       * @see https://tailwindcss.com/docs/min-inline-size
       */
      "min-inline-size": [{
        "min-inline": ["auto", ...J()]
      }],
      /**
       * Max-Inline Size
       * @see https://tailwindcss.com/docs/max-inline-size
       */
      "max-inline-size": [{
        "max-inline": ["none", ...J()]
      }],
      /**
       * Block Size
       * @see https://tailwindcss.com/docs/block-size
       */
      "block-size": [{
        block: ["auto", ...se()]
      }],
      /**
       * Min-Block Size
       * @see https://tailwindcss.com/docs/min-block-size
       */
      "min-block-size": [{
        "min-block": ["auto", ...se()]
      }],
      /**
       * Max-Block Size
       * @see https://tailwindcss.com/docs/max-block-size
       */
      "max-block-size": [{
        "max-block": ["none", ...se()]
      }],
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: [p, "screen", ...I()]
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
          ...I()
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
          ...I()
        ]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: ["screen", "lh", ...I()]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": ["screen", "lh", "none", ...I()]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": ["screen", "lh", "none", ...I()]
      }],
      // ------------------
      // --- Typography ---
      // ------------------
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", s, Cr, hl]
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
        font: [c, RS, _S]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", Lf, ue]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [TS, ES, r]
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
        "line-clamp": [Ee, "none", fe, Rp]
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
        decoration: [...oe(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: [Ee, "from-font", "auto", fe, hl]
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
        indent: V()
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
        bg: je()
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
        }, AS, NS]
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
        border: $()
      }],
      /**
       * Border Width Inline
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": $()
      }],
      /**
       * Border Width Block
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": $()
      }],
      /**
       * Border Width Inline Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": $()
      }],
      /**
       * Border Width Inline End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": $()
      }],
      /**
       * Border Width Block Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-bs": [{
        "border-bs": $()
      }],
      /**
       * Border Width Block End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-be": [{
        "border-be": $()
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": $()
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": $()
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": $()
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": $()
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x": [{
        "divide-x": $()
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
        "divide-y": $()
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
        border: [...oe(), "hidden", "none"]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
       */
      "divide-style": [{
        divide: [...oe(), "hidden", "none"]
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
        outline: [...oe(), "none", "hidden"]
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
        outline: ["", Ee, Cr, hl]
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
          us,
          cs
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
        "inset-shadow": ["none", g, us, cs]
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
        ring: $()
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
        "ring-offset": [Ee, hl]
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
        "inset-ring": $()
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
        "text-shadow": ["none", S, us, cs]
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
        "mask-radial-at": L()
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
        mask: je()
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
        blur: ae()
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
          us,
          cs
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
        "backdrop-blur": ae()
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
        ease: ["linear", "initial", M, fe, ue]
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
        animate: ["none", Y, fe, ue]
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
        rotate: te()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": te()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": te()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": te()
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: ie()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": ie()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": ie()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": ie()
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
        stroke: [Ee, Cr, hl, Rp]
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
}, MS = /* @__PURE__ */ uS(jS);
function _t(...l) {
  return MS(Sv(l));
}
const DS = Cv(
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
  ({ className: l, variant: r, size: s, ...c }, u) => /* @__PURE__ */ h.jsx(
    "button",
    {
      className: _t(DS({ variant: r, size: s, className: l })),
      ref: u,
      ...c
    }
  )
);
zt.displayName = "Button";
const kS = ({ candidates: l }) => {
  const r = Rt((p) => p.adoptCandidate), [s, c] = w.useState(null), [u, d] = w.useState(/* @__PURE__ */ new Set());
  if (!l || l.length === 0) return null;
  const m = async (p) => {
    c(p.entry_id);
    try {
      await r(p.entry_id) && d((y) => /* @__PURE__ */ new Set([...y, p.entry_id]));
    } finally {
      c(null);
    }
  };
  return /* @__PURE__ */ h.jsx("div", { className: "mb-6 space-y-2", children: l.map((p) => {
    const b = s === p.entry_id, y = u.has(p.entry_id);
    return /* @__PURE__ */ h.jsxs(
      "div",
      {
        className: "rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3",
        children: [
          /* @__PURE__ */ h.jsxs("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ h.jsx("div", { className: "p-2 rounded-lg bg-amber-500/20 text-amber-400 shrink-0", children: /* @__PURE__ */ h.jsx(xv, { className: "h-4 w-4" }) }),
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
                b ? /* @__PURE__ */ h.jsx(bs, { className: "h-3.5 w-3.5 animate-spin" }) : y ? /* @__PURE__ */ h.jsx(Rs, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
                /* @__PURE__ */ h.jsx("span", { children: y ? "Adopted" : b ? "Adopting..." : "Adopt into LinkerLabs" })
              ]
            }
          )
        ]
      },
      p.entry_id
    );
  }) });
}, US = Cv(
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
function ea({ className: l, variant: r, ...s }) {
  return /* @__PURE__ */ h.jsx("div", { className: _t(US({ variant: r }), l), ...s });
}
function HS(l) {
  if (l == null || l === "") return "N/A";
  const r = typeof l == "number" ? l : parseInt(String(l), 10);
  if (isNaN(r)) return String(l);
  const s = Math.floor(r / 3600), c = Math.floor(r % 3600 / 60);
  return s > 24 ? `${Math.floor(s / 24)}d ${s % 24}h` : `${s}h ${c}m`;
}
function LS(l) {
  return {
    mitsubishi: "Mitsubishi Electric (CN105)",
    daikin: "Daikin (S21)",
    midea: "Midea / Carrier / Pioneer",
    panasonic: "Panasonic (CZ-TACG1)",
    hisense: "Hisense (UART)"
  }[l.toLowerCase()] || l.toUpperCase();
}
function BS(l) {
  if (l == null || l === "")
    return { bars: 0, label: "Unknown", raw: "N/A", color: "text-slate-500" };
  const r = String(l), s = typeof l == "number" ? l : parseInt(r, 10);
  return isNaN(s) ? { bars: 0, label: r, raw: r, color: "text-slate-500" } : s >= -60 ? { bars: 4, label: `${s} dBm (Excellent)`, raw: `${s} dBm`, color: "text-emerald-400" } : s >= -70 ? { bars: 3, label: `${s} dBm (Good)`, raw: `${s} dBm`, color: "text-emerald-400" } : s >= -80 ? { bars: 2, label: `${s} dBm (Fair)`, raw: `${s} dBm`, color: "text-amber-400" } : { bars: 1, label: `${s} dBm (Weak)`, raw: `${s} dBm`, color: "text-rose-400" };
}
function VS(l) {
  if (l == null || l === "")
    return { status: "normal", label: "N/A", volts: null, badgeClass: "text-slate-400" };
  const r = typeof l == "number" ? l : parseFloat(String(l));
  return isNaN(r) ? { status: "normal", label: String(l), volts: null, badgeClass: "text-slate-400" } : r >= 3.15 && r <= 3.45 ? { status: "normal", label: `${r.toFixed(2)}V`, volts: r, badgeClass: "text-emerald-400" } : r >= 3 && r <= 3.6 ? { status: "warning", label: `${r.toFixed(2)}V (Marginal)`, volts: r, badgeClass: "text-amber-400" } : { status: "critical", label: `${r.toFixed(2)}V (Fault)`, volts: r, badgeClass: "text-rose-400 font-bold" };
}
var YS = Object.defineProperty, cn = (l, r) => YS(l, "name", { value: r, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function qS(l, r) {
  const s = w.createContext(r);
  s.displayName = l + "Context";
  const c = /* @__PURE__ */ cn((d) => {
    const { children: m, ...p } = d, b = w.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ h.jsx(s.Provider, { value: b, children: m });
  }, "Provider");
  c.displayName = l + "Provider";
  function u(d, m = {}) {
    const { optional: p = !1 } = m, b = w.useContext(s);
    if (b) return b;
    if (r !== void 0) return r;
    if (!p)
      throw new Error(`\`${d}\` must be used within \`${l}\``);
  }
  return cn(u, "useContext"), [c, u];
}
cn(qS, "createContext");
// @__NO_SIDE_EFFECTS__
function xl(l, r = []) {
  let s = [];
  function c(d, m) {
    const p = w.createContext(m);
    p.displayName = d + "Context";
    const b = s.length;
    s = [...s, m];
    const y = /* @__PURE__ */ cn((g) => {
      const { scope: S, children: _, ...N } = g, A = S?.[l]?.[b] || p, E = w.useMemo(() => N, Object.values(N));
      return /* @__PURE__ */ h.jsx(A.Provider, { value: E, children: _ });
    }, "Provider");
    y.displayName = d + "Provider";
    function x(g, S, _ = {}) {
      const { optional: N = !1 } = _, A = S?.[l]?.[b] || p, E = w.useContext(A);
      if (E) return E;
      if (m !== void 0) return m;
      if (!N)
        throw new Error(`\`${g}\` must be used within \`${d}\``);
    }
    return cn(x, "useContext"), [y, x];
  }
  cn(c, "createContext");
  const u = /* @__PURE__ */ cn(() => {
    const d = s.map((m) => w.createContext(m));
    return /* @__PURE__ */ cn(function(p) {
      const b = p?.[l] || d;
      return w.useMemo(
        () => ({ [`__scope${l}`]: { ...p, [l]: b } }),
        [p, b]
      );
    }, "useScope");
  }, "createScope");
  return u.scopeName = l, [c, Lv(u, ...r)];
}
cn(xl, "createContextScope");
function Lv(...l) {
  const r = l[0];
  if (l.length === 1) return r;
  const s = /* @__PURE__ */ cn(() => {
    const c = l.map((u) => ({
      useScope: u(),
      scopeName: u.scopeName
    }));
    return /* @__PURE__ */ cn(function(d) {
      const m = c.reduce((p, { useScope: b, scopeName: y }) => {
        const g = b(d)[`__scope${y}`];
        return { ...p, ...g };
      }, {});
      return w.useMemo(() => ({ [`__scope${r.scopeName}`]: m }), [m]);
    }, "useComposedScopes");
  }, "createScope");
  return s.scopeName = r.scopeName, s;
}
cn(Lv, "composeContextScopes");
var Ar = fv(), GS = Object.defineProperty, wd = (l, r) => GS(l, "name", { value: r, configurable: !0 });
function Ff(l, r) {
  if (typeof l == "function")
    return l(r);
  l != null && (l.current = r);
}
wd(Ff, "setRef");
function Bv(...l) {
  return (r) => {
    let s = !1;
    const c = l.map((u) => {
      const d = Ff(u, r);
      return !s && typeof d == "function" && (s = !0), d;
    });
    if (s)
      return () => {
        for (let u = 0; u < c.length; u++) {
          const d = c[u];
          typeof d == "function" ? d() : Ff(l[u], null);
        }
      };
  };
}
wd(Bv, "composeRefs");
function Fe(...l) {
  return w.useCallback(Bv(...l), l);
}
wd(Fe, "useComposedRefs");
var XS = Object.defineProperty, Ft = (l, r) => XS(l, "name", { value: r, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Ba(l) {
  const r = w.forwardRef((s, c) => {
    let { children: u, ...d } = s, m = null, p = !1;
    const b = [];
    u = Qv(u), w.Children.forEach(u, (S) => {
      if (Gv(S)) {
        p = !0;
        const _ = S;
        let N = "child" in _.props ? _.props.child : _.props.children;
        for (; Sd(N) && typeof js == "function"; )
          N = js(N._payload);
        m = ZS(_, N), b.push(m?.props?.children);
      } else
        b.push(S);
    }), m ? m = w.cloneElement(m, void 0, b) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && w.Children.count(u) === 1 && w.isValidElement(u) && (m = u)
    );
    const y = m ? qv(m) : void 0, x = Fe(c, y);
    if (!m) {
      if (u || u === 0)
        throw new Error(
          p ? JS(l) : PS(l)
        );
      return u;
    }
    const g = Yv(d, m.props ?? {});
    return m.type !== w.Fragment && (g.ref = c ? x : y), w.cloneElement(m, g);
  });
  return r.displayName = `${l}.Slot`, r;
}
Ft(Ba, "createSlot");
var Vv = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function QS(l) {
  const r = /* @__PURE__ */ Ft((s) => "child" in s ? s.children(s.child) : s.children, "Slottable");
  return r.displayName = `${l}.Slottable`, r.__radixId = Vv, r;
}
Ft(QS, "createSlottable");
var ZS = /* @__PURE__ */ Ft((l, r) => "child" in l.props ? w.isValidElement(r) ? w.cloneElement(r, void 0, l.props.children(r.props.children)) : null : w.isValidElement(r) ? r : null, "getSlottableElementFromSlottable");
function Yv(l, r) {
  const s = { ...r };
  for (const c in r) {
    const u = l[c], d = r[c];
    /^on[A-Z]/.test(c) ? u && d ? s[c] = (...p) => {
      const b = d(...p);
      return u(...p), b;
    } : u && (s[c] = u) : c === "style" ? s[c] = { ...u, ...d } : c === "className" ? s[c] = [u, d].filter(Boolean).join(" ") : c === "aria-describedby" && (s[c] = Zv(d, u));
  }
  return { ...l, ...s };
}
Ft(Yv, "mergeProps");
function qv(l) {
  let r = Object.getOwnPropertyDescriptor(l.props, "ref")?.get, s = r && "isReactWarning" in r && r.isReactWarning;
  return s ? l.ref : (r = Object.getOwnPropertyDescriptor(l, "ref")?.get, s = r && "isReactWarning" in r && r.isReactWarning, s ? l.props.ref : l.props.ref || l.ref);
}
Ft(qv, "getElementRef");
function Gv(l) {
  return w.isValidElement(l) && typeof l.type == "function" && "__radixId" in l.type && l.type.__radixId === Vv;
}
Ft(Gv, "isSlottable");
var KS = Symbol.for("react.lazy");
function Sd(l) {
  return l != null && typeof l == "object" && "$$typeof" in l && l.$$typeof === KS && "_payload" in l && Xv(l._payload);
}
Ft(Sd, "isLazyComponent");
function Xv(l) {
  return typeof l == "object" && l !== null && "then" in l;
}
Ft(Xv, "isPromiseLike");
function Qv(l) {
  let r = l;
  for (; Sd(r) && typeof js == "function"; )
    r = js(r._payload);
  return r;
}
Ft(Qv, "useUnwrappedLazy");
function Zv(...l) {
  const r = /* @__PURE__ */ new Set();
  for (const s of l)
    if (typeof s == "string")
      for (const c of String(s).trim().split(/\s+/))
        c && r.add(c);
  return r.size > 0 ? Array.from(r).join(" ") : void 0;
}
Ft(Zv, "concatAriaDescribedby");
var PS = /* @__PURE__ */ Ft((l) => `${l} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), JS = /* @__PURE__ */ Ft((l) => `${l} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), js = Co[" use ".trim().toString()], IS = Object.defineProperty, FS = (l, r) => IS(l, "name", { value: r, configurable: !0 }), $S = [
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
], $e = $S.reduce((l, r) => {
  const s = /* @__PURE__ */ Ba(`Primitive.${r}`), c = w.forwardRef((u, d) => {
    const { asChild: m, ...p } = u, b = m ? s : r;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ h.jsx(b, { ...p, ref: d });
  });
  return c.displayName = `Primitive.${r}`, { ...l, [r]: c };
}, {});
function Kv(l, r) {
  l && Ar.flushSync(() => l.dispatchEvent(r));
}
FS(Kv, "dispatchDiscreteCustomEvent");
var WS = Object.defineProperty, oa = (l, r) => WS(l, "name", { value: r, configurable: !0 }), Pv = "Progress", Cd = 100, [e5, L3] = /* @__PURE__ */ xl(Pv), [t5, n5] = e5(Pv), Jv = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ oa(function(r, s) {
    const {
      __scopeProgress: c,
      value: u = null,
      max: d,
      getValueLabel: m = Iv,
      ...p
    } = r;
    (d || d === 0) && !$f(d) && console.error(Fv(`${d}`, "Progress"));
    const b = $f(d) ? d : Cd;
    u !== null && !Wf(u, b) && console.error($v(`${u}`, "Progress"));
    const y = Wf(u, b) ? u : null, x = Er(y) ? m(y, b) : void 0;
    return /* @__PURE__ */ h.jsx(t5, { scope: c, value: y, max: b, children: /* @__PURE__ */ h.jsx(
      $e.div,
      {
        "aria-valuemax": b,
        "aria-valuemin": 0,
        "aria-valuenow": Er(y) ? y : void 0,
        "aria-valuetext": x,
        role: "progressbar",
        "data-state": _d(y, b),
        "data-value": y ?? void 0,
        "data-max": b,
        ...p,
        ref: s
      }
    ) });
  }, "Progress")
), a5 = "ProgressIndicator", l5 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ oa(function(r, s) {
    const { __scopeProgress: c, ...u } = r, d = n5(a5, c);
    return /* @__PURE__ */ h.jsx(
      $e.div,
      {
        "data-state": _d(d.value, d.max),
        "data-value": d.value ?? void 0,
        "data-max": d.max,
        ...u,
        ref: s
      }
    );
  }, "ProgressIndicator")
);
function Iv(l, r) {
  return `${Math.round(l / r * 100)}%`;
}
oa(Iv, "defaultGetValueLabel");
function _d(l, r) {
  return l == null ? "indeterminate" : l === r ? "complete" : "loading";
}
oa(_d, "getProgressState");
function Er(l) {
  return typeof l == "number";
}
oa(Er, "isNumber");
function $f(l) {
  return Er(l) && !isNaN(l) && l > 0;
}
oa($f, "isValidMaxNumber");
function Wf(l, r) {
  return Er(l) && !isNaN(l) && l <= r && l >= 0;
}
oa(Wf, "isValidValueNumber");
function Fv(l, r) {
  return `Invalid prop \`max\` of value \`${l}\` supplied to \`${r}\`. Only numbers greater than 0 are valid max values. Defaulting to \`${Cd}\`.`;
}
oa(Fv, "getInvalidMaxError");
function $v(l, r) {
  return `Invalid prop \`value\` of value \`${l}\` supplied to \`${r}\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${Cd} if no \`max\` prop is set)
  - \`null\` or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`;
}
oa($v, "getInvalidValueError");
const Wv = w.forwardRef(({ className: l, value: r, ...s }, c) => /* @__PURE__ */ h.jsx(
  Jv,
  {
    ref: c,
    className: _t(
      "relative h-2.5 w-full overflow-hidden rounded-full bg-slate-800/80 border border-slate-700/50",
      l
    ),
    ...s,
    children: /* @__PURE__ */ h.jsx(
      l5,
      {
        className: "h-full w-full flex-1 bg-gradient-to-r from-sky-500 to-blue-600 transition-all duration-300",
        style: { transform: `translateX(-${100 - (r || 0)}%)` }
      }
    )
  }
));
Wv.displayName = Jv.displayName;
var o5 = Object.defineProperty, r5 = (l, r) => o5(l, "name", { value: r, configurable: !0 });
function ed(l, [r, s]) {
  return Math.min(s, Math.max(r, l));
}
r5(ed, "clamp");
var i5 = Object.defineProperty, _o = (l, r) => i5(l, "name", { value: r, configurable: !0 }), ey = !!(typeof window < "u" && window.document && window.document.createElement);
function Pe(l, r, { checkForDefaultPrevented: s = !0 } = {}) {
  return /* @__PURE__ */ _o(function(u) {
    if (l?.(u), s === !1 || !u || !u.defaultPrevented)
      return r?.(u);
  }, "handleEvent");
}
_o(Pe, "composeEventHandlers");
function s5(l) {
  if (!ey)
    throw new Error("Cannot access window outside of the DOM");
  return l?.ownerDocument?.defaultView ?? window;
}
_o(s5, "getOwnerWindow");
function td(l) {
  if (!ey)
    throw new Error("Cannot access document outside of the DOM");
  return l?.ownerDocument ?? document;
}
_o(td, "getOwnerDocument");
function ty(l, r = !1) {
  const { activeElement: s } = td(l);
  if (!s?.nodeName)
    return null;
  if (ny(s) && s.contentDocument)
    return ty(s.contentDocument.body, r);
  if (r) {
    const c = s.getAttribute("aria-activedescendant");
    if (c) {
      const u = td(s).getElementById(c);
      if (u)
        return u;
    }
  }
  return s;
}
_o(ty, "getActiveElement");
function ny(l) {
  return l.tagName === "IFRAME";
}
_o(ny, "isFrame");
var tt = globalThis?.document ? w.useLayoutEffect : () => {
}, c5 = Object.defineProperty, ft = (l, r) => c5(l, "name", { value: r, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function ay(l) {
  const r = l + "CollectionProvider", [s, c] = /* @__PURE__ */ xl(r), [u, d] = s(
    r,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), m = /* @__PURE__ */ ft((A) => {
    const { scope: E, children: M } = A, Y = w.useRef(null), H = w.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ h.jsx(u, { scope: E, itemMap: H, collectionRef: Y, children: M });
  }, "CollectionProvider");
  m.displayName = r;
  const p = l + "CollectionSlot", b = /* @__PURE__ */ Ba(p), y = w.forwardRef(
    (A, E) => {
      const { scope: M, children: Y } = A, H = d(p, M), L = Fe(E, H.collectionRef);
      return /* @__PURE__ */ h.jsx(b, { ref: L, children: Y });
    }
  );
  y.displayName = p;
  const x = l + "CollectionItemSlot", g = "data-radix-collection-item", S = /* @__PURE__ */ Ba(x), _ = w.forwardRef(
    (A, E) => {
      const { scope: M, children: Y, ...H } = A, L = w.useRef(null), P = Fe(E, L), q = d(x, M);
      return w.useEffect(() => (q.itemMap.set(L, { ref: L, ...H }), () => void q.itemMap.delete(L))), /* @__PURE__ */ h.jsx(S, { [g]: "", ref: P, children: Y });
    }
  );
  _.displayName = x;
  function N(A) {
    const E = d(l + "CollectionConsumer", A);
    return w.useCallback(() => {
      const Y = E.collectionRef.current;
      if (!Y) return [];
      const H = Array.from(Y.querySelectorAll(`[${g}]`));
      return Array.from(E.itemMap.values()).sort(
        (q, G) => H.indexOf(q.ref.current) - H.indexOf(G.ref.current)
      );
    }, [E.collectionRef, E.itemMap]);
  }
  return ft(N, "useCollection"), [
    { Provider: m, Slot: y, ItemSlot: _ },
    N,
    c
  ];
}
ft(ay, "createCollection");
var Mp = /* @__PURE__ */ new WeakMap(), fs = class Ha extends Map {
  static {
    ft(this, "OrderedDict");
  }
  #e;
  constructor(r) {
    super(r), this.#e = [...super.keys()], Mp.set(this, !0);
  }
  set(r, s) {
    return Mp.get(this) && !this.has(r) && this.#e.push(r), super.set(r, s), this;
  }
  /**
   * Sets a key-value pair so that it ends up at the given index.
   * - Existing keys are moved
   * - Negative indices count from the end of the resulting dictionary, so
   *   inserting at -1 makes the item the last one, -2 the second to last, etc.
   * - Out-of-range indices are clamped
   */
  insert(r, s, c) {
    const u = this.has(s), d = u ? this.size : this.size + 1, m = Ed(r), p = m >= 0 ? Math.min(m, d - 1) : Math.max(d + m, 0);
    if (u ? this.#e.indexOf(s) === p : p === this.size)
      return this.set(s, c), this;
    const b = this.#e.filter((x) => x !== s);
    b.splice(p, 0, s);
    const y = b.map((x) => [
      x,
      x === s ? c : this.get(x)
    ]);
    this.clear();
    for (const [x, g] of y)
      this.set(x, g);
    return this;
  }
  with(r, s, c) {
    const u = new Ha(this);
    return u.insert(r, s, c), u;
  }
  before(r) {
    const s = this.#e.indexOf(r) - 1;
    if (!(s < 0))
      return this.entryAt(s);
  }
  /**
   * Sets a new key-value pair at the position before the given key.
   */
  setBefore(r, s, c) {
    const u = this.#e.indexOf(r);
    if (u === -1)
      return this;
    const d = this.#e.indexOf(s), m = d !== -1 && d < u ? u - 1 : u;
    return this.insert(m, s, c);
  }
  after(r) {
    let s = this.#e.indexOf(r);
    if (s = s === -1 || s === this.size - 1 ? -1 : s + 1, s !== -1)
      return this.entryAt(s);
  }
  /**
   * Sets a new key-value pair at the position after the given key.
   */
  setAfter(r, s, c) {
    const u = this.#e.indexOf(r);
    if (u === -1)
      return this;
    const d = this.#e.indexOf(s), m = d !== -1 && d <= u ? u : u + 1;
    return this.insert(m, s, c);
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
  delete(r) {
    const s = super.delete(r);
    return s && this.#e.splice(this.#e.indexOf(r), 1), s;
  }
  deleteAt(r) {
    const s = this.keyAt(r);
    return s !== void 0 ? this.delete(s) : !1;
  }
  at(r) {
    const s = xs(this.#e, r);
    if (s !== void 0)
      return this.get(s);
  }
  entryAt(r) {
    const s = xs(this.#e, r);
    if (s !== void 0)
      return [s, this.get(s)];
  }
  indexOf(r) {
    return this.#e.indexOf(r);
  }
  keyAt(r) {
    return xs(this.#e, r);
  }
  from(r, s) {
    const c = this.indexOf(r);
    if (c === -1)
      return;
    let u = c + s;
    return u < 0 && (u = 0), u >= this.size && (u = this.size - 1), this.at(u);
  }
  keyFrom(r, s) {
    const c = this.indexOf(r);
    if (c === -1)
      return;
    let u = c + s;
    return u < 0 && (u = 0), u >= this.size && (u = this.size - 1), this.keyAt(u);
  }
  find(r, s) {
    let c = 0;
    for (const u of this) {
      if (Reflect.apply(r, s, [u, c, this]))
        return u;
      c++;
    }
  }
  findIndex(r, s) {
    let c = 0;
    for (const u of this) {
      if (Reflect.apply(r, s, [u, c, this]))
        return c;
      c++;
    }
    return -1;
  }
  filter(r, s) {
    const c = [];
    let u = 0;
    for (const d of this)
      Reflect.apply(r, s, [d, u, this]) && c.push(d), u++;
    return new Ha(c);
  }
  map(r, s) {
    const c = [];
    let u = 0;
    for (const d of this)
      c.push([d[0], Reflect.apply(r, s, [d, u, this])]), u++;
    return new Ha(c);
  }
  reduce(...r) {
    const [s, c] = r, u = r.length > 1;
    if (!u && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let d = 0, m = c;
    for (const p of this)
      d === 0 && !u ? m = p : m = Reflect.apply(s, this, [m, p, d, this]), d++;
    return m;
  }
  reduceRight(...r) {
    const [s, c] = r, u = r.length > 1;
    if (!u && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let d = c;
    for (let m = this.size - 1; m >= 0; m--) {
      const p = this.entryAt(m);
      m === this.size - 1 && !u ? d = p : d = Reflect.apply(s, this, [d, p, m, this]);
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
  sort(r) {
    if (typeof r != "function")
      throw new TypeError("OrderedDict.sort requires a compare function");
    const s = [...this.entries()].sort(r);
    this.clear();
    for (const [c, u] of s)
      this.set(c, u);
    return this;
  }
  /**
   * Returns a copy of the dictionary with its elements sorted.
   *
   * @param compareFn Function used to determine the order of the elements. It
   * is expected to return a negative value if the first argument is less than
   * the second argument, zero if they're equal, and a positive value otherwise.
   */
  toSorted(r) {
    if (typeof r != "function")
      throw new TypeError("OrderedDict.toSorted requires a compare function");
    const s = [...this.entries()].sort(r);
    return new Ha(s);
  }
  toReversed() {
    const r = new Ha();
    for (let s = this.size - 1; s >= 0; s--) {
      const c = this.keyAt(s), u = this.get(c);
      r.set(c, u);
    }
    return r;
  }
  toSpliced(...r) {
    const s = [...this.entries()];
    return s.splice(...r), new Ha(s);
  }
  slice(r, s) {
    const c = new Ha();
    for (const u of this.#e.slice(r, s))
      c.set(u, this.get(u));
    return c;
  }
  every(r, s) {
    let c = 0;
    for (const u of this) {
      if (!Reflect.apply(r, s, [u, c, this]))
        return !1;
      c++;
    }
    return !0;
  }
  some(r, s) {
    let c = 0;
    for (const u of this) {
      if (Reflect.apply(r, s, [u, c, this]))
        return !0;
      c++;
    }
    return !1;
  }
};
function xs(l, r) {
  if ("at" in Array.prototype)
    return Array.prototype.at.call(l, r);
  const s = ly(l, r);
  return s === -1 ? void 0 : l[s];
}
ft(xs, "at");
function ly(l, r) {
  const s = l.length, c = Ed(r), u = c >= 0 ? c : s + c;
  return u < 0 || u >= s ? -1 : u;
}
ft(ly, "toSafeIndex");
function Ed(l) {
  return l !== l || l === 0 ? 0 : Math.trunc(l);
}
ft(Ed, "toSafeInteger");
// @__NO_SIDE_EFFECTS__
function u5(l) {
  const r = l + "CollectionProvider", [s, c] = /* @__PURE__ */ xl(r), [u, d] = s(r);
  u.displayName = l + "CollectionStableContextProvider";
  const [m, p] = s(r);
  m.displayName = l + "CollectionStatefulContextProvider";
  const b = /* @__PURE__ */ ft(({ state: q, ...G }) => q ? /* @__PURE__ */ h.jsx(x, { ...G, state: q }) : /* @__PURE__ */ h.jsx(y, { ...G }), "CollectionProvider");
  b.displayName = r;
  const y = /* @__PURE__ */ ft((q) => {
    const G = Y();
    return /* @__PURE__ */ h.jsx(x, { ...q, state: G });
  }, "CollectionInit");
  y.displayName = l + "CollectionInit";
  const x = /* @__PURE__ */ ft((q) => {
    const { scope: G, children: V, state: ee } = q, F = w.useRef(null), [re, ne] = w.useState(
      null
    ), ge = Fe(F, ne), [he, W] = ee, D = w.useRef(
      new fs()
    ), I = w.useCallback(() => {
      const J = D.current;
      return iy(J) || J.sort(ws), J;
    }, []);
    return w.useEffect(() => {
      if (!re)
        return;
      const J = sy(() => {
        W((se) => {
          const X = se.toSorted(ws);
          return X.some(([je], Xe) => se.keyAt(Xe) !== je) ? X : se;
        });
      });
      return J.observe(re, {
        childList: !0,
        subtree: !0
      }), () => {
        J.disconnect();
      };
    }, [re, W]), /* @__PURE__ */ h.jsx(
      u,
      {
        scope: G,
        collectionElementRef: ge,
        collectionElementRefObject: F,
        getCollection: I,
        setCollection: W,
        registryRef: D,
        children: /* @__PURE__ */ h.jsx(
          m,
          {
            scope: G,
            collectionElement: re,
            collection: he,
            children: V
          }
        )
      }
    );
  }, "CollectionProviderImpl");
  x.displayName = l + "CollectionProviderImpl";
  const g = l + "CollectionSlot", S = /* @__PURE__ */ Ba(g), _ = w.forwardRef(
    (q, G) => {
      const { scope: V, children: ee } = q, F = d(g, V), re = Fe(G, F.collectionElementRef);
      return /* @__PURE__ */ h.jsx(S, { ref: re, children: ee });
    }
  );
  _.displayName = g;
  const N = l + "CollectionItemSlot", A = "data-radix-collection-item", E = /* @__PURE__ */ Ba(N), M = w.forwardRef(
    (q, G) => {
      const { scope: V, children: ee, ...F } = q, re = w.useRef(null), ne = d(N, V), { setCollection: ge, registryRef: he } = ne, W = w.useRef(F);
      oy(W.current, F) || (W.current = F);
      const D = W.current, I = w.useCallback(
        (X) => {
          const we = he.current;
          X ? we.set(X, {
            ...W.current,
            element: X
          }) : re.current && we.delete(re.current);
        },
        [he]
      ), J = Fe(G, I, re);
      tt(() => {
        const X = re.current, we = he.current;
        X && we.has(X) && we.set(X, { ...D, element: X });
      }, [D, he]);
      const se = w.useRef(null);
      return w.useEffect(() => {
        const X = re.current, we = se.current;
        (we?.element ?? null) === X && (!X || we?.itemData === D) || (se.current = X ? { element: X, itemData: D } : null, ge((je) => {
          const Xe = new fs(je);
          return we && we.element !== X && Xe.delete(we.element), X && Xe.set(X, { ...D, element: X }), Xe.sort(ws);
        }));
      }), w.useEffect(() => () => {
        const X = se.current;
        se.current = null, X && ge((we) => {
          if (!we.has(X.element))
            return we;
          const je = new fs(we);
          return je.delete(X.element), je;
        });
      }, [ge]), /* @__PURE__ */ h.jsx(E, { [A]: "", ref: J, children: ee });
    }
  );
  M.displayName = N;
  function Y() {
    return w.useState(new fs());
  }
  ft(Y, "useInitCollection");
  function H(q) {
    const { collection: G } = p(l + "CollectionConsumer", q);
    return G;
  }
  ft(H, "useCollection");
  function L(q) {
    const { getCollection: G } = d(l + "CollectionConsumer", q);
    return G;
  }
  return ft(L, "useGetCollection"), [
    { Provider: b, Slot: _, ItemSlot: M },
    {
      createCollectionScope: c,
      useCollection: H,
      useGetCollection: L,
      useInitCollection: Y
    }
  ];
}
ft(u5, "createCollection");
function oy(l, r) {
  if (l === r) return !0;
  if (typeof l != "object" || typeof r != "object" || l == null || r == null) return !1;
  const s = Object.keys(l), c = Object.keys(r);
  if (s.length !== c.length) return !1;
  for (const u of s)
    if (!Object.prototype.hasOwnProperty.call(r, u) || l[u] !== r[u]) return !1;
  return !0;
}
ft(oy, "shallowEqual");
function ry(l, r) {
  return !!(r.compareDocumentPosition(l) & Node.DOCUMENT_POSITION_PRECEDING);
}
ft(ry, "isElementPreceding");
function iy(l) {
  let r;
  for (const s of l.keys()) {
    if (r) {
      const c = r.compareDocumentPosition(s);
      if (!(c & Node.DOCUMENT_POSITION_DISCONNECTED) && c & Node.DOCUMENT_POSITION_PRECEDING)
        return !1;
    }
    r = s;
  }
  return !0;
}
ft(iy, "isInDocumentOrder");
function ws(l, r) {
  return !l[1].element || !r[1].element ? 0 : ry(l[1].element, r[1].element) ? -1 : 1;
}
ft(ws, "sortByDocumentPosition");
function sy(l) {
  return new MutationObserver((s) => {
    for (const c of s)
      if (c.type === "childList") {
        l();
        return;
      }
  });
}
ft(sy, "getChildListObserver");
var f5 = Object.defineProperty, d5 = (l, r) => f5(l, "name", { value: r, configurable: !0 }), m5 = {
  LTR: "ltr"
}, h5 = w.createContext(void 0);
function cy(l) {
  const r = w.useContext(h5);
  return l || r || m5.LTR;
}
d5(cy, "useDirection");
var g5 = Object.defineProperty, p5 = (l, r) => g5(l, "name", { value: r, configurable: !0 }), Dp = Co[" useInsertionEffect ".trim().toString()];
function jn(l) {
  const r = w.useRef(l);
  return typeof Dp == "function" ? Dp(() => {
    r.current = l;
  }) : tt(() => {
    r.current = l;
  }), w.useMemo(() => ((...s) => r.current?.(...s)), []);
}
p5(jn, "useCallbackRef");
var v5 = Object.defineProperty, pt = (l, r) => v5(l, "name", { value: r, configurable: !0 }), nd = "dismissableLayer.update", y5 = "dismissableLayer.pointerDownOutside", b5 = "dismissableLayer.focusOutside", kp, uy = w.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set(),
  // Outside elements that belong to a layer's own dismiss affordance (eg, a
  // dialog overlay). Pressing them should dismiss the layer regardless of
  // whether or not they stop propagation.
  //
  // See https://github.com/radix-ui/primitives/issues/3346
  dismissableSurfaces: /* @__PURE__ */ new Set()
}), fy = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ pt(function(r, s) {
    const {
      disableOutsidePointerEvents: c = !1,
      deferPointerDownOutside: u = !1,
      onEscapeKeyDown: d,
      onPointerDownOutside: m,
      onFocusOutside: p,
      onInteractOutside: b,
      onDismiss: y,
      ...x
    } = r, g = w.useContext(uy), [S, _] = w.useState(null), N = S?.ownerDocument ?? globalThis?.document, [, A] = w.useState({}), E = Fe(s, _), M = Array.from(g.layers), [Y] = [
      ...g.layersWithOutsidePointerEventsDisabled
    ].slice(-1), H = Y ? M.indexOf(Y) : -1, L = S ? M.indexOf(S) : -1, P = g.layersWithOutsidePointerEventsDisabled.size > 0, q = L >= H, G = w.useRef(!1), V = my(
      (ne) => {
        m?.(ne), b?.(ne), ne.defaultPrevented || y?.();
      },
      {
        ownerDocument: N,
        deferPointerDownOutside: u,
        isDeferredPointerDownOutsideRef: G,
        dismissableSurfaces: g.dismissableSurfaces,
        shouldHandlePointerDownOutside: w.useCallback(
          (ne) => {
            if (!(ne instanceof Node))
              return !1;
            const ge = [...g.branches].some(
              (he) => he.contains(ne)
            );
            return q && !ge;
          },
          [g.branches, q]
        )
      }
    ), ee = hy((ne) => {
      if (u && G.current)
        return;
      const ge = ne.target;
      [...g.branches].some((W) => W.contains(ge)) || (p?.(ne), b?.(ne), ne.defaultPrevented || y?.());
    }, N), F = S ? L === M.length - 1 : !1, re = jn((ne) => {
      ne.key === "Escape" && (d?.(ne), !ne.defaultPrevented && y && (ne.preventDefault(), y()));
    });
    return w.useEffect(() => {
      if (F)
        return N.addEventListener("keydown", re, { capture: !0 }), () => N.removeEventListener("keydown", re, { capture: !0 });
    }, [N, F, re]), w.useEffect(() => {
      if (S)
        return c && (g.layersWithOutsidePointerEventsDisabled.size === 0 && (kp = N.body.style.pointerEvents, N.body.style.pointerEvents = "none"), g.layersWithOutsidePointerEventsDisabled.add(S)), g.layers.add(S), ad(), () => {
          c && (g.layersWithOutsidePointerEventsDisabled.delete(S), g.layersWithOutsidePointerEventsDisabled.size === 0 && (N.body.style.pointerEvents = kp));
        };
    }, [S, N, c, g]), w.useEffect(() => () => {
      S && (g.layers.delete(S), g.layersWithOutsidePointerEventsDisabled.delete(S), ad());
    }, [S, g]), w.useEffect(() => {
      const ne = /* @__PURE__ */ pt(() => A({}), "handleUpdate");
      return document.addEventListener(nd, ne), () => document.removeEventListener(nd, ne);
    }, []), /* @__PURE__ */ h.jsx(
      $e.div,
      {
        ...x,
        ref: E,
        style: {
          pointerEvents: P ? q ? "auto" : "none" : void 0,
          ...r.style
        },
        onFocusCapture: Pe(r.onFocusCapture, ee.onFocusCapture),
        onBlurCapture: Pe(r.onBlurCapture, ee.onBlurCapture),
        onPointerDownCapture: Pe(
          r.onPointerDownCapture,
          V.onPointerDownCapture
        )
      }
    );
  }, "DismissableLayer")
);
function dy() {
  const l = w.useContext(uy), [r, s] = w.useState(null);
  return w.useEffect(() => {
    if (r)
      return l.dismissableSurfaces.add(r), () => {
        l.dismissableSurfaces.delete(r);
      };
  }, [r, l.dismissableSurfaces]), s;
}
pt(dy, "useDismissableLayerSurface");
var x5 = /* @__PURE__ */ pt(() => !0, "IS_TRUE");
function my(l, r) {
  const {
    ownerDocument: s = globalThis?.document,
    deferPointerDownOutside: c = !1,
    isDeferredPointerDownOutsideRef: u,
    dismissableSurfaces: d,
    shouldHandlePointerDownOutside: m = x5
  } = r, p = jn(l), b = w.useRef(!1), y = w.useRef(!1), x = w.useRef(/* @__PURE__ */ new Map()), g = w.useRef(() => {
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
    function N(H) {
      if (!y.current)
        return;
      const L = H.target;
      L instanceof Node && [...d].some((q) => q.contains(L)) || x.current.set(H.type, !0), H.type === "click" && window.setTimeout(() => {
        y.current && g.current();
      }, 0);
    }
    pt(N, "handleInteractionCapture");
    function A(H) {
      y.current && x.current.set(H.type, !1);
    }
    pt(A, "handleInteractionBubble");
    const E = /* @__PURE__ */ pt((H) => {
      if (H.target && !b.current) {
        let L = function() {
          s.removeEventListener("click", g.current);
          const q = _();
          S(), q || Nd(
            y5,
            p,
            P,
            { discrete: !0 }
          );
        };
        if (pt(L, "handleAndDispatchPointerDownOutsideEvent"), !m(H.target)) {
          s.removeEventListener("click", g.current), S(), b.current = !1;
          return;
        }
        const P = { originalEvent: H };
        y.current = !0, u.current = c && H.button === 0, x.current.clear(), !c || H.button !== 0 ? L() : (s.removeEventListener("click", g.current), g.current = L, s.addEventListener("click", g.current, { once: !0 }));
      } else
        s.removeEventListener("click", g.current), S();
      b.current = !1;
    }, "handlePointerDown"), M = [
      "pointerup",
      "mousedown",
      "mouseup",
      "touchstart",
      "touchend",
      "click"
    ];
    for (const H of M)
      s.addEventListener(H, N, !0), s.addEventListener(H, A);
    const Y = window.setTimeout(() => {
      s.addEventListener("pointerdown", E);
    }, 0);
    return () => {
      window.clearTimeout(Y), s.removeEventListener("pointerdown", E), s.removeEventListener("click", g.current);
      for (const H of M)
        s.removeEventListener(H, N, !0), s.removeEventListener(H, A);
    };
  }, [
    s,
    p,
    c,
    u,
    d,
    m
  ]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: /* @__PURE__ */ pt(() => b.current = !0, "onPointerDownCapture")
  };
}
pt(my, "usePointerDownOutside");
function hy(l, r = globalThis?.document) {
  const s = jn(l), c = w.useRef(!1);
  return w.useEffect(() => {
    const u = /* @__PURE__ */ pt((d) => {
      d.target && !c.current && Nd(b5, s, { originalEvent: d }, {
        discrete: !1
      });
    }, "handleFocus");
    return r.addEventListener("focusin", u), () => r.removeEventListener("focusin", u);
  }, [r, s]), {
    onFocusCapture: /* @__PURE__ */ pt(() => c.current = !0, "onFocusCapture"),
    onBlurCapture: /* @__PURE__ */ pt(() => c.current = !1, "onBlurCapture")
  };
}
pt(hy, "useFocusOutside");
function ad() {
  const l = new CustomEvent(nd);
  document.dispatchEvent(l);
}
pt(ad, "dispatchUpdate");
function Nd(l, r, s, { discrete: c }) {
  const u = s.originalEvent.target, d = new CustomEvent(l, { bubbles: !1, cancelable: !0, detail: s });
  r && u.addEventListener(l, r, { once: !0 }), c ? Kv(u, d) : u.dispatchEvent(d);
}
pt(Nd, "handleAndDispatchCustomEvent");
var w5 = Object.defineProperty, Td = (l, r) => w5(l, "name", { value: r, configurable: !0 }), ds = 0, ho = null;
function S5(l) {
  return Vs(), l.children;
}
Td(S5, "FocusGuards");
function Vs() {
  w.useEffect(() => {
    ho || (ho = { start: ld(), end: ld() });
    const { start: l, end: r } = ho;
    return document.body.firstElementChild !== l && document.body.insertAdjacentElement("afterbegin", l), document.body.lastElementChild !== r && document.body.insertAdjacentElement("beforeend", r), ds++, () => {
      ds === 1 && (ho?.start.remove(), ho?.end.remove(), ho = null), ds = Math.max(0, ds - 1);
    };
  }, []);
}
Td(Vs, "useFocusGuards");
function ld() {
  const l = document.createElement("span");
  return l.setAttribute("data-radix-focus-guard", ""), l.tabIndex = 0, l.style.outline = "none", l.style.opacity = "0", l.style.position = "fixed", l.style.pointerEvents = "none", l;
}
Td(ld, "createFocusGuard");
var C5 = Object.defineProperty, st = (l, r) => C5(l, "name", { value: r, configurable: !0 }), Bf = "focusScope.autoFocusOnMount", Vf = "focusScope.autoFocusOnUnmount", Up = { bubbles: !1, cancelable: !0 }, gy = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ st(function(r, s) {
    const {
      loop: c = !1,
      trapped: u = !1,
      branches: d,
      onMountAutoFocus: m,
      onUnmountAutoFocus: p,
      ...b
    } = r, [y, x] = w.useState(null), g = jn(m), S = jn(p), _ = w.useRef(null), N = Fe(s, x), A = w.useRef(d);
    w.useEffect(() => {
      A.current = d;
    });
    const E = w.useCallback(
      (H) => H ? y?.contains(H) ? !0 : !!A.current?.some((L) => L.contains(H)) : !1,
      [y]
    ), M = w.useRef({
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
        let H = function(G) {
          if (M.paused || !y) return;
          const V = G.target;
          E(V) ? _.current = V : Wn(_.current, { select: !0 });
        }, L = function(G) {
          if (M.paused || !y) return;
          const V = G.relatedTarget;
          V !== null && (E(V) || Wn(_.current, { select: !0 }));
        }, P = function(G) {
          if (document.activeElement === document.body)
            for (const ee of G)
              ee.removedNodes.length > 0 && Wn(y);
        };
        st(H, "handleFocusIn"), st(L, "handleFocusOut"), st(P, "handleMutations"), document.addEventListener("focusin", H), document.addEventListener("focusout", L);
        const q = new MutationObserver(P);
        return y && q.observe(y, { childList: !0, subtree: !0 }), () => {
          document.removeEventListener("focusin", H), document.removeEventListener("focusout", L), q.disconnect();
        };
      }
    }, [u, y, M.paused, E]), w.useEffect(() => {
      if (y) {
        Hp.add(M);
        const H = document.activeElement;
        if (!y.contains(H)) {
          const P = new CustomEvent(Bf, Up);
          y.addEventListener(Bf, g), y.dispatchEvent(P), P.defaultPrevented || (by(_y(Od(y)), { select: !0 }), document.activeElement === H && Wn(y));
        }
        return () => {
          y.removeEventListener(Bf, g);
          const P = y.ownerDocument, q = CustomEvent;
          setTimeout(() => {
            const G = new q(Vf, Up);
            y.addEventListener(Vf, S), y.dispatchEvent(G), G.defaultPrevented || Wn(H ?? P.body, { select: !0 }), y.removeEventListener(Vf, S), Hp.remove(M);
          }, 0);
        };
      }
    }, [y, g, S, M]);
    const Y = w.useCallback(
      (H) => {
        if (!c && !u || M.paused) return;
        const L = H.key === "Tab" && !H.altKey && !H.ctrlKey && !H.metaKey, P = document.activeElement;
        if (L && P) {
          const q = H.currentTarget, [G, V] = xy(q);
          G && V ? !H.shiftKey && P === V ? (H.preventDefault(), c && Wn(G, { select: !0 })) : H.shiftKey && P === G && (H.preventDefault(), c && Wn(V, { select: !0 })) : P === q && H.preventDefault();
        }
      },
      [c, u, M.paused]
    );
    return /* @__PURE__ */ h.jsx($e.div, { tabIndex: -1, ...b, ref: N, onKeyDown: Y });
  }, "FocusScope")
), py = w.createContext(null);
function vy({ registry: l, children: r }) {
  return l ? /* @__PURE__ */ h.jsx(py.Provider, { value: l, children: r }) : r;
}
st(vy, "FocusScopeBranchProvider");
function yy() {
  const [l, r] = w.useState([]), s = w.useMemo(
    () => ({
      add: /* @__PURE__ */ st((c) => r((u) => u.includes(c) ? u : [...u, c]), "add"),
      remove: /* @__PURE__ */ st((c) => r((u) => u.filter((d) => d !== c)), "remove")
    }),
    []
  );
  return { nodes: l, registry: s };
}
st(yy, "useFocusScopeBranchRegistry");
function _5(l) {
  const r = w.useContext(py);
  w.useEffect(() => {
    if (!(!l || !r))
      return r.add(l), () => r.remove(l);
  }, [l, r]);
}
st(_5, "useFocusScopeBranch");
function by(l, { select: r = !1 } = {}) {
  const s = document.activeElement;
  for (const c of l)
    if (Wn(c, { select: r }), document.activeElement !== s) return;
}
st(by, "focusFirst");
function xy(l) {
  const r = Od(l), s = od(r, l), c = od(r.reverse(), l);
  return [s, c];
}
st(xy, "getTabbableEdges");
function Od(l) {
  const r = [], c = l.ownerDocument.createTreeWalker(l, NodeFilter.SHOW_ELEMENT, {
    acceptNode: /* @__PURE__ */ st((u) => {
      const d = u.tagName === "INPUT" && u.type === "hidden";
      return u.disabled || u.hidden || d ? NodeFilter.FILTER_SKIP : u.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }, "acceptNode")
  });
  for (; c.nextNode(); )
    r.push(c.currentNode);
  return r;
}
st(Od, "getTabbableCandidates");
function od(l, r) {
  const s = typeof r.checkVisibility == "function" && r.checkVisibility({ checkVisibilityCSS: !0 });
  for (const c of l)
    if (!(s ? !c.checkVisibility({ checkVisibilityCSS: !0 }) : wy(c, { upTo: r })))
      return c;
}
st(od, "findVisible");
function wy(l, { upTo: r }) {
  if (getComputedStyle(l).visibility === "hidden") return !0;
  for (; l; ) {
    if (r !== void 0 && l === r) return !1;
    if (getComputedStyle(l).display === "none") return !0;
    l = l.parentElement;
  }
  return !1;
}
st(wy, "isHidden");
function Sy(l) {
  return l.tagName === "INPUT" && typeof l.select == "function";
}
st(Sy, "isSelectableInput");
function Wn(l, { select: r = !1 } = {}) {
  if (l && l.focus) {
    const c = (l.ownerDocument ?? document).activeElement;
    l.focus({ preventScroll: !0 }), l !== c && Sy(l) && r && l.select();
  }
}
st(Wn, "focus");
var Hp = Cy();
function Cy() {
  let l = [];
  return {
    add(r) {
      const s = l[0];
      r !== s && s?.pause(), l = rd(l, r), l.unshift(r);
    },
    remove(r) {
      l = rd(l, r), l[0]?.resume();
    }
  };
}
st(Cy, "createFocusScopesStack");
function rd(l, r) {
  const s = [...l], c = s.indexOf(r);
  return c !== -1 && s.splice(c, 1), s;
}
st(rd, "arrayRemove");
function _y(l) {
  return l.filter((r) => r.tagName !== "A");
}
st(_y, "removeLinks");
var E5 = Object.defineProperty, N5 = (l, r) => E5(l, "name", { value: r, configurable: !0 }), T5 = Co[" useId ".trim().toString()] || (() => {
}), O5 = 0;
function bo(l) {
  const [r, s] = w.useState(T5());
  return tt(() => {
    l || s((c) => c ?? String(O5++));
  }, [l]), l || (r ? `radix-${r}` : "");
}
N5(bo, "useId");
const A5 = ["top", "right", "bottom", "left"], Va = Math.min, ta = Math.max, Ms = Math.round, ms = Math.floor, na = (l) => ({
  x: l,
  y: l
}), R5 = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function Ey(l, r, s) {
  return ta(l, Va(r, s));
}
function aa(l, r) {
  return typeof l == "function" ? l(r) : l;
}
function Ya(l) {
  return l.split("-")[0];
}
function Eo(l) {
  return l.split("-")[1];
}
function Ad(l) {
  return l === "x" ? "y" : "x";
}
function Rd(l) {
  return l === "y" ? "height" : "width";
}
function zn(l) {
  const r = l[0];
  return r === "t" || r === "b" ? "y" : "x";
}
function zd(l) {
  return Ad(zn(l));
}
function z5(l, r, s) {
  s === void 0 && (s = !1);
  const c = Eo(l), u = zd(l), d = Rd(u);
  let m = u === "x" ? c === (s ? "end" : "start") ? "right" : "left" : c === "start" ? "bottom" : "top";
  return r.reference[d] > r.floating[d] && (m = Ds(m)), [m, Ds(m)];
}
function j5(l) {
  const r = Ds(l);
  return [id(l), r, id(r)];
}
function id(l) {
  return l.includes("start") ? l.replace("start", "end") : l.replace("end", "start");
}
const Lp = ["left", "right"], Bp = ["right", "left"], M5 = ["top", "bottom"], D5 = ["bottom", "top"];
function k5(l, r, s) {
  switch (l) {
    case "top":
    case "bottom":
      return s ? r ? Bp : Lp : r ? Lp : Bp;
    case "left":
    case "right":
      return r ? M5 : D5;
    default:
      return [];
  }
}
function U5(l, r, s, c) {
  const u = Eo(l);
  let d = k5(Ya(l), s === "start", c);
  return u && (d = d.map((m) => m + "-" + u), r && (d = d.concat(d.map(id)))), d;
}
function Ds(l) {
  const r = Ya(l);
  return R5[r] + l.slice(r.length);
}
function H5(l) {
  var r, s, c, u;
  return {
    top: (r = l.top) != null ? r : 0,
    right: (s = l.right) != null ? s : 0,
    bottom: (c = l.bottom) != null ? c : 0,
    left: (u = l.left) != null ? u : 0
  };
}
function Ny(l) {
  return typeof l != "number" ? H5(l) : {
    top: l,
    right: l,
    bottom: l,
    left: l
  };
}
function ks(l) {
  const {
    x: r,
    y: s,
    width: c,
    height: u
  } = l;
  return {
    width: c,
    height: u,
    top: s,
    left: r,
    right: r + c,
    bottom: s + u,
    x: r,
    y: s
  };
}
function Vp(l, r, s) {
  let {
    reference: c,
    floating: u
  } = l;
  const d = zn(r), m = zd(r), p = Rd(m), b = Ya(r), y = d === "y", x = c.x + c.width / 2 - u.width / 2, g = c.y + c.height / 2 - u.height / 2, S = c[p] / 2 - u[p] / 2;
  let _;
  switch (b) {
    case "top":
      _ = {
        x,
        y: c.y - u.height
      };
      break;
    case "bottom":
      _ = {
        x,
        y: c.y + c.height
      };
      break;
    case "right":
      _ = {
        x: c.x + c.width,
        y: g
      };
      break;
    case "left":
      _ = {
        x: c.x - u.width,
        y: g
      };
      break;
    default:
      _ = {
        x: c.x,
        y: c.y
      };
  }
  const N = Eo(r);
  return N && (_[m] += S * (N === "end" ? 1 : -1) * (s && y ? -1 : 1)), _;
}
async function L5(l, r) {
  var s;
  r === void 0 && (r = {});
  const {
    x: c,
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
  } = aa(r, l), N = Ny(_), E = p[S ? g === "floating" ? "reference" : "floating" : g], M = ks(await d.getClippingRect({
    element: (s = await (d.isElement == null ? void 0 : d.isElement(E))) == null || s ? E : E.contextElement || await (d.getDocumentElement == null ? void 0 : d.getDocumentElement(p.floating)),
    boundary: y,
    rootBoundary: x,
    strategy: b
  })), Y = g === "floating" ? {
    x: c,
    y: u,
    width: m.floating.width,
    height: m.floating.height
  } : m.reference, H = await (d.getOffsetParent == null ? void 0 : d.getOffsetParent(p.floating)), L = await (d.isElement == null ? void 0 : d.isElement(H)) && await (d.getScale == null ? void 0 : d.getScale(H)) || {
    x: 1,
    y: 1
  }, P = ks(d.convertOffsetParentRelativeRectToViewportRelativeRect ? await d.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: p,
    rect: Y,
    offsetParent: H,
    strategy: b
  }) : Y);
  return {
    top: (M.top - P.top + N.top) / L.y,
    bottom: (P.bottom - M.bottom + N.bottom) / L.y,
    left: (M.left - P.left + N.left) / L.x,
    right: (P.right - M.right + N.right) / L.x
  };
}
const B5 = 50, V5 = async (l, r, s) => {
  const {
    placement: c = "bottom",
    strategy: u = "absolute",
    middleware: d = [],
    platform: m
  } = s, p = m.detectOverflow ? m : {
    ...m,
    detectOverflow: L5
  }, b = await (m.isRTL == null ? void 0 : m.isRTL(r));
  let y = await m.getElementRects({
    reference: l,
    floating: r,
    strategy: u
  }), {
    x,
    y: g
  } = Vp(y, c, b), S = c, _ = 0;
  const N = {};
  for (let A = 0; A < d.length; A++) {
    const E = d[A];
    if (!E)
      continue;
    const {
      name: M,
      fn: Y
    } = E, {
      x: H,
      y: L,
      data: P,
      reset: q
    } = await Y({
      x,
      y: g,
      initialPlacement: c,
      placement: S,
      strategy: u,
      middlewareData: N,
      rects: y,
      platform: p,
      elements: {
        reference: l,
        floating: r
      }
    });
    x = H ?? x, g = L ?? g, N[M] = {
      ...N[M],
      ...P
    }, q && _ < B5 && (_++, typeof q == "object" && (q.placement && (S = q.placement), q.rects && (y = q.rects === !0 ? await m.getElementRects({
      reference: l,
      floating: r,
      strategy: u
    }) : q.rects), {
      x,
      y: g
    } = Vp(y, S, b)), A = -1);
  }
  return {
    x,
    y: g,
    placement: S,
    strategy: u,
    middlewareData: N
  };
}, Y5 = (l) => ({
  name: "arrow",
  options: l,
  async fn(r) {
    const {
      x: s,
      y: c,
      placement: u,
      rects: d,
      platform: m,
      elements: p,
      middlewareData: b
    } = r, {
      element: y,
      padding: x = 0
    } = aa(l, r) || {};
    if (y == null)
      return {};
    const g = Ny(x), S = {
      x: s,
      y: c
    }, _ = zd(u), N = Rd(_), A = await m.getDimensions(y), E = _ === "y", M = E ? "top" : "left", Y = E ? "bottom" : "right", H = E ? "clientHeight" : "clientWidth", L = d.reference[N] + d.reference[_] - S[_] - d.floating[N], P = S[_] - d.reference[_], q = await (m.getOffsetParent == null ? void 0 : m.getOffsetParent(y));
    let G = q ? q[H] : 0;
    (!G || !await (m.isElement == null ? void 0 : m.isElement(q))) && (G = p.floating[H] || d.floating[N]);
    const V = L / 2 - P / 2, ee = G / 2 - A[N] / 2 - 1, F = Va(g[M], ee), re = Va(g[Y], ee), ne = G - A[N] - re, ge = G / 2 - A[N] / 2 + V, he = Ey(F, ge, ne), W = !b.arrow && Eo(u) != null && ge !== he && d.reference[N] / 2 - (ge < F ? F : re) - A[N] / 2 < 0, D = W ? ge < F ? ge - F : ge - ne : 0;
    return {
      [_]: S[_] + D,
      data: {
        [_]: he,
        centerOffset: ge - he - D,
        ...W && {
          alignmentOffset: D
        }
      },
      reset: W
    };
  }
}), q5 = function(l) {
  return l === void 0 && (l = {}), {
    name: "flip",
    options: l,
    async fn(r) {
      var s, c;
      const {
        placement: u,
        middlewareData: d,
        rects: m,
        initialPlacement: p,
        platform: b,
        elements: y
      } = r, {
        mainAxis: x = !0,
        crossAxis: g = !0,
        fallbackPlacements: S,
        fallbackStrategy: _ = "bestFit",
        fallbackAxisSideDirection: N = "none",
        flipAlignment: A = !0,
        ...E
      } = aa(l, r);
      if ((s = d.arrow) != null && s.alignmentOffset)
        return {};
      const M = Ya(u), Y = zn(p), H = Ya(p) === p, L = await (b.isRTL == null ? void 0 : b.isRTL(y.floating)), P = S || (H || !A ? [Ds(p)] : j5(p)), q = N !== "none";
      !S && q && P.push(...U5(p, A, N, L));
      const G = [p, ...P], V = await b.detectOverflow(r, E), ee = [];
      let F = ((c = d.flip) == null ? void 0 : c.overflows) || [];
      if (x && ee.push(V[M]), g) {
        const he = z5(u, m, L);
        ee.push(V[he[0]], V[he[1]]);
      }
      if (F = [...F, {
        placement: u,
        overflows: ee
      }], !ee.every((he) => he <= 0)) {
        var re, ne;
        const he = (((re = d.flip) == null ? void 0 : re.index) || 0) + 1, W = G[he];
        if (W && (!(g === "alignment" ? Y !== zn(W) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        F.every((J) => zn(J.placement) === Y ? J.overflows[0] > 0 : !0)))
          return {
            data: {
              index: he,
              overflows: F
            },
            reset: {
              placement: W
            }
          };
        let D = (ne = F.filter((I) => I.overflows[0] <= 0).sort((I, J) => I.overflows[1] - J.overflows[1])[0]) == null ? void 0 : ne.placement;
        if (!D)
          switch (_) {
            case "bestFit": {
              var ge;
              const I = (ge = F.filter((J) => {
                if (q) {
                  const se = zn(J.placement);
                  return se === Y || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  se === "y";
                }
                return !0;
              }).map((J) => [J.placement, J.overflows.filter((se) => se > 0).reduce((se, X) => se + X, 0)]).sort((J, se) => J[1] - se[1])[0]) == null ? void 0 : ge[0];
              I && (D = I);
              break;
            }
            case "initialPlacement":
              D = p;
              break;
          }
        if (u !== D)
          return {
            reset: {
              placement: D
            }
          };
      }
      return {};
    }
  };
};
function Yp(l, r) {
  return {
    top: l.top - r.height,
    right: l.right - r.width,
    bottom: l.bottom - r.height,
    left: l.left - r.width
  };
}
function qp(l) {
  return A5.some((r) => l[r] >= 0);
}
const G5 = function(l) {
  return l === void 0 && (l = {}), {
    name: "hide",
    options: l,
    async fn(r) {
      const {
        rects: s,
        platform: c
      } = r, {
        strategy: u = "referenceHidden",
        ...d
      } = aa(l, r);
      switch (u) {
        case "referenceHidden": {
          const m = await c.detectOverflow(r, {
            ...d,
            elementContext: "reference"
          }), p = Yp(m, s.reference);
          return {
            data: {
              referenceHiddenOffsets: p,
              referenceHidden: qp(p)
            }
          };
        }
        case "escaped": {
          const m = await c.detectOverflow(r, {
            ...d,
            altBoundary: !0
          }), p = Yp(m, s.floating);
          return {
            data: {
              escapedOffsets: p,
              escaped: qp(p)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, Ty = /* @__PURE__ */ new Set(["left", "top"]);
async function X5(l, r) {
  const {
    placement: s,
    platform: c,
    elements: u
  } = l, d = await (c.isRTL == null ? void 0 : c.isRTL(u.floating)), m = Ya(s), p = Eo(s), b = zn(s) === "y", y = Ty.has(m) ? -1 : 1, x = d && b ? -1 : 1, g = aa(r, l);
  let {
    mainAxis: S,
    crossAxis: _,
    alignmentAxis: N
  } = typeof g == "number" ? {
    mainAxis: g,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: g.mainAxis || 0,
    crossAxis: g.crossAxis || 0,
    alignmentAxis: g.alignmentAxis
  };
  return p && typeof N == "number" && (_ = p === "end" ? N * -1 : N), b ? {
    x: _ * x,
    y: S * y
  } : {
    x: S * y,
    y: _ * x
  };
}
const Q5 = function(l) {
  return l === void 0 && (l = 0), {
    name: "offset",
    options: l,
    async fn(r) {
      var s, c;
      const {
        x: u,
        y: d,
        placement: m,
        middlewareData: p
      } = r, b = await X5(r, l);
      return m === ((s = p.offset) == null ? void 0 : s.placement) && (c = p.arrow) != null && c.alignmentOffset ? {} : {
        x: u + b.x,
        y: d + b.y,
        data: {
          ...b,
          placement: m
        }
      };
    }
  };
}, Z5 = function(l) {
  return l === void 0 && (l = {}), {
    name: "shift",
    options: l,
    async fn(r) {
      const {
        x: s,
        y: c,
        placement: u,
        platform: d
      } = r, {
        mainAxis: m = !0,
        crossAxis: p = !1,
        limiter: b = {
          fn: (Y) => {
            let {
              x: H,
              y: L
            } = Y;
            return {
              x: H,
              y: L
            };
          }
        },
        ...y
      } = aa(l, r), x = {
        x: s,
        y: c
      }, g = await d.detectOverflow(r, y), S = zn(u), _ = Ad(S);
      let N = x[_], A = x[S];
      const E = (Y, H) => Ey(H + g[Y === "y" ? "top" : "left"], H, H - g[Y === "y" ? "bottom" : "right"]);
      m && (N = E(_, N)), p && (A = E(S, A));
      const M = b.fn({
        ...r,
        [_]: N,
        [S]: A
      });
      return {
        ...M,
        data: {
          x: M.x - s,
          y: M.y - c,
          enabled: {
            [_]: m,
            [S]: p
          }
        }
      };
    }
  };
}, K5 = function(l) {
  return l === void 0 && (l = {}), {
    options: l,
    fn(r) {
      var s, c;
      const {
        x: u,
        y: d,
        placement: m,
        rects: p,
        middlewareData: b
      } = r, {
        offset: y = 0,
        mainAxis: x = !0,
        crossAxis: g = !0
      } = aa(l, r), S = {
        x: u,
        y: d
      }, _ = zn(m), N = Ad(_);
      let A = S[N], E = S[_];
      const M = aa(y, r), Y = typeof M == "number" ? {
        mainAxis: M,
        crossAxis: 0
      } : {
        mainAxis: (s = M.mainAxis) != null ? s : 0,
        crossAxis: (c = M.crossAxis) != null ? c : 0
      };
      if (x) {
        const P = N === "y" ? "height" : "width", q = p.reference[N] - p.floating[P] + Y.mainAxis, G = p.reference[N] + p.reference[P] - Y.mainAxis;
        A < q ? A = q : A > G && (A = G);
      }
      if (g) {
        var H, L;
        const P = N === "y" ? "width" : "height", q = Ty.has(Ya(m)), G = p.reference[_] - p.floating[P] + (q && ((H = b.offset) == null ? void 0 : H[_]) || 0) + (q ? 0 : Y.crossAxis), V = p.reference[_] + p.reference[P] + (q ? 0 : ((L = b.offset) == null ? void 0 : L[_]) || 0) - (q ? Y.crossAxis : 0);
        E < G ? E = G : E > V && (E = V);
      }
      return {
        [N]: A,
        [_]: E
      };
    }
  };
}, P5 = function(l) {
  return l === void 0 && (l = {}), {
    name: "size",
    options: l,
    async fn(r) {
      const {
        placement: s,
        rects: c,
        platform: u,
        elements: d
      } = r, {
        apply: m = () => {
        },
        ...p
      } = aa(l, r), b = await u.detectOverflow(r, p), y = Ya(s), x = Eo(s), g = zn(s) === "y", {
        width: S,
        height: _
      } = c.floating;
      let N, A;
      y === "top" || y === "bottom" ? (N = y, A = x === (await (u.isRTL == null ? void 0 : u.isRTL(d.floating)) ? "start" : "end") ? "left" : "right") : (A = y, N = x === "end" ? "top" : "bottom");
      const E = _ - b.top - b.bottom, M = S - b.left - b.right, Y = Va(_ - b[N], E), H = Va(S - b[A], M), L = r.middlewareData.shift, P = !L;
      let q = Y, G = H;
      L != null && L.enabled.x && (G = M), L != null && L.enabled.y && (q = E), P && !x && (g ? G = S - 2 * ta(b.left, b.right) : q = _ - 2 * ta(b.top, b.bottom)), await m({
        ...r,
        availableWidth: G,
        availableHeight: q
      });
      const V = await u.getDimensions(d.floating);
      return S !== V.width || _ !== V.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Ys() {
  return typeof window < "u";
}
function No(l) {
  return Oy(l) ? (l.nodeName || "").toLowerCase() : "#document";
}
function Bt(l) {
  var r;
  return (l == null || (r = l.ownerDocument) == null ? void 0 : r.defaultView) || window;
}
function ra(l) {
  var r;
  return (r = (Oy(l) ? l.ownerDocument : l.document) || window.document) == null ? void 0 : r.documentElement;
}
function Oy(l) {
  return Ys() ? l instanceof Node || l instanceof Bt(l).Node : !1;
}
function Mn(l) {
  return Ys() ? l instanceof Element || l instanceof Bt(l).Element : !1;
}
function Ga(l) {
  return Ys() ? l instanceof HTMLElement || l instanceof Bt(l).HTMLElement : !1;
}
function Gp(l) {
  return !Ys() || typeof ShadowRoot > "u" ? !1 : l instanceof ShadowRoot || l instanceof Bt(l).ShadowRoot;
}
function qs(l) {
  const {
    overflow: r,
    overflowX: s,
    overflowY: c,
    display: u
  } = Dn(l);
  return /auto|scroll|overlay|hidden|clip/.test(r + c + s) && u !== "inline" && u !== "contents";
}
function J5(l) {
  return /^(table|td|th)$/.test(No(l));
}
function Gs(l) {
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
const I5 = /transform|translate|scale|rotate|perspective|filter/, F5 = /paint|layout|strict|content/, gl = (l) => !!l && l !== "none";
let Yf;
function jd(l) {
  const r = Mn(l) ? Dn(l) : l;
  return gl(r.transform) || gl(r.translate) || gl(r.scale) || gl(r.rotate) || gl(r.perspective) || !Md() && (gl(r.backdropFilter) || gl(r.filter)) || I5.test(r.willChange || "") || F5.test(r.contain || "");
}
function $5(l) {
  let r = pl(l);
  for (; Ga(r) && !Nr(r); ) {
    if (jd(r))
      return r;
    if (Gs(r))
      return null;
    r = pl(r);
  }
  return null;
}
function Md() {
  return Yf == null && (Yf = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Yf;
}
function Nr(l) {
  return /^(html|body|#document)$/.test(No(l));
}
function Dn(l) {
  return Bt(l).getComputedStyle(l);
}
function Xs(l) {
  return Mn(l) ? {
    scrollLeft: l.scrollLeft,
    scrollTop: l.scrollTop
  } : {
    scrollLeft: l.scrollX,
    scrollTop: l.scrollY
  };
}
function pl(l) {
  if (No(l) === "html")
    return l;
  const r = (
    // Step into the shadow DOM of the parent of a slotted node.
    l.assignedSlot || // DOM Element detected.
    l.parentNode || // ShadowRoot detected.
    Gp(l) && l.host || // Fallback.
    ra(l)
  );
  return Gp(r) ? r.host : r;
}
function Ay(l) {
  const r = pl(l);
  return Nr(r) ? (l.ownerDocument || l).body : Ga(r) && qs(r) ? r : Ay(r);
}
function Tr(l, r, s) {
  var c;
  r === void 0 && (r = []), s === void 0 && (s = !0);
  const u = Ay(l), d = u === ((c = l.ownerDocument) == null ? void 0 : c.body), m = Bt(u);
  if (d) {
    const p = sd(m);
    return r.concat(m, m.visualViewport || [], qs(u) ? u : [], p && s ? Tr(p) : []);
  } else
    return r.concat(u, Tr(u, [], s));
}
function sd(l) {
  return l.parent && Object.getPrototypeOf(l.parent) ? l.frameElement : null;
}
function Ry(l) {
  const r = Dn(l);
  let s = parseFloat(r.width) || 0, c = parseFloat(r.height) || 0;
  const u = Ga(l), d = u ? l.offsetWidth : s, m = u ? l.offsetHeight : c, p = Ms(s) !== d || Ms(c) !== m;
  return p && (s = d, c = m), {
    width: s,
    height: c,
    $: p
  };
}
function Dd(l) {
  return Mn(l) ? l : l.contextElement;
}
function xo(l) {
  const r = Dd(l);
  if (!Ga(r))
    return na(1);
  const s = r.getBoundingClientRect(), {
    width: c,
    height: u,
    $: d
  } = Ry(r);
  let m = (d ? Ms(s.width) : s.width) / c, p = (d ? Ms(s.height) : s.height) / u;
  return (!m || !Number.isFinite(m)) && (m = 1), (!p || !Number.isFinite(p)) && (p = 1), {
    x: m,
    y: p
  };
}
const W5 = /* @__PURE__ */ na(0);
function zy(l) {
  const r = Bt(l);
  return !Md() || !r.visualViewport ? W5 : {
    x: r.visualViewport.offsetLeft,
    y: r.visualViewport.offsetTop
  };
}
function eC(l, r, s) {
  return r === void 0 && (r = !1), !!s && r && s === Bt(l);
}
function vl(l, r, s, c) {
  r === void 0 && (r = !1), s === void 0 && (s = !1);
  const u = l.getBoundingClientRect(), d = Dd(l);
  let m = na(1);
  r && (c ? Mn(c) && (m = xo(c)) : m = xo(l));
  const p = eC(d, s, c) ? zy(d) : na(0);
  let b = (u.left + p.x) / m.x, y = (u.top + p.y) / m.y, x = u.width / m.x, g = u.height / m.y;
  if (d && c) {
    const S = Bt(d), _ = Mn(c) ? Bt(c) : c;
    let N = S, A = sd(N);
    for (; A && _ !== N; ) {
      const E = xo(A), M = A.getBoundingClientRect(), Y = Dn(A), H = M.left + (A.clientLeft + parseFloat(Y.paddingLeft)) * E.x, L = M.top + (A.clientTop + parseFloat(Y.paddingTop)) * E.y;
      b *= E.x, y *= E.y, x *= E.x, g *= E.y, b += H, y += L, N = Bt(A), A = sd(N);
    }
  }
  return ks({
    width: x,
    height: g,
    x: b,
    y
  });
}
function Qs(l, r) {
  const s = Xs(l).scrollLeft;
  return r ? r.left + s : vl(ra(l)).left + s;
}
function jy(l, r) {
  const s = l.getBoundingClientRect(), c = s.left + r.scrollLeft - Qs(l, s), u = s.top + r.scrollTop;
  return {
    x: c,
    y: u
  };
}
function tC(l) {
  let {
    elements: r,
    rect: s,
    offsetParent: c,
    strategy: u
  } = l;
  const d = u === "fixed", m = ra(c), p = r ? Gs(r.floating) : !1;
  if (c === m || p && d)
    return s;
  let b = {
    scrollLeft: 0,
    scrollTop: 0
  }, y = na(1);
  const x = na(0), g = Ga(c);
  if ((g || !d) && ((No(c) !== "body" || qs(m)) && (b = Xs(c)), g)) {
    const _ = vl(c);
    y = xo(c), x.x = _.x + c.clientLeft, x.y = _.y + c.clientTop;
  }
  const S = m && !g && !d ? jy(m, b) : na(0);
  return {
    width: s.width * y.x,
    height: s.height * y.y,
    x: s.x * y.x - b.scrollLeft * y.x + x.x + S.x,
    y: s.y * y.y - b.scrollTop * y.y + x.y + S.y
  };
}
function nC(l) {
  return l.getClientRects ? Array.from(l.getClientRects()) : [];
}
function aC(l) {
  const r = Xs(l), s = l.ownerDocument.body, c = ta(l.scrollWidth, l.clientWidth, s.scrollWidth, s.clientWidth), u = ta(l.scrollHeight, l.clientHeight, s.scrollHeight, s.clientHeight);
  let d = -r.scrollLeft + Qs(l);
  const m = -r.scrollTop;
  return Dn(s).direction === "rtl" && (d += ta(l.clientWidth, s.clientWidth) - c), {
    width: c,
    height: u,
    x: d,
    y: m
  };
}
const lC = 25;
function oC(l, r, s) {
  s === void 0 && (s = "viewport");
  const c = s === "layoutViewport", u = Bt(l), d = ra(l), m = u.visualViewport;
  let p = d.clientWidth, b = d.clientHeight, y = 0, x = 0;
  if (m) {
    const S = !Md() || r === "fixed";
    c ? S || (y = -m.offsetLeft, x = -m.offsetTop) : (p = m.width, b = m.height, S && (y = m.offsetLeft, x = m.offsetTop));
  }
  if (Qs(d) <= 0) {
    const S = d.ownerDocument, _ = S.body, N = getComputedStyle(_), A = S.compatMode === "CSS1Compat" && parseFloat(N.marginLeft) + parseFloat(N.marginRight) || 0, E = Math.abs(d.clientWidth - _.clientWidth - A), M = getComputedStyle(d).scrollbarGutter === "stable both-edges" ? E / 2 : E;
    M <= lC && (p -= M);
  }
  return {
    width: p,
    height: b,
    x: y,
    y: x
  };
}
function rC(l, r) {
  const s = vl(l, !0, r === "fixed"), c = s.top + l.clientTop, u = s.left + l.clientLeft, d = xo(l), m = l.clientWidth * d.x, p = l.clientHeight * d.y, b = u * d.x, y = c * d.y;
  return {
    width: m,
    height: p,
    x: b,
    y
  };
}
function Xp(l, r, s) {
  let c;
  if (r === "viewport" || r === "layoutViewport")
    c = oC(l, s, r);
  else if (r === "document")
    c = aC(ra(l));
  else if (Mn(r))
    c = rC(r, s);
  else {
    const u = zy(l);
    c = {
      x: r.x - u.x,
      y: r.y - u.y,
      width: r.width,
      height: r.height
    };
  }
  return ks(c);
}
function iC(l, r) {
  const s = r.get(l);
  if (s)
    return s;
  let c = Tr(l, [], !1).filter((p) => Mn(p) && No(p) !== "body"), u = null;
  const d = Dn(l).position === "fixed";
  let m = d ? pl(l) : l;
  for (; Mn(m) && !Nr(m); ) {
    const p = Dn(m), b = jd(m), y = u ? u.position : d ? "fixed" : "";
    !b && (y === "fixed" || y === "absolute" && p.position === "static") ? c = c.filter((g) => g !== m) : u = p, m = pl(m);
  }
  return r.set(l, c), c;
}
function sC(l) {
  let {
    element: r,
    boundary: s,
    rootBoundary: c,
    strategy: u
  } = l;
  const m = [...s === "clippingAncestors" ? Gs(r) ? [] : iC(r, this._c) : [].concat(s), c], p = Xp(r, m[0], u);
  let b = p.top, y = p.right, x = p.bottom, g = p.left;
  for (let S = 1; S < m.length; S++) {
    const _ = Xp(r, m[S], u);
    b = ta(_.top, b), y = Va(_.right, y), x = Va(_.bottom, x), g = ta(_.left, g);
  }
  return {
    width: y - g,
    height: x - b,
    x: g,
    y: b
  };
}
function cC(l) {
  const {
    width: r,
    height: s
  } = Ry(l);
  return {
    width: r,
    height: s
  };
}
function uC(l, r, s) {
  const c = Ga(r), u = ra(r), d = s === "fixed", m = vl(l, !0, d, r);
  let p = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const b = na(0);
  if ((c || !d) && ((No(r) !== "body" || qs(u)) && (p = Xs(r)), c)) {
    const S = vl(r, !0, d, r);
    b.x = S.x + r.clientLeft, b.y = S.y + r.clientTop;
  }
  !c && u && (b.x = Qs(u));
  const y = u && !c && !d ? jy(u, p) : na(0), x = m.left + p.scrollLeft - b.x - y.x, g = m.top + p.scrollTop - b.y - y.y;
  return {
    x,
    y: g,
    width: m.width,
    height: m.height
  };
}
function qf(l) {
  return Dn(l).position === "static";
}
function Qp(l, r) {
  if (!Ga(l) || Dn(l).position === "fixed")
    return null;
  if (r)
    return r(l);
  let s = l.offsetParent;
  return ra(l) === s && (s = s.ownerDocument.body), s;
}
function My(l, r) {
  const s = Bt(l);
  if (Gs(l))
    return s;
  if (!Ga(l)) {
    let u = pl(l);
    for (; u && !Nr(u); ) {
      if (Mn(u) && !qf(u))
        return u;
      u = pl(u);
    }
    return s;
  }
  let c = Qp(l, r);
  for (; c && J5(c) && qf(c); )
    c = Qp(c, r);
  return c && Nr(c) && qf(c) && !jd(c) ? s : c || $5(l) || s;
}
const fC = async function(l) {
  const r = this.getOffsetParent || My, s = this.getDimensions, c = await s(l.floating);
  return {
    reference: uC(l.reference, await r(l.floating), l.strategy),
    floating: {
      x: 0,
      y: 0,
      width: c.width,
      height: c.height
    }
  };
};
function dC(l) {
  return Dn(l).direction === "rtl";
}
const mC = {
  convertOffsetParentRelativeRectToViewportRelativeRect: tC,
  getDocumentElement: ra,
  getClippingRect: sC,
  getOffsetParent: My,
  getElementRects: fC,
  getClientRects: nC,
  getDimensions: cC,
  getScale: xo,
  isElement: Mn,
  isRTL: dC
};
function Dy(l, r) {
  return l.x === r.x && l.y === r.y && l.width === r.width && l.height === r.height;
}
function hC(l, r, s) {
  let c = null, u;
  const d = ra(l);
  function m() {
    var x;
    clearTimeout(u), (x = c) == null || x.disconnect(), c = null;
  }
  function p(x, g) {
    x === void 0 && (x = !1), g === void 0 && (g = 1), m();
    const S = l.getBoundingClientRect(), {
      left: _,
      top: N,
      width: A,
      height: E
    } = S;
    if (x || r(), !A || !E)
      return;
    const M = ms(N), Y = ms(d.clientWidth - (_ + A)), H = ms(d.clientHeight - (N + E)), L = ms(_), q = {
      rootMargin: -M + "px " + -Y + "px " + -H + "px " + -L + "px",
      threshold: ta(0, Va(1, g)) || 1
    };
    let G = !0;
    function V(ee) {
      const F = ee[0].intersectionRatio;
      if (!Dy(S, l.getBoundingClientRect()))
        return p();
      if (F !== g) {
        if (!G)
          return p();
        F ? p(!1, F) : u = setTimeout(() => {
          p(!1, 1e-7);
        }, 1e3);
      }
      G = !1;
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
    c.observe(l);
  }
  const b = Bt(l), y = () => p(s);
  return b.addEventListener("resize", y), p(!0), () => {
    b.removeEventListener("resize", y), m();
  };
}
function gC(l, r, s, c) {
  c === void 0 && (c = {});
  const {
    ancestorScroll: u = !0,
    ancestorResize: d = !0,
    elementResize: m = typeof ResizeObserver == "function",
    layoutShift: p = typeof IntersectionObserver == "function",
    animationFrame: b = !1
  } = c, y = Dd(l), x = u || d ? [...y ? Tr(y) : [], ...r ? Tr(r) : []] : [];
  x.forEach((M) => {
    u && M.addEventListener("scroll", s), d && M.addEventListener("resize", s);
  });
  const g = y && p ? hC(y, s, d) : null;
  let S = -1, _ = null;
  m && (_ = new ResizeObserver((M) => {
    let [Y] = M;
    Y && Y.target === y && _ && r && (_.unobserve(r), cancelAnimationFrame(S), S = requestAnimationFrame(() => {
      var H;
      (H = _) == null || H.observe(r);
    })), s();
  }), y && !b && _.observe(y), r && _.observe(r));
  let N, A = b ? vl(l) : null;
  b && E();
  function E() {
    const M = vl(l);
    A && !Dy(A, M) && s(), A = M, N = requestAnimationFrame(E);
  }
  return s(), () => {
    var M;
    x.forEach((Y) => {
      u && Y.removeEventListener("scroll", s), d && Y.removeEventListener("resize", s);
    }), g?.(), (M = _) == null || M.disconnect(), _ = null, b && cancelAnimationFrame(N);
  };
}
const pC = Q5, vC = Z5, yC = q5, bC = P5, xC = G5, Zp = Y5, wC = K5, SC = (l, r, s) => {
  const c = /* @__PURE__ */ new Map(), u = s ?? {}, d = {
    ...mC,
    ...u.platform,
    _c: c
  };
  return V5(l, r, {
    ...u,
    platform: d
  });
};
var CC = typeof document < "u", _C = function() {
}, Ss = CC ? w.useLayoutEffect : _C;
function Us(l, r) {
  if (l === r)
    return !0;
  if (typeof l != typeof r)
    return !1;
  if (typeof l == "function" && l.toString() === r.toString())
    return !0;
  let s, c, u;
  if (l && r && typeof l == "object") {
    if (Array.isArray(l)) {
      if (s = l.length, s !== r.length) return !1;
      for (c = s; c-- !== 0; )
        if (!Us(l[c], r[c]))
          return !1;
      return !0;
    }
    if (u = Object.keys(l), s = u.length, s !== Object.keys(r).length)
      return !1;
    for (c = s; c-- !== 0; )
      if (!{}.hasOwnProperty.call(r, u[c]))
        return !1;
    for (c = s; c-- !== 0; ) {
      const d = u[c];
      if (!(d === "_owner" && l.$$typeof) && !Us(l[d], r[d]))
        return !1;
    }
    return !0;
  }
  return l !== l && r !== r;
}
function ky(l) {
  return typeof window > "u" ? 1 : (l.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Kp(l, r) {
  const s = ky(l);
  return Math.round(r * s) / s;
}
function Gf(l) {
  const r = w.useRef(l);
  return Ss(() => {
    r.current = l;
  }), r;
}
function EC(l) {
  l === void 0 && (l = {});
  const {
    placement: r = "bottom",
    strategy: s = "absolute",
    middleware: c = [],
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
    strategy: s,
    placement: r,
    middlewareData: {},
    isPositioned: !1
  }), [S, _] = w.useState(c);
  Us(S, c) || _(c);
  const [N, A] = w.useState(null), [E, M] = w.useState(null), Y = w.useCallback((J) => {
    J !== q.current && (q.current = J, A(J));
  }, []), H = w.useCallback((J) => {
    J !== G.current && (G.current = J, M(J));
  }, []), L = d || N, P = m || E, q = w.useRef(null), G = w.useRef(null), V = w.useRef(x), ee = b != null, F = Gf(b), re = Gf(u), ne = Gf(y), ge = w.useCallback(() => {
    if (!q.current || !G.current)
      return;
    const J = {
      placement: r,
      strategy: s,
      middleware: S
    };
    re.current && (J.platform = re.current), SC(q.current, G.current, J).then((se) => {
      const X = {
        ...se,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: ne.current !== !1
      };
      he.current && !Us(V.current, X) && (V.current = X, Ar.flushSync(() => {
        g(X);
      }));
    });
  }, [S, r, s, re, ne]);
  Ss(() => {
    y === !1 && V.current.isPositioned && (V.current.isPositioned = !1, g((J) => ({
      ...J,
      isPositioned: !1
    })));
  }, [y]);
  const he = w.useRef(!1);
  Ss(() => (he.current = !0, () => {
    he.current = !1;
  }), []), Ss(() => {
    if (L && (q.current = L), P && (G.current = P), L && P) {
      if (F.current)
        return F.current(L, P, ge);
      ge();
    }
  }, [L, P, ge, F, ee]);
  const W = w.useMemo(() => ({
    reference: q,
    floating: G,
    setReference: Y,
    setFloating: H
  }), [Y, H]), D = w.useMemo(() => ({
    reference: L,
    floating: P
  }), [L, P]), I = w.useMemo(() => {
    const J = {
      position: s,
      left: 0,
      top: 0
    };
    if (!D.floating)
      return J;
    const se = Kp(D.floating, x.x), X = Kp(D.floating, x.y);
    return p ? {
      ...J,
      transform: "translate(" + se + "px, " + X + "px)",
      ...ky(D.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: s,
      left: se,
      top: X
    };
  }, [s, p, D.floating, x.x, x.y]);
  return w.useMemo(() => ({
    ...x,
    update: ge,
    refs: W,
    elements: D,
    floatingStyles: I
  }), [x, ge, W, D, I]);
}
const NC = (l) => {
  function r(s) {
    return {}.hasOwnProperty.call(s, "current");
  }
  return {
    name: "arrow",
    options: l,
    fn(s) {
      const {
        element: c,
        padding: u
      } = typeof l == "function" ? l(s) : l;
      return c && r(c) ? c.current != null ? Zp({
        element: c.current,
        padding: u
      }).fn(s) : {} : c ? Zp({
        element: c,
        padding: u
      }).fn(s) : {};
    }
  };
}, TC = (l, r) => {
  const s = pC(l);
  return {
    name: s.name,
    fn: s.fn,
    options: [l, r]
  };
}, OC = (l, r) => {
  const s = vC(l);
  return {
    name: s.name,
    fn: s.fn,
    options: [l, r]
  };
}, AC = (l, r) => ({
  fn: wC(l).fn,
  options: [l, r]
}), RC = (l, r) => {
  const s = yC(l);
  return {
    name: s.name,
    fn: s.fn,
    options: [l, r]
  };
}, zC = (l, r) => {
  const s = bC(l);
  return {
    name: s.name,
    fn: s.fn,
    options: [l, r]
  };
}, jC = (l, r) => {
  const s = xC(l);
  return {
    name: s.name,
    fn: s.fn,
    options: [l, r]
  };
}, MC = (l, r) => {
  const s = NC(l);
  return {
    name: s.name,
    fn: s.fn,
    options: [l, r]
  };
};
var DC = Object.defineProperty, kC = (l, r) => DC(l, "name", { value: r, configurable: !0 });
function Uy(l) {
  const [r, s] = w.useState(void 0);
  return tt(() => {
    if (l) {
      s({ width: l.offsetWidth, height: l.offsetHeight });
      let c = 0;
      const u = new ResizeObserver((d) => {
        if (!Array.isArray(d) || !d.length)
          return;
        const m = d[0];
        window.cancelAnimationFrame(c), c = window.requestAnimationFrame(() => {
          let p, b;
          if ("borderBoxSize" in m) {
            const y = m.borderBoxSize, x = Array.isArray(y) ? y[0] : y;
            p = x.inlineSize, b = x.blockSize;
          } else
            p = l.offsetWidth, b = l.offsetHeight;
          s({ width: p, height: b });
        });
      });
      return u.observe(l, { box: "border-box" }), () => {
        window.cancelAnimationFrame(c), u.unobserve(l);
      };
    } else
      s(void 0);
  }, [l]), r;
}
kC(Uy, "useSize");
var UC = Object.defineProperty, La = (l, r) => UC(l, "name", { value: r, configurable: !0 }), Pp = {
  Partial: "partial"
}, Jp = {
  Optimized: "optimized",
  Always: "always"
}, Hy = "Popper", [Ly, By] = /* @__PURE__ */ xl(Hy), [HC, Vy] = Ly(Hy), LC = /* @__PURE__ */ La((l) => {
  const { __scopePopper: r, children: s } = l, [c, u] = w.useState(null), [d, m] = w.useState(void 0);
  return /* @__PURE__ */ h.jsx(
    HC,
    {
      scope: r,
      anchor: c,
      onAnchorChange: u,
      placementState: d,
      setPlacementState: m,
      children: s
    }
  );
}, "Popper"), BC = "PopperAnchor", VC = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ La(function(r, s) {
    const { __scopePopper: c, virtualRef: u, ...d } = r, m = Vy(BC, c), p = w.useRef(null), b = m.onAnchorChange, y = w.useCallback(
      (A) => {
        p.current = A, A && b(A);
      },
      [b]
    ), x = Fe(s, y), g = w.useRef(null);
    w.useEffect(() => {
      if (!u)
        return;
      const A = g.current;
      g.current = u.current, A !== g.current && b(g.current);
    });
    const S = m.placementState && Zs(m.placementState), _ = S?.[0], N = S?.[1];
    return u ? null : /* @__PURE__ */ h.jsx(
      $e.div,
      {
        "data-radix-popper-side": _,
        "data-radix-popper-align": N,
        ...d,
        ref: x
      }
    );
  }, "PopperAnchor")
), Yy = "PopperContent", [YC, B3] = Ly(Yy), qC = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ La(function(r, s) {
    const {
      __scopePopper: c,
      side: u = "bottom",
      sideOffset: d = 0,
      align: m = "center",
      alignOffset: p = 0,
      arrowPadding: b = 0,
      avoidCollisions: y = !0,
      collisionBoundary: x = [],
      collisionPadding: g = 0,
      sticky: S = Pp.Partial,
      hideWhenDetached: _ = !1,
      updatePositionStrategy: N = Jp.Optimized,
      onPlaced: A,
      ...E
    } = r, M = Vy(Yy, c), [Y, H] = w.useState(null), L = Fe(s, H), [P, q] = w.useState(null), G = Uy(P), V = G?.width ?? 0, ee = G?.height ?? 0, F = u + (m !== "center" ? "-" + m : ""), re = typeof g == "number" ? g : { top: 0, right: 0, bottom: 0, left: 0, ...g }, ne = Array.isArray(x) ? x : [x], ge = ne.length > 0, he = {
      padding: re,
      boundary: ne.filter(qy),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: ge
    }, { refs: W, floatingStyles: D, placement: I, isPositioned: J, middlewareData: se } = EC({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: F,
      whileElementsMounted: /* @__PURE__ */ La((...me) => gC(...me, {
        animationFrame: N === Jp.Always
      }), "whileElementsMounted"),
      elements: {
        reference: M.anchor
      },
      middleware: [
        TC({ mainAxis: d + ee, alignmentAxis: p }),
        y && OC({
          mainAxis: !0,
          crossAxis: !1,
          // Spread rather than passing `limiter: undefined`, which
          // `exactOptionalPropertyTypes` rejects for Floating UI's optional option.
          ...S === Pp.Partial ? { limiter: AC() } : {},
          ...he
        }),
        y && RC({ ...he }),
        zC({
          ...he,
          apply: /* @__PURE__ */ La(({ elements: me, rects: ae, availableWidth: te, availableHeight: ie }) => {
            const { width: ye, height: Oe } = ae.reference, ke = me.floating.style;
            ke.setProperty("--radix-popper-available-width", `${te}px`), ke.setProperty("--radix-popper-available-height", `${ie}px`), ke.setProperty("--radix-popper-anchor-width", `${ye}px`), ke.setProperty("--radix-popper-anchor-height", `${Oe}px`);
          }, "apply")
        }),
        P && MC({ element: P, padding: b }),
        GC({ arrowWidth: V, arrowHeight: ee }),
        _ && // `hide` detects whether the anchor (reference) is clipped, so when
        // no explicit `collisionBoundary` is set we omit `boundary` entirely
        // and fall back to Floating UI's default clipping ancestors (e.g. a
        // scrollable menu). This lets an occluded submenu hide once its anchor
        // scrolls out of view (#3237). The collision/size middlewares
        // deliberately keep the viewport-based default to avoid clamping
        // content rendered inside transformed or overflow-clipping portal
        // containers. The key is omitted rather than set to `undefined`
        // because `exactOptionalPropertyTypes` rejects the explicit value.
        jC(
          ge ? { strategy: "referenceHidden", ...he } : {
            strategy: "referenceHidden",
            padding: he.padding,
            altBoundary: he.altBoundary
          }
        )
      ]
    }), X = M.setPlacementState;
    tt(() => (X(I), () => {
      X(void 0);
    }), [I, X]);
    const [we, je] = Zs(I), Xe = jn(A);
    tt(() => {
      J && Xe?.();
    }, [J, Xe]);
    const O = se.arrow?.x, Q = se.arrow?.y, $ = se.arrow?.centerOffset !== 0, [oe, be] = w.useState();
    return tt(() => {
      Y && be(window.getComputedStyle(Y).zIndex);
    }, [Y]), /* @__PURE__ */ h.jsx(
      "div",
      {
        ref: W.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...D,
          transform: J ? D.transform : "translate(0, -200%)",
          // keep off the page when measuring
          minWidth: "max-content",
          zIndex: oe,
          "--radix-popper-transform-origin": [
            se.transformOrigin?.x,
            se.transformOrigin?.y
          ].join(" "),
          // hide the content if using the hide middleware and should be hidden
          // set visibility to hidden and disable pointer events so the UI behaves
          // as if the PopperContent isn't there at all
          ...se.hide?.referenceHidden && {
            visibility: "hidden",
            pointerEvents: "none"
          }
        },
        dir: r.dir,
        children: /* @__PURE__ */ h.jsx(
          YC,
          {
            scope: c,
            placedSide: we,
            placedAlign: je,
            onArrowChange: q,
            arrowX: O,
            arrowY: Q,
            shouldHideArrow: $,
            children: /* @__PURE__ */ h.jsx(
              $e.div,
              {
                "data-side": we,
                "data-align": je,
                ...E,
                ref: L,
                style: {
                  ...E.style,
                  // if the PopperContent hasn't been placed yet (not all
                  // measurements done) we prevent animations so that users'
                  // animations don't kick in too early from the wrong sides.
                  animation: J ? E.style?.animation : "none"
                }
              }
            )
          }
        )
      }
    );
  }, "PopperContent")
);
function qy(l) {
  return l !== null;
}
La(qy, "isNotNull");
var GC = /* @__PURE__ */ La((l) => ({
  name: "transformOrigin",
  options: l,
  fn(r) {
    const { placement: s, rects: c, middlewareData: u } = r, m = u.arrow?.centerOffset !== 0, p = m ? 0 : l.arrowWidth, b = m ? 0 : l.arrowHeight, [y, x] = Zs(s), g = { start: "0%", center: "50%", end: "100%" }[x], S = (u.arrow?.x ?? 0) + p / 2, _ = (u.arrow?.y ?? 0) + b / 2;
    let N = "", A = "";
    return y === "bottom" ? (N = m ? g : `${S}px`, A = `${-b}px`) : y === "top" ? (N = m ? g : `${S}px`, A = `${c.floating.height + b}px`) : y === "right" ? (N = `${-b}px`, A = m ? g : `${_}px`) : y === "left" && (N = `${c.floating.width + b}px`, A = m ? g : `${_}px`), { data: { x: N, y: A } };
  }
}), "transformOrigin");
function Zs(l) {
  const [r, s = "center"] = l.split("-");
  return [r, s];
}
La(Zs, "getSideAndAlignFromPlacement");
var XC = Object.defineProperty, QC = (l, r) => XC(l, "name", { value: r, configurable: !0 }), Gy = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ QC(function(r, s) {
    const { container: c, ...u } = r, [d, m] = w.useState(!1);
    tt(() => m(!0), []);
    const p = c || d && globalThis?.document?.body;
    return p ? Ar.createPortal(/* @__PURE__ */ h.jsx($e.div, { ...u, ref: s }), p) : null;
  }, "Portal")
), ZC = Object.defineProperty, la = (l, r) => ZC(l, "name", { value: r, configurable: !0 });
function Xy(l, r) {
  return w.useReducer((s, c) => r[s][c] ?? s, l);
}
la(Xy, "useStateMachine");
var Ks = /* @__PURE__ */ la((l) => {
  const { present: r, children: s } = l, c = Qy(r), u = typeof s == "function" ? s({ present: c.isPresent }) : w.Children.only(s), d = Zy(c.ref, Ky(u));
  return typeof s == "function" || c.isPresent ? w.cloneElement(u, { ref: d }) : null;
}, "Presence");
function Qy(l) {
  const [r, s] = w.useState(), c = w.useRef(null), u = w.useRef(l), d = w.useRef("none"), m = w.useRef(void 0), p = l ? "mounted" : "unmounted", [b, y] = Xy(p, {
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
    b === "mounted" ? (d.current = m.current ?? yo(c.current), m.current = void 0) : d.current = "none";
  }, [b]), tt(() => {
    const x = c.current, g = u.current;
    if (g !== l) {
      const _ = d.current, N = yo(x);
      l ? (m.current = N, y("MOUNT")) : N === "none" || x?.display === "none" ? y("UNMOUNT") : y(g && _ !== N ? "ANIMATION_OUT" : "UNMOUNT"), u.current = l;
    }
  }, [l, y]), tt(() => {
    if (r) {
      let x;
      const g = r.ownerDocument.defaultView ?? window, S = /* @__PURE__ */ la((N) => {
        const E = yo(c.current).includes(CSS.escape(N.animationName));
        if (N.target === r && E && (y("ANIMATION_END"), !u.current)) {
          const M = r.style.animationFillMode;
          r.style.animationFillMode = "forwards", x = g.setTimeout(() => {
            r.style.animationFillMode === "forwards" && (r.style.animationFillMode = M);
          });
        }
      }, "handleAnimationEnd"), _ = /* @__PURE__ */ la((N) => {
        N.target === r && (d.current = yo(c.current));
      }, "handleAnimationStart");
      return r.addEventListener("animationstart", _), r.addEventListener("animationcancel", S), r.addEventListener("animationend", S), () => {
        g.clearTimeout(x), r.removeEventListener("animationstart", _), r.removeEventListener("animationcancel", S), r.removeEventListener("animationend", S);
      };
    } else
      y("ANIMATION_END");
  }, [r, y]), {
    isPresent: ["mounted", "unmountSuspended"].includes(b),
    ref: w.useCallback((x) => {
      if (x) {
        const g = getComputedStyle(x);
        c.current = g, m.current = yo(g);
      } else
        c.current = null;
      s(x);
    }, [])
  };
}
la(Qy, "usePresence");
function cd(l, r) {
  if (typeof l == "function")
    return l(r);
  l != null && (l.current = r);
}
la(cd, "setRef");
function Zy(...l) {
  const r = w.useRef(l);
  return r.current = l, w.useCallback((s) => {
    const c = r.current;
    let u = !1;
    const d = c.map((m) => {
      const p = cd(m, s);
      return !u && typeof p == "function" && (u = !0), p;
    });
    if (u)
      return () => {
        for (let m = 0; m < d.length; m++) {
          const p = d[m];
          typeof p == "function" ? p() : cd(c[m], null);
        }
      };
  }, []);
}
la(Zy, "useStableComposedRefs");
function yo(l) {
  return l?.animationName || "none";
}
la(yo, "getAnimationName");
function Ky(l) {
  let r = Object.getOwnPropertyDescriptor(l.props, "ref")?.get, s = r && "isReactWarning" in r && r.isReactWarning;
  return s ? l.ref : (r = Object.getOwnPropertyDescriptor(l, "ref")?.get, s = r && "isReactWarning" in r && r.isReactWarning, s ? l.props.ref : l.props.ref || l.ref);
}
la(Ky, "getElementRef");
var KC = Object.defineProperty, PC = (l, r) => KC(l, "name", { value: r, configurable: !0 }), Ip = Co[" useEffectEvent ".trim().toString()], Fp = Co[" useInsertionEffect ".trim().toString()];
function Py(l) {
  if (typeof Ip == "function")
    return Ip(l);
  const r = w.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof Fp == "function" ? Fp(() => {
    r.current = l;
  }) : tt(() => {
    r.current = l;
  }), w.useMemo(() => ((...s) => r.current?.(...s)), []);
}
PC(Py, "useEffectEvent");
var JC = Object.defineProperty, Rr = (l, r) => JC(l, "name", { value: r, configurable: !0 }), IC = Co[" useInsertionEffect ".trim().toString()] || tt;
function Hs({
  prop: l,
  defaultProp: r,
  onChange: s = /* @__PURE__ */ Rr(() => {
  }, "onChange"),
  caller: c
}) {
  const [u, d, m] = Jy({
    defaultProp: r,
    onChange: s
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
Rr(Hs, "useControllableState");
function Jy({
  defaultProp: l,
  onChange: r
}) {
  const [s, c] = w.useState(l), u = w.useRef(s), d = w.useRef(r);
  return IC(() => {
    d.current = r;
  }, [r]), w.useEffect(() => {
    u.current !== s && (d.current?.(s), u.current = s);
  }, [s, u]), [s, c, d];
}
Rr(Jy, "useUncontrolledState");
function Iy(l) {
  return typeof l == "function";
}
Rr(Iy, "isFunction");
var $p = Symbol("RADIX:SYNC_STATE");
function FC(l, r, s, c) {
  const { prop: u, defaultProp: d, onChange: m, caller: p } = r, b = u !== void 0, y = Py(m), x = [{ ...s, state: d }];
  c && x.push(c);
  const [g, S] = w.useReducer(
    (E, M) => {
      if (M.type === $p)
        return { ...E, state: M.state };
      const Y = l(E, M);
      return b && !Object.is(Y.state, E.state) && y(Y.state), Y;
    },
    ...x
  ), _ = g.state, N = w.useRef(_);
  w.useEffect(() => {
    N.current !== _ && (N.current = _, b || y(_));
  }, [_, N, b]);
  const A = w.useMemo(() => u !== void 0 ? { ...g, state: u } : g, [g, u]);
  return w.useEffect(() => {
    b && !Object.is(u, g.state) && S({ type: $p, state: u });
  }, [u, g.state, b]), [A, S];
}
Rr(FC, "useControllableStateReducer");
var $C = Object.freeze({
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
}), WC = function(l) {
  if (typeof document > "u")
    return null;
  var r = Array.isArray(l) ? l[0] : l;
  return r.ownerDocument.body;
}, go = /* @__PURE__ */ new WeakMap(), hs = /* @__PURE__ */ new WeakMap(), gs = {}, Xf = 0, Fy = function(l) {
  return l && (l.host || Fy(l.parentNode));
}, e_ = function(l, r) {
  return r.map(function(s) {
    if (l.contains(s))
      return s;
    var c = Fy(s);
    return c && l.contains(c) ? c : (console.error("aria-hidden", s, "in not contained inside", l, ". Doing nothing"), null);
  }).filter(function(s) {
    return !!s;
  });
}, t_ = function(l, r, s, c) {
  var u = e_(r, Array.isArray(l) ? l : [l]);
  gs[s] || (gs[s] = /* @__PURE__ */ new WeakMap());
  var d = gs[s], m = [], p = /* @__PURE__ */ new Set(), b = new Set(u), y = function(g) {
    !g || p.has(g) || (p.add(g), y(g.parentNode));
  };
  u.forEach(y);
  var x = function(g) {
    !g || b.has(g) || Array.prototype.forEach.call(g.children, function(S) {
      if (p.has(S))
        x(S);
      else
        try {
          var _ = S.getAttribute(c), N = _ !== null && _ !== "false", A = (go.get(S) || 0) + 1, E = (d.get(S) || 0) + 1;
          go.set(S, A), d.set(S, E), m.push(S), A === 1 && N && hs.set(S, !0), E === 1 && S.setAttribute(s, "true"), N || S.setAttribute(c, "true");
        } catch (M) {
          console.error("aria-hidden: cannot operate on ", S, M);
        }
    });
  };
  return x(r), p.clear(), Xf++, function() {
    m.forEach(function(g) {
      var S = go.get(g) - 1, _ = d.get(g) - 1;
      go.set(g, S), d.set(g, _), S || (hs.has(g) || g.removeAttribute(c), hs.delete(g)), _ || g.removeAttribute(s);
    }), Xf--, Xf || (go = /* @__PURE__ */ new WeakMap(), go = /* @__PURE__ */ new WeakMap(), hs = /* @__PURE__ */ new WeakMap(), gs = {});
  };
}, $y = function(l, r, s) {
  s === void 0 && (s = "data-aria-hidden");
  var c = Array.from(Array.isArray(l) ? l : [l]), u = WC(l);
  return u ? (c.push.apply(c, Array.from(u.querySelectorAll("[aria-live], script"))), t_(c, u, s, "aria-hidden")) : function() {
    return null;
  };
}, Rn = function() {
  return Rn = Object.assign || function(r) {
    for (var s, c = 1, u = arguments.length; c < u; c++) {
      s = arguments[c];
      for (var d in s) Object.prototype.hasOwnProperty.call(s, d) && (r[d] = s[d]);
    }
    return r;
  }, Rn.apply(this, arguments);
};
function Wy(l, r) {
  var s = {};
  for (var c in l) Object.prototype.hasOwnProperty.call(l, c) && r.indexOf(c) < 0 && (s[c] = l[c]);
  if (l != null && typeof Object.getOwnPropertySymbols == "function")
    for (var u = 0, c = Object.getOwnPropertySymbols(l); u < c.length; u++)
      r.indexOf(c[u]) < 0 && Object.prototype.propertyIsEnumerable.call(l, c[u]) && (s[c[u]] = l[c[u]]);
  return s;
}
function n_(l, r, s) {
  if (s || arguments.length === 2) for (var c = 0, u = r.length, d; c < u; c++)
    (d || !(c in r)) && (d || (d = Array.prototype.slice.call(r, 0, c)), d[c] = r[c]);
  return l.concat(d || Array.prototype.slice.call(r));
}
var Cs = "right-scroll-bar-position", _s = "width-before-scroll-bar", a_ = "with-scroll-bars-hidden", l_ = "--removed-body-scroll-bar-size";
function Qf(l, r) {
  return typeof l == "function" ? l(r) : l && (l.current = r), l;
}
function o_(l, r) {
  var s = w.useState(function() {
    return {
      // value
      value: l,
      // last callback
      callback: r,
      // "memoized" public interface
      facade: {
        get current() {
          return s.value;
        },
        set current(c) {
          var u = s.value;
          u !== c && (s.value = c, s.callback(c, u));
        }
      }
    };
  })[0];
  return s.callback = r, s.facade;
}
var r_ = typeof window < "u" ? w.useLayoutEffect : w.useEffect, Wp = /* @__PURE__ */ new WeakMap();
function i_(l, r) {
  var s = o_(null, function(c) {
    return l.forEach(function(u) {
      return Qf(u, c);
    });
  });
  return r_(function() {
    var c = Wp.get(s);
    if (c) {
      var u = new Set(c), d = new Set(l), m = s.current;
      u.forEach(function(p) {
        d.has(p) || Qf(p, null);
      }), d.forEach(function(p) {
        u.has(p) || Qf(p, m);
      });
    }
    Wp.set(s, l);
  }, [l]), s;
}
function s_(l) {
  return l;
}
function c_(l, r) {
  r === void 0 && (r = s_);
  var s = [], c = !1, u = {
    read: function() {
      if (c)
        throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
      return s.length ? s[s.length - 1] : l;
    },
    useMedium: function(d) {
      var m = r(d, c);
      return s.push(m), function() {
        s = s.filter(function(p) {
          return p !== m;
        });
      };
    },
    assignSyncMedium: function(d) {
      for (c = !0; s.length; ) {
        var m = s;
        s = [], m.forEach(d);
      }
      s = {
        push: function(p) {
          return d(p);
        },
        filter: function() {
          return s;
        }
      };
    },
    assignMedium: function(d) {
      c = !0;
      var m = [];
      if (s.length) {
        var p = s;
        s = [], p.forEach(d), m = s;
      }
      var b = function() {
        var x = m;
        m = [], x.forEach(d);
      }, y = function() {
        return Promise.resolve().then(b);
      };
      y(), s = {
        push: function(x) {
          m.push(x), y();
        },
        filter: function(x) {
          return m = m.filter(x), s;
        }
      };
    }
  };
  return u;
}
function u_(l) {
  l === void 0 && (l = {});
  var r = c_(null);
  return r.options = Rn({ async: !0, ssr: !1 }, l), r;
}
var eb = function(l) {
  var r = l.sideCar, s = Wy(l, ["sideCar"]);
  if (!r)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var c = r.read();
  if (!c)
    throw new Error("Sidecar medium not found");
  return w.createElement(c, Rn({}, s));
};
eb.isSideCarExport = !0;
function f_(l, r) {
  return l.useMedium(r), eb;
}
var tb = u_(), Zf = function() {
}, Ps = w.forwardRef(function(l, r) {
  var s = w.useRef(null), c = w.useState({
    onScrollCapture: Zf,
    onWheelCapture: Zf,
    onTouchMoveCapture: Zf
  }), u = c[0], d = c[1], m = l.forwardProps, p = l.children, b = l.className, y = l.removeScrollBar, x = l.enabled, g = l.shards, S = l.sideCar, _ = l.noRelative, N = l.noIsolation, A = l.inert, E = l.allowPinchZoom, M = l.as, Y = M === void 0 ? "div" : M, H = l.gapMode, L = Wy(l, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), P = S, q = i_([s, r]), G = Rn(Rn({}, L), u);
  return w.createElement(
    w.Fragment,
    null,
    x && w.createElement(P, { sideCar: tb, removeScrollBar: y, shards: g, noRelative: _, noIsolation: N, inert: A, setCallbacks: d, allowPinchZoom: !!E, lockRef: s, gapMode: H }),
    m ? w.cloneElement(w.Children.only(p), Rn(Rn({}, G), { ref: q })) : w.createElement(Y, Rn({}, G, { className: b, ref: q }), p)
  );
});
Ps.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Ps.classNames = {
  fullWidth: _s,
  zeroRight: Cs
};
var d_ = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function m_() {
  if (!document)
    return null;
  var l = document.createElement("style");
  l.type = "text/css";
  var r = d_();
  return r && l.setAttribute("nonce", r), l;
}
function h_(l, r) {
  l.styleSheet ? l.styleSheet.cssText = r : l.appendChild(document.createTextNode(r));
}
function g_(l) {
  var r = document.head || document.getElementsByTagName("head")[0];
  r.appendChild(l);
}
var p_ = function() {
  var l = 0, r = null;
  return {
    add: function(s) {
      l == 0 && (r = m_()) && (h_(r, s), g_(r)), l++;
    },
    remove: function() {
      l--, !l && r && (r.parentNode && r.parentNode.removeChild(r), r = null);
    }
  };
}, v_ = function() {
  var l = p_();
  return function(r, s) {
    w.useEffect(function() {
      return l.add(r), function() {
        l.remove();
      };
    }, [r && s]);
  };
}, nb = function() {
  var l = v_(), r = function(s) {
    var c = s.styles, u = s.dynamic;
    return l(c, u), null;
  };
  return r;
}, y_ = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, Kf = function(l) {
  return parseInt(l || "", 10) || 0;
}, b_ = function(l) {
  var r = window.getComputedStyle(document.body), s = r[l === "padding" ? "paddingLeft" : "marginLeft"], c = r[l === "padding" ? "paddingTop" : "marginTop"], u = r[l === "padding" ? "paddingRight" : "marginRight"];
  return [Kf(s), Kf(c), Kf(u)];
}, x_ = function(l) {
  if (l === void 0 && (l = "margin"), typeof window > "u")
    return y_;
  var r = b_(l), s = document.documentElement.clientWidth, c = window.innerWidth;
  return {
    left: r[0],
    top: r[1],
    right: r[2],
    gap: Math.max(0, c - s + r[2] - r[0])
  };
}, w_ = nb(), wo = "data-scroll-locked", S_ = function(l, r, s, c) {
  var u = l.left, d = l.top, m = l.right, p = l.gap;
  return s === void 0 && (s = "margin"), `
  .`.concat(a_, ` {
   overflow: hidden `).concat(c, `;
   padding-right: `).concat(p, "px ").concat(c, `;
  }
  body[`).concat(wo, `] {
    overflow: hidden `).concat(c, `;
    overscroll-behavior: contain;
    `).concat([
    r && "position: relative ".concat(c, ";"),
    s === "margin" && `
    padding-left: `.concat(u, `px;
    padding-top: `).concat(d, `px;
    padding-right: `).concat(m, `px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(p, "px ").concat(c, `;
    `),
    s === "padding" && "padding-right: ".concat(p, "px ").concat(c, ";")
  ].filter(Boolean).join(""), `
  }
  
  .`).concat(Cs, ` {
    right: `).concat(p, "px ").concat(c, `;
  }
  
  .`).concat(_s, ` {
    margin-right: `).concat(p, "px ").concat(c, `;
  }
  
  .`).concat(Cs, " .").concat(Cs, ` {
    right: 0 `).concat(c, `;
  }
  
  .`).concat(_s, " .").concat(_s, ` {
    margin-right: 0 `).concat(c, `;
  }
  
  body[`).concat(wo, `] {
    `).concat(l_, ": ").concat(p, `px;
  }
`);
}, ev = function() {
  var l = parseInt(document.body.getAttribute(wo) || "0", 10);
  return isFinite(l) ? l : 0;
}, C_ = function() {
  w.useEffect(function() {
    return document.body.setAttribute(wo, (ev() + 1).toString()), function() {
      var l = ev() - 1;
      l <= 0 ? document.body.removeAttribute(wo) : document.body.setAttribute(wo, l.toString());
    };
  }, []);
}, __ = function(l) {
  var r = l.noRelative, s = l.noImportant, c = l.gapMode, u = c === void 0 ? "margin" : c;
  C_();
  var d = w.useMemo(function() {
    return x_(u);
  }, [u]);
  return w.createElement(w_, { styles: S_(d, !r, u, s ? "" : "!important") });
}, ud = !1;
if (typeof window < "u")
  try {
    var ps = Object.defineProperty({}, "passive", {
      get: function() {
        return ud = !0, !0;
      }
    });
    window.addEventListener("test", ps, ps), window.removeEventListener("test", ps, ps);
  } catch {
    ud = !1;
  }
var po = ud ? { passive: !1 } : !1, E_ = function(l) {
  return l.tagName === "TEXTAREA";
}, ab = function(l, r) {
  if (!(l instanceof Element))
    return !1;
  var s = window.getComputedStyle(l);
  return (
    // not-not-scrollable
    s[r] !== "hidden" && // contains scroll inside self
    !(s.overflowY === s.overflowX && !E_(l) && s[r] === "visible")
  );
}, N_ = function(l) {
  return ab(l, "overflowY");
}, T_ = function(l) {
  return ab(l, "overflowX");
}, tv = function(l, r) {
  var s = r.ownerDocument, c = r;
  do {
    typeof ShadowRoot < "u" && c instanceof ShadowRoot && (c = c.host);
    var u = lb(l, c);
    if (u) {
      var d = ob(l, c), m = d[1], p = d[2];
      if (m > p)
        return !0;
    }
    c = c.parentNode;
  } while (c && c !== s.body);
  return !1;
}, O_ = function(l) {
  var r = l.scrollTop, s = l.scrollHeight, c = l.clientHeight;
  return [
    r,
    s,
    c
  ];
}, A_ = function(l) {
  var r = l.scrollLeft, s = l.scrollWidth, c = l.clientWidth;
  return [
    r,
    s,
    c
  ];
}, lb = function(l, r) {
  return l === "v" ? N_(r) : T_(r);
}, ob = function(l, r) {
  return l === "v" ? O_(r) : A_(r);
}, R_ = function(l, r) {
  return l === "h" && r === "rtl" ? -1 : 1;
}, z_ = function(l, r, s, c, u) {
  var d = R_(l, window.getComputedStyle(r).direction), m = d * c, p = s.target, b = r.contains(p), y = !1, x = m > 0, g = 0, S = 0;
  do {
    if (!p)
      break;
    var _ = ob(l, p), N = _[0], A = _[1], E = _[2], M = A - E - d * N;
    (N || M) && lb(l, p) && (g += M, S += N);
    var Y = p.parentNode;
    p = Y && Y.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? Y.host : Y;
  } while (
    // portaled content
    !b && p !== document.body || // self content
    b && (r.contains(p) || r === p)
  );
  return (x && Math.abs(g) < 1 || !x && Math.abs(S) < 1) && (y = !0), y;
}, vs = function(l) {
  return "changedTouches" in l ? [l.changedTouches[0].clientX, l.changedTouches[0].clientY] : [0, 0];
}, nv = function(l) {
  return [l.deltaX, l.deltaY];
}, av = function(l) {
  return l && "current" in l ? l.current : l;
}, j_ = function(l, r) {
  return l[0] === r[0] && l[1] === r[1];
}, M_ = function(l) {
  return `
  .block-interactivity-`.concat(l, ` {pointer-events: none;}
  .allow-interactivity-`).concat(l, ` {pointer-events: all;}
`);
}, D_ = 0, vo = [];
function k_(l) {
  var r = w.useRef([]), s = w.useRef([0, 0]), c = w.useRef(), u = w.useState(D_++)[0], d = w.useState(nb)[0], m = w.useRef(l);
  w.useEffect(function() {
    m.current = l;
  }, [l]), w.useEffect(function() {
    if (l.inert) {
      document.body.classList.add("block-interactivity-".concat(u));
      var A = n_([l.lockRef.current], (l.shards || []).map(av), !0).filter(Boolean);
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
    var M = vs(A), Y = s.current, H = "deltaX" in A ? A.deltaX : Y[0] - M[0], L = "deltaY" in A ? A.deltaY : Y[1] - M[1], P, q = A.target, G = Math.abs(H) > Math.abs(L) ? "h" : "v";
    if ("touches" in A && G === "h" && q.type === "range")
      return !1;
    var V = window.getSelection(), ee = V && V.anchorNode, F = ee ? ee === q || ee.contains(q) : !1;
    if (F)
      return !1;
    var re = tv(G, q);
    if (!re)
      return !0;
    if (re ? P = G : (P = G === "v" ? "h" : "v", re = tv(G, q)), !re)
      return !1;
    if (!c.current && "changedTouches" in A && (H || L) && (c.current = P), !P)
      return !0;
    var ne = c.current || P;
    return z_(ne, E, A, ne === "h" ? H : L);
  }, []), b = w.useCallback(function(A) {
    var E = A;
    if (!(!vo.length || vo[vo.length - 1] !== d)) {
      var M = "deltaY" in E ? nv(E) : vs(E), Y = r.current.filter(function(P) {
        return P.name === E.type && (P.target === E.target || E.target === P.shadowParent) && j_(P.delta, M);
      })[0];
      if (Y && Y.should) {
        E.cancelable && E.preventDefault();
        return;
      }
      if (!Y) {
        var H = (m.current.shards || []).map(av).filter(Boolean).filter(function(P) {
          return P.contains(E.target);
        }), L = H.length > 0 ? p(E, H[0]) : !m.current.noIsolation;
        L && E.cancelable && E.preventDefault();
      }
    }
  }, []), y = w.useCallback(function(A, E, M, Y) {
    var H = { name: A, delta: E, target: M, should: Y, shadowParent: U_(M) };
    r.current.push(H), setTimeout(function() {
      r.current = r.current.filter(function(L) {
        return L !== H;
      });
    }, 1);
  }, []), x = w.useCallback(function(A) {
    s.current = vs(A), c.current = void 0;
  }, []), g = w.useCallback(function(A) {
    y(A.type, nv(A), A.target, p(A, l.lockRef.current));
  }, []), S = w.useCallback(function(A) {
    y(A.type, vs(A), A.target, p(A, l.lockRef.current));
  }, []);
  w.useEffect(function() {
    return vo.push(d), l.setCallbacks({
      onScrollCapture: g,
      onWheelCapture: g,
      onTouchMoveCapture: S
    }), document.addEventListener("wheel", b, po), document.addEventListener("touchmove", b, po), document.addEventListener("touchstart", x, po), function() {
      vo = vo.filter(function(A) {
        return A !== d;
      }), document.removeEventListener("wheel", b, po), document.removeEventListener("touchmove", b, po), document.removeEventListener("touchstart", x, po);
    };
  }, []);
  var _ = l.removeScrollBar, N = l.inert;
  return w.createElement(
    w.Fragment,
    null,
    N ? w.createElement(d, { styles: M_(u) }) : null,
    _ ? w.createElement(__, { noRelative: l.noRelative, gapMode: l.gapMode }) : null
  );
}
function U_(l) {
  for (var r = null; l !== null; )
    l instanceof ShadowRoot && (r = l.host, l = l.host), l = l.parentNode;
  return r;
}
const H_ = f_(tb, k_);
var kd = w.forwardRef(function(l, r) {
  return w.createElement(Ps, Rn({}, l, { ref: r, sideCar: H_ }));
});
kd.classNames = Ps.classNames;
var L_ = Object.defineProperty, ze = (l, r) => L_(l, "name", { value: r, configurable: !0 }), lv = {
  ItemAligned: "item-aligned",
  Popper: "popper"
}, B_ = {
  RTL: "rtl"
}, V_ = [" ", "Enter", "ArrowUp", "ArrowDown"], Y_ = [" ", "Enter"], So = "Select", [Js, Is, q_] = /* @__PURE__ */ ay(So), [wl, V3] = /* @__PURE__ */ xl(So, [
  q_,
  By
]), Ud = By(), [G_, Xa] = wl(So), [X_, Q_] = wl(So);
function rb(l) {
  const {
    __scopeSelect: r,
    children: s,
    open: c,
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
    form: N,
    // @ts-expect-error internal render prop used by `Select` to compose its default parts
    internal_do_not_use_render: A
  } = l, E = Ud(r), [M, Y] = w.useState(null), [H, L] = w.useState(null), [P, q] = w.useState(!1), G = cy(y), [V, ee] = Hs({
    prop: c,
    defaultProp: u ?? !1,
    onChange: d,
    caller: So
  }), [F, re] = Hs({
    prop: m,
    defaultProp: p,
    onChange: b,
    caller: So
  }), ne = w.useRef(null), ge = w.useRef(!1), [he, W] = w.useState(null), D = /* @__PURE__ */ ze(($) => {
    W({
      value: $,
      hasConsumerStoppedPropagation: ge.current
    }), re($);
  }, "handleUserSelect"), I = w.useRef(F);
  w.useEffect(() => {
    const $ = N ? M?.ownerDocument.getElementById(N) : M?.form;
    if ($ instanceof HTMLFormElement) {
      const oe = /* @__PURE__ */ ze(() => re(I.current), "reset");
      return $.addEventListener("reset", oe), () => $.removeEventListener("reset", oe);
    }
  }, [N, M, re]);
  const J = M ? !!N || !!M.closest("form") : !0, [se, X] = w.useState(/* @__PURE__ */ new Set()), we = bo(), je = Array.from(se).map(($) => $.props.value).join(";"), Xe = w.useCallback(($) => {
    X((oe) => new Set(oe).add($));
  }, []), O = w.useCallback(($) => {
    X((oe) => {
      const be = new Set(oe);
      return be.delete($), be;
    });
  }, []), Q = {
    required: _,
    trigger: M,
    onTriggerChange: Y,
    valueNode: H,
    onValueNodeChange: L,
    valueNodeHasChildren: P,
    onValueNodeHasChildrenChange: q,
    contentId: we,
    value: F,
    onValueChange: re,
    hasConsumerStoppedPropagationRef: ge,
    userSelection: he,
    onUserSelect: D,
    open: V,
    onOpenChange: ee,
    dir: G,
    triggerPointerDownPosRef: ne,
    disabled: S,
    name: x,
    autoComplete: g,
    form: N,
    nativeOptions: se,
    nativeSelectKey: je,
    isFormControl: J
  };
  return /* @__PURE__ */ h.jsx(LC, { ...E, children: /* @__PURE__ */ h.jsx(G_, { scope: r, ...Q, children: /* @__PURE__ */ h.jsx(Js.Provider, { scope: r, children: /* @__PURE__ */ h.jsx(
    X_,
    {
      scope: r,
      onNativeOptionAdd: Xe,
      onNativeOptionRemove: O,
      children: vb(A) ? A(Q) : s
    }
  ) }) }) });
}
ze(rb, "SelectProvider");
var Z_ = /* @__PURE__ */ ze((l) => {
  const { __scopeSelect: r, children: s, ...c } = l;
  return /* @__PURE__ */ h.jsx(
    rb,
    {
      __scopeSelect: r,
      ...c,
      internal_do_not_use_render: ({ isFormControl: u }) => /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
        s,
        u ? /* @__PURE__ */ h.jsx(
          g3,
          {
            __scopeSelect: r
          }
        ) : null
      ] })
    }
  );
}, "Select"), K_ = "SelectTrigger", ib = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ ze(function(r, s) {
    const { __scopeSelect: c, disabled: u = !1, ...d } = r, m = Ud(c), p = Xa(K_, c), b = p.disabled || u, y = Fe(s, p.onTriggerChange), x = Is(c), g = w.useRef("touch"), [S, _, N] = Ld((E) => {
      const M = x().filter((L) => !L.disabled), Y = M.find((L) => L.value === p.value), H = Bd(M, E, Y);
      H !== void 0 && p.onUserSelect(H.value);
    }), A = /* @__PURE__ */ ze((E) => {
      b || (p.onOpenChange(!0), N()), E && (p.triggerPointerDownPosRef.current = {
        x: Math.round(E.pageX),
        y: Math.round(E.pageY)
      });
    }, "handleOpen");
    return /* @__PURE__ */ h.jsx(VC, { asChild: !0, ...m, children: /* @__PURE__ */ h.jsx(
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
        "data-placeholder": zr(p.value) ? "" : void 0,
        ...d,
        ref: y,
        onClick: Pe(d.onClick, (E) => {
          E.currentTarget.focus(), g.current !== "mouse" && A(E);
        }),
        onPointerDown: Pe(d.onPointerDown, (E) => {
          g.current = E.pointerType;
          const M = E.target;
          M.hasPointerCapture(E.pointerId) && M.releasePointerCapture(E.pointerId), E.button === 0 && E.ctrlKey === !1 && E.pointerType === "mouse" && (A(E), E.preventDefault());
        }),
        onKeyDown: Pe(d.onKeyDown, (E) => {
          const M = S.current !== "";
          !(E.ctrlKey || E.altKey || E.metaKey) && E.key.length === 1 && (p.hasConsumerStoppedPropagationRef.current = E.isPropagationStopped(), _(E.key)), !(M && E.key === " ") && V_.includes(E.key) && (A(), E.preventDefault());
        })
      }
    ) });
  }, "SelectTrigger")
), P_ = "SelectValue", J_ = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ ze(function(r, s) {
    const { __scopeSelect: c, className: u, style: d, children: m, placeholder: p = "", ...b } = r, y = Xa(P_, c), { onValueNodeHasChildrenChange: x } = y, g = m !== void 0, S = Fe(s, y.onValueNodeChange);
    tt(() => {
      x(g);
    }, [x, g]);
    const _ = zr(y.value);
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
), I_ = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ ze(function(r, s) {
    const { __scopeSelect: c, children: u, ...d } = r;
    return /* @__PURE__ */ h.jsx($e.span, { "aria-hidden": !0, ...d, ref: s, children: u || "▼" });
  }, "SelectIcon")
), F_ = "SelectPortal", [$_, W_] = wl(F_, {
  forceMount: void 0
}), e3 = /* @__PURE__ */ ze((l) => {
  const { __scopeSelect: r, forceMount: s, ...c } = l;
  return /* @__PURE__ */ h.jsx($_, { scope: l.__scopeSelect, forceMount: s, children: /* @__PURE__ */ h.jsx(Gy, { asChild: !0, ...c }) });
}, "SelectPortal"), yl = "SelectContent", sb = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ ze(function(r, s) {
    const c = W_(yl, r.__scopeSelect), { forceMount: u = c.forceMount, ...d } = r, m = Xa(yl, r.__scopeSelect), [p, b] = w.useState();
    return tt(() => {
      b(new DocumentFragment());
    }, []), /* @__PURE__ */ h.jsx(Ks, { present: u || m.open, children: ({ present: y }) => y ? /* @__PURE__ */ h.jsx(a3, { ...d, ref: s }) : /* @__PURE__ */ h.jsx(t3, { ...d, fragment: p }) });
  }, "SelectContent")
), t3 = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ ze(function(r, s) {
  const { __scopeSelect: c, children: u, fragment: d } = r;
  return d ? Ar.createPortal(
    /* @__PURE__ */ h.jsx(cb, { scope: c, children: /* @__PURE__ */ h.jsx(Js.Slot, { scope: c, children: /* @__PURE__ */ h.jsx("div", { ref: s, children: u }) }) }),
    d
  ) : null;
}, "SelectContentFragment")), pn = 10, [cb, Sl] = wl(yl), n3 = /* @__PURE__ */ Ba("SelectContent.RemoveScroll"), a3 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ze(function(r, s) {
    const { __scopeSelect: c } = r, {
      position: u = lv.ItemAligned,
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
      collisionPadding: N,
      sticky: A,
      hideWhenDetached: E,
      avoidCollisions: M,
      //
      ...Y
    } = r, H = Xa(yl, c), [L, P] = w.useState(null), [q, G] = w.useState(null), V = Fe(s, P), [ee, F] = w.useState(null), [re, ne] = w.useState(
      null
    ), ge = Is(c), [he, W] = w.useState(!1), D = w.useRef(!1), I = w.useRef(!1), J = w.useRef(!1);
    w.useEffect(() => {
      if (L) return $y(L);
    }, [L]), Vs();
    const se = w.useCallback(
      (ae) => {
        const [te, ...ie] = ge().map((ke) => ke.ref.current), [ye] = ie.slice(-1), Oe = document.activeElement;
        for (const ke of ae)
          if (ke === Oe || (ke?.scrollIntoView({ block: "nearest" }), ke === te && q && (q.scrollTop = 0), ke === ye && q && (q.scrollTop = q.scrollHeight), ke?.focus(), document.activeElement !== Oe)) return;
      },
      [ge, q]
    ), X = w.useCallback(
      () => se([ee, L]),
      [se, ee, L]
    );
    w.useEffect(() => {
      he && X();
    }, [he, X]);
    const { onOpenChange: we, triggerPointerDownPosRef: je } = H;
    w.useEffect(() => {
      if (L) {
        let ae = { x: 0, y: 0 };
        const te = /* @__PURE__ */ ze((ye) => {
          ae = {
            x: Math.abs(Math.round(ye.pageX) - (je.current?.x ?? 0)),
            y: Math.abs(Math.round(ye.pageY) - (je.current?.y ?? 0))
          };
        }, "handlePointerMove"), ie = /* @__PURE__ */ ze((ye) => {
          ae.x <= 10 && ae.y <= 10 ? ye.preventDefault() : ye.composedPath().includes(L) || we(!1), document.removeEventListener("pointermove", te), je.current = null;
        }, "handlePointerUp");
        return je.current !== null && (document.addEventListener("pointermove", te), document.addEventListener("pointerup", ie, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", te), document.removeEventListener("pointerup", ie, { capture: !0 });
        };
      }
    }, [L, we, je]), w.useEffect(() => {
      const ae = /* @__PURE__ */ ze(() => we(!1), "close");
      return window.addEventListener("blur", ae), window.addEventListener("resize", ae), () => {
        window.removeEventListener("blur", ae), window.removeEventListener("resize", ae);
      };
    }, [we]);
    const [Xe, O] = Ld((ae) => {
      const te = ge().filter((Oe) => !Oe.disabled), ie = te.find((Oe) => Oe.ref.current === document.activeElement), ye = Bd(te, ae, ie);
      ye && setTimeout(() => ye.ref.current?.focus());
    }), Q = w.useCallback(
      (ae, te, ie) => {
        const ye = !I.current;
        ye && (I.current = !0);
        const Oe = !D.current && !ie;
        H.value !== void 0 && H.value === te || Oe ? (F(ae), Oe && (D.current = !0)) : ye && F(ae);
      },
      [H.value]
    ), $ = w.useCallback(() => L?.focus(), [L]), oe = w.useCallback(
      (ae, te, ie) => {
        if (!ae) return;
        const ye = !J.current;
        ye && (J.current = !0);
        const Oe = !D.current && !ie;
        (H.value !== void 0 && H.value === te || Oe || ye) && ne(ae);
      },
      [H.value]
    ), be = u === lv.Popper ? ov : l3, me = be === ov ? {
      side: b,
      sideOffset: y,
      align: x,
      alignOffset: g,
      arrowPadding: S,
      collisionBoundary: _,
      collisionPadding: N,
      sticky: A,
      hideWhenDetached: E,
      avoidCollisions: M
    } : {};
    return /* @__PURE__ */ h.jsx(
      cb,
      {
        scope: c,
        content: L,
        viewport: q,
        onViewportChange: G,
        itemRefCallback: Q,
        selectedItem: ee,
        onItemLeave: $,
        itemTextRefCallback: oe,
        focusSelectedItem: X,
        selectedItemText: re,
        position: u,
        isPositioned: he,
        searchRef: Xe,
        children: /* @__PURE__ */ h.jsx(kd, { as: n3, allowPinchZoom: !0, children: /* @__PURE__ */ h.jsx(
          gy,
          {
            asChild: !0,
            trapped: H.open,
            onMountAutoFocus: (ae) => {
              ae.preventDefault();
            },
            onUnmountAutoFocus: Pe(d, (ae) => {
              H.trigger?.focus({ preventScroll: !0 }), ae.preventDefault();
            }),
            children: /* @__PURE__ */ h.jsx(
              fy,
              {
                asChild: !0,
                disableOutsidePointerEvents: !0,
                onEscapeKeyDown: m,
                onPointerDownOutside: p,
                onFocusOutside: (ae) => ae.preventDefault(),
                onDismiss: () => H.onOpenChange(!1),
                children: /* @__PURE__ */ h.jsx(
                  be,
                  {
                    role: "listbox",
                    id: H.contentId,
                    "data-state": H.open ? "open" : "closed",
                    dir: H.dir,
                    onContextMenu: (ae) => ae.preventDefault(),
                    ...Y,
                    ...me,
                    onPlaced: () => W(!0),
                    ref: V,
                    style: {
                      // flex layout so we can place the scroll buttons properly
                      display: "flex",
                      flexDirection: "column",
                      // reset the outline by default as the content MAY get focused
                      outline: "none",
                      ...Y.style
                    },
                    onKeyDown: Pe(Y.onKeyDown, (ae) => {
                      const te = ae.ctrlKey || ae.altKey || ae.metaKey;
                      if (ae.key === "Tab" && ae.preventDefault(), !te && ae.key.length === 1 && O(ae.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(ae.key)) {
                        let ye = ge().filter((Oe) => !Oe.disabled).map((Oe) => Oe.ref.current);
                        if (["ArrowUp", "End"].includes(ae.key) && (ye = ye.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(ae.key)) {
                          const Oe = ae.target, ke = ye.indexOf(Oe);
                          ye = ye.slice(ke + 1);
                        }
                        setTimeout(() => se(ye)), ae.preventDefault();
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
), l3 = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ ze(function(r, s) {
  const { __scopeSelect: c, onPlaced: u, ...d } = r, m = Xa(yl, c), p = Sl(yl, c), [b, y] = w.useState(null), [x, g] = w.useState(null), S = Fe(s, g), _ = Is(c), N = w.useRef(!1), A = w.useRef(!0), { viewport: E, selectedItem: M, selectedItemText: Y, focusSelectedItem: H } = p, L = w.useCallback(() => {
    if (m.trigger && m.valueNode && b && x && E && M && Y) {
      const V = m.trigger.getBoundingClientRect(), ee = x.getBoundingClientRect(), F = m.valueNode.getBoundingClientRect(), re = Y.getBoundingClientRect();
      if (m.dir !== B_.RTL) {
        const ie = re.left - ee.left, ye = F.left - ie, Oe = V.left - ye, ke = V.width + Oe, jt = Math.max(ke, ee.width), nt = window.innerWidth - pn, He = ed(ye, [
          pn,
          // Prevents the content from going off the starting edge of the
          // viewport. It may still go off the ending edge, but this can be
          // controlled by the user since they may want to manage overflow in a
          // specific way.
          // https://github.com/radix-ui/primitives/issues/2049
          Math.max(pn, nt - jt)
        ]);
        b.style.minWidth = ke + "px", b.style.left = He + "px";
      } else {
        const ie = ee.right - re.right, ye = window.innerWidth - F.right - ie, Oe = window.innerWidth - V.right - ye, ke = V.width + Oe, jt = Math.max(ke, ee.width), nt = window.innerWidth - pn, He = ed(ye, [
          pn,
          Math.max(pn, nt - jt)
        ]);
        b.style.minWidth = ke + "px", b.style.right = He + "px";
      }
      const ne = _(), ge = window.innerHeight - pn * 2, he = E.scrollHeight, W = window.getComputedStyle(x), D = parseInt(W.borderTopWidth, 10), I = parseInt(W.paddingTop, 10), J = parseInt(W.borderBottomWidth, 10), se = parseInt(W.paddingBottom, 10), X = D + I + he + se + J, we = Math.min(M.offsetHeight * 5, X), je = window.getComputedStyle(E), Xe = parseInt(je.paddingTop, 10), O = parseInt(je.paddingBottom, 10), Q = V.top + V.height / 2 - pn, $ = ge - Q, oe = M.offsetHeight / 2, be = M.offsetTop + oe, me = D + I + be, ae = X - me;
      if (me <= Q) {
        const ie = ne.length > 0 && M === ne[ne.length - 1].ref.current;
        b.style.bottom = "0px";
        const ye = x.clientHeight - E.offsetTop - E.offsetHeight, Oe = Math.max(
          $,
          oe + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (ie ? O : 0) + ye + J
        ), ke = me + Oe;
        b.style.height = ke + "px";
      } else {
        const ie = ne.length > 0 && M === ne[0].ref.current;
        b.style.top = "0px";
        const Oe = Math.max(
          Q,
          D + E.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (ie ? Xe : 0) + oe
        ) + ae;
        b.style.height = Oe + "px", E.scrollTop = me - Q + E.offsetTop;
      }
      b.style.margin = `${pn}px 0`, b.style.minHeight = we + "px", b.style.maxHeight = ge + "px", u?.(), requestAnimationFrame(() => N.current = !0);
    }
  }, [
    _,
    m.trigger,
    m.valueNode,
    b,
    x,
    E,
    M,
    Y,
    m.dir,
    u
  ]);
  tt(() => L(), [L]);
  const [P, q] = w.useState();
  tt(() => {
    x && q(window.getComputedStyle(x).zIndex);
  }, [x]);
  const G = w.useCallback(
    (V) => {
      V && A.current === !0 && (L(), H?.(), A.current = !1);
    },
    [L, H]
  );
  return /* @__PURE__ */ h.jsx(
    o3,
    {
      scope: c,
      contentWrapper: b,
      shouldExpandOnScrollRef: N,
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
}, "SelectItemAlignedPosition")), ov = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ ze(function(r, s) {
  const {
    __scopeSelect: c,
    align: u = "start",
    collisionPadding: d = pn,
    ...m
  } = r, p = Ud(c);
  return /* @__PURE__ */ h.jsx(
    qC,
    {
      ...p,
      ...m,
      ref: s,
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
}, "SelectPopperPosition")), [o3, Hd] = wl(yl, {}), rv = "SelectViewport", r3 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ ze(function(r, s) {
    const { __scopeSelect: c, nonce: u, ...d } = r, m = Sl(rv, c), p = Hd(rv, c), b = Fe(s, m.onViewportChange), y = w.useRef(0);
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
      /* @__PURE__ */ h.jsx(Js.Slot, { scope: c, children: /* @__PURE__ */ h.jsx(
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
              const N = Math.abs(y.current - g.scrollTop);
              if (N > 0) {
                const A = window.innerHeight - pn * 2, E = parseFloat(S.style.minHeight), M = parseFloat(S.style.height), Y = Math.max(E, M);
                if (Y < A) {
                  const H = Y + N, L = Math.min(A, H), P = H - L;
                  S.style.height = L + "px", S.style.bottom === "0px" && (g.scrollTop = P > 0 ? P : 0, S.style.justifyContent = "flex-end");
                }
              }
            }
            y.current = g.scrollTop;
          })
        }
      ) })
    ] });
  }, "SelectViewport")
), i3 = "SelectGroup", [Y3, s3] = wl(i3), c3 = "SelectLabel", ub = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ ze(function(r, s) {
    const { __scopeSelect: c, ...u } = r, d = s3(c3, c);
    return /* @__PURE__ */ h.jsx($e.div, { id: d.id, ...u, ref: s });
  }, "SelectLabel")
), fd = "SelectItem", [u3, fb] = wl(fd), db = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ ze(function(r, s) {
    const {
      __scopeSelect: c,
      value: u,
      disabled: d = !1,
      textValue: m,
      ...p
    } = r, b = Xa(fd, c), y = Sl(fd, c), x = b.value === u, [g, S] = w.useState(m ?? ""), [_, N] = w.useState(!1), A = jn(
      (L) => y.itemRefCallback?.(L, u, d)
    ), E = Fe(s, A), M = bo(), Y = w.useRef("touch");
    function H(L) {
      b.hasConsumerStoppedPropagationRef.current = L.isPropagationStopped(), b.onUserSelect(u), b.onOpenChange(!1);
    }
    return ze(H, "handleSelect"), /* @__PURE__ */ h.jsx(
      u3,
      {
        scope: c,
        value: u,
        disabled: d,
        textId: M,
        isSelected: x,
        onItemTextChange: w.useCallback((L) => {
          S((P) => P || (L?.textContent ?? "").trim());
        }, []),
        children: /* @__PURE__ */ h.jsx(
          Js.ItemSlot,
          {
            scope: c,
            value: u,
            disabled: d,
            textValue: g,
            children: /* @__PURE__ */ h.jsx(
              $e.div,
              {
                role: "option",
                "aria-labelledby": M,
                "data-highlighted": _ ? "" : void 0,
                "aria-selected": x && _,
                "data-state": x ? "checked" : "unchecked",
                "aria-disabled": d || void 0,
                "data-disabled": d ? "" : void 0,
                tabIndex: d ? void 0 : -1,
                ...p,
                ref: E,
                onFocus: Pe(p.onFocus, () => N(!0)),
                onBlur: Pe(p.onBlur, () => N(!1)),
                onClick: Pe(p.onClick, (L) => {
                  d || Y.current !== "mouse" && H(L);
                }),
                onPointerUp: Pe(p.onPointerUp, (L) => {
                  d || Y.current === "mouse" && H(L);
                }),
                onPointerDown: Pe(p.onPointerDown, (L) => {
                  Y.current = L.pointerType;
                }),
                onPointerMove: Pe(p.onPointerMove, (L) => {
                  Y.current = L.pointerType, d ? y.onItemLeave?.() : Y.current === "mouse" && L.currentTarget.focus({ preventScroll: !0 });
                }),
                onPointerLeave: Pe(p.onPointerLeave, (L) => {
                  L.currentTarget === document.activeElement && y.onItemLeave?.();
                }),
                onKeyDown: Pe(p.onKeyDown, (L) => {
                  d || L.target !== L.currentTarget || y.searchRef?.current !== "" && L.key === " " || (Y_.includes(L.key) && H(L), L.key === " " && L.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }, "SelectItem")
), ys = "SelectItemText", f3 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ ze(function(r, s) {
    const { __scopeSelect: c, className: u, style: d, ...m } = r, p = Xa(ys, c), b = Sl(ys, c), y = fb(ys, c), x = Q_(ys, c), [g, S] = w.useState(null), _ = jn(
      (H) => b.itemTextRefCallback?.(H, y.value, y.disabled)
    ), N = Fe(
      s,
      S,
      y.onItemTextChange,
      _
    ), A = g?.textContent, E = w.useMemo(
      () => /* @__PURE__ */ h.jsx("option", { value: y.value, disabled: y.disabled, children: A }, y.value),
      [y.disabled, y.value, A]
    ), { onNativeOptionAdd: M, onNativeOptionRemove: Y } = x;
    return tt(() => (M(E), () => Y(E)), [M, Y, E]), /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
      /* @__PURE__ */ h.jsx($e.span, { id: y.textId, ...m, ref: N }),
      y.isSelected && p.valueNode && !p.valueNodeHasChildren && !zr(p.value) ? Ar.createPortal(m.children, p.valueNode) : null
    ] });
  }, "SelectItemText")
), d3 = "SelectItemIndicator", m3 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ze(function(r, s) {
    const { __scopeSelect: c, ...u } = r;
    return fb(d3, c).isSelected ? /* @__PURE__ */ h.jsx($e.span, { "aria-hidden": !0, ...u, ref: s }) : null;
  }, "SelectItemIndicator")
), iv = "SelectScrollUpButton", mb = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ ze(function(r, s) {
  const c = Sl(iv, r.__scopeSelect), u = Hd(iv, r.__scopeSelect), [d, m] = w.useState(!1), p = Fe(s, u.onScrollButtonChange);
  return tt(() => {
    if (c.viewport && c.isPositioned) {
      let b = function() {
        const x = y.scrollTop > 0;
        m(x);
      };
      ze(b, "handleScroll");
      const y = c.viewport;
      return b(), y.addEventListener("scroll", b), () => y.removeEventListener("scroll", b);
    }
  }, [c.viewport, c.isPositioned]), d ? /* @__PURE__ */ h.jsx(
    gb,
    {
      ...r,
      ref: p,
      onAutoScroll: () => {
        const { viewport: b, selectedItem: y } = c;
        b && y && (b.scrollTop = b.scrollTop - y.offsetHeight);
      }
    }
  ) : null;
}, "SelectScrollUpButton")), sv = "SelectScrollDownButton", hb = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ ze(function(r, s) {
  const c = Sl(sv, r.__scopeSelect), u = Hd(sv, r.__scopeSelect), [d, m] = w.useState(!1), p = Fe(s, u.onScrollButtonChange);
  return tt(() => {
    if (c.viewport && c.isPositioned) {
      let b = function() {
        const x = y.scrollHeight - y.clientHeight, g = Math.ceil(y.scrollTop) < x;
        m(g);
      };
      ze(b, "handleScroll");
      const y = c.viewport;
      return b(), y.addEventListener("scroll", b), () => y.removeEventListener("scroll", b);
    }
  }, [c.viewport, c.isPositioned]), d ? /* @__PURE__ */ h.jsx(
    gb,
    {
      ...r,
      ref: p,
      onAutoScroll: () => {
        const { viewport: b, selectedItem: y } = c;
        b && y && (b.scrollTop = b.scrollTop + y.offsetHeight);
      }
    }
  ) : null;
}, "SelectScrollDownButton")), gb = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ ze(function(r, s) {
  const { __scopeSelect: c, onAutoScroll: u, ...d } = r, m = Sl("SelectScrollButton", c), p = w.useRef(null), b = Is(c), y = w.useCallback(() => {
    p.current !== null && (window.clearInterval(p.current), p.current = null);
  }, []);
  return w.useEffect(() => () => y(), [y]), tt(() => {
    b().find((g) => g.ref.current === document.activeElement)?.ref.current?.scrollIntoView({ block: "nearest" });
  }, [b]), /* @__PURE__ */ h.jsx(
    $e.div,
    {
      "aria-hidden": !0,
      ...d,
      ref: s,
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
}, "SelectScrollButtonImpl")), pb = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ze(function(r, s) {
    const { __scopeSelect: c, ...u } = r;
    return /* @__PURE__ */ h.jsx($e.div, { "aria-hidden": !0, ...u, ref: s });
  }, "SelectSeparator")
), h3 = "SelectBubbleInput", g3 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ze(function({ __scopeSelect: r, ...s }, c) {
    const u = Xa(h3, r), { value: d, onValueChange: m, required: p, disabled: b, name: y, autoComplete: x, form: g, userSelection: S } = u, { nativeOptions: _, nativeSelectKey: N } = u, A = w.useRef(null), E = Fe(c, A), M = d ?? "", Y = w.useRef(M), H = w.useRef(S), L = w.useRef(!1), P = Array.from(_).some(
      (q) => (q.props.value ?? "") === ""
    );
    return w.useEffect(() => {
      const q = A.current;
      if (!q) return;
      const G = window.HTMLSelectElement.prototype, ee = Object.getOwnPropertyDescriptor(
        G,
        "value"
      ).set, F = S !== null && S !== H.current;
      H.current = S;
      const re = Y.current !== M;
      Y.current = M;
      const ne = F && re;
      if (F && !re && S.value !== M && !S.hasConsumerStoppedPropagation && ee) {
        L.current = !0;
        try {
          ee.call(q, S.value), q.dispatchEvent(new Event("change", { bubbles: !0 }));
        } finally {
          L.current = !1, ee.call(q, M);
        }
        return;
      }
      const ge = ne && !S.hasConsumerStoppedPropagation;
      if (re && ee) {
        const he = new Event("change", { bubbles: ge });
        ee.call(q, M), q.dispatchEvent(he);
      }
    }, [M, S]), /* @__PURE__ */ h.jsxs(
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
          L.current || m(q.target.value);
        },
        ...s,
        style: { ...$C, ...s.style },
        ref: E,
        defaultValue: M,
        children: [
          zr(d) && !P ? /* @__PURE__ */ h.jsx("option", { value: "" }) : null,
          Array.from(_)
        ]
      },
      N
    );
  }, "SelectBubbleInput")
);
function vb(l) {
  return typeof l == "function";
}
ze(vb, "isFunction");
function zr(l) {
  return l === "" || l === void 0;
}
ze(zr, "shouldShowPlaceholder");
function Ld(l) {
  const r = jn(l), s = w.useRef(""), c = w.useRef(0), u = w.useCallback(
    (m) => {
      const p = s.current + m;
      r(p);
      function b(y) {
        s.current = y, window.clearTimeout(c.current), y !== "" && (c.current = window.setTimeout(() => b(""), 1e3));
      }
      ze(b, "updateSearch"), b(p);
    },
    [r]
  ), d = w.useCallback(() => {
    s.current = "", window.clearTimeout(c.current);
  }, []);
  return w.useEffect(() => () => window.clearTimeout(c.current), []), [s, u, d];
}
ze(Ld, "useTypeaheadSearch");
function Bd(l, r, s) {
  const u = r.length > 1 && Array.from(r).every((y) => y === r[0]) ? r[0] : r, d = s ? l.indexOf(s) : -1;
  let m = yb(l, Math.max(d, 0));
  u.length === 1 && (m = m.filter((y) => y !== s));
  const b = m.find(
    (y) => y.textValue.toLowerCase().startsWith(u.toLowerCase())
  );
  return b !== s ? b : void 0;
}
ze(Bd, "findNextItem");
function yb(l, r) {
  return l.map((s, c) => l[(r + c) % l.length]);
}
ze(yb, "wrapArray");
const cv = Z_, uv = J_, dd = w.forwardRef(({ className: l, children: r, ...s }, c) => /* @__PURE__ */ h.jsxs(
  ib,
  {
    ref: c,
    className: _t(
      "flex h-9 w-full items-center justify-between rounded-md border border-slate-700 bg-slate-900/90 px-3 py-2 text-sm text-foreground shadow-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-sky-500 disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1",
      l
    ),
    ...s,
    children: [
      r,
      /* @__PURE__ */ h.jsx(I_, { asChild: !0, children: /* @__PURE__ */ h.jsx(Ls, { className: "h-4 w-4 opacity-50 ml-2 shrink-0" }) })
    ]
  }
));
dd.displayName = ib.displayName;
const bb = w.forwardRef(({ className: l, ...r }, s) => /* @__PURE__ */ h.jsx(
  mb,
  {
    ref: s,
    className: _t(
      "flex cursor-default items-center justify-center py-1 text-muted-foreground",
      l
    ),
    ...r,
    children: /* @__PURE__ */ h.jsx(pv, { className: "h-4 w-4" })
  }
));
bb.displayName = mb.displayName;
const xb = w.forwardRef(({ className: l, ...r }, s) => /* @__PURE__ */ h.jsx(
  hb,
  {
    ref: s,
    className: _t(
      "flex cursor-default items-center justify-center py-1 text-muted-foreground",
      l
    ),
    ...r,
    children: /* @__PURE__ */ h.jsx(Ls, { className: "h-4 w-4" })
  }
));
xb.displayName = hb.displayName;
const md = w.forwardRef(({ className: l, children: r, position: s = "popper", ...c }, u) => {
  const d = mv();
  return /* @__PURE__ */ h.jsx(e3, { container: d, children: /* @__PURE__ */ h.jsxs(
    sb,
    {
      ref: u,
      className: _t(
        "relative z-50 max-h-96 min-w-[8rem] overflow-hidden rounded-md border border-slate-700 bg-slate-900 text-foreground shadow-xl data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        s === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
        l
      ),
      position: s,
      ...c,
      children: [
        /* @__PURE__ */ h.jsx(bb, {}),
        /* @__PURE__ */ h.jsx(
          r3,
          {
            className: _t(
              "p-1",
              s === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"
            ),
            children: r
          }
        ),
        /* @__PURE__ */ h.jsx(xb, {})
      ]
    }
  ) });
});
md.displayName = sb.displayName;
const p3 = w.forwardRef(({ className: l, ...r }, s) => /* @__PURE__ */ h.jsx(
  ub,
  {
    ref: s,
    className: _t("px-2 py-1.5 text-xs font-semibold text-muted-foreground", l),
    ...r
  }
));
p3.displayName = ub.displayName;
const hd = w.forwardRef(({ className: l, children: r, ...s }, c) => /* @__PURE__ */ h.jsxs(
  db,
  {
    ref: c,
    className: _t(
      "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none focus:bg-slate-800 focus:text-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      l
    ),
    ...s,
    children: [
      /* @__PURE__ */ h.jsx("span", { className: "absolute right-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ h.jsx(m3, { children: /* @__PURE__ */ h.jsx(Rs, { className: "h-4 w-4 text-sky-400" }) }) }),
      /* @__PURE__ */ h.jsx(f3, { children: r })
    ]
  }
));
hd.displayName = db.displayName;
const v3 = w.forwardRef(({ className: l, ...r }, s) => /* @__PURE__ */ h.jsx(
  pb,
  {
    ref: s,
    className: _t("-mx-1 my-1 h-px bg-slate-800", l),
    ...r
  }
));
v3.displayName = pb.displayName;
const wb = ({
  currentBrand: l,
  currentVersion: r,
  latestVersion: s,
  availableBrands: c,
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
  onVersionChange: N,
  onFlash: A,
  buttonLabel: E,
  compact: M = !1
}) => {
  const Y = y.toLowerCase() === l.toLowerCase() && x.toLowerCase() === r.toLowerCase(), H = c.length > 0 ? c : [l], L = u.length > 0 ? u : [r];
  return /* @__PURE__ */ h.jsxs("div", { className: "space-y-3 font-sans", children: [
    !M && /* @__PURE__ */ h.jsxs("div", { className: "text-xs font-semibold text-slate-400 flex items-center gap-1.5 mb-1", children: [
      /* @__PURE__ */ h.jsx(Bs, { className: "h-3.5 w-3.5 text-sky-400" }),
      /* @__PURE__ */ h.jsx("span", { children: "Firmware Lifecycle & Differential Flashing" })
    ] }),
    /* @__PURE__ */ h.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5", children: [
      /* @__PURE__ */ h.jsxs("div", { children: [
        /* @__PURE__ */ h.jsx("label", { className: "text-[11px] font-medium text-muted-foreground mb-1 block", children: "HVAC Protocol Engine" }),
        /* @__PURE__ */ h.jsxs(
          cv,
          {
            value: y,
            disabled: m || g,
            onValueChange: _,
            children: [
              /* @__PURE__ */ h.jsx(dd, { children: /* @__PURE__ */ h.jsx(uv, { placeholder: "Select HVAC brand" }) }),
              /* @__PURE__ */ h.jsx(md, { children: H.map((P) => /* @__PURE__ */ h.jsx(hd, { value: P, children: LS(P) }, P)) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ h.jsxs("div", { children: [
        /* @__PURE__ */ h.jsx("label", { className: "text-[11px] font-medium text-muted-foreground mb-1 block", children: "Target Release" }),
        /* @__PURE__ */ h.jsxs(
          cv,
          {
            value: x,
            disabled: m || g,
            onValueChange: N,
            children: [
              /* @__PURE__ */ h.jsx(dd, { children: /* @__PURE__ */ h.jsx(uv, { placeholder: "Select release" }) }),
              /* @__PURE__ */ h.jsx(md, { children: L.map((P) => /* @__PURE__ */ h.jsxs(hd, { value: P, children: [
                P,
                " ",
                P === s ? "(Latest)" : ""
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
      /* @__PURE__ */ h.jsx(Wv, { value: p })
    ] }) : /* @__PURE__ */ h.jsxs(
      zt,
      {
        variant: "flash",
        size: "default",
        className: "w-full flex items-center justify-center gap-2",
        disabled: !d || Y || g,
        onClick: A,
        children: [
          /* @__PURE__ */ h.jsx(d2, { className: "h-4 w-4" }),
          d ? Y ? "Target Protocol Engine Already Active" : E || "Flash Engine via LAN (Port 3232)" : "Device Offline (Port 3232 Unreachable)"
        ]
      }
    ),
    S && /* @__PURE__ */ h.jsxs("div", { className: "rounded-md border border-rose-500/30 bg-rose-500/10 p-2.5 text-xs text-rose-300 flex items-center gap-2", children: [
      /* @__PURE__ */ h.jsx(r2, { className: "h-4 w-4 shrink-0 text-rose-400" }),
      /* @__PURE__ */ h.jsx("span", { children: S })
    ] })
  ] });
};
function y3(l, r) {
  const c = Rt((u) => u.hass);
  return w.useMemo(() => {
    const u = Object.values(l.diagnostics || {}), d = (F) => {
      const re = u.find(F);
      if (!re) return null;
      const ne = c?.states?.[re.entity_id];
      return ne && ne.state !== "unavailable" && ne.state !== "unknown" ? ne.state : re.state || null;
    }, m = d((F) => F.entity_id.includes("supply_voltage") || F.entity_id.includes("voltage")), b = d((F) => F.entity_id.includes("power_supply_fault")) === "on", y = VS(m), x = d(
      (F) => F.entity_id.includes("bus_cable_disconnected") || F.entity_id.includes("silent")
    ), g = d((F) => F.entity_id.includes("bus_polarity")), S = d((F) => F.entity_id.includes("bus_protocol_port")) || "UART2 (CN105/S21)", _ = x === "on", N = g === "on", A = !_ && !N, E = d((F) => F.entity_id.includes("reset_reason")) || "Power-on / Normal", M = d((F) => F.entity_id.includes("boot_count")) || "1", Y = l.active_slot || "ota_0", H = d((F) => F.entity_id.includes("outdoor_temperature")), L = d((F) => F.entity_id.includes("compressor_frequency")), P = d((F) => F.entity_id.includes("wifi_signal") || F.entity_id.includes("wifi")), q = BS(P), G = d((F) => F.entity_id.includes("uptime")), V = HS(G), ee = [];
    return b && ee.push("24VAC / 3V3 Rail Power Fault Detected"), _ && ee.push("HVAC Comm Cable Disconnected or Silent"), N && ee.push("HVAC UART Bus Polarity Reversed"), {
      voltage: {
        raw: m ? `${m} V` : "3.30 V",
        volts: y.volts,
        isFault: b,
        health: y
      },
      bus: {
        cableDisconnected: _,
        polarityReversed: N,
        port: S,
        isHealthy: A
      },
      silicon: {
        resetReason: E,
        bootCount: M,
        activeSlot: Y
      },
      hvac: {
        outdoorTemp: H ? `${H}°C` : null,
        compressorHz: L ? `${L} Hz` : null
      },
      network: {
        wifiSignal: q,
        uptime: V,
        host: l.host,
        port: l.ota_port
      },
      hasAlert: ee.length > 0,
      alertMessages: ee
    };
  }, [l, c]);
}
const b3 = ({ node: l }) => {
  const r = y3(l), { voltage: s, bus: c, silicon: u, hvac: d, network: m, hasAlert: p, alertMessages: b } = r;
  return /* @__PURE__ */ h.jsxs("div", { className: "space-y-4", children: [
    p && /* @__PURE__ */ h.jsxs("div", { className: "p-3 rounded-lg border border-rose-500/30 bg-rose-500/10 text-rose-300 text-xs flex flex-wrap gap-4 items-center", children: [
      /* @__PURE__ */ h.jsxs("div", { className: "flex items-center gap-1.5 font-semibold text-rose-400", children: [
        /* @__PURE__ */ h.jsx(bv, { className: "h-4 w-4" }),
        /* @__PURE__ */ h.jsx("span", { children: "Hardware Diagnostics Alert:" })
      ] }),
      b.map((y, x) => /* @__PURE__ */ h.jsxs("span", { children: [
        "• ",
        y
      ] }, x))
    ] }),
    /* @__PURE__ */ h.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5 text-xs", children: [
      /* @__PURE__ */ h.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ h.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ h.jsx(_p, { className: "h-3 w-3 text-sky-400" }),
          " LAN Socket"
        ] }),
        /* @__PURE__ */ h.jsxs("span", { className: "font-mono text-slate-200 font-semibold text-xs mt-1 block truncate", children: [
          m.host,
          ":",
          m.port
        ] })
      ] }),
      /* @__PURE__ */ h.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ h.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ h.jsx(yv, { className: "h-3 w-3 text-sky-400" }),
          " Boot Slot"
        ] }),
        /* @__PURE__ */ h.jsxs("span", { className: "font-mono text-sky-400 font-semibold text-xs mt-1 block", children: [
          u.activeSlot,
          " ",
          /* @__PURE__ */ h.jsx("span", { className: "text-[10px] text-slate-400 font-normal", children: "(Ping-Pong)" })
        ] })
      ] }),
      /* @__PURE__ */ h.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ h.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ h.jsx(xv, { className: `h-3 w-3 ${s.isFault ? "text-rose-400" : "text-emerald-400"}` }),
          " 3V3 Rail Voltage"
        ] }),
        /* @__PURE__ */ h.jsxs("span", { className: "font-mono text-slate-200 font-semibold text-xs mt-1 flex items-center gap-1.5", children: [
          s.raw,
          /* @__PURE__ */ h.jsx(
            "span",
            {
              className: `text-[10px] px-1 py-0.2 rounded font-sans font-medium ${s.isFault ? "bg-rose-500/20 text-rose-300" : "bg-emerald-500/10 text-emerald-400"}`,
              children: s.health.label
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ h.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ h.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ h.jsx(t2, { className: `h-3 w-3 ${c.isHealthy ? "text-emerald-400" : "text-rose-400"}` }),
          " HVAC Bus Cable"
        ] }),
        /* @__PURE__ */ h.jsx("span", { className: "text-slate-200 font-semibold text-xs mt-1 flex items-center gap-1", children: c.cableDisconnected ? /* @__PURE__ */ h.jsx("span", { className: "text-rose-400", children: "Disconnected" }) : c.polarityReversed ? /* @__PURE__ */ h.jsx("span", { className: "text-amber-400", children: "Polarity Inverted" }) : /* @__PURE__ */ h.jsxs("span", { className: "text-emerald-400 flex items-center gap-1", children: [
          /* @__PURE__ */ h.jsx(Jf, { className: "h-3 w-3" }),
          c.port ? `Active (${c.port})` : "Active / Verified"
        ] }) })
      ] }),
      /* @__PURE__ */ h.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ h.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ h.jsx(L2, { className: `h-3 w-3 ${m.wifiSignal.color}` }),
          " Wi-Fi RSSI"
        ] }),
        /* @__PURE__ */ h.jsx("span", { className: `font-mono font-semibold text-xs mt-1 block ${m.wifiSignal.color}`, children: m.wifiSignal.label })
      ] }),
      /* @__PURE__ */ h.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ h.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ h.jsx(u2, { className: "h-3 w-3 text-slate-400" }),
          " Uptime"
        ] }),
        /* @__PURE__ */ h.jsx("span", { className: "text-slate-200 font-semibold text-xs mt-1 block truncate", children: m.uptime })
      ] }),
      /* @__PURE__ */ h.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ h.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ h.jsx(yd, { className: "h-3 w-3 text-slate-400" }),
          " Reset Reason"
        ] }),
        /* @__PURE__ */ h.jsx("span", { className: "text-slate-300 font-semibold text-xs mt-1 block truncate", children: u.resetReason })
      ] }),
      /* @__PURE__ */ h.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ h.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ h.jsx(vd, { className: "h-3 w-3 text-slate-400" }),
          " Boot Counter"
        ] }),
        /* @__PURE__ */ h.jsxs("span", { className: "font-mono text-slate-300 font-semibold text-xs mt-1 block", children: [
          "#",
          u.bootCount
        ] })
      ] }),
      d.outdoorTemp && /* @__PURE__ */ h.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ h.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ h.jsx(k2, { className: "h-3 w-3 text-sky-400" }),
          " Outdoor Temp"
        ] }),
        /* @__PURE__ */ h.jsx("span", { className: "font-mono text-slate-200 font-semibold text-xs mt-1 block", children: d.outdoorTemp })
      ] }),
      d.compressorHz && /* @__PURE__ */ h.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ h.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ h.jsx(p2, { className: "h-3 w-3 text-amber-400" }),
          " Compressor"
        ] }),
        /* @__PURE__ */ h.jsx("span", { className: "font-mono text-slate-200 font-semibold text-xs mt-1 block", children: d.compressorHz })
      ] }),
      /* @__PURE__ */ h.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ h.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ h.jsx(Jf, { className: "h-3 w-3 text-emerald-400" }),
          " Factory Calibration"
        ] }),
        /* @__PURE__ */ h.jsx("span", { className: "font-mono text-emerald-400 font-semibold text-xs mt-1 block truncate", children: "0xf000 (Locked)" })
      ] }),
      /* @__PURE__ */ h.jsxs("div", { className: "rounded-lg bg-slate-900 border border-slate-800 p-2.5", children: [
        /* @__PURE__ */ h.jsxs("span", { className: "text-slate-400 text-[11px] font-medium flex items-center gap-1", children: [
          /* @__PURE__ */ h.jsx(_p, { className: "h-3 w-3 text-slate-400" }),
          " Hardware MAC"
        ] }),
        /* @__PURE__ */ h.jsx("span", { className: "font-mono text-slate-300 font-semibold text-xs mt-1 block truncate", children: l.mac })
      ] })
    ] })
  ] });
}, x3 = ({
  node: l,
  isExpanded: r,
  selectedBrand: s,
  selectedVersion: c,
  isSubmitting: u,
  errorMessage: d,
  onToggle: m,
  onBrandChange: p,
  onVersionChange: b,
  onFlash: y
}) => {
  const x = Rt((N) => N.setActiveModal), g = Rt((N) => N.cancelFlash), S = l.is_online !== !1, _ = !!l.latest_version && l.latest_version !== l.installed_version;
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
                className: `p-1.5 rounded-lg border transition-transform duration-200 shrink-0 ${r ? "bg-slate-800 border-slate-700 rotate-180" : "bg-slate-900 border-slate-800"}`,
                children: /* @__PURE__ */ h.jsx(Ls, { className: "h-4 w-4 text-slate-400" })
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
            l.ota_in_progress && /* @__PURE__ */ h.jsx(ea, { variant: "flashing", className: "flex items-center gap-1.5 animate-pulse", children: /* @__PURE__ */ h.jsxs("span", { children: [
              "Flashing ",
              Math.round(l.ota_progress),
              "%"
            ] }) }),
            /* @__PURE__ */ h.jsxs(ea, { variant: S ? "online" : "offline", children: [
              "● ",
              S ? "Online" : "Offline"
            ] }),
            /* @__PURE__ */ h.jsx(ea, { variant: "brand", children: l.brand.toUpperCase() }),
            /* @__PURE__ */ h.jsxs(ea, { variant: "slot", children: [
              /* @__PURE__ */ h.jsx(yv, { className: "h-2.5 w-2.5 mr-1" }),
              l.active_slot
            ] }),
            /* @__PURE__ */ h.jsxs(ea, { variant: _ ? "version" : "outline", className: _ ? "border-amber-500/40 text-amber-300" : "", children: [
              "v",
              l.installed_version,
              _ && " (Update)"
            ] })
          ] })
        ]
      }
    ),
    r && /* @__PURE__ */ h.jsxs("div", { className: "p-4 pt-3 border-t border-slate-800/80 bg-slate-950/70 space-y-5 animate-in fade-in-50 duration-150", children: [
      /* @__PURE__ */ h.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-800/60", children: [
        /* @__PURE__ */ h.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ h.jsxs(
            zt,
            {
              variant: "outline",
              size: "sm",
              onClick: (N) => {
                N.stopPropagation(), x("restart", l);
              },
              className: "h-8 px-2.5 text-xs border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ h.jsx(yd, { className: "h-3.5 w-3.5 text-amber-400" }),
                /* @__PURE__ */ h.jsx("span", { children: "Restart" })
              ]
            }
          ),
          /* @__PURE__ */ h.jsxs(
            zt,
            {
              variant: "outline",
              size: "sm",
              onClick: (N) => {
                N.stopPropagation(), x("rollback", l);
              },
              className: "h-8 px-2.5 text-xs border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ h.jsx(y2, { className: "h-3.5 w-3.5 text-sky-400" }),
                /* @__PURE__ */ h.jsx("span", { children: "Slot Rollback" })
              ]
            }
          ),
          /* @__PURE__ */ h.jsxs(
            zt,
            {
              variant: "outline",
              size: "sm",
              onClick: (N) => {
                N.stopPropagation(), x("changelog", l);
              },
              className: "h-8 px-2.5 text-xs border-slate-700 bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ h.jsx(vv, { className: "h-3.5 w-3.5 text-slate-400" }),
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
            onClick: (N) => {
              N.stopPropagation(), g(l.entry_id);
            },
            className: "h-8 px-2.5 text-xs bg-rose-600/20 text-rose-300 border border-rose-500/30 hover:bg-rose-600/40 flex items-center gap-1",
            children: [
              /* @__PURE__ */ h.jsx(Ww, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ h.jsx("span", { children: "Cancel OTA" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ h.jsxs("div", { children: [
        /* @__PURE__ */ h.jsxs("div", { className: "text-xs font-semibold text-slate-400 flex items-center gap-1.5 mb-2.5", children: [
          /* @__PURE__ */ h.jsx(vd, { className: "h-3.5 w-3.5 text-sky-400" }),
          /* @__PURE__ */ h.jsx("span", { children: "Hardware & Bus Physical Layer Diagnostics" })
        ] }),
        /* @__PURE__ */ h.jsx(b3, { node: l })
      ] }),
      /* @__PURE__ */ h.jsx("div", { className: "pt-2 border-t border-slate-800/60", children: /* @__PURE__ */ h.jsx(
        wb,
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
          selectedBrand: s,
          selectedVersion: c,
          isSubmitting: u,
          errorMessage: d,
          onBrandChange: (N) => p(l.node_id, N),
          onVersionChange: (N) => b(l.node_id, N),
          onFlash: () => y(l)
        }
      ) })
    ] })
  ] });
};
var w3 = Object.defineProperty, $t = (l, r) => w3(l, "name", { value: r, configurable: !0 }), Vd = "Dialog", [Sb, q3] = /* @__PURE__ */ xl(Vd), [S3, kn] = Sb(Vd), C3 = /* @__PURE__ */ $t((l) => {
  const {
    __scopeDialog: r,
    children: s,
    open: c,
    defaultOpen: u,
    onOpenChange: d,
    modal: m = !0
  } = l, p = w.useRef(null), b = w.useRef(null), { nodes: y, registry: x } = yy(), [g, S] = Hs({
    prop: c,
    defaultProp: u ?? !1,
    onChange: d,
    caller: Vd
  }), [_, N] = w.useState(0), [A, E] = w.useState(0);
  return /* @__PURE__ */ h.jsx(
    S3,
    {
      scope: r,
      triggerRef: p,
      contentRef: b,
      contentId: bo(),
      titleId: bo(),
      descriptionId: bo(),
      titlePresent: _ > 0,
      descriptionPresent: A > 0,
      setTitleCount: N,
      setDescriptionCount: E,
      open: g,
      onOpenChange: S,
      onOpenToggle: w.useCallback(() => S((M) => !M), [S]),
      modal: m,
      branchNodes: y,
      branchRegistry: x,
      children: s
    }
  );
}, "Dialog"), Cb = "DialogPortal", [_3, _b] = Sb(Cb, {
  forceMount: void 0
}), E3 = /* @__PURE__ */ $t((l) => {
  const { __scopeDialog: r, forceMount: s, children: c, container: u } = l, d = kn(Cb, r);
  return /* @__PURE__ */ h.jsx(_3, { scope: r, forceMount: s, children: w.Children.map(c, (m) => /* @__PURE__ */ h.jsx(Ks, { present: s || d.open, children: /* @__PURE__ */ h.jsx(Gy, { asChild: !0, container: u, children: m }) })) });
}, "DialogPortal"), gd = "DialogOverlay", Eb = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ $t(function(r, s) {
    const c = _b(gd, r.__scopeDialog), { forceMount: u = c.forceMount, ...d } = r, m = kn(gd, r.__scopeDialog);
    return m.modal ? /* @__PURE__ */ h.jsx(Ks, { present: u || m.open, children: /* @__PURE__ */ h.jsx(T3, { ...d, ref: s }) }) : null;
  }, "DialogOverlay")
), N3 = /* @__PURE__ */ Ba("DialogOverlay.RemoveScroll"), T3 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ $t(function(r, s) {
    const { __scopeDialog: c, ...u } = r, d = kn(gd, c), m = dy(), p = Fe(s, m);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside
      // `RemoveScroll` (eg. when `Overlay` and `Content` are siblings). Nested
      // layers are registered as branches and added as shards so they remain
      // scrollable too. See https://github.com/radix-ui/primitives/issues/3423
      /* @__PURE__ */ h.jsx(
        kd,
        {
          as: N3,
          allowPinchZoom: !0,
          shards: w.useMemo(
            () => [d.contentRef, ...d.branchNodes.map((b) => ({ current: b }))],
            [d.contentRef, d.branchNodes]
          ),
          children: /* @__PURE__ */ h.jsx(
            $e.div,
            {
              "data-state": Yd(d.open),
              ...u,
              ref: p,
              style: { pointerEvents: "auto", ...u.style }
            }
          )
        }
      )
    );
  }, "DialogOverlayImpl")
), Or = "DialogContent", Nb = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ $t(function(r, s) {
    const c = _b(Or, r.__scopeDialog), { forceMount: u = c.forceMount, ...d } = r, m = kn(Or, r.__scopeDialog);
    return /* @__PURE__ */ h.jsx(Ks, { present: u || m.open, children: m.modal ? /* @__PURE__ */ h.jsx(O3, { ...d, ref: s }) : /* @__PURE__ */ h.jsx(A3, { ...d, ref: s }) });
  }, "DialogContent")
), O3 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ $t(function(r, s) {
    const c = kn(Or, r.__scopeDialog), u = w.useRef(null), d = Fe(s, c.contentRef, u);
    return w.useEffect(() => {
      const m = u.current;
      if (m) return $y(m);
    }, []), /* @__PURE__ */ h.jsx(
      Tb,
      {
        ...r,
        ref: d,
        trapFocus: c.open,
        disableOutsidePointerEvents: c.open,
        onCloseAutoFocus: Pe(r.onCloseAutoFocus, (m) => {
          m.preventDefault(), c.triggerRef.current?.focus();
        }),
        onPointerDownOutside: Pe(r.onPointerDownOutside, (m) => {
          const p = m.detail.originalEvent, b = p.button === 0 && p.ctrlKey === !0;
          (p.button === 2 || b) && m.preventDefault();
        }),
        onFocusOutside: Pe(
          r.onFocusOutside,
          (m) => m.preventDefault()
        )
      }
    );
  }, "DialogContentModal")
), A3 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ $t(function(r, s) {
    const c = kn(Or, r.__scopeDialog), u = w.useRef(!1), d = w.useRef(!1);
    return /* @__PURE__ */ h.jsx(
      Tb,
      {
        ...r,
        ref: s,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (m) => {
          r.onCloseAutoFocus?.(m), m.defaultPrevented || (u.current || c.triggerRef.current?.focus(), m.preventDefault()), u.current = !1, d.current = !1;
        },
        onInteractOutside: (m) => {
          r.onInteractOutside?.(m), m.defaultPrevented || (u.current = !0, m.detail.originalEvent.type === "pointerdown" && (d.current = !0));
          const p = m.target;
          c.triggerRef.current?.contains(p) && m.preventDefault(), m.detail.originalEvent.type === "focusin" && d.current && m.preventDefault();
        }
      }
    );
  }, "DialogContentNonModal")
), Tb = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ $t(function(r, s) {
    const {
      __scopeDialog: c,
      trapFocus: u,
      onOpenAutoFocus: d,
      onCloseAutoFocus: m,
      "aria-describedby": p,
      children: b,
      ...y
    } = r, x = kn(Or, c);
    return Vs(), /* @__PURE__ */ h.jsx(vy, { registry: x.branchRegistry, children: /* @__PURE__ */ h.jsx(
      gy,
      {
        asChild: !0,
        loop: !0,
        trapped: u,
        branches: x.branchNodes,
        onMountAutoFocus: d,
        onUnmountAutoFocus: m,
        children: /* @__PURE__ */ h.jsx(
          fy,
          {
            role: "dialog",
            id: x.contentId,
            "aria-labelledby": x.titlePresent ? x.titleId : void 0,
            "aria-describedby": x.descriptionPresent ? Rb(p, x.descriptionId) : p,
            "data-state": Yd(x.open),
            ...y,
            ref: s,
            deferPointerDownOutside: !0,
            onDismiss: () => x.onOpenChange(!1),
            children: b
          }
        )
      }
    ) });
  }, "DialogContentImpl")
), Ob = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ $t(function(r, s) {
    const { __scopeDialog: c, ...u } = r, d = kn("DialogTitle", c), { setTitleCount: m } = d;
    return tt(() => (m((p) => p + 1), () => m((p) => p - 1)), [m]), /* @__PURE__ */ h.jsx($e.h2, { id: d.titleId, ...u, ref: s });
  }, "DialogTitle")
), Ab = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ $t(function(r, s) {
    const { __scopeDialog: c, ...u } = r, d = kn("DialogDescription", c), { setDescriptionCount: m } = d;
    return tt(() => (m((p) => p + 1), () => m((p) => p - 1)), [m]), /* @__PURE__ */ h.jsx($e.p, { id: d.descriptionId, ...u, ref: s });
  }, "DialogDescription")
), R3 = "DialogClose", z3 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ $t(function(r, s) {
    const { __scopeDialog: c, ...u } = r, d = kn(R3, c);
    return /* @__PURE__ */ h.jsx(
      $e.button,
      {
        type: "button",
        ...u,
        ref: s,
        onClick: Pe(r.onClick, () => d.onOpenChange(!1))
      }
    );
  }, "DialogClose")
);
function Rb(...l) {
  const r = /* @__PURE__ */ new Set();
  for (const s of l)
    if (typeof s == "string")
      for (const c of String(s).trim().split(/\s+/))
        c && r.add(c);
  return r.size > 0 ? Array.from(r).join(" ") : void 0;
}
$t(Rb, "concatAriaDescribedby");
function Yd(l) {
  return l ? "open" : "closed";
}
$t(Yd, "getState");
const Pf = C3, j3 = E3, zb = w.forwardRef(({ className: l, ...r }, s) => /* @__PURE__ */ h.jsx(
  Eb,
  {
    ref: s,
    className: _t(
      "fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      l
    ),
    ...r
  }
));
zb.displayName = Eb.displayName;
const Es = w.forwardRef(({ className: l, children: r, ...s }, c) => {
  const u = mv();
  return /* @__PURE__ */ h.jsxs(j3, { container: u, children: [
    /* @__PURE__ */ h.jsx(zb, {}),
    /* @__PURE__ */ h.jsxs(
      Nb,
      {
        ref: c,
        className: _t(
          "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border border-slate-800 bg-slate-900 p-6 shadow-2xl duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-xl",
          l
        ),
        ...s,
        children: [
          r,
          /* @__PURE__ */ h.jsxs(z3, { className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground", children: [
            /* @__PURE__ */ h.jsx(V2, { className: "h-4 w-4" }),
            /* @__PURE__ */ h.jsx("span", { className: "sr-only", children: "Close" })
          ] })
        ]
      }
    )
  ] });
});
Es.displayName = Nb.displayName;
const Ns = ({
  className: l,
  ...r
}) => /* @__PURE__ */ h.jsx(
  "div",
  {
    className: _t(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      l
    ),
    ...r
  }
);
Ns.displayName = "DialogHeader";
const Ts = ({
  className: l,
  ...r
}) => /* @__PURE__ */ h.jsx(
  "div",
  {
    className: _t(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
      l
    ),
    ...r
  }
);
Ts.displayName = "DialogFooter";
const Os = w.forwardRef(({ className: l, ...r }, s) => /* @__PURE__ */ h.jsx(
  Ob,
  {
    ref: s,
    className: _t(
      "text-lg font-semibold leading-none tracking-tight text-foreground",
      l
    ),
    ...r
  }
));
Os.displayName = Ob.displayName;
const As = w.forwardRef(({ className: l, ...r }, s) => /* @__PURE__ */ h.jsx(
  Ab,
  {
    ref: s,
    className: _t("text-sm text-muted-foreground", l),
    ...r
  }
));
As.displayName = Ab.displayName;
const M3 = () => {
  const { activeModal: l, setActiveModal: r, restartNode: s, rollbackNode: c, getReleaseNotes: u } = Rt(), [d, m] = w.useState(!1), [p, b] = w.useState(null), [y, x] = w.useState(!1), g = l.node, S = l.type !== null && g !== null;
  w.useEffect(() => {
    if (l.type === "changelog" && g) {
      m(!0);
      const E = g.latest_version || g.installed_version;
      u(E).then((M) => {
        b(M || "No release notes available for this version.");
      }).finally(() => m(!1));
    } else
      b(null), x(!1);
  }, [l.type, g, u]);
  const _ = () => {
    d || (r(null), x(!1));
  }, N = async () => {
    if (g) {
      m(!0);
      try {
        await s(g.entry_id), x(!0), setTimeout(() => _(), 1200);
      } finally {
        m(!1);
      }
    }
  }, A = async () => {
    if (g) {
      m(!0);
      try {
        await c(g.entry_id), x(!0), setTimeout(() => _(), 1200);
      } finally {
        m(!1);
      }
    }
  };
  return !S || !g ? null : /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
    l.type === "restart" && /* @__PURE__ */ h.jsx(Pf, { open: !0, onOpenChange: _, children: /* @__PURE__ */ h.jsxs(Es, { className: "max-w-md bg-slate-900 border-slate-800 text-slate-100", children: [
      /* @__PURE__ */ h.jsxs(Ns, { children: [
        /* @__PURE__ */ h.jsx("div", { className: "h-10 w-10 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center mb-2", children: /* @__PURE__ */ h.jsx(yd, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ h.jsxs(Os, { className: "text-base text-white", children: [
          "Restart Controller (",
          g.mac_suffix,
          ")?"
        ] }),
        /* @__PURE__ */ h.jsxs(As, { className: "text-xs text-slate-400 pt-1", children: [
          "This triggers a software reboot of ",
          /* @__PURE__ */ h.jsx("strong", { children: g.name }),
          " on IP ",
          g.host,
          ". HVAC communication will momentarily pause and resume in ~5 seconds."
        ] })
      ] }),
      /* @__PURE__ */ h.jsxs(Ts, { className: "mt-4 gap-2", children: [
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
            onClick: N,
            className: "text-xs bg-amber-600 hover:bg-amber-500 text-white font-medium flex items-center gap-1.5",
            children: [
              d ? /* @__PURE__ */ h.jsx(bs, { className: "h-3.5 w-3.5 animate-spin" }) : y ? /* @__PURE__ */ h.jsx(Rs, { className: "h-3.5 w-3.5 text-emerald-300" }) : null,
              /* @__PURE__ */ h.jsx("span", { children: y ? "Rebooting..." : "Confirm Restart" })
            ]
          }
        )
      ] })
    ] }) }),
    l.type === "rollback" && /* @__PURE__ */ h.jsx(Pf, { open: !0, onOpenChange: _, children: /* @__PURE__ */ h.jsxs(Es, { className: "max-w-md bg-slate-900 border-slate-800 text-slate-100", children: [
      /* @__PURE__ */ h.jsxs(Ns, { children: [
        /* @__PURE__ */ h.jsx("div", { className: "h-10 w-10 rounded-full bg-rose-500/10 text-rose-400 flex items-center justify-center mb-2", children: /* @__PURE__ */ h.jsx(bv, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ h.jsx(Os, { className: "text-base text-white", children: "Rollback Active Boot Partition?" }),
        /* @__PURE__ */ h.jsxs(As, { className: "text-xs text-slate-400 pt-1", children: [
          "The controller will immediately toggle its active partition from",
          " ",
          /* @__PURE__ */ h.jsx("span", { className: "font-mono text-sky-300 font-semibold", children: g.active_slot }),
          " to the alternate slot",
          " ",
          /* @__PURE__ */ h.jsx("span", { className: "font-mono text-sky-300 font-semibold", children: g.active_slot === "ota_0" ? "ota_1" : "ota_0" }),
          ". Use this if a recent firmware or brand change resulted in communication errors."
        ] })
      ] }),
      /* @__PURE__ */ h.jsxs(Ts, { className: "mt-4 gap-2", children: [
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
              d ? /* @__PURE__ */ h.jsx(bs, { className: "h-3.5 w-3.5 animate-spin" }) : y ? /* @__PURE__ */ h.jsx(Rs, { className: "h-3.5 w-3.5" }) : null,
              /* @__PURE__ */ h.jsx("span", { children: y ? "Partition Toggled" : "Execute Rollback" })
            ]
          }
        )
      ] })
    ] }) }),
    l.type === "changelog" && /* @__PURE__ */ h.jsx(Pf, { open: !0, onOpenChange: _, children: /* @__PURE__ */ h.jsxs(Es, { className: "max-w-xl bg-slate-900 border-slate-800 text-slate-100 max-h-[80vh] flex flex-col", children: [
      /* @__PURE__ */ h.jsxs(Ns, { children: [
        /* @__PURE__ */ h.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ h.jsx(vv, { className: "h-5 w-5 text-sky-400" }),
          /* @__PURE__ */ h.jsxs(Os, { className: "text-base text-white", children: [
            "Firmware Changelog — ",
            g.latest_version || g.installed_version
          ] })
        ] }),
        /* @__PURE__ */ h.jsx(As, { className: "text-xs text-slate-400", children: "Official release notes and differential update summary from GitHub Releases." })
      ] }),
      /* @__PURE__ */ h.jsx("div", { className: "flex-1 overflow-y-auto my-3 p-3.5 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed select-text", children: d ? /* @__PURE__ */ h.jsxs("div", { className: "flex items-center justify-center p-8 gap-2 text-slate-400", children: [
        /* @__PURE__ */ h.jsx(bs, { className: "h-4 w-4 animate-spin text-sky-400" }),
        /* @__PURE__ */ h.jsx("span", { children: "Loading release notes..." })
      ] }) : p }),
      /* @__PURE__ */ h.jsx(Ts, { children: /* @__PURE__ */ h.jsx(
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
}, D3 = () => {
  const {
    hass: l,
    fleetNodes: r,
    unmanagedCandidates: s,
    fleetSummary: c,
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
    setFilterStatus: N,
    expandAll: A,
    collapseAll: E,
    subscribeFleet: M,
    refreshFleet: Y,
    probeNode: H,
    toggleAccordion: L,
    setSelectedBrand: P,
    setSelectedVersion: q,
    flashNode: G,
    batchFlash: V
  } = Rt(), ee = w.useRef(null);
  w.useEffect(() => {
    let D;
    return M().then((I) => {
      D = I;
    }), H(), () => {
      D && D();
    };
  }, [M, H]), w.useEffect(() => {
    if (ee.current) {
      ee.current.innerHTML = "";
      const D = document.createElement("ha-menu-button");
      l && (D.hass = l), ee.current.appendChild(D);
    }
  }, [l]);
  const F = w.useMemo(() => {
    const D = p.toLowerCase().trim();
    return r.filter((I) => {
      if (b === "online" && I.is_online === !1 || b === "offline" && I.is_online !== !1 || b === "outdated" && (!I.latest_version || I.latest_version === I.installed_version))
        return !1;
      if (D) {
        const J = (I.name || "").toLowerCase().includes(D), se = (I.area || "").toLowerCase().includes(D), X = (I.host || "").toLowerCase().includes(D), we = (I.mac || "").toLowerCase().includes(D), je = (I.brand || "").toLowerCase().includes(D), Xe = (I.mac_suffix || "").toLowerCase().includes(D);
        return J || se || X || we || je || Xe;
      }
      return !0;
    });
  }, [r, p, b]), re = r.length, ne = r.filter((D) => D.is_online !== !1).length, ge = re - ne, he = r.filter(
    (D) => D.latest_version && D.latest_version !== D.installed_version
  ).length, W = r.length > 0 && m.size === r.length;
  return /* @__PURE__ */ h.jsxs("div", { className: "min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-sky-500/30", children: [
    /* @__PURE__ */ h.jsx(M3, {}),
    /* @__PURE__ */ h.jsxs("header", { className: "sticky top-0 z-30 flex items-center justify-between border-b border-slate-800/80 bg-slate-900/95 backdrop-blur-md px-4 sm:px-6 py-3", children: [
      /* @__PURE__ */ h.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ h.jsx("div", { ref: ee, className: "flex items-center md:hidden" }),
        /* @__PURE__ */ h.jsx("div", { className: "h-9 w-9 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0", children: /* @__PURE__ */ h.jsx(Bs, { className: "h-5 w-5" }) }),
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
            onClick: () => V(),
            className: "hidden md:flex text-xs bg-amber-600/90 hover:bg-amber-500 text-white font-medium items-center gap-1.5 h-8",
            children: [
              /* @__PURE__ */ h.jsx(M2, { className: "h-3.5 w-3.5" }),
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
            onClick: () => Y(),
            className: "flex items-center gap-2 text-xs border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white h-8 px-3",
            children: [
              /* @__PURE__ */ h.jsx(
                C2,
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
      /* @__PURE__ */ h.jsx(q2, { fleetNodes: r }),
      /* @__PURE__ */ h.jsx(kS, { candidates: s }),
      /* @__PURE__ */ h.jsxs("div", { className: "flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-slate-900/60 p-3 rounded-xl border border-slate-800/80", children: [
        /* @__PURE__ */ h.jsxs("div", { className: "relative flex-1 min-w-[200px]", children: [
          /* @__PURE__ */ h.jsx(N2, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" }),
          /* @__PURE__ */ h.jsx(
            "input",
            {
              type: "text",
              value: p,
              onChange: (D) => _(D.target.value),
              placeholder: "Filter by name, area, IP, brand, or MAC...",
              className: "w-full pl-9 pr-3 py-1.5 text-xs bg-slate-950 border border-slate-800 rounded-lg text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-sky-500/50"
            }
          )
        ] }),
        /* @__PURE__ */ h.jsxs("div", { className: "flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 select-none", children: [
          [
            { id: "all", label: `All (${re})` },
            { id: "outdated", label: `Update (${he})` },
            { id: "online", label: `Online (${ne})` },
            { id: "offline", label: `Offline (${ge})` }
          ].map((D) => /* @__PURE__ */ h.jsx(
            "button",
            {
              onClick: () => N(D.id),
              className: `px-2.5 py-1 text-xs rounded-lg font-medium transition-colors shrink-0 ${b === D.id ? "bg-sky-500/20 text-sky-300 border border-sky-500/40" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"}`,
              children: D.label
            },
            D.id
          )),
          /* @__PURE__ */ h.jsx("div", { className: "h-4 w-px bg-slate-800 mx-1 hidden sm:block shrink-0" }),
          /* @__PURE__ */ h.jsx(
            zt,
            {
              variant: "ghost",
              size: "sm",
              onClick: W ? E : A,
              className: "h-7 px-2 text-xs text-slate-400 hover:text-slate-200 shrink-0 hidden sm:flex items-center gap-1",
              children: W ? /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
                /* @__PURE__ */ h.jsx(pv, { className: "h-3.5 w-3.5" }),
                /* @__PURE__ */ h.jsx("span", { children: "Collapse All" })
              ] }) : /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
                /* @__PURE__ */ h.jsx(Ls, { className: "h-3.5 w-3.5" }),
                /* @__PURE__ */ h.jsx("span", { children: "Expand All" })
              ] })
            }
          )
        ] })
      ] }),
      F.length === 0 ? /* @__PURE__ */ h.jsxs("div", { className: "rounded-xl border border-dashed border-slate-800 bg-slate-900/40 p-12 text-center my-6 flex flex-col items-center justify-center", children: [
        /* @__PURE__ */ h.jsx("div", { className: "p-3 rounded-full bg-slate-800 text-slate-400 mb-3", children: /* @__PURE__ */ h.jsx(O2, { className: "h-8 w-8" }) }),
        /* @__PURE__ */ h.jsx("h3", { className: "text-sm font-semibold text-slate-200", children: re === 0 ? "No OpenHVAC Controllers Found" : "No Matching Controllers" }),
        /* @__PURE__ */ h.jsx("p", { className: "text-xs text-slate-400 max-w-sm mt-1", children: re === 0 ? "Ensure your LinkerLabs OpenHVAC controllers are powered on and connected to the local network with Zeroconf active." : "No controllers matched your active filter or search criteria." })
      ] }) : /* @__PURE__ */ h.jsx("div", { className: "space-y-3", children: F.map((D) => /* @__PURE__ */ h.jsx(
        x3,
        {
          node: D,
          isExpanded: m.has(D.node_id),
          selectedBrand: y[D.node_id] || D.brand,
          selectedVersion: x[D.node_id] || D.latest_version || D.installed_version,
          isSubmitting: g[D.node_id] || !1,
          errorMessage: S[D.node_id],
          onToggle: L,
          onBrandChange: P,
          onVersionChange: q,
          onFlash: G
        },
        D.node_id
      )) })
    ] })
  ] });
}, jb = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}.container{width:100%}@media(min-width:640px){.container{max-width:640px}}@media(min-width:768px){.container{max-width:768px}}@media(min-width:1024px){.container{max-width:1024px}}@media(min-width:1280px){.container{max-width:1280px}}@media(min-width:1536px){.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.static{position:static}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.sticky{position:sticky}.inset-0{inset:0}.left-3{left:.75rem}.left-\\[50\\%\\]{left:50%}.right-2{right:.5rem}.right-4{right:1rem}.top-0{top:0}.top-1\\/2{top:50%}.top-4{top:1rem}.top-\\[50\\%\\]{top:50%}.z-30{z-index:30}.z-50{z-index:50}.m-0{margin:0}.m-2{margin:.5rem}.-mx-1{margin-left:-.25rem;margin-right:-.25rem}.mx-1{margin-left:.25rem;margin-right:.25rem}.mx-auto{margin-left:auto;margin-right:auto}.my-1{margin-top:.25rem;margin-bottom:.25rem}.my-3{margin-top:.75rem;margin-bottom:.75rem}.my-6{margin-top:1.5rem;margin-bottom:1.5rem}.mb-1{margin-bottom:.25rem}.mb-2{margin-bottom:.5rem}.mb-2\\.5{margin-bottom:.625rem}.mb-3{margin-bottom:.75rem}.mb-6{margin-bottom:1.5rem}.ml-2{margin-left:.5rem}.ml-3{margin-left:.75rem}.mr-1{margin-right:.25rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-2{margin-top:.5rem}.mt-4{margin-top:1rem}.mt-6{margin-top:1.5rem}.block{display:block}.inline-block{display:inline-block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.h-10{height:2.5rem}.h-2{height:.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-7{height:1.75rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-\\[var\\(--radix-select-trigger-height\\)\\]{height:var(--radix-select-trigger-height)}.h-full{height:100%}.h-px{height:1px}.max-h-96{max-height:24rem}.max-h-\\[80vh\\]{max-height:80vh}.min-h-full{min-height:100%}.min-h-screen{min-height:100vh}.w-10{width:2.5rem}.w-2{width:.5rem}.w-2\\.5{width:.625rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-4{width:1rem}.w-5{width:1.25rem}.w-8{width:2rem}.w-9{width:2.25rem}.w-full{width:100%}.w-px{width:1px}.min-w-0{min-width:0px}.min-w-\\[200px\\]{min-width:200px}.min-w-\\[8rem\\]{min-width:8rem}.min-w-\\[var\\(--radix-select-trigger-width\\)\\]{min-width:var(--radix-select-trigger-width)}.max-w-6xl{max-width:72rem}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-sm{max-width:24rem}.max-w-xl{max-width:36rem}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-x-\\[-50\\%\\]{--tw-translate-x: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.translate-y-\\[-50\\%\\]{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.rotate-180{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.transform{transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes ping{75%,to{transform:scale(2);opacity:0}}.animate-ping{animation:ping 1s cubic-bezier(0,0,.2,1) infinite}@keyframes pulse{50%{opacity:.5}}.animate-pulse{animation:pulse 2s cubic-bezier(.4,0,.6,1) infinite}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-default{cursor:default}.cursor-pointer{cursor:pointer}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.select-text{-webkit-user-select:text;-moz-user-select:text;user-select:text}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-center{align-items:center}.items-stretch{align-items:stretch}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-4{gap:1rem}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.space-y-6>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.5rem * var(--tw-space-y-reverse))}.self-start{align-self:flex-start}.overflow-hidden{overflow:hidden}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.whitespace-pre-wrap{white-space:pre-wrap}.break-all{word-break:break-all}.rounded{border-radius:.25rem}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:var(--radius)}.rounded-md{border-radius:calc(var(--radius) - 2px)}.rounded-sm{border-radius:calc(var(--radius) - 4px)}.rounded-xl{border-radius:.75rem}.border{border-width:1px}.border-b{border-bottom-width:1px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-amber-500\\/30{border-color:#f59e0b4d}.border-amber-500\\/40{border-color:#f59e0b66}.border-border{border-color:hsl(var(--border))}.border-cyan-500\\/30{border-color:#06b6d44d}.border-emerald-500\\/30{border-color:#10b9814d}.border-indigo-500\\/30{border-color:#6366f14d}.border-rose-500\\/30{border-color:#f43f5e4d}.border-rose-900\\/50{border-color:#88133780}.border-sky-500\\/30{border-color:#0ea5e94d}.border-sky-500\\/40{border-color:#0ea5e966}.border-slate-700{--tw-border-opacity: 1;border-color:rgb(51 65 85 / var(--tw-border-opacity, 1))}.border-slate-700\\/50{border-color:#33415580}.border-slate-700\\/60{border-color:#33415599}.border-slate-800{--tw-border-opacity: 1;border-color:rgb(30 41 59 / var(--tw-border-opacity, 1))}.border-slate-800\\/60{border-color:#1e293b99}.border-slate-800\\/80{border-color:#1e293bcc}.border-transparent{border-color:transparent}.bg-amber-400{--tw-bg-opacity: 1;background-color:rgb(251 191 36 / var(--tw-bg-opacity, 1))}.bg-amber-500\\/10{background-color:#f59e0b1a}.bg-amber-500\\/20{background-color:#f59e0b33}.bg-amber-600{--tw-bg-opacity: 1;background-color:rgb(217 119 6 / var(--tw-bg-opacity, 1))}.bg-amber-600\\/90{background-color:#d97706e6}.bg-black\\/80{background-color:#000c}.bg-card{background-color:hsl(var(--card))}.bg-cyan-500\\/10{background-color:#06b6d41a}.bg-destructive{background-color:hsl(var(--destructive))}.bg-emerald-400{--tw-bg-opacity: 1;background-color:rgb(52 211 153 / var(--tw-bg-opacity, 1))}.bg-emerald-500\\/10{background-color:#10b9811a}.bg-indigo-500\\/10{background-color:#6366f11a}.bg-primary{background-color:hsl(var(--primary))}.bg-rose-400{--tw-bg-opacity: 1;background-color:rgb(251 113 133 / var(--tw-bg-opacity, 1))}.bg-rose-500\\/10{background-color:#f43f5e1a}.bg-rose-500\\/20{background-color:#f43f5e33}.bg-rose-600{--tw-bg-opacity: 1;background-color:rgb(225 29 72 / var(--tw-bg-opacity, 1))}.bg-rose-600\\/20{background-color:#e11d4833}.bg-rose-950\\/40{background-color:#4c051966}.bg-rose-950\\/60{background-color:#4c051999}.bg-secondary{background-color:hsl(var(--secondary))}.bg-sky-400{--tw-bg-opacity: 1;background-color:rgb(56 189 248 / var(--tw-bg-opacity, 1))}.bg-sky-500{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.bg-sky-500\\/10{background-color:#0ea5e91a}.bg-sky-500\\/15{background-color:#0ea5e926}.bg-sky-500\\/20{background-color:#0ea5e933}.bg-slate-800{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.bg-slate-800\\/80{background-color:#1e293bcc}.bg-slate-900{--tw-bg-opacity: 1;background-color:rgb(15 23 42 / var(--tw-bg-opacity, 1))}.bg-slate-900\\/40{background-color:#0f172a66}.bg-slate-900\\/60{background-color:#0f172a99}.bg-slate-900\\/80{background-color:#0f172acc}.bg-slate-900\\/90{background-color:#0f172ae6}.bg-slate-900\\/95{background-color:#0f172af2}.bg-slate-950{--tw-bg-opacity: 1;background-color:rgb(2 6 23 / var(--tw-bg-opacity, 1))}.bg-slate-950\\/40{background-color:#02061766}.bg-slate-950\\/70{background-color:#020617b3}.bg-slate-950\\/80{background-color:#020617cc}.bg-transparent{background-color:transparent}.bg-gradient-to-r{background-image:linear-gradient(to right,var(--tw-gradient-stops))}.from-sky-500{--tw-gradient-from: #0ea5e9 var(--tw-gradient-from-position);--tw-gradient-to: rgb(14 165 233 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.to-blue-600{--tw-gradient-to: #2563eb var(--tw-gradient-to-position)}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1{padding:.25rem}.p-1\\.5{padding:.375rem}.p-12{padding:3rem}.p-2{padding:.5rem}.p-2\\.5{padding:.625rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-6{padding:1.5rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-4{padding-left:1rem;padding-right:1rem}.px-8{padding-left:2rem;padding-right:2rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-3{padding-top:.75rem;padding-bottom:.75rem}.pb-1{padding-bottom:.25rem}.pb-2{padding-bottom:.5rem}.pl-2{padding-left:.5rem}.pl-9{padding-left:2.25rem}.pr-3{padding-right:.75rem}.pr-8{padding-right:2rem}.pt-0{padding-top:0}.pt-1{padding-top:.25rem}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.text-left{text-align:left}.text-center{text-align:center}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.font-sans{font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-base{font-size:1rem;line-height:1.5rem}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xs{font-size:.75rem;line-height:1rem}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.leading-none{line-height:1}.leading-relaxed{line-height:1.625}.tracking-tight{letter-spacing:-.025em}.tracking-wider{letter-spacing:.05em}.text-amber-100{--tw-text-opacity: 1;color:rgb(254 243 199 / var(--tw-text-opacity, 1))}.text-amber-200{--tw-text-opacity: 1;color:rgb(253 230 138 / var(--tw-text-opacity, 1))}.text-amber-200\\/80{color:#fde68acc}.text-amber-300{--tw-text-opacity: 1;color:rgb(252 211 77 / var(--tw-text-opacity, 1))}.text-amber-400{--tw-text-opacity: 1;color:rgb(251 191 36 / var(--tw-text-opacity, 1))}.text-card-foreground{color:hsl(var(--card-foreground))}.text-cyan-400{--tw-text-opacity: 1;color:rgb(34 211 238 / var(--tw-text-opacity, 1))}.text-destructive-foreground{color:hsl(var(--destructive-foreground))}.text-emerald-300{--tw-text-opacity: 1;color:rgb(110 231 183 / var(--tw-text-opacity, 1))}.text-emerald-400{--tw-text-opacity: 1;color:rgb(52 211 153 / var(--tw-text-opacity, 1))}.text-foreground{color:hsl(var(--foreground))}.text-indigo-300{--tw-text-opacity: 1;color:rgb(165 180 252 / var(--tw-text-opacity, 1))}.text-muted-foreground{color:hsl(var(--muted-foreground))}.text-primary{color:hsl(var(--primary))}.text-primary-foreground{color:hsl(var(--primary-foreground))}.text-rose-200{--tw-text-opacity: 1;color:rgb(254 205 211 / var(--tw-text-opacity, 1))}.text-rose-300{--tw-text-opacity: 1;color:rgb(253 164 175 / var(--tw-text-opacity, 1))}.text-rose-300\\/80{color:#fda4afcc}.text-rose-400{--tw-text-opacity: 1;color:rgb(251 113 133 / var(--tw-text-opacity, 1))}.text-rose-400\\/60{color:#fb718599}.text-secondary-foreground{color:hsl(var(--secondary-foreground))}.text-sky-300{--tw-text-opacity: 1;color:rgb(125 211 252 / var(--tw-text-opacity, 1))}.text-sky-400{--tw-text-opacity: 1;color:rgb(56 189 248 / var(--tw-text-opacity, 1))}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-200{--tw-text-opacity: 1;color:rgb(226 232 240 / var(--tw-text-opacity, 1))}.text-slate-300{--tw-text-opacity: 1;color:rgb(203 213 225 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline-offset-4{text-underline-offset:4px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.opacity-50{opacity:.5}.opacity-60{opacity:.6}.opacity-70{opacity:.7}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-\\[0_0_8px_rgba\\(244\\,63\\,94\\,0\\.6\\)\\]{--tw-shadow: 0 0 8px rgba(244,63,94,.6);--tw-shadow-colored: 0 0 8px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-\\[0_0_8px_rgba\\(251\\,191\\,36\\,0\\.6\\)\\]{--tw-shadow: 0 0 8px rgba(251,191,36,.6);--tw-shadow-colored: 0 0 8px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-\\[0_0_8px_rgba\\(52\\,211\\,153\\,0\\.6\\)\\]{--tw-shadow: 0 0 8px rgba(52,211,153,.6);--tw-shadow-colored: 0 0 8px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-md{--tw-shadow: 0 4px 6px -1px rgb(0 0 0 / .1), 0 2px 4px -2px rgb(0 0 0 / .1);--tw-shadow-colored: 0 4px 6px -1px var(--tw-shadow-color), 0 2px 4px -2px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-xl{--tw-shadow: 0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1);--tw-shadow-colored: 0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.ring-offset-background{--tw-ring-offset-color: hsl(var(--background))}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.backdrop-blur-md{--tw-backdrop-blur: blur(12px);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-150{transition-duration:.15s}.duration-200{transition-duration:.2s}.duration-300{transition-duration:.3s}@keyframes enter{0%{opacity:var(--tw-enter-opacity, 1);transform:translate3d(var(--tw-enter-translate-x, 0),var(--tw-enter-translate-y, 0),0) scale3d(var(--tw-enter-scale, 1),var(--tw-enter-scale, 1),var(--tw-enter-scale, 1)) rotate(var(--tw-enter-rotate, 0))}}@keyframes exit{to{opacity:var(--tw-exit-opacity, 1);transform:translate3d(var(--tw-exit-translate-x, 0),var(--tw-exit-translate-y, 0),0) scale3d(var(--tw-exit-scale, 1),var(--tw-exit-scale, 1),var(--tw-exit-scale, 1)) rotate(var(--tw-exit-rotate, 0))}}.animate-in{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.fade-in-50{--tw-enter-opacity: .5}.duration-150{animation-duration:.15s}.duration-200{animation-duration:.2s}.duration-300{animation-duration:.3s}:host,:root,.openhvac-scope{--radius: .5rem;--background: 222.2 84% 4.9%;--foreground: 210 40% 98%;--card: 222.2 84% 4.9%;--card-foreground: 210 40% 98%;--popover: 222.2 84% 4.9%;--popover-foreground: 210 40% 98%;--primary: 199 89% 48%;--primary-foreground: 210 40% 98%;--secondary: 217.2 32.6% 17.5%;--secondary-foreground: 210 40% 98%;--muted: 217.2 32.6% 17.5%;--muted-foreground: 215 20.2% 65.1%;--accent: 217.2 32.6% 17.5%;--accent-foreground: 210 40% 98%;--destructive: 0 62.8% 30.6%;--destructive-foreground: 210 40% 98%;--border: 217.2 32.6% 17.5%;--input: 217.2 32.6% 17.5%;--ring: 199 89% 48%;display:block;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,sans-serif;color-scheme:dark}*,*:before,*:after{box-sizing:border-box}::-webkit-scrollbar{width:6px;height:6px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#ffffff26;border-radius:3px}::-webkit-scrollbar-thumb:hover{background:#ffffff4d}.selection\\:bg-sky-500 *::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500 *::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30 *::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30 *::selection{background-color:#0ea5e94d}.selection\\:text-white *::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white *::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:bg-sky-500::-moz-selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500::selection{--tw-bg-opacity: 1;background-color:rgb(14 165 233 / var(--tw-bg-opacity, 1))}.selection\\:bg-sky-500\\/30::-moz-selection{background-color:#0ea5e94d}.selection\\:bg-sky-500\\/30::selection{background-color:#0ea5e94d}.selection\\:text-white::-moz-selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.selection\\:text-white::selection{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.placeholder\\:text-muted-foreground::-moz-placeholder{color:hsl(var(--muted-foreground))}.placeholder\\:text-muted-foreground::placeholder{color:hsl(var(--muted-foreground))}.placeholder\\:text-slate-500::-moz-placeholder{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.placeholder\\:text-slate-500::placeholder{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.hover\\:bg-accent:hover{background-color:hsl(var(--accent))}.hover\\:bg-amber-500:hover{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.hover\\:bg-destructive\\/80:hover{background-color:hsl(var(--destructive) / .8)}.hover\\:bg-destructive\\/90:hover{background-color:hsl(var(--destructive) / .9)}.hover\\:bg-primary\\/80:hover{background-color:hsl(var(--primary) / .8)}.hover\\:bg-primary\\/90:hover{background-color:hsl(var(--primary) / .9)}.hover\\:bg-rose-500:hover{--tw-bg-opacity: 1;background-color:rgb(244 63 94 / var(--tw-bg-opacity, 1))}.hover\\:bg-rose-500\\/30:hover{background-color:#f43f5e4d}.hover\\:bg-rose-600\\/40:hover{background-color:#e11d4866}.hover\\:bg-secondary\\/80:hover{background-color:hsl(var(--secondary) / .8)}.hover\\:bg-slate-700:hover{--tw-bg-opacity: 1;background-color:rgb(51 65 85 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-800:hover{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-800\\/40:hover{background-color:#1e293b66}.hover\\:from-sky-400:hover{--tw-gradient-from: #38bdf8 var(--tw-gradient-from-position);--tw-gradient-to: rgb(56 189 248 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.hover\\:to-blue-500:hover{--tw-gradient-to: #3b82f6 var(--tw-gradient-to-position)}.hover\\:text-accent-foreground:hover{color:hsl(var(--accent-foreground))}.hover\\:text-slate-200:hover{--tw-text-opacity: 1;color:rgb(226 232 240 / var(--tw-text-opacity, 1))}.hover\\:text-white:hover{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:opacity-100:hover{opacity:1}.focus\\:border-sky-500\\/50:focus{border-color:#0ea5e980}.focus\\:bg-slate-800:focus{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.focus\\:text-foreground:focus{color:hsl(var(--foreground))}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-1:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-ring:focus{--tw-ring-color: hsl(var(--ring))}.focus\\:ring-sky-500:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(14 165 233 / var(--tw-ring-opacity, 1))}.focus\\:ring-offset-2:focus{--tw-ring-offset-width: 2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-1:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-color: hsl(var(--ring))}.active\\:bg-rose-500\\/40:active{background-color:#f43f5e66}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-50:disabled{opacity:.5}.data-\\[disabled\\]\\:pointer-events-none[data-disabled]{pointer-events:none}.data-\\[side\\=bottom\\]\\:translate-y-1[data-side=bottom]{--tw-translate-y: .25rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.data-\\[side\\=left\\]\\:-translate-x-1[data-side=left]{--tw-translate-x: -.25rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.data-\\[side\\=right\\]\\:translate-x-1[data-side=right]{--tw-translate-x: .25rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.data-\\[side\\=top\\]\\:-translate-y-1[data-side=top]{--tw-translate-y: -.25rem;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes accordion-up{0%{height:var(--radix-accordion-content-height)}to{height:0}}.data-\\[state\\=closed\\]\\:animate-accordion-up[data-state=closed]{animation:accordion-up .2s ease-out}@keyframes accordion-down{0%{height:0}to{height:var(--radix-accordion-content-height)}}.data-\\[state\\=open\\]\\:animate-accordion-down[data-state=open]{animation:accordion-down .2s ease-out}.data-\\[state\\=open\\]\\:bg-accent[data-state=open]{background-color:hsl(var(--accent))}.data-\\[state\\=open\\]\\:text-muted-foreground[data-state=open]{color:hsl(var(--muted-foreground))}.data-\\[disabled\\]\\:opacity-50[data-disabled]{opacity:.5}.data-\\[state\\=open\\]\\:animate-in[data-state=open]{animation-name:enter;animation-duration:.15s;--tw-enter-opacity: initial;--tw-enter-scale: initial;--tw-enter-rotate: initial;--tw-enter-translate-x: initial;--tw-enter-translate-y: initial}.data-\\[state\\=closed\\]\\:animate-out[data-state=closed]{animation-name:exit;animation-duration:.15s;--tw-exit-opacity: initial;--tw-exit-scale: initial;--tw-exit-rotate: initial;--tw-exit-translate-x: initial;--tw-exit-translate-y: initial}.data-\\[state\\=closed\\]\\:fade-out-0[data-state=closed]{--tw-exit-opacity: 0}.data-\\[state\\=open\\]\\:fade-in-0[data-state=open]{--tw-enter-opacity: 0}.data-\\[state\\=closed\\]\\:zoom-out-95[data-state=closed]{--tw-exit-scale: .95}.data-\\[state\\=open\\]\\:zoom-in-95[data-state=open]{--tw-enter-scale: .95}.data-\\[side\\=bottom\\]\\:slide-in-from-top-2[data-side=bottom]{--tw-enter-translate-y: -.5rem}.data-\\[side\\=left\\]\\:slide-in-from-right-2[data-side=left]{--tw-enter-translate-x: .5rem}.data-\\[side\\=right\\]\\:slide-in-from-left-2[data-side=right]{--tw-enter-translate-x: -.5rem}.data-\\[side\\=top\\]\\:slide-in-from-bottom-2[data-side=top]{--tw-enter-translate-y: .5rem}.data-\\[state\\=closed\\]\\:slide-out-to-left-1\\/2[data-state=closed]{--tw-exit-translate-x: -50%}.data-\\[state\\=closed\\]\\:slide-out-to-top-\\[48\\%\\][data-state=closed]{--tw-exit-translate-y: -48%}.data-\\[state\\=open\\]\\:slide-in-from-left-1\\/2[data-state=open]{--tw-enter-translate-x: -50%}.data-\\[state\\=open\\]\\:slide-in-from-top-\\[48\\%\\][data-state=open]{--tw-enter-translate-y: -48%}@media(min-width:640px){.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:flex{display:flex}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:items-center{align-items:center}.sm\\:justify-end{justify-content:flex-end}.sm\\:space-x-2>:not([hidden])~:not([hidden]){--tw-space-x-reverse: 0;margin-right:calc(.5rem * var(--tw-space-x-reverse));margin-left:calc(.5rem * calc(1 - var(--tw-space-x-reverse)))}.sm\\:self-center{align-self:center}.sm\\:rounded-xl{border-radius:.75rem}.sm\\:p-6{padding:1.5rem}.sm\\:px-6{padding-left:1.5rem;padding-right:1.5rem}.sm\\:pb-0{padding-bottom:0}.sm\\:text-left{text-align:left}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:hidden{display:none}.md\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}}@media(min-width:1024px){.lg\\:grid-cols-6{grid-template-columns:repeat(6,minmax(0,1fr))}}.\\[\\&\\>span\\]\\:line-clamp-1>span{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:1}.\\[\\&\\[data-state\\=open\\]\\>svg\\]\\:rotate-180[data-state=open]>svg{--tw-rotate: 180deg;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}', k3 = hv({
  component: D3,
  styles: jb,
  onHassChange: (l) => Rt.getState().setHass(l)
}), U3 = ({
  hass: l,
  config: r
}) => {
  const s = Rt((W) => W.hass), c = Rt((W) => W.selectedBrands), u = Rt((W) => W.selectedVersions), d = Rt((W) => W.submitting), m = Rt((W) => W.errors), p = Rt((W) => W.setSelectedBrand), b = Rt((W) => W.setSelectedVersion), y = Rt((W) => W.flashEntity), x = l || s, g = _r.useMemo(() => {
    if (r?.entity) return r.entity;
    if (x?.states) {
      const W = Object.keys(x.states).find(
        (D) => D.startsWith("update.linkerlabs_") || D.startsWith("update.") && D.includes("openhvac")
      );
      return W || Object.keys(x.states).find((D) => D.startsWith("update."));
    }
  }, [r?.entity, x?.states]), S = g ? x?.states[g] : void 0, _ = S?.attributes || {}, N = !!(S && S.state !== "unavailable"), A = Math.min(Math.max(_.update_percentage ?? 0, 0), 100), E = !!(_.in_progress || g && d[g]), M = (_.current_brand || "mitsubishi").toLowerCase(), Y = _.installed_version || (S?.state !== "off" && S?.state !== "on" && S?.state !== "unavailable" ? S?.state : "v1.0.0") || "v1.0.0", H = _.hw_revision || "Rev 1.0", L = _.active_partition || "ota_0", P = _.status_message || `Flashing target partition (${A}%)...`, q = _.available_brands && _.available_brands.length > 0 ? _.available_brands : ["mitsubishi", "daikin", "panasonic", "hisense", "midea"], G = _.available_versions && _.available_versions.length > 0 ? _.available_versions : [Y, _.latest_version].filter(Boolean);
  if (w.useEffect(() => {
    if (g) {
      if (!c[g] && q.length > 0) {
        const W = q.includes(M) ? M : q[0];
        p(g, W);
      }
      if (!u[g] && G.length > 0) {
        const W = _.latest_version || Y;
        b(g, W);
      }
    }
  }, [
    g,
    c,
    u,
    q,
    G,
    M,
    Y,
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
  const V = c[g] || M, ee = u[g] || _.latest_version || Y, F = !!d[g], re = m[g], ne = r?.title || _.device_name || (_.mac_suffix ? `OpenHVAC — ${_.mac_suffix}` : "OpenHVAC"), ge = [
    _.serial_number ? `SN: ${_.serial_number}` : "Firmware Lifecycle Supervisor",
    _.area ? `Area: ${_.area}` : null,
    _.ip_address ? _.ip_address : null
  ].filter(Boolean), he = () => {
    y(g, V, ee);
  };
  return /* @__PURE__ */ h.jsxs("div", { className: "rounded-xl border border-slate-800 bg-slate-900/95 text-card-foreground shadow-md p-4 space-y-4 font-sans select-none", children: [
    /* @__PURE__ */ h.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ h.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ h.jsx("div", { className: "h-8 w-8 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0", children: /* @__PURE__ */ h.jsx(Bs, { className: "h-4 w-4" }) }),
        /* @__PURE__ */ h.jsxs("div", { children: [
          /* @__PURE__ */ h.jsx("h3", { className: "text-sm font-semibold text-foreground tracking-tight", children: ne }),
          /* @__PURE__ */ h.jsx("p", { className: "text-[11px] text-muted-foreground", children: ge.join(" • ") })
        ] })
      ] }),
      /* @__PURE__ */ h.jsx("span", { className: "text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700/60", children: H })
    ] }),
    /* @__PURE__ */ h.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
      _.mac_suffix && /* @__PURE__ */ h.jsxs("span", { className: "text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/80 text-slate-300 border border-slate-700/60", children: [
        "SN: ",
        _.mac_suffix
      ] }),
      /* @__PURE__ */ h.jsxs(ea, { variant: N ? "online" : "offline", children: [
        "● ",
        N ? "Online" : "Offline"
      ] }),
      /* @__PURE__ */ h.jsx(ea, { variant: "brand", children: M.toUpperCase() }),
      /* @__PURE__ */ h.jsxs(ea, { variant: "version", children: [
        "v",
        Y
      ] }),
      /* @__PURE__ */ h.jsxs(ea, { variant: "slot", children: [
        "Slot: ",
        L
      ] }),
      /* @__PURE__ */ h.jsxs("span", { className: "text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1 font-medium", children: [
        /* @__PURE__ */ h.jsx(s2, { className: "h-3 w-3" }),
        " CRC-32 OK"
      ] })
    ] }),
    /* @__PURE__ */ h.jsx(
      wb,
      {
        id: g,
        currentBrand: M,
        currentVersion: Y,
        latestVersion: _.latest_version,
        availableBrands: q,
        availableVersions: G,
        isOnline: N,
        isFlashing: E,
        progress: A,
        statusMessage: P,
        selectedBrand: V,
        selectedVersion: ee,
        isSubmitting: F,
        errorMessage: re,
        onBrandChange: (W) => p(g, W),
        onVersionChange: (W) => b(g, W),
        onFlash: he,
        buttonLabel: "Flash Engine via LAN",
        compact: !0
      }
    )
  ] });
}, H3 = hv({
  component: U3,
  styles: jb,
  cardSize: 4,
  getStubConfig: (l, r) => {
    if (r && r.length > 0) {
      const s = r.find(
        (c) => c.includes("firmware") || c.startsWith("update.")
      );
      if (s) return { entity: s };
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
  customElements.get("openhvac-card") || customElements.define("openhvac-card", H3);
} catch {
}
try {
  customElements.get("openhvac-panel") || customElements.define("openhvac-panel", k3);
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
  Yw as HassErrorBoundary,
  H3 as OpenHVACCard,
  k3 as OpenHVACPanel,
  dv as PortalContext,
  Vw as PortalProvider,
  Gw as adoptStylesheet,
  qw as createAdoptedStylesheet,
  hv as createHassElement,
  mv as usePortalContainer
};
