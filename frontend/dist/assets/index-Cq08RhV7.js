(function() {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const l of document.querySelectorAll('link[rel="modulepreload"]')) r(l);
  new MutationObserver((l) => {
    for (const i of l) if (i.type === "childList") for (const u of i.addedNodes) u.tagName === "LINK" && u.rel === "modulepreload" && r(u);
  }).observe(document, { childList: true, subtree: true });
  function n(l) {
    const i = {};
    return l.integrity && (i.integrity = l.integrity), l.referrerPolicy && (i.referrerPolicy = l.referrerPolicy), l.crossOrigin === "use-credentials" ? i.credentials = "include" : l.crossOrigin === "anonymous" ? i.credentials = "omit" : i.credentials = "same-origin", i;
  }
  function r(l) {
    if (l.ep) return;
    l.ep = true;
    const i = n(l);
    fetch(l.href, i);
  }
})();
function cc(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Jo = { exports: {} }, ul = {}, qo = { exports: {} }, R = {};
/**
* @license React
* react.production.min.js
*
* Copyright (c) Facebook, Inc. and its affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var qn = Symbol.for("react.element"), fc = Symbol.for("react.portal"), dc = Symbol.for("react.fragment"), pc = Symbol.for("react.strict_mode"), mc = Symbol.for("react.profiler"), hc = Symbol.for("react.provider"), vc = Symbol.for("react.context"), yc = Symbol.for("react.forward_ref"), gc = Symbol.for("react.suspense"), wc = Symbol.for("react.memo"), kc = Symbol.for("react.lazy"), $u = Symbol.iterator;
function Sc(e) {
  return e === null || typeof e != "object" ? null : (e = $u && e[$u] || e["@@iterator"], typeof e == "function" ? e : null);
}
var bo = { isMounted: function() {
  return false;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, es = Object.assign, ts = {};
function on(e, t, n) {
  this.props = e, this.context = t, this.refs = ts, this.updater = n || bo;
}
on.prototype.isReactComponent = {};
on.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
on.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function ns() {
}
ns.prototype = on.prototype;
function Qi(e, t, n) {
  this.props = e, this.context = t, this.refs = ts, this.updater = n || bo;
}
var Ki = Qi.prototype = new ns();
Ki.constructor = Qi;
es(Ki, on.prototype);
Ki.isPureReactComponent = true;
var Bu = Array.isArray, rs = Object.prototype.hasOwnProperty, Yi = { current: null }, ls = { key: true, ref: true, __self: true, __source: true };
function is(e, t, n) {
  var r, l = {}, i = null, u = null;
  if (t != null) for (r in t.ref !== void 0 && (u = t.ref), t.key !== void 0 && (i = "" + t.key), t) rs.call(t, r) && !ls.hasOwnProperty(r) && (l[r] = t[r]);
  var o = arguments.length - 2;
  if (o === 1) l.children = n;
  else if (1 < o) {
    for (var s = Array(o), d = 0; d < o; d++) s[d] = arguments[d + 2];
    l.children = s;
  }
  if (e && e.defaultProps) for (r in o = e.defaultProps, o) l[r] === void 0 && (l[r] = o[r]);
  return { $$typeof: qn, type: e, key: i, ref: u, props: l, _owner: Yi.current };
}
function Ec(e, t) {
  return { $$typeof: qn, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function Gi(e) {
  return typeof e == "object" && e !== null && e.$$typeof === qn;
}
function xc(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var Vu = /\/+/g;
function Cl(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? xc("" + e.key) : t.toString(36);
}
function Er(e, t, n, r, l) {
  var i = typeof e;
  (i === "undefined" || i === "boolean") && (e = null);
  var u = false;
  if (e === null) u = true;
  else switch (i) {
    case "string":
    case "number":
      u = true;
      break;
    case "object":
      switch (e.$$typeof) {
        case qn:
        case fc:
          u = true;
      }
  }
  if (u) return u = e, l = l(u), e = r === "" ? "." + Cl(u, 0) : r, Bu(l) ? (n = "", e != null && (n = e.replace(Vu, "$&/") + "/"), Er(l, t, n, "", function(d) {
    return d;
  })) : l != null && (Gi(l) && (l = Ec(l, n + (!l.key || u && u.key === l.key ? "" : ("" + l.key).replace(Vu, "$&/") + "/") + e)), t.push(l)), 1;
  if (u = 0, r = r === "" ? "." : r + ":", Bu(e)) for (var o = 0; o < e.length; o++) {
    i = e[o];
    var s = r + Cl(i, o);
    u += Er(i, t, n, s, l);
  }
  else if (s = Sc(e), typeof s == "function") for (e = s.call(e), o = 0; !(i = e.next()).done; ) i = i.value, s = r + Cl(i, o++), u += Er(i, t, n, s, l);
  else if (i === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return u;
}
function ir(e, t, n) {
  if (e == null) return e;
  var r = [], l = 0;
  return Er(e, r, "", "", function(i) {
    return t.call(n, i, l++);
  }), r;
}
function _c(e) {
  if (e._status === -1) {
    var t = e._result;
    t = t(), t.then(function(n) {
      (e._status === 0 || e._status === -1) && (e._status = 1, e._result = n);
    }, function(n) {
      (e._status === 0 || e._status === -1) && (e._status = 2, e._result = n);
    }), e._status === -1 && (e._status = 0, e._result = t);
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var se = { current: null }, xr = { transition: null }, Cc = { ReactCurrentDispatcher: se, ReactCurrentBatchConfig: xr, ReactCurrentOwner: Yi };
function us() {
  throw Error("act(...) is not supported in production builds of React.");
}
R.Children = { map: ir, forEach: function(e, t, n) {
  ir(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return ir(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return ir(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!Gi(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
R.Component = on;
R.Fragment = dc;
R.Profiler = mc;
R.PureComponent = Qi;
R.StrictMode = pc;
R.Suspense = gc;
R.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Cc;
R.act = us;
R.cloneElement = function(e, t, n) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = es({}, e.props), l = e.key, i = e.ref, u = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (i = t.ref, u = Yi.current), t.key !== void 0 && (l = "" + t.key), e.type && e.type.defaultProps) var o = e.type.defaultProps;
    for (s in t) rs.call(t, s) && !ls.hasOwnProperty(s) && (r[s] = t[s] === void 0 && o !== void 0 ? o[s] : t[s]);
  }
  var s = arguments.length - 2;
  if (s === 1) r.children = n;
  else if (1 < s) {
    o = Array(s);
    for (var d = 0; d < s; d++) o[d] = arguments[d + 2];
    r.children = o;
  }
  return { $$typeof: qn, type: e.type, key: l, ref: i, props: r, _owner: u };
};
R.createContext = function(e) {
  return e = { $$typeof: vc, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: hc, _context: e }, e.Consumer = e;
};
R.createElement = is;
R.createFactory = function(e) {
  var t = is.bind(null, e);
  return t.type = e, t;
};
R.createRef = function() {
  return { current: null };
};
R.forwardRef = function(e) {
  return { $$typeof: yc, render: e };
};
R.isValidElement = Gi;
R.lazy = function(e) {
  return { $$typeof: kc, _payload: { _status: -1, _result: e }, _init: _c };
};
R.memo = function(e, t) {
  return { $$typeof: wc, type: e, compare: t === void 0 ? null : t };
};
R.startTransition = function(e) {
  var t = xr.transition;
  xr.transition = {};
  try {
    e();
  } finally {
    xr.transition = t;
  }
};
R.unstable_act = us;
R.useCallback = function(e, t) {
  return se.current.useCallback(e, t);
};
R.useContext = function(e) {
  return se.current.useContext(e);
};
R.useDebugValue = function() {
};
R.useDeferredValue = function(e) {
  return se.current.useDeferredValue(e);
};
R.useEffect = function(e, t) {
  return se.current.useEffect(e, t);
};
R.useId = function() {
  return se.current.useId();
};
R.useImperativeHandle = function(e, t, n) {
  return se.current.useImperativeHandle(e, t, n);
};
R.useInsertionEffect = function(e, t) {
  return se.current.useInsertionEffect(e, t);
};
R.useLayoutEffect = function(e, t) {
  return se.current.useLayoutEffect(e, t);
};
R.useMemo = function(e, t) {
  return se.current.useMemo(e, t);
};
R.useReducer = function(e, t, n) {
  return se.current.useReducer(e, t, n);
};
R.useRef = function(e) {
  return se.current.useRef(e);
};
R.useState = function(e) {
  return se.current.useState(e);
};
R.useSyncExternalStore = function(e, t, n) {
  return se.current.useSyncExternalStore(e, t, n);
};
R.useTransition = function() {
  return se.current.useTransition();
};
R.version = "18.3.1";
qo.exports = R;
var K = qo.exports;
const Nc = cc(K);
/**
* @license React
* react-jsx-runtime.production.min.js
*
* Copyright (c) Facebook, Inc. and its affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var zc = K, Pc = Symbol.for("react.element"), Tc = Symbol.for("react.fragment"), Lc = Object.prototype.hasOwnProperty, Rc = zc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, jc = { key: true, ref: true, __self: true, __source: true };
function os(e, t, n) {
  var r, l = {}, i = null, u = null;
  n !== void 0 && (i = "" + n), t.key !== void 0 && (i = "" + t.key), t.ref !== void 0 && (u = t.ref);
  for (r in t) Lc.call(t, r) && !jc.hasOwnProperty(r) && (l[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) l[r] === void 0 && (l[r] = t[r]);
  return { $$typeof: Pc, type: e, key: i, ref: u, props: l, _owner: Rc.current };
}
ul.Fragment = Tc;
ul.jsx = os;
ul.jsxs = os;
Jo.exports = ul;
var z = Jo.exports, ql = {}, ss = { exports: {} }, we = {}, as = { exports: {} }, cs = {};
/**
* @license React
* scheduler.production.min.js
*
* Copyright (c) Facebook, Inc. and its affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
(function(e) {
  function t(_, T) {
    var L = _.length;
    _.push(T);
    e: for (; 0 < L; ) {
      var W = L - 1 >>> 1, Z = _[W];
      if (0 < l(Z, T)) _[W] = T, _[L] = Z, L = W;
      else break e;
    }
  }
  function n(_) {
    return _.length === 0 ? null : _[0];
  }
  function r(_) {
    if (_.length === 0) return null;
    var T = _[0], L = _.pop();
    if (L !== T) {
      _[0] = L;
      e: for (var W = 0, Z = _.length, rr = Z >>> 1; W < rr; ) {
        var gt = 2 * (W + 1) - 1, _l = _[gt], wt = gt + 1, lr = _[wt];
        if (0 > l(_l, L)) wt < Z && 0 > l(lr, _l) ? (_[W] = lr, _[wt] = L, W = wt) : (_[W] = _l, _[gt] = L, W = gt);
        else if (wt < Z && 0 > l(lr, L)) _[W] = lr, _[wt] = L, W = wt;
        else break e;
      }
    }
    return T;
  }
  function l(_, T) {
    var L = _.sortIndex - T.sortIndex;
    return L !== 0 ? L : _.id - T.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var i = performance;
    e.unstable_now = function() {
      return i.now();
    };
  } else {
    var u = Date, o = u.now();
    e.unstable_now = function() {
      return u.now() - o;
    };
  }
  var s = [], d = [], h = 1, m = null, p = 3, g = false, k = false, w = false, P = typeof setTimeout == "function" ? setTimeout : null, c = typeof clearTimeout == "function" ? clearTimeout : null, a = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function f(_) {
    for (var T = n(d); T !== null; ) {
      if (T.callback === null) r(d);
      else if (T.startTime <= _) r(d), T.sortIndex = T.expirationTime, t(s, T);
      else break;
      T = n(d);
    }
  }
  function v(_) {
    if (w = false, f(_), !k) if (n(s) !== null) k = true, El(S);
    else {
      var T = n(d);
      T !== null && xl(v, T.startTime - _);
    }
  }
  function S(_, T) {
    k = false, w && (w = false, c(N), N = -1), g = true;
    var L = p;
    try {
      for (f(T), m = n(s); m !== null && (!(m.expirationTime > T) || _ && !Pe()); ) {
        var W = m.callback;
        if (typeof W == "function") {
          m.callback = null, p = m.priorityLevel;
          var Z = W(m.expirationTime <= T);
          T = e.unstable_now(), typeof Z == "function" ? m.callback = Z : m === n(s) && r(s), f(T);
        } else r(s);
        m = n(s);
      }
      if (m !== null) var rr = true;
      else {
        var gt = n(d);
        gt !== null && xl(v, gt.startTime - T), rr = false;
      }
      return rr;
    } finally {
      m = null, p = L, g = false;
    }
  }
  var x = false, C = null, N = -1, H = 5, j = -1;
  function Pe() {
    return !(e.unstable_now() - j < H);
  }
  function cn() {
    if (C !== null) {
      var _ = e.unstable_now();
      j = _;
      var T = true;
      try {
        T = C(true, _);
      } finally {
        T ? fn() : (x = false, C = null);
      }
    } else x = false;
  }
  var fn;
  if (typeof a == "function") fn = function() {
    a(cn);
  };
  else if (typeof MessageChannel < "u") {
    var Au = new MessageChannel(), ac = Au.port2;
    Au.port1.onmessage = cn, fn = function() {
      ac.postMessage(null);
    };
  } else fn = function() {
    P(cn, 0);
  };
  function El(_) {
    C = _, x || (x = true, fn());
  }
  function xl(_, T) {
    N = P(function() {
      _(e.unstable_now());
    }, T);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(_) {
    _.callback = null;
  }, e.unstable_continueExecution = function() {
    k || g || (k = true, El(S));
  }, e.unstable_forceFrameRate = function(_) {
    0 > _ || 125 < _ ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : H = 0 < _ ? Math.floor(1e3 / _) : 5;
  }, e.unstable_getCurrentPriorityLevel = function() {
    return p;
  }, e.unstable_getFirstCallbackNode = function() {
    return n(s);
  }, e.unstable_next = function(_) {
    switch (p) {
      case 1:
      case 2:
      case 3:
        var T = 3;
        break;
      default:
        T = p;
    }
    var L = p;
    p = T;
    try {
      return _();
    } finally {
      p = L;
    }
  }, e.unstable_pauseExecution = function() {
  }, e.unstable_requestPaint = function() {
  }, e.unstable_runWithPriority = function(_, T) {
    switch (_) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        _ = 3;
    }
    var L = p;
    p = _;
    try {
      return T();
    } finally {
      p = L;
    }
  }, e.unstable_scheduleCallback = function(_, T, L) {
    var W = e.unstable_now();
    switch (typeof L == "object" && L !== null ? (L = L.delay, L = typeof L == "number" && 0 < L ? W + L : W) : L = W, _) {
      case 1:
        var Z = -1;
        break;
      case 2:
        Z = 250;
        break;
      case 5:
        Z = 1073741823;
        break;
      case 4:
        Z = 1e4;
        break;
      default:
        Z = 5e3;
    }
    return Z = L + Z, _ = { id: h++, callback: T, priorityLevel: _, startTime: L, expirationTime: Z, sortIndex: -1 }, L > W ? (_.sortIndex = L, t(d, _), n(s) === null && _ === n(d) && (w ? (c(N), N = -1) : w = true, xl(v, L - W))) : (_.sortIndex = Z, t(s, _), k || g || (k = true, El(S))), _;
  }, e.unstable_shouldYield = Pe, e.unstable_wrapCallback = function(_) {
    var T = p;
    return function() {
      var L = p;
      p = T;
      try {
        return _.apply(this, arguments);
      } finally {
        p = L;
      }
    };
  };
})(cs);
as.exports = cs;
var Mc = as.exports;
/**
* @license React
* react-dom.production.min.js
*
* Copyright (c) Facebook, Inc. and its affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var Oc = K, ge = Mc;
function y(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var fs = /* @__PURE__ */ new Set(), Dn = {};
function jt(e, t) {
  bt(e, t), bt(e + "Capture", t);
}
function bt(e, t) {
  for (Dn[e] = t, e = 0; e < t.length; e++) fs.add(t[e]);
}
var Ye = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), bl = Object.prototype.hasOwnProperty, Dc = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Hu = {}, Wu = {};
function Ic(e) {
  return bl.call(Wu, e) ? true : bl.call(Hu, e) ? false : Dc.test(e) ? Wu[e] = true : (Hu[e] = true, false);
}
function Fc(e, t, n, r) {
  if (n !== null && n.type === 0) return false;
  switch (typeof t) {
    case "function":
    case "symbol":
      return true;
    case "boolean":
      return r ? false : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
    default:
      return false;
  }
}
function Uc(e, t, n, r) {
  if (t === null || typeof t > "u" || Fc(e, t, n, r)) return true;
  if (r) return false;
  if (n !== null) switch (n.type) {
    case 3:
      return !t;
    case 4:
      return t === false;
    case 5:
      return isNaN(t);
    case 6:
      return isNaN(t) || 1 > t;
  }
  return false;
}
function ae(e, t, n, r, l, i, u) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = i, this.removeEmptyString = u;
}
var te = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  te[e] = new ae(e, 0, false, e, null, false, false);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  te[t] = new ae(t, 1, false, e[1], null, false, false);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  te[e] = new ae(e, 2, false, e.toLowerCase(), null, false, false);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  te[e] = new ae(e, 2, false, e, null, false, false);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  te[e] = new ae(e, 3, false, e.toLowerCase(), null, false, false);
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
  te[e] = new ae(e, 3, true, e, null, false, false);
});
["capture", "download"].forEach(function(e) {
  te[e] = new ae(e, 4, false, e, null, false, false);
});
["cols", "rows", "size", "span"].forEach(function(e) {
  te[e] = new ae(e, 6, false, e, null, false, false);
});
["rowSpan", "start"].forEach(function(e) {
  te[e] = new ae(e, 5, false, e.toLowerCase(), null, false, false);
});
var Xi = /[\-:]([a-z])/g;
function Zi(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(Xi, Zi);
  te[t] = new ae(t, 1, false, e, null, false, false);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(Xi, Zi);
  te[t] = new ae(t, 1, false, e, "http://www.w3.org/1999/xlink", false, false);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(Xi, Zi);
  te[t] = new ae(t, 1, false, e, "http://www.w3.org/XML/1998/namespace", false, false);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  te[e] = new ae(e, 1, false, e.toLowerCase(), null, false, false);
});
te.xlinkHref = new ae("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true, false);
["src", "href", "action", "formAction"].forEach(function(e) {
  te[e] = new ae(e, 1, false, e.toLowerCase(), null, true, true);
});
function Ji(e, t, n, r) {
  var l = te.hasOwnProperty(t) ? te[t] : null;
  (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (Uc(t, n, l, r) && (n = null), r || l === null ? Ic(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? false : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === true ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var Je = Oc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, ur = Symbol.for("react.element"), Dt = Symbol.for("react.portal"), It = Symbol.for("react.fragment"), qi = Symbol.for("react.strict_mode"), ei = Symbol.for("react.profiler"), ds = Symbol.for("react.provider"), ps = Symbol.for("react.context"), bi = Symbol.for("react.forward_ref"), ti = Symbol.for("react.suspense"), ni = Symbol.for("react.suspense_list"), eu = Symbol.for("react.memo"), be = Symbol.for("react.lazy"), ms = Symbol.for("react.offscreen"), Qu = Symbol.iterator;
function dn(e) {
  return e === null || typeof e != "object" ? null : (e = Qu && e[Qu] || e["@@iterator"], typeof e == "function" ? e : null);
}
var B = Object.assign, Nl;
function kn(e) {
  if (Nl === void 0) try {
    throw Error();
  } catch (n) {
    var t = n.stack.trim().match(/\n( *(at )?)/);
    Nl = t && t[1] || "";
  }
  return `
` + Nl + e;
}
var zl = false;
function Pl(e, t) {
  if (!e || zl) return "";
  zl = true;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t) if (t = function() {
      throw Error();
    }, Object.defineProperty(t.prototype, "props", { set: function() {
      throw Error();
    } }), typeof Reflect == "object" && Reflect.construct) {
      try {
        Reflect.construct(t, []);
      } catch (d) {
        var r = d;
      }
      Reflect.construct(e, [], t);
    } else {
      try {
        t.call();
      } catch (d) {
        r = d;
      }
      e.call(t.prototype);
    }
    else {
      try {
        throw Error();
      } catch (d) {
        r = d;
      }
      e();
    }
  } catch (d) {
    if (d && r && typeof d.stack == "string") {
      for (var l = d.stack.split(`
`), i = r.stack.split(`
`), u = l.length - 1, o = i.length - 1; 1 <= u && 0 <= o && l[u] !== i[o]; ) o--;
      for (; 1 <= u && 0 <= o; u--, o--) if (l[u] !== i[o]) {
        if (u !== 1 || o !== 1) do
          if (u--, o--, 0 > o || l[u] !== i[o]) {
            var s = `
` + l[u].replace(" at new ", " at ");
            return e.displayName && s.includes("<anonymous>") && (s = s.replace("<anonymous>", e.displayName)), s;
          }
        while (1 <= u && 0 <= o);
        break;
      }
    }
  } finally {
    zl = false, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? kn(e) : "";
}
function Ac(e) {
  switch (e.tag) {
    case 5:
      return kn(e.type);
    case 16:
      return kn("Lazy");
    case 13:
      return kn("Suspense");
    case 19:
      return kn("SuspenseList");
    case 0:
    case 2:
    case 15:
      return e = Pl(e.type, false), e;
    case 11:
      return e = Pl(e.type.render, false), e;
    case 1:
      return e = Pl(e.type, true), e;
    default:
      return "";
  }
}
function ri(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case It:
      return "Fragment";
    case Dt:
      return "Portal";
    case ei:
      return "Profiler";
    case qi:
      return "StrictMode";
    case ti:
      return "Suspense";
    case ni:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case ps:
      return (e.displayName || "Context") + ".Consumer";
    case ds:
      return (e._context.displayName || "Context") + ".Provider";
    case bi:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case eu:
      return t = e.displayName || null, t !== null ? t : ri(e.type) || "Memo";
    case be:
      t = e._payload, e = e._init;
      try {
        return ri(e(t));
      } catch {
      }
  }
  return null;
}
function $c(e) {
  var t = e.type;
  switch (e.tag) {
    case 24:
      return "Cache";
    case 9:
      return (t.displayName || "Context") + ".Consumer";
    case 10:
      return (t._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
    case 7:
      return "Fragment";
    case 5:
      return t;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return ri(t);
    case 8:
      return t === qi ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof t == "function") return t.displayName || t.name || null;
      if (typeof t == "string") return t;
  }
  return null;
}
function pt(e) {
  switch (typeof e) {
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
function hs(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function Bc(e) {
  var t = hs(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
  if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
    var l = n.get, i = n.set;
    return Object.defineProperty(e, t, { configurable: true, get: function() {
      return l.call(this);
    }, set: function(u) {
      r = "" + u, i.call(this, u);
    } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
      return r;
    }, setValue: function(u) {
      r = "" + u;
    }, stopTracking: function() {
      e._valueTracker = null, delete e[t];
    } };
  }
}
function or(e) {
  e._valueTracker || (e._valueTracker = Bc(e));
}
function vs(e) {
  if (!e) return false;
  var t = e._valueTracker;
  if (!t) return true;
  var n = t.getValue(), r = "";
  return e && (r = hs(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), true) : false;
}
function Or(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function li(e, t) {
  var n = t.checked;
  return B({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function Ku(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = pt(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function ys(e, t) {
  t = t.checked, t != null && Ji(e, "checked", t, false);
}
function ii(e, t) {
  ys(e, t);
  var n = pt(t.value), r = t.type;
  if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? ui(e, t.type, n) : t.hasOwnProperty("defaultValue") && ui(e, t.type, pt(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function Yu(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function ui(e, t, n) {
  (t !== "number" || Or(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var Sn = Array.isArray;
function Yt(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var l = 0; l < n.length; l++) t["$" + n[l]] = true;
    for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = true);
  } else {
    for (n = "" + pt(n), t = null, l = 0; l < e.length; l++) {
      if (e[l].value === n) {
        e[l].selected = true, r && (e[l].defaultSelected = true);
        return;
      }
      t !== null || e[l].disabled || (t = e[l]);
    }
    t !== null && (t.selected = true);
  }
}
function oi(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(y(91));
  return B({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function Gu(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children, t = t.defaultValue, n != null) {
      if (t != null) throw Error(y(92));
      if (Sn(n)) {
        if (1 < n.length) throw Error(y(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), n = t;
  }
  e._wrapperState = { initialValue: pt(n) };
}
function gs(e, t) {
  var n = pt(t.value), r = pt(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function Xu(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function ws(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function si(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? ws(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var sr, ks = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, l);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
  else {
    for (sr = sr || document.createElement("div"), sr.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = sr.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
    for (; t.firstChild; ) e.appendChild(t.firstChild);
  }
});
function In(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var Cn = { animationIterationCount: true, aspectRatio: true, borderImageOutset: true, borderImageSlice: true, borderImageWidth: true, boxFlex: true, boxFlexGroup: true, boxOrdinalGroup: true, columnCount: true, columns: true, flex: true, flexGrow: true, flexPositive: true, flexShrink: true, flexNegative: true, flexOrder: true, gridArea: true, gridRow: true, gridRowEnd: true, gridRowSpan: true, gridRowStart: true, gridColumn: true, gridColumnEnd: true, gridColumnSpan: true, gridColumnStart: true, fontWeight: true, lineClamp: true, lineHeight: true, opacity: true, order: true, orphans: true, tabSize: true, widows: true, zIndex: true, zoom: true, fillOpacity: true, floodOpacity: true, stopOpacity: true, strokeDasharray: true, strokeDashoffset: true, strokeMiterlimit: true, strokeOpacity: true, strokeWidth: true }, Vc = ["Webkit", "ms", "Moz", "O"];
Object.keys(Cn).forEach(function(e) {
  Vc.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), Cn[t] = Cn[e];
  });
});
function Ss(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Cn.hasOwnProperty(e) && Cn[e] ? ("" + t).trim() : t + "px";
}
function Es(e, t) {
  e = e.style;
  for (var n in t) if (t.hasOwnProperty(n)) {
    var r = n.indexOf("--") === 0, l = Ss(n, t[n], r);
    n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
  }
}
var Hc = B({ menuitem: true }, { area: true, base: true, br: true, col: true, embed: true, hr: true, img: true, input: true, keygen: true, link: true, meta: true, param: true, source: true, track: true, wbr: true });
function ai(e, t) {
  if (t) {
    if (Hc[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(y(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(y(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(y(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(y(62));
  }
}
function ci(e, t) {
  if (e.indexOf("-") === -1) return typeof t.is == "string";
  switch (e) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return false;
    default:
      return true;
  }
}
var fi = null;
function tu(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var di = null, Gt = null, Xt = null;
function Zu(e) {
  if (e = tr(e)) {
    if (typeof di != "function") throw Error(y(280));
    var t = e.stateNode;
    t && (t = fl(t), di(e.stateNode, e.type, t));
  }
}
function xs(e) {
  Gt ? Xt ? Xt.push(e) : Xt = [e] : Gt = e;
}
function _s() {
  if (Gt) {
    var e = Gt, t = Xt;
    if (Xt = Gt = null, Zu(e), t) for (e = 0; e < t.length; e++) Zu(t[e]);
  }
}
function Cs(e, t) {
  return e(t);
}
function Ns() {
}
var Tl = false;
function zs(e, t, n) {
  if (Tl) return e(t, n);
  Tl = true;
  try {
    return Cs(e, t, n);
  } finally {
    Tl = false, (Gt !== null || Xt !== null) && (Ns(), _s());
  }
}
function Fn(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = fl(n);
  if (r === null) return null;
  n = r[t];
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
      (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
      break e;
    default:
      e = false;
  }
  if (e) return null;
  if (n && typeof n != "function") throw Error(y(231, t, typeof n));
  return n;
}
var pi = false;
if (Ye) try {
  var pn = {};
  Object.defineProperty(pn, "passive", { get: function() {
    pi = true;
  } }), window.addEventListener("test", pn, pn), window.removeEventListener("test", pn, pn);
} catch {
  pi = false;
}
function Wc(e, t, n, r, l, i, u, o, s) {
  var d = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, d);
  } catch (h) {
    this.onError(h);
  }
}
var Nn = false, Dr = null, Ir = false, mi = null, Qc = { onError: function(e) {
  Nn = true, Dr = e;
} };
function Kc(e, t, n, r, l, i, u, o, s) {
  Nn = false, Dr = null, Wc.apply(Qc, arguments);
}
function Yc(e, t, n, r, l, i, u, o, s) {
  if (Kc.apply(this, arguments), Nn) {
    if (Nn) {
      var d = Dr;
      Nn = false, Dr = null;
    } else throw Error(y(198));
    Ir || (Ir = true, mi = d);
  }
}
function Mt(e) {
  var t = e, n = e;
  if (e.alternate) for (; t.return; ) t = t.return;
  else {
    e = t;
    do
      t = e, t.flags & 4098 && (n = t.return), e = t.return;
    while (e);
  }
  return t.tag === 3 ? n : null;
}
function Ps(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
  }
  return null;
}
function Ju(e) {
  if (Mt(e) !== e) throw Error(y(188));
}
function Gc(e) {
  var t = e.alternate;
  if (!t) {
    if (t = Mt(e), t === null) throw Error(y(188));
    return t !== e ? null : e;
  }
  for (var n = e, r = t; ; ) {
    var l = n.return;
    if (l === null) break;
    var i = l.alternate;
    if (i === null) {
      if (r = l.return, r !== null) {
        n = r;
        continue;
      }
      break;
    }
    if (l.child === i.child) {
      for (i = l.child; i; ) {
        if (i === n) return Ju(l), e;
        if (i === r) return Ju(l), t;
        i = i.sibling;
      }
      throw Error(y(188));
    }
    if (n.return !== r.return) n = l, r = i;
    else {
      for (var u = false, o = l.child; o; ) {
        if (o === n) {
          u = true, n = l, r = i;
          break;
        }
        if (o === r) {
          u = true, r = l, n = i;
          break;
        }
        o = o.sibling;
      }
      if (!u) {
        for (o = i.child; o; ) {
          if (o === n) {
            u = true, n = i, r = l;
            break;
          }
          if (o === r) {
            u = true, r = i, n = l;
            break;
          }
          o = o.sibling;
        }
        if (!u) throw Error(y(189));
      }
    }
    if (n.alternate !== r) throw Error(y(190));
  }
  if (n.tag !== 3) throw Error(y(188));
  return n.stateNode.current === n ? e : t;
}
function Ts(e) {
  return e = Gc(e), e !== null ? Ls(e) : null;
}
function Ls(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = Ls(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var Rs = ge.unstable_scheduleCallback, qu = ge.unstable_cancelCallback, Xc = ge.unstable_shouldYield, Zc = ge.unstable_requestPaint, Q = ge.unstable_now, Jc = ge.unstable_getCurrentPriorityLevel, nu = ge.unstable_ImmediatePriority, js = ge.unstable_UserBlockingPriority, Fr = ge.unstable_NormalPriority, qc = ge.unstable_LowPriority, Ms = ge.unstable_IdlePriority, ol = null, $e = null;
function bc(e) {
  if ($e && typeof $e.onCommitFiberRoot == "function") try {
    $e.onCommitFiberRoot(ol, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var Me = Math.clz32 ? Math.clz32 : nf, ef = Math.log, tf = Math.LN2;
function nf(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (ef(e) / tf | 0) | 0;
}
var ar = 64, cr = 4194304;
function En(e) {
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
      return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return e & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return e;
  }
}
function Ur(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0, l = e.suspendedLanes, i = e.pingedLanes, u = n & 268435455;
  if (u !== 0) {
    var o = u & ~l;
    o !== 0 ? r = En(o) : (i &= u, i !== 0 && (r = En(i)));
  } else u = n & ~l, u !== 0 ? r = En(u) : i !== 0 && (r = En(i));
  if (r === 0) return 0;
  if (t !== 0 && t !== r && !(t & l) && (l = r & -r, i = t & -t, l >= i || l === 16 && (i & 4194240) !== 0)) return t;
  if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - Me(t), l = 1 << n, r |= e[n], t &= ~l;
  return r;
}
function rf(e, t) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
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
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function lf(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, i = e.pendingLanes; 0 < i; ) {
    var u = 31 - Me(i), o = 1 << u, s = l[u];
    s === -1 ? (!(o & n) || o & r) && (l[u] = rf(o, t)) : s <= t && (e.expiredLanes |= o), i &= ~o;
  }
}
function hi(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function Os() {
  var e = ar;
  return ar <<= 1, !(ar & 4194240) && (ar = 64), e;
}
function Ll(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function bn(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Me(t), e[t] = n;
}
function uf(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var l = 31 - Me(n), i = 1 << l;
    t[l] = 0, r[l] = -1, e[l] = -1, n &= ~i;
  }
}
function ru(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - Me(n), l = 1 << r;
    l & t | e[r] & t && (e[r] |= t), n &= ~l;
  }
}
var O = 0;
function Ds(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var Is, lu, Fs, Us, As, vi = false, fr = [], it = null, ut = null, ot = null, Un = /* @__PURE__ */ new Map(), An = /* @__PURE__ */ new Map(), tt = [], of = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function bu(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      it = null;
      break;
    case "dragenter":
    case "dragleave":
      ut = null;
      break;
    case "mouseover":
    case "mouseout":
      ot = null;
      break;
    case "pointerover":
    case "pointerout":
      Un.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      An.delete(t.pointerId);
  }
}
function mn(e, t, n, r, l, i) {
  return e === null || e.nativeEvent !== i ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: i, targetContainers: [l] }, t !== null && (t = tr(t), t !== null && lu(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
}
function sf(e, t, n, r, l) {
  switch (t) {
    case "focusin":
      return it = mn(it, e, t, n, r, l), true;
    case "dragenter":
      return ut = mn(ut, e, t, n, r, l), true;
    case "mouseover":
      return ot = mn(ot, e, t, n, r, l), true;
    case "pointerover":
      var i = l.pointerId;
      return Un.set(i, mn(Un.get(i) || null, e, t, n, r, l)), true;
    case "gotpointercapture":
      return i = l.pointerId, An.set(i, mn(An.get(i) || null, e, t, n, r, l)), true;
  }
  return false;
}
function $s(e) {
  var t = Et(e.target);
  if (t !== null) {
    var n = Mt(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = Ps(n), t !== null) {
          e.blockedOn = t, As(e.priority, function() {
            Fs(n);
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
function _r(e) {
  if (e.blockedOn !== null) return false;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = yi(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      fi = r, n.target.dispatchEvent(r), fi = null;
    } else return t = tr(n), t !== null && lu(t), e.blockedOn = n, false;
    t.shift();
  }
  return true;
}
function eo(e, t, n) {
  _r(e) && n.delete(t);
}
function af() {
  vi = false, it !== null && _r(it) && (it = null), ut !== null && _r(ut) && (ut = null), ot !== null && _r(ot) && (ot = null), Un.forEach(eo), An.forEach(eo);
}
function hn(e, t) {
  e.blockedOn === t && (e.blockedOn = null, vi || (vi = true, ge.unstable_scheduleCallback(ge.unstable_NormalPriority, af)));
}
function $n(e) {
  function t(l) {
    return hn(l, e);
  }
  if (0 < fr.length) {
    hn(fr[0], e);
    for (var n = 1; n < fr.length; n++) {
      var r = fr[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (it !== null && hn(it, e), ut !== null && hn(ut, e), ot !== null && hn(ot, e), Un.forEach(t), An.forEach(t), n = 0; n < tt.length; n++) r = tt[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < tt.length && (n = tt[0], n.blockedOn === null); ) $s(n), n.blockedOn === null && tt.shift();
}
var Zt = Je.ReactCurrentBatchConfig, Ar = true;
function cf(e, t, n, r) {
  var l = O, i = Zt.transition;
  Zt.transition = null;
  try {
    O = 1, iu(e, t, n, r);
  } finally {
    O = l, Zt.transition = i;
  }
}
function ff(e, t, n, r) {
  var l = O, i = Zt.transition;
  Zt.transition = null;
  try {
    O = 4, iu(e, t, n, r);
  } finally {
    O = l, Zt.transition = i;
  }
}
function iu(e, t, n, r) {
  if (Ar) {
    var l = yi(e, t, n, r);
    if (l === null) $l(e, t, r, $r, n), bu(e, r);
    else if (sf(l, e, t, n, r)) r.stopPropagation();
    else if (bu(e, r), t & 4 && -1 < of.indexOf(e)) {
      for (; l !== null; ) {
        var i = tr(l);
        if (i !== null && Is(i), i = yi(e, t, n, r), i === null && $l(e, t, r, $r, n), i === l) break;
        l = i;
      }
      l !== null && r.stopPropagation();
    } else $l(e, t, r, null, n);
  }
}
var $r = null;
function yi(e, t, n, r) {
  if ($r = null, e = tu(r), e = Et(e), e !== null) if (t = Mt(e), t === null) e = null;
  else if (n = t.tag, n === 13) {
    if (e = Ps(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return $r = e, null;
}
function Bs(e) {
  switch (e) {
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
    case "resize":
    case "seeked":
    case "submit":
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
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 1;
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
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (Jc()) {
        case nu:
          return 1;
        case js:
          return 4;
        case Fr:
        case qc:
          return 16;
        case Ms:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var rt = null, uu = null, Cr = null;
function Vs() {
  if (Cr) return Cr;
  var e, t = uu, n = t.length, r, l = "value" in rt ? rt.value : rt.textContent, i = l.length;
  for (e = 0; e < n && t[e] === l[e]; e++) ;
  var u = n - e;
  for (r = 1; r <= u && t[n - r] === l[i - r]; r++) ;
  return Cr = l.slice(e, 1 < r ? 1 - r : void 0);
}
function Nr(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function dr() {
  return true;
}
function to() {
  return false;
}
function ke(e) {
  function t(n, r, l, i, u) {
    this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = i, this.target = u, this.currentTarget = null;
    for (var o in e) e.hasOwnProperty(o) && (n = e[o], this[o] = n ? n(i) : i[o]);
    return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === false) ? dr : to, this.isPropagationStopped = to, this;
  }
  return B(t.prototype, { preventDefault: function() {
    this.defaultPrevented = true;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = false), this.isDefaultPrevented = dr);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = true), this.isPropagationStopped = dr);
  }, persist: function() {
  }, isPersistent: dr }), t;
}
var sn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, ou = ke(sn), er = B({}, sn, { view: 0, detail: 0 }), df = ke(er), Rl, jl, vn, sl = B({}, er, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: su, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== vn && (vn && e.type === "mousemove" ? (Rl = e.screenX - vn.screenX, jl = e.screenY - vn.screenY) : jl = Rl = 0, vn = e), Rl);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : jl;
} }), no = ke(sl), pf = B({}, sl, { dataTransfer: 0 }), mf = ke(pf), hf = B({}, er, { relatedTarget: 0 }), Ml = ke(hf), vf = B({}, sn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), yf = ke(vf), gf = B({}, sn, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), wf = ke(gf), kf = B({}, sn, { data: 0 }), ro = ke(kf), Sf = { Esc: "Escape", Spacebar: " ", Left: "ArrowLeft", Up: "ArrowUp", Right: "ArrowRight", Down: "ArrowDown", Del: "Delete", Win: "OS", Menu: "ContextMenu", Apps: "ContextMenu", Scroll: "ScrollLock", MozPrintableKey: "Unidentified" }, Ef = { 8: "Backspace", 9: "Tab", 12: "Clear", 13: "Enter", 16: "Shift", 17: "Control", 18: "Alt", 19: "Pause", 20: "CapsLock", 27: "Escape", 32: " ", 33: "PageUp", 34: "PageDown", 35: "End", 36: "Home", 37: "ArrowLeft", 38: "ArrowUp", 39: "ArrowRight", 40: "ArrowDown", 45: "Insert", 46: "Delete", 112: "F1", 113: "F2", 114: "F3", 115: "F4", 116: "F5", 117: "F6", 118: "F7", 119: "F8", 120: "F9", 121: "F10", 122: "F11", 123: "F12", 144: "NumLock", 145: "ScrollLock", 224: "Meta" }, xf = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function _f(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = xf[e]) ? !!t[e] : false;
}
function su() {
  return _f;
}
var Cf = B({}, er, { key: function(e) {
  if (e.key) {
    var t = Sf[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = Nr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Ef[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: su, charCode: function(e) {
  return e.type === "keypress" ? Nr(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? Nr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), Nf = ke(Cf), zf = B({}, sl, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), lo = ke(zf), Pf = B({}, er, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: su }), Tf = ke(Pf), Lf = B({}, sn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Rf = ke(Lf), jf = B({}, sl, { deltaX: function(e) {
  return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
}, deltaY: function(e) {
  return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
}, deltaZ: 0, deltaMode: 0 }), Mf = ke(jf), Of = [9, 13, 27, 32], au = Ye && "CompositionEvent" in window, zn = null;
Ye && "documentMode" in document && (zn = document.documentMode);
var Df = Ye && "TextEvent" in window && !zn, Hs = Ye && (!au || zn && 8 < zn && 11 >= zn), io = " ", uo = false;
function Ws(e, t) {
  switch (e) {
    case "keyup":
      return Of.indexOf(t.keyCode) !== -1;
    case "keydown":
      return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return true;
    default:
      return false;
  }
}
function Qs(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var Ft = false;
function If(e, t) {
  switch (e) {
    case "compositionend":
      return Qs(t);
    case "keypress":
      return t.which !== 32 ? null : (uo = true, io);
    case "textInput":
      return e = t.data, e === io && uo ? null : e;
    default:
      return null;
  }
}
function Ff(e, t) {
  if (Ft) return e === "compositionend" || !au && Ws(e, t) ? (e = Vs(), Cr = uu = rt = null, Ft = false, e) : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
        if (t.char && 1 < t.char.length) return t.char;
        if (t.which) return String.fromCharCode(t.which);
      }
      return null;
    case "compositionend":
      return Hs && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var Uf = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
function oo(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!Uf[e.type] : t === "textarea";
}
function Ks(e, t, n, r) {
  xs(r), t = Br(t, "onChange"), 0 < t.length && (n = new ou("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var Pn = null, Bn = null;
function Af(e) {
  ra(e, 0);
}
function al(e) {
  var t = $t(e);
  if (vs(t)) return e;
}
function $f(e, t) {
  if (e === "change") return t;
}
var Ys = false;
if (Ye) {
  var Ol;
  if (Ye) {
    var Dl = "oninput" in document;
    if (!Dl) {
      var so = document.createElement("div");
      so.setAttribute("oninput", "return;"), Dl = typeof so.oninput == "function";
    }
    Ol = Dl;
  } else Ol = false;
  Ys = Ol && (!document.documentMode || 9 < document.documentMode);
}
function ao() {
  Pn && (Pn.detachEvent("onpropertychange", Gs), Bn = Pn = null);
}
function Gs(e) {
  if (e.propertyName === "value" && al(Bn)) {
    var t = [];
    Ks(t, Bn, e, tu(e)), zs(Af, t);
  }
}
function Bf(e, t, n) {
  e === "focusin" ? (ao(), Pn = t, Bn = n, Pn.attachEvent("onpropertychange", Gs)) : e === "focusout" && ao();
}
function Vf(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return al(Bn);
}
function Hf(e, t) {
  if (e === "click") return al(t);
}
function Wf(e, t) {
  if (e === "input" || e === "change") return al(t);
}
function Qf(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var De = typeof Object.is == "function" ? Object.is : Qf;
function Vn(e, t) {
  if (De(e, t)) return true;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return false;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return false;
  for (r = 0; r < n.length; r++) {
    var l = n[r];
    if (!bl.call(t, l) || !De(e[l], t[l])) return false;
  }
  return true;
}
function co(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function fo(e, t) {
  var n = co(e);
  e = 0;
  for (var r; n; ) {
    if (n.nodeType === 3) {
      if (r = e + n.textContent.length, e <= t && r >= t) return { node: n, offset: t - e };
      e = r;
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
    n = co(n);
  }
}
function Xs(e, t) {
  return e && t ? e === t ? true : e && e.nodeType === 3 ? false : t && t.nodeType === 3 ? Xs(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : false : false;
}
function Zs() {
  for (var e = window, t = Or(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = false;
    }
    if (n) e = t.contentWindow;
    else break;
    t = Or(e.document);
  }
  return t;
}
function cu(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function Kf(e) {
  var t = Zs(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && Xs(n.ownerDocument.documentElement, n)) {
    if (r !== null && cu(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var l = n.textContent.length, i = Math.min(r.start, l);
        r = r.end === void 0 ? i : Math.min(r.end, l), !e.extend && i > r && (l = r, r = i, i = l), l = fo(n, i);
        var u = fo(n, r);
        l && u && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== u.node || e.focusOffset !== u.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), i > r ? (e.addRange(t), e.extend(u.node, u.offset)) : (t.setEnd(u.node, u.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
  }
}
var Yf = Ye && "documentMode" in document && 11 >= document.documentMode, Ut = null, gi = null, Tn = null, wi = false;
function po(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  wi || Ut == null || Ut !== Or(r) || (r = Ut, "selectionStart" in r && cu(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Tn && Vn(Tn, r) || (Tn = r, r = Br(gi, "onSelect"), 0 < r.length && (t = new ou("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Ut)));
}
function pr(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var At = { animationend: pr("Animation", "AnimationEnd"), animationiteration: pr("Animation", "AnimationIteration"), animationstart: pr("Animation", "AnimationStart"), transitionend: pr("Transition", "TransitionEnd") }, Il = {}, Js = {};
Ye && (Js = document.createElement("div").style, "AnimationEvent" in window || (delete At.animationend.animation, delete At.animationiteration.animation, delete At.animationstart.animation), "TransitionEvent" in window || delete At.transitionend.transition);
function cl(e) {
  if (Il[e]) return Il[e];
  if (!At[e]) return e;
  var t = At[e], n;
  for (n in t) if (t.hasOwnProperty(n) && n in Js) return Il[e] = t[n];
  return e;
}
var qs = cl("animationend"), bs = cl("animationiteration"), ea = cl("animationstart"), ta = cl("transitionend"), na = /* @__PURE__ */ new Map(), mo = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function ht(e, t) {
  na.set(e, t), jt(t, [e]);
}
for (var Fl = 0; Fl < mo.length; Fl++) {
  var Ul = mo[Fl], Gf = Ul.toLowerCase(), Xf = Ul[0].toUpperCase() + Ul.slice(1);
  ht(Gf, "on" + Xf);
}
ht(qs, "onAnimationEnd");
ht(bs, "onAnimationIteration");
ht(ea, "onAnimationStart");
ht("dblclick", "onDoubleClick");
ht("focusin", "onFocus");
ht("focusout", "onBlur");
ht(ta, "onTransitionEnd");
bt("onMouseEnter", ["mouseout", "mouseover"]);
bt("onMouseLeave", ["mouseout", "mouseover"]);
bt("onPointerEnter", ["pointerout", "pointerover"]);
bt("onPointerLeave", ["pointerout", "pointerover"]);
jt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
jt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
jt("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
jt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
jt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
jt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var xn = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Zf = new Set("cancel close invalid load scroll toggle".split(" ").concat(xn));
function ho(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, Yc(r, t, void 0, e), e.currentTarget = null;
}
function ra(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], l = r.event;
    r = r.listeners;
    e: {
      var i = void 0;
      if (t) for (var u = r.length - 1; 0 <= u; u--) {
        var o = r[u], s = o.instance, d = o.currentTarget;
        if (o = o.listener, s !== i && l.isPropagationStopped()) break e;
        ho(l, o, d), i = s;
      }
      else for (u = 0; u < r.length; u++) {
        if (o = r[u], s = o.instance, d = o.currentTarget, o = o.listener, s !== i && l.isPropagationStopped()) break e;
        ho(l, o, d), i = s;
      }
    }
  }
  if (Ir) throw e = mi, Ir = false, mi = null, e;
}
function I(e, t) {
  var n = t[_i];
  n === void 0 && (n = t[_i] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (la(t, e, 2, false), n.add(r));
}
function Al(e, t, n) {
  var r = 0;
  t && (r |= 4), la(n, e, r, t);
}
var mr = "_reactListening" + Math.random().toString(36).slice(2);
function Hn(e) {
  if (!e[mr]) {
    e[mr] = true, fs.forEach(function(n) {
      n !== "selectionchange" && (Zf.has(n) || Al(n, false, e), Al(n, true, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[mr] || (t[mr] = true, Al("selectionchange", false, t));
  }
}
function la(e, t, n, r) {
  switch (Bs(t)) {
    case 1:
      var l = cf;
      break;
    case 4:
      l = ff;
      break;
    default:
      l = iu;
  }
  n = l.bind(null, t, n, e), l = void 0, !pi || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = true), r ? l !== void 0 ? e.addEventListener(t, n, { capture: true, passive: l }) : e.addEventListener(t, n, true) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, false);
}
function $l(e, t, n, r, l) {
  var i = r;
  if (!(t & 1) && !(t & 2) && r !== null) e: for (; ; ) {
    if (r === null) return;
    var u = r.tag;
    if (u === 3 || u === 4) {
      var o = r.stateNode.containerInfo;
      if (o === l || o.nodeType === 8 && o.parentNode === l) break;
      if (u === 4) for (u = r.return; u !== null; ) {
        var s = u.tag;
        if ((s === 3 || s === 4) && (s = u.stateNode.containerInfo, s === l || s.nodeType === 8 && s.parentNode === l)) return;
        u = u.return;
      }
      for (; o !== null; ) {
        if (u = Et(o), u === null) return;
        if (s = u.tag, s === 5 || s === 6) {
          r = i = u;
          continue e;
        }
        o = o.parentNode;
      }
    }
    r = r.return;
  }
  zs(function() {
    var d = i, h = tu(n), m = [];
    e: {
      var p = na.get(e);
      if (p !== void 0) {
        var g = ou, k = e;
        switch (e) {
          case "keypress":
            if (Nr(n) === 0) break e;
          case "keydown":
          case "keyup":
            g = Nf;
            break;
          case "focusin":
            k = "focus", g = Ml;
            break;
          case "focusout":
            k = "blur", g = Ml;
            break;
          case "beforeblur":
          case "afterblur":
            g = Ml;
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
            g = no;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            g = mf;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            g = Tf;
            break;
          case qs:
          case bs:
          case ea:
            g = yf;
            break;
          case ta:
            g = Rf;
            break;
          case "scroll":
            g = df;
            break;
          case "wheel":
            g = Mf;
            break;
          case "copy":
          case "cut":
          case "paste":
            g = wf;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            g = lo;
        }
        var w = (t & 4) !== 0, P = !w && e === "scroll", c = w ? p !== null ? p + "Capture" : null : p;
        w = [];
        for (var a = d, f; a !== null; ) {
          f = a;
          var v = f.stateNode;
          if (f.tag === 5 && v !== null && (f = v, c !== null && (v = Fn(a, c), v != null && w.push(Wn(a, v, f)))), P) break;
          a = a.return;
        }
        0 < w.length && (p = new g(p, k, null, n, h), m.push({ event: p, listeners: w }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (p = e === "mouseover" || e === "pointerover", g = e === "mouseout" || e === "pointerout", p && n !== fi && (k = n.relatedTarget || n.fromElement) && (Et(k) || k[Ge])) break e;
        if ((g || p) && (p = h.window === h ? h : (p = h.ownerDocument) ? p.defaultView || p.parentWindow : window, g ? (k = n.relatedTarget || n.toElement, g = d, k = k ? Et(k) : null, k !== null && (P = Mt(k), k !== P || k.tag !== 5 && k.tag !== 6) && (k = null)) : (g = null, k = d), g !== k)) {
          if (w = no, v = "onMouseLeave", c = "onMouseEnter", a = "mouse", (e === "pointerout" || e === "pointerover") && (w = lo, v = "onPointerLeave", c = "onPointerEnter", a = "pointer"), P = g == null ? p : $t(g), f = k == null ? p : $t(k), p = new w(v, a + "leave", g, n, h), p.target = P, p.relatedTarget = f, v = null, Et(h) === d && (w = new w(c, a + "enter", k, n, h), w.target = f, w.relatedTarget = P, v = w), P = v, g && k) t: {
            for (w = g, c = k, a = 0, f = w; f; f = Ot(f)) a++;
            for (f = 0, v = c; v; v = Ot(v)) f++;
            for (; 0 < a - f; ) w = Ot(w), a--;
            for (; 0 < f - a; ) c = Ot(c), f--;
            for (; a--; ) {
              if (w === c || c !== null && w === c.alternate) break t;
              w = Ot(w), c = Ot(c);
            }
            w = null;
          }
          else w = null;
          g !== null && vo(m, p, g, w, false), k !== null && P !== null && vo(m, P, k, w, true);
        }
      }
      e: {
        if (p = d ? $t(d) : window, g = p.nodeName && p.nodeName.toLowerCase(), g === "select" || g === "input" && p.type === "file") var S = $f;
        else if (oo(p)) if (Ys) S = Wf;
        else {
          S = Vf;
          var x = Bf;
        }
        else (g = p.nodeName) && g.toLowerCase() === "input" && (p.type === "checkbox" || p.type === "radio") && (S = Hf);
        if (S && (S = S(e, d))) {
          Ks(m, S, n, h);
          break e;
        }
        x && x(e, p, d), e === "focusout" && (x = p._wrapperState) && x.controlled && p.type === "number" && ui(p, "number", p.value);
      }
      switch (x = d ? $t(d) : window, e) {
        case "focusin":
          (oo(x) || x.contentEditable === "true") && (Ut = x, gi = d, Tn = null);
          break;
        case "focusout":
          Tn = gi = Ut = null;
          break;
        case "mousedown":
          wi = true;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          wi = false, po(m, n, h);
          break;
        case "selectionchange":
          if (Yf) break;
        case "keydown":
        case "keyup":
          po(m, n, h);
      }
      var C;
      if (au) e: {
        switch (e) {
          case "compositionstart":
            var N = "onCompositionStart";
            break e;
          case "compositionend":
            N = "onCompositionEnd";
            break e;
          case "compositionupdate":
            N = "onCompositionUpdate";
            break e;
        }
        N = void 0;
      }
      else Ft ? Ws(e, n) && (N = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (N = "onCompositionStart");
      N && (Hs && n.locale !== "ko" && (Ft || N !== "onCompositionStart" ? N === "onCompositionEnd" && Ft && (C = Vs()) : (rt = h, uu = "value" in rt ? rt.value : rt.textContent, Ft = true)), x = Br(d, N), 0 < x.length && (N = new ro(N, e, null, n, h), m.push({ event: N, listeners: x }), C ? N.data = C : (C = Qs(n), C !== null && (N.data = C)))), (C = Df ? If(e, n) : Ff(e, n)) && (d = Br(d, "onBeforeInput"), 0 < d.length && (h = new ro("onBeforeInput", "beforeinput", null, n, h), m.push({ event: h, listeners: d }), h.data = C));
    }
    ra(m, t);
  });
}
function Wn(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function Br(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var l = e, i = l.stateNode;
    l.tag === 5 && i !== null && (l = i, i = Fn(e, n), i != null && r.unshift(Wn(e, i, l)), i = Fn(e, t), i != null && r.push(Wn(e, i, l))), e = e.return;
  }
  return r;
}
function Ot(e) {
  if (e === null) return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function vo(e, t, n, r, l) {
  for (var i = t._reactName, u = []; n !== null && n !== r; ) {
    var o = n, s = o.alternate, d = o.stateNode;
    if (s !== null && s === r) break;
    o.tag === 5 && d !== null && (o = d, l ? (s = Fn(n, i), s != null && u.unshift(Wn(n, s, o))) : l || (s = Fn(n, i), s != null && u.push(Wn(n, s, o)))), n = n.return;
  }
  u.length !== 0 && e.push({ event: t, listeners: u });
}
var Jf = /\r\n?/g, qf = /\u0000|\uFFFD/g;
function yo(e) {
  return (typeof e == "string" ? e : "" + e).replace(Jf, `
`).replace(qf, "");
}
function hr(e, t, n) {
  if (t = yo(t), yo(e) !== t && n) throw Error(y(425));
}
function Vr() {
}
var ki = null, Si = null;
function Ei(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var xi = typeof setTimeout == "function" ? setTimeout : void 0, bf = typeof clearTimeout == "function" ? clearTimeout : void 0, go = typeof Promise == "function" ? Promise : void 0, ed = typeof queueMicrotask == "function" ? queueMicrotask : typeof go < "u" ? function(e) {
  return go.resolve(null).then(e).catch(td);
} : xi;
function td(e) {
  setTimeout(function() {
    throw e;
  });
}
function Bl(e, t) {
  var n = t, r = 0;
  do {
    var l = n.nextSibling;
    if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
      if (r === 0) {
        e.removeChild(l), $n(t);
        return;
      }
      r--;
    } else n !== "$" && n !== "$?" && n !== "$!" || r++;
    n = l;
  } while (n);
  $n(t);
}
function st(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3) break;
    if (t === 8) {
      if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
      if (t === "/$") return null;
    }
  }
  return e;
}
function wo(e) {
  e = e.previousSibling;
  for (var t = 0; e; ) {
    if (e.nodeType === 8) {
      var n = e.data;
      if (n === "$" || n === "$!" || n === "$?") {
        if (t === 0) return e;
        t--;
      } else n === "/$" && t++;
    }
    e = e.previousSibling;
  }
  return null;
}
var an = Math.random().toString(36).slice(2), Ae = "__reactFiber$" + an, Qn = "__reactProps$" + an, Ge = "__reactContainer$" + an, _i = "__reactEvents$" + an, nd = "__reactListeners$" + an, rd = "__reactHandles$" + an;
function Et(e) {
  var t = e[Ae];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[Ge] || n[Ae]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = wo(e); e !== null; ) {
        if (n = e[Ae]) return n;
        e = wo(e);
      }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function tr(e) {
  return e = e[Ae] || e[Ge], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function $t(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(y(33));
}
function fl(e) {
  return e[Qn] || null;
}
var Ci = [], Bt = -1;
function vt(e) {
  return { current: e };
}
function F(e) {
  0 > Bt || (e.current = Ci[Bt], Ci[Bt] = null, Bt--);
}
function D(e, t) {
  Bt++, Ci[Bt] = e.current, e.current = t;
}
var mt = {}, ie = vt(mt), de = vt(false), zt = mt;
function en(e, t) {
  var n = e.type.contextTypes;
  if (!n) return mt;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
  var l = {}, i;
  for (i in n) l[i] = t[i];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
}
function pe(e) {
  return e = e.childContextTypes, e != null;
}
function Hr() {
  F(de), F(ie);
}
function ko(e, t, n) {
  if (ie.current !== mt) throw Error(y(168));
  D(ie, t), D(de, n);
}
function ia(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var l in r) if (!(l in t)) throw Error(y(108, $c(e) || "Unknown", l));
  return B({}, n, r);
}
function Wr(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || mt, zt = ie.current, D(ie, e), D(de, de.current), true;
}
function So(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(y(169));
  n ? (e = ia(e, t, zt), r.__reactInternalMemoizedMergedChildContext = e, F(de), F(ie), D(ie, e)) : F(de), D(de, n);
}
var He = null, dl = false, Vl = false;
function ua(e) {
  He === null ? He = [e] : He.push(e);
}
function ld(e) {
  dl = true, ua(e);
}
function yt() {
  if (!Vl && He !== null) {
    Vl = true;
    var e = 0, t = O;
    try {
      var n = He;
      for (O = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(true);
        while (r !== null);
      }
      He = null, dl = false;
    } catch (l) {
      throw He !== null && (He = He.slice(e + 1)), Rs(nu, yt), l;
    } finally {
      O = t, Vl = false;
    }
  }
  return null;
}
var Vt = [], Ht = 0, Qr = null, Kr = 0, Se = [], Ee = 0, Pt = null, We = 1, Qe = "";
function kt(e, t) {
  Vt[Ht++] = Kr, Vt[Ht++] = Qr, Qr = e, Kr = t;
}
function oa(e, t, n) {
  Se[Ee++] = We, Se[Ee++] = Qe, Se[Ee++] = Pt, Pt = e;
  var r = We;
  e = Qe;
  var l = 32 - Me(r) - 1;
  r &= ~(1 << l), n += 1;
  var i = 32 - Me(t) + l;
  if (30 < i) {
    var u = l - l % 5;
    i = (r & (1 << u) - 1).toString(32), r >>= u, l -= u, We = 1 << 32 - Me(t) + l | n << l | r, Qe = i + e;
  } else We = 1 << i | n << l | r, Qe = e;
}
function fu(e) {
  e.return !== null && (kt(e, 1), oa(e, 1, 0));
}
function du(e) {
  for (; e === Qr; ) Qr = Vt[--Ht], Vt[Ht] = null, Kr = Vt[--Ht], Vt[Ht] = null;
  for (; e === Pt; ) Pt = Se[--Ee], Se[Ee] = null, Qe = Se[--Ee], Se[Ee] = null, We = Se[--Ee], Se[Ee] = null;
}
var ye = null, ve = null, U = false, je = null;
function sa(e, t) {
  var n = _e(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function Eo(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, ye = e, ve = st(t.firstChild), true) : false;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, ye = e, ve = null, true) : false;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = Pt !== null ? { id: We, overflow: Qe } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = _e(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, ye = e, ve = null, true) : false;
    default:
      return false;
  }
}
function Ni(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function zi(e) {
  if (U) {
    var t = ve;
    if (t) {
      var n = t;
      if (!Eo(e, t)) {
        if (Ni(e)) throw Error(y(418));
        t = st(n.nextSibling);
        var r = ye;
        t && Eo(e, t) ? sa(r, n) : (e.flags = e.flags & -4097 | 2, U = false, ye = e);
      }
    } else {
      if (Ni(e)) throw Error(y(418));
      e.flags = e.flags & -4097 | 2, U = false, ye = e;
    }
  }
}
function xo(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  ye = e;
}
function vr(e) {
  if (e !== ye) return false;
  if (!U) return xo(e), U = true, false;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Ei(e.type, e.memoizedProps)), t && (t = ve)) {
    if (Ni(e)) throw aa(), Error(y(418));
    for (; t; ) sa(e, t), t = st(t.nextSibling);
  }
  if (xo(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(y(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              ve = st(e.nextSibling);
              break e;
            }
            t--;
          } else n !== "$" && n !== "$!" && n !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      ve = null;
    }
  } else ve = ye ? st(e.stateNode.nextSibling) : null;
  return true;
}
function aa() {
  for (var e = ve; e; ) e = st(e.nextSibling);
}
function tn() {
  ve = ye = null, U = false;
}
function pu(e) {
  je === null ? je = [e] : je.push(e);
}
var id = Je.ReactCurrentBatchConfig;
function yn(e, t, n) {
  if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
    if (n._owner) {
      if (n = n._owner, n) {
        if (n.tag !== 1) throw Error(y(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(y(147, e));
      var l = r, i = "" + e;
      return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === i ? t.ref : (t = function(u) {
        var o = l.refs;
        u === null ? delete o[i] : o[i] = u;
      }, t._stringRef = i, t);
    }
    if (typeof e != "string") throw Error(y(284));
    if (!n._owner) throw Error(y(290, e));
  }
  return e;
}
function yr(e, t) {
  throw e = Object.prototype.toString.call(t), Error(y(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function _o(e) {
  var t = e._init;
  return t(e._payload);
}
function ca(e) {
  function t(c, a) {
    if (e) {
      var f = c.deletions;
      f === null ? (c.deletions = [a], c.flags |= 16) : f.push(a);
    }
  }
  function n(c, a) {
    if (!e) return null;
    for (; a !== null; ) t(c, a), a = a.sibling;
    return null;
  }
  function r(c, a) {
    for (c = /* @__PURE__ */ new Map(); a !== null; ) a.key !== null ? c.set(a.key, a) : c.set(a.index, a), a = a.sibling;
    return c;
  }
  function l(c, a) {
    return c = dt(c, a), c.index = 0, c.sibling = null, c;
  }
  function i(c, a, f) {
    return c.index = f, e ? (f = c.alternate, f !== null ? (f = f.index, f < a ? (c.flags |= 2, a) : f) : (c.flags |= 2, a)) : (c.flags |= 1048576, a);
  }
  function u(c) {
    return e && c.alternate === null && (c.flags |= 2), c;
  }
  function o(c, a, f, v) {
    return a === null || a.tag !== 6 ? (a = Xl(f, c.mode, v), a.return = c, a) : (a = l(a, f), a.return = c, a);
  }
  function s(c, a, f, v) {
    var S = f.type;
    return S === It ? h(c, a, f.props.children, v, f.key) : a !== null && (a.elementType === S || typeof S == "object" && S !== null && S.$$typeof === be && _o(S) === a.type) ? (v = l(a, f.props), v.ref = yn(c, a, f), v.return = c, v) : (v = Mr(f.type, f.key, f.props, null, c.mode, v), v.ref = yn(c, a, f), v.return = c, v);
  }
  function d(c, a, f, v) {
    return a === null || a.tag !== 4 || a.stateNode.containerInfo !== f.containerInfo || a.stateNode.implementation !== f.implementation ? (a = Zl(f, c.mode, v), a.return = c, a) : (a = l(a, f.children || []), a.return = c, a);
  }
  function h(c, a, f, v, S) {
    return a === null || a.tag !== 7 ? (a = Nt(f, c.mode, v, S), a.return = c, a) : (a = l(a, f), a.return = c, a);
  }
  function m(c, a, f) {
    if (typeof a == "string" && a !== "" || typeof a == "number") return a = Xl("" + a, c.mode, f), a.return = c, a;
    if (typeof a == "object" && a !== null) {
      switch (a.$$typeof) {
        case ur:
          return f = Mr(a.type, a.key, a.props, null, c.mode, f), f.ref = yn(c, null, a), f.return = c, f;
        case Dt:
          return a = Zl(a, c.mode, f), a.return = c, a;
        case be:
          var v = a._init;
          return m(c, v(a._payload), f);
      }
      if (Sn(a) || dn(a)) return a = Nt(a, c.mode, f, null), a.return = c, a;
      yr(c, a);
    }
    return null;
  }
  function p(c, a, f, v) {
    var S = a !== null ? a.key : null;
    if (typeof f == "string" && f !== "" || typeof f == "number") return S !== null ? null : o(c, a, "" + f, v);
    if (typeof f == "object" && f !== null) {
      switch (f.$$typeof) {
        case ur:
          return f.key === S ? s(c, a, f, v) : null;
        case Dt:
          return f.key === S ? d(c, a, f, v) : null;
        case be:
          return S = f._init, p(c, a, S(f._payload), v);
      }
      if (Sn(f) || dn(f)) return S !== null ? null : h(c, a, f, v, null);
      yr(c, f);
    }
    return null;
  }
  function g(c, a, f, v, S) {
    if (typeof v == "string" && v !== "" || typeof v == "number") return c = c.get(f) || null, o(a, c, "" + v, S);
    if (typeof v == "object" && v !== null) {
      switch (v.$$typeof) {
        case ur:
          return c = c.get(v.key === null ? f : v.key) || null, s(a, c, v, S);
        case Dt:
          return c = c.get(v.key === null ? f : v.key) || null, d(a, c, v, S);
        case be:
          var x = v._init;
          return g(c, a, f, x(v._payload), S);
      }
      if (Sn(v) || dn(v)) return c = c.get(f) || null, h(a, c, v, S, null);
      yr(a, v);
    }
    return null;
  }
  function k(c, a, f, v) {
    for (var S = null, x = null, C = a, N = a = 0, H = null; C !== null && N < f.length; N++) {
      C.index > N ? (H = C, C = null) : H = C.sibling;
      var j = p(c, C, f[N], v);
      if (j === null) {
        C === null && (C = H);
        break;
      }
      e && C && j.alternate === null && t(c, C), a = i(j, a, N), x === null ? S = j : x.sibling = j, x = j, C = H;
    }
    if (N === f.length) return n(c, C), U && kt(c, N), S;
    if (C === null) {
      for (; N < f.length; N++) C = m(c, f[N], v), C !== null && (a = i(C, a, N), x === null ? S = C : x.sibling = C, x = C);
      return U && kt(c, N), S;
    }
    for (C = r(c, C); N < f.length; N++) H = g(C, c, N, f[N], v), H !== null && (e && H.alternate !== null && C.delete(H.key === null ? N : H.key), a = i(H, a, N), x === null ? S = H : x.sibling = H, x = H);
    return e && C.forEach(function(Pe) {
      return t(c, Pe);
    }), U && kt(c, N), S;
  }
  function w(c, a, f, v) {
    var S = dn(f);
    if (typeof S != "function") throw Error(y(150));
    if (f = S.call(f), f == null) throw Error(y(151));
    for (var x = S = null, C = a, N = a = 0, H = null, j = f.next(); C !== null && !j.done; N++, j = f.next()) {
      C.index > N ? (H = C, C = null) : H = C.sibling;
      var Pe = p(c, C, j.value, v);
      if (Pe === null) {
        C === null && (C = H);
        break;
      }
      e && C && Pe.alternate === null && t(c, C), a = i(Pe, a, N), x === null ? S = Pe : x.sibling = Pe, x = Pe, C = H;
    }
    if (j.done) return n(c, C), U && kt(c, N), S;
    if (C === null) {
      for (; !j.done; N++, j = f.next()) j = m(c, j.value, v), j !== null && (a = i(j, a, N), x === null ? S = j : x.sibling = j, x = j);
      return U && kt(c, N), S;
    }
    for (C = r(c, C); !j.done; N++, j = f.next()) j = g(C, c, N, j.value, v), j !== null && (e && j.alternate !== null && C.delete(j.key === null ? N : j.key), a = i(j, a, N), x === null ? S = j : x.sibling = j, x = j);
    return e && C.forEach(function(cn) {
      return t(c, cn);
    }), U && kt(c, N), S;
  }
  function P(c, a, f, v) {
    if (typeof f == "object" && f !== null && f.type === It && f.key === null && (f = f.props.children), typeof f == "object" && f !== null) {
      switch (f.$$typeof) {
        case ur:
          e: {
            for (var S = f.key, x = a; x !== null; ) {
              if (x.key === S) {
                if (S = f.type, S === It) {
                  if (x.tag === 7) {
                    n(c, x.sibling), a = l(x, f.props.children), a.return = c, c = a;
                    break e;
                  }
                } else if (x.elementType === S || typeof S == "object" && S !== null && S.$$typeof === be && _o(S) === x.type) {
                  n(c, x.sibling), a = l(x, f.props), a.ref = yn(c, x, f), a.return = c, c = a;
                  break e;
                }
                n(c, x);
                break;
              } else t(c, x);
              x = x.sibling;
            }
            f.type === It ? (a = Nt(f.props.children, c.mode, v, f.key), a.return = c, c = a) : (v = Mr(f.type, f.key, f.props, null, c.mode, v), v.ref = yn(c, a, f), v.return = c, c = v);
          }
          return u(c);
        case Dt:
          e: {
            for (x = f.key; a !== null; ) {
              if (a.key === x) if (a.tag === 4 && a.stateNode.containerInfo === f.containerInfo && a.stateNode.implementation === f.implementation) {
                n(c, a.sibling), a = l(a, f.children || []), a.return = c, c = a;
                break e;
              } else {
                n(c, a);
                break;
              }
              else t(c, a);
              a = a.sibling;
            }
            a = Zl(f, c.mode, v), a.return = c, c = a;
          }
          return u(c);
        case be:
          return x = f._init, P(c, a, x(f._payload), v);
      }
      if (Sn(f)) return k(c, a, f, v);
      if (dn(f)) return w(c, a, f, v);
      yr(c, f);
    }
    return typeof f == "string" && f !== "" || typeof f == "number" ? (f = "" + f, a !== null && a.tag === 6 ? (n(c, a.sibling), a = l(a, f), a.return = c, c = a) : (n(c, a), a = Xl(f, c.mode, v), a.return = c, c = a), u(c)) : n(c, a);
  }
  return P;
}
var nn = ca(true), fa = ca(false), Yr = vt(null), Gr = null, Wt = null, mu = null;
function hu() {
  mu = Wt = Gr = null;
}
function vu(e) {
  var t = Yr.current;
  F(Yr), e._currentValue = t;
}
function Pi(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
    e = e.return;
  }
}
function Jt(e, t) {
  Gr = e, mu = Wt = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (fe = true), e.firstContext = null);
}
function Ne(e) {
  var t = e._currentValue;
  if (mu !== e) if (e = { context: e, memoizedValue: t, next: null }, Wt === null) {
    if (Gr === null) throw Error(y(308));
    Wt = e, Gr.dependencies = { lanes: 0, firstContext: e };
  } else Wt = Wt.next = e;
  return t;
}
var xt = null;
function yu(e) {
  xt === null ? xt = [e] : xt.push(e);
}
function da(e, t, n, r) {
  var l = t.interleaved;
  return l === null ? (n.next = n, yu(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Xe(e, r);
}
function Xe(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var et = false;
function gu(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function pa(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function Ke(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function at(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (r = r.shared, M & 2) {
    var l = r.pending;
    return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, Xe(e, n);
  }
  return l = r.interleaved, l === null ? (t.next = t, yu(r)) : (t.next = l.next, l.next = t), r.interleaved = t, Xe(e, n);
}
function zr(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, ru(e, n);
  }
}
function Co(e, t) {
  var n = e.updateQueue, r = e.alternate;
  if (r !== null && (r = r.updateQueue, n === r)) {
    var l = null, i = null;
    if (n = n.firstBaseUpdate, n !== null) {
      do {
        var u = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
        i === null ? l = i = u : i = i.next = u, n = n.next;
      } while (n !== null);
      i === null ? l = i = t : i = i.next = t;
    } else l = i = t;
    n = { baseState: r.baseState, firstBaseUpdate: l, lastBaseUpdate: i, shared: r.shared, effects: r.effects }, e.updateQueue = n;
    return;
  }
  e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
}
function Xr(e, t, n, r) {
  var l = e.updateQueue;
  et = false;
  var i = l.firstBaseUpdate, u = l.lastBaseUpdate, o = l.shared.pending;
  if (o !== null) {
    l.shared.pending = null;
    var s = o, d = s.next;
    s.next = null, u === null ? i = d : u.next = d, u = s;
    var h = e.alternate;
    h !== null && (h = h.updateQueue, o = h.lastBaseUpdate, o !== u && (o === null ? h.firstBaseUpdate = d : o.next = d, h.lastBaseUpdate = s));
  }
  if (i !== null) {
    var m = l.baseState;
    u = 0, h = d = s = null, o = i;
    do {
      var p = o.lane, g = o.eventTime;
      if ((r & p) === p) {
        h !== null && (h = h.next = { eventTime: g, lane: 0, tag: o.tag, payload: o.payload, callback: o.callback, next: null });
        e: {
          var k = e, w = o;
          switch (p = t, g = n, w.tag) {
            case 1:
              if (k = w.payload, typeof k == "function") {
                m = k.call(g, m, p);
                break e;
              }
              m = k;
              break e;
            case 3:
              k.flags = k.flags & -65537 | 128;
            case 0:
              if (k = w.payload, p = typeof k == "function" ? k.call(g, m, p) : k, p == null) break e;
              m = B({}, m, p);
              break e;
            case 2:
              et = true;
          }
        }
        o.callback !== null && o.lane !== 0 && (e.flags |= 64, p = l.effects, p === null ? l.effects = [o] : p.push(o));
      } else g = { eventTime: g, lane: p, tag: o.tag, payload: o.payload, callback: o.callback, next: null }, h === null ? (d = h = g, s = m) : h = h.next = g, u |= p;
      if (o = o.next, o === null) {
        if (o = l.shared.pending, o === null) break;
        p = o, o = p.next, p.next = null, l.lastBaseUpdate = p, l.shared.pending = null;
      }
    } while (true);
    if (h === null && (s = m), l.baseState = s, l.firstBaseUpdate = d, l.lastBaseUpdate = h, t = l.shared.interleaved, t !== null) {
      l = t;
      do
        u |= l.lane, l = l.next;
      while (l !== t);
    } else i === null && (l.shared.lanes = 0);
    Lt |= u, e.lanes = u, e.memoizedState = m;
  }
}
function No(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var r = e[t], l = r.callback;
    if (l !== null) {
      if (r.callback = null, r = n, typeof l != "function") throw Error(y(191, l));
      l.call(r);
    }
  }
}
var nr = {}, Be = vt(nr), Kn = vt(nr), Yn = vt(nr);
function _t(e) {
  if (e === nr) throw Error(y(174));
  return e;
}
function wu(e, t) {
  switch (D(Yn, t), D(Kn, e), D(Be, nr), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : si(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = si(t, e);
  }
  F(Be), D(Be, t);
}
function rn() {
  F(Be), F(Kn), F(Yn);
}
function ma(e) {
  _t(Yn.current);
  var t = _t(Be.current), n = si(t, e.type);
  t !== n && (D(Kn, e), D(Be, n));
}
function ku(e) {
  Kn.current === e && (F(Be), F(Kn));
}
var A = vt(0);
function Zr(e) {
  for (var t = e; t !== null; ) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128) return t;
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
var Hl = [];
function Su() {
  for (var e = 0; e < Hl.length; e++) Hl[e]._workInProgressVersionPrimary = null;
  Hl.length = 0;
}
var Pr = Je.ReactCurrentDispatcher, Wl = Je.ReactCurrentBatchConfig, Tt = 0, $ = null, G = null, J = null, Jr = false, Ln = false, Gn = 0, ud = 0;
function ne() {
  throw Error(y(321));
}
function Eu(e, t) {
  if (t === null) return false;
  for (var n = 0; n < t.length && n < e.length; n++) if (!De(e[n], t[n])) return false;
  return true;
}
function xu(e, t, n, r, l, i) {
  if (Tt = i, $ = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, Pr.current = e === null || e.memoizedState === null ? cd : fd, e = n(r, l), Ln) {
    i = 0;
    do {
      if (Ln = false, Gn = 0, 25 <= i) throw Error(y(301));
      i += 1, J = G = null, t.updateQueue = null, Pr.current = dd, e = n(r, l);
    } while (Ln);
  }
  if (Pr.current = qr, t = G !== null && G.next !== null, Tt = 0, J = G = $ = null, Jr = false, t) throw Error(y(300));
  return e;
}
function _u() {
  var e = Gn !== 0;
  return Gn = 0, e;
}
function Fe() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return J === null ? $.memoizedState = J = e : J = J.next = e, J;
}
function ze() {
  if (G === null) {
    var e = $.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = G.next;
  var t = J === null ? $.memoizedState : J.next;
  if (t !== null) J = t, G = e;
  else {
    if (e === null) throw Error(y(310));
    G = e, e = { memoizedState: G.memoizedState, baseState: G.baseState, baseQueue: G.baseQueue, queue: G.queue, next: null }, J === null ? $.memoizedState = J = e : J = J.next = e;
  }
  return J;
}
function Xn(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Ql(e) {
  var t = ze(), n = t.queue;
  if (n === null) throw Error(y(311));
  n.lastRenderedReducer = e;
  var r = G, l = r.baseQueue, i = n.pending;
  if (i !== null) {
    if (l !== null) {
      var u = l.next;
      l.next = i.next, i.next = u;
    }
    r.baseQueue = l = i, n.pending = null;
  }
  if (l !== null) {
    i = l.next, r = r.baseState;
    var o = u = null, s = null, d = i;
    do {
      var h = d.lane;
      if ((Tt & h) === h) s !== null && (s = s.next = { lane: 0, action: d.action, hasEagerState: d.hasEagerState, eagerState: d.eagerState, next: null }), r = d.hasEagerState ? d.eagerState : e(r, d.action);
      else {
        var m = { lane: h, action: d.action, hasEagerState: d.hasEagerState, eagerState: d.eagerState, next: null };
        s === null ? (o = s = m, u = r) : s = s.next = m, $.lanes |= h, Lt |= h;
      }
      d = d.next;
    } while (d !== null && d !== i);
    s === null ? u = r : s.next = o, De(r, t.memoizedState) || (fe = true), t.memoizedState = r, t.baseState = u, t.baseQueue = s, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    l = e;
    do
      i = l.lane, $.lanes |= i, Lt |= i, l = l.next;
    while (l !== e);
  } else l === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function Kl(e) {
  var t = ze(), n = t.queue;
  if (n === null) throw Error(y(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch, l = n.pending, i = t.memoizedState;
  if (l !== null) {
    n.pending = null;
    var u = l = l.next;
    do
      i = e(i, u.action), u = u.next;
    while (u !== l);
    De(i, t.memoizedState) || (fe = true), t.memoizedState = i, t.baseQueue === null && (t.baseState = i), n.lastRenderedState = i;
  }
  return [i, r];
}
function ha() {
}
function va(e, t) {
  var n = $, r = ze(), l = t(), i = !De(r.memoizedState, l);
  if (i && (r.memoizedState = l, fe = true), r = r.queue, Cu(wa.bind(null, n, r, e), [e]), r.getSnapshot !== t || i || J !== null && J.memoizedState.tag & 1) {
    if (n.flags |= 2048, Zn(9, ga.bind(null, n, r, l, t), void 0, null), q === null) throw Error(y(349));
    Tt & 30 || ya(n, t, l);
  }
  return l;
}
function ya(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = $.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, $.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function ga(e, t, n, r) {
  t.value = n, t.getSnapshot = r, ka(t) && Sa(e);
}
function wa(e, t, n) {
  return n(function() {
    ka(t) && Sa(e);
  });
}
function ka(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !De(e, n);
  } catch {
    return true;
  }
}
function Sa(e) {
  var t = Xe(e, 1);
  t !== null && Oe(t, e, 1, -1);
}
function zo(e) {
  var t = Fe();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Xn, lastRenderedState: e }, t.queue = e, e = e.dispatch = ad.bind(null, $, e), [t.memoizedState, e];
}
function Zn(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = $.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, $.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function Ea() {
  return ze().memoizedState;
}
function Tr(e, t, n, r) {
  var l = Fe();
  $.flags |= e, l.memoizedState = Zn(1 | t, n, void 0, r === void 0 ? null : r);
}
function pl(e, t, n, r) {
  var l = ze();
  r = r === void 0 ? null : r;
  var i = void 0;
  if (G !== null) {
    var u = G.memoizedState;
    if (i = u.destroy, r !== null && Eu(r, u.deps)) {
      l.memoizedState = Zn(t, n, i, r);
      return;
    }
  }
  $.flags |= e, l.memoizedState = Zn(1 | t, n, i, r);
}
function Po(e, t) {
  return Tr(8390656, 8, e, t);
}
function Cu(e, t) {
  return pl(2048, 8, e, t);
}
function xa(e, t) {
  return pl(4, 2, e, t);
}
function _a(e, t) {
  return pl(4, 4, e, t);
}
function Ca(e, t) {
  if (typeof t == "function") return e = e(), t(e), function() {
    t(null);
  };
  if (t != null) return e = e(), t.current = e, function() {
    t.current = null;
  };
}
function Na(e, t, n) {
  return n = n != null ? n.concat([e]) : null, pl(4, 4, Ca.bind(null, t, e), n);
}
function Nu() {
}
function za(e, t) {
  var n = ze();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Eu(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function Pa(e, t) {
  var n = ze();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Eu(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function Ta(e, t, n) {
  return Tt & 21 ? (De(n, t) || (n = Os(), $.lanes |= n, Lt |= n, e.baseState = true), t) : (e.baseState && (e.baseState = false, fe = true), e.memoizedState = n);
}
function od(e, t) {
  var n = O;
  O = n !== 0 && 4 > n ? n : 4, e(true);
  var r = Wl.transition;
  Wl.transition = {};
  try {
    e(false), t();
  } finally {
    O = n, Wl.transition = r;
  }
}
function La() {
  return ze().memoizedState;
}
function sd(e, t, n) {
  var r = ft(e);
  if (n = { lane: r, action: n, hasEagerState: false, eagerState: null, next: null }, Ra(e)) ja(t, n);
  else if (n = da(e, t, n, r), n !== null) {
    var l = oe();
    Oe(n, e, r, l), Ma(n, t, r);
  }
}
function ad(e, t, n) {
  var r = ft(e), l = { lane: r, action: n, hasEagerState: false, eagerState: null, next: null };
  if (Ra(e)) ja(t, l);
  else {
    var i = e.alternate;
    if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer, i !== null)) try {
      var u = t.lastRenderedState, o = i(u, n);
      if (l.hasEagerState = true, l.eagerState = o, De(o, u)) {
        var s = t.interleaved;
        s === null ? (l.next = l, yu(t)) : (l.next = s.next, s.next = l), t.interleaved = l;
        return;
      }
    } catch {
    } finally {
    }
    n = da(e, t, l, r), n !== null && (l = oe(), Oe(n, e, r, l), Ma(n, t, r));
  }
}
function Ra(e) {
  var t = e.alternate;
  return e === $ || t !== null && t === $;
}
function ja(e, t) {
  Ln = Jr = true;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function Ma(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, ru(e, n);
  }
}
var qr = { readContext: Ne, useCallback: ne, useContext: ne, useEffect: ne, useImperativeHandle: ne, useInsertionEffect: ne, useLayoutEffect: ne, useMemo: ne, useReducer: ne, useRef: ne, useState: ne, useDebugValue: ne, useDeferredValue: ne, useTransition: ne, useMutableSource: ne, useSyncExternalStore: ne, useId: ne, unstable_isNewReconciler: false }, cd = { readContext: Ne, useCallback: function(e, t) {
  return Fe().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: Ne, useEffect: Po, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, Tr(4194308, 4, Ca.bind(null, t, e), n);
}, useLayoutEffect: function(e, t) {
  return Tr(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return Tr(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = Fe();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = Fe();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = sd.bind(null, $, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = Fe();
  return e = { current: e }, t.memoizedState = e;
}, useState: zo, useDebugValue: Nu, useDeferredValue: function(e) {
  return Fe().memoizedState = e;
}, useTransition: function() {
  var e = zo(false), t = e[0];
  return e = od.bind(null, e[1]), Fe().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = $, l = Fe();
  if (U) {
    if (n === void 0) throw Error(y(407));
    n = n();
  } else {
    if (n = t(), q === null) throw Error(y(349));
    Tt & 30 || ya(r, t, n);
  }
  l.memoizedState = n;
  var i = { value: n, getSnapshot: t };
  return l.queue = i, Po(wa.bind(null, r, i, e), [e]), r.flags |= 2048, Zn(9, ga.bind(null, r, i, n, t), void 0, null), n;
}, useId: function() {
  var e = Fe(), t = q.identifierPrefix;
  if (U) {
    var n = Qe, r = We;
    n = (r & ~(1 << 32 - Me(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Gn++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = ud++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: false }, fd = { readContext: Ne, useCallback: za, useContext: Ne, useEffect: Cu, useImperativeHandle: Na, useInsertionEffect: xa, useLayoutEffect: _a, useMemo: Pa, useReducer: Ql, useRef: Ea, useState: function() {
  return Ql(Xn);
}, useDebugValue: Nu, useDeferredValue: function(e) {
  var t = ze();
  return Ta(t, G.memoizedState, e);
}, useTransition: function() {
  var e = Ql(Xn)[0], t = ze().memoizedState;
  return [e, t];
}, useMutableSource: ha, useSyncExternalStore: va, useId: La, unstable_isNewReconciler: false }, dd = { readContext: Ne, useCallback: za, useContext: Ne, useEffect: Cu, useImperativeHandle: Na, useInsertionEffect: xa, useLayoutEffect: _a, useMemo: Pa, useReducer: Kl, useRef: Ea, useState: function() {
  return Kl(Xn);
}, useDebugValue: Nu, useDeferredValue: function(e) {
  var t = ze();
  return G === null ? t.memoizedState = e : Ta(t, G.memoizedState, e);
}, useTransition: function() {
  var e = Kl(Xn)[0], t = ze().memoizedState;
  return [e, t];
}, useMutableSource: ha, useSyncExternalStore: va, useId: La, unstable_isNewReconciler: false };
function Le(e, t) {
  if (e && e.defaultProps) {
    t = B({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function Ti(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : B({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var ml = { isMounted: function(e) {
  return (e = e._reactInternals) ? Mt(e) === e : false;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = oe(), l = ft(e), i = Ke(r, l);
  i.payload = t, n != null && (i.callback = n), t = at(e, i, l), t !== null && (Oe(t, e, l, r), zr(t, e, l));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = oe(), l = ft(e), i = Ke(r, l);
  i.tag = 1, i.payload = t, n != null && (i.callback = n), t = at(e, i, l), t !== null && (Oe(t, e, l, r), zr(t, e, l));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = oe(), r = ft(e), l = Ke(n, r);
  l.tag = 2, t != null && (l.callback = t), t = at(e, l, r), t !== null && (Oe(t, e, r, n), zr(t, e, r));
} };
function To(e, t, n, r, l, i, u) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, u) : t.prototype && t.prototype.isPureReactComponent ? !Vn(n, r) || !Vn(l, i) : true;
}
function Oa(e, t, n) {
  var r = false, l = mt, i = t.contextType;
  return typeof i == "object" && i !== null ? i = Ne(i) : (l = pe(t) ? zt : ie.current, r = t.contextTypes, i = (r = r != null) ? en(e, l) : mt), t = new t(n, i), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = ml, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = i), t;
}
function Lo(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && ml.enqueueReplaceState(t, t.state, null);
}
function Li(e, t, n, r) {
  var l = e.stateNode;
  l.props = n, l.state = e.memoizedState, l.refs = {}, gu(e);
  var i = t.contextType;
  typeof i == "object" && i !== null ? l.context = Ne(i) : (i = pe(t) ? zt : ie.current, l.context = en(e, i)), l.state = e.memoizedState, i = t.getDerivedStateFromProps, typeof i == "function" && (Ti(e, t, i, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && ml.enqueueReplaceState(l, l.state, null), Xr(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
}
function ln(e, t) {
  try {
    var n = "", r = t;
    do
      n += Ac(r), r = r.return;
    while (r);
    var l = n;
  } catch (i) {
    l = `
Error generating stack: ` + i.message + `
` + i.stack;
  }
  return { value: e, source: t, stack: l, digest: null };
}
function Yl(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function Ri(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function() {
      throw n;
    });
  }
}
var pd = typeof WeakMap == "function" ? WeakMap : Map;
function Da(e, t, n) {
  n = Ke(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    el || (el = true, Bi = r), Ri(e, t);
  }, n;
}
function Ia(e, t, n) {
  n = Ke(-1, n), n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var l = t.value;
    n.payload = function() {
      return r(l);
    }, n.callback = function() {
      Ri(e, t);
    };
  }
  var i = e.stateNode;
  return i !== null && typeof i.componentDidCatch == "function" && (n.callback = function() {
    Ri(e, t), typeof r != "function" && (ct === null ? ct = /* @__PURE__ */ new Set([this]) : ct.add(this));
    var u = t.stack;
    this.componentDidCatch(t.value, { componentStack: u !== null ? u : "" });
  }), n;
}
function Ro(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new pd();
    var l = /* @__PURE__ */ new Set();
    r.set(t, l);
  } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
  l.has(n) || (l.add(n), e = zd.bind(null, e, t, n), t.then(e, e));
}
function jo(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : true), t) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function Mo(e, t, n, r, l) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = l, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Ke(-1, 1), t.tag = 2, at(n, t, 1))), n.lanes |= 1), e);
}
var md = Je.ReactCurrentOwner, fe = false;
function ue(e, t, n, r) {
  t.child = e === null ? fa(t, null, n, r) : nn(t, e.child, n, r);
}
function Oo(e, t, n, r, l) {
  n = n.render;
  var i = t.ref;
  return Jt(t, l), r = xu(e, t, n, r, i, l), n = _u(), e !== null && !fe ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Ze(e, t, l)) : (U && n && fu(t), t.flags |= 1, ue(e, t, r, l), t.child);
}
function Do(e, t, n, r, l) {
  if (e === null) {
    var i = n.type;
    return typeof i == "function" && !Ou(i) && i.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = i, Fa(e, t, i, r, l)) : (e = Mr(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (i = e.child, !(e.lanes & l)) {
    var u = i.memoizedProps;
    if (n = n.compare, n = n !== null ? n : Vn, n(u, r) && e.ref === t.ref) return Ze(e, t, l);
  }
  return t.flags |= 1, e = dt(i, r), e.ref = t.ref, e.return = t, t.child = e;
}
function Fa(e, t, n, r, l) {
  if (e !== null) {
    var i = e.memoizedProps;
    if (Vn(i, r) && e.ref === t.ref) if (fe = false, t.pendingProps = r = i, (e.lanes & l) !== 0) e.flags & 131072 && (fe = true);
    else return t.lanes = e.lanes, Ze(e, t, l);
  }
  return ji(e, t, n, r, l);
}
function Ua(e, t, n) {
  var r = t.pendingProps, l = r.children, i = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, D(Kt, he), he |= n;
  else {
    if (!(n & 1073741824)) return e = i !== null ? i.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, D(Kt, he), he |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = i !== null ? i.baseLanes : n, D(Kt, he), he |= r;
  }
  else i !== null ? (r = i.baseLanes | n, t.memoizedState = null) : r = n, D(Kt, he), he |= r;
  return ue(e, t, l, n), t.child;
}
function Aa(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function ji(e, t, n, r, l) {
  var i = pe(n) ? zt : ie.current;
  return i = en(t, i), Jt(t, l), n = xu(e, t, n, r, i, l), r = _u(), e !== null && !fe ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Ze(e, t, l)) : (U && r && fu(t), t.flags |= 1, ue(e, t, n, l), t.child);
}
function Io(e, t, n, r, l) {
  if (pe(n)) {
    var i = true;
    Wr(t);
  } else i = false;
  if (Jt(t, l), t.stateNode === null) Lr(e, t), Oa(t, n, r), Li(t, n, r, l), r = true;
  else if (e === null) {
    var u = t.stateNode, o = t.memoizedProps;
    u.props = o;
    var s = u.context, d = n.contextType;
    typeof d == "object" && d !== null ? d = Ne(d) : (d = pe(n) ? zt : ie.current, d = en(t, d));
    var h = n.getDerivedStateFromProps, m = typeof h == "function" || typeof u.getSnapshotBeforeUpdate == "function";
    m || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (o !== r || s !== d) && Lo(t, u, r, d), et = false;
    var p = t.memoizedState;
    u.state = p, Xr(t, r, u, l), s = t.memoizedState, o !== r || p !== s || de.current || et ? (typeof h == "function" && (Ti(t, n, h, r), s = t.memoizedState), (o = et || To(t, n, o, r, p, s, d)) ? (m || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = s), u.props = r, u.state = s, u.context = d, r = o) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), r = false);
  } else {
    u = t.stateNode, pa(e, t), o = t.memoizedProps, d = t.type === t.elementType ? o : Le(t.type, o), u.props = d, m = t.pendingProps, p = u.context, s = n.contextType, typeof s == "object" && s !== null ? s = Ne(s) : (s = pe(n) ? zt : ie.current, s = en(t, s));
    var g = n.getDerivedStateFromProps;
    (h = typeof g == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (o !== m || p !== s) && Lo(t, u, r, s), et = false, p = t.memoizedState, u.state = p, Xr(t, r, u, l);
    var k = t.memoizedState;
    o !== m || p !== k || de.current || et ? (typeof g == "function" && (Ti(t, n, g, r), k = t.memoizedState), (d = et || To(t, n, d, r, p, k, s) || false) ? (h || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(r, k, s), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(r, k, s)), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = k), u.props = r, u.state = k, u.context = s, r = d) : (typeof u.componentDidUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && p === e.memoizedState || (t.flags |= 1024), r = false);
  }
  return Mi(e, t, n, r, i, l);
}
function Mi(e, t, n, r, l, i) {
  Aa(e, t);
  var u = (t.flags & 128) !== 0;
  if (!r && !u) return l && So(t, n, false), Ze(e, t, i);
  r = t.stateNode, md.current = t;
  var o = u && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && u ? (t.child = nn(t, e.child, null, i), t.child = nn(t, null, o, i)) : ue(e, t, o, i), t.memoizedState = r.state, l && So(t, n, true), t.child;
}
function $a(e) {
  var t = e.stateNode;
  t.pendingContext ? ko(e, t.pendingContext, t.pendingContext !== t.context) : t.context && ko(e, t.context, false), wu(e, t.containerInfo);
}
function Fo(e, t, n, r, l) {
  return tn(), pu(l), t.flags |= 256, ue(e, t, n, r), t.child;
}
var Oi = { dehydrated: null, treeContext: null, retryLane: 0 };
function Di(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function Ba(e, t, n) {
  var r = t.pendingProps, l = A.current, i = false, u = (t.flags & 128) !== 0, o;
  if ((o = u) || (o = e !== null && e.memoizedState === null ? false : (l & 2) !== 0), o ? (i = true, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), D(A, l & 1), e === null) return zi(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (u = r.children, e = r.fallback, i ? (r = t.mode, i = t.child, u = { mode: "hidden", children: u }, !(r & 1) && i !== null ? (i.childLanes = 0, i.pendingProps = u) : i = yl(u, r, 0, null), e = Nt(e, r, n, null), i.return = t, e.return = t, i.sibling = e, t.child = i, t.child.memoizedState = Di(n), t.memoizedState = Oi, e) : zu(t, u));
  if (l = e.memoizedState, l !== null && (o = l.dehydrated, o !== null)) return hd(e, t, u, r, o, l, n);
  if (i) {
    i = r.fallback, u = t.mode, l = e.child, o = l.sibling;
    var s = { mode: "hidden", children: r.children };
    return !(u & 1) && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = s, t.deletions = null) : (r = dt(l, s), r.subtreeFlags = l.subtreeFlags & 14680064), o !== null ? i = dt(o, i) : (i = Nt(i, u, n, null), i.flags |= 2), i.return = t, r.return = t, r.sibling = i, t.child = r, r = i, i = t.child, u = e.child.memoizedState, u = u === null ? Di(n) : { baseLanes: u.baseLanes | n, cachePool: null, transitions: u.transitions }, i.memoizedState = u, i.childLanes = e.childLanes & ~n, t.memoizedState = Oi, r;
  }
  return i = e.child, e = i.sibling, r = dt(i, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function zu(e, t) {
  return t = yl({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function gr(e, t, n, r) {
  return r !== null && pu(r), nn(t, e.child, null, n), e = zu(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function hd(e, t, n, r, l, i, u) {
  if (n) return t.flags & 256 ? (t.flags &= -257, r = Yl(Error(y(422))), gr(e, t, u, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (i = r.fallback, l = t.mode, r = yl({ mode: "visible", children: r.children }, l, 0, null), i = Nt(i, l, u, null), i.flags |= 2, r.return = t, i.return = t, r.sibling = i, t.child = r, t.mode & 1 && nn(t, e.child, null, u), t.child.memoizedState = Di(u), t.memoizedState = Oi, i);
  if (!(t.mode & 1)) return gr(e, t, u, null);
  if (l.data === "$!") {
    if (r = l.nextSibling && l.nextSibling.dataset, r) var o = r.dgst;
    return r = o, i = Error(y(419)), r = Yl(i, r, void 0), gr(e, t, u, r);
  }
  if (o = (u & e.childLanes) !== 0, fe || o) {
    if (r = q, r !== null) {
      switch (u & -u) {
        case 4:
          l = 2;
          break;
        case 16:
          l = 8;
          break;
        case 64:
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
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          l = 32;
          break;
        case 536870912:
          l = 268435456;
          break;
        default:
          l = 0;
      }
      l = l & (r.suspendedLanes | u) ? 0 : l, l !== 0 && l !== i.retryLane && (i.retryLane = l, Xe(e, l), Oe(r, e, l, -1));
    }
    return Mu(), r = Yl(Error(y(421))), gr(e, t, u, r);
  }
  return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Pd.bind(null, e), l._reactRetry = t, null) : (e = i.treeContext, ve = st(l.nextSibling), ye = t, U = true, je = null, e !== null && (Se[Ee++] = We, Se[Ee++] = Qe, Se[Ee++] = Pt, We = e.id, Qe = e.overflow, Pt = t), t = zu(t, r.children), t.flags |= 4096, t);
}
function Uo(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), Pi(e.return, t, n);
}
function Gl(e, t, n, r, l) {
  var i = e.memoizedState;
  i === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (i.isBackwards = t, i.rendering = null, i.renderingStartTime = 0, i.last = r, i.tail = n, i.tailMode = l);
}
function Va(e, t, n) {
  var r = t.pendingProps, l = r.revealOrder, i = r.tail;
  if (ue(e, t, r.children, n), r = A.current, r & 2) r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && Uo(e, n, t);
      else if (e.tag === 19) Uo(e, n, t);
      else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break e;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) break e;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    r &= 1;
  }
  if (D(A, r), !(t.mode & 1)) t.memoizedState = null;
  else switch (l) {
    case "forwards":
      for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && Zr(e) === null && (l = n), n = n.sibling;
      n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), Gl(t, false, l, n, i);
      break;
    case "backwards":
      for (n = null, l = t.child, t.child = null; l !== null; ) {
        if (e = l.alternate, e !== null && Zr(e) === null) {
          t.child = l;
          break;
        }
        e = l.sibling, l.sibling = n, n = l, l = e;
      }
      Gl(t, true, n, null, i);
      break;
    case "together":
      Gl(t, false, null, null, void 0);
      break;
    default:
      t.memoizedState = null;
  }
  return t.child;
}
function Lr(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function Ze(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), Lt |= t.lanes, !(n & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(y(153));
  if (t.child !== null) {
    for (e = t.child, n = dt(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = dt(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function vd(e, t, n) {
  switch (t.tag) {
    case 3:
      $a(t), tn();
      break;
    case 5:
      ma(t);
      break;
    case 1:
      pe(t.type) && Wr(t);
      break;
    case 4:
      wu(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, l = t.memoizedProps.value;
      D(Yr, r._currentValue), r._currentValue = l;
      break;
    case 13:
      if (r = t.memoizedState, r !== null) return r.dehydrated !== null ? (D(A, A.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? Ba(e, t, n) : (D(A, A.current & 1), e = Ze(e, t, n), e !== null ? e.sibling : null);
      D(A, A.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r) return Va(e, t, n);
        t.flags |= 128;
      }
      if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), D(A, A.current), r) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, Ua(e, t, n);
  }
  return Ze(e, t, n);
}
var Ha, Ii, Wa, Qa;
Ha = function(e, t) {
  for (var n = t.child; n !== null; ) {
    if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
    else if (n.tag !== 4 && n.child !== null) {
      n.child.return = n, n = n.child;
      continue;
    }
    if (n === t) break;
    for (; n.sibling === null; ) {
      if (n.return === null || n.return === t) return;
      n = n.return;
    }
    n.sibling.return = n.return, n = n.sibling;
  }
};
Ii = function() {
};
Wa = function(e, t, n, r) {
  var l = e.memoizedProps;
  if (l !== r) {
    e = t.stateNode, _t(Be.current);
    var i = null;
    switch (n) {
      case "input":
        l = li(e, l), r = li(e, r), i = [];
        break;
      case "select":
        l = B({}, l, { value: void 0 }), r = B({}, r, { value: void 0 }), i = [];
        break;
      case "textarea":
        l = oi(e, l), r = oi(e, r), i = [];
        break;
      default:
        typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Vr);
    }
    ai(n, r);
    var u;
    n = null;
    for (d in l) if (!r.hasOwnProperty(d) && l.hasOwnProperty(d) && l[d] != null) if (d === "style") {
      var o = l[d];
      for (u in o) o.hasOwnProperty(u) && (n || (n = {}), n[u] = "");
    } else d !== "dangerouslySetInnerHTML" && d !== "children" && d !== "suppressContentEditableWarning" && d !== "suppressHydrationWarning" && d !== "autoFocus" && (Dn.hasOwnProperty(d) ? i || (i = []) : (i = i || []).push(d, null));
    for (d in r) {
      var s = r[d];
      if (o = l == null ? void 0 : l[d], r.hasOwnProperty(d) && s !== o && (s != null || o != null)) if (d === "style") if (o) {
        for (u in o) !o.hasOwnProperty(u) || s && s.hasOwnProperty(u) || (n || (n = {}), n[u] = "");
        for (u in s) s.hasOwnProperty(u) && o[u] !== s[u] && (n || (n = {}), n[u] = s[u]);
      } else n || (i || (i = []), i.push(d, n)), n = s;
      else d === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, o = o ? o.__html : void 0, s != null && o !== s && (i = i || []).push(d, s)) : d === "children" ? typeof s != "string" && typeof s != "number" || (i = i || []).push(d, "" + s) : d !== "suppressContentEditableWarning" && d !== "suppressHydrationWarning" && (Dn.hasOwnProperty(d) ? (s != null && d === "onScroll" && I("scroll", e), i || o === s || (i = [])) : (i = i || []).push(d, s));
    }
    n && (i = i || []).push("style", n);
    var d = i;
    (t.updateQueue = d) && (t.flags |= 4);
  }
};
Qa = function(e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function gn(e, t) {
  if (!U) switch (e.tailMode) {
    case "hidden":
      t = e.tail;
      for (var n = null; t !== null; ) t.alternate !== null && (n = t), t = t.sibling;
      n === null ? e.tail = null : n.sibling = null;
      break;
    case "collapsed":
      n = e.tail;
      for (var r = null; n !== null; ) n.alternate !== null && (r = n), n = n.sibling;
      r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
  }
}
function re(e) {
  var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
  if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
  else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
  return e.subtreeFlags |= r, e.childLanes = n, t;
}
function yd(e, t, n) {
  var r = t.pendingProps;
  switch (du(t), t.tag) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return re(t), null;
    case 1:
      return pe(t.type) && Hr(), re(t), null;
    case 3:
      return r = t.stateNode, rn(), F(de), F(ie), Su(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (vr(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, je !== null && (Wi(je), je = null))), Ii(e, t), re(t), null;
    case 5:
      ku(t);
      var l = _t(Yn.current);
      if (n = t.type, e !== null && t.stateNode != null) Wa(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(y(166));
          return re(t), null;
        }
        if (e = _t(Be.current), vr(t)) {
          r = t.stateNode, n = t.type;
          var i = t.memoizedProps;
          switch (r[Ae] = t, r[Qn] = i, e = (t.mode & 1) !== 0, n) {
            case "dialog":
              I("cancel", r), I("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              I("load", r);
              break;
            case "video":
            case "audio":
              for (l = 0; l < xn.length; l++) I(xn[l], r);
              break;
            case "source":
              I("error", r);
              break;
            case "img":
            case "image":
            case "link":
              I("error", r), I("load", r);
              break;
            case "details":
              I("toggle", r);
              break;
            case "input":
              Ku(r, i), I("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!i.multiple }, I("invalid", r);
              break;
            case "textarea":
              Gu(r, i), I("invalid", r);
          }
          ai(n, i), l = null;
          for (var u in i) if (i.hasOwnProperty(u)) {
            var o = i[u];
            u === "children" ? typeof o == "string" ? r.textContent !== o && (i.suppressHydrationWarning !== true && hr(r.textContent, o, e), l = ["children", o]) : typeof o == "number" && r.textContent !== "" + o && (i.suppressHydrationWarning !== true && hr(r.textContent, o, e), l = ["children", "" + o]) : Dn.hasOwnProperty(u) && o != null && u === "onScroll" && I("scroll", r);
          }
          switch (n) {
            case "input":
              or(r), Yu(r, i, true);
              break;
            case "textarea":
              or(r), Xu(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof i.onClick == "function" && (r.onclick = Vr);
          }
          r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          u = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = ws(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = u.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = u.createElement(n, { is: r.is }) : (e = u.createElement(n), n === "select" && (u = e, r.multiple ? u.multiple = true : r.size && (u.size = r.size))) : e = u.createElementNS(e, n), e[Ae] = t, e[Qn] = r, Ha(e, t, false, false), t.stateNode = e;
          e: {
            switch (u = ci(n, r), n) {
              case "dialog":
                I("cancel", e), I("close", e), l = r;
                break;
              case "iframe":
              case "object":
              case "embed":
                I("load", e), l = r;
                break;
              case "video":
              case "audio":
                for (l = 0; l < xn.length; l++) I(xn[l], e);
                l = r;
                break;
              case "source":
                I("error", e), l = r;
                break;
              case "img":
              case "image":
              case "link":
                I("error", e), I("load", e), l = r;
                break;
              case "details":
                I("toggle", e), l = r;
                break;
              case "input":
                Ku(e, r), l = li(e, r), I("invalid", e);
                break;
              case "option":
                l = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, l = B({}, r, { value: void 0 }), I("invalid", e);
                break;
              case "textarea":
                Gu(e, r), l = oi(e, r), I("invalid", e);
                break;
              default:
                l = r;
            }
            ai(n, l), o = l;
            for (i in o) if (o.hasOwnProperty(i)) {
              var s = o[i];
              i === "style" ? Es(e, s) : i === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, s != null && ks(e, s)) : i === "children" ? typeof s == "string" ? (n !== "textarea" || s !== "") && In(e, s) : typeof s == "number" && In(e, "" + s) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (Dn.hasOwnProperty(i) ? s != null && i === "onScroll" && I("scroll", e) : s != null && Ji(e, i, s, u));
            }
            switch (n) {
              case "input":
                or(e), Yu(e, r, false);
                break;
              case "textarea":
                or(e), Xu(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + pt(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple, i = r.value, i != null ? Yt(e, !!r.multiple, i, false) : r.defaultValue != null && Yt(e, !!r.multiple, r.defaultValue, true);
                break;
              default:
                typeof l.onClick == "function" && (e.onclick = Vr);
            }
            switch (n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break e;
              case "img":
                r = true;
                break e;
              default:
                r = false;
            }
          }
          r && (t.flags |= 4);
        }
        t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
      }
      return re(t), null;
    case 6:
      if (e && t.stateNode != null) Qa(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(y(166));
        if (n = _t(Yn.current), _t(Be.current), vr(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[Ae] = t, (i = r.nodeValue !== n) && (e = ye, e !== null)) switch (e.tag) {
            case 3:
              hr(r.nodeValue, n, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== true && hr(r.nodeValue, n, (e.mode & 1) !== 0);
          }
          i && (t.flags |= 4);
        } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[Ae] = t, t.stateNode = r;
      }
      return re(t), null;
    case 13:
      if (F(A), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (U && ve !== null && t.mode & 1 && !(t.flags & 128)) aa(), tn(), t.flags |= 98560, i = false;
        else if (i = vr(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!i) throw Error(y(318));
            if (i = t.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(y(317));
            i[Ae] = t;
          } else tn(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          re(t), i = false;
        } else je !== null && (Wi(je), je = null), i = true;
        if (!i) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || A.current & 1 ? X === 0 && (X = 3) : Mu())), t.updateQueue !== null && (t.flags |= 4), re(t), null);
    case 4:
      return rn(), Ii(e, t), e === null && Hn(t.stateNode.containerInfo), re(t), null;
    case 10:
      return vu(t.type._context), re(t), null;
    case 17:
      return pe(t.type) && Hr(), re(t), null;
    case 19:
      if (F(A), i = t.memoizedState, i === null) return re(t), null;
      if (r = (t.flags & 128) !== 0, u = i.rendering, u === null) if (r) gn(i, false);
      else {
        if (X !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null; ) {
          if (u = Zr(e), u !== null) {
            for (t.flags |= 128, gn(i, false), r = u.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) i = n, e = r, i.flags &= 14680066, u = i.alternate, u === null ? (i.childLanes = 0, i.lanes = e, i.child = null, i.subtreeFlags = 0, i.memoizedProps = null, i.memoizedState = null, i.updateQueue = null, i.dependencies = null, i.stateNode = null) : (i.childLanes = u.childLanes, i.lanes = u.lanes, i.child = u.child, i.subtreeFlags = 0, i.deletions = null, i.memoizedProps = u.memoizedProps, i.memoizedState = u.memoizedState, i.updateQueue = u.updateQueue, i.type = u.type, e = u.dependencies, i.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
            return D(A, A.current & 1 | 2), t.child;
          }
          e = e.sibling;
        }
        i.tail !== null && Q() > un && (t.flags |= 128, r = true, gn(i, false), t.lanes = 4194304);
      }
      else {
        if (!r) if (e = Zr(u), e !== null) {
          if (t.flags |= 128, r = true, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), gn(i, true), i.tail === null && i.tailMode === "hidden" && !u.alternate && !U) return re(t), null;
        } else 2 * Q() - i.renderingStartTime > un && n !== 1073741824 && (t.flags |= 128, r = true, gn(i, false), t.lanes = 4194304);
        i.isBackwards ? (u.sibling = t.child, t.child = u) : (n = i.last, n !== null ? n.sibling = u : t.child = u, i.last = u);
      }
      return i.tail !== null ? (t = i.tail, i.rendering = t, i.tail = t.sibling, i.renderingStartTime = Q(), t.sibling = null, n = A.current, D(A, r ? n & 1 | 2 : n & 1), t) : (re(t), null);
    case 22:
    case 23:
      return ju(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? he & 1073741824 && (re(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : re(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(y(156, t.tag));
}
function gd(e, t) {
  switch (du(t), t.tag) {
    case 1:
      return pe(t.type) && Hr(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return rn(), F(de), F(ie), Su(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return ku(t), null;
    case 13:
      if (F(A), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null) throw Error(y(340));
        tn();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return F(A), null;
    case 4:
      return rn(), null;
    case 10:
      return vu(t.type._context), null;
    case 22:
    case 23:
      return ju(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var wr = false, le = false, wd = typeof WeakSet == "function" ? WeakSet : Set, E = null;
function Qt(e, t) {
  var n = e.ref;
  if (n !== null) if (typeof n == "function") try {
    n(null);
  } catch (r) {
    V(e, t, r);
  }
  else n.current = null;
}
function Fi(e, t, n) {
  try {
    n();
  } catch (r) {
    V(e, t, r);
  }
}
var Ao = false;
function kd(e, t) {
  if (ki = Ar, e = Zs(), cu(e)) {
    if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
    else e: {
      n = (n = e.ownerDocument) && n.defaultView || window;
      var r = n.getSelection && n.getSelection();
      if (r && r.rangeCount !== 0) {
        n = r.anchorNode;
        var l = r.anchorOffset, i = r.focusNode;
        r = r.focusOffset;
        try {
          n.nodeType, i.nodeType;
        } catch {
          n = null;
          break e;
        }
        var u = 0, o = -1, s = -1, d = 0, h = 0, m = e, p = null;
        t: for (; ; ) {
          for (var g; m !== n || l !== 0 && m.nodeType !== 3 || (o = u + l), m !== i || r !== 0 && m.nodeType !== 3 || (s = u + r), m.nodeType === 3 && (u += m.nodeValue.length), (g = m.firstChild) !== null; ) p = m, m = g;
          for (; ; ) {
            if (m === e) break t;
            if (p === n && ++d === l && (o = u), p === i && ++h === r && (s = u), (g = m.nextSibling) !== null) break;
            m = p, p = m.parentNode;
          }
          m = g;
        }
        n = o === -1 || s === -1 ? null : { start: o, end: s };
      } else n = null;
    }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (Si = { focusedElem: e, selectionRange: n }, Ar = false, E = t; E !== null; ) if (t = E, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, E = e;
  else for (; E !== null; ) {
    t = E;
    try {
      var k = t.alternate;
      if (t.flags & 1024) switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (k !== null) {
            var w = k.memoizedProps, P = k.memoizedState, c = t.stateNode, a = c.getSnapshotBeforeUpdate(t.elementType === t.type ? w : Le(t.type, w), P);
            c.__reactInternalSnapshotBeforeUpdate = a;
          }
          break;
        case 3:
          var f = t.stateNode.containerInfo;
          f.nodeType === 1 ? f.textContent = "" : f.nodeType === 9 && f.documentElement && f.removeChild(f.documentElement);
          break;
        case 5:
        case 6:
        case 4:
        case 17:
          break;
        default:
          throw Error(y(163));
      }
    } catch (v) {
      V(t, t.return, v);
    }
    if (e = t.sibling, e !== null) {
      e.return = t.return, E = e;
      break;
    }
    E = t.return;
  }
  return k = Ao, Ao = false, k;
}
function Rn(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var l = r = r.next;
    do {
      if ((l.tag & e) === e) {
        var i = l.destroy;
        l.destroy = void 0, i !== void 0 && Fi(t, n, i);
      }
      l = l.next;
    } while (l !== r);
  }
}
function hl(e, t) {
  if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
    var n = t = t.next;
    do {
      if ((n.tag & e) === e) {
        var r = n.create;
        n.destroy = r();
      }
      n = n.next;
    } while (n !== t);
  }
}
function Ui(e) {
  var t = e.ref;
  if (t !== null) {
    var n = e.stateNode;
    switch (e.tag) {
      case 5:
        e = n;
        break;
      default:
        e = n;
    }
    typeof t == "function" ? t(e) : t.current = e;
  }
}
function Ka(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, Ka(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Ae], delete t[Qn], delete t[_i], delete t[nd], delete t[rd])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function Ya(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function $o(e) {
  e: for (; ; ) {
    for (; e.sibling === null; ) {
      if (e.return === null || Ya(e.return)) return null;
      e = e.return;
    }
    for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      e.child.return = e, e = e.child;
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function Ai(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Vr));
  else if (r !== 4 && (e = e.child, e !== null)) for (Ai(e, t, n), e = e.sibling; e !== null; ) Ai(e, t, n), e = e.sibling;
}
function $i(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null)) for ($i(e, t, n), e = e.sibling; e !== null; ) $i(e, t, n), e = e.sibling;
}
var b = null, Re = false;
function qe(e, t, n) {
  for (n = n.child; n !== null; ) Ga(e, t, n), n = n.sibling;
}
function Ga(e, t, n) {
  if ($e && typeof $e.onCommitFiberUnmount == "function") try {
    $e.onCommitFiberUnmount(ol, n);
  } catch {
  }
  switch (n.tag) {
    case 5:
      le || Qt(n, t);
    case 6:
      var r = b, l = Re;
      b = null, qe(e, t, n), b = r, Re = l, b !== null && (Re ? (e = b, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : b.removeChild(n.stateNode));
      break;
    case 18:
      b !== null && (Re ? (e = b, n = n.stateNode, e.nodeType === 8 ? Bl(e.parentNode, n) : e.nodeType === 1 && Bl(e, n), $n(e)) : Bl(b, n.stateNode));
      break;
    case 4:
      r = b, l = Re, b = n.stateNode.containerInfo, Re = true, qe(e, t, n), b = r, Re = l;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!le && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        l = r = r.next;
        do {
          var i = l, u = i.destroy;
          i = i.tag, u !== void 0 && (i & 2 || i & 4) && Fi(n, t, u), l = l.next;
        } while (l !== r);
      }
      qe(e, t, n);
      break;
    case 1:
      if (!le && (Qt(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
        r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
      } catch (o) {
        V(n, t, o);
      }
      qe(e, t, n);
      break;
    case 21:
      qe(e, t, n);
      break;
    case 22:
      n.mode & 1 ? (le = (r = le) || n.memoizedState !== null, qe(e, t, n), le = r) : qe(e, t, n);
      break;
    default:
      qe(e, t, n);
  }
}
function Bo(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new wd()), t.forEach(function(r) {
      var l = Td.bind(null, e, r);
      n.has(r) || (n.add(r), r.then(l, l));
    });
  }
}
function Te(e, t) {
  var n = t.deletions;
  if (n !== null) for (var r = 0; r < n.length; r++) {
    var l = n[r];
    try {
      var i = e, u = t, o = u;
      e: for (; o !== null; ) {
        switch (o.tag) {
          case 5:
            b = o.stateNode, Re = false;
            break e;
          case 3:
            b = o.stateNode.containerInfo, Re = true;
            break e;
          case 4:
            b = o.stateNode.containerInfo, Re = true;
            break e;
        }
        o = o.return;
      }
      if (b === null) throw Error(y(160));
      Ga(i, u, l), b = null, Re = false;
      var s = l.alternate;
      s !== null && (s.return = null), l.return = null;
    } catch (d) {
      V(l, t, d);
    }
  }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Xa(t, e), t = t.sibling;
}
function Xa(e, t) {
  var n = e.alternate, r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (Te(t, e), Ie(e), r & 4) {
        try {
          Rn(3, e, e.return), hl(3, e);
        } catch (w) {
          V(e, e.return, w);
        }
        try {
          Rn(5, e, e.return);
        } catch (w) {
          V(e, e.return, w);
        }
      }
      break;
    case 1:
      Te(t, e), Ie(e), r & 512 && n !== null && Qt(n, n.return);
      break;
    case 5:
      if (Te(t, e), Ie(e), r & 512 && n !== null && Qt(n, n.return), e.flags & 32) {
        var l = e.stateNode;
        try {
          In(l, "");
        } catch (w) {
          V(e, e.return, w);
        }
      }
      if (r & 4 && (l = e.stateNode, l != null)) {
        var i = e.memoizedProps, u = n !== null ? n.memoizedProps : i, o = e.type, s = e.updateQueue;
        if (e.updateQueue = null, s !== null) try {
          o === "input" && i.type === "radio" && i.name != null && ys(l, i), ci(o, u);
          var d = ci(o, i);
          for (u = 0; u < s.length; u += 2) {
            var h = s[u], m = s[u + 1];
            h === "style" ? Es(l, m) : h === "dangerouslySetInnerHTML" ? ks(l, m) : h === "children" ? In(l, m) : Ji(l, h, m, d);
          }
          switch (o) {
            case "input":
              ii(l, i);
              break;
            case "textarea":
              gs(l, i);
              break;
            case "select":
              var p = l._wrapperState.wasMultiple;
              l._wrapperState.wasMultiple = !!i.multiple;
              var g = i.value;
              g != null ? Yt(l, !!i.multiple, g, false) : p !== !!i.multiple && (i.defaultValue != null ? Yt(l, !!i.multiple, i.defaultValue, true) : Yt(l, !!i.multiple, i.multiple ? [] : "", false));
          }
          l[Qn] = i;
        } catch (w) {
          V(e, e.return, w);
        }
      }
      break;
    case 6:
      if (Te(t, e), Ie(e), r & 4) {
        if (e.stateNode === null) throw Error(y(162));
        l = e.stateNode, i = e.memoizedProps;
        try {
          l.nodeValue = i;
        } catch (w) {
          V(e, e.return, w);
        }
      }
      break;
    case 3:
      if (Te(t, e), Ie(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
        $n(t.containerInfo);
      } catch (w) {
        V(e, e.return, w);
      }
      break;
    case 4:
      Te(t, e), Ie(e);
      break;
    case 13:
      Te(t, e), Ie(e), l = e.child, l.flags & 8192 && (i = l.memoizedState !== null, l.stateNode.isHidden = i, !i || l.alternate !== null && l.alternate.memoizedState !== null || (Lu = Q())), r & 4 && Bo(e);
      break;
    case 22:
      if (h = n !== null && n.memoizedState !== null, e.mode & 1 ? (le = (d = le) || h, Te(t, e), le = d) : Te(t, e), Ie(e), r & 8192) {
        if (d = e.memoizedState !== null, (e.stateNode.isHidden = d) && !h && e.mode & 1) for (E = e, h = e.child; h !== null; ) {
          for (m = E = h; E !== null; ) {
            switch (p = E, g = p.child, p.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                Rn(4, p, p.return);
                break;
              case 1:
                Qt(p, p.return);
                var k = p.stateNode;
                if (typeof k.componentWillUnmount == "function") {
                  r = p, n = p.return;
                  try {
                    t = r, k.props = t.memoizedProps, k.state = t.memoizedState, k.componentWillUnmount();
                  } catch (w) {
                    V(r, n, w);
                  }
                }
                break;
              case 5:
                Qt(p, p.return);
                break;
              case 22:
                if (p.memoizedState !== null) {
                  Ho(m);
                  continue;
                }
            }
            g !== null ? (g.return = p, E = g) : Ho(m);
          }
          h = h.sibling;
        }
        e: for (h = null, m = e; ; ) {
          if (m.tag === 5) {
            if (h === null) {
              h = m;
              try {
                l = m.stateNode, d ? (i = l.style, typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (o = m.stateNode, s = m.memoizedProps.style, u = s != null && s.hasOwnProperty("display") ? s.display : null, o.style.display = Ss("display", u));
              } catch (w) {
                V(e, e.return, w);
              }
            }
          } else if (m.tag === 6) {
            if (h === null) try {
              m.stateNode.nodeValue = d ? "" : m.memoizedProps;
            } catch (w) {
              V(e, e.return, w);
            }
          } else if ((m.tag !== 22 && m.tag !== 23 || m.memoizedState === null || m === e) && m.child !== null) {
            m.child.return = m, m = m.child;
            continue;
          }
          if (m === e) break e;
          for (; m.sibling === null; ) {
            if (m.return === null || m.return === e) break e;
            h === m && (h = null), m = m.return;
          }
          h === m && (h = null), m.sibling.return = m.return, m = m.sibling;
        }
      }
      break;
    case 19:
      Te(t, e), Ie(e), r & 4 && Bo(e);
      break;
    case 21:
      break;
    default:
      Te(t, e), Ie(e);
  }
}
function Ie(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (Ya(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(y(160));
      }
      switch (r.tag) {
        case 5:
          var l = r.stateNode;
          r.flags & 32 && (In(l, ""), r.flags &= -33);
          var i = $o(e);
          $i(e, i, l);
          break;
        case 3:
        case 4:
          var u = r.stateNode.containerInfo, o = $o(e);
          Ai(e, o, u);
          break;
        default:
          throw Error(y(161));
      }
    } catch (s) {
      V(e, e.return, s);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function Sd(e, t, n) {
  E = e, Za(e);
}
function Za(e, t, n) {
  for (var r = (e.mode & 1) !== 0; E !== null; ) {
    var l = E, i = l.child;
    if (l.tag === 22 && r) {
      var u = l.memoizedState !== null || wr;
      if (!u) {
        var o = l.alternate, s = o !== null && o.memoizedState !== null || le;
        o = wr;
        var d = le;
        if (wr = u, (le = s) && !d) for (E = l; E !== null; ) u = E, s = u.child, u.tag === 22 && u.memoizedState !== null ? Wo(l) : s !== null ? (s.return = u, E = s) : Wo(l);
        for (; i !== null; ) E = i, Za(i), i = i.sibling;
        E = l, wr = o, le = d;
      }
      Vo(e);
    } else l.subtreeFlags & 8772 && i !== null ? (i.return = l, E = i) : Vo(e);
  }
}
function Vo(e) {
  for (; E !== null; ) {
    var t = E;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            le || hl(5, t);
            break;
          case 1:
            var r = t.stateNode;
            if (t.flags & 4 && !le) if (n === null) r.componentDidMount();
            else {
              var l = t.elementType === t.type ? n.memoizedProps : Le(t.type, n.memoizedProps);
              r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
            }
            var i = t.updateQueue;
            i !== null && No(t, i, r);
            break;
          case 3:
            var u = t.updateQueue;
            if (u !== null) {
              if (n = null, t.child !== null) switch (t.child.tag) {
                case 5:
                  n = t.child.stateNode;
                  break;
                case 1:
                  n = t.child.stateNode;
              }
              No(t, u, n);
            }
            break;
          case 5:
            var o = t.stateNode;
            if (n === null && t.flags & 4) {
              n = o;
              var s = t.memoizedProps;
              switch (t.type) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  s.autoFocus && n.focus();
                  break;
                case "img":
                  s.src && (n.src = s.src);
              }
            }
            break;
          case 6:
            break;
          case 4:
            break;
          case 12:
            break;
          case 13:
            if (t.memoizedState === null) {
              var d = t.alternate;
              if (d !== null) {
                var h = d.memoizedState;
                if (h !== null) {
                  var m = h.dehydrated;
                  m !== null && $n(m);
                }
              }
            }
            break;
          case 19:
          case 17:
          case 21:
          case 22:
          case 23:
          case 25:
            break;
          default:
            throw Error(y(163));
        }
        le || t.flags & 512 && Ui(t);
      } catch (p) {
        V(t, t.return, p);
      }
    }
    if (t === e) {
      E = null;
      break;
    }
    if (n = t.sibling, n !== null) {
      n.return = t.return, E = n;
      break;
    }
    E = t.return;
  }
}
function Ho(e) {
  for (; E !== null; ) {
    var t = E;
    if (t === e) {
      E = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      n.return = t.return, E = n;
      break;
    }
    E = t.return;
  }
}
function Wo(e) {
  for (; E !== null; ) {
    var t = E;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            hl(4, t);
          } catch (s) {
            V(t, n, s);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var l = t.return;
            try {
              r.componentDidMount();
            } catch (s) {
              V(t, l, s);
            }
          }
          var i = t.return;
          try {
            Ui(t);
          } catch (s) {
            V(t, i, s);
          }
          break;
        case 5:
          var u = t.return;
          try {
            Ui(t);
          } catch (s) {
            V(t, u, s);
          }
      }
    } catch (s) {
      V(t, t.return, s);
    }
    if (t === e) {
      E = null;
      break;
    }
    var o = t.sibling;
    if (o !== null) {
      o.return = t.return, E = o;
      break;
    }
    E = t.return;
  }
}
var Ed = Math.ceil, br = Je.ReactCurrentDispatcher, Pu = Je.ReactCurrentOwner, Ce = Je.ReactCurrentBatchConfig, M = 0, q = null, Y = null, ee = 0, he = 0, Kt = vt(0), X = 0, Jn = null, Lt = 0, vl = 0, Tu = 0, jn = null, ce = null, Lu = 0, un = 1 / 0, Ve = null, el = false, Bi = null, ct = null, kr = false, lt = null, tl = 0, Mn = 0, Vi = null, Rr = -1, jr = 0;
function oe() {
  return M & 6 ? Q() : Rr !== -1 ? Rr : Rr = Q();
}
function ft(e) {
  return e.mode & 1 ? M & 2 && ee !== 0 ? ee & -ee : id.transition !== null ? (jr === 0 && (jr = Os()), jr) : (e = O, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Bs(e.type)), e) : 1;
}
function Oe(e, t, n, r) {
  if (50 < Mn) throw Mn = 0, Vi = null, Error(y(185));
  bn(e, n, r), (!(M & 2) || e !== q) && (e === q && (!(M & 2) && (vl |= n), X === 4 && nt(e, ee)), me(e, r), n === 1 && M === 0 && !(t.mode & 1) && (un = Q() + 500, dl && yt()));
}
function me(e, t) {
  var n = e.callbackNode;
  lf(e, t);
  var r = Ur(e, e === q ? ee : 0);
  if (r === 0) n !== null && qu(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && qu(n), t === 1) e.tag === 0 ? ld(Qo.bind(null, e)) : ua(Qo.bind(null, e)), ed(function() {
      !(M & 6) && yt();
    }), n = null;
    else {
      switch (Ds(r)) {
        case 1:
          n = nu;
          break;
        case 4:
          n = js;
          break;
        case 16:
          n = Fr;
          break;
        case 536870912:
          n = Ms;
          break;
        default:
          n = Fr;
      }
      n = lc(n, Ja.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function Ja(e, t) {
  if (Rr = -1, jr = 0, M & 6) throw Error(y(327));
  var n = e.callbackNode;
  if (qt() && e.callbackNode !== n) return null;
  var r = Ur(e, e === q ? ee : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = nl(e, r);
  else {
    t = r;
    var l = M;
    M |= 2;
    var i = ba();
    (q !== e || ee !== t) && (Ve = null, un = Q() + 500, Ct(e, t));
    do
      try {
        Cd();
        break;
      } catch (o) {
        qa(e, o);
      }
    while (true);
    hu(), br.current = i, M = l, Y !== null ? t = 0 : (q = null, ee = 0, t = X);
  }
  if (t !== 0) {
    if (t === 2 && (l = hi(e), l !== 0 && (r = l, t = Hi(e, l))), t === 1) throw n = Jn, Ct(e, 0), nt(e, r), me(e, Q()), n;
    if (t === 6) nt(e, r);
    else {
      if (l = e.current.alternate, !(r & 30) && !xd(l) && (t = nl(e, r), t === 2 && (i = hi(e), i !== 0 && (r = i, t = Hi(e, i))), t === 1)) throw n = Jn, Ct(e, 0), nt(e, r), me(e, Q()), n;
      switch (e.finishedWork = l, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(y(345));
        case 2:
          St(e, ce, Ve);
          break;
        case 3:
          if (nt(e, r), (r & 130023424) === r && (t = Lu + 500 - Q(), 10 < t)) {
            if (Ur(e, 0) !== 0) break;
            if (l = e.suspendedLanes, (l & r) !== r) {
              oe(), e.pingedLanes |= e.suspendedLanes & l;
              break;
            }
            e.timeoutHandle = xi(St.bind(null, e, ce, Ve), t);
            break;
          }
          St(e, ce, Ve);
          break;
        case 4:
          if (nt(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, l = -1; 0 < r; ) {
            var u = 31 - Me(r);
            i = 1 << u, u = t[u], u > l && (l = u), r &= ~i;
          }
          if (r = l, r = Q() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Ed(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = xi(St.bind(null, e, ce, Ve), r);
            break;
          }
          St(e, ce, Ve);
          break;
        case 5:
          St(e, ce, Ve);
          break;
        default:
          throw Error(y(329));
      }
    }
  }
  return me(e, Q()), e.callbackNode === n ? Ja.bind(null, e) : null;
}
function Hi(e, t) {
  var n = jn;
  return e.current.memoizedState.isDehydrated && (Ct(e, t).flags |= 256), e = nl(e, t), e !== 2 && (t = ce, ce = n, t !== null && Wi(t)), e;
}
function Wi(e) {
  ce === null ? ce = e : ce.push.apply(ce, e);
}
function xd(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
        var l = n[r], i = l.getSnapshot;
        l = l.value;
        try {
          if (!De(i(), l)) return false;
        } catch {
          return false;
        }
      }
    }
    if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
    else {
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return true;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
  }
  return true;
}
function nt(e, t) {
  for (t &= ~Tu, t &= ~vl, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - Me(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function Qo(e) {
  if (M & 6) throw Error(y(327));
  qt();
  var t = Ur(e, 0);
  if (!(t & 1)) return me(e, Q()), null;
  var n = nl(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = hi(e);
    r !== 0 && (t = r, n = Hi(e, r));
  }
  if (n === 1) throw n = Jn, Ct(e, 0), nt(e, t), me(e, Q()), n;
  if (n === 6) throw Error(y(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, St(e, ce, Ve), me(e, Q()), null;
}
function Ru(e, t) {
  var n = M;
  M |= 1;
  try {
    return e(t);
  } finally {
    M = n, M === 0 && (un = Q() + 500, dl && yt());
  }
}
function Rt(e) {
  lt !== null && lt.tag === 0 && !(M & 6) && qt();
  var t = M;
  M |= 1;
  var n = Ce.transition, r = O;
  try {
    if (Ce.transition = null, O = 1, e) return e();
  } finally {
    O = r, Ce.transition = n, M = t, !(M & 6) && yt();
  }
}
function ju() {
  he = Kt.current, F(Kt);
}
function Ct(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, bf(n)), Y !== null) for (n = Y.return; n !== null; ) {
    var r = n;
    switch (du(r), r.tag) {
      case 1:
        r = r.type.childContextTypes, r != null && Hr();
        break;
      case 3:
        rn(), F(de), F(ie), Su();
        break;
      case 5:
        ku(r);
        break;
      case 4:
        rn();
        break;
      case 13:
        F(A);
        break;
      case 19:
        F(A);
        break;
      case 10:
        vu(r.type._context);
        break;
      case 22:
      case 23:
        ju();
    }
    n = n.return;
  }
  if (q = e, Y = e = dt(e.current, null), ee = he = t, X = 0, Jn = null, Tu = vl = Lt = 0, ce = jn = null, xt !== null) {
    for (t = 0; t < xt.length; t++) if (n = xt[t], r = n.interleaved, r !== null) {
      n.interleaved = null;
      var l = r.next, i = n.pending;
      if (i !== null) {
        var u = i.next;
        i.next = l, r.next = u;
      }
      n.pending = r;
    }
    xt = null;
  }
  return e;
}
function qa(e, t) {
  do {
    var n = Y;
    try {
      if (hu(), Pr.current = qr, Jr) {
        for (var r = $.memoizedState; r !== null; ) {
          var l = r.queue;
          l !== null && (l.pending = null), r = r.next;
        }
        Jr = false;
      }
      if (Tt = 0, J = G = $ = null, Ln = false, Gn = 0, Pu.current = null, n === null || n.return === null) {
        X = 1, Jn = t, Y = null;
        break;
      }
      e: {
        var i = e, u = n.return, o = n, s = t;
        if (t = ee, o.flags |= 32768, s !== null && typeof s == "object" && typeof s.then == "function") {
          var d = s, h = o, m = h.tag;
          if (!(h.mode & 1) && (m === 0 || m === 11 || m === 15)) {
            var p = h.alternate;
            p ? (h.updateQueue = p.updateQueue, h.memoizedState = p.memoizedState, h.lanes = p.lanes) : (h.updateQueue = null, h.memoizedState = null);
          }
          var g = jo(u);
          if (g !== null) {
            g.flags &= -257, Mo(g, u, o, i, t), g.mode & 1 && Ro(i, d, t), t = g, s = d;
            var k = t.updateQueue;
            if (k === null) {
              var w = /* @__PURE__ */ new Set();
              w.add(s), t.updateQueue = w;
            } else k.add(s);
            break e;
          } else {
            if (!(t & 1)) {
              Ro(i, d, t), Mu();
              break e;
            }
            s = Error(y(426));
          }
        } else if (U && o.mode & 1) {
          var P = jo(u);
          if (P !== null) {
            !(P.flags & 65536) && (P.flags |= 256), Mo(P, u, o, i, t), pu(ln(s, o));
            break e;
          }
        }
        i = s = ln(s, o), X !== 4 && (X = 2), jn === null ? jn = [i] : jn.push(i), i = u;
        do {
          switch (i.tag) {
            case 3:
              i.flags |= 65536, t &= -t, i.lanes |= t;
              var c = Da(i, s, t);
              Co(i, c);
              break e;
            case 1:
              o = s;
              var a = i.type, f = i.stateNode;
              if (!(i.flags & 128) && (typeof a.getDerivedStateFromError == "function" || f !== null && typeof f.componentDidCatch == "function" && (ct === null || !ct.has(f)))) {
                i.flags |= 65536, t &= -t, i.lanes |= t;
                var v = Ia(i, o, t);
                Co(i, v);
                break e;
              }
          }
          i = i.return;
        } while (i !== null);
      }
      tc(n);
    } catch (S) {
      t = S, Y === n && n !== null && (Y = n = n.return);
      continue;
    }
    break;
  } while (true);
}
function ba() {
  var e = br.current;
  return br.current = qr, e === null ? qr : e;
}
function Mu() {
  (X === 0 || X === 3 || X === 2) && (X = 4), q === null || !(Lt & 268435455) && !(vl & 268435455) || nt(q, ee);
}
function nl(e, t) {
  var n = M;
  M |= 2;
  var r = ba();
  (q !== e || ee !== t) && (Ve = null, Ct(e, t));
  do
    try {
      _d();
      break;
    } catch (l) {
      qa(e, l);
    }
  while (true);
  if (hu(), M = n, br.current = r, Y !== null) throw Error(y(261));
  return q = null, ee = 0, X;
}
function _d() {
  for (; Y !== null; ) ec(Y);
}
function Cd() {
  for (; Y !== null && !Xc(); ) ec(Y);
}
function ec(e) {
  var t = rc(e.alternate, e, he);
  e.memoizedProps = e.pendingProps, t === null ? tc(e) : Y = t, Pu.current = null;
}
function tc(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = gd(n, t), n !== null) {
        n.flags &= 32767, Y = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        X = 6, Y = null;
        return;
      }
    } else if (n = yd(n, t, he), n !== null) {
      Y = n;
      return;
    }
    if (t = t.sibling, t !== null) {
      Y = t;
      return;
    }
    Y = t = e;
  } while (t !== null);
  X === 0 && (X = 5);
}
function St(e, t, n) {
  var r = O, l = Ce.transition;
  try {
    Ce.transition = null, O = 1, Nd(e, t, n, r);
  } finally {
    Ce.transition = l, O = r;
  }
  return null;
}
function Nd(e, t, n, r) {
  do
    qt();
  while (lt !== null);
  if (M & 6) throw Error(y(327));
  n = e.finishedWork;
  var l = e.finishedLanes;
  if (n === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(y(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var i = n.lanes | n.childLanes;
  if (uf(e, i), e === q && (Y = q = null, ee = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || kr || (kr = true, lc(Fr, function() {
    return qt(), null;
  })), i = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || i) {
    i = Ce.transition, Ce.transition = null;
    var u = O;
    O = 1;
    var o = M;
    M |= 4, Pu.current = null, kd(e, n), Xa(n, e), Kf(Si), Ar = !!ki, Si = ki = null, e.current = n, Sd(n), Zc(), M = o, O = u, Ce.transition = i;
  } else e.current = n;
  if (kr && (kr = false, lt = e, tl = l), i = e.pendingLanes, i === 0 && (ct = null), bc(n.stateNode), me(e, Q()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
  if (el) throw el = false, e = Bi, Bi = null, e;
  return tl & 1 && e.tag !== 0 && qt(), i = e.pendingLanes, i & 1 ? e === Vi ? Mn++ : (Mn = 0, Vi = e) : Mn = 0, yt(), null;
}
function qt() {
  if (lt !== null) {
    var e = Ds(tl), t = Ce.transition, n = O;
    try {
      if (Ce.transition = null, O = 16 > e ? 16 : e, lt === null) var r = false;
      else {
        if (e = lt, lt = null, tl = 0, M & 6) throw Error(y(331));
        var l = M;
        for (M |= 4, E = e.current; E !== null; ) {
          var i = E, u = i.child;
          if (E.flags & 16) {
            var o = i.deletions;
            if (o !== null) {
              for (var s = 0; s < o.length; s++) {
                var d = o[s];
                for (E = d; E !== null; ) {
                  var h = E;
                  switch (h.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Rn(8, h, i);
                  }
                  var m = h.child;
                  if (m !== null) m.return = h, E = m;
                  else for (; E !== null; ) {
                    h = E;
                    var p = h.sibling, g = h.return;
                    if (Ka(h), h === d) {
                      E = null;
                      break;
                    }
                    if (p !== null) {
                      p.return = g, E = p;
                      break;
                    }
                    E = g;
                  }
                }
              }
              var k = i.alternate;
              if (k !== null) {
                var w = k.child;
                if (w !== null) {
                  k.child = null;
                  do {
                    var P = w.sibling;
                    w.sibling = null, w = P;
                  } while (w !== null);
                }
              }
              E = i;
            }
          }
          if (i.subtreeFlags & 2064 && u !== null) u.return = i, E = u;
          else e: for (; E !== null; ) {
            if (i = E, i.flags & 2048) switch (i.tag) {
              case 0:
              case 11:
              case 15:
                Rn(9, i, i.return);
            }
            var c = i.sibling;
            if (c !== null) {
              c.return = i.return, E = c;
              break e;
            }
            E = i.return;
          }
        }
        var a = e.current;
        for (E = a; E !== null; ) {
          u = E;
          var f = u.child;
          if (u.subtreeFlags & 2064 && f !== null) f.return = u, E = f;
          else e: for (u = a; E !== null; ) {
            if (o = E, o.flags & 2048) try {
              switch (o.tag) {
                case 0:
                case 11:
                case 15:
                  hl(9, o);
              }
            } catch (S) {
              V(o, o.return, S);
            }
            if (o === u) {
              E = null;
              break e;
            }
            var v = o.sibling;
            if (v !== null) {
              v.return = o.return, E = v;
              break e;
            }
            E = o.return;
          }
        }
        if (M = l, yt(), $e && typeof $e.onPostCommitFiberRoot == "function") try {
          $e.onPostCommitFiberRoot(ol, e);
        } catch {
        }
        r = true;
      }
      return r;
    } finally {
      O = n, Ce.transition = t;
    }
  }
  return false;
}
function Ko(e, t, n) {
  t = ln(n, t), t = Da(e, t, 1), e = at(e, t, 1), t = oe(), e !== null && (bn(e, 1, t), me(e, t));
}
function V(e, t, n) {
  if (e.tag === 3) Ko(e, e, n);
  else for (; t !== null; ) {
    if (t.tag === 3) {
      Ko(t, e, n);
      break;
    } else if (t.tag === 1) {
      var r = t.stateNode;
      if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (ct === null || !ct.has(r))) {
        e = ln(n, e), e = Ia(t, e, 1), t = at(t, e, 1), e = oe(), t !== null && (bn(t, 1, e), me(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function zd(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = oe(), e.pingedLanes |= e.suspendedLanes & n, q === e && (ee & n) === n && (X === 4 || X === 3 && (ee & 130023424) === ee && 500 > Q() - Lu ? Ct(e, 0) : Tu |= n), me(e, t);
}
function nc(e, t) {
  t === 0 && (e.mode & 1 ? (t = cr, cr <<= 1, !(cr & 130023424) && (cr = 4194304)) : t = 1);
  var n = oe();
  e = Xe(e, t), e !== null && (bn(e, t, n), me(e, n));
}
function Pd(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), nc(e, n);
}
function Td(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode, l = e.memoizedState;
      l !== null && (n = l.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(y(314));
  }
  r !== null && r.delete(t), nc(e, n);
}
var rc;
rc = function(e, t, n) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || de.current) fe = true;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return fe = false, vd(e, t, n);
    fe = !!(e.flags & 131072);
  }
  else fe = false, U && t.flags & 1048576 && oa(t, Kr, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      Lr(e, t), e = t.pendingProps;
      var l = en(t, ie.current);
      Jt(t, n), l = xu(null, t, r, e, l, n);
      var i = _u();
      return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, pe(r) ? (i = true, Wr(t)) : i = false, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, gu(t), l.updater = ml, t.stateNode = l, l._reactInternals = t, Li(t, r, e, n), t = Mi(null, t, r, true, i, n)) : (t.tag = 0, U && i && fu(t), ue(null, t, l, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (Lr(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = Rd(r), e = Le(r, e), l) {
          case 0:
            t = ji(null, t, r, e, n);
            break e;
          case 1:
            t = Io(null, t, r, e, n);
            break e;
          case 11:
            t = Oo(null, t, r, e, n);
            break e;
          case 14:
            t = Do(null, t, r, Le(r.type, e), n);
            break e;
        }
        throw Error(y(306, r, ""));
      }
      return t;
    case 0:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Le(r, l), ji(e, t, r, l, n);
    case 1:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Le(r, l), Io(e, t, r, l, n);
    case 3:
      e: {
        if ($a(t), e === null) throw Error(y(387));
        r = t.pendingProps, i = t.memoizedState, l = i.element, pa(e, t), Xr(t, r, null, n);
        var u = t.memoizedState;
        if (r = u.element, i.isDehydrated) if (i = { element: r, isDehydrated: false, cache: u.cache, pendingSuspenseBoundaries: u.pendingSuspenseBoundaries, transitions: u.transitions }, t.updateQueue.baseState = i, t.memoizedState = i, t.flags & 256) {
          l = ln(Error(y(423)), t), t = Fo(e, t, r, n, l);
          break e;
        } else if (r !== l) {
          l = ln(Error(y(424)), t), t = Fo(e, t, r, n, l);
          break e;
        } else for (ve = st(t.stateNode.containerInfo.firstChild), ye = t, U = true, je = null, n = fa(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
        else {
          if (tn(), r === l) {
            t = Ze(e, t, n);
            break e;
          }
          ue(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return ma(t), e === null && zi(t), r = t.type, l = t.pendingProps, i = e !== null ? e.memoizedProps : null, u = l.children, Ei(r, l) ? u = null : i !== null && Ei(r, i) && (t.flags |= 32), Aa(e, t), ue(e, t, u, n), t.child;
    case 6:
      return e === null && zi(t), null;
    case 13:
      return Ba(e, t, n);
    case 4:
      return wu(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = nn(t, null, r, n) : ue(e, t, r, n), t.child;
    case 11:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Le(r, l), Oo(e, t, r, l, n);
    case 7:
      return ue(e, t, t.pendingProps, n), t.child;
    case 8:
      return ue(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return ue(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, l = t.pendingProps, i = t.memoizedProps, u = l.value, D(Yr, r._currentValue), r._currentValue = u, i !== null) if (De(i.value, u)) {
          if (i.children === l.children && !de.current) {
            t = Ze(e, t, n);
            break e;
          }
        } else for (i = t.child, i !== null && (i.return = t); i !== null; ) {
          var o = i.dependencies;
          if (o !== null) {
            u = i.child;
            for (var s = o.firstContext; s !== null; ) {
              if (s.context === r) {
                if (i.tag === 1) {
                  s = Ke(-1, n & -n), s.tag = 2;
                  var d = i.updateQueue;
                  if (d !== null) {
                    d = d.shared;
                    var h = d.pending;
                    h === null ? s.next = s : (s.next = h.next, h.next = s), d.pending = s;
                  }
                }
                i.lanes |= n, s = i.alternate, s !== null && (s.lanes |= n), Pi(i.return, n, t), o.lanes |= n;
                break;
              }
              s = s.next;
            }
          } else if (i.tag === 10) u = i.type === t.type ? null : i.child;
          else if (i.tag === 18) {
            if (u = i.return, u === null) throw Error(y(341));
            u.lanes |= n, o = u.alternate, o !== null && (o.lanes |= n), Pi(u, n, t), u = i.sibling;
          } else u = i.child;
          if (u !== null) u.return = i;
          else for (u = i; u !== null; ) {
            if (u === t) {
              u = null;
              break;
            }
            if (i = u.sibling, i !== null) {
              i.return = u.return, u = i;
              break;
            }
            u = u.return;
          }
          i = u;
        }
        ue(e, t, l.children, n), t = t.child;
      }
      return t;
    case 9:
      return l = t.type, r = t.pendingProps.children, Jt(t, n), l = Ne(l), r = r(l), t.flags |= 1, ue(e, t, r, n), t.child;
    case 14:
      return r = t.type, l = Le(r, t.pendingProps), l = Le(r.type, l), Do(e, t, r, l, n);
    case 15:
      return Fa(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : Le(r, l), Lr(e, t), t.tag = 1, pe(r) ? (e = true, Wr(t)) : e = false, Jt(t, n), Oa(t, r, l), Li(t, r, l, n), Mi(null, t, r, true, e, n);
    case 19:
      return Va(e, t, n);
    case 22:
      return Ua(e, t, n);
  }
  throw Error(y(156, t.tag));
};
function lc(e, t) {
  return Rs(e, t);
}
function Ld(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function _e(e, t, n, r) {
  return new Ld(e, t, n, r);
}
function Ou(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function Rd(e) {
  if (typeof e == "function") return Ou(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === bi) return 11;
    if (e === eu) return 14;
  }
  return 2;
}
function dt(e, t) {
  var n = e.alternate;
  return n === null ? (n = _e(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function Mr(e, t, n, r, l, i) {
  var u = 2;
  if (r = e, typeof e == "function") Ou(e) && (u = 1);
  else if (typeof e == "string") u = 5;
  else e: switch (e) {
    case It:
      return Nt(n.children, l, i, t);
    case qi:
      u = 8, l |= 8;
      break;
    case ei:
      return e = _e(12, n, t, l | 2), e.elementType = ei, e.lanes = i, e;
    case ti:
      return e = _e(13, n, t, l), e.elementType = ti, e.lanes = i, e;
    case ni:
      return e = _e(19, n, t, l), e.elementType = ni, e.lanes = i, e;
    case ms:
      return yl(n, l, i, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case ds:
          u = 10;
          break e;
        case ps:
          u = 9;
          break e;
        case bi:
          u = 11;
          break e;
        case eu:
          u = 14;
          break e;
        case be:
          u = 16, r = null;
          break e;
      }
      throw Error(y(130, e == null ? e : typeof e, ""));
  }
  return t = _e(u, n, t, l), t.elementType = e, t.type = r, t.lanes = i, t;
}
function Nt(e, t, n, r) {
  return e = _e(7, e, r, t), e.lanes = n, e;
}
function yl(e, t, n, r) {
  return e = _e(22, e, r, t), e.elementType = ms, e.lanes = n, e.stateNode = { isHidden: false }, e;
}
function Xl(e, t, n) {
  return e = _e(6, e, null, t), e.lanes = n, e;
}
function Zl(e, t, n) {
  return t = _e(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function jd(e, t, n, r, l) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Ll(0), this.expirationTimes = Ll(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ll(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
}
function Du(e, t, n, r, l, i, u, o, s) {
  return e = new jd(e, t, n, o, s), t === 1 ? (t = 1, i === true && (t |= 8)) : t = 0, i = _e(3, null, null, t), e.current = i, i.stateNode = e, i.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, gu(i), e;
}
function Md(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: Dt, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function ic(e) {
  if (!e) return mt;
  e = e._reactInternals;
  e: {
    if (Mt(e) !== e || e.tag !== 1) throw Error(y(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (pe(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(y(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (pe(n)) return ia(e, n, t);
  }
  return t;
}
function uc(e, t, n, r, l, i, u, o, s) {
  return e = Du(n, r, true, e, l, i, u, o, s), e.context = ic(null), n = e.current, r = oe(), l = ft(n), i = Ke(r, l), i.callback = t ?? null, at(n, i, l), e.current.lanes = l, bn(e, l, r), me(e, r), e;
}
function gl(e, t, n, r) {
  var l = t.current, i = oe(), u = ft(l);
  return n = ic(n), t.context === null ? t.context = n : t.pendingContext = n, t = Ke(i, u), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = at(l, t, u), e !== null && (Oe(e, l, u, i), zr(e, l, u)), u;
}
function rl(e) {
  if (e = e.current, !e.child) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function Yo(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function Iu(e, t) {
  Yo(e, t), (e = e.alternate) && Yo(e, t);
}
function Od() {
  return null;
}
var oc = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function Fu(e) {
  this._internalRoot = e;
}
wl.prototype.render = Fu.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(y(409));
  gl(e, t, null, null);
};
wl.prototype.unmount = Fu.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    Rt(function() {
      gl(null, e, null, null);
    }), t[Ge] = null;
  }
};
function wl(e) {
  this._internalRoot = e;
}
wl.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = Us();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < tt.length && t !== 0 && t < tt[n].priority; n++) ;
    tt.splice(n, 0, e), n === 0 && $s(e);
  }
};
function Uu(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function kl(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function Go() {
}
function Dd(e, t, n, r, l) {
  if (l) {
    if (typeof r == "function") {
      var i = r;
      r = function() {
        var d = rl(u);
        i.call(d);
      };
    }
    var u = uc(t, r, e, 0, null, false, false, "", Go);
    return e._reactRootContainer = u, e[Ge] = u.current, Hn(e.nodeType === 8 ? e.parentNode : e), Rt(), u;
  }
  for (; l = e.lastChild; ) e.removeChild(l);
  if (typeof r == "function") {
    var o = r;
    r = function() {
      var d = rl(s);
      o.call(d);
    };
  }
  var s = Du(e, 0, false, null, null, false, false, "", Go);
  return e._reactRootContainer = s, e[Ge] = s.current, Hn(e.nodeType === 8 ? e.parentNode : e), Rt(function() {
    gl(t, s, n, r);
  }), s;
}
function Sl(e, t, n, r, l) {
  var i = n._reactRootContainer;
  if (i) {
    var u = i;
    if (typeof l == "function") {
      var o = l;
      l = function() {
        var s = rl(u);
        o.call(s);
      };
    }
    gl(t, u, e, l);
  } else u = Dd(n, t, e, l, r);
  return rl(u);
}
Is = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = En(t.pendingLanes);
        n !== 0 && (ru(t, n | 1), me(t, Q()), !(M & 6) && (un = Q() + 500, yt()));
      }
      break;
    case 13:
      Rt(function() {
        var r = Xe(e, 1);
        if (r !== null) {
          var l = oe();
          Oe(r, e, 1, l);
        }
      }), Iu(e, 1);
  }
};
lu = function(e) {
  if (e.tag === 13) {
    var t = Xe(e, 134217728);
    if (t !== null) {
      var n = oe();
      Oe(t, e, 134217728, n);
    }
    Iu(e, 134217728);
  }
};
Fs = function(e) {
  if (e.tag === 13) {
    var t = ft(e), n = Xe(e, t);
    if (n !== null) {
      var r = oe();
      Oe(n, e, t, r);
    }
    Iu(e, t);
  }
};
Us = function() {
  return O;
};
As = function(e, t) {
  var n = O;
  try {
    return O = e, t();
  } finally {
    O = n;
  }
};
di = function(e, t, n) {
  switch (t) {
    case "input":
      if (ii(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var l = fl(r);
            if (!l) throw Error(y(90));
            vs(r), ii(r, l);
          }
        }
      }
      break;
    case "textarea":
      gs(e, n);
      break;
    case "select":
      t = n.value, t != null && Yt(e, !!n.multiple, t, false);
  }
};
Cs = Ru;
Ns = Rt;
var Id = { usingClientEntryPoint: false, Events: [tr, $t, fl, xs, _s, Ru] }, wn = { findFiberByHostInstance: Et, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Fd = { bundleType: wn.bundleType, version: wn.version, rendererPackageName: wn.rendererPackageName, rendererConfig: wn.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: Je.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = Ts(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: wn.findFiberByHostInstance || Od, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var Sr = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!Sr.isDisabled && Sr.supportsFiber) try {
    ol = Sr.inject(Fd), $e = Sr;
  } catch {
  }
}
we.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Id;
we.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!Uu(t)) throw Error(y(200));
  return Md(e, t, null, n);
};
we.createRoot = function(e, t) {
  if (!Uu(e)) throw Error(y(299));
  var n = false, r = "", l = oc;
  return t != null && (t.unstable_strictMode === true && (n = true), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = Du(e, 1, false, null, null, n, false, r, l), e[Ge] = t.current, Hn(e.nodeType === 8 ? e.parentNode : e), new Fu(t);
};
we.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0) throw typeof e.render == "function" ? Error(y(188)) : (e = Object.keys(e).join(","), Error(y(268, e)));
  return e = Ts(t), e = e === null ? null : e.stateNode, e;
};
we.flushSync = function(e) {
  return Rt(e);
};
we.hydrate = function(e, t, n) {
  if (!kl(t)) throw Error(y(200));
  return Sl(null, e, t, true, n);
};
we.hydrateRoot = function(e, t, n) {
  if (!Uu(e)) throw Error(y(405));
  var r = n != null && n.hydratedSources || null, l = false, i = "", u = oc;
  if (n != null && (n.unstable_strictMode === true && (l = true), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onRecoverableError !== void 0 && (u = n.onRecoverableError)), t = uc(t, null, e, 1, n ?? null, l, false, i, u), e[Ge] = t.current, Hn(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(n, l);
  return new wl(t);
};
we.render = function(e, t, n) {
  if (!kl(t)) throw Error(y(200));
  return Sl(null, e, t, false, n);
};
we.unmountComponentAtNode = function(e) {
  if (!kl(e)) throw Error(y(40));
  return e._reactRootContainer ? (Rt(function() {
    Sl(null, null, e, false, function() {
      e._reactRootContainer = null, e[Ge] = null;
    });
  }), true) : false;
};
we.unstable_batchedUpdates = Ru;
we.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!kl(n)) throw Error(y(200));
  if (e == null || e._reactInternals === void 0) throw Error(y(38));
  return Sl(e, t, n, false, r);
};
we.version = "18.3.1-next-f1338f8080-20240426";
function sc() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(sc);
  } catch (e) {
    console.error(e);
  }
}
sc(), ss.exports = we;
var Ud = ss.exports, Xo = Ud;
ql.createRoot = Xo.createRoot, ql.hydrateRoot = Xo.hydrateRoot;
const Ad = [{ id: 1, title: "Kap\u0131 #1 \u2013 Uyan\u0131\u015F", question: "\u201CFirst key, the master is.\u201D Tek kelime?", hint1: "Star Wars", hint2: "Yoda" }, { id: 2, title: "Kap\u0131 #2 \u2013 Yarat\u0131k", question: "Oyunu yapan ki\u015Fiyi en \xE7ok benzetti\u011Fin kedi?(cinsini sormuyorum)", hint1: "Ate\u015F", hint2: "Ev yakan kedi" }, { id: 3, title: "Kap\u0131 #3 \u2013 Fitne", question: "S\xFCrekli fitne ve fesatl\u0131k yapan, kendini k\xFC\xE7\xFCk da\u011Flar\u0131 yaratm\u0131\u015F gibi g\xF6ren ki\u015Fiye ne ad verilir?", hint1: "K\xF6t\xFC", hint2: "Deccal" }, { id: 4, title: "Kap\u0131 #4 \u2013 Saplant\u0131", question: "Kedisini kendisinin do\u011Furdu\u011Funa inanan, psikolojisi bozuk kad\u0131n\u0131n kedisini anlat\u0131rken kedisine kulland\u0131\u011F\u0131 s\u0131fat nedir?", hint1: "Baby Yoda", hint2: "\xC7ok tatl\u0131" }, { id: 5, title: "Kap\u0131 #5 \u2013 H\u0131rs", question: "Mepsan tarihi boyunca her pozisyonda iddias\u0131n\u0131 kan\u0131tlamak i\xE7in her yolu deneyen, h\u0131rs\u0131yla tan\u0131nan ki\u015Filere ne ad verilir?", hint1: "Nefret", hint2: "K\xFCrt" }, { id: 6, title: "Kap\u0131 #6 \u2013 Varl\u0131k", question: "Varl\u0131\u011F\u0131 olay, yoklu\u011Fu sana koyar. Kimdir bu?", hint1: "\u0130sim", hint2: "Aziz" }, { id: 7, title: "Kap\u0131 #7 \u2013 \u015Eifreleme", question: "\u{1F404} \u2796 \u26AA\u26AA  +  \u{1F3E5} \u2139\uFE0F \u{1F455}  +  #\uFE0F\u20E35\uFE0F\u20E30\uFE0F\u20E3 \u{1F9EA} \u{1F524}", hint1: "\xC7\xF6z", hint2: "Muhittin" }, { id: 8, title: "Kap\u0131 #8 \u2013 Melez", question: "Bu \xE7ocuk, hangi iki ki\u015Finin birle\u015Fimi?", hint1: "salaklar", hint2: "Sevcan-Fuat", image: "/src/assets/data/gate8_child.png" }, { id: 9, title: "Kap\u0131 #9 \u2013 Lakap", question: "Oyunu kuran ki\u015Fiye s\xF6ylenen lakaplardan biri nedir?", hint1: "\u0130sve\xE7", hint2: "\xC7ingene" }, { id: 10, title: "Kap\u0131 #10 \u2013 Kimlik", question: "Bu kap\u0131 seni ya\u015Famak istedi\u011Fin eve g\xF6t\xFCrecek.Nerede bu ev?", hint1: "Tatil", hint2: "Deniz Kenar\u0131" }];
let xe, ll = 0, _n = null;
function Jl() {
  return (_n === null || _n.byteLength === 0) && (_n = new Uint8Array(xe.memory.buffer)), _n;
}
const On = new TextEncoder();
"encodeInto" in On || (On.encodeInto = function(e, t) {
  const n = On.encode(e);
  return t.set(n), { read: e.length, written: n.length };
});
function Zo(e, t, n) {
  if (n === void 0) {
    const o = On.encode(e), s = t(o.length, 1) >>> 0;
    return Jl().subarray(s, s + o.length).set(o), ll = o.length, s;
  }
  let r = e.length, l = t(r, 1) >>> 0;
  const i = Jl();
  let u = 0;
  for (; u < r; u++) {
    const o = e.charCodeAt(u);
    if (o > 127) break;
    i[l + u] = o;
  }
  if (u !== r) {
    u !== 0 && (e = e.slice(u)), l = n(l, r, r = u + e.length * 3, 1) >>> 0;
    const o = Jl().subarray(l + u, l + r), s = On.encodeInto(e, o);
    u += s.written, l = n(l, r, u, 1) >>> 0;
  }
  return ll = u, l;
}
function $d(e, t, n) {
  const r = Zo(t, xe.__wbindgen_malloc, xe.__wbindgen_realloc), l = ll, i = Zo(n, xe.__wbindgen_malloc, xe.__wbindgen_realloc), u = ll;
  return xe.check_answer(e, r, l, i, u) !== 0;
}
const Bd = /* @__PURE__ */ new Set(["basic", "cors", "default"]);
async function Vd(e, t) {
  if (typeof Response == "function" && e instanceof Response) {
    if (typeof WebAssembly.instantiateStreaming == "function") try {
      return await WebAssembly.instantiateStreaming(e, t);
    } catch (r) {
      if (e.ok && Bd.has(e.type) && e.headers.get("Content-Type") !== "application/wasm") console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", r);
      else throw r;
    }
    const n = await e.arrayBuffer();
    return await WebAssembly.instantiate(n, t);
  } else {
    const n = await WebAssembly.instantiate(e, t);
    return n instanceof WebAssembly.Instance ? { instance: n, module: e } : n;
  }
}
function Hd() {
  const e = {};
  return e.wbg = {}, e.wbg.__wbindgen_init_externref_table = function() {
    const t = xe.__wbindgen_externrefs, n = t.grow(4);
    t.set(0, void 0), t.set(n + 0, void 0), t.set(n + 1, null), t.set(n + 2, true), t.set(n + 3, false);
  }, e;
}
function Wd(e, t) {
  return xe = e.exports, il.__wbindgen_wasm_module = t, _n = null, xe.__wbindgen_start(), xe;
}
async function il(e) {
  if (xe !== void 0) return xe;
  typeof e < "u" && (Object.getPrototypeOf(e) === Object.prototype ? { module_or_path: e } = e : console.warn("using deprecated parameters for the initialization function; pass a single object instead")), typeof e > "u" && (e = new URL("/assets/rustica_core_bg-JY9feDcH.wasm", import.meta.url));
  const t = Hd();
  (typeof e == "string" || typeof Request == "function" && e instanceof Request || typeof URL == "function" && e instanceof URL) && (e = fetch(e));
  const { instance: n, module: r } = await Vd(await e, t);
  return Wd(n, r);
}
function Qd({ gate: e, onClose: t, onCorrect: n, playerName: r = "codomer" }) {
  const [l, i] = K.useState(""), [u, o] = K.useState(0), s = K.useRef(null);
  K.useEffect(() => {
    s.current || (s.current = il());
  }, []);
  function d(m, p) {
    const g = document.createElement("div");
    g.textContent = m, g.className = `funny-toast ${p}`, document.body.appendChild(g), setTimeout(() => g.remove(), 2500);
  }
  async function h() {
    if (await (s.current ?? (s.current = il())), $d(e.id, l, r)) {
      n();
      const p = ["Do\u011Fru! \u{1F9E0} Zeka s\u0131n\u0131rlar\u0131n\u0131 zorluyorsun!", "Bravo! \u{1F6AA} Kap\u0131 a\xE7\u0131ld\u0131\u2026 i\xE7eri gir.", "M\xFCkemmel! \u{1F4AB} Beyin h\xFCcreleri dans ediyor.", "Harika i\u015F! \u{1F513} Bu cevap tarih yazd\u0131.", "Ooo! \u{1F9D9}\u200D\u2642\uFE0F Bilgelik sende ak\u0131yor resmen.", "Yine do\u011Fru! \u{1F44F} Yoda gurur duyuyor.", "Efsane! \u26A1 Zeka seviyen %9000 \xFCst\xFC!", "Boom \u{1F4A5} Do\u011Fru! Kod bile alk\u0131\u015Flad\u0131 seni.", "Kap\u0131 a\xE7\u0131ld\u0131! \u{1F511} De\u011Ferin artt\u0131.", "Seninle oyun bile rekabet edemez \u{1F60E}"];
      d(p[Math.floor(Math.random() * p.length)], "success");
    } else {
      const p = ["Yanl\u0131\u015F... ama \u015F\u0131k bir denemeydi \u{1F605}", "Hmm, kedi bile g\xFCld\xFC \u{1F431}", "Yanl\u0131\u015F... ama az kald\u0131! \u{1F9E9}", "Bu cevap ba\u015Fka evrende do\u011Fru olabilir \u{1F30C}", "Baby Yoda \xFCz\xFCld\xFC \u{1F622}", "Kediye sor istersen, o belki bilir \u{1F63C}", "Hatal\u0131... ama mizah\u0131n yerinde \u{1F602}", "Tekrar dene, kahve al gel \u2615", "Yine olmad\u0131... ama denemek g\xFCzeldir \u{1F4AA}", "Yakla\u015Ft\u0131n ama kap\u0131 hala kilitli \u{1F512}"];
      d(p[Math.floor(Math.random() * p.length)], "error");
    }
  }
  return z.jsx("div", { className: "modal", onClick: t, children: z.jsxs("div", { className: "dialog", onClick: (m) => m.stopPropagation(), children: [z.jsx("h3", { children: e.title }), z.jsx("p", { style: { whiteSpace: "pre-wrap" }, children: e.question }), e.image && z.jsx("img", { src: e.image, alt: e.title, className: "gate-image", loading: "eager" }), z.jsx("input", { autoFocus: true, placeholder: "Cevab\u0131n\u2026", value: l, onChange: (m) => i(m.target.value), onKeyDown: (m) => m.key === "Enter" && h() }), z.jsxs("div", { className: "row", children: [z.jsx("button", { onClick: () => o((m) => Math.min(2, m + 1)), children: "\u0130pucu" }), z.jsx("button", { onClick: h, children: "G\xF6nder" }), z.jsx("button", { onClick: t, children: "Kapat" })] }), u >= 1 && z.jsxs("div", { className: "hint", children: ["\u{1F4A1} ", e.hint1] }), u >= 2 && z.jsxs("div", { className: "hint", children: ["\u{1F4A1} ", e.hint2] })] }) });
}
const Ue = 15;
function Kd() {
  const e = Array.from({ length: Ue }, () => Array.from({ length: Ue }, () => "wall"));
  for (let n = 1; n < Ue - 1; n++) for (let r = 1; r < Ue - 1; r++) e[n][r] = "path";
  return [[2, 2], [4, 3], [6, 4], [8, 5], [10, 6], [11, 8], [9, 9], [7, 10], [5, 11], [3, 12]].forEach(([n, r]) => {
    e[r][n] = "gate";
  }), e;
}
function Yd() {
  const [e, t] = K.useState(false), [n] = K.useState(Kd), [r, l] = K.useState({ x: 1, y: 1 }), [i, u] = K.useState(0), [o, s] = K.useState(null), [d, h] = K.useState(false), [m, p] = K.useState(false), g = K.useMemo(() => {
    const P = [];
    let c = 0;
    for (let a = 0; a < Ue; a++) for (let f = 0; f < Ue; f++) n[a][f] === "gate" && (c++, P.push({ id: c, x: f, y: a }));
    return P;
  }, [n]);
  K.useEffect(() => {
    (async () => (await il(), t(true)))();
  }, []), K.useEffect(() => {
    if (i >= 10 && !d) {
      p(true);
      const P = setTimeout(() => h(true), 2e3);
      return () => clearTimeout(P);
    }
  }, [i, d]);
  function k() {
    const P = document.createElement("div");
    P.className = "hud-warning", P.innerText = "\u{1F6AB} Hen\xFCz bu kap\u0131ya eri\u015Femezsin. \xD6ncekini \xE7\xF6zmelisin!", document.body.appendChild(P), setTimeout(() => P.remove(), 2200);
  }
  function w(P, c) {
    const a = r.x + P, f = r.y + c;
    if (a < 0 || f < 0 || a >= Ue || f >= Ue) return;
    const v = n[f][a];
    if (v !== "wall" && (l({ x: a, y: f }), v === "gate")) {
      const S = g.find((C) => C.x === a && C.y === f);
      if (!S) return;
      const x = i + 1;
      S.id === x ? s(x) : S.id < x ? alert("Bu kap\u0131y\u0131 zaten ge\xE7tin \u{1F513}") : k();
    }
  }
  return K.useEffect(() => {
    function P(c) {
      o || (c.key === "ArrowUp" ? w(0, -1) : c.key === "ArrowDown" ? w(0, 1) : c.key === "ArrowLeft" ? w(-1, 0) : c.key === "ArrowRight" && w(1, 0));
    }
    return window.addEventListener("keydown", P), () => window.removeEventListener("keydown", P);
  }, [r, o]), e ? z.jsxs("div", { style: { position: "relative" }, children: [z.jsxs("div", { className: "hud", children: [z.jsxs("span", { className: "badge", children: ["Konum: (", r.x, ",", r.y, ")"] }), z.jsxs("span", { className: "badge", children: ["\u0130lerleme: ", i, "/10"] }), z.jsx("span", { className: "badge", children: "Kap\u0131ya git ve soruyu \xE7\xF6z!" })] }), z.jsx("div", { className: "grid", children: Array.from({ length: Ue }).map((P, c) => Array.from({ length: Ue }).map((a, f) => {
    let v = n[c][f];
    if (f === r.x && c === r.y) return z.jsx("div", { className: "cell player", children: z.jsx("img", { src: "/src/assets/character.png", alt: "Player", className: "player-img" }) }, `${f}-${c}`);
    if (n[c][f] === "gate") {
      const S = g.find((x) => x.x === f && x.y === c);
      S && S.id <= i && (v = "path");
    }
    return z.jsx("div", { className: `cell ${v}` }, `${f}-${c}`);
  })) }), m && z.jsx("div", { className: "final-light" }), z.jsxs("div", { className: "controls", children: [z.jsx("span", { className: "spacer" }), z.jsx("button", { onClick: () => w(0, -1), children: "\u2191" }), z.jsx("span", { className: "spacer" }), z.jsx("button", { onClick: () => w(-1, 0), children: "\u2190" }), z.jsx("span", { className: "empty" }), z.jsx("button", { onClick: () => w(1, 0), children: "\u2192" }), z.jsx("span", { className: "spacer" }), z.jsx("button", { onClick: () => w(0, 1), children: "\u2193" }), z.jsx("span", { className: "spacer" })] }), o && z.jsx(Qd, { gate: Ad[o - 1], onClose: () => s(null), onCorrect: () => {
    u((P) => P + 1), s(null);
  } }), d && z.jsx("div", { className: "modal", onClick: () => h(false), children: z.jsxs("div", { className: "dialog final-dialog", onClick: (P) => P.stopPropagation(), children: [z.jsx("h3", { children: "Son Mesaj" }), (() => {
    const P = ["Yolun sonuna geldin.", "Her kap\u0131n\u0131n ard\u0131nda bir par\xE7a ger\xE7ek, bir par\xE7a sen vard\u0131.", "", "Baz\u0131lar\u0131n\u0131 kolay ge\xE7tin, baz\u0131lar\u0131nda tak\u0131ld\u0131n\u2026", "Ama hi\xE7birinde vazge\xE7medin.", "", "\xC7\xFCnk\xFC bu oyunun cevab\u0131 sadece kelimelerde de\u011Fildi.", "Her soruda biraz an\u0131, biraz his, biraz sen gizliydi.", "", "Anlam\u0131 ararken fark ettin;", "Yolun ta\u015Flar\u0131n\u0131 biz de\u011Fil, an\u0131lar dizmi\u015Fti.", "Her ad\u0131mda bir tebess\xFCm, her durakta bir iz vard\u0131.", "", "Ve sonunda anlad\u0131n:", "\u2018De\u011Fer.\u2019", "Kimin g\xF6rd\xFC\u011F\xFC, kimin unuttu\u011Fu fark etmez.", "Senin de\u011Ferini hi\xE7bir mesafe, hi\xE7bir sessizlik eksiltemez.", "Te\u015Fekk\xFCr ederim.", "Bu yolculu\u011Fu benimle tamamlad\u0131\u011F\u0131n i\xE7in.", "", "\u0130yi ki vars\u0131n.", "\u0130yi ki do\u011Fdun.", "Ve unutma...", "Baz\u0131 sistemler \xE7\xF6ker, baz\u0131 kodlar bozulur.", "Ama ger\xE7ekler asla silinmez:", "Sen \xF6zelsin.", "Ve hep \xF6yle kalacaks\u0131n."];
    function c() {
      const [a, f] = K.useState("");
      return K.useEffect(() => {
        if (!d) return;
        const v = P.join(`
`);
        let S = 0;
        const C = setInterval(() => {
          f(v.slice(0, S++)), S > v.length && clearInterval(C);
        }, 40);
        return () => clearInterval(C);
      }, [d]), z.jsxs("pre", { className: "final-typewriter", children: [a, z.jsx("span", { className: "caret" })] });
    }
    return z.jsx(c, {});
  })(), z.jsx("div", { className: "row", style: { justifyContent: "center", marginTop: 12 }, children: z.jsx("button", { onClick: () => h(false), children: "Kapat" }) })] }) })] }) : z.jsx("div", { children: "WASM y\xFCkleniyor\u2026" });
}
function Gd() {
  return z.jsxs("div", { className: "wrap", children: [z.jsxs("header", { children: [z.jsx("h1", { children: "Rustica: The Quantum Labyrinth" }), z.jsx("p", { className: "sub", children: "10 kap\u0131l\u0131 bulmaca. Kap\u0131ya geldi\u011Finde soru a\xE7\u0131l\u0131r; do\u011Fru cevapla ilerle." })] }), z.jsx(Yd, {}), z.jsx("footer", { className: "foot", children: z.jsxs("small", { children: ["\xA9 ", (/* @__PURE__ */ new Date()).getFullYear(), " Rustica"] }) })] });
}
ql.createRoot(document.getElementById("root")).render(z.jsx(Nc.StrictMode, { children: z.jsx(Gd, {}) }));
