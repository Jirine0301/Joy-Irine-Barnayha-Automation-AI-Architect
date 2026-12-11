// \0rolldown/runtime.js
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), s = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (let c of r(i)) !a.call(e, c) && c !== o && (s = n(i, c), t(e, c, {
		get: s && s.get && !s.configurable ? s.get : () => i[c],
		enumerable: !s || s.enumerable
	}));
	return e;
}, c = (n, r, o) => (o = n == null ? {} : e(i(n)), s(r || !n || !n.__esModule || !a.call(n, "default") ? t(o, "default", {
	value: n,
	enumerable: !0
}) : o, n)), l = /* @__PURE__ */ o(((e) => {
	var t = Symbol.for("react.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.provider"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.iterator;
	function p(e) {
		return typeof e != "object" || !e ? null : (e = f && e[f] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var m = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, h = Object.assign, g = {};
	function _(e, t, n) {
		this.props = e, this.context = t, this.refs = g, this.updater = n || m;
	}
	_.prototype.isReactComponent = {}, _.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, _.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function v() {}
	v.prototype = _.prototype;
	function y(e, t, n) {
		this.props = e, this.context = t, this.refs = g, this.updater = n || m;
	}
	var b = y.prototype = new v();
	b.constructor = y, h(b, _.prototype), b.isPureReactComponent = !0;
	var x = Array.isArray, S = Object.prototype.hasOwnProperty, C = { current: null }, w = {
		key: !0,
		ref: !0,
		__self: !0,
		__source: !0
	};
	function T(e, n, r) {
		var i, a = {}, o = null, s = null;
		if (n != null) for (i in n.ref !== void 0 && (s = n.ref), n.key !== void 0 && (o = "" + n.key), n) S.call(n, i) && !w.hasOwnProperty(i) && (a[i] = n[i]);
		var c = arguments.length - 2;
		if (c === 1) a.children = r;
		else if (1 < c) {
			for (var l = Array(c), u = 0; u < c; u++) l[u] = arguments[u + 2];
			a.children = l;
		}
		if (e && e.defaultProps) for (i in c = e.defaultProps, c) a[i] === void 0 && (a[i] = c[i]);
		return {
			$$typeof: t,
			type: e,
			key: o,
			ref: s,
			props: a,
			_owner: C.current
		};
	}
	function E(e, n) {
		return {
			$$typeof: t,
			type: e.type,
			key: n,
			ref: e.ref,
			props: e.props,
			_owner: e._owner
		};
	}
	function D(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function ee(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var te = /\/+/g;
	function ne(e, t) {
		return typeof e == "object" && e && e.key != null ? ee("" + e.key) : t.toString(36);
	}
	function re(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n: c = !0;
			}
		}
		if (c) return c = e, o = o(c), e = a === "" ? "." + ne(c, 0) : a, x(o) ? (i = "", e != null && (i = e.replace(te, "$&/") + "/"), re(o, r, i, "", function(e) {
			return e;
		})) : o != null && (D(o) && (o = E(o, i + (!o.key || c && c.key === o.key ? "" : ("" + o.key).replace(te, "$&/") + "/") + e)), r.push(o)), 1;
		if (c = 0, a = a === "" ? "." : a + ":", x(e)) for (var l = 0; l < e.length; l++) {
			s = e[l];
			var u = a + ne(s, l);
			c += re(s, r, i, u, o);
		}
		else if (u = p(e), typeof u == "function") for (e = u.call(e), l = 0; !(s = e.next()).done;) s = s.value, u = a + ne(s, l++), c += re(s, r, i, u, o);
		else if (s === "object") throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		return c;
	}
	function O(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return re(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function k(e) {
		if (e._status === -1) {
			var t = e._result;
			t = t(), t.then(function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = t);
			}, function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = t);
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var A = { current: null }, ie = { transition: null }, ae = {
		ReactCurrentDispatcher: A,
		ReactCurrentBatchConfig: ie,
		ReactCurrentOwner: C
	};
	function oe() {
		throw Error("act(...) is not supported in production builds of React.");
	}
	e.Children = {
		map: O,
		forEach: function(e, t, n) {
			O(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return O(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return O(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!D(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	}, e.Component = _, e.Fragment = r, e.Profiler = a, e.PureComponent = y, e.StrictMode = i, e.Suspense = l, e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ae, e.act = oe, e.cloneElement = function(e, n, r) {
		if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
		var i = h({}, e.props), a = e.key, o = e.ref, s = e._owner;
		if (n != null) {
			if (n.ref !== void 0 && (o = n.ref, s = C.current), n.key !== void 0 && (a = "" + n.key), e.type && e.type.defaultProps) var c = e.type.defaultProps;
			for (l in n) S.call(n, l) && !w.hasOwnProperty(l) && (i[l] = n[l] === void 0 && c !== void 0 ? c[l] : n[l]);
		}
		var l = arguments.length - 2;
		if (l === 1) i.children = r;
		else if (1 < l) {
			c = Array(l);
			for (var u = 0; u < l; u++) c[u] = arguments[u + 2];
			i.children = c;
		}
		return {
			$$typeof: t,
			type: e.type,
			key: a,
			ref: o,
			props: i,
			_owner: s
		};
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null,
			_defaultValue: null,
			_globalName: null
		}, e.Provider = {
			$$typeof: o,
			_context: e
		}, e.Consumer = e;
	}, e.createElement = T, e.createFactory = function(e) {
		var t = T.bind(null, e);
		return t.type = e, t;
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = D, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: k
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = function(e) {
		var t = ie.transition;
		ie.transition = {};
		try {
			e();
		} finally {
			ie.transition = t;
		}
	}, e.unstable_act = oe, e.useCallback = function(e, t) {
		return A.current.useCallback(e, t);
	}, e.useContext = function(e) {
		return A.current.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e) {
		return A.current.useDeferredValue(e);
	}, e.useEffect = function(e, t) {
		return A.current.useEffect(e, t);
	}, e.useId = function() {
		return A.current.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return A.current.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return A.current.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return A.current.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return A.current.useMemo(e, t);
	}, e.useReducer = function(e, t, n) {
		return A.current.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return A.current.useRef(e);
	}, e.useState = function(e) {
		return A.current.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return A.current.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return A.current.useTransition();
	}, e.version = "18.3.1";
})), u = /* @__PURE__ */ o(((e, t) => {
	t.exports = l();
})), d = /* @__PURE__ */ o(((e) => {
	function t(e, t) {
		var n = e.length;
		for (e.push(t); 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = typeof setTimeout == "function" ? setTimeout : null, _ = typeof clearTimeout == "function" ? clearTimeout : null, v = typeof setImmediate < "u" ? setImmediate : null;
	typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
	function y(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function b(e) {
		if (h = !1, y(e), !m) {
			if (n(c) !== null) m = !0, O(x);
			else {
				var t = n(l);
				t !== null && k(b, t.startTime - e);
			}
		}
	}
	function x(t, i) {
		m = !1, h && (h = !1, _(w), w = -1), p = !0;
		var a = f;
		try {
			for (y(i), d = n(c); d !== null && (!(d.expirationTime > i) || t && !D());) {
				var o = d.callback;
				if (typeof o == "function") {
					d.callback = null, f = d.priorityLevel;
					var s = o(d.expirationTime <= i);
					i = e.unstable_now(), typeof s == "function" ? d.callback = s : d === n(c) && r(c), y(i);
				} else r(c);
				d = n(c);
			}
			if (d !== null) var u = !0;
			else {
				var g = n(l);
				g !== null && k(b, g.startTime - i), u = !1;
			}
			return u;
		} finally {
			d = null, f = a, p = !1;
		}
	}
	var S = !1, C = null, w = -1, T = 5, E = -1;
	function D() {
		return !(e.unstable_now() - E < T);
	}
	function ee() {
		if (C !== null) {
			var t = e.unstable_now();
			E = t;
			var n = !0;
			try {
				n = C(!0, t);
			} finally {
				n ? te() : (S = !1, C = null);
			}
		} else S = !1;
	}
	var te;
	if (typeof v == "function") te = function() {
		v(ee);
	};
	else if (typeof MessageChannel < "u") {
		var ne = new MessageChannel(), re = ne.port2;
		ne.port1.onmessage = ee, te = function() {
			re.postMessage(null);
		};
	} else te = function() {
		g(ee, 0);
	};
	function O(e) {
		C = e, S || (S = !0, te());
	}
	function k(t, n) {
		w = g(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_continueExecution = function() {
		m || p || (m = !0, O(x));
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : T = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_getFirstCallbackNode = function() {
		return n(c);
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_pauseExecution = function() {}, e.unstable_requestPaint = function() {}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 0x3fffffff;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (_(w), w = -1) : h = !0, k(b, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, O(x))), r;
	}, e.unstable_shouldYield = D, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), f = /* @__PURE__ */ o(((e, t) => {
	t.exports = d();
})), p = /* @__PURE__ */ o(((e) => {
	var t = u(), n = f();
	function r(e) {
		for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	var i = /* @__PURE__ */ new Set(), a = {};
	function o(e, t) {
		s(e, t), s(e + "Capture", t);
	}
	function s(e, t) {
		for (a[e] = t, e = 0; e < t.length; e++) i.add(t[e]);
	}
	var c = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, l = Object.prototype.hasOwnProperty, d = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, p = {}, m = {};
	function h(e) {
		return l.call(m, e) ? !0 : l.call(p, e) ? !1 : d.test(e) ? m[e] = !0 : (p[e] = !0, !1);
	}
	function g(e, t, n, r) {
		if (n !== null && n.type === 0) return !1;
		switch (typeof t) {
			case "function":
			case "symbol": return !0;
			case "boolean": return r ? !1 : n === null ? (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-") : !n.acceptsBooleans;
			default: return !1;
		}
	}
	function _(e, t, n, r) {
		if (t == null || g(e, t, n, r)) return !0;
		if (r) return !1;
		if (n !== null) switch (n.type) {
			case 3: return !t;
			case 4: return !1 === t;
			case 5: return isNaN(t);
			case 6: return isNaN(t) || 1 > t;
		}
		return !1;
	}
	function v(e, t, n, r, i, a, o) {
		this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = i, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = a, this.removeEmptyString = o;
	}
	var y = {};
	"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
		y[e] = new v(e, 0, !1, e, null, !1, !1);
	}), [
		["acceptCharset", "accept-charset"],
		["className", "class"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"]
	].forEach(function(e) {
		var t = e[0];
		y[t] = new v(t, 1, !1, e[1], null, !1, !1);
	}), [
		"contentEditable",
		"draggable",
		"spellCheck",
		"value"
	].forEach(function(e) {
		y[e] = new v(e, 2, !1, e.toLowerCase(), null, !1, !1);
	}), [
		"autoReverse",
		"externalResourcesRequired",
		"focusable",
		"preserveAlpha"
	].forEach(function(e) {
		y[e] = new v(e, 2, !1, e, null, !1, !1);
	}), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
		y[e] = new v(e, 3, !1, e.toLowerCase(), null, !1, !1);
	}), [
		"checked",
		"multiple",
		"muted",
		"selected"
	].forEach(function(e) {
		y[e] = new v(e, 3, !0, e, null, !1, !1);
	}), ["capture", "download"].forEach(function(e) {
		y[e] = new v(e, 4, !1, e, null, !1, !1);
	}), [
		"cols",
		"rows",
		"size",
		"span"
	].forEach(function(e) {
		y[e] = new v(e, 6, !1, e, null, !1, !1);
	}), ["rowSpan", "start"].forEach(function(e) {
		y[e] = new v(e, 5, !1, e.toLowerCase(), null, !1, !1);
	});
	var b = /[\-:]([a-z])/g;
	function x(e) {
		return e[1].toUpperCase();
	}
	"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
		var t = e.replace(b, x);
		y[t] = new v(t, 1, !1, e, null, !1, !1);
	}), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
		var t = e.replace(b, x);
		y[t] = new v(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
	}), [
		"xml:base",
		"xml:lang",
		"xml:space"
	].forEach(function(e) {
		var t = e.replace(b, x);
		y[t] = new v(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
	}), ["tabIndex", "crossOrigin"].forEach(function(e) {
		y[e] = new v(e, 1, !1, e.toLowerCase(), null, !1, !1);
	}), y.xlinkHref = new v("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), [
		"src",
		"href",
		"action",
		"formAction"
	].forEach(function(e) {
		y[e] = new v(e, 1, !1, e.toLowerCase(), null, !0, !0);
	});
	function S(e, t, n, r) {
		var i = y.hasOwnProperty(t) ? y[t] : null;
		(i === null ? r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N" : i.type !== 0) && (_(t, n, i, r) && (n = null), r || i === null ? h(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : i.mustUseProperty ? e[i.propertyName] = n === null ? i.type !== 3 && "" : n : (t = i.attributeName, r = i.attributeNamespace, n === null ? e.removeAttribute(t) : (i = i.type, n = i === 3 || i === 4 && !0 === n ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
	}
	var C = t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, w = Symbol.for("react.element"), T = Symbol.for("react.portal"), E = Symbol.for("react.fragment"), D = Symbol.for("react.strict_mode"), ee = Symbol.for("react.profiler"), te = Symbol.for("react.provider"), ne = Symbol.for("react.context"), re = Symbol.for("react.forward_ref"), O = Symbol.for("react.suspense"), k = Symbol.for("react.suspense_list"), A = Symbol.for("react.memo"), ie = Symbol.for("react.lazy"), ae = Symbol.for("react.offscreen"), oe = Symbol.iterator;
	function j(e) {
		return typeof e != "object" || !e ? null : (e = oe && e[oe] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var M = Object.assign, se;
	function ce(e) {
		if (se === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			se = t && t[1] || "";
		}
		return "\n" + se + e;
	}
	var N = !1;
	function le(e, t) {
		if (!e || N) return "";
		N = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			if (t) {
				if (t = function() {
					throw Error();
				}, Object.defineProperty(t.prototype, "props", { set: function() {
					throw Error();
				} }), typeof Reflect == "object" && Reflect.construct) {
					try {
						Reflect.construct(t, []);
					} catch (e) {
						var r = e;
					}
					Reflect.construct(e, [], t);
				} else {
					try {
						t.call();
					} catch (e) {
						r = e;
					}
					e.call(t.prototype);
				}
			} else {
				try {
					throw Error();
				} catch (e) {
					r = e;
				}
				e();
			}
		} catch (t) {
			if (t && r && typeof t.stack == "string") {
				for (var i = t.stack.split("\n"), a = r.stack.split("\n"), o = i.length - 1, s = a.length - 1; 1 <= o && 0 <= s && i[o] !== a[s];) s--;
				for (; 1 <= o && 0 <= s; o--, s--) if (i[o] !== a[s]) {
					if (o !== 1 || s !== 1) do
						if (o--, s--, 0 > s || i[o] !== a[s]) {
							var c = "\n" + i[o].replace(" at new ", " at ");
							return e.displayName && c.includes("<anonymous>") && (c = c.replace("<anonymous>", e.displayName)), c;
						}
					while (1 <= o && 0 <= s);
					break;
				}
			}
		} finally {
			N = !1, Error.prepareStackTrace = n;
		}
		return (e = e ? e.displayName || e.name : "") ? ce(e) : "";
	}
	function P(e) {
		switch (e.tag) {
			case 5: return ce(e.type);
			case 16: return ce("Lazy");
			case 13: return ce("Suspense");
			case 19: return ce("SuspenseList");
			case 0:
			case 2:
			case 15: return e = le(e.type, !1), e;
			case 11: return e = le(e.type.render, !1), e;
			case 1: return e = le(e.type, !0), e;
			default: return "";
		}
	}
	function F(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case E: return "Fragment";
			case T: return "Portal";
			case ee: return "Profiler";
			case D: return "StrictMode";
			case O: return "Suspense";
			case k: return "SuspenseList";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case ne: return (e.displayName || "Context") + ".Consumer";
			case te: return (e._context.displayName || "Context") + ".Provider";
			case re:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")");
			case A: return t = e.displayName || null, t === null ? F(e.type) || "Memo" : t;
			case ie:
				t = e._payload, e = e._init;
				try {
					return F(e(t));
				} catch {}
		}
		return null;
	}
	function ue(e) {
		var t = e.type;
		switch (e.tag) {
			case 24: return "Cache";
			case 9: return (t.displayName || "Context") + ".Consumer";
			case 10: return (t._context.displayName || "Context") + ".Provider";
			case 18: return "DehydratedFragment";
			case 11: return e = t.render, e = e.displayName || e.name || "", t.displayName || (e === "" ? "ForwardRef" : "ForwardRef(" + e + ")");
			case 7: return "Fragment";
			case 5: return t;
			case 4: return "Portal";
			case 3: return "Root";
			case 6: return "Text";
			case 16: return F(t);
			case 8: return t === D ? "StrictMode" : "Mode";
			case 22: return "Offscreen";
			case 12: return "Profiler";
			case 21: return "Scope";
			case 13: return "Suspense";
			case 19: return "SuspenseList";
			case 25: return "TracingMarker";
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
	function I(e) {
		switch (typeof e) {
			case "boolean":
			case "number":
			case "string":
			case "undefined":
			case "object": return e;
			default: return "";
		}
	}
	function de(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function fe(e) {
		var t = de(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
		if (!e.hasOwnProperty(t) && n !== void 0 && typeof n.get == "function" && typeof n.set == "function") {
			var i = n.get, a = n.set;
			return Object.defineProperty(e, t, {
				configurable: !0,
				get: function() {
					return i.call(this);
				},
				set: function(e) {
					r = "" + e, a.call(this, e);
				}
			}), Object.defineProperty(e, t, { enumerable: n.enumerable }), {
				getValue: function() {
					return r;
				},
				setValue: function(e) {
					r = "" + e;
				},
				stopTracking: function() {
					e._valueTracker = null, delete e[t];
				}
			};
		}
	}
	function pe(e) {
		e._valueTracker ||= fe(e);
	}
	function me(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = de(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n && (t.setValue(e), !0);
	}
	function he(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function ge(e, t) {
		return M({}, t, {
			defaultChecked: void 0,
			defaultValue: void 0,
			value: void 0,
			checked: t.checked ?? e._wrapperState.initialChecked
		});
	}
	function _e(e, t) {
		var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked == null ? t.defaultChecked : t.checked;
		n = I(t.value == null ? n : t.value), e._wrapperState = {
			initialChecked: r,
			initialValue: n,
			controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null
		};
	}
	function ve(e, t) {
		t = t.checked, t != null && S(e, "checked", t, !1);
	}
	function ye(e, t) {
		ve(e, t);
		var n = I(t.value), r = t.type;
		if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
		else if (r === "submit" || r === "reset") {
			e.removeAttribute("value");
			return;
		}
		t.hasOwnProperty("value") ? xe(e, t.type, n) : t.hasOwnProperty("defaultValue") && xe(e, t.type, I(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
	}
	function be(e, t, n) {
		if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
			var r = t.type;
			if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
			t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
		}
		n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
	}
	function xe(e, t, n) {
		(t !== "number" || he(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
	}
	var Se = Array.isArray;
	function L(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + I(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function Ce(e, t) {
		if (t.dangerouslySetInnerHTML != null) throw Error(r(91));
		return M({}, t, {
			value: void 0,
			defaultValue: void 0,
			children: "" + e._wrapperState.initialValue
		});
	}
	function we(e, t) {
		var n = t.value;
		if (n == null) {
			if (n = t.children, t = t.defaultValue, n != null) {
				if (t != null) throw Error(r(92));
				if (Se(n)) {
					if (1 < n.length) throw Error(r(93));
					n = n[0];
				}
				t = n;
			}
			t ??= "", n = t;
		}
		e._wrapperState = { initialValue: I(n) };
	}
	function Te(e, t) {
		var n = I(t.value), r = I(t.defaultValue);
		n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
	}
	function Ee(e) {
		var t = e.textContent;
		t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
	}
	function De(e) {
		switch (e) {
			case "svg": return "http://www.w3.org/2000/svg";
			case "math": return "http://www.w3.org/1998/Math/MathML";
			default: return "http://www.w3.org/1999/xhtml";
		}
	}
	function Oe(e, t) {
		return e == null || e === "http://www.w3.org/1999/xhtml" ? De(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
	}
	var ke, Ae = function(e) {
		return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, i) {
			MSApp.execUnsafeLocalFunction(function() {
				return e(t, n, r, i);
			});
		} : e;
	}(function(e, t) {
		if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
		else {
			for (ke ||= document.createElement("div"), ke.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = ke.firstChild; e.firstChild;) e.removeChild(e.firstChild);
			for (; t.firstChild;) e.appendChild(t.firstChild);
		}
	});
	function je(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var R = {
		animationIterationCount: !0,
		aspectRatio: !0,
		borderImageOutset: !0,
		borderImageSlice: !0,
		borderImageWidth: !0,
		boxFlex: !0,
		boxFlexGroup: !0,
		boxOrdinalGroup: !0,
		columnCount: !0,
		columns: !0,
		flex: !0,
		flexGrow: !0,
		flexPositive: !0,
		flexShrink: !0,
		flexNegative: !0,
		flexOrder: !0,
		gridArea: !0,
		gridRow: !0,
		gridRowEnd: !0,
		gridRowSpan: !0,
		gridRowStart: !0,
		gridColumn: !0,
		gridColumnEnd: !0,
		gridColumnSpan: !0,
		gridColumnStart: !0,
		fontWeight: !0,
		lineClamp: !0,
		lineHeight: !0,
		opacity: !0,
		order: !0,
		orphans: !0,
		tabSize: !0,
		widows: !0,
		zIndex: !0,
		zoom: !0,
		fillOpacity: !0,
		floodOpacity: !0,
		stopOpacity: !0,
		strokeDasharray: !0,
		strokeDashoffset: !0,
		strokeMiterlimit: !0,
		strokeOpacity: !0,
		strokeWidth: !0
	}, Me = [
		"Webkit",
		"ms",
		"Moz",
		"O"
	];
	Object.keys(R).forEach(function(e) {
		Me.forEach(function(t) {
			t = t + e.charAt(0).toUpperCase() + e.substring(1), R[t] = R[e];
		});
	});
	function Ne(e, t, n) {
		return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || R.hasOwnProperty(e) && R[e] ? ("" + t).trim() : t + "px";
	}
	function Pe(e, t) {
		for (var n in e = e.style, t) if (t.hasOwnProperty(n)) {
			var r = n.indexOf("--") === 0, i = Ne(n, t[n], r);
			n === "float" && (n = "cssFloat"), r ? e.setProperty(n, i) : e[n] = i;
		}
	}
	var Fe = M({ menuitem: !0 }, {
		area: !0,
		base: !0,
		br: !0,
		col: !0,
		embed: !0,
		hr: !0,
		img: !0,
		input: !0,
		keygen: !0,
		link: !0,
		meta: !0,
		param: !0,
		source: !0,
		track: !0,
		wbr: !0
	});
	function Ie(e, t) {
		if (t) {
			if (Fe[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(r(137, e));
			if (t.dangerouslySetInnerHTML != null) {
				if (t.children != null) throw Error(r(60));
				if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(r(61));
			}
			if (t.style != null && typeof t.style != "object") throw Error(r(62));
		}
	}
	function Le(e, t) {
		if (e.indexOf("-") === -1) return typeof t.is == "string";
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var z = null;
	function Re(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var ze = null, Be = null, B = null;
	function Ve(e) {
		if (e = Pi(e)) {
			if (typeof ze != "function") throw Error(r(280));
			var t = e.stateNode;
			t && (t = Ii(t), ze(e.stateNode, e.type, t));
		}
	}
	function He(e) {
		Be ? B ? B.push(e) : B = [e] : Be = e;
	}
	function Ue() {
		if (Be) {
			var e = Be, t = B;
			if (B = Be = null, Ve(e), t) for (e = 0; e < t.length; e++) Ve(t[e]);
		}
	}
	function We(e, t) {
		return e(t);
	}
	function Ge() {}
	var Ke = !1;
	function qe(e, t, n) {
		if (Ke) return e(t, n);
		Ke = !0;
		try {
			return We(e, t, n);
		} finally {
			Ke = !1, (Be !== null || B !== null) && (Ge(), Ue());
		}
	}
	function Je(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var i = Ii(n);
		if (i === null) return null;
		switch (n = i[t], t) {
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
				(i = !i.disabled) || (e = e.type, i = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !i;
				break;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(r(231, t, typeof n));
		return n;
	}
	var Ye = !1;
	if (c) try {
		var Xe = {};
		Object.defineProperty(Xe, "passive", { get: function() {
			Ye = !0;
		} }), window.addEventListener("test", Xe, Xe), window.removeEventListener("test", Xe, Xe);
	} catch {
		Ye = !1;
	}
	function Ze(e, t, n, r, i, a, o, s, c) {
		var l = Array.prototype.slice.call(arguments, 3);
		try {
			t.apply(n, l);
		} catch (e) {
			this.onError(e);
		}
	}
	var Qe = !1, $e = null, et = !1, tt = null, nt = { onError: function(e) {
		Qe = !0, $e = e;
	} };
	function rt(e, t, n, r, i, a, o, s, c) {
		Qe = !1, $e = null, Ze.apply(nt, arguments);
	}
	function it(e, t, n, i, a, o, s, c, l) {
		if (rt.apply(this, arguments), Qe) {
			if (Qe) {
				var u = $e;
				Qe = !1, $e = null;
			} else throw Error(r(198));
			et || (et = !0, tt = u);
		}
	}
	function at(e) {
		var t = e, n = e;
		if (e.alternate) for (; t.return;) t = t.return;
		else {
			e = t;
			do
				t = e, t.flags & 4098 && (n = t.return), e = t.return;
			while (e);
		}
		return t.tag === 3 ? n : null;
	}
	function ot(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function st(e) {
		if (at(e) !== e) throw Error(r(188));
	}
	function ct(e) {
		var t = e.alternate;
		if (!t) {
			if (t = at(e), t === null) throw Error(r(188));
			return t === e ? e : null;
		}
		for (var n = e, i = t;;) {
			var a = n.return;
			if (a === null) break;
			var o = a.alternate;
			if (o === null) {
				if (i = a.return, i !== null) {
					n = i;
					continue;
				}
				break;
			}
			if (a.child === o.child) {
				for (o = a.child; o;) {
					if (o === n) return st(a), e;
					if (o === i) return st(a), t;
					o = o.sibling;
				}
				throw Error(r(188));
			}
			if (n.return !== i.return) n = a, i = o;
			else {
				for (var s = !1, c = a.child; c;) {
					if (c === n) {
						s = !0, n = a, i = o;
						break;
					}
					if (c === i) {
						s = !0, i = a, n = o;
						break;
					}
					c = c.sibling;
				}
				if (!s) {
					for (c = o.child; c;) {
						if (c === n) {
							s = !0, n = o, i = a;
							break;
						}
						if (c === i) {
							s = !0, i = o, n = a;
							break;
						}
						c = c.sibling;
					}
					if (!s) throw Error(r(189));
				}
			}
			if (n.alternate !== i) throw Error(r(190));
		}
		if (n.tag !== 3) throw Error(r(188));
		return n.stateNode.current === n ? e : t;
	}
	function lt(e) {
		return e = ct(e), e === null ? null : ut(e);
	}
	function ut(e) {
		if (e.tag === 5 || e.tag === 6) return e;
		for (e = e.child; e !== null;) {
			var t = ut(e);
			if (t !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	var dt = n.unstable_scheduleCallback, ft = n.unstable_cancelCallback, pt = n.unstable_shouldYield, mt = n.unstable_requestPaint, ht = n.unstable_now, gt = n.unstable_getCurrentPriorityLevel, V = n.unstable_ImmediatePriority, _t = n.unstable_UserBlockingPriority, vt = n.unstable_NormalPriority, yt = n.unstable_LowPriority, bt = n.unstable_IdlePriority, xt = null, St = null;
	function Ct(e) {
		if (St && typeof St.onCommitFiberRoot == "function") try {
			St.onCommitFiberRoot(xt, e, void 0, (e.current.flags & 128) == 128);
		} catch {}
	}
	var wt = Math.clz32 ? Math.clz32 : Dt, Tt = Math.log, Et = Math.LN2;
	function Dt(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (Tt(e) / Et | 0) | 0;
	}
	var Ot = 64, kt = 4194304;
	function At(e) {
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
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
			case 2097152: return e & 4194240;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
			case 67108864: return e & 0x7c00000;
			case 0x8000000: return 0x8000000;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 0x40000000: return 0x40000000;
			default: return e;
		}
	}
	function jt(e, t) {
		var n = e.pendingLanes;
		if (n === 0) return 0;
		var r = 0, i = e.suspendedLanes, a = e.pingedLanes, o = n & 0xfffffff;
		if (o !== 0) {
			var s = o & ~i;
			s === 0 ? (a &= o, a !== 0 && (r = At(a))) : r = At(s);
		} else o = n & ~i, o === 0 ? a !== 0 && (r = At(a)) : r = At(o);
		if (r === 0) return 0;
		if (t !== 0 && t !== r && (t & i) === 0 && (i = r & -r, a = t & -t, i >= a || i === 16 && a & 4194240)) return t;
		if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t;) n = 31 - wt(t), i = 1 << n, r |= e[n], t &= ~i;
		return r;
	}
	function Mt(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4: return t + 250;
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
			case 2097152: return t + 5e3;
			default: return -1;
		}
	}
	function Nt(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes; 0 < a;) {
			var o = 31 - wt(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = Mt(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
	}
	function Pt(e) {
		return e = e.pendingLanes & -0x40000001, e === 0 ? e & 0x40000000 ? 0x40000000 : 0 : e;
	}
	function Ft() {
		var e = Ot;
		return Ot <<= 1, !(Ot & 4194240) && (Ot = 64), e;
	}
	function It(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function Lt(e, t, n) {
		e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - wt(t), e[t] = n;
	}
	function Rt(e, t) {
		var n = e.pendingLanes & ~t;
		e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
		var r = e.eventTimes;
		for (e = e.expirationTimes; 0 < n;) {
			var i = 31 - wt(n), a = 1 << i;
			t[i] = 0, r[i] = -1, e[i] = -1, n &= ~a;
		}
	}
	function zt(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - wt(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	var H = 0;
	function U(e) {
		return e &= -e, 1 < e ? 4 < e ? e & 0xfffffff ? 16 : 536870912 : 4 : 1;
	}
	var Bt, Vt, Ht, Ut, Wt, Gt = !1, Kt = [], qt = null, Jt = null, Yt = null, Xt = /* @__PURE__ */ new Map(), Zt = /* @__PURE__ */ new Map(), Qt = [], $t = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
	function en(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				qt = null;
				break;
			case "dragenter":
			case "dragleave":
				Jt = null;
				break;
			case "mouseover":
			case "mouseout":
				Yt = null;
				break;
			case "pointerover":
			case "pointerout":
				Xt.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": Zt.delete(t.pointerId);
		}
	}
	function tn(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = Pi(t), t !== null && Vt(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function nn(e, t, n, r, i) {
		switch (t) {
			case "focusin": return qt = tn(qt, e, t, n, r, i), !0;
			case "dragenter": return Jt = tn(Jt, e, t, n, r, i), !0;
			case "mouseover": return Yt = tn(Yt, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return Xt.set(a, tn(Xt.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, Zt.set(a, tn(Zt.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function rn(e) {
		var t = Ni(e.target);
		if (t !== null) {
			var n = at(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = ot(n), t !== null) {
						e.blockedOn = t, Wt(e.priority, function() {
							Ht(n);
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
	function an(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = hn(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				z = r, n.target.dispatchEvent(r), z = null;
			} else return t = Pi(n), t !== null && Vt(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function on(e, t, n) {
		an(e) && n.delete(t);
	}
	function sn() {
		Gt = !1, qt !== null && an(qt) && (qt = null), Jt !== null && an(Jt) && (Jt = null), Yt !== null && an(Yt) && (Yt = null), Xt.forEach(on), Zt.forEach(on);
	}
	function cn(e, t) {
		e.blockedOn === t && (e.blockedOn = null, Gt || (Gt = !0, n.unstable_scheduleCallback(n.unstable_NormalPriority, sn)));
	}
	function ln(e) {
		function t(t) {
			return cn(t, e);
		}
		if (0 < Kt.length) {
			cn(Kt[0], e);
			for (var n = 1; n < Kt.length; n++) {
				var r = Kt[n];
				r.blockedOn === e && (r.blockedOn = null);
			}
		}
		for (qt !== null && cn(qt, e), Jt !== null && cn(Jt, e), Yt !== null && cn(Yt, e), Xt.forEach(t), Zt.forEach(t), n = 0; n < Qt.length; n++) r = Qt[n], r.blockedOn === e && (r.blockedOn = null);
		for (; 0 < Qt.length && (n = Qt[0], n.blockedOn === null);) rn(n), n.blockedOn === null && Qt.shift();
	}
	var W = C.ReactCurrentBatchConfig, un = !0;
	function dn(e, t, n, r) {
		var i = H, a = W.transition;
		W.transition = null;
		try {
			H = 1, pn(e, t, n, r);
		} finally {
			H = i, W.transition = a;
		}
	}
	function fn(e, t, n, r) {
		var i = H, a = W.transition;
		W.transition = null;
		try {
			H = 4, pn(e, t, n, r);
		} finally {
			H = i, W.transition = a;
		}
	}
	function pn(e, t, n, r) {
		if (un) {
			var i = hn(e, t, n, r);
			if (i === null) ai(e, t, r, mn, n), en(e, r);
			else if (nn(i, e, t, n, r)) r.stopPropagation();
			else if (en(e, r), t & 4 && -1 < $t.indexOf(e)) {
				for (; i !== null;) {
					var a = Pi(i);
					if (a !== null && Bt(a), a = hn(e, t, n, r), a === null && ai(e, t, r, mn, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else ai(e, t, r, null, n);
		}
	}
	var mn = null;
	function hn(e, t, n, r) {
		if (mn = null, e = Re(r), e = Ni(e), e !== null) {
			if (t = at(e), t === null) e = null;
			else if (n = t.tag, n === 13) {
				if (e = ot(t), e !== null) return e;
				e = null;
			} else if (n === 3) {
				if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
				e = null;
			} else t !== e && (e = null);
		}
		return mn = e, null;
	}
	function gn(e) {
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
			case "selectstart": return 1;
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
			case "pointerleave": return 4;
			case "message": switch (gt()) {
				case V: return 1;
				case _t: return 4;
				case vt:
				case yt: return 16;
				case bt: return 536870912;
				default: return 16;
			}
			default: return 16;
		}
	}
	var G = null, _n = null, vn = null;
	function yn() {
		if (vn) return vn;
		var e, t = _n, n = t.length, r, i = "value" in G ? G.value : G.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return vn = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function bn(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function xn() {
		return !0;
	}
	function Sn() {
		return !1;
	}
	function Cn(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? xn : Sn, this.isPropagationStopped = Sn, this;
		}
		return M(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = xn);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = xn);
			},
			persist: function() {},
			isPersistent: xn
		}), t;
	}
	var wn = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, K = Cn(wn), Tn = M({}, wn, {
		view: 0,
		detail: 0
	}), En = Cn(Tn), Dn, On, kn, An = M({}, Tn, {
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
		getModifierState: Vn,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== kn && (kn && e.type === "mousemove" ? (Dn = e.screenX - kn.screenX, On = e.screenY - kn.screenY) : On = Dn = 0, kn = e), Dn);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : On;
		}
	}), jn = Cn(An), Mn = Cn(M({}, An, { dataTransfer: 0 })), Nn = Cn(M({}, Tn, { relatedTarget: 0 })), Pn = Cn(M({}, wn, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Fn = Cn(M({}, wn, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), In = Cn(M({}, wn, { data: 0 })), Ln = {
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
	}, Rn = {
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
	}, zn = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function Bn(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = zn[e]) ? !!t[e] : !1;
	}
	function Vn() {
		return Bn;
	}
	var Hn = Cn(M({}, Tn, {
		key: function(e) {
			if (e.key) {
				var t = Ln[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = bn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Rn[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: Vn,
		charCode: function(e) {
			return e.type === "keypress" ? bn(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? bn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), Un = Cn(M({}, An, {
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
	})), Wn = Cn(M({}, Tn, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: Vn
	})), Gn = Cn(M({}, wn, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Kn = Cn(M({}, An, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), qn = [
		9,
		13,
		27,
		32
	], Jn = c && "CompositionEvent" in window, Yn = null;
	c && "documentMode" in document && (Yn = document.documentMode);
	var Xn = c && "TextEvent" in window && !Yn, Zn = c && (!Jn || Yn && 8 < Yn && 11 >= Yn), Qn = " ", $n = !1;
	function er(e, t) {
		switch (e) {
			case "keyup": return qn.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function tr(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var nr = !1;
	function rr(e, t) {
		switch (e) {
			case "compositionend": return tr(t);
			case "keypress": return t.which === 32 ? ($n = !0, Qn) : null;
			case "textInput": return e = t.data, e === Qn && $n ? null : e;
			default: return null;
		}
	}
	function ir(e, t) {
		if (nr) return e === "compositionend" || !Jn && er(e, t) ? (e = yn(), vn = _n = G = null, nr = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return Zn && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var ar = {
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
	function or(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!ar[e.type] : t === "textarea";
	}
	function sr(e, t, n, r) {
		He(r), t = si(t, "onChange"), 0 < t.length && (n = new K("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var cr = null, lr = null;
	function ur(e) {
		$r(e, 0);
	}
	function dr(e) {
		if (me(Fi(e))) return e;
	}
	function q(e, t) {
		if (e === "change") return t;
	}
	var J = !1;
	if (c) {
		var fr;
		if (c) {
			var pr = "oninput" in document;
			if (!pr) {
				var mr = document.createElement("div");
				mr.setAttribute("oninput", "return;"), pr = typeof mr.oninput == "function";
			}
			fr = pr;
		} else fr = !1;
		J = fr && (!document.documentMode || 9 < document.documentMode);
	}
	function hr() {
		cr && (cr.detachEvent("onpropertychange", gr), lr = cr = null);
	}
	function gr(e) {
		if (e.propertyName === "value" && dr(lr)) {
			var t = [];
			sr(t, lr, e, Re(e)), qe(ur, t);
		}
	}
	function _r(e, t, n) {
		e === "focusin" ? (hr(), cr = t, lr = n, cr.attachEvent("onpropertychange", gr)) : e === "focusout" && hr();
	}
	function vr(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return dr(lr);
	}
	function yr(e, t) {
		if (e === "click") return dr(t);
	}
	function br(e, t) {
		if (e === "input" || e === "change") return dr(t);
	}
	function xr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var Sr = typeof Object.is == "function" ? Object.is : xr;
	function Cr(e, t) {
		if (Sr(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!l.call(t, i) || !Sr(e[i], t[i])) return !1;
		}
		return !0;
	}
	function wr(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function Tr(e, t) {
		var n = wr(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			e: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break e;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = wr(n);
		}
	}
	function Er(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Er(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function Dr() {
		for (var e = window, t = he(); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = he(e.document);
		}
		return t;
	}
	function Or(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	function kr(e) {
		var t = Dr(), n = e.focusedElem, r = e.selectionRange;
		if (t !== n && n && n.ownerDocument && Er(n.ownerDocument.documentElement, n)) {
			if (r !== null && Or(n)) {
				if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
				else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
					e = e.getSelection();
					var i = n.textContent.length, a = Math.min(r.start, i);
					r = r.end === void 0 ? a : Math.min(r.end, i), !e.extend && a > r && (i = r, r = a, a = i), i = Tr(n, a);
					var o = Tr(n, r);
					i && o && (e.rangeCount !== 1 || e.anchorNode !== i.node || e.anchorOffset !== i.offset || e.focusNode !== o.node || e.focusOffset !== o.offset) && (t = t.createRange(), t.setStart(i.node, i.offset), e.removeAllRanges(), a > r ? (e.addRange(t), e.extend(o.node, o.offset)) : (t.setEnd(o.node, o.offset), e.addRange(t)));
				}
			}
			for (t = [], e = n; e = e.parentNode;) e.nodeType === 1 && t.push({
				element: e,
				left: e.scrollLeft,
				top: e.scrollTop
			});
			for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
		}
	}
	var Ar = c && "documentMode" in document && 11 >= document.documentMode, jr = null, Mr = null, Nr = null, Pr = !1;
	function Fr(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		Pr || jr == null || jr !== he(r) || (r = jr, "selectionStart" in r && Or(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), Nr && Cr(Nr, r) || (Nr = r, r = si(Mr, "onSelect"), 0 < r.length && (t = new K("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = jr)));
	}
	function Ir(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var Lr = {
		animationend: Ir("Animation", "AnimationEnd"),
		animationiteration: Ir("Animation", "AnimationIteration"),
		animationstart: Ir("Animation", "AnimationStart"),
		transitionend: Ir("Transition", "TransitionEnd")
	}, Rr = {}, zr = {};
	c && (zr = document.createElement("div").style, "AnimationEvent" in window || (delete Lr.animationend.animation, delete Lr.animationiteration.animation, delete Lr.animationstart.animation), "TransitionEvent" in window || delete Lr.transitionend.transition);
	function Br(e) {
		if (Rr[e]) return Rr[e];
		if (!Lr[e]) return e;
		var t = Lr[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in zr) return Rr[e] = t[n];
		return e;
	}
	var Vr = Br("animationend"), Hr = Br("animationiteration"), Ur = Br("animationstart"), Wr = Br("transitionend"), Gr = /* @__PURE__ */ new Map(), Kr = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	function qr(e, t) {
		Gr.set(e, t), o(t, [e]);
	}
	for (var Jr = 0; Jr < Kr.length; Jr++) {
		var Yr = Kr[Jr];
		qr(Yr.toLowerCase(), "on" + (Yr[0].toUpperCase() + Yr.slice(1)));
	}
	qr(Vr, "onAnimationEnd"), qr(Hr, "onAnimationIteration"), qr(Ur, "onAnimationStart"), qr("dblclick", "onDoubleClick"), qr("focusin", "onFocus"), qr("focusout", "onBlur"), qr(Wr, "onTransitionEnd"), s("onMouseEnter", ["mouseout", "mouseover"]), s("onMouseLeave", ["mouseout", "mouseover"]), s("onPointerEnter", ["pointerout", "pointerover"]), s("onPointerLeave", ["pointerout", "pointerover"]), o("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), o("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), o("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), o("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), o("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), o("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var Xr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Zr = new Set("cancel close invalid load scroll toggle".split(" ").concat(Xr));
	function Qr(e, t, n) {
		var r = e.type || "unknown-event";
		e.currentTarget = n, it(r, t, void 0, e), e.currentTarget = null;
	}
	function $r(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			e: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break e;
					Qr(i, s, l), a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break e;
					Qr(i, s, l), a = c;
				}
			}
		}
		if (et) throw e = tt, et = !1, tt = null, e;
	}
	function ei(e, t) {
		var n = t[Ai];
		n === void 0 && (n = t[Ai] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (ii(t, e, 2, !1), n.add(r));
	}
	function ti(e, t, n) {
		var r = 0;
		t && (r |= 4), ii(n, e, r, t);
	}
	var ni = "_reactListening" + Math.random().toString(36).slice(2);
	function ri(e) {
		if (!e[ni]) {
			e[ni] = !0, i.forEach(function(t) {
				t !== "selectionchange" && (Zr.has(t) || ti(t, !1, e), ti(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[ni] || (t[ni] = !0, ti("selectionchange", !1, t));
		}
	}
	function ii(e, t, n, r) {
		switch (gn(t)) {
			case 1:
				var i = dn;
				break;
			case 4:
				i = fn;
				break;
			default: i = pn;
		}
		n = i.bind(null, t, n, e), i = void 0, !Ye || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function ai(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) e: for (;;) {
			if (r === null) return;
			var o = r.tag;
			if (o === 3 || o === 4) {
				var s = r.stateNode.containerInfo;
				if (s === i || s.nodeType === 8 && s.parentNode === i) break;
				if (o === 4) for (o = r.return; o !== null;) {
					var c = o.tag;
					if ((c === 3 || c === 4) && (c = o.stateNode.containerInfo, c === i || c.nodeType === 8 && c.parentNode === i)) return;
					o = o.return;
				}
				for (; s !== null;) {
					if (o = Ni(s), o === null) return;
					if (c = o.tag, c === 5 || c === 6) {
						r = a = o;
						continue e;
					}
					s = s.parentNode;
				}
			}
			r = r.return;
		}
		qe(function() {
			var r = a, i = Re(n), o = [];
			e: {
				var s = Gr.get(e);
				if (s !== void 0) {
					var c = K, l = e;
					switch (e) {
						case "keypress": if (bn(n) === 0) break e;
						case "keydown":
						case "keyup":
							c = Hn;
							break;
						case "focusin":
							l = "focus", c = Nn;
							break;
						case "focusout":
							l = "blur", c = Nn;
							break;
						case "beforeblur":
						case "afterblur":
							c = Nn;
							break;
						case "click": if (n.button === 2) break e;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							c = jn;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							c = Mn;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							c = Wn;
							break;
						case Vr:
						case Hr:
						case Ur:
							c = Pn;
							break;
						case Wr:
							c = Gn;
							break;
						case "scroll":
							c = En;
							break;
						case "wheel":
							c = Kn;
							break;
						case "copy":
						case "cut":
						case "paste":
							c = Fn;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup": c = Un;
					}
					var u = !!(t & 4), d = !u && e === "scroll", f = u ? s === null ? null : s + "Capture" : s;
					u = [];
					for (var p = r, m; p !== null;) {
						m = p;
						var h = m.stateNode;
						if (m.tag === 5 && h !== null && (m = h, f !== null && (h = Je(p, f), h != null && u.push(oi(p, h, m)))), d) break;
						p = p.return;
					}
					0 < u.length && (s = new c(s, l, null, n, i), o.push({
						event: s,
						listeners: u
					}));
				}
			}
			if (!(t & 7)) {
				e: {
					if (s = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", s && n !== z && (l = n.relatedTarget || n.fromElement) && (Ni(l) || l[ki])) break e;
					if ((c || s) && (s = i.window === i ? i : (s = i.ownerDocument) ? s.defaultView || s.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, l = l ? Ni(l) : null, l !== null && (d = at(l), l !== d || l.tag !== 5 && l.tag !== 6) && (l = null)) : (c = null, l = r), c !== l)) {
						if (u = jn, h = "onMouseLeave", f = "onMouseEnter", p = "mouse", (e === "pointerout" || e === "pointerover") && (u = Un, h = "onPointerLeave", f = "onPointerEnter", p = "pointer"), d = c == null ? s : Fi(c), m = l == null ? s : Fi(l), s = new u(h, p + "leave", c, n, i), s.target = d, s.relatedTarget = m, h = null, Ni(i) === r && (u = new u(f, p + "enter", l, n, i), u.target = m, u.relatedTarget = d, h = u), d = h, c && l) t: {
							for (u = c, f = l, p = 0, m = u; m; m = ci(m)) p++;
							for (m = 0, h = f; h; h = ci(h)) m++;
							for (; 0 < p - m;) u = ci(u), p--;
							for (; 0 < m - p;) f = ci(f), m--;
							for (; p--;) {
								if (u === f || f !== null && u === f.alternate) break t;
								u = ci(u), f = ci(f);
							}
							u = null;
						}
						else u = null;
						c !== null && li(o, s, c, u, !1), l !== null && d !== null && li(o, d, l, u, !0);
					}
				}
				e: {
					if (s = r ? Fi(r) : window, c = s.nodeName && s.nodeName.toLowerCase(), c === "select" || c === "input" && s.type === "file") var g = q;
					else if (or(s)) {
						if (J) g = br;
						else {
							g = vr;
							var _ = _r;
						}
					} else (c = s.nodeName) && c.toLowerCase() === "input" && (s.type === "checkbox" || s.type === "radio") && (g = yr);
					if (g &&= g(e, r)) {
						sr(o, g, n, i);
						break e;
					}
					_ && _(e, s, r), e === "focusout" && (_ = s._wrapperState) && _.controlled && s.type === "number" && xe(s, "number", s.value);
				}
				switch (_ = r ? Fi(r) : window, e) {
					case "focusin":
						(or(_) || _.contentEditable === "true") && (jr = _, Mr = r, Nr = null);
						break;
					case "focusout":
						Nr = Mr = jr = null;
						break;
					case "mousedown":
						Pr = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						Pr = !1, Fr(o, n, i);
						break;
					case "selectionchange": if (Ar) break;
					case "keydown":
					case "keyup": Fr(o, n, i);
				}
				var v;
				if (Jn) e: {
					switch (e) {
						case "compositionstart":
							var y = "onCompositionStart";
							break e;
						case "compositionend":
							y = "onCompositionEnd";
							break e;
						case "compositionupdate":
							y = "onCompositionUpdate";
							break e;
					}
					y = void 0;
				}
				else nr ? er(e, n) && (y = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (y = "onCompositionStart");
				y && (Zn && n.locale !== "ko" && (nr || y !== "onCompositionStart" ? y === "onCompositionEnd" && nr && (v = yn()) : (G = i, _n = "value" in G ? G.value : G.textContent, nr = !0)), _ = si(r, y), 0 < _.length && (y = new In(y, e, null, n, i), o.push({
					event: y,
					listeners: _
				}), v ? y.data = v : (v = tr(n), v !== null && (y.data = v)))), (v = Xn ? rr(e, n) : ir(e, n)) && (r = si(r, "onBeforeInput"), 0 < r.length && (i = new In("onBeforeInput", "beforeinput", null, n, i), o.push({
					event: i,
					listeners: r
				}), i.data = v));
			}
			$r(o, t);
		});
	}
	function oi(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function si(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			i.tag === 5 && a !== null && (i = a, a = Je(e, n), a != null && r.unshift(oi(e, a, i)), a = Je(e, t), a != null && r.push(oi(e, a, i))), e = e.return;
		}
		return r;
	}
	function ci(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5);
		return e || null;
	}
	function li(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (c !== null && c === r) break;
			s.tag === 5 && l !== null && (s = l, i ? (c = Je(n, a), c != null && o.unshift(oi(n, c, s))) : i || (c = Je(n, a), c != null && o.push(oi(n, c, s)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var ui = /\r\n?/g, di = /\u0000|\uFFFD/g;
	function fi(e) {
		return (typeof e == "string" ? e : "" + e).replace(ui, "\n").replace(di, "");
	}
	function pi(e, t, n) {
		if (t = fi(t), fi(e) !== t && n) throw Error(r(425));
	}
	function mi() {}
	var hi = null, gi = null;
	function _i(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var vi = typeof setTimeout == "function" ? setTimeout : void 0, yi = typeof clearTimeout == "function" ? clearTimeout : void 0, bi = typeof Promise == "function" ? Promise : void 0, xi = typeof queueMicrotask == "function" ? queueMicrotask : bi === void 0 ? vi : function(e) {
		return bi.resolve(null).then(e).catch(Si);
	};
	function Si(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function Ci(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if (n = i.data, n === "/$") {
					if (r === 0) {
						e.removeChild(i), ln(t);
						return;
					}
					r--;
				} else n !== "$" && n !== "$?" && n !== "$!" || r++;
			}
			n = i;
		} while (n);
		ln(t);
	}
	function wi(e) {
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
	function Ti(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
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
	var Ei = Math.random().toString(36).slice(2), Di = "__reactFiber$" + Ei, Oi = "__reactProps$" + Ei, ki = "__reactContainer$" + Ei, Ai = "__reactEvents$" + Ei, ji = "__reactListeners$" + Ei, Mi = "__reactHandles$" + Ei;
	function Ni(e) {
		var t = e[Di];
		if (t) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[ki] || n[Di]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Ti(e); e !== null;) {
					if (n = e[Di]) return n;
					e = Ti(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function Pi(e) {
		return e = e[Di] || e[ki], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
	}
	function Fi(e) {
		if (e.tag === 5 || e.tag === 6) return e.stateNode;
		throw Error(r(33));
	}
	function Ii(e) {
		return e[Oi] || null;
	}
	var Li = [], Ri = -1;
	function zi(e) {
		return { current: e };
	}
	function Bi(e) {
		0 > Ri || (e.current = Li[Ri], Li[Ri] = null, Ri--);
	}
	function Vi(e, t) {
		Ri++, Li[Ri] = e.current, e.current = t;
	}
	var Hi = {}, Ui = zi(Hi), Wi = zi(!1), Gi = Hi;
	function Ki(e, t) {
		var n = e.type.contextTypes;
		if (!n) return Hi;
		var r = e.stateNode;
		if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
		var i = {}, a;
		for (a in n) i[a] = t[a];
		return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = i), i;
	}
	function qi(e) {
		return e = e.childContextTypes, e != null;
	}
	function Ji() {
		Bi(Wi), Bi(Ui);
	}
	function Yi(e, t, n) {
		if (Ui.current !== Hi) throw Error(r(168));
		Vi(Ui, t), Vi(Wi, n);
	}
	function Xi(e, t, n) {
		var i = e.stateNode;
		if (t = t.childContextTypes, typeof i.getChildContext != "function") return n;
		for (var a in i = i.getChildContext()) if (!(a in t)) throw Error(r(108, ue(e) || "Unknown", a));
		return M({}, n, i);
	}
	function Zi(e) {
		return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Hi, Gi = Ui.current, Vi(Ui, e), Vi(Wi, Wi.current), !0;
	}
	function Qi(e, t, n) {
		var i = e.stateNode;
		if (!i) throw Error(r(169));
		n ? (e = Xi(e, t, Gi), i.__reactInternalMemoizedMergedChildContext = e, Bi(Wi), Bi(Ui), Vi(Ui, e)) : Bi(Wi), Vi(Wi, n);
	}
	var $i = null, ea = !1, ta = !1;
	function na(e) {
		$i === null ? $i = [e] : $i.push(e);
	}
	function ra(e) {
		ea = !0, na(e);
	}
	function ia() {
		if (!ta && $i !== null) {
			ta = !0;
			var e = 0, t = H;
			try {
				var n = $i;
				for (H = 1; e < n.length; e++) {
					var r = n[e];
					do
						r = r(!0);
					while (r !== null);
				}
				$i = null, ea = !1;
			} catch (t) {
				throw $i !== null && ($i = $i.slice(e + 1)), dt(V, ia), t;
			} finally {
				H = t, ta = !1;
			}
		}
		return null;
	}
	var aa = [], oa = 0, sa = null, ca = 0, la = [], ua = 0, da = null, fa = 1, pa = "";
	function ma(e, t) {
		aa[oa++] = ca, aa[oa++] = sa, sa = e, ca = t;
	}
	function ha(e, t, n) {
		la[ua++] = fa, la[ua++] = pa, la[ua++] = da, da = e;
		var r = fa;
		e = pa;
		var i = 32 - wt(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - wt(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, fa = 1 << 32 - wt(t) + i | n << i | r, pa = a + e;
		} else fa = 1 << a | n << i | r, pa = e;
	}
	function ga(e) {
		e.return !== null && (ma(e, 1), ha(e, 1, 0));
	}
	function _a(e) {
		for (; e === sa;) sa = aa[--oa], aa[oa] = null, ca = aa[--oa], aa[oa] = null;
		for (; e === da;) da = la[--ua], la[ua] = null, pa = la[--ua], la[ua] = null, fa = la[--ua], la[ua] = null;
	}
	var va = null, ya = null, ba = !1, xa = null;
	function Sa(e, t) {
		var n = Kl(5, null, null, 0);
		n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
	}
	function Ca(e, t) {
		switch (e.tag) {
			case 5:
				var n = e.type;
				return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null && (e.stateNode = t, va = e, ya = wi(t.firstChild), !0);
			case 6: return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null && (e.stateNode = t, va = e, ya = null, !0);
			case 13: return t = t.nodeType === 8 ? t : null, t !== null && (n = da === null ? null : {
				id: fa,
				overflow: pa
			}, e.memoizedState = {
				dehydrated: t,
				treeContext: n,
				retryLane: 0x40000000
			}, n = Kl(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, va = e, ya = null, !0);
			default: return !1;
		}
	}
	function wa(e) {
		return !!(e.mode & 1) && !(e.flags & 128);
	}
	function Ta(e) {
		if (ba) {
			var t = ya;
			if (t) {
				var n = t;
				if (!Ca(e, t)) {
					if (wa(e)) throw Error(r(418));
					t = wi(n.nextSibling);
					var i = va;
					t && Ca(e, t) ? Sa(i, n) : (e.flags = e.flags & -4097 | 2, ba = !1, va = e);
				}
			} else {
				if (wa(e)) throw Error(r(418));
				e.flags = e.flags & -4097 | 2, ba = !1, va = e;
			}
		}
	}
	function Ea(e) {
		for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;) e = e.return;
		va = e;
	}
	function Da(e) {
		if (e !== va) return !1;
		if (!ba) return Ea(e), ba = !0, !1;
		var t;
		if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !_i(e.type, e.memoizedProps)), t &&= ya) {
			if (wa(e)) throw Oa(), Error(r(418));
			for (; t;) Sa(e, t), t = wi(t.nextSibling);
		}
		if (Ea(e), e.tag === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(r(317));
			e: {
				for (e = e.nextSibling, t = 0; e;) {
					if (e.nodeType === 8) {
						var n = e.data;
						if (n === "/$") {
							if (t === 0) {
								ya = wi(e.nextSibling);
								break e;
							}
							t--;
						} else n !== "$" && n !== "$!" && n !== "$?" || t++;
					}
					e = e.nextSibling;
				}
				ya = null;
			}
		} else ya = va ? wi(e.stateNode.nextSibling) : null;
		return !0;
	}
	function Oa() {
		for (var e = ya; e;) e = wi(e.nextSibling);
	}
	function ka() {
		ya = va = null, ba = !1;
	}
	function Aa(e) {
		xa === null ? xa = [e] : xa.push(e);
	}
	var ja = C.ReactCurrentBatchConfig;
	function Ma(e, t, n) {
		if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
			if (n._owner) {
				if (n = n._owner) {
					if (n.tag !== 1) throw Error(r(309));
					var i = n.stateNode;
				}
				if (!i) throw Error(r(147, e));
				var a = i, o = "" + e;
				return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(e) {
					var t = a.refs;
					e === null ? delete t[o] : t[o] = e;
				}, t._stringRef = o, t);
			}
			if (typeof e != "string") throw Error(r(284));
			if (!n._owner) throw Error(r(290, e));
		}
		return e;
	}
	function Na(e, t) {
		throw e = Object.prototype.toString.call(t), Error(r(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
	}
	function Pa(e) {
		return (0, e._init)(e._payload);
	}
	function Y(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function i(e, t) {
			for (e = /* @__PURE__ */ new Map(); t !== null;) t.key === null ? e.set(t.index, t) : e.set(t.key, t), t = t.sibling;
			return e;
		}
		function a(e, t) {
			return e = Yl(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 2, n) : (r = r.index, r < n ? (t.flags |= 2, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 2), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = $l(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === E ? d(e, t, n.props.children, r, n.key) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === ie && Pa(i) === t.type) ? (r = a(t, n.props), r.ref = Ma(e, t, n), r.return = e, r) : (r = Xl(n.type, n.key, n.props, null, e.mode, r), r.ref = Ma(e, t, n), r.return = e, r);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = eu(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, i) {
			return t === null || t.tag !== 7 ? (t = Zl(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number") return t = $l("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case w: return n = Xl(t.type, t.key, t.props, null, e.mode, n), n.ref = Ma(e, null, t), n.return = e, n;
					case T: return t = eu(t, e.mode, n), t.return = e, t;
					case ie: return f(e, (0, t._init)(t._payload), n);
				}
				if (Se(t) || j(t)) return t = Zl(t, e.mode, n, null), t.return = e, t;
				Na(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case w: return n.key === i ? l(e, t, n, r) : null;
					case T: return n.key === i ? u(e, t, n, r) : null;
					case ie: return i = n._init, p(e, t, i(n._payload), r);
				}
				if (Se(n) || j(n)) return i === null ? d(e, t, n, r, null) : null;
				Na(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case w: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case T: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case ie:
						var a = r._init;
						return m(e, t, n, a(r._payload), i);
				}
				if (Se(r) || j(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				Na(t, r);
			}
			return null;
		}
		function h(r, a, s, c) {
			for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(r, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(r, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(r, d), ba && ma(r, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(r, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return ba && ma(r, h), l;
			}
			for (d = i(r, d); h < s.length; h++) g = m(d, r, h, s[h], c), g !== null && (e && g.alternate !== null && d.delete(g.key === null ? h : g.key), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(r, e);
			}), ba && ma(r, h), l;
		}
		function g(a, s, c, l) {
			var u = j(c);
			if (typeof u != "function") throw Error(r(150));
			if (c = u.call(c), c == null) throw Error(r(151));
			for (var d = u = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(a, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(a, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(a, h), ba && ma(a, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(a, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return ba && ma(a, g), u;
			}
			for (h = i(a, h); !v.done; g++, v = c.next()) v = m(h, a, g, v.value, l), v !== null && (e && v.alternate !== null && h.delete(v.key === null ? g : v.key), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(a, e);
			}), ba && ma(a, g), u;
		}
		function _(e, r, i, o) {
			if (typeof i == "object" && i && i.type === E && i.key === null && (i = i.props.children), typeof i == "object" && i) {
				switch (i.$$typeof) {
					case w:
						e: {
							for (var c = i.key, l = r; l !== null;) {
								if (l.key === c) {
									if (c = i.type, c === E) {
										if (l.tag === 7) {
											n(e, l.sibling), r = a(l, i.props.children), r.return = e, e = r;
											break e;
										}
									} else if (l.elementType === c || typeof c == "object" && c && c.$$typeof === ie && Pa(c) === l.type) {
										n(e, l.sibling), r = a(l, i.props), r.ref = Ma(e, l, i), r.return = e, e = r;
										break e;
									}
									n(e, l);
									break;
								}
								t(e, l), l = l.sibling;
							}
							i.type === E ? (r = Zl(i.props.children, e.mode, o, i.key), r.return = e, e = r) : (o = Xl(i.type, i.key, i.props, null, e.mode, o), o.ref = Ma(e, r, i), o.return = e, e = o);
						}
						return s(e);
					case T:
						e: {
							for (l = i.key; r !== null;) {
								if (r.key === l) {
									if (r.tag === 4 && r.stateNode.containerInfo === i.containerInfo && r.stateNode.implementation === i.implementation) {
										n(e, r.sibling), r = a(r, i.children || []), r.return = e, e = r;
										break e;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							r = eu(i, e.mode, o), r.return = e, e = r;
						}
						return s(e);
					case ie: return l = i._init, _(e, r, l(i._payload), o);
				}
				if (Se(i)) return h(e, r, i, o);
				if (j(i)) return g(e, r, i, o);
				Na(e, i);
			}
			return typeof i == "string" && i !== "" || typeof i == "number" ? (i = "" + i, r !== null && r.tag === 6 ? (n(e, r.sibling), r = a(r, i), r.return = e, e = r) : (n(e, r), r = $l(i, e.mode, o), r.return = e, e = r), s(e)) : n(e, r);
		}
		return _;
	}
	var Fa = Y(!0), Ia = Y(!1), La = zi(null), Ra = null, za = null, Ba = null;
	function Va() {
		Ba = za = Ra = null;
	}
	function Ha(e) {
		var t = La.current;
		Bi(La), e._currentValue = t;
	}
	function Ua(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function Wa(e, t) {
		Ra = e, Ba = za = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Ps = !0), e.firstContext = null);
	}
	function Ga(e) {
		var t = e._currentValue;
		if (Ba !== e) {
			if (e = {
				context: e,
				memoizedValue: t,
				next: null
			}, za === null) {
				if (Ra === null) throw Error(r(308));
				za = e, Ra.dependencies = {
					lanes: 0,
					firstContext: e
				};
			} else za = za.next = e;
		}
		return t;
	}
	var Ka = null;
	function qa(e) {
		Ka === null ? Ka = [e] : Ka.push(e);
	}
	function Ja(e, t, n, r) {
		var i = t.interleaved;
		return i === null ? (n.next = n, qa(t)) : (n.next = i.next, i.next = n), t.interleaved = n, Ya(e, r);
	}
	function Ya(e, t) {
		e.lanes |= t;
		var n = e.alternate;
		for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null;) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
		return n.tag === 3 ? n.stateNode : null;
	}
	var Xa = !1;
	function Za(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				interleaved: null,
				lanes: 0
			},
			effects: null
		};
	}
	function Qa(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			effects: e.effects
		});
	}
	function $a(e, t) {
		return {
			eventTime: e,
			lane: t,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function eo(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, Z & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, Ya(e, n);
		}
		return i = r.interleaved, i === null ? (t.next = t, qa(r)) : (t.next = i.next, i.next = t), r.interleaved = t, Ya(e, n);
	}
	function to(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194240)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, zt(e, n);
		}
	}
	function no(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if (n = n.firstBaseUpdate, n !== null) {
				do {
					var o = {
						eventTime: n.eventTime,
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: n.callback,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				effects: r.effects
			}, e.updateQueue = n;
		} else e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	function ro(e, t, n, r) {
		var i = e.updateQueue;
		Xa = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane, p = s.eventTime;
				if ((r & f) === f) {
					u !== null && (u = u.next = {
						eventTime: p,
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: s.callback,
						next: null
					});
					e: {
						var m = e, h = s;
						switch (f = t, p = n, h.tag) {
							case 1:
								if (m = h.payload, typeof m == "function") {
									d = m.call(p, d, f);
									break e;
								}
								d = m;
								break e;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = h.payload, f = typeof m == "function" ? m.call(p, d, f) : m, f == null) break e;
								d = M({}, d, f);
								break e;
							case 2: Xa = !0;
						}
					}
					s.callback !== null && s.lane !== 0 && (e.flags |= 64, f = i.effects, f === null ? i.effects = [s] : f.push(s));
				} else p = {
					eventTime: p,
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if (s = s.next, s === null) {
					if (s = i.shared.pending, s === null) break;
					f = s, s = f.next, f.next = null, i.lastBaseUpdate = f, i.shared.pending = null;
				}
			} while (1);
			if (u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, t = i.shared.interleaved, t !== null) {
				i = t;
				do
					o |= i.lane, i = i.next;
				while (i !== t);
			} else a === null && (i.shared.lanes = 0);
			Xc |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function io(e, t, n) {
		if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
			var i = e[t], a = i.callback;
			if (a !== null) {
				if (i.callback = null, i = n, typeof a != "function") throw Error(r(191, a));
				a.call(i);
			}
		}
	}
	var ao = {}, oo = zi(ao), so = zi(ao), co = zi(ao);
	function lo(e) {
		if (e === ao) throw Error(r(174));
		return e;
	}
	function uo(e, t) {
		switch (Vi(co, t), Vi(so, e), Vi(oo, ao), e = t.nodeType) {
			case 9:
			case 11:
				t = (t = t.documentElement) ? t.namespaceURI : Oe(null, "");
				break;
			default: e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Oe(t, e);
		}
		Bi(oo), Vi(oo, t);
	}
	function fo() {
		Bi(oo), Bi(so), Bi(co);
	}
	function po(e) {
		lo(co.current);
		var t = lo(oo.current), n = Oe(t, e.type);
		t !== n && (Vi(so, e), Vi(oo, n));
	}
	function mo(e) {
		so.current === e && (Bi(oo), Bi(so));
	}
	var ho = zi(0);
	function go(e) {
		for (var t = e; t !== null;) {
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
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var _o = [];
	function vo() {
		for (var e = 0; e < _o.length; e++) _o[e]._workInProgressVersionPrimary = null;
		_o.length = 0;
	}
	var yo = C.ReactCurrentDispatcher, bo = C.ReactCurrentBatchConfig, xo = 0, So = null, Co = null, wo = null, To = !1, Eo = !1, Do = 0, Oo = 0;
	function ko() {
		throw Error(r(321));
	}
	function Ao(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!Sr(e[n], t[n])) return !1;
		return !0;
	}
	function jo(e, t, n, i, a, o) {
		if (xo = o, So = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, yo.current = e === null || e.memoizedState === null ? ms : hs, e = n(i, a), Eo) {
			o = 0;
			do {
				if (Eo = !1, Do = 0, 25 <= o) throw Error(r(301));
				o += 1, wo = Co = null, t.updateQueue = null, yo.current = gs, e = n(i, a);
			} while (Eo);
		}
		if (yo.current = ps, t = Co !== null && Co.next !== null, xo = 0, wo = Co = So = null, To = !1, t) throw Error(r(300));
		return e;
	}
	function Mo() {
		var e = Do !== 0;
		return Do = 0, e;
	}
	function No() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return wo === null ? So.memoizedState = wo = e : wo = wo.next = e, wo;
	}
	function Po() {
		if (Co === null) {
			var e = So.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = Co.next;
		var t = wo === null ? So.memoizedState : wo.next;
		if (t !== null) wo = t, Co = e;
		else {
			if (e === null) throw Error(r(310));
			Co = e, e = {
				memoizedState: Co.memoizedState,
				baseState: Co.baseState,
				baseQueue: Co.baseQueue,
				queue: Co.queue,
				next: null
			}, wo === null ? So.memoizedState = wo = e : wo = wo.next = e;
		}
		return wo;
	}
	function Fo(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function Io(e) {
		var t = Po(), n = t.queue;
		if (n === null) throw Error(r(311));
		n.lastRenderedReducer = e;
		var i = Co, a = i.baseQueue, o = n.pending;
		if (o !== null) {
			if (a !== null) {
				var s = a.next;
				a.next = o.next, o.next = s;
			}
			i.baseQueue = a = o, n.pending = null;
		}
		if (a !== null) {
			o = a.next, i = i.baseState;
			var c = s = null, l = null, u = o;
			do {
				var d = u.lane;
				if ((xo & d) === d) l !== null && (l = l.next = {
					lane: 0,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}), i = u.hasEagerState ? u.eagerState : e(i, u.action);
				else {
					var f = {
						lane: d,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					};
					l === null ? (c = l = f, s = i) : l = l.next = f, So.lanes |= d, Xc |= d;
				}
				u = u.next;
			} while (u !== null && u !== o);
			l === null ? s = i : l.next = c, Sr(i, t.memoizedState) || (Ps = !0), t.memoizedState = i, t.baseState = s, t.baseQueue = l, n.lastRenderedState = i;
		}
		if (e = n.interleaved, e !== null) {
			a = e;
			do
				o = a.lane, So.lanes |= o, Xc |= o, a = a.next;
			while (a !== e);
		} else a === null && (n.lanes = 0);
		return [t.memoizedState, n.dispatch];
	}
	function Lo(e) {
		var t = Po(), n = t.queue;
		if (n === null) throw Error(r(311));
		n.lastRenderedReducer = e;
		var i = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			Sr(o, t.memoizedState) || (Ps = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, i];
	}
	function Ro() {}
	function zo(e, t) {
		var n = So, i = Po(), a = t(), o = !Sr(i.memoizedState, a);
		if (o && (i.memoizedState = a, Ps = !0), i = i.queue, Zo(Ho.bind(null, n, i, e), [e]), i.getSnapshot !== t || o || wo !== null && wo.memoizedState.tag & 1) {
			if (n.flags |= 2048, Ko(9, Vo.bind(null, n, i, a, t), void 0, null), Uc === null) throw Error(r(349));
			xo & 30 || Bo(n, t, a);
		}
		return a;
	}
	function Bo(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = So.updateQueue, t === null ? (t = {
			lastEffect: null,
			stores: null
		}, So.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function Vo(e, t, n, r) {
		t.value = n, t.getSnapshot = r, Uo(t) && Wo(e);
	}
	function Ho(e, t, n) {
		return n(function() {
			Uo(t) && Wo(e);
		});
	}
	function Uo(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !Sr(e, n);
		} catch {
			return !0;
		}
	}
	function Wo(e) {
		var t = Ya(e, 1);
		t !== null && gl(t, e, 1, -1);
	}
	function Go(e) {
		var t = No();
		return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = {
			pending: null,
			interleaved: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Fo,
			lastRenderedState: e
		}, t.queue = e, e = e.dispatch = ls.bind(null, So, e), [t.memoizedState, e];
	}
	function Ko(e, t, n, r) {
		return e = {
			tag: e,
			create: t,
			destroy: n,
			deps: r,
			next: null
		}, t = So.updateQueue, t === null ? (t = {
			lastEffect: null,
			stores: null
		}, So.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
	}
	function qo() {
		return Po().memoizedState;
	}
	function Jo(e, t, n, r) {
		var i = No();
		So.flags |= e, i.memoizedState = Ko(1 | t, n, void 0, r === void 0 ? null : r);
	}
	function Yo(e, t, n, r) {
		var i = Po();
		r = r === void 0 ? null : r;
		var a = void 0;
		if (Co !== null) {
			var o = Co.memoizedState;
			if (a = o.destroy, r !== null && Ao(r, o.deps)) {
				i.memoizedState = Ko(t, n, a, r);
				return;
			}
		}
		So.flags |= e, i.memoizedState = Ko(1 | t, n, a, r);
	}
	function Xo(e, t) {
		return Jo(8390656, 8, e, t);
	}
	function Zo(e, t) {
		return Yo(2048, 8, e, t);
	}
	function Qo(e, t) {
		return Yo(4, 2, e, t);
	}
	function $o(e, t) {
		return Yo(4, 4, e, t);
	}
	function es(e, t) {
		if (typeof t == "function") return e = e(), t(e), function() {
			t(null);
		};
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function ts(e, t, n) {
		return n = n == null ? null : n.concat([e]), Yo(4, 4, es.bind(null, t, e), n);
	}
	function ns() {}
	function rs(e, t) {
		var n = Po();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return r !== null && t !== null && Ao(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function is(e, t) {
		var n = Po();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return r !== null && t !== null && Ao(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
	}
	function as(e, t, n) {
		return xo & 21 ? (Sr(n, t) || (n = Ft(), So.lanes |= n, Xc |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, Ps = !0), e.memoizedState = n);
	}
	function os(e, t) {
		var n = H;
		H = n !== 0 && 4 > n ? n : 4, e(!0);
		var r = bo.transition;
		bo.transition = {};
		try {
			e(!1), t();
		} finally {
			H = n, bo.transition = r;
		}
	}
	function ss() {
		return Po().memoizedState;
	}
	function cs(e, t, n) {
		var r = hl(e);
		if (n = {
			lane: r,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, us(e)) ds(t, n);
		else if (n = Ja(e, t, n, r), n !== null) {
			var i = ml();
			gl(n, e, r, i), fs(n, t, r);
		}
	}
	function ls(e, t, n) {
		var r = hl(e), i = {
			lane: r,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (us(e)) ds(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, Sr(s, o)) {
					var c = t.interleaved;
					c === null ? (i.next = i, qa(t)) : (i.next = c.next, c.next = i), t.interleaved = i;
					return;
				}
			} catch {}
			n = Ja(e, t, i, r), n !== null && (i = ml(), gl(n, e, r, i), fs(n, t, r));
		}
	}
	function us(e) {
		var t = e.alternate;
		return e === So || t !== null && t === So;
	}
	function ds(e, t) {
		Eo = To = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function fs(e, t, n) {
		if (n & 4194240) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, zt(e, n);
		}
	}
	var ps = {
		readContext: Ga,
		useCallback: ko,
		useContext: ko,
		useEffect: ko,
		useImperativeHandle: ko,
		useInsertionEffect: ko,
		useLayoutEffect: ko,
		useMemo: ko,
		useReducer: ko,
		useRef: ko,
		useState: ko,
		useDebugValue: ko,
		useDeferredValue: ko,
		useTransition: ko,
		useMutableSource: ko,
		useSyncExternalStore: ko,
		useId: ko,
		unstable_isNewReconciler: !1
	}, ms = {
		readContext: Ga,
		useCallback: function(e, t) {
			return No().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: Ga,
		useEffect: Xo,
		useImperativeHandle: function(e, t, n) {
			return n = n == null ? null : n.concat([e]), Jo(4194308, 4, es.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return Jo(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			return Jo(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = No();
			return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
		},
		useReducer: function(e, t, n) {
			var r = No();
			return t = n === void 0 ? t : n(t), r.memoizedState = r.baseState = t, e = {
				pending: null,
				interleaved: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: t
			}, r.queue = e, e = e.dispatch = cs.bind(null, So, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = No();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: Go,
		useDebugValue: ns,
		useDeferredValue: function(e) {
			return No().memoizedState = e;
		},
		useTransition: function() {
			var e = Go(!1), t = e[0];
			return e = os.bind(null, e[1]), No().memoizedState = e, [t, e];
		},
		useMutableSource: function() {},
		useSyncExternalStore: function(e, t, n) {
			var i = So, a = No();
			if (ba) {
				if (n === void 0) throw Error(r(407));
				n = n();
			} else {
				if (n = t(), Uc === null) throw Error(r(349));
				xo & 30 || Bo(i, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, Xo(Ho.bind(null, i, o, e), [e]), i.flags |= 2048, Ko(9, Vo.bind(null, i, o, n, t), void 0, null), n;
		},
		useId: function() {
			var e = No(), t = Uc.identifierPrefix;
			if (ba) {
				var n = pa, r = fa;
				n = (r & ~(1 << 32 - wt(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = Do++, 0 < n && (t += "H" + n.toString(32)), t += ":";
			} else n = Oo++, t = ":" + t + "r" + n.toString(32) + ":";
			return e.memoizedState = t;
		},
		unstable_isNewReconciler: !1
	}, hs = {
		readContext: Ga,
		useCallback: rs,
		useContext: Ga,
		useEffect: Zo,
		useImperativeHandle: ts,
		useInsertionEffect: Qo,
		useLayoutEffect: $o,
		useMemo: is,
		useReducer: Io,
		useRef: qo,
		useState: function() {
			return Io(Fo);
		},
		useDebugValue: ns,
		useDeferredValue: function(e) {
			return as(Po(), Co.memoizedState, e);
		},
		useTransition: function() {
			return [Io(Fo)[0], Po().memoizedState];
		},
		useMutableSource: Ro,
		useSyncExternalStore: zo,
		useId: ss,
		unstable_isNewReconciler: !1
	}, gs = {
		readContext: Ga,
		useCallback: rs,
		useContext: Ga,
		useEffect: Zo,
		useImperativeHandle: ts,
		useInsertionEffect: Qo,
		useLayoutEffect: $o,
		useMemo: is,
		useReducer: Lo,
		useRef: qo,
		useState: function() {
			return Lo(Fo);
		},
		useDebugValue: ns,
		useDeferredValue: function(e) {
			var t = Po();
			return Co === null ? t.memoizedState = e : as(t, Co.memoizedState, e);
		},
		useTransition: function() {
			return [Lo(Fo)[0], Po().memoizedState];
		},
		useMutableSource: Ro,
		useSyncExternalStore: zo,
		useId: ss,
		unstable_isNewReconciler: !1
	};
	function _s(e, t) {
		if (e && e.defaultProps) {
			for (var n in t = M({}, t), e = e.defaultProps) t[n] === void 0 && (t[n] = e[n]);
			return t;
		}
		return t;
	}
	function vs(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : M({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var ys = {
		isMounted: function(e) {
			return (e = e._reactInternals) ? at(e) === e : !1;
		},
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = ml(), i = hl(e), a = $a(r, i);
			a.payload = t, n != null && (a.callback = n), t = eo(e, a, i), t !== null && (gl(t, e, i, r), to(t, e, i));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = ml(), i = hl(e), a = $a(r, i);
			a.tag = 1, a.payload = t, n != null && (a.callback = n), t = eo(e, a, i), t !== null && (gl(t, e, i, r), to(t, e, i));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = ml(), r = hl(e), i = $a(n, r);
			i.tag = 2, t != null && (i.callback = t), t = eo(e, i, r), t !== null && (gl(t, e, r, n), to(t, e, r));
		}
	};
	function bs(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !Cr(n, r) || !Cr(i, a) : !0;
	}
	function xs(e, t, n) {
		var r = !1, i = Hi, a = t.contextType;
		return typeof a == "object" && a ? a = Ga(a) : (i = qi(t) ? Gi : Ui.current, r = t.contextTypes, a = (r = r != null) ? Ki(e, i) : Hi), t = new t(n, a), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = ys, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = i, e.__reactInternalMemoizedMaskedChildContext = a), t;
	}
	function Ss(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && ys.enqueueReplaceState(t, t.state, null);
	}
	function Cs(e, t, n, r) {
		var i = e.stateNode;
		i.props = n, i.state = e.memoizedState, i.refs = {}, Za(e);
		var a = t.contextType;
		typeof a == "object" && a ? i.context = Ga(a) : (a = qi(t) ? Gi : Ui.current, i.context = Ki(e, a)), i.state = e.memoizedState, a = t.getDerivedStateFromProps, typeof a == "function" && (vs(e, t, a, n), i.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (t = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), t !== i.state && ys.enqueueReplaceState(i, i.state, null), ro(e, n, i, r), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308);
	}
	function ws(e, t) {
		try {
			var n = "", r = t;
			do
				n += P(r), r = r.return;
			while (r);
			var i = n;
		} catch (e) {
			i = "\nError generating stack: " + e.message + "\n" + e.stack;
		}
		return {
			value: e,
			source: t,
			stack: i,
			digest: null
		};
	}
	function Ts(e, t, n) {
		return {
			value: e,
			source: null,
			stack: n ?? null,
			digest: t ?? null
		};
	}
	function Es(e, t) {
		try {
			console.error(t.value);
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	var Ds = typeof WeakMap == "function" ? WeakMap : Map;
	function Os(e, t, n) {
		n = $a(-1, n), n.tag = 3, n.payload = { element: null };
		var r = t.value;
		return n.callback = function() {
			il || (il = !0, al = r), Es(e, t);
		}, n;
	}
	function ks(e, t, n) {
		n = $a(-1, n), n.tag = 3;
		var r = e.type.getDerivedStateFromError;
		if (typeof r == "function") {
			var i = t.value;
			n.payload = function() {
				return r(i);
			}, n.callback = function() {
				Es(e, t);
			};
		}
		var a = e.stateNode;
		return a !== null && typeof a.componentDidCatch == "function" && (n.callback = function() {
			Es(e, t), typeof r != "function" && (ol === null ? ol = /* @__PURE__ */ new Set([this]) : ol.add(this));
			var n = t.stack;
			this.componentDidCatch(t.value, { componentStack: n === null ? "" : n });
		}), n;
	}
	function As(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new Ds();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (i.add(n), e = zl.bind(null, e, t, n), t.then(e, e));
	}
	function js(e) {
		do {
			var t;
			if ((t = e.tag === 13) && (t = e.memoizedState, t = t === null || t.dehydrated !== null), t) return e;
			e = e.return;
		} while (e !== null);
		return null;
	}
	function Ms(e, t, n, r, i) {
		return e.mode & 1 ? (e.flags |= 65536, e.lanes = i, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = $a(-1, 1), t.tag = 2, eo(n, t, 1))), n.lanes |= 1), e);
	}
	var Ns = C.ReactCurrentOwner, Ps = !1;
	function Fs(e, t, n, r) {
		t.child = e === null ? Ia(t, null, n, r) : Fa(t, e.child, n, r);
	}
	function Is(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		return Wa(t, i), r = jo(e, t, n, r, a, i), n = Mo(), e !== null && !Ps ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, nc(e, t, i)) : (ba && n && ga(t), t.flags |= 1, Fs(e, t, r, i), t.child);
	}
	function Ls(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !ql(a) && a.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = a, Rs(e, t, a, r, i)) : (e = Xl(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, (e.lanes & i) === 0) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? Cr : n, n(o, r) && e.ref === t.ref) return nc(e, t, i);
		}
		return t.flags |= 1, e = Yl(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function Rs(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (Cr(a, r) && e.ref === t.ref) {
				if (Ps = !1, t.pendingProps = r = a, (e.lanes & i) !== 0) e.flags & 131072 && (Ps = !0);
				else return t.lanes = e.lanes, nc(e, t, i);
			}
		}
		return Vs(e, t, n, r, i);
	}
	function zs(e, t, n) {
		var r = t.pendingProps, i = r.children, a = e === null ? null : e.memoizedState;
		if (r.mode === "hidden") {
			if (!(t.mode & 1)) t.memoizedState = {
				baseLanes: 0,
				cachePool: null,
				transitions: null
			}, Vi(qc, Kc), Kc |= n;
			else {
				if (!(n & 0x40000000)) return e = a === null ? n : a.baseLanes | n, t.lanes = t.childLanes = 0x40000000, t.memoizedState = {
					baseLanes: e,
					cachePool: null,
					transitions: null
				}, t.updateQueue = null, Vi(qc, Kc), Kc |= e, null;
				t.memoizedState = {
					baseLanes: 0,
					cachePool: null,
					transitions: null
				}, r = a === null ? n : a.baseLanes, Vi(qc, Kc), Kc |= r;
			}
		} else a === null ? r = n : (r = a.baseLanes | n, t.memoizedState = null), Vi(qc, Kc), Kc |= r;
		return Fs(e, t, i, n), t.child;
	}
	function Bs(e, t) {
		var n = t.ref;
		(e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
	}
	function Vs(e, t, n, r, i) {
		var a = qi(n) ? Gi : Ui.current;
		return a = Ki(t, a), Wa(t, i), n = jo(e, t, n, r, a, i), r = Mo(), e !== null && !Ps ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, nc(e, t, i)) : (ba && r && ga(t), t.flags |= 1, Fs(e, t, n, i), t.child);
	}
	function Hs(e, t, n, r, i) {
		if (qi(n)) {
			var a = !0;
			Zi(t);
		} else a = !1;
		if (Wa(t, i), t.stateNode === null) tc(e, t), xs(t, n, r), Cs(t, n, r, i), r = !0;
		else if (e === null) {
			var o = t.stateNode, s = t.memoizedProps;
			o.props = s;
			var c = o.context, l = n.contextType;
			typeof l == "object" && l ? l = Ga(l) : (l = qi(n) ? Gi : Ui.current, l = Ki(t, l));
			var u = n.getDerivedStateFromProps, d = typeof u == "function" || typeof o.getSnapshotBeforeUpdate == "function";
			d || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (s !== r || c !== l) && Ss(t, o, r, l), Xa = !1;
			var f = t.memoizedState;
			o.state = f, ro(t, r, o, i), c = t.memoizedState, s !== r || f !== c || Wi.current || Xa ? (typeof u == "function" && (vs(t, n, u, r), c = t.memoizedState), (s = Xa || bs(t, n, s, r, f, c, l)) ? (d || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = c), o.props = r, o.state = c, o.context = l, r = s) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			o = t.stateNode, Qa(e, t), s = t.memoizedProps, l = t.type === t.elementType ? s : _s(t.type, s), o.props = l, d = t.pendingProps, f = o.context, c = n.contextType, typeof c == "object" && c ? c = Ga(c) : (c = qi(n) ? Gi : Ui.current, c = Ki(t, c));
			var p = n.getDerivedStateFromProps;
			(u = typeof p == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (s !== d || f !== c) && Ss(t, o, r, c), Xa = !1, f = t.memoizedState, o.state = f, ro(t, r, o, i);
			var m = t.memoizedState;
			s !== d || f !== m || Wi.current || Xa ? (typeof p == "function" && (vs(t, n, p, r), m = t.memoizedState), (l = Xa || bs(t, n, l, r, f, m, c) || !1) ? (u || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(r, m, c), typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(r, m, c)), typeof o.componentDidUpdate == "function" && (t.flags |= 4), typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || s === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = m), o.props = r, o.state = m, o.context = c, r = l) : (typeof o.componentDidUpdate != "function" || s === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return Us(e, t, n, r, a, i);
	}
	function Us(e, t, n, r, i, a) {
		Bs(e, t);
		var o = !!(t.flags & 128);
		if (!r && !o) return i && Qi(t, n, !1), nc(e, t, a);
		r = t.stateNode, Ns.current = t;
		var s = o && typeof n.getDerivedStateFromError != "function" ? null : r.render();
		return t.flags |= 1, e !== null && o ? (t.child = Fa(t, e.child, null, a), t.child = Fa(t, null, s, a)) : Fs(e, t, s, a), t.memoizedState = r.state, i && Qi(t, n, !0), t.child;
	}
	function Ws(e) {
		var t = e.stateNode;
		t.pendingContext ? Yi(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Yi(e, t.context, !1), uo(e, t.containerInfo);
	}
	function Gs(e, t, n, r, i) {
		return ka(), Aa(i), t.flags |= 256, Fs(e, t, n, r), t.child;
	}
	var Ks = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0
	};
	function qs(e) {
		return {
			baseLanes: e,
			cachePool: null,
			transitions: null
		};
	}
	function Js(e, t, n) {
		var r = t.pendingProps, i = ho.current, a = !1, o = !!(t.flags & 128), s;
		if ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : !!(i & 2)), s ? (a = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (i |= 1), Vi(ho, i & 1), e === null) return Ta(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.lanes = t.mode & 1 ? e.data === "$!" ? 8 : 0x40000000 : 1, null) : (o = r.children, e = r.fallback, a ? (r = t.mode, a = t.child, o = {
			mode: "hidden",
			children: o
		}, !(r & 1) && a !== null ? (a.childLanes = 0, a.pendingProps = o) : a = Ql(o, r, 0, null), e = Zl(e, r, n, null), a.return = t, e.return = t, a.sibling = e, t.child = a, t.child.memoizedState = qs(n), t.memoizedState = Ks, e) : Ys(t, o));
		if (i = e.memoizedState, i !== null && (s = i.dehydrated, s !== null)) return Zs(e, t, o, r, s, i, n);
		if (a) {
			a = r.fallback, o = t.mode, i = e.child, s = i.sibling;
			var c = {
				mode: "hidden",
				children: r.children
			};
			return !(o & 1) && t.child !== i ? (r = t.child, r.childLanes = 0, r.pendingProps = c, t.deletions = null) : (r = Yl(i, c), r.subtreeFlags = i.subtreeFlags & 0xe00000), s === null ? (a = Zl(a, o, n, null), a.flags |= 2) : a = Yl(s, a), a.return = t, r.return = t, r.sibling = a, t.child = r, r = a, a = t.child, o = e.child.memoizedState, o = o === null ? qs(n) : {
				baseLanes: o.baseLanes | n,
				cachePool: null,
				transitions: o.transitions
			}, a.memoizedState = o, a.childLanes = e.childLanes & ~n, t.memoizedState = Ks, r;
		}
		return a = e.child, e = a.sibling, r = Yl(a, {
			mode: "visible",
			children: r.children
		}), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
	}
	function Ys(e, t) {
		return t = Ql({
			mode: "visible",
			children: t
		}, e.mode, 0, null), t.return = e, e.child = t;
	}
	function Xs(e, t, n, r) {
		return r !== null && Aa(r), Fa(t, e.child, null, n), e = Ys(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function Zs(e, t, n, i, a, o, s) {
		if (n) return t.flags & 256 ? (t.flags &= -257, i = Ts(Error(r(422))), Xs(e, t, s, i)) : t.memoizedState === null ? (o = i.fallback, a = t.mode, i = Ql({
			mode: "visible",
			children: i.children
		}, a, 0, null), o = Zl(o, a, s, null), o.flags |= 2, i.return = t, o.return = t, i.sibling = o, t.child = i, t.mode & 1 && Fa(t, e.child, null, s), t.child.memoizedState = qs(s), t.memoizedState = Ks, o) : (t.child = e.child, t.flags |= 128, null);
		if (!(t.mode & 1)) return Xs(e, t, s, null);
		if (a.data === "$!") {
			if (i = a.nextSibling && a.nextSibling.dataset) var c = i.dgst;
			return i = c, o = Error(r(419)), i = Ts(o, i, void 0), Xs(e, t, s, i);
		}
		if (c = (s & e.childLanes) !== 0, Ps || c) {
			if (i = Uc, i !== null) {
				switch (s & -s) {
					case 4:
						a = 2;
						break;
					case 16:
						a = 8;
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
						a = 32;
						break;
					case 536870912:
						a = 268435456;
						break;
					default: a = 0;
				}
				a = (a & (i.suspendedLanes | s)) === 0 ? a : 0, a !== 0 && a !== o.retryLane && (o.retryLane = a, Ya(e, a), gl(i, e, a, -1));
			}
			return kl(), i = Ts(Error(r(421))), Xs(e, t, s, i);
		}
		return a.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Vl.bind(null, e), a._reactRetry = t, null) : (e = o.treeContext, ya = wi(a.nextSibling), va = t, ba = !0, xa = null, e !== null && (la[ua++] = fa, la[ua++] = pa, la[ua++] = da, fa = e.id, pa = e.overflow, da = t), t = Ys(t, i.children), t.flags |= 4096, t);
	}
	function Qs(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), Ua(e.return, t, n);
	}
	function $s(e, t, n, r, i) {
		var a = e.memoizedState;
		a === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i
		} : (a.isBackwards = t, a.rendering = null, a.renderingStartTime = 0, a.last = r, a.tail = n, a.tailMode = i);
	}
	function ec(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		if (Fs(e, t, r.children, n), r = ho.current, r & 2) r = r & 1 | 2, t.flags |= 128;
		else {
			if (e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
				if (e.tag === 13) e.memoizedState !== null && Qs(e, n, t);
				else if (e.tag === 19) Qs(e, n, t);
				else if (e.child !== null) {
					e.child.return = e, e = e.child;
					continue;
				}
				if (e === t) break;
				for (; e.sibling === null;) {
					if (e.return === null || e.return === t) break e;
					e = e.return;
				}
				e.sibling.return = e.return, e = e.sibling;
			}
			r &= 1;
		}
		if (Vi(ho, r), !(t.mode & 1)) t.memoizedState = null;
		else switch (i) {
			case "forwards":
				for (n = t.child, i = null; n !== null;) e = n.alternate, e !== null && go(e) === null && (i = n), n = n.sibling;
				n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), $s(t, !1, i, n, a);
				break;
			case "backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && go(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				$s(t, !0, n, null, a);
				break;
			case "together":
				$s(t, !1, null, null, void 0);
				break;
			default: t.memoizedState = null;
		}
		return t.child;
	}
	function tc(e, t) {
		!(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
	}
	function nc(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), Xc |= t.lanes, (n & t.childLanes) === 0) return null;
		if (e !== null && t.child !== e.child) throw Error(r(153));
		if (t.child !== null) {
			for (e = t.child, n = Yl(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Yl(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function rc(e, t, n) {
		switch (t.tag) {
			case 3:
				Ws(t), ka();
				break;
			case 5:
				po(t);
				break;
			case 1:
				qi(t.type) && Zi(t);
				break;
			case 4:
				uo(t, t.stateNode.containerInfo);
				break;
			case 10:
				var r = t.type._context, i = t.memoizedProps.value;
				Vi(La, r._currentValue), r._currentValue = i;
				break;
			case 13:
				if (r = t.memoizedState, r !== null) return r.dehydrated === null ? (n & t.child.childLanes) === 0 ? (Vi(ho, ho.current & 1), e = nc(e, t, n), e === null ? null : e.sibling) : Js(e, t, n) : (Vi(ho, ho.current & 1), t.flags |= 128, null);
				Vi(ho, ho.current & 1);
				break;
			case 19:
				if (r = (n & t.childLanes) !== 0, e.flags & 128) {
					if (r) return ec(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Vi(ho, ho.current), r) break;
				return null;
			case 22:
			case 23: return t.lanes = 0, zs(e, t, n);
		}
		return nc(e, t, n);
	}
	var ic = function(e, t) {
		for (var n = t.child; n !== null;) {
			if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
			else if (n.tag !== 4 && n.child !== null) {
				n.child.return = n, n = n.child;
				continue;
			}
			if (n === t) break;
			for (; n.sibling === null;) {
				if (n.return === null || n.return === t) return;
				n = n.return;
			}
			n.sibling.return = n.return, n = n.sibling;
		}
	}, ac = function(e, t, n, r) {
		var i = e.memoizedProps;
		if (i !== r) {
			e = t.stateNode, lo(oo.current);
			var o = null;
			switch (n) {
				case "input":
					i = ge(e, i), r = ge(e, r), o = [];
					break;
				case "select":
					i = M({}, i, { value: void 0 }), r = M({}, r, { value: void 0 }), o = [];
					break;
				case "textarea":
					i = Ce(e, i), r = Ce(e, r), o = [];
					break;
				default: typeof i.onClick != "function" && typeof r.onClick == "function" && (e.onclick = mi);
			}
			Ie(n, r);
			var s;
			for (u in n = null, i) if (!r.hasOwnProperty(u) && i.hasOwnProperty(u) && i[u] != null) {
				if (u === "style") {
					var c = i[u];
					for (s in c) c.hasOwnProperty(s) && (n ||= {}, n[s] = "");
				} else u !== "dangerouslySetInnerHTML" && u !== "children" && u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (a.hasOwnProperty(u) ? o ||= [] : (o ||= []).push(u, null));
			}
			for (u in r) {
				var l = r[u];
				if (c = i?.[u], r.hasOwnProperty(u) && l !== c && (l != null || c != null)) {
					if (u === "style") {
						if (c) {
							for (s in c) !c.hasOwnProperty(s) || l && l.hasOwnProperty(s) || (n ||= {}, n[s] = "");
							for (s in l) l.hasOwnProperty(s) && c[s] !== l[s] && (n ||= {}, n[s] = l[s]);
						} else n || (o ||= [], o.push(u, n)), n = l;
					} else u === "dangerouslySetInnerHTML" ? (l = l ? l.__html : void 0, c = c ? c.__html : void 0, l != null && c !== l && (o ||= []).push(u, l)) : u === "children" ? typeof l != "string" && typeof l != "number" || (o ||= []).push(u, "" + l) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && (a.hasOwnProperty(u) ? (l != null && u === "onScroll" && ei("scroll", e), o || c === l || (o = [])) : (o ||= []).push(u, l));
				}
			}
			n && (o ||= []).push("style", n);
			var u = o;
			(t.updateQueue = u) && (t.flags |= 4);
		}
	}, oc = function(e, t, n, r) {
		n !== r && (t.flags |= 4);
	};
	function sc(e, t) {
		if (!ba) switch (e.tailMode) {
			case "hidden":
				t = e.tail;
				for (var n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
				break;
			case "collapsed":
				n = e.tail;
				for (var r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
		}
	}
	function cc(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 0xe00000, r |= i.flags & 0xe00000, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function lc(e, t, n) {
		var i = t.pendingProps;
		switch (_a(t), t.tag) {
			case 2:
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14: return cc(t), null;
			case 1: return qi(t.type) && Ji(), cc(t), null;
			case 3: return i = t.stateNode, fo(), Bi(Wi), Bi(Ui), vo(), i.pendingContext && (i.context = i.pendingContext, i.pendingContext = null), (e === null || e.child === null) && (Da(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, xa !== null && (bl(xa), xa = null))), cc(t), null;
			case 5:
				mo(t);
				var o = lo(co.current);
				if (n = t.type, e !== null && t.stateNode != null) ac(e, t, n, i, o), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
				else {
					if (!i) {
						if (t.stateNode === null) throw Error(r(166));
						return cc(t), null;
					}
					if (e = lo(oo.current), Da(t)) {
						i = t.stateNode, n = t.type;
						var s = t.memoizedProps;
						switch (i[Di] = t, i[Oi] = s, e = !!(t.mode & 1), n) {
							case "dialog":
								ei("cancel", i), ei("close", i);
								break;
							case "iframe":
							case "object":
							case "embed":
								ei("load", i);
								break;
							case "video":
							case "audio":
								for (o = 0; o < Xr.length; o++) ei(Xr[o], i);
								break;
							case "source":
								ei("error", i);
								break;
							case "img":
							case "image":
							case "link":
								ei("error", i), ei("load", i);
								break;
							case "details":
								ei("toggle", i);
								break;
							case "input":
								_e(i, s), ei("invalid", i);
								break;
							case "select":
								i._wrapperState = { wasMultiple: !!s.multiple }, ei("invalid", i);
								break;
							case "textarea": we(i, s), ei("invalid", i);
						}
						for (var c in Ie(n, s), o = null, s) if (s.hasOwnProperty(c)) {
							var l = s[c];
							c === "children" ? typeof l == "string" ? i.textContent !== l && (!0 !== s.suppressHydrationWarning && pi(i.textContent, l, e), o = ["children", l]) : typeof l == "number" && i.textContent !== "" + l && (!0 !== s.suppressHydrationWarning && pi(i.textContent, l, e), o = ["children", "" + l]) : a.hasOwnProperty(c) && l != null && c === "onScroll" && ei("scroll", i);
						}
						switch (n) {
							case "input":
								pe(i), be(i, s, !0);
								break;
							case "textarea":
								pe(i), Ee(i);
								break;
							case "select":
							case "option": break;
							default: typeof s.onClick == "function" && (i.onclick = mi);
						}
						i = o, t.updateQueue = i, i !== null && (t.flags |= 4);
					} else {
						c = o.nodeType === 9 ? o : o.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = De(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = c.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof i.is == "string" ? e = c.createElement(n, { is: i.is }) : (e = c.createElement(n), n === "select" && (c = e, i.multiple ? c.multiple = !0 : i.size && (c.size = i.size))) : e = c.createElementNS(e, n), e[Di] = t, e[Oi] = i, ic(e, t, !1, !1), t.stateNode = e;
						e: {
							switch (c = Le(n, i), n) {
								case "dialog":
									ei("cancel", e), ei("close", e), o = i;
									break;
								case "iframe":
								case "object":
								case "embed":
									ei("load", e), o = i;
									break;
								case "video":
								case "audio":
									for (o = 0; o < Xr.length; o++) ei(Xr[o], e);
									o = i;
									break;
								case "source":
									ei("error", e), o = i;
									break;
								case "img":
								case "image":
								case "link":
									ei("error", e), ei("load", e), o = i;
									break;
								case "details":
									ei("toggle", e), o = i;
									break;
								case "input":
									_e(e, i), o = ge(e, i), ei("invalid", e);
									break;
								case "option":
									o = i;
									break;
								case "select":
									e._wrapperState = { wasMultiple: !!i.multiple }, o = M({}, i, { value: void 0 }), ei("invalid", e);
									break;
								case "textarea":
									we(e, i), o = Ce(e, i), ei("invalid", e);
									break;
								default: o = i;
							}
							for (s in Ie(n, o), l = o) if (l.hasOwnProperty(s)) {
								var u = l[s];
								s === "style" ? Pe(e, u) : s === "dangerouslySetInnerHTML" ? (u = u ? u.__html : void 0, u != null && Ae(e, u)) : s === "children" ? typeof u == "string" ? (n !== "textarea" || u !== "") && je(e, u) : typeof u == "number" && je(e, "" + u) : s !== "suppressContentEditableWarning" && s !== "suppressHydrationWarning" && s !== "autoFocus" && (a.hasOwnProperty(s) ? u != null && s === "onScroll" && ei("scroll", e) : u != null && S(e, s, u, c));
							}
							switch (n) {
								case "input":
									pe(e), be(e, i, !1);
									break;
								case "textarea":
									pe(e), Ee(e);
									break;
								case "option":
									i.value != null && e.setAttribute("value", "" + I(i.value));
									break;
								case "select":
									e.multiple = !!i.multiple, s = i.value, s == null ? i.defaultValue != null && L(e, !!i.multiple, i.defaultValue, !0) : L(e, !!i.multiple, s, !1);
									break;
								default: typeof o.onClick == "function" && (e.onclick = mi);
							}
							switch (n) {
								case "button":
								case "input":
								case "select":
								case "textarea":
									i = !!i.autoFocus;
									break e;
								case "img":
									i = !0;
									break e;
								default: i = !1;
							}
						}
						i && (t.flags |= 4);
					}
					t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
				}
				return cc(t), null;
			case 6:
				if (e && t.stateNode != null) oc(e, t, e.memoizedProps, i);
				else {
					if (typeof i != "string" && t.stateNode === null) throw Error(r(166));
					if (n = lo(co.current), lo(oo.current), Da(t)) {
						if (i = t.stateNode, n = t.memoizedProps, i[Di] = t, (s = i.nodeValue !== n) && (e = va, e !== null)) switch (e.tag) {
							case 3:
								pi(i.nodeValue, n, !!(e.mode & 1));
								break;
							case 5: !0 !== e.memoizedProps.suppressHydrationWarning && pi(i.nodeValue, n, !!(e.mode & 1));
						}
						s && (t.flags |= 4);
					} else i = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(i), i[Di] = t, t.stateNode = i;
				}
				return cc(t), null;
			case 13:
				if (Bi(ho), i = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (ba && ya !== null && t.mode & 1 && !(t.flags & 128)) Oa(), ka(), t.flags |= 98560, s = !1;
					else if (s = Da(t), i !== null && i.dehydrated !== null) {
						if (e === null) {
							if (!s) throw Error(r(318));
							if (s = t.memoizedState, s = s === null ? null : s.dehydrated, !s) throw Error(r(317));
							s[Di] = t;
						} else ka(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						cc(t), s = !1;
					} else xa !== null && (bl(xa), xa = null), s = !0;
					if (!s) return t.flags & 65536 ? t : null;
				}
				return t.flags & 128 ? (t.lanes = n, t) : (i = i !== null, i !== (e !== null && e.memoizedState !== null) && i && (t.child.flags |= 8192, t.mode & 1 && (e === null || ho.current & 1 ? Jc === 0 && (Jc = 3) : kl())), t.updateQueue !== null && (t.flags |= 4), cc(t), null);
			case 4: return fo(), e === null && ri(t.stateNode.containerInfo), cc(t), null;
			case 10: return Ha(t.type._context), cc(t), null;
			case 17: return qi(t.type) && Ji(), cc(t), null;
			case 19:
				if (Bi(ho), s = t.memoizedState, s === null) return cc(t), null;
				if (i = !!(t.flags & 128), c = s.rendering, c === null) {
					if (i) sc(s, !1);
					else {
						if (Jc !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if (c = go(e), c !== null) {
								for (t.flags |= 128, sc(s, !1), i = c.updateQueue, i !== null && (t.updateQueue = i, t.flags |= 4), t.subtreeFlags = 0, i = n, n = t.child; n !== null;) s = n, e = i, s.flags &= 0xe00002, c = s.alternate, c === null ? (s.childLanes = 0, s.lanes = e, s.child = null, s.subtreeFlags = 0, s.memoizedProps = null, s.memoizedState = null, s.updateQueue = null, s.dependencies = null, s.stateNode = null) : (s.childLanes = c.childLanes, s.lanes = c.lanes, s.child = c.child, s.subtreeFlags = 0, s.deletions = null, s.memoizedProps = c.memoizedProps, s.memoizedState = c.memoizedState, s.updateQueue = c.updateQueue, s.type = c.type, e = c.dependencies, s.dependencies = e === null ? null : {
									lanes: e.lanes,
									firstContext: e.firstContext
								}), n = n.sibling;
								return Vi(ho, ho.current & 1 | 2), t.child;
							}
							e = e.sibling;
						}
						s.tail !== null && ht() > nl && (t.flags |= 128, i = !0, sc(s, !1), t.lanes = 4194304);
					}
				} else {
					if (!i) {
						if (e = go(c), e !== null) {
							if (t.flags |= 128, i = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), sc(s, !0), s.tail === null && s.tailMode === "hidden" && !c.alternate && !ba) return cc(t), null;
						} else 2 * ht() - s.renderingStartTime > nl && n !== 0x40000000 && (t.flags |= 128, i = !0, sc(s, !1), t.lanes = 4194304);
					}
					s.isBackwards ? (c.sibling = t.child, t.child = c) : (n = s.last, n === null ? t.child = c : n.sibling = c, s.last = c);
				}
				return s.tail === null ? (cc(t), null) : (t = s.tail, s.rendering = t, s.tail = t.sibling, s.renderingStartTime = ht(), t.sibling = null, n = ho.current, Vi(ho, i ? n & 1 | 2 : n & 1), t);
			case 22:
			case 23: return El(), i = t.memoizedState !== null, e !== null && e.memoizedState !== null !== i && (t.flags |= 8192), i && t.mode & 1 ? Kc & 0x40000000 && (cc(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : cc(t), null;
			case 24:
			case 25: return null;
		}
		throw Error(r(156, t.tag));
	}
	function uc(e, t) {
		switch (_a(t), t.tag) {
			case 1: return qi(t.type) && Ji(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return fo(), Bi(Wi), Bi(Ui), vo(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 5: return mo(t), null;
			case 13:
				if (Bi(ho), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(r(340));
					ka();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return Bi(ho), null;
			case 4: return fo(), null;
			case 10: return Ha(t.type._context), null;
			case 22:
			case 23: return El(), null;
			default: return null;
		}
	}
	var dc = !1, fc = !1, pc = typeof WeakSet == "function" ? WeakSet : Set, X = null;
	function mc(e, t) {
		var n = e.ref;
		if (n !== null) {
			if (typeof n == "function") try {
				n(null);
			} catch (n) {
				$(e, t, n);
			}
			else n.current = null;
		}
	}
	function hc(e, t, n) {
		try {
			n();
		} catch (n) {
			$(e, t, n);
		}
	}
	var gc = !1;
	function _c(e, t) {
		if (hi = un, e = Dr(), Or(e)) {
			if ("selectionStart" in e) var n = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else e: {
				n = (n = e.ownerDocument) && n.defaultView || window;
				var i = n.getSelection && n.getSelection();
				if (i && i.rangeCount !== 0) {
					n = i.anchorNode;
					var a = i.anchorOffset, o = i.focusNode;
					i = i.focusOffset;
					try {
						n.nodeType, o.nodeType;
					} catch {
						n = null;
						break e;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					t: for (;;) {
						for (var m; f !== n || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || i !== 0 && f.nodeType !== 3 || (l = s + i), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break t;
							if (p === n && ++u === a && (c = s), p === o && ++d === i && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					n = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else n = null;
			}
			n ||= {
				start: 0,
				end: 0
			};
		} else n = null;
		for (gi = {
			focusedElem: e,
			selectionRange: n
		}, un = !1, X = t; X !== null;) if (t = X, e = t.child, t.subtreeFlags & 1028 && e !== null) e.return = t, X = e;
		else for (; X !== null;) {
			t = X;
			try {
				var h = t.alternate;
				if (t.flags & 1024) switch (t.tag) {
					case 0:
					case 11:
					case 15: break;
					case 1:
						if (h !== null) {
							var g = h.memoizedProps, _ = h.memoizedState, v = t.stateNode;
							v.__reactInternalSnapshotBeforeUpdate = v.getSnapshotBeforeUpdate(t.elementType === t.type ? g : _s(t.type, g), _);
						}
						break;
					case 3:
						var y = t.stateNode.containerInfo;
						y.nodeType === 1 ? y.textContent = "" : y.nodeType === 9 && y.documentElement && y.removeChild(y.documentElement);
						break;
					case 5:
					case 6:
					case 4:
					case 17: break;
					default: throw Error(r(163));
				}
			} catch (e) {
				$(t, t.return, e);
			}
			if (e = t.sibling, e !== null) {
				e.return = t.return, X = e;
				break;
			}
			X = t.return;
		}
		return h = gc, gc = !1, h;
	}
	function vc(e, t, n) {
		var r = t.updateQueue;
		if (r = r === null ? null : r.lastEffect, r !== null) {
			var i = r = r.next;
			do {
				if ((i.tag & e) === e) {
					var a = i.destroy;
					i.destroy = void 0, a !== void 0 && hc(t, n, a);
				}
				i = i.next;
			} while (i !== r);
		}
	}
	function yc(e, t) {
		if (t = t.updateQueue, t = t === null ? null : t.lastEffect, t !== null) {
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
	function bc(e) {
		var t = e.ref;
		if (t !== null) {
			var n = e.stateNode;
			e.tag, e = n, typeof t == "function" ? t(e) : t.current = e;
		}
	}
	function xc(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, xc(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[Di], delete t[Oi], delete t[Ai], delete t[ji], delete t[Mi])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	function Sc(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 4;
	}
	function Cc(e) {
		e: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || Sc(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function wc(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = mi));
		else if (r !== 4 && (e = e.child, e !== null)) for (wc(e, t, n), e = e.sibling; e !== null;) wc(e, t, n), e = e.sibling;
	}
	function Tc(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
		else if (r !== 4 && (e = e.child, e !== null)) for (Tc(e, t, n), e = e.sibling; e !== null;) Tc(e, t, n), e = e.sibling;
	}
	var Ec = null, Dc = !1;
	function Oc(e, t, n) {
		for (n = n.child; n !== null;) kc(e, t, n), n = n.sibling;
	}
	function kc(e, t, n) {
		if (St && typeof St.onCommitFiberUnmount == "function") try {
			St.onCommitFiberUnmount(xt, n);
		} catch {}
		switch (n.tag) {
			case 5: fc || mc(n, t);
			case 6:
				var r = Ec, i = Dc;
				Ec = null, Oc(e, t, n), Ec = r, Dc = i, Ec !== null && (Dc ? (e = Ec, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Ec.removeChild(n.stateNode));
				break;
			case 18:
				Ec !== null && (Dc ? (e = Ec, n = n.stateNode, e.nodeType === 8 ? Ci(e.parentNode, n) : e.nodeType === 1 && Ci(e, n), ln(e)) : Ci(Ec, n.stateNode));
				break;
			case 4:
				r = Ec, i = Dc, Ec = n.stateNode.containerInfo, Dc = !0, Oc(e, t, n), Ec = r, Dc = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				if (!fc && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
					i = r = r.next;
					do {
						var a = i, o = a.destroy;
						a = a.tag, o !== void 0 && (a & 2 || a & 4) && hc(n, t, o), i = i.next;
					} while (i !== r);
				}
				Oc(e, t, n);
				break;
			case 1:
				if (!fc && (mc(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
					r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
				} catch (e) {
					$(n, t, e);
				}
				Oc(e, t, n);
				break;
			case 21:
				Oc(e, t, n);
				break;
			case 22:
				n.mode & 1 ? (fc = (r = fc) || n.memoizedState !== null, Oc(e, t, n), fc = r) : Oc(e, t, n);
				break;
			default: Oc(e, t, n);
		}
	}
	function Ac(e) {
		var t = e.updateQueue;
		if (t !== null) {
			e.updateQueue = null;
			var n = e.stateNode;
			n === null && (n = e.stateNode = new pc()), t.forEach(function(t) {
				var r = Hl.bind(null, e, t);
				n.has(t) || (n.add(t), t.then(r, r));
			});
		}
	}
	function jc(e, t) {
		var n = t.deletions;
		if (n !== null) for (var i = 0; i < n.length; i++) {
			var a = n[i];
			try {
				var o = e, s = t, c = s;
				e: for (; c !== null;) {
					switch (c.tag) {
						case 5:
							Ec = c.stateNode, Dc = !1;
							break e;
						case 3:
						case 4:
							Ec = c.stateNode.containerInfo, Dc = !0;
							break e;
					}
					c = c.return;
				}
				if (Ec === null) throw Error(r(160));
				kc(o, s, a), Ec = null, Dc = !1;
				var l = a.alternate;
				l !== null && (l.return = null), a.return = null;
			} catch (e) {
				$(a, t, e);
			}
		}
		if (t.subtreeFlags & 12854) for (t = t.child; t !== null;) Mc(t, e), t = t.sibling;
	}
	function Mc(e, t) {
		var n = e.alternate, i = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (jc(t, e), Nc(e), i & 4) {
					try {
						vc(3, e, e.return), yc(3, e);
					} catch (t) {
						$(e, e.return, t);
					}
					try {
						vc(5, e, e.return);
					} catch (t) {
						$(e, e.return, t);
					}
				}
				break;
			case 1:
				jc(t, e), Nc(e), i & 512 && n !== null && mc(n, n.return);
				break;
			case 5:
				if (jc(t, e), Nc(e), i & 512 && n !== null && mc(n, n.return), e.flags & 32) {
					var a = e.stateNode;
					try {
						je(a, "");
					} catch (t) {
						$(e, e.return, t);
					}
				}
				if (i & 4 && (a = e.stateNode, a != null)) {
					var o = e.memoizedProps, s = n === null ? o : n.memoizedProps, c = e.type, l = e.updateQueue;
					if (e.updateQueue = null, l !== null) try {
						c === "input" && o.type === "radio" && o.name != null && ve(a, o), Le(c, s);
						var u = Le(c, o);
						for (s = 0; s < l.length; s += 2) {
							var d = l[s], f = l[s + 1];
							d === "style" ? Pe(a, f) : d === "dangerouslySetInnerHTML" ? Ae(a, f) : d === "children" ? je(a, f) : S(a, d, f, u);
						}
						switch (c) {
							case "input":
								ye(a, o);
								break;
							case "textarea":
								Te(a, o);
								break;
							case "select":
								var p = a._wrapperState.wasMultiple;
								a._wrapperState.wasMultiple = !!o.multiple;
								var m = o.value;
								m == null ? p !== !!o.multiple && (o.defaultValue == null ? L(a, !!o.multiple, o.multiple ? [] : "", !1) : L(a, !!o.multiple, o.defaultValue, !0)) : L(a, !!o.multiple, m, !1);
						}
						a[Oi] = o;
					} catch (t) {
						$(e, e.return, t);
					}
				}
				break;
			case 6:
				if (jc(t, e), Nc(e), i & 4) {
					if (e.stateNode === null) throw Error(r(162));
					a = e.stateNode, o = e.memoizedProps;
					try {
						a.nodeValue = o;
					} catch (t) {
						$(e, e.return, t);
					}
				}
				break;
			case 3:
				if (jc(t, e), Nc(e), i & 4 && n !== null && n.memoizedState.isDehydrated) try {
					ln(t.containerInfo);
				} catch (t) {
					$(e, e.return, t);
				}
				break;
			case 4:
				jc(t, e), Nc(e);
				break;
			case 13:
				jc(t, e), Nc(e), a = e.child, a.flags & 8192 && (o = a.memoizedState !== null, a.stateNode.isHidden = o, !o || a.alternate !== null && a.alternate.memoizedState !== null || (tl = ht())), i & 4 && Ac(e);
				break;
			case 22:
				if (d = n !== null && n.memoizedState !== null, e.mode & 1 ? (fc = (u = fc) || d, jc(t, e), fc = u) : jc(t, e), Nc(e), i & 8192) {
					if (u = e.memoizedState !== null, (e.stateNode.isHidden = u) && !d && e.mode & 1) for (X = e, d = e.child; d !== null;) {
						for (f = X = d; X !== null;) {
							switch (p = X, m = p.child, p.tag) {
								case 0:
								case 11:
								case 14:
								case 15:
									vc(4, p, p.return);
									break;
								case 1:
									mc(p, p.return);
									var h = p.stateNode;
									if (typeof h.componentWillUnmount == "function") {
										i = p, n = p.return;
										try {
											t = i, h.props = t.memoizedProps, h.state = t.memoizedState, h.componentWillUnmount();
										} catch (e) {
											$(i, n, e);
										}
									}
									break;
								case 5:
									mc(p, p.return);
									break;
								case 22: if (p.memoizedState !== null) {
									Lc(f);
									continue;
								}
							}
							m === null ? Lc(f) : (m.return = p, X = m);
						}
						d = d.sibling;
					}
					e: for (d = null, f = e;;) {
						if (f.tag === 5) {
							if (d === null) {
								d = f;
								try {
									a = f.stateNode, u ? (o = a.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (c = f.stateNode, l = f.memoizedProps.style, s = l != null && l.hasOwnProperty("display") ? l.display : null, c.style.display = Ne("display", s));
								} catch (t) {
									$(e, e.return, t);
								}
							}
						} else if (f.tag === 6) {
							if (d === null) try {
								f.stateNode.nodeValue = u ? "" : f.memoizedProps;
							} catch (t) {
								$(e, e.return, t);
							}
						} else if ((f.tag !== 22 && f.tag !== 23 || f.memoizedState === null || f === e) && f.child !== null) {
							f.child.return = f, f = f.child;
							continue;
						}
						if (f === e) break;
						for (; f.sibling === null;) {
							if (f.return === null || f.return === e) break e;
							d === f && (d = null), f = f.return;
						}
						d === f && (d = null), f.sibling.return = f.return, f = f.sibling;
					}
				}
				break;
			case 19:
				jc(t, e), Nc(e), i & 4 && Ac(e);
				break;
			case 21: break;
			default: jc(t, e), Nc(e);
		}
	}
	function Nc(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				e: {
					for (var n = e.return; n !== null;) {
						if (Sc(n)) {
							var i = n;
							break e;
						}
						n = n.return;
					}
					throw Error(r(160));
				}
				switch (i.tag) {
					case 5:
						var a = i.stateNode;
						i.flags & 32 && (je(a, ""), i.flags &= -33), Tc(e, Cc(e), a);
						break;
					case 3:
					case 4:
						var o = i.stateNode.containerInfo;
						wc(e, Cc(e), o);
						break;
					default: throw Error(r(161));
				}
			} catch (t) {
				$(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function Pc(e, t, n) {
		X = e, Fc(e, t, n);
	}
	function Fc(e, t, n) {
		for (var r = !!(e.mode & 1); X !== null;) {
			var i = X, a = i.child;
			if (i.tag === 22 && r) {
				var o = i.memoizedState !== null || dc;
				if (!o) {
					var s = i.alternate, c = s !== null && s.memoizedState !== null || fc;
					s = dc;
					var l = fc;
					if (dc = o, (fc = c) && !l) for (X = i; X !== null;) o = X, c = o.child, o.tag === 22 && o.memoizedState !== null || c === null ? Rc(i) : (c.return = o, X = c);
					for (; a !== null;) X = a, Fc(a, t, n), a = a.sibling;
					X = i, dc = s, fc = l;
				}
				Ic(e, t, n);
			} else i.subtreeFlags & 8772 && a !== null ? (a.return = i, X = a) : Ic(e, t, n);
		}
	}
	function Ic(e) {
		for (; X !== null;) {
			var t = X;
			if (t.flags & 8772) {
				var n = t.alternate;
				try {
					if (t.flags & 8772) switch (t.tag) {
						case 0:
						case 11:
						case 15:
							fc || yc(5, t);
							break;
						case 1:
							var i = t.stateNode;
							if (t.flags & 4 && !fc) {
								if (n === null) i.componentDidMount();
								else {
									var a = t.elementType === t.type ? n.memoizedProps : _s(t.type, n.memoizedProps);
									i.componentDidUpdate(a, n.memoizedState, i.__reactInternalSnapshotBeforeUpdate);
								}
							}
							var o = t.updateQueue;
							o !== null && io(t, o, i);
							break;
						case 3:
							var s = t.updateQueue;
							if (s !== null) {
								if (n = null, t.child !== null) switch (t.child.tag) {
									case 5:
									case 1: n = t.child.stateNode;
								}
								io(t, s, n);
							}
							break;
						case 5:
							var c = t.stateNode;
							if (n === null && t.flags & 4) {
								n = c;
								var l = t.memoizedProps;
								switch (t.type) {
									case "button":
									case "input":
									case "select":
									case "textarea":
										l.autoFocus && n.focus();
										break;
									case "img": l.src && (n.src = l.src);
								}
							}
							break;
						case 6:
						case 4:
						case 12: break;
						case 13:
							if (t.memoizedState === null) {
								var u = t.alternate;
								if (u !== null) {
									var d = u.memoizedState;
									if (d !== null) {
										var f = d.dehydrated;
										f !== null && ln(f);
									}
								}
							}
							break;
						case 19:
						case 17:
						case 21:
						case 22:
						case 23:
						case 25: break;
						default: throw Error(r(163));
					}
					fc || t.flags & 512 && bc(t);
				} catch (e) {
					$(t, t.return, e);
				}
			}
			if (t === e) {
				X = null;
				break;
			}
			if (n = t.sibling, n !== null) {
				n.return = t.return, X = n;
				break;
			}
			X = t.return;
		}
	}
	function Lc(e) {
		for (; X !== null;) {
			var t = X;
			if (t === e) {
				X = null;
				break;
			}
			var n = t.sibling;
			if (n !== null) {
				n.return = t.return, X = n;
				break;
			}
			X = t.return;
		}
	}
	function Rc(e) {
		for (; X !== null;) {
			var t = X;
			try {
				switch (t.tag) {
					case 0:
					case 11:
					case 15:
						var n = t.return;
						try {
							yc(4, t);
						} catch (e) {
							$(t, n, e);
						}
						break;
					case 1:
						var r = t.stateNode;
						if (typeof r.componentDidMount == "function") {
							var i = t.return;
							try {
								r.componentDidMount();
							} catch (e) {
								$(t, i, e);
							}
						}
						var a = t.return;
						try {
							bc(t);
						} catch (e) {
							$(t, a, e);
						}
						break;
					case 5:
						var o = t.return;
						try {
							bc(t);
						} catch (e) {
							$(t, o, e);
						}
				}
			} catch (e) {
				$(t, t.return, e);
			}
			if (t === e) {
				X = null;
				break;
			}
			var s = t.sibling;
			if (s !== null) {
				s.return = t.return, X = s;
				break;
			}
			X = t.return;
		}
	}
	var zc = Math.ceil, Bc = C.ReactCurrentDispatcher, Vc = C.ReactCurrentOwner, Hc = C.ReactCurrentBatchConfig, Z = 0, Uc = null, Wc = null, Gc = 0, Kc = 0, qc = zi(0), Jc = 0, Yc = null, Xc = 0, Zc = 0, Qc = 0, $c = null, el = null, tl = 0, nl = 1e400, rl = null, il = !1, al = null, ol = null, sl = !1, cl = null, ll = 0, ul = 0, dl = null, fl = -1, pl = 0;
	function ml() {
		return Z & 6 ? ht() : fl === -1 ? fl = ht() : fl;
	}
	function hl(e) {
		return e.mode & 1 ? Z & 2 && Gc !== 0 ? Gc & -Gc : ja.transition === null ? (e = H, e === 0 ? (e = window.event, e = e === void 0 ? 16 : gn(e.type)) : e) : (pl === 0 && (pl = Ft()), pl) : 1;
	}
	function gl(e, t, n, i) {
		if (50 < ul) throw ul = 0, dl = null, Error(r(185));
		Lt(e, n, i), Z & 2 && e === Uc || (e === Uc && (!(Z & 2) && (Zc |= n), Jc === 4 && Sl(e, Gc)), _l(e, i), n === 1 && Z === 0 && !(t.mode & 1) && (nl = ht() + 500, ea && ia()));
	}
	function _l(e, t) {
		var n = e.callbackNode;
		Nt(e, t);
		var r = jt(e, e === Uc ? Gc : 0);
		if (r === 0) n !== null && ft(n), e.callbackNode = null, e.callbackPriority = 0;
		else if (t = r & -r, e.callbackPriority !== t) {
			if (n != null && ft(n), t === 1) e.tag === 0 ? ra(Cl.bind(null, e)) : na(Cl.bind(null, e)), xi(function() {
				!(Z & 6) && ia();
			}), n = null;
			else {
				switch (U(r)) {
					case 1:
						n = V;
						break;
					case 4:
						n = _t;
						break;
					case 16:
						n = vt;
						break;
					case 536870912:
						n = bt;
						break;
					default: n = vt;
				}
				n = Wl(n, vl.bind(null, e));
			}
			e.callbackPriority = t, e.callbackNode = n;
		}
	}
	function vl(e, t) {
		if (fl = -1, pl = 0, Z & 6) throw Error(r(327));
		var n = e.callbackNode;
		if (Ll() && e.callbackNode !== n) return null;
		var i = jt(e, e === Uc ? Gc : 0);
		if (i === 0) return null;
		if (i & 30 || (i & e.expiredLanes) !== 0 || t) t = Al(e, i);
		else {
			t = i;
			var a = Z;
			Z |= 2;
			var o = Ol();
			(Uc !== e || Gc !== t) && (rl = null, nl = ht() + 500, Q(e, t));
			do
				try {
					Ml();
					break;
				} catch (t) {
					Dl(e, t);
				}
			while (1);
			Va(), Bc.current = o, Z = a, Wc === null ? (Uc = null, Gc = 0, t = Jc) : t = 0;
		}
		if (t !== 0) {
			if (t === 2 && (a = Pt(e), a !== 0 && (i = a, t = yl(e, a))), t === 1) throw n = Yc, Q(e, 0), Sl(e, i), _l(e, ht()), n;
			if (t === 6) Sl(e, i);
			else {
				if (a = e.current.alternate, !(i & 30) && !xl(a) && (t = Al(e, i), t === 2 && (o = Pt(e), o !== 0 && (i = o, t = yl(e, o))), t === 1)) throw n = Yc, Q(e, 0), Sl(e, i), _l(e, ht()), n;
				switch (e.finishedWork = a, e.finishedLanes = i, t) {
					case 0:
					case 1: throw Error(r(345));
					case 2:
						Fl(e, el, rl);
						break;
					case 3:
						if (Sl(e, i), (i & 0x7c00000) === i && (t = tl + 500 - ht(), 10 < t)) {
							if (jt(e, 0) !== 0) break;
							if (a = e.suspendedLanes, (a & i) !== i) {
								ml(), e.pingedLanes |= e.suspendedLanes & a;
								break;
							}
							e.timeoutHandle = vi(Fl.bind(null, e, el, rl), t);
							break;
						}
						Fl(e, el, rl);
						break;
					case 4:
						if (Sl(e, i), (i & 4194240) === i) break;
						for (t = e.eventTimes, a = -1; 0 < i;) {
							var s = 31 - wt(i);
							o = 1 << s, s = t[s], s > a && (a = s), i &= ~o;
						}
						if (i = a, i = ht() - i, i = (120 > i ? 120 : 480 > i ? 480 : 1080 > i ? 1080 : 1920 > i ? 1920 : 3e3 > i ? 3e3 : 4320 > i ? 4320 : 1960 * zc(i / 1960)) - i, 10 < i) {
							e.timeoutHandle = vi(Fl.bind(null, e, el, rl), i);
							break;
						}
						Fl(e, el, rl);
						break;
					case 5:
						Fl(e, el, rl);
						break;
					default: throw Error(r(329));
				}
			}
		}
		return _l(e, ht()), e.callbackNode === n ? vl.bind(null, e) : null;
	}
	function yl(e, t) {
		var n = $c;
		return e.current.memoizedState.isDehydrated && (Q(e, t).flags |= 256), e = Al(e, t), e !== 2 && (t = el, el = n, t !== null && bl(t)), e;
	}
	function bl(e) {
		el === null ? el = e : el.push.apply(el, e);
	}
	function xl(e) {
		for (var t = e;;) {
			if (t.flags & 16384) {
				var n = t.updateQueue;
				if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
					var i = n[r], a = i.getSnapshot;
					i = i.value;
					try {
						if (!Sr(a(), i)) return !1;
					} catch {
						return !1;
					}
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function Sl(e, t) {
		for (t &= ~Qc, t &= ~Zc, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t;) {
			var n = 31 - wt(t), r = 1 << n;
			e[n] = -1, t &= ~r;
		}
	}
	function Cl(e) {
		if (Z & 6) throw Error(r(327));
		Ll();
		var t = jt(e, 0);
		if (!(t & 1)) return _l(e, ht()), null;
		var n = Al(e, t);
		if (e.tag !== 0 && n === 2) {
			var i = Pt(e);
			i !== 0 && (t = i, n = yl(e, i));
		}
		if (n === 1) throw n = Yc, Q(e, 0), Sl(e, t), _l(e, ht()), n;
		if (n === 6) throw Error(r(345));
		return e.finishedWork = e.current.alternate, e.finishedLanes = t, Fl(e, el, rl), _l(e, ht()), null;
	}
	function wl(e, t) {
		var n = Z;
		Z |= 1;
		try {
			return e(t);
		} finally {
			Z = n, Z === 0 && (nl = ht() + 500, ea && ia());
		}
	}
	function Tl(e) {
		cl !== null && cl.tag === 0 && !(Z & 6) && Ll();
		var t = Z;
		Z |= 1;
		var n = Hc.transition, r = H;
		try {
			if (Hc.transition = null, H = 1, e) return e();
		} finally {
			H = r, Hc.transition = n, Z = t, !(Z & 6) && ia();
		}
	}
	function El() {
		Kc = qc.current, Bi(qc);
	}
	function Q(e, t) {
		e.finishedWork = null, e.finishedLanes = 0;
		var n = e.timeoutHandle;
		if (n !== -1 && (e.timeoutHandle = -1, yi(n)), Wc !== null) for (n = Wc.return; n !== null;) {
			var r = n;
			switch (_a(r), r.tag) {
				case 1:
					r = r.type.childContextTypes, r != null && Ji();
					break;
				case 3:
					fo(), Bi(Wi), Bi(Ui), vo();
					break;
				case 5:
					mo(r);
					break;
				case 4:
					fo();
					break;
				case 13:
				case 19:
					Bi(ho);
					break;
				case 10:
					Ha(r.type._context);
					break;
				case 22:
				case 23: El();
			}
			n = n.return;
		}
		if (Uc = e, Wc = e = Yl(e.current, null), Gc = Kc = t, Jc = 0, Yc = null, Qc = Zc = Xc = 0, el = $c = null, Ka !== null) {
			for (t = 0; t < Ka.length; t++) if (n = Ka[t], r = n.interleaved, r !== null) {
				n.interleaved = null;
				var i = r.next, a = n.pending;
				if (a !== null) {
					var o = a.next;
					a.next = i, r.next = o;
				}
				n.pending = r;
			}
			Ka = null;
		}
		return e;
	}
	function Dl(e, t) {
		do {
			var n = Wc;
			try {
				if (Va(), yo.current = ps, To) {
					for (var i = So.memoizedState; i !== null;) {
						var a = i.queue;
						a !== null && (a.pending = null), i = i.next;
					}
					To = !1;
				}
				if (xo = 0, wo = Co = So = null, Eo = !1, Do = 0, Vc.current = null, n === null || n.return === null) {
					Jc = 1, Yc = t, Wc = null;
					break;
				}
				e: {
					var o = e, s = n.return, c = n, l = t;
					if (t = Gc, c.flags |= 32768, typeof l == "object" && l && typeof l.then == "function") {
						var u = l, d = c, f = d.tag;
						if (!(d.mode & 1) && (f === 0 || f === 11 || f === 15)) {
							var p = d.alternate;
							p ? (d.updateQueue = p.updateQueue, d.memoizedState = p.memoizedState, d.lanes = p.lanes) : (d.updateQueue = null, d.memoizedState = null);
						}
						var m = js(s);
						if (m !== null) {
							m.flags &= -257, Ms(m, s, c, o, t), m.mode & 1 && As(o, u, t), t = m, l = u;
							var h = t.updateQueue;
							if (h === null) {
								var g = /* @__PURE__ */ new Set();
								g.add(l), t.updateQueue = g;
							} else h.add(l);
							break e;
						}
						if (!(t & 1)) {
							As(o, u, t), kl();
							break e;
						}
						l = Error(r(426));
					} else if (ba && c.mode & 1) {
						var _ = js(s);
						if (_ !== null) {
							!(_.flags & 65536) && (_.flags |= 256), Ms(_, s, c, o, t), Aa(ws(l, c));
							break e;
						}
					}
					o = l = ws(l, c), Jc !== 4 && (Jc = 2), $c === null ? $c = [o] : $c.push(o), o = s;
					do {
						switch (o.tag) {
							case 3:
								o.flags |= 65536, t &= -t, o.lanes |= t;
								var v = Os(o, l, t);
								no(o, v);
								break e;
							case 1:
								c = l;
								var y = o.type, b = o.stateNode;
								if (!(o.flags & 128) && (typeof y.getDerivedStateFromError == "function" || b !== null && typeof b.componentDidCatch == "function" && (ol === null || !ol.has(b)))) {
									o.flags |= 65536, t &= -t, o.lanes |= t;
									var x = ks(o, c, t);
									no(o, x);
									break e;
								}
						}
						o = o.return;
					} while (o !== null);
				}
				Pl(n);
			} catch (e) {
				t = e, Wc === n && n !== null && (Wc = n = n.return);
				continue;
			}
			break;
		} while (1);
	}
	function Ol() {
		var e = Bc.current;
		return Bc.current = ps, e === null ? ps : e;
	}
	function kl() {
		(Jc === 0 || Jc === 3 || Jc === 2) && (Jc = 4), Uc === null || !(Xc & 0xfffffff) && !(Zc & 0xfffffff) || Sl(Uc, Gc);
	}
	function Al(e, t) {
		var n = Z;
		Z |= 2;
		var i = Ol();
		(Uc !== e || Gc !== t) && (rl = null, Q(e, t));
		do
			try {
				jl();
				break;
			} catch (t) {
				Dl(e, t);
			}
		while (1);
		if (Va(), Z = n, Bc.current = i, Wc !== null) throw Error(r(261));
		return Uc = null, Gc = 0, Jc;
	}
	function jl() {
		for (; Wc !== null;) Nl(Wc);
	}
	function Ml() {
		for (; Wc !== null && !pt();) Nl(Wc);
	}
	function Nl(e) {
		var t = Ul(e.alternate, e, Kc);
		e.memoizedProps = e.pendingProps, t === null ? Pl(e) : Wc = t, Vc.current = null;
	}
	function Pl(e) {
		var t = e;
		do {
			var n = t.alternate;
			if (e = t.return, t.flags & 32768) {
				if (n = uc(n, t), n !== null) {
					n.flags &= 32767, Wc = n;
					return;
				}
				if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
				else {
					Jc = 6, Wc = null;
					return;
				}
			} else if (n = lc(n, t, Kc), n !== null) {
				Wc = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				Wc = t;
				return;
			}
			Wc = t = e;
		} while (t !== null);
		Jc === 0 && (Jc = 5);
	}
	function Fl(e, t, n) {
		var r = H, i = Hc.transition;
		try {
			Hc.transition = null, H = 1, Il(e, t, n, r);
		} finally {
			Hc.transition = i, H = r;
		}
		return null;
	}
	function Il(e, t, n, i) {
		do
			Ll();
		while (cl !== null);
		if (Z & 6) throw Error(r(327));
		n = e.finishedWork;
		var a = e.finishedLanes;
		if (n === null) return null;
		if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(r(177));
		e.callbackNode = null, e.callbackPriority = 0;
		var o = n.lanes | n.childLanes;
		if (Rt(e, o), e === Uc && (Wc = Uc = null, Gc = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || sl || (sl = !0, Wl(vt, function() {
			return Ll(), null;
		})), o = !!(n.flags & 15990), n.subtreeFlags & 15990 || o) {
			o = Hc.transition, Hc.transition = null;
			var s = H;
			H = 1;
			var c = Z;
			Z |= 4, Vc.current = null, _c(e, n), Mc(n, e), kr(gi), un = !!hi, gi = hi = null, e.current = n, Pc(n, e, a), mt(), Z = c, H = s, Hc.transition = o;
		} else e.current = n;
		if (sl && (sl = !1, cl = e, ll = a), o = e.pendingLanes, o === 0 && (ol = null), Ct(n.stateNode, i), _l(e, ht()), t !== null) for (i = e.onRecoverableError, n = 0; n < t.length; n++) a = t[n], i(a.value, {
			componentStack: a.stack,
			digest: a.digest
		});
		if (il) throw il = !1, e = al, al = null, e;
		return ll & 1 && e.tag !== 0 && Ll(), o = e.pendingLanes, o & 1 ? e === dl ? ul++ : (ul = 0, dl = e) : ul = 0, ia(), null;
	}
	function Ll() {
		if (cl !== null) {
			var e = U(ll), t = Hc.transition, n = H;
			try {
				if (Hc.transition = null, H = 16 > e ? 16 : e, cl === null) var i = !1;
				else {
					if (e = cl, cl = null, ll = 0, Z & 6) throw Error(r(331));
					var a = Z;
					for (Z |= 4, X = e.current; X !== null;) {
						var o = X, s = o.child;
						if (X.flags & 16) {
							var c = o.deletions;
							if (c !== null) {
								for (var l = 0; l < c.length; l++) {
									var u = c[l];
									for (X = u; X !== null;) {
										var d = X;
										switch (d.tag) {
											case 0:
											case 11:
											case 15: vc(8, d, o);
										}
										var f = d.child;
										if (f !== null) f.return = d, X = f;
										else for (; X !== null;) {
											d = X;
											var p = d.sibling, m = d.return;
											if (xc(d), d === u) {
												X = null;
												break;
											}
											if (p !== null) {
												p.return = m, X = p;
												break;
											}
											X = m;
										}
									}
								}
								var h = o.alternate;
								if (h !== null) {
									var g = h.child;
									if (g !== null) {
										h.child = null;
										do {
											var _ = g.sibling;
											g.sibling = null, g = _;
										} while (g !== null);
									}
								}
								X = o;
							}
						}
						if (o.subtreeFlags & 2064 && s !== null) s.return = o, X = s;
						else for (; X !== null;) {
							if (o = X, o.flags & 2048) switch (o.tag) {
								case 0:
								case 11:
								case 15: vc(9, o, o.return);
							}
							var v = o.sibling;
							if (v !== null) {
								v.return = o.return, X = v;
								break;
							}
							X = o.return;
						}
					}
					var y = e.current;
					for (X = y; X !== null;) {
						s = X;
						var b = s.child;
						if (s.subtreeFlags & 2064 && b !== null) b.return = s, X = b;
						else for (s = y; X !== null;) {
							if (c = X, c.flags & 2048) try {
								switch (c.tag) {
									case 0:
									case 11:
									case 15: yc(9, c);
								}
							} catch (e) {
								$(c, c.return, e);
							}
							if (c === s) {
								X = null;
								break;
							}
							var x = c.sibling;
							if (x !== null) {
								x.return = c.return, X = x;
								break;
							}
							X = c.return;
						}
					}
					if (Z = a, ia(), St && typeof St.onPostCommitFiberRoot == "function") try {
						St.onPostCommitFiberRoot(xt, e);
					} catch {}
					i = !0;
				}
				return i;
			} finally {
				H = n, Hc.transition = t;
			}
		}
		return !1;
	}
	function Rl(e, t, n) {
		t = ws(n, t), t = Os(e, t, 1), e = eo(e, t, 1), t = ml(), e !== null && (Lt(e, 1, t), _l(e, t));
	}
	function $(e, t, n) {
		if (e.tag === 3) Rl(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				Rl(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (ol === null || !ol.has(r))) {
					e = ws(n, e), e = ks(t, e, 1), t = eo(t, e, 1), e = ml(), t !== null && (Lt(t, 1, e), _l(t, e));
					break;
				}
			}
			t = t.return;
		}
	}
	function zl(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), t = ml(), e.pingedLanes |= e.suspendedLanes & n, Uc === e && (Gc & n) === n && (Jc === 4 || Jc === 3 && (Gc & 0x7c00000) === Gc && 500 > ht() - tl ? Q(e, 0) : Qc |= n), _l(e, t);
	}
	function Bl(e, t) {
		t === 0 && (e.mode & 1 ? (t = kt, kt <<= 1, !(kt & 0x7c00000) && (kt = 4194304)) : t = 1);
		var n = ml();
		e = Ya(e, t), e !== null && (Lt(e, t, n), _l(e, n));
	}
	function Vl(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), Bl(e, n);
	}
	function Hl(e, t) {
		var n = 0;
		switch (e.tag) {
			case 13:
				var i = e.stateNode, a = e.memoizedState;
				a !== null && (n = a.retryLane);
				break;
			case 19:
				i = e.stateNode;
				break;
			default: throw Error(r(314));
		}
		i !== null && i.delete(t), Bl(e, n);
	}
	var Ul = function(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps || Wi.current) Ps = !0;
			else {
				if ((e.lanes & n) === 0 && !(t.flags & 128)) return Ps = !1, rc(e, t, n);
				Ps = !!(e.flags & 131072);
			}
		} else Ps = !1, ba && t.flags & 1048576 && ha(t, ca, t.index);
		switch (t.lanes = 0, t.tag) {
			case 2:
				var i = t.type;
				tc(e, t), e = t.pendingProps;
				var a = Ki(t, Ui.current);
				Wa(t, n), a = jo(null, t, i, e, a, n);
				var o = Mo();
				return t.flags |= 1, typeof a == "object" && a && typeof a.render == "function" && a.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, qi(i) ? (o = !0, Zi(t)) : o = !1, t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, Za(t), a.updater = ys, t.stateNode = a, a._reactInternals = t, Cs(t, i, e, n), t = Us(null, t, i, !0, o, n)) : (t.tag = 0, ba && o && ga(t), Fs(null, t, a, n), t = t.child), t;
			case 16:
				i = t.elementType;
				e: {
					switch (tc(e, t), e = t.pendingProps, a = i._init, i = a(i._payload), t.type = i, a = t.tag = Jl(i), e = _s(i, e), a) {
						case 0:
							t = Vs(null, t, i, e, n);
							break e;
						case 1:
							t = Hs(null, t, i, e, n);
							break e;
						case 11:
							t = Is(null, t, i, e, n);
							break e;
						case 14:
							t = Ls(null, t, i, _s(i.type, e), n);
							break e;
					}
					throw Error(r(306, i, ""));
				}
				return t;
			case 0: return i = t.type, a = t.pendingProps, a = t.elementType === i ? a : _s(i, a), Vs(e, t, i, a, n);
			case 1: return i = t.type, a = t.pendingProps, a = t.elementType === i ? a : _s(i, a), Hs(e, t, i, a, n);
			case 3:
				e: {
					if (Ws(t), e === null) throw Error(r(387));
					i = t.pendingProps, o = t.memoizedState, a = o.element, Qa(e, t), ro(t, i, null, n);
					var s = t.memoizedState;
					if (i = s.element, o.isDehydrated) {
						if (o = {
							element: i,
							isDehydrated: !1,
							cache: s.cache,
							pendingSuspenseBoundaries: s.pendingSuspenseBoundaries,
							transitions: s.transitions
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							a = ws(Error(r(423)), t), t = Gs(e, t, i, n, a);
							break e;
						}
						if (i !== a) {
							a = ws(Error(r(424)), t), t = Gs(e, t, i, n, a);
							break e;
						}
						for (ya = wi(t.stateNode.containerInfo.firstChild), va = t, ba = !0, xa = null, n = Ia(t, null, i, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
					} else {
						if (ka(), i === a) {
							t = nc(e, t, n);
							break e;
						}
						Fs(e, t, i, n);
					}
					t = t.child;
				}
				return t;
			case 5: return po(t), e === null && Ta(t), i = t.type, a = t.pendingProps, o = e === null ? null : e.memoizedProps, s = a.children, _i(i, a) ? s = null : o !== null && _i(i, o) && (t.flags |= 32), Bs(e, t), Fs(e, t, s, n), t.child;
			case 6: return e === null && Ta(t), null;
			case 13: return Js(e, t, n);
			case 4: return uo(t, t.stateNode.containerInfo), i = t.pendingProps, e === null ? t.child = Fa(t, null, i, n) : Fs(e, t, i, n), t.child;
			case 11: return i = t.type, a = t.pendingProps, a = t.elementType === i ? a : _s(i, a), Is(e, t, i, a, n);
			case 7: return Fs(e, t, t.pendingProps, n), t.child;
			case 8:
			case 12: return Fs(e, t, t.pendingProps.children, n), t.child;
			case 10:
				e: {
					if (i = t.type._context, a = t.pendingProps, o = t.memoizedProps, s = a.value, Vi(La, i._currentValue), i._currentValue = s, o !== null) {
						if (Sr(o.value, s)) {
							if (o.children === a.children && !Wi.current) {
								t = nc(e, t, n);
								break e;
							}
						} else for (o = t.child, o !== null && (o.return = t); o !== null;) {
							var c = o.dependencies;
							if (c !== null) {
								s = o.child;
								for (var l = c.firstContext; l !== null;) {
									if (l.context === i) {
										if (o.tag === 1) {
											l = $a(-1, n & -n), l.tag = 2;
											var u = o.updateQueue;
											if (u !== null) {
												u = u.shared;
												var d = u.pending;
												d === null ? l.next = l : (l.next = d.next, d.next = l), u.pending = l;
											}
										}
										o.lanes |= n, l = o.alternate, l !== null && (l.lanes |= n), Ua(o.return, n, t), c.lanes |= n;
										break;
									}
									l = l.next;
								}
							} else if (o.tag === 10) s = o.type === t.type ? null : o.child;
							else if (o.tag === 18) {
								if (s = o.return, s === null) throw Error(r(341));
								s.lanes |= n, c = s.alternate, c !== null && (c.lanes |= n), Ua(s, n, t), s = o.sibling;
							} else s = o.child;
							if (s !== null) s.return = o;
							else for (s = o; s !== null;) {
								if (s === t) {
									s = null;
									break;
								}
								if (o = s.sibling, o !== null) {
									o.return = s.return, s = o;
									break;
								}
								s = s.return;
							}
							o = s;
						}
					}
					Fs(e, t, a.children, n), t = t.child;
				}
				return t;
			case 9: return a = t.type, i = t.pendingProps.children, Wa(t, n), a = Ga(a), i = i(a), t.flags |= 1, Fs(e, t, i, n), t.child;
			case 14: return i = t.type, a = _s(i, t.pendingProps), a = _s(i.type, a), Ls(e, t, i, a, n);
			case 15: return Rs(e, t, t.type, t.pendingProps, n);
			case 17: return i = t.type, a = t.pendingProps, a = t.elementType === i ? a : _s(i, a), tc(e, t), t.tag = 1, qi(i) ? (e = !0, Zi(t)) : e = !1, Wa(t, n), xs(t, i, a), Cs(t, i, a, n), Us(null, t, i, !0, e, n);
			case 19: return ec(e, t, n);
			case 22: return zs(e, t, n);
		}
		throw Error(r(156, t.tag));
	};
	function Wl(e, t) {
		return dt(e, t);
	}
	function Gl(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function Kl(e, t, n, r) {
		return new Gl(e, t, n, r);
	}
	function ql(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function Jl(e) {
		if (typeof e == "function") return +!!ql(e);
		if (e != null) {
			if (e = e.$$typeof, e === re) return 11;
			if (e === A) return 14;
		}
		return 2;
	}
	function Yl(e, t) {
		var n = e.alternate;
		return n === null ? (n = Kl(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 0xe00000, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
	}
	function Xl(e, t, n, i, a, o) {
		var s = 2;
		if (i = e, typeof e == "function") ql(e) && (s = 1);
		else if (typeof e == "string") s = 5;
		else e: switch (e) {
			case E: return Zl(n.children, a, o, t);
			case D:
				s = 8, a |= 8;
				break;
			case ee: return e = Kl(12, n, t, a | 2), e.elementType = ee, e.lanes = o, e;
			case O: return e = Kl(13, n, t, a), e.elementType = O, e.lanes = o, e;
			case k: return e = Kl(19, n, t, a), e.elementType = k, e.lanes = o, e;
			case ae: return Ql(n, a, o, t);
			default:
				if (typeof e == "object" && e) switch (e.$$typeof) {
					case te:
						s = 10;
						break e;
					case ne:
						s = 9;
						break e;
					case re:
						s = 11;
						break e;
					case A:
						s = 14;
						break e;
					case ie:
						s = 16, i = null;
						break e;
				}
				throw Error(r(130, e == null ? e : typeof e, ""));
		}
		return t = Kl(s, n, t, a), t.elementType = e, t.type = i, t.lanes = o, t;
	}
	function Zl(e, t, n, r) {
		return e = Kl(7, e, r, t), e.lanes = n, e;
	}
	function Ql(e, t, n, r) {
		return e = Kl(22, e, r, t), e.elementType = ae, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
	}
	function $l(e, t, n) {
		return e = Kl(6, e, null, t), e.lanes = n, e;
	}
	function eu(e, t, n) {
		return t = Kl(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	function tu(e, t, n, r, i) {
		this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = It(0), this.expirationTimes = It(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = It(0), this.identifierPrefix = r, this.onRecoverableError = i, this.mutableSourceEagerHydrationData = null;
	}
	function nu(e, t, n, r, i, a, o, s, c) {
		return e = new tu(e, t, n, s, c), t === 1 ? (t = 1, !0 === a && (t |= 8)) : t = 0, a = Kl(3, null, null, t), e.current = a, a.stateNode = e, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: null,
			transitions: null,
			pendingSuspenseBoundaries: null
		}, Za(a), e;
	}
	function ru(e, t, n) {
		var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
		return {
			$$typeof: T,
			key: r == null ? null : "" + r,
			children: e,
			containerInfo: t,
			implementation: n
		};
	}
	function iu(e) {
		if (!e) return Hi;
		e = e._reactInternals;
		e: {
			if (at(e) !== e || e.tag !== 1) throw Error(r(170));
			var t = e;
			do {
				switch (t.tag) {
					case 3:
						t = t.stateNode.context;
						break e;
					case 1: if (qi(t.type)) {
						t = t.stateNode.__reactInternalMemoizedMergedChildContext;
						break e;
					}
				}
				t = t.return;
			} while (t !== null);
			throw Error(r(171));
		}
		if (e.tag === 1) {
			var n = e.type;
			if (qi(n)) return Xi(e, n, t);
		}
		return t;
	}
	function au(e, t, n, r, i, a, o, s, c) {
		return e = nu(n, r, !0, e, i, a, o, s, c), e.context = iu(null), n = e.current, r = ml(), i = hl(n), a = $a(r, i), a.callback = t ?? null, eo(n, a, i), e.current.lanes = i, Lt(e, i, r), _l(e, r), e;
	}
	function ou(e, t, n, r) {
		var i = t.current, a = ml(), o = hl(i);
		return n = iu(n), t.context === null ? t.context = n : t.pendingContext = n, t = $a(a, o), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = eo(i, t, o), e !== null && (gl(e, i, o, a), to(e, i, o)), o;
	}
	function su(e) {
		return e = e.current, e.child ? (e.child.tag, e.child.stateNode) : null;
	}
	function cu(e, t) {
		if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function lu(e, t) {
		cu(e, t), (e = e.alternate) && cu(e, t);
	}
	function uu() {
		return null;
	}
	var du = typeof reportError == "function" ? reportError : function(e) {
		console.error(e);
	};
	function fu(e) {
		this._internalRoot = e;
	}
	pu.prototype.render = fu.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(r(409));
		ou(e, t, null, null);
	}, pu.prototype.unmount = fu.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			Tl(function() {
				ou(null, e, null, null);
			}), t[ki] = null;
		}
	};
	function pu(e) {
		this._internalRoot = e;
	}
	pu.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = Ut();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < Qt.length && t !== 0 && t < Qt[n].priority; n++);
			Qt.splice(n, 0, e), n === 0 && rn(e);
		}
	};
	function mu(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function hu(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
	}
	function gu() {}
	function _u(e, t, n, r, i) {
		if (i) {
			if (typeof r == "function") {
				var a = r;
				r = function() {
					var e = su(o);
					a.call(e);
				};
			}
			var o = au(t, r, e, 0, null, !1, !1, "", gu);
			return e._reactRootContainer = o, e[ki] = o.current, ri(e.nodeType === 8 ? e.parentNode : e), Tl(), o;
		}
		for (; i = e.lastChild;) e.removeChild(i);
		if (typeof r == "function") {
			var s = r;
			r = function() {
				var e = su(c);
				s.call(e);
			};
		}
		var c = nu(e, 0, !1, null, null, !1, !1, "", gu);
		return e._reactRootContainer = c, e[ki] = c.current, ri(e.nodeType === 8 ? e.parentNode : e), Tl(function() {
			ou(t, c, n, r);
		}), c;
	}
	function vu(e, t, n, r, i) {
		var a = n._reactRootContainer;
		if (a) {
			var o = a;
			if (typeof i == "function") {
				var s = i;
				i = function() {
					var e = su(o);
					s.call(e);
				};
			}
			ou(t, o, e, i);
		} else o = _u(n, t, e, i, r);
		return su(o);
	}
	Bt = function(e) {
		switch (e.tag) {
			case 3:
				var t = e.stateNode;
				if (t.current.memoizedState.isDehydrated) {
					var n = At(t.pendingLanes);
					n !== 0 && (zt(t, n | 1), _l(t, ht()), !(Z & 6) && (nl = ht() + 500, ia()));
				}
				break;
			case 13: Tl(function() {
				var t = Ya(e, 1);
				t !== null && gl(t, e, 1, ml());
			}), lu(e, 1);
		}
	}, Vt = function(e) {
		if (e.tag === 13) {
			var t = Ya(e, 0x8000000);
			t !== null && gl(t, e, 0x8000000, ml()), lu(e, 0x8000000);
		}
	}, Ht = function(e) {
		if (e.tag === 13) {
			var t = hl(e), n = Ya(e, t);
			n !== null && gl(n, e, t, ml()), lu(e, t);
		}
	}, Ut = function() {
		return H;
	}, Wt = function(e, t) {
		var n = H;
		try {
			return H = e, t();
		} finally {
			H = n;
		}
	}, ze = function(e, t, n) {
		switch (t) {
			case "input":
				if (ye(e, n), t = n.name, n.type === "radio" && t != null) {
					for (n = e; n.parentNode;) n = n.parentNode;
					for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + "][type=\"radio\"]"), t = 0; t < n.length; t++) {
						var i = n[t];
						if (i !== e && i.form === e.form) {
							var a = Ii(i);
							if (!a) throw Error(r(90));
							me(i), ye(i, a);
						}
					}
				}
				break;
			case "textarea":
				Te(e, n);
				break;
			case "select": t = n.value, t != null && L(e, !!n.multiple, t, !1);
		}
	}, We = wl, Ge = Tl;
	var yu = {
		usingClientEntryPoint: !1,
		Events: [
			Pi,
			Fi,
			Ii,
			He,
			Ue,
			wl
		]
	}, bu = {
		findFiberByHostInstance: Ni,
		bundleType: 0,
		version: "18.3.1",
		rendererPackageName: "react-dom"
	}, xu = {
		bundleType: bu.bundleType,
		version: bu.version,
		rendererPackageName: bu.rendererPackageName,
		rendererConfig: bu.rendererConfig,
		overrideHookState: null,
		overrideHookStateDeletePath: null,
		overrideHookStateRenamePath: null,
		overrideProps: null,
		overridePropsDeletePath: null,
		overridePropsRenamePath: null,
		setErrorHandler: null,
		setSuspenseHandler: null,
		scheduleUpdate: null,
		currentDispatcherRef: C.ReactCurrentDispatcher,
		findHostInstanceByFiber: function(e) {
			return e = lt(e), e === null ? null : e.stateNode;
		},
		findFiberByHostInstance: bu.findFiberByHostInstance || uu,
		findHostInstancesForRefresh: null,
		scheduleRefresh: null,
		scheduleRoot: null,
		setRefreshHandler: null,
		getCurrentFiber: null,
		reconcilerVersion: "18.3.1-next-f1338f8080-20240426"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var Su = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!Su.isDisabled && Su.supportsFiber) try {
			xt = Su.inject(xu), St = Su;
		} catch {}
	}
	e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = yu, e.createPortal = function(e, t) {
		var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!mu(t)) throw Error(r(200));
		return ru(e, t, null, n);
	}, e.createRoot = function(e, t) {
		if (!mu(e)) throw Error(r(299));
		var n = !1, i = "", a = du;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (i = t.identifierPrefix), t.onRecoverableError !== void 0 && (a = t.onRecoverableError)), t = nu(e, 1, !1, null, null, n, !1, i, a), e[ki] = t.current, ri(e.nodeType === 8 ? e.parentNode : e), new fu(t);
	}, e.findDOMNode = function(e) {
		if (e == null) return null;
		if (e.nodeType === 1) return e;
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","), Error(r(268, e)));
		return e = lt(t), e = e === null ? null : e.stateNode;
	}, e.flushSync = function(e) {
		return Tl(e);
	}, e.hydrate = function(e, t, n) {
		if (!hu(t)) throw Error(r(200));
		return vu(null, e, t, !0, n);
	}, e.hydrateRoot = function(e, t, n) {
		if (!mu(e)) throw Error(r(405));
		var i = n != null && n.hydratedSources || null, a = !1, o = "", s = du;
		if (n != null && (!0 === n.unstable_strictMode && (a = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (s = n.onRecoverableError)), t = au(t, null, e, 1, n ?? null, a, !1, o, s), e[ki] = t.current, ri(e), i) for (e = 0; e < i.length; e++) n = i[e], a = n._getVersion, a = a(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, a] : t.mutableSourceEagerHydrationData.push(n, a);
		return new pu(t);
	}, e.render = function(e, t, n) {
		if (!hu(t)) throw Error(r(200));
		return vu(null, e, t, !1, n);
	}, e.unmountComponentAtNode = function(e) {
		if (!hu(e)) throw Error(r(40));
		return e._reactRootContainer ? (Tl(function() {
			vu(null, null, e, !1, function() {
				e._reactRootContainer = null, e[ki] = null;
			});
		}), !0) : !1;
	}, e.unstable_batchedUpdates = wl, e.unstable_renderSubtreeIntoContainer = function(e, t, n, i) {
		if (!hu(n)) throw Error(r(200));
		if (e == null || e._reactInternals === void 0) throw Error(r(38));
		return vu(e, t, n, !1, i);
	}, e.version = "18.3.1-next-f1338f8080-20240426";
})), m = /* @__PURE__ */ o(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = p();
})), h = /* @__PURE__ */ o(((e) => {
	var t = m();
	e.createRoot = t.createRoot, e.hydrateRoot = t.hydrateRoot;
})), g = /* @__PURE__ */ c(u(), 1), _ = h(), v = /* @__PURE__ */ o(((e) => {
	var t = u(), n = Symbol.for("react.element"), r = Object.prototype.hasOwnProperty, i = t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, a = {
		key: !0,
		ref: !0,
		__self: !0,
		__source: !0
	};
	e.jsx = function(e, t, o) {
		var s, c = {}, l = null, u = null;
		for (s in o !== void 0 && (l = "" + o), t.key !== void 0 && (l = "" + t.key), t.ref !== void 0 && (u = t.ref), t) r.call(t, s) && !a.hasOwnProperty(s) && (c[s] = t[s]);
		if (e && e.defaultProps) for (s in t = e.defaultProps, t) c[s] === void 0 && (c[s] = t[s]);
		return {
			$$typeof: n,
			type: e,
			key: l,
			ref: u,
			props: c,
			_owner: i.current
		};
	};
})), y = /* @__PURE__ */ o(((e, t) => {
	t.exports = v();
})), b = 1e3, x = 1001, S = 1002, C = 1003, w = 1004, T = 1005, E = 1006, D = 1007, ee = 1008, te = 1009, ne = 1012, re = 1015, O = 1020, k = 1022, A = 1023, ie = 1026, ae = 2201, oe = 2202, j = 2300, M = 2301, se = 2302, ce = 2400, N = 2401, le = 2402, P = 2500, F = 2501, ue = 3e3, I = 3001, de = 3007, fe = 3002, pe = 3003, me = 3004, he = 3005, ge = 3006, _e = 3200, ve = 3201, ye = 7680, be = 35044, xe = 35048, Se = class {
	addEventListener(e, t) {
		this._listeners === void 0 && (this._listeners = {});
		let n = this._listeners;
		n[e] === void 0 && (n[e] = []), n[e].indexOf(t) === -1 && n[e].push(t);
	}
	hasEventListener(e, t) {
		if (this._listeners === void 0) return !1;
		let n = this._listeners;
		return n[e] !== void 0 && n[e].indexOf(t) !== -1;
	}
	removeEventListener(e, t) {
		if (this._listeners === void 0) return;
		let n = this._listeners[e];
		if (n !== void 0) {
			let e = n.indexOf(t);
			e !== -1 && n.splice(e, 1);
		}
	}
	dispatchEvent(e) {
		if (this._listeners === void 0) return;
		let t = this._listeners[e.type];
		if (t !== void 0) {
			e.target = this;
			let n = t.slice(0);
			for (let t = 0, r = n.length; t < r; t++) n[t].call(this, e);
			e.target = null;
		}
	}
}, L = [];
for (let e = 0; e < 256; e++) L[e] = (e < 16 ? "0" : "") + e.toString(16);
var Ce = Math.PI / 180, we = 180 / Math.PI;
function Te() {
	let e = Math.random() * 0xffffffff | 0, t = Math.random() * 0xffffffff | 0, n = Math.random() * 0xffffffff | 0, r = Math.random() * 0xffffffff | 0;
	return (L[e & 255] + L[e >> 8 & 255] + L[e >> 16 & 255] + L[e >> 24 & 255] + "-" + L[t & 255] + L[t >> 8 & 255] + "-" + L[t >> 16 & 15 | 64] + L[t >> 24 & 255] + "-" + L[n & 63 | 128] + L[n >> 8 & 255] + "-" + L[n >> 16 & 255] + L[n >> 24 & 255] + L[r & 255] + L[r >> 8 & 255] + L[r >> 16 & 255] + L[r >> 24 & 255]).toUpperCase();
}
function Ee(e, t, n) {
	return Math.max(t, Math.min(n, e));
}
function De(e, t) {
	return (e % t + t) % t;
}
function Oe(e, t, n) {
	return (1 - n) * e + n * t;
}
function ke(e) {
	return !(e & e - 1) && e !== 0;
}
function Ae(e) {
	return 2 ** Math.ceil(Math.log(e) / Math.LN2);
}
function je(e) {
	return 2 ** Math.floor(Math.log(e) / Math.LN2);
}
var R = class {
	constructor(e = 0, t = 0) {
		this.x = e, this.y = t;
	}
	get width() {
		return this.x;
	}
	set width(e) {
		this.x = e;
	}
	get height() {
		return this.y;
	}
	set height(e) {
		this.y = e;
	}
	set(e, t) {
		return this.x = e, this.y = t, this;
	}
	setScalar(e) {
		return this.x = e, this.y = e, this;
	}
	setX(e) {
		return this.x = e, this;
	}
	setY(e) {
		return this.y = e, this;
	}
	setComponent(e, t) {
		switch (e) {
			case 0:
				this.x = t;
				break;
			case 1:
				this.y = t;
				break;
			default: throw Error("index is out of range: " + e);
		}
		return this;
	}
	getComponent(e) {
		switch (e) {
			case 0: return this.x;
			case 1: return this.y;
			default: throw Error("index is out of range: " + e);
		}
	}
	clone() {
		return new this.constructor(this.x, this.y);
	}
	copy(e) {
		return this.x = e.x, this.y = e.y, this;
	}
	add(e, t) {
		return t === void 0 ? (this.x += e.x, this.y += e.y, this) : (console.warn("THREE.Vector2: .add() now only accepts one argument. Use .addVectors( a, b ) instead."), this.addVectors(e, t));
	}
	addScalar(e) {
		return this.x += e, this.y += e, this;
	}
	addVectors(e, t) {
		return this.x = e.x + t.x, this.y = e.y + t.y, this;
	}
	addScaledVector(e, t) {
		return this.x += e.x * t, this.y += e.y * t, this;
	}
	sub(e, t) {
		return t === void 0 ? (this.x -= e.x, this.y -= e.y, this) : (console.warn("THREE.Vector2: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."), this.subVectors(e, t));
	}
	subScalar(e) {
		return this.x -= e, this.y -= e, this;
	}
	subVectors(e, t) {
		return this.x = e.x - t.x, this.y = e.y - t.y, this;
	}
	multiply(e) {
		return this.x *= e.x, this.y *= e.y, this;
	}
	multiplyScalar(e) {
		return this.x *= e, this.y *= e, this;
	}
	divide(e) {
		return this.x /= e.x, this.y /= e.y, this;
	}
	divideScalar(e) {
		return this.multiplyScalar(1 / e);
	}
	applyMatrix3(e) {
		let t = this.x, n = this.y, r = e.elements;
		return this.x = r[0] * t + r[3] * n + r[6], this.y = r[1] * t + r[4] * n + r[7], this;
	}
	min(e) {
		return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this;
	}
	max(e) {
		return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this;
	}
	clamp(e, t) {
		return this.x = Math.max(e.x, Math.min(t.x, this.x)), this.y = Math.max(e.y, Math.min(t.y, this.y)), this;
	}
	clampScalar(e, t) {
		return this.x = Math.max(e, Math.min(t, this.x)), this.y = Math.max(e, Math.min(t, this.y)), this;
	}
	clampLength(e, t) {
		let n = this.length();
		return this.divideScalar(n || 1).multiplyScalar(Math.max(e, Math.min(t, n)));
	}
	floor() {
		return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
	}
	ceil() {
		return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
	}
	round() {
		return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
	}
	roundToZero() {
		return this.x = this.x < 0 ? Math.ceil(this.x) : Math.floor(this.x), this.y = this.y < 0 ? Math.ceil(this.y) : Math.floor(this.y), this;
	}
	negate() {
		return this.x = -this.x, this.y = -this.y, this;
	}
	dot(e) {
		return this.x * e.x + this.y * e.y;
	}
	cross(e) {
		return this.x * e.y - this.y * e.x;
	}
	lengthSq() {
		return this.x * this.x + this.y * this.y;
	}
	length() {
		return Math.sqrt(this.x * this.x + this.y * this.y);
	}
	manhattanLength() {
		return Math.abs(this.x) + Math.abs(this.y);
	}
	normalize() {
		return this.divideScalar(this.length() || 1);
	}
	angle() {
		return Math.atan2(-this.y, -this.x) + Math.PI;
	}
	distanceTo(e) {
		return Math.sqrt(this.distanceToSquared(e));
	}
	distanceToSquared(e) {
		let t = this.x - e.x, n = this.y - e.y;
		return t * t + n * n;
	}
	manhattanDistanceTo(e) {
		return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
	}
	setLength(e) {
		return this.normalize().multiplyScalar(e);
	}
	lerp(e, t) {
		return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this;
	}
	lerpVectors(e, t, n) {
		return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this;
	}
	equals(e) {
		return e.x === this.x && e.y === this.y;
	}
	fromArray(e, t = 0) {
		return this.x = e[t], this.y = e[t + 1], this;
	}
	toArray(e = [], t = 0) {
		return e[t] = this.x, e[t + 1] = this.y, e;
	}
	fromBufferAttribute(e, t, n) {
		return n !== void 0 && console.warn("THREE.Vector2: offset has been removed from .fromBufferAttribute()."), this.x = e.getX(t), this.y = e.getY(t), this;
	}
	rotateAround(e, t) {
		let n = Math.cos(t), r = Math.sin(t), i = this.x - e.x, a = this.y - e.y;
		return this.x = i * n - a * r + e.x, this.y = i * r + a * n + e.y, this;
	}
	random() {
		return this.x = Math.random(), this.y = Math.random(), this;
	}
};
R.prototype.isVector2 = !0;
var Me = class {
	constructor() {
		this.elements = [
			1,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			1
		], arguments.length > 0 && console.error("THREE.Matrix3: the constructor no longer reads arguments. use .set() instead.");
	}
	set(e, t, n, r, i, a, o, s, c) {
		let l = this.elements;
		return l[0] = e, l[1] = r, l[2] = o, l[3] = t, l[4] = i, l[5] = s, l[6] = n, l[7] = a, l[8] = c, this;
	}
	identity() {
		return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
	}
	copy(e) {
		let t = this.elements, n = e.elements;
		return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], this;
	}
	extractBasis(e, t, n) {
		return e.setFromMatrix3Column(this, 0), t.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this;
	}
	setFromMatrix4(e) {
		let t = e.elements;
		return this.set(t[0], t[4], t[8], t[1], t[5], t[9], t[2], t[6], t[10]), this;
	}
	multiply(e) {
		return this.multiplyMatrices(this, e);
	}
	premultiply(e) {
		return this.multiplyMatrices(e, this);
	}
	multiplyMatrices(e, t) {
		let n = e.elements, r = t.elements, i = this.elements, a = n[0], o = n[3], s = n[6], c = n[1], l = n[4], u = n[7], d = n[2], f = n[5], p = n[8], m = r[0], h = r[3], g = r[6], _ = r[1], v = r[4], y = r[7], b = r[2], x = r[5], S = r[8];
		return i[0] = a * m + o * _ + s * b, i[3] = a * h + o * v + s * x, i[6] = a * g + o * y + s * S, i[1] = c * m + l * _ + u * b, i[4] = c * h + l * v + u * x, i[7] = c * g + l * y + u * S, i[2] = d * m + f * _ + p * b, i[5] = d * h + f * v + p * x, i[8] = d * g + f * y + p * S, this;
	}
	multiplyScalar(e) {
		let t = this.elements;
		return t[0] *= e, t[3] *= e, t[6] *= e, t[1] *= e, t[4] *= e, t[7] *= e, t[2] *= e, t[5] *= e, t[8] *= e, this;
	}
	determinant() {
		let e = this.elements, t = e[0], n = e[1], r = e[2], i = e[3], a = e[4], o = e[5], s = e[6], c = e[7], l = e[8];
		return t * a * l - t * o * c - n * i * l + n * o * s + r * i * c - r * a * s;
	}
	invert() {
		let e = this.elements, t = e[0], n = e[1], r = e[2], i = e[3], a = e[4], o = e[5], s = e[6], c = e[7], l = e[8], u = l * a - o * c, d = o * s - l * i, f = c * i - a * s, p = t * u + n * d + r * f;
		if (p === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
		let m = 1 / p;
		return e[0] = u * m, e[1] = (r * c - l * n) * m, e[2] = (o * n - r * a) * m, e[3] = d * m, e[4] = (l * t - r * s) * m, e[5] = (r * i - o * t) * m, e[6] = f * m, e[7] = (n * s - c * t) * m, e[8] = (a * t - n * i) * m, this;
	}
	transpose() {
		let e, t = this.elements;
		return e = t[1], t[1] = t[3], t[3] = e, e = t[2], t[2] = t[6], t[6] = e, e = t[5], t[5] = t[7], t[7] = e, this;
	}
	getNormalMatrix(e) {
		return this.setFromMatrix4(e).invert().transpose();
	}
	transposeIntoArray(e) {
		let t = this.elements;
		return e[0] = t[0], e[1] = t[3], e[2] = t[6], e[3] = t[1], e[4] = t[4], e[5] = t[7], e[6] = t[2], e[7] = t[5], e[8] = t[8], this;
	}
	setUvTransform(e, t, n, r, i, a, o) {
		let s = Math.cos(i), c = Math.sin(i);
		return this.set(n * s, n * c, -n * (s * a + c * o) + a + e, -r * c, r * s, -r * (-c * a + s * o) + o + t, 0, 0, 1), this;
	}
	scale(e, t) {
		let n = this.elements;
		return n[0] *= e, n[3] *= e, n[6] *= e, n[1] *= t, n[4] *= t, n[7] *= t, this;
	}
	rotate(e) {
		let t = Math.cos(e), n = Math.sin(e), r = this.elements, i = r[0], a = r[3], o = r[6], s = r[1], c = r[4], l = r[7];
		return r[0] = t * i + n * s, r[3] = t * a + n * c, r[6] = t * o + n * l, r[1] = -n * i + t * s, r[4] = -n * a + t * c, r[7] = -n * o + t * l, this;
	}
	translate(e, t) {
		let n = this.elements;
		return n[0] += e * n[2], n[3] += e * n[5], n[6] += e * n[8], n[1] += t * n[2], n[4] += t * n[5], n[7] += t * n[8], this;
	}
	equals(e) {
		let t = this.elements, n = e.elements;
		for (let e = 0; e < 9; e++) if (t[e] !== n[e]) return !1;
		return !0;
	}
	fromArray(e, t = 0) {
		for (let n = 0; n < 9; n++) this.elements[n] = e[n + t];
		return this;
	}
	toArray(e = [], t = 0) {
		let n = this.elements;
		return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e;
	}
	clone() {
		return new this.constructor().fromArray(this.elements);
	}
};
Me.prototype.isMatrix3 = !0;
var Ne, Pe = class {
	static getDataURL(e) {
		if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u") return e.src;
		let t;
		if (e instanceof HTMLCanvasElement) t = e;
		else {
			Ne === void 0 && (Ne = document.createElementNS("http://www.w3.org/1999/xhtml", "canvas")), Ne.width = e.width, Ne.height = e.height;
			let n = Ne.getContext("2d");
			e instanceof ImageData ? n.putImageData(e, 0, 0) : n.drawImage(e, 0, 0, e.width, e.height), t = Ne;
		}
		return t.width > 2048 || t.height > 2048 ? (console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons", e), t.toDataURL("image/jpeg", .6)) : t.toDataURL("image/png");
	}
}, Fe = 0, Ie = class e extends Se {
	constructor(t = e.DEFAULT_IMAGE, n = e.DEFAULT_MAPPING, r = x, i = x, a = E, o = ee, s = A, c = te, l = 1, u = ue) {
		super(), Object.defineProperty(this, "id", { value: Fe++ }), this.uuid = Te(), this.name = "", this.image = t, this.mipmaps = [], this.mapping = n, this.wrapS = r, this.wrapT = i, this.magFilter = a, this.minFilter = o, this.anisotropy = l, this.format = s, this.internalFormat = null, this.type = c, this.offset = new R(0, 0), this.repeat = new R(1, 1), this.center = new R(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new Me(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, this.encoding = u, this.version = 0, this.onUpdate = null;
	}
	updateMatrix() {
		this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
	}
	clone() {
		return new this.constructor().copy(this);
	}
	copy(e) {
		return this.name = e.name, this.image = e.image, this.mipmaps = e.mipmaps.slice(0), this.mapping = e.mapping, this.wrapS = e.wrapS, this.wrapT = e.wrapT, this.magFilter = e.magFilter, this.minFilter = e.minFilter, this.anisotropy = e.anisotropy, this.format = e.format, this.internalFormat = e.internalFormat, this.type = e.type, this.offset.copy(e.offset), this.repeat.copy(e.repeat), this.center.copy(e.center), this.rotation = e.rotation, this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrix.copy(e.matrix), this.generateMipmaps = e.generateMipmaps, this.premultiplyAlpha = e.premultiplyAlpha, this.flipY = e.flipY, this.unpackAlignment = e.unpackAlignment, this.encoding = e.encoding, this;
	}
	toJSON(e) {
		let t = e === void 0 || typeof e == "string";
		if (!t && e.textures[this.uuid] !== void 0) return e.textures[this.uuid];
		let n = {
			metadata: {
				version: 4.5,
				type: "Texture",
				generator: "Texture.toJSON"
			},
			uuid: this.uuid,
			name: this.name,
			mapping: this.mapping,
			repeat: [this.repeat.x, this.repeat.y],
			offset: [this.offset.x, this.offset.y],
			center: [this.center.x, this.center.y],
			rotation: this.rotation,
			wrap: [this.wrapS, this.wrapT],
			format: this.format,
			type: this.type,
			encoding: this.encoding,
			minFilter: this.minFilter,
			magFilter: this.magFilter,
			anisotropy: this.anisotropy,
			flipY: this.flipY,
			premultiplyAlpha: this.premultiplyAlpha,
			unpackAlignment: this.unpackAlignment
		};
		if (this.image !== void 0) {
			let r = this.image;
			if (r.uuid === void 0 && (r.uuid = Te()), !t && e.images[r.uuid] === void 0) {
				let t;
				if (Array.isArray(r)) {
					t = [];
					for (let e = 0, n = r.length; e < n; e++) r[e].isDataTexture ? t.push(Le(r[e].image)) : t.push(Le(r[e]));
				} else t = Le(r);
				e.images[r.uuid] = {
					uuid: r.uuid,
					url: t
				};
			}
			n.image = r.uuid;
		}
		return t || (e.textures[this.uuid] = n), n;
	}
	dispose() {
		this.dispatchEvent({ type: "dispose" });
	}
	transformUv(e) {
		if (this.mapping !== 300) return e;
		if (e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1) switch (this.wrapS) {
			case b:
				e.x -= Math.floor(e.x);
				break;
			case x:
				e.x = e.x < 0 ? 0 : 1;
				break;
			case S: Math.abs(Math.floor(e.x) % 2) === 1 ? e.x = Math.ceil(e.x) - e.x : e.x -= Math.floor(e.x);
		}
		if (e.y < 0 || e.y > 1) switch (this.wrapT) {
			case b:
				e.y -= Math.floor(e.y);
				break;
			case x:
				e.y = e.y < 0 ? 0 : 1;
				break;
			case S: Math.abs(Math.floor(e.y) % 2) === 1 ? e.y = Math.ceil(e.y) - e.y : e.y -= Math.floor(e.y);
		}
		return this.flipY && (e.y = 1 - e.y), e;
	}
	set needsUpdate(e) {
		e === !0 && this.version++;
	}
};
Ie.DEFAULT_IMAGE = void 0, Ie.DEFAULT_MAPPING = 300, Ie.prototype.isTexture = !0;
function Le(e) {
	return typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap ? Pe.getDataURL(e) : e.data ? {
		data: Array.prototype.slice.call(e.data),
		width: e.width,
		height: e.height,
		type: e.data.constructor.name
	} : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
var z = class {
	constructor(e = 0, t = 0, n = 0, r = 1) {
		this.x = e, this.y = t, this.z = n, this.w = r;
	}
	get width() {
		return this.z;
	}
	set width(e) {
		this.z = e;
	}
	get height() {
		return this.w;
	}
	set height(e) {
		this.w = e;
	}
	set(e, t, n, r) {
		return this.x = e, this.y = t, this.z = n, this.w = r, this;
	}
	setScalar(e) {
		return this.x = e, this.y = e, this.z = e, this.w = e, this;
	}
	setX(e) {
		return this.x = e, this;
	}
	setY(e) {
		return this.y = e, this;
	}
	setZ(e) {
		return this.z = e, this;
	}
	setW(e) {
		return this.w = e, this;
	}
	setComponent(e, t) {
		switch (e) {
			case 0:
				this.x = t;
				break;
			case 1:
				this.y = t;
				break;
			case 2:
				this.z = t;
				break;
			case 3:
				this.w = t;
				break;
			default: throw Error("index is out of range: " + e);
		}
		return this;
	}
	getComponent(e) {
		switch (e) {
			case 0: return this.x;
			case 1: return this.y;
			case 2: return this.z;
			case 3: return this.w;
			default: throw Error("index is out of range: " + e);
		}
	}
	clone() {
		return new this.constructor(this.x, this.y, this.z, this.w);
	}
	copy(e) {
		return this.x = e.x, this.y = e.y, this.z = e.z, this.w = e.w === void 0 ? 1 : e.w, this;
	}
	add(e, t) {
		return t === void 0 ? (this.x += e.x, this.y += e.y, this.z += e.z, this.w += e.w, this) : (console.warn("THREE.Vector4: .add() now only accepts one argument. Use .addVectors( a, b ) instead."), this.addVectors(e, t));
	}
	addScalar(e) {
		return this.x += e, this.y += e, this.z += e, this.w += e, this;
	}
	addVectors(e, t) {
		return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this.w = e.w + t.w, this;
	}
	addScaledVector(e, t) {
		return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this.w += e.w * t, this;
	}
	sub(e, t) {
		return t === void 0 ? (this.x -= e.x, this.y -= e.y, this.z -= e.z, this.w -= e.w, this) : (console.warn("THREE.Vector4: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."), this.subVectors(e, t));
	}
	subScalar(e) {
		return this.x -= e, this.y -= e, this.z -= e, this.w -= e, this;
	}
	subVectors(e, t) {
		return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this.w = e.w - t.w, this;
	}
	multiply(e) {
		return this.x *= e.x, this.y *= e.y, this.z *= e.z, this.w *= e.w, this;
	}
	multiplyScalar(e) {
		return this.x *= e, this.y *= e, this.z *= e, this.w *= e, this;
	}
	applyMatrix4(e) {
		let t = this.x, n = this.y, r = this.z, i = this.w, a = e.elements;
		return this.x = a[0] * t + a[4] * n + a[8] * r + a[12] * i, this.y = a[1] * t + a[5] * n + a[9] * r + a[13] * i, this.z = a[2] * t + a[6] * n + a[10] * r + a[14] * i, this.w = a[3] * t + a[7] * n + a[11] * r + a[15] * i, this;
	}
	divideScalar(e) {
		return this.multiplyScalar(1 / e);
	}
	setAxisAngleFromQuaternion(e) {
		this.w = 2 * Math.acos(e.w);
		let t = Math.sqrt(1 - e.w * e.w);
		return t < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = e.x / t, this.y = e.y / t, this.z = e.z / t), this;
	}
	setAxisAngleFromRotationMatrix(e) {
		let t, n, r, i, a = .01, o = .1, s = e.elements, c = s[0], l = s[4], u = s[8], d = s[1], f = s[5], p = s[9], m = s[2], h = s[6], g = s[10];
		if (Math.abs(l - d) < a && Math.abs(u - m) < a && Math.abs(p - h) < a) {
			if (Math.abs(l + d) < o && Math.abs(u + m) < o && Math.abs(p + h) < o && Math.abs(c + f + g - 3) < o) return this.set(1, 0, 0, 0), this;
			t = Math.PI;
			let e = (c + 1) / 2, s = (f + 1) / 2, _ = (g + 1) / 2, v = (l + d) / 4, y = (u + m) / 4, b = (p + h) / 4;
			return e > s && e > _ ? e < a ? (n = 0, r = .707106781, i = .707106781) : (n = Math.sqrt(e), r = v / n, i = y / n) : s > _ ? s < a ? (n = .707106781, r = 0, i = .707106781) : (r = Math.sqrt(s), n = v / r, i = b / r) : _ < a ? (n = .707106781, r = .707106781, i = 0) : (i = Math.sqrt(_), n = y / i, r = b / i), this.set(n, r, i, t), this;
		}
		let _ = Math.sqrt((h - p) * (h - p) + (u - m) * (u - m) + (d - l) * (d - l));
		return Math.abs(_) < .001 && (_ = 1), this.x = (h - p) / _, this.y = (u - m) / _, this.z = (d - l) / _, this.w = Math.acos((c + f + g - 1) / 2), this;
	}
	min(e) {
		return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this.w = Math.min(this.w, e.w), this;
	}
	max(e) {
		return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this.w = Math.max(this.w, e.w), this;
	}
	clamp(e, t) {
		return this.x = Math.max(e.x, Math.min(t.x, this.x)), this.y = Math.max(e.y, Math.min(t.y, this.y)), this.z = Math.max(e.z, Math.min(t.z, this.z)), this.w = Math.max(e.w, Math.min(t.w, this.w)), this;
	}
	clampScalar(e, t) {
		return this.x = Math.max(e, Math.min(t, this.x)), this.y = Math.max(e, Math.min(t, this.y)), this.z = Math.max(e, Math.min(t, this.z)), this.w = Math.max(e, Math.min(t, this.w)), this;
	}
	clampLength(e, t) {
		let n = this.length();
		return this.divideScalar(n || 1).multiplyScalar(Math.max(e, Math.min(t, n)));
	}
	floor() {
		return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
	}
	ceil() {
		return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
	}
	round() {
		return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
	}
	roundToZero() {
		return this.x = this.x < 0 ? Math.ceil(this.x) : Math.floor(this.x), this.y = this.y < 0 ? Math.ceil(this.y) : Math.floor(this.y), this.z = this.z < 0 ? Math.ceil(this.z) : Math.floor(this.z), this.w = this.w < 0 ? Math.ceil(this.w) : Math.floor(this.w), this;
	}
	negate() {
		return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
	}
	dot(e) {
		return this.x * e.x + this.y * e.y + this.z * e.z + this.w * e.w;
	}
	lengthSq() {
		return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
	}
	length() {
		return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
	}
	manhattanLength() {
		return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
	}
	normalize() {
		return this.divideScalar(this.length() || 1);
	}
	setLength(e) {
		return this.normalize().multiplyScalar(e);
	}
	lerp(e, t) {
		return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this.w += (e.w - this.w) * t, this;
	}
	lerpVectors(e, t, n) {
		return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this.w = e.w + (t.w - e.w) * n, this;
	}
	equals(e) {
		return e.x === this.x && e.y === this.y && e.z === this.z && e.w === this.w;
	}
	fromArray(e, t = 0) {
		return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this.w = e[t + 3], this;
	}
	toArray(e = [], t = 0) {
		return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e[t + 3] = this.w, e;
	}
	fromBufferAttribute(e, t, n) {
		return n !== void 0 && console.warn("THREE.Vector4: offset has been removed from .fromBufferAttribute()."), this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this.w = e.getW(t), this;
	}
	random() {
		return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
	}
};
z.prototype.isVector4 = !0;
var Re = class extends Se {
	constructor(e, t, n) {
		super(), this.width = e, this.height = t, this.depth = 1, this.scissor = new z(0, 0, e, t), this.scissorTest = !1, this.viewport = new z(0, 0, e, t), n ||= {}, this.texture = new Ie(void 0, n.mapping, n.wrapS, n.wrapT, n.magFilter, n.minFilter, n.format, n.type, n.anisotropy, n.encoding), this.texture.image = {}, this.texture.image.width = e, this.texture.image.height = t, this.texture.image.depth = 1, this.texture.generateMipmaps = n.generateMipmaps !== void 0 && n.generateMipmaps, this.texture.minFilter = n.minFilter === void 0 ? E : n.minFilter, this.depthBuffer = n.depthBuffer === void 0 || n.depthBuffer, this.stencilBuffer = n.stencilBuffer !== void 0 && n.stencilBuffer, this.depthTexture = n.depthTexture === void 0 ? null : n.depthTexture;
	}
	setTexture(e) {
		e.image = {
			width: this.width,
			height: this.height,
			depth: this.depth
		}, this.texture = e;
	}
	setSize(e, t, n = 1) {
		(this.width !== e || this.height !== t || this.depth !== n) && (this.width = e, this.height = t, this.depth = n, this.texture.image.width = e, this.texture.image.height = t, this.texture.image.depth = n, this.dispose()), this.viewport.set(0, 0, e, t), this.scissor.set(0, 0, e, t);
	}
	clone() {
		return new this.constructor().copy(this);
	}
	copy(e) {
		return this.width = e.width, this.height = e.height, this.depth = e.depth, this.viewport.copy(e.viewport), this.texture = e.texture.clone(), this.depthBuffer = e.depthBuffer, this.stencilBuffer = e.stencilBuffer, this.depthTexture = e.depthTexture, this;
	}
	dispose() {
		this.dispatchEvent({ type: "dispose" });
	}
};
Re.prototype.isWebGLRenderTarget = !0;
var ze = class extends Re {
	constructor(e, t, n) {
		super(e, t, n), this.samples = 4;
	}
	copy(e) {
		return super.copy.call(this, e), this.samples = e.samples, this;
	}
};
ze.prototype.isWebGLMultisampleRenderTarget = !0;
var Be = class {
	constructor(e = 0, t = 0, n = 0, r = 1) {
		this._x = e, this._y = t, this._z = n, this._w = r;
	}
	static slerp(e, t, n, r) {
		return console.warn("THREE.Quaternion: Static .slerp() has been deprecated. Use qm.slerpQuaternions( qa, qb, t ) instead."), n.slerpQuaternions(e, t, r);
	}
	static slerpFlat(e, t, n, r, i, a, o) {
		let s = n[r + 0], c = n[r + 1], l = n[r + 2], u = n[r + 3], d = i[a + 0], f = i[a + 1], p = i[a + 2], m = i[a + 3];
		if (o === 0) e[t + 0] = s, e[t + 1] = c, e[t + 2] = l, e[t + 3] = u;
		else if (o === 1) e[t + 0] = d, e[t + 1] = f, e[t + 2] = p, e[t + 3] = m;
		else {
			if (u !== m || s !== d || c !== f || l !== p) {
				let e = 1 - o, t = s * d + c * f + l * p + u * m, n = t >= 0 ? 1 : -1, r = 1 - t * t;
				if (r > 2 ** -52) {
					let i = Math.sqrt(r), a = Math.atan2(i, t * n);
					e = Math.sin(e * a) / i, o = Math.sin(o * a) / i;
				}
				let i = o * n;
				if (s = s * e + d * i, c = c * e + f * i, l = l * e + p * i, u = u * e + m * i, e === 1 - o) {
					let e = 1 / Math.sqrt(s * s + c * c + l * l + u * u);
					s *= e, c *= e, l *= e, u *= e;
				}
			}
			e[t] = s, e[t + 1] = c, e[t + 2] = l, e[t + 3] = u;
		}
	}
	static multiplyQuaternionsFlat(e, t, n, r, i, a) {
		let o = n[r], s = n[r + 1], c = n[r + 2], l = n[r + 3], u = i[a], d = i[a + 1], f = i[a + 2], p = i[a + 3];
		return e[t] = o * p + l * u + s * f - c * d, e[t + 1] = s * p + l * d + c * u - o * f, e[t + 2] = c * p + l * f + o * d - s * u, e[t + 3] = l * p - o * u - s * d - c * f, e;
	}
	get x() {
		return this._x;
	}
	set x(e) {
		this._x = e, this._onChangeCallback();
	}
	get y() {
		return this._y;
	}
	set y(e) {
		this._y = e, this._onChangeCallback();
	}
	get z() {
		return this._z;
	}
	set z(e) {
		this._z = e, this._onChangeCallback();
	}
	get w() {
		return this._w;
	}
	set w(e) {
		this._w = e, this._onChangeCallback();
	}
	set(e, t, n, r) {
		return this._x = e, this._y = t, this._z = n, this._w = r, this._onChangeCallback(), this;
	}
	clone() {
		return new this.constructor(this._x, this._y, this._z, this._w);
	}
	copy(e) {
		return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this;
	}
	setFromEuler(e, t) {
		if (!(e && e.isEuler)) throw Error("THREE.Quaternion: .setFromEuler() now expects an Euler rotation rather than a Vector3 and order.");
		let n = e._x, r = e._y, i = e._z, a = e._order, o = Math.cos, s = Math.sin, c = o(n / 2), l = o(r / 2), u = o(i / 2), d = s(n / 2), f = s(r / 2), p = s(i / 2);
		switch (a) {
			case "XYZ":
				this._x = d * l * u + c * f * p, this._y = c * f * u - d * l * p, this._z = c * l * p + d * f * u, this._w = c * l * u - d * f * p;
				break;
			case "YXZ":
				this._x = d * l * u + c * f * p, this._y = c * f * u - d * l * p, this._z = c * l * p - d * f * u, this._w = c * l * u + d * f * p;
				break;
			case "ZXY":
				this._x = d * l * u - c * f * p, this._y = c * f * u + d * l * p, this._z = c * l * p + d * f * u, this._w = c * l * u - d * f * p;
				break;
			case "ZYX":
				this._x = d * l * u - c * f * p, this._y = c * f * u + d * l * p, this._z = c * l * p - d * f * u, this._w = c * l * u + d * f * p;
				break;
			case "YZX":
				this._x = d * l * u + c * f * p, this._y = c * f * u + d * l * p, this._z = c * l * p - d * f * u, this._w = c * l * u - d * f * p;
				break;
			case "XZY":
				this._x = d * l * u - c * f * p, this._y = c * f * u - d * l * p, this._z = c * l * p + d * f * u, this._w = c * l * u + d * f * p;
				break;
			default: console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + a);
		}
		return t !== !1 && this._onChangeCallback(), this;
	}
	setFromAxisAngle(e, t) {
		let n = t / 2, r = Math.sin(n);
		return this._x = e.x * r, this._y = e.y * r, this._z = e.z * r, this._w = Math.cos(n), this._onChangeCallback(), this;
	}
	setFromRotationMatrix(e) {
		let t = e.elements, n = t[0], r = t[4], i = t[8], a = t[1], o = t[5], s = t[9], c = t[2], l = t[6], u = t[10], d = n + o + u;
		if (d > 0) {
			let e = .5 / Math.sqrt(d + 1);
			this._w = .25 / e, this._x = (l - s) * e, this._y = (i - c) * e, this._z = (a - r) * e;
		} else if (n > o && n > u) {
			let e = 2 * Math.sqrt(1 + n - o - u);
			this._w = (l - s) / e, this._x = .25 * e, this._y = (r + a) / e, this._z = (i + c) / e;
		} else if (o > u) {
			let e = 2 * Math.sqrt(1 + o - n - u);
			this._w = (i - c) / e, this._x = (r + a) / e, this._y = .25 * e, this._z = (s + l) / e;
		} else {
			let e = 2 * Math.sqrt(1 + u - n - o);
			this._w = (a - r) / e, this._x = (i + c) / e, this._y = (s + l) / e, this._z = .25 * e;
		}
		return this._onChangeCallback(), this;
	}
	setFromUnitVectors(e, t) {
		let n = e.dot(t) + 1;
		return n < 2 ** -52 ? (n = 0, Math.abs(e.x) > Math.abs(e.z) ? (this._x = -e.y, this._y = e.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -e.z, this._z = e.y, this._w = n)) : (this._x = e.y * t.z - e.z * t.y, this._y = e.z * t.x - e.x * t.z, this._z = e.x * t.y - e.y * t.x, this._w = n), this.normalize();
	}
	angleTo(e) {
		return 2 * Math.acos(Math.abs(Ee(this.dot(e), -1, 1)));
	}
	rotateTowards(e, t) {
		let n = this.angleTo(e);
		if (n === 0) return this;
		let r = Math.min(1, t / n);
		return this.slerp(e, r), this;
	}
	identity() {
		return this.set(0, 0, 0, 1);
	}
	invert() {
		return this.conjugate();
	}
	conjugate() {
		return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
	}
	dot(e) {
		return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
	}
	lengthSq() {
		return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
	}
	length() {
		return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
	}
	normalize() {
		let e = this.length();
		return e === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (e = 1 / e, this._x *= e, this._y *= e, this._z *= e, this._w *= e), this._onChangeCallback(), this;
	}
	multiply(e, t) {
		return t === void 0 ? this.multiplyQuaternions(this, e) : (console.warn("THREE.Quaternion: .multiply() now only accepts one argument. Use .multiplyQuaternions( a, b ) instead."), this.multiplyQuaternions(e, t));
	}
	premultiply(e) {
		return this.multiplyQuaternions(e, this);
	}
	multiplyQuaternions(e, t) {
		let n = e._x, r = e._y, i = e._z, a = e._w, o = t._x, s = t._y, c = t._z, l = t._w;
		return this._x = n * l + a * o + r * c - i * s, this._y = r * l + a * s + i * o - n * c, this._z = i * l + a * c + n * s - r * o, this._w = a * l - n * o - r * s - i * c, this._onChangeCallback(), this;
	}
	slerp(e, t) {
		if (t === 0) return this;
		if (t === 1) return this.copy(e);
		let n = this._x, r = this._y, i = this._z, a = this._w, o = a * e._w + n * e._x + r * e._y + i * e._z;
		if (o < 0 ? (this._w = -e._w, this._x = -e._x, this._y = -e._y, this._z = -e._z, o = -o) : this.copy(e), o >= 1) return this._w = a, this._x = n, this._y = r, this._z = i, this;
		let s = 1 - o * o;
		if (s <= 2 ** -52) {
			let e = 1 - t;
			return this._w = e * a + t * this._w, this._x = e * n + t * this._x, this._y = e * r + t * this._y, this._z = e * i + t * this._z, this.normalize(), this._onChangeCallback(), this;
		}
		let c = Math.sqrt(s), l = Math.atan2(c, o), u = Math.sin((1 - t) * l) / c, d = Math.sin(t * l) / c;
		return this._w = a * u + this._w * d, this._x = n * u + this._x * d, this._y = r * u + this._y * d, this._z = i * u + this._z * d, this._onChangeCallback(), this;
	}
	slerpQuaternions(e, t, n) {
		this.copy(e).slerp(t, n);
	}
	equals(e) {
		return e._x === this._x && e._y === this._y && e._z === this._z && e._w === this._w;
	}
	fromArray(e, t = 0) {
		return this._x = e[t], this._y = e[t + 1], this._z = e[t + 2], this._w = e[t + 3], this._onChangeCallback(), this;
	}
	toArray(e = [], t = 0) {
		return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._w, e;
	}
	fromBufferAttribute(e, t) {
		return this._x = e.getX(t), this._y = e.getY(t), this._z = e.getZ(t), this._w = e.getW(t), this;
	}
	_onChange(e) {
		return this._onChangeCallback = e, this;
	}
	_onChangeCallback() {}
};
Be.prototype.isQuaternion = !0;
var B = class {
	constructor(e = 0, t = 0, n = 0) {
		this.x = e, this.y = t, this.z = n;
	}
	set(e, t, n) {
		return n === void 0 && (n = this.z), this.x = e, this.y = t, this.z = n, this;
	}
	setScalar(e) {
		return this.x = e, this.y = e, this.z = e, this;
	}
	setX(e) {
		return this.x = e, this;
	}
	setY(e) {
		return this.y = e, this;
	}
	setZ(e) {
		return this.z = e, this;
	}
	setComponent(e, t) {
		switch (e) {
			case 0:
				this.x = t;
				break;
			case 1:
				this.y = t;
				break;
			case 2:
				this.z = t;
				break;
			default: throw Error("index is out of range: " + e);
		}
		return this;
	}
	getComponent(e) {
		switch (e) {
			case 0: return this.x;
			case 1: return this.y;
			case 2: return this.z;
			default: throw Error("index is out of range: " + e);
		}
	}
	clone() {
		return new this.constructor(this.x, this.y, this.z);
	}
	copy(e) {
		return this.x = e.x, this.y = e.y, this.z = e.z, this;
	}
	add(e, t) {
		return t === void 0 ? (this.x += e.x, this.y += e.y, this.z += e.z, this) : (console.warn("THREE.Vector3: .add() now only accepts one argument. Use .addVectors( a, b ) instead."), this.addVectors(e, t));
	}
	addScalar(e) {
		return this.x += e, this.y += e, this.z += e, this;
	}
	addVectors(e, t) {
		return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this;
	}
	addScaledVector(e, t) {
		return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this;
	}
	sub(e, t) {
		return t === void 0 ? (this.x -= e.x, this.y -= e.y, this.z -= e.z, this) : (console.warn("THREE.Vector3: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."), this.subVectors(e, t));
	}
	subScalar(e) {
		return this.x -= e, this.y -= e, this.z -= e, this;
	}
	subVectors(e, t) {
		return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this;
	}
	multiply(e, t) {
		return t === void 0 ? (this.x *= e.x, this.y *= e.y, this.z *= e.z, this) : (console.warn("THREE.Vector3: .multiply() now only accepts one argument. Use .multiplyVectors( a, b ) instead."), this.multiplyVectors(e, t));
	}
	multiplyScalar(e) {
		return this.x *= e, this.y *= e, this.z *= e, this;
	}
	multiplyVectors(e, t) {
		return this.x = e.x * t.x, this.y = e.y * t.y, this.z = e.z * t.z, this;
	}
	applyEuler(e) {
		return e && e.isEuler || console.error("THREE.Vector3: .applyEuler() now expects an Euler rotation rather than a Vector3 and order."), this.applyQuaternion(He.setFromEuler(e));
	}
	applyAxisAngle(e, t) {
		return this.applyQuaternion(He.setFromAxisAngle(e, t));
	}
	applyMatrix3(e) {
		let t = this.x, n = this.y, r = this.z, i = e.elements;
		return this.x = i[0] * t + i[3] * n + i[6] * r, this.y = i[1] * t + i[4] * n + i[7] * r, this.z = i[2] * t + i[5] * n + i[8] * r, this;
	}
	applyNormalMatrix(e) {
		return this.applyMatrix3(e).normalize();
	}
	applyMatrix4(e) {
		let t = this.x, n = this.y, r = this.z, i = e.elements, a = 1 / (i[3] * t + i[7] * n + i[11] * r + i[15]);
		return this.x = (i[0] * t + i[4] * n + i[8] * r + i[12]) * a, this.y = (i[1] * t + i[5] * n + i[9] * r + i[13]) * a, this.z = (i[2] * t + i[6] * n + i[10] * r + i[14]) * a, this;
	}
	applyQuaternion(e) {
		let t = this.x, n = this.y, r = this.z, i = e.x, a = e.y, o = e.z, s = e.w, c = s * t + a * r - o * n, l = s * n + o * t - i * r, u = s * r + i * n - a * t, d = -i * t - a * n - o * r;
		return this.x = c * s + d * -i + l * -o - u * -a, this.y = l * s + d * -a + u * -i - c * -o, this.z = u * s + d * -o + c * -a - l * -i, this;
	}
	project(e) {
		return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
	}
	unproject(e) {
		return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
	}
	transformDirection(e) {
		let t = this.x, n = this.y, r = this.z, i = e.elements;
		return this.x = i[0] * t + i[4] * n + i[8] * r, this.y = i[1] * t + i[5] * n + i[9] * r, this.z = i[2] * t + i[6] * n + i[10] * r, this.normalize();
	}
	divide(e) {
		return this.x /= e.x, this.y /= e.y, this.z /= e.z, this;
	}
	divideScalar(e) {
		return this.multiplyScalar(1 / e);
	}
	min(e) {
		return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this;
	}
	max(e) {
		return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this;
	}
	clamp(e, t) {
		return this.x = Math.max(e.x, Math.min(t.x, this.x)), this.y = Math.max(e.y, Math.min(t.y, this.y)), this.z = Math.max(e.z, Math.min(t.z, this.z)), this;
	}
	clampScalar(e, t) {
		return this.x = Math.max(e, Math.min(t, this.x)), this.y = Math.max(e, Math.min(t, this.y)), this.z = Math.max(e, Math.min(t, this.z)), this;
	}
	clampLength(e, t) {
		let n = this.length();
		return this.divideScalar(n || 1).multiplyScalar(Math.max(e, Math.min(t, n)));
	}
	floor() {
		return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
	}
	ceil() {
		return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
	}
	round() {
		return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
	}
	roundToZero() {
		return this.x = this.x < 0 ? Math.ceil(this.x) : Math.floor(this.x), this.y = this.y < 0 ? Math.ceil(this.y) : Math.floor(this.y), this.z = this.z < 0 ? Math.ceil(this.z) : Math.floor(this.z), this;
	}
	negate() {
		return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
	}
	dot(e) {
		return this.x * e.x + this.y * e.y + this.z * e.z;
	}
	lengthSq() {
		return this.x * this.x + this.y * this.y + this.z * this.z;
	}
	length() {
		return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
	}
	manhattanLength() {
		return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
	}
	normalize() {
		return this.divideScalar(this.length() || 1);
	}
	setLength(e) {
		return this.normalize().multiplyScalar(e);
	}
	lerp(e, t) {
		return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this;
	}
	lerpVectors(e, t, n) {
		return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this;
	}
	cross(e, t) {
		return t === void 0 ? this.crossVectors(this, e) : (console.warn("THREE.Vector3: .cross() now only accepts one argument. Use .crossVectors( a, b ) instead."), this.crossVectors(e, t));
	}
	crossVectors(e, t) {
		let n = e.x, r = e.y, i = e.z, a = t.x, o = t.y, s = t.z;
		return this.x = r * s - i * o, this.y = i * a - n * s, this.z = n * o - r * a, this;
	}
	projectOnVector(e) {
		let t = e.lengthSq();
		if (t === 0) return this.set(0, 0, 0);
		let n = e.dot(this) / t;
		return this.copy(e).multiplyScalar(n);
	}
	projectOnPlane(e) {
		return Ve.copy(this).projectOnVector(e), this.sub(Ve);
	}
	reflect(e) {
		return this.sub(Ve.copy(e).multiplyScalar(2 * this.dot(e)));
	}
	angleTo(e) {
		let t = Math.sqrt(this.lengthSq() * e.lengthSq());
		if (t === 0) return Math.PI / 2;
		let n = this.dot(e) / t;
		return Math.acos(Ee(n, -1, 1));
	}
	distanceTo(e) {
		return Math.sqrt(this.distanceToSquared(e));
	}
	distanceToSquared(e) {
		let t = this.x - e.x, n = this.y - e.y, r = this.z - e.z;
		return t * t + n * n + r * r;
	}
	manhattanDistanceTo(e) {
		return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
	}
	setFromSpherical(e) {
		return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
	}
	setFromSphericalCoords(e, t, n) {
		let r = Math.sin(t) * e;
		return this.x = r * Math.sin(n), this.y = Math.cos(t) * e, this.z = r * Math.cos(n), this;
	}
	setFromCylindrical(e) {
		return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
	}
	setFromCylindricalCoords(e, t, n) {
		return this.x = e * Math.sin(t), this.y = n, this.z = e * Math.cos(t), this;
	}
	setFromMatrixPosition(e) {
		let t = e.elements;
		return this.x = t[12], this.y = t[13], this.z = t[14], this;
	}
	setFromMatrixScale(e) {
		let t = this.setFromMatrixColumn(e, 0).length(), n = this.setFromMatrixColumn(e, 1).length(), r = this.setFromMatrixColumn(e, 2).length();
		return this.x = t, this.y = n, this.z = r, this;
	}
	setFromMatrixColumn(e, t) {
		return this.fromArray(e.elements, t * 4);
	}
	setFromMatrix3Column(e, t) {
		return this.fromArray(e.elements, t * 3);
	}
	equals(e) {
		return e.x === this.x && e.y === this.y && e.z === this.z;
	}
	fromArray(e, t = 0) {
		return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this;
	}
	toArray(e = [], t = 0) {
		return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e;
	}
	fromBufferAttribute(e, t, n) {
		return n !== void 0 && console.warn("THREE.Vector3: offset has been removed from .fromBufferAttribute()."), this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this;
	}
	random() {
		return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
	}
};
B.prototype.isVector3 = !0;
var Ve = /*@__PURE__*/ new B(), He = /*@__PURE__*/ new Be(), Ue = class {
	constructor(e = new B(1e400, 1e400, 1e400), t = new B(-1e400, -1e400, -1e400)) {
		this.min = e, this.max = t;
	}
	set(e, t) {
		return this.min.copy(e), this.max.copy(t), this;
	}
	setFromArray(e) {
		let t = 1e400, n = 1e400, r = 1e400, i = -1e400, a = -1e400, o = -1e400;
		for (let s = 0, c = e.length; s < c; s += 3) {
			let c = e[s], l = e[s + 1], u = e[s + 2];
			c < t && (t = c), l < n && (n = l), u < r && (r = u), c > i && (i = c), l > a && (a = l), u > o && (o = u);
		}
		return this.min.set(t, n, r), this.max.set(i, a, o), this;
	}
	setFromBufferAttribute(e) {
		let t = 1e400, n = 1e400, r = 1e400, i = -1e400, a = -1e400, o = -1e400;
		for (let s = 0, c = e.count; s < c; s++) {
			let c = e.getX(s), l = e.getY(s), u = e.getZ(s);
			c < t && (t = c), l < n && (n = l), u < r && (r = u), c > i && (i = c), l > a && (a = l), u > o && (o = u);
		}
		return this.min.set(t, n, r), this.max.set(i, a, o), this;
	}
	setFromPoints(e) {
		this.makeEmpty();
		for (let t = 0, n = e.length; t < n; t++) this.expandByPoint(e[t]);
		return this;
	}
	setFromCenterAndSize(e, t) {
		let n = Ge.copy(t).multiplyScalar(.5);
		return this.min.copy(e).sub(n), this.max.copy(e).add(n), this;
	}
	setFromObject(e) {
		return this.makeEmpty(), this.expandByObject(e);
	}
	clone() {
		return new this.constructor().copy(this);
	}
	copy(e) {
		return this.min.copy(e.min), this.max.copy(e.max), this;
	}
	makeEmpty() {
		return this.min.x = this.min.y = this.min.z = 1e400, this.max.x = this.max.y = this.max.z = -1e400, this;
	}
	isEmpty() {
		return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
	}
	getCenter(e) {
		return e === void 0 && (console.warn("THREE.Box3: .getCenter() target is now required"), e = new B()), this.isEmpty() ? e.set(0, 0, 0) : e.addVectors(this.min, this.max).multiplyScalar(.5);
	}
	getSize(e) {
		return e === void 0 && (console.warn("THREE.Box3: .getSize() target is now required"), e = new B()), this.isEmpty() ? e.set(0, 0, 0) : e.subVectors(this.max, this.min);
	}
	expandByPoint(e) {
		return this.min.min(e), this.max.max(e), this;
	}
	expandByVector(e) {
		return this.min.sub(e), this.max.add(e), this;
	}
	expandByScalar(e) {
		return this.min.addScalar(-e), this.max.addScalar(e), this;
	}
	expandByObject(e) {
		e.updateWorldMatrix(!1, !1);
		let t = e.geometry;
		t !== void 0 && (t.boundingBox === null && t.computeBoundingBox(), Ke.copy(t.boundingBox), Ke.applyMatrix4(e.matrixWorld), this.union(Ke));
		let n = e.children;
		for (let e = 0, t = n.length; e < t; e++) this.expandByObject(n[e]);
		return this;
	}
	containsPoint(e) {
		return !(e.x < this.min.x || e.x > this.max.x || e.y < this.min.y || e.y > this.max.y || e.z < this.min.z || e.z > this.max.z);
	}
	containsBox(e) {
		return this.min.x <= e.min.x && e.max.x <= this.max.x && this.min.y <= e.min.y && e.max.y <= this.max.y && this.min.z <= e.min.z && e.max.z <= this.max.z;
	}
	getParameter(e, t) {
		return t === void 0 && (console.warn("THREE.Box3: .getParameter() target is now required"), t = new B()), t.set((e.x - this.min.x) / (this.max.x - this.min.x), (e.y - this.min.y) / (this.max.y - this.min.y), (e.z - this.min.z) / (this.max.z - this.min.z));
	}
	intersectsBox(e) {
		return !(e.max.x < this.min.x || e.min.x > this.max.x || e.max.y < this.min.y || e.min.y > this.max.y || e.max.z < this.min.z || e.min.z > this.max.z);
	}
	intersectsSphere(e) {
		return this.clampPoint(e.center, Ge), Ge.distanceToSquared(e.center) <= e.radius * e.radius;
	}
	intersectsPlane(e) {
		let t, n;
		return e.normal.x > 0 ? (t = e.normal.x * this.min.x, n = e.normal.x * this.max.x) : (t = e.normal.x * this.max.x, n = e.normal.x * this.min.x), e.normal.y > 0 ? (t += e.normal.y * this.min.y, n += e.normal.y * this.max.y) : (t += e.normal.y * this.max.y, n += e.normal.y * this.min.y), e.normal.z > 0 ? (t += e.normal.z * this.min.z, n += e.normal.z * this.max.z) : (t += e.normal.z * this.max.z, n += e.normal.z * this.min.z), t <= -e.constant && n >= -e.constant;
	}
	intersectsTriangle(e) {
		if (this.isEmpty()) return !1;
		this.getCenter($e), et.subVectors(this.max, $e), qe.subVectors(e.a, $e), Je.subVectors(e.b, $e), Ye.subVectors(e.c, $e), Xe.subVectors(Je, qe), Ze.subVectors(Ye, Je), Qe.subVectors(qe, Ye);
		let t = [
			0,
			-Xe.z,
			Xe.y,
			0,
			-Ze.z,
			Ze.y,
			0,
			-Qe.z,
			Qe.y,
			Xe.z,
			0,
			-Xe.x,
			Ze.z,
			0,
			-Ze.x,
			Qe.z,
			0,
			-Qe.x,
			-Xe.y,
			Xe.x,
			0,
			-Ze.y,
			Ze.x,
			0,
			-Qe.y,
			Qe.x,
			0
		];
		return !rt(t, qe, Je, Ye, et) || (t = [
			1,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			1
		], !rt(t, qe, Je, Ye, et)) ? !1 : (tt.crossVectors(Xe, Ze), t = [
			tt.x,
			tt.y,
			tt.z
		], rt(t, qe, Je, Ye, et));
	}
	clampPoint(e, t) {
		return t === void 0 && (console.warn("THREE.Box3: .clampPoint() target is now required"), t = new B()), t.copy(e).clamp(this.min, this.max);
	}
	distanceToPoint(e) {
		return Ge.copy(e).clamp(this.min, this.max).sub(e).length();
	}
	getBoundingSphere(e) {
		return e === void 0 && console.error("THREE.Box3: .getBoundingSphere() target is now required"), this.getCenter(e.center), e.radius = this.getSize(Ge).length() * .5, e;
	}
	intersect(e) {
		return this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this;
	}
	union(e) {
		return this.min.min(e.min), this.max.max(e.max), this;
	}
	applyMatrix4(e) {
		return this.isEmpty() || (We[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e), We[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e), We[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e), We[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e), We[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e), We[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e), We[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e), We[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e), this.setFromPoints(We)), this;
	}
	translate(e) {
		return this.min.add(e), this.max.add(e), this;
	}
	equals(e) {
		return e.min.equals(this.min) && e.max.equals(this.max);
	}
};
Ue.prototype.isBox3 = !0;
var We = [
	/*@__PURE__*/ new B(),
	/*@__PURE__*/ new B(),
	/*@__PURE__*/ new B(),
	/*@__PURE__*/ new B(),
	/*@__PURE__*/ new B(),
	/*@__PURE__*/ new B(),
	/*@__PURE__*/ new B(),
	/*@__PURE__*/ new B()
], Ge = /*@__PURE__*/ new B(), Ke = /*@__PURE__*/ new Ue(), qe = /*@__PURE__*/ new B(), Je = /*@__PURE__*/ new B(), Ye = /*@__PURE__*/ new B(), Xe = /*@__PURE__*/ new B(), Ze = /*@__PURE__*/ new B(), Qe = /*@__PURE__*/ new B(), $e = /*@__PURE__*/ new B(), et = /*@__PURE__*/ new B(), tt = /*@__PURE__*/ new B(), nt = /*@__PURE__*/ new B();
function rt(e, t, n, r, i) {
	for (let a = 0, o = e.length - 3; a <= o; a += 3) {
		nt.fromArray(e, a);
		let o = i.x * Math.abs(nt.x) + i.y * Math.abs(nt.y) + i.z * Math.abs(nt.z), s = t.dot(nt), c = n.dot(nt), l = r.dot(nt);
		if (Math.max(-Math.max(s, c, l), Math.min(s, c, l)) > o) return !1;
	}
	return !0;
}
var it = /*@__PURE__*/ new Ue(), at = /*@__PURE__*/ new B(), ot = /*@__PURE__*/ new B(), st = /*@__PURE__*/ new B(), ct = class {
	constructor(e = new B(), t = -1) {
		this.center = e, this.radius = t;
	}
	set(e, t) {
		return this.center.copy(e), this.radius = t, this;
	}
	setFromPoints(e, t) {
		let n = this.center;
		t === void 0 ? it.setFromPoints(e).getCenter(n) : n.copy(t);
		let r = 0;
		for (let t = 0, i = e.length; t < i; t++) r = Math.max(r, n.distanceToSquared(e[t]));
		return this.radius = Math.sqrt(r), this;
	}
	copy(e) {
		return this.center.copy(e.center), this.radius = e.radius, this;
	}
	isEmpty() {
		return this.radius < 0;
	}
	makeEmpty() {
		return this.center.set(0, 0, 0), this.radius = -1, this;
	}
	containsPoint(e) {
		return e.distanceToSquared(this.center) <= this.radius * this.radius;
	}
	distanceToPoint(e) {
		return e.distanceTo(this.center) - this.radius;
	}
	intersectsSphere(e) {
		let t = this.radius + e.radius;
		return e.center.distanceToSquared(this.center) <= t * t;
	}
	intersectsBox(e) {
		return e.intersectsSphere(this);
	}
	intersectsPlane(e) {
		return Math.abs(e.distanceToPoint(this.center)) <= this.radius;
	}
	clampPoint(e, t) {
		let n = this.center.distanceToSquared(e);
		return t === void 0 && (console.warn("THREE.Sphere: .clampPoint() target is now required"), t = new B()), t.copy(e), n > this.radius * this.radius && (t.sub(this.center).normalize(), t.multiplyScalar(this.radius).add(this.center)), t;
	}
	getBoundingBox(e) {
		return e === void 0 && (console.warn("THREE.Sphere: .getBoundingBox() target is now required"), e = new Ue()), this.isEmpty() ? (e.makeEmpty(), e) : (e.set(this.center, this.center), e.expandByScalar(this.radius), e);
	}
	applyMatrix4(e) {
		return this.center.applyMatrix4(e), this.radius *= e.getMaxScaleOnAxis(), this;
	}
	translate(e) {
		return this.center.add(e), this;
	}
	expandByPoint(e) {
		st.subVectors(e, this.center);
		let t = st.lengthSq();
		if (t > this.radius * this.radius) {
			let e = Math.sqrt(t), n = (e - this.radius) * .5;
			this.center.add(st.multiplyScalar(n / e)), this.radius += n;
		}
		return this;
	}
	union(e) {
		return ot.subVectors(e.center, this.center).normalize().multiplyScalar(e.radius), this.expandByPoint(at.copy(e.center).add(ot)), this.expandByPoint(at.copy(e.center).sub(ot)), this;
	}
	equals(e) {
		return e.center.equals(this.center) && e.radius === this.radius;
	}
	clone() {
		return new this.constructor().copy(this);
	}
}, lt = /*@__PURE__*/ new B(), ut = /*@__PURE__*/ new B(), dt = /*@__PURE__*/ new B(), ft = /*@__PURE__*/ new B(), pt = /*@__PURE__*/ new B(), mt = /*@__PURE__*/ new B(), ht = /*@__PURE__*/ new B(), gt = class {
	constructor(e = new B(), t = new B(0, 0, -1)) {
		this.origin = e, this.direction = t;
	}
	set(e, t) {
		return this.origin.copy(e), this.direction.copy(t), this;
	}
	copy(e) {
		return this.origin.copy(e.origin), this.direction.copy(e.direction), this;
	}
	at(e, t) {
		return t === void 0 && (console.warn("THREE.Ray: .at() target is now required"), t = new B()), t.copy(this.direction).multiplyScalar(e).add(this.origin);
	}
	lookAt(e) {
		return this.direction.copy(e).sub(this.origin).normalize(), this;
	}
	recast(e) {
		return this.origin.copy(this.at(e, lt)), this;
	}
	closestPointToPoint(e, t) {
		t === void 0 && (console.warn("THREE.Ray: .closestPointToPoint() target is now required"), t = new B()), t.subVectors(e, this.origin);
		let n = t.dot(this.direction);
		return n < 0 ? t.copy(this.origin) : t.copy(this.direction).multiplyScalar(n).add(this.origin);
	}
	distanceToPoint(e) {
		return Math.sqrt(this.distanceSqToPoint(e));
	}
	distanceSqToPoint(e) {
		let t = lt.subVectors(e, this.origin).dot(this.direction);
		return t < 0 ? this.origin.distanceToSquared(e) : (lt.copy(this.direction).multiplyScalar(t).add(this.origin), lt.distanceToSquared(e));
	}
	distanceSqToSegment(e, t, n, r) {
		ut.copy(e).add(t).multiplyScalar(.5), dt.copy(t).sub(e).normalize(), ft.copy(this.origin).sub(ut);
		let i = e.distanceTo(t) * .5, a = -this.direction.dot(dt), o = ft.dot(this.direction), s = -ft.dot(dt), c = ft.lengthSq(), l = Math.abs(1 - a * a), u, d, f, p;
		if (l > 0) {
			if (u = a * s - o, d = a * o - s, p = i * l, u >= 0) {
				if (d >= -p) {
					if (d <= p) {
						let e = 1 / l;
						u *= e, d *= e, f = u * (u + a * d + 2 * o) + d * (a * u + d + 2 * s) + c;
					} else d = i, u = Math.max(0, -(a * d + o)), f = -u * u + d * (d + 2 * s) + c;
				} else d = -i, u = Math.max(0, -(a * d + o)), f = -u * u + d * (d + 2 * s) + c;
			} else d <= -p ? (u = Math.max(0, -(-a * i + o)), d = u > 0 ? -i : Math.min(Math.max(-i, -s), i), f = -u * u + d * (d + 2 * s) + c) : d <= p ? (u = 0, d = Math.min(Math.max(-i, -s), i), f = d * (d + 2 * s) + c) : (u = Math.max(0, -(a * i + o)), d = u > 0 ? i : Math.min(Math.max(-i, -s), i), f = -u * u + d * (d + 2 * s) + c);
		} else d = a > 0 ? -i : i, u = Math.max(0, -(a * d + o)), f = -u * u + d * (d + 2 * s) + c;
		return n && n.copy(this.direction).multiplyScalar(u).add(this.origin), r && r.copy(dt).multiplyScalar(d).add(ut), f;
	}
	intersectSphere(e, t) {
		lt.subVectors(e.center, this.origin);
		let n = lt.dot(this.direction), r = lt.dot(lt) - n * n, i = e.radius * e.radius;
		if (r > i) return null;
		let a = Math.sqrt(i - r), o = n - a, s = n + a;
		return o < 0 && s < 0 ? null : o < 0 ? this.at(s, t) : this.at(o, t);
	}
	intersectsSphere(e) {
		return this.distanceSqToPoint(e.center) <= e.radius * e.radius;
	}
	distanceToPlane(e) {
		let t = e.normal.dot(this.direction);
		if (t === 0) return e.distanceToPoint(this.origin) === 0 ? 0 : null;
		let n = -(this.origin.dot(e.normal) + e.constant) / t;
		return n >= 0 ? n : null;
	}
	intersectPlane(e, t) {
		let n = this.distanceToPlane(e);
		return n === null ? null : this.at(n, t);
	}
	intersectsPlane(e) {
		let t = e.distanceToPoint(this.origin);
		return t === 0 || e.normal.dot(this.direction) * t < 0;
	}
	intersectBox(e, t) {
		let n, r, i, a, o, s, c = 1 / this.direction.x, l = 1 / this.direction.y, u = 1 / this.direction.z, d = this.origin;
		return c >= 0 ? (n = (e.min.x - d.x) * c, r = (e.max.x - d.x) * c) : (n = (e.max.x - d.x) * c, r = (e.min.x - d.x) * c), l >= 0 ? (i = (e.min.y - d.y) * l, a = (e.max.y - d.y) * l) : (i = (e.max.y - d.y) * l, a = (e.min.y - d.y) * l), n > a || i > r || ((i > n || n !== n) && (n = i), (a < r || r !== r) && (r = a), u >= 0 ? (o = (e.min.z - d.z) * u, s = (e.max.z - d.z) * u) : (o = (e.max.z - d.z) * u, s = (e.min.z - d.z) * u), n > s || o > r) || ((o > n || n !== n) && (n = o), (s < r || r !== r) && (r = s), r < 0) ? null : this.at(n >= 0 ? n : r, t);
	}
	intersectsBox(e) {
		return this.intersectBox(e, lt) !== null;
	}
	intersectTriangle(e, t, n, r, i) {
		pt.subVectors(t, e), mt.subVectors(n, e), ht.crossVectors(pt, mt);
		let a = this.direction.dot(ht), o;
		if (a > 0) {
			if (r) return null;
			o = 1;
		} else if (a < 0) o = -1, a = -a;
		else return null;
		ft.subVectors(this.origin, e);
		let s = o * this.direction.dot(mt.crossVectors(ft, mt));
		if (s < 0) return null;
		let c = o * this.direction.dot(pt.cross(ft));
		if (c < 0 || s + c > a) return null;
		let l = -o * ft.dot(ht);
		return l < 0 ? null : this.at(l / a, i);
	}
	applyMatrix4(e) {
		return this.origin.applyMatrix4(e), this.direction.transformDirection(e), this;
	}
	equals(e) {
		return e.origin.equals(this.origin) && e.direction.equals(this.direction);
	}
	clone() {
		return new this.constructor().copy(this);
	}
}, V = class e {
	constructor() {
		this.elements = [
			1,
			0,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			1,
			0,
			0,
			0,
			0,
			1
		], arguments.length > 0 && console.error("THREE.Matrix4: the constructor no longer reads arguments. use .set() instead.");
	}
	set(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h) {
		let g = this.elements;
		return g[0] = e, g[4] = t, g[8] = n, g[12] = r, g[1] = i, g[5] = a, g[9] = o, g[13] = s, g[2] = c, g[6] = l, g[10] = u, g[14] = d, g[3] = f, g[7] = p, g[11] = m, g[15] = h, this;
	}
	identity() {
		return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
	}
	clone() {
		return new e().fromArray(this.elements);
	}
	copy(e) {
		let t = this.elements, n = e.elements;
		return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], t[9] = n[9], t[10] = n[10], t[11] = n[11], t[12] = n[12], t[13] = n[13], t[14] = n[14], t[15] = n[15], this;
	}
	copyPosition(e) {
		let t = this.elements, n = e.elements;
		return t[12] = n[12], t[13] = n[13], t[14] = n[14], this;
	}
	setFromMatrix3(e) {
		let t = e.elements;
		return this.set(t[0], t[3], t[6], 0, t[1], t[4], t[7], 0, t[2], t[5], t[8], 0, 0, 0, 0, 1), this;
	}
	extractBasis(e, t, n) {
		return e.setFromMatrixColumn(this, 0), t.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this;
	}
	makeBasis(e, t, n) {
		return this.set(e.x, t.x, n.x, 0, e.y, t.y, n.y, 0, e.z, t.z, n.z, 0, 0, 0, 0, 1), this;
	}
	extractRotation(e) {
		let t = this.elements, n = e.elements, r = 1 / _t.setFromMatrixColumn(e, 0).length(), i = 1 / _t.setFromMatrixColumn(e, 1).length(), a = 1 / _t.setFromMatrixColumn(e, 2).length();
		return t[0] = n[0] * r, t[1] = n[1] * r, t[2] = n[2] * r, t[3] = 0, t[4] = n[4] * i, t[5] = n[5] * i, t[6] = n[6] * i, t[7] = 0, t[8] = n[8] * a, t[9] = n[9] * a, t[10] = n[10] * a, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
	}
	makeRotationFromEuler(e) {
		e && e.isEuler || console.error("THREE.Matrix4: .makeRotationFromEuler() now expects a Euler rotation rather than a Vector3 and order.");
		let t = this.elements, n = e.x, r = e.y, i = e.z, a = Math.cos(n), o = Math.sin(n), s = Math.cos(r), c = Math.sin(r), l = Math.cos(i), u = Math.sin(i);
		if (e.order === "XYZ") {
			let e = a * l, n = a * u, r = o * l, i = o * u;
			t[0] = s * l, t[4] = -s * u, t[8] = c, t[1] = n + r * c, t[5] = e - i * c, t[9] = -o * s, t[2] = i - e * c, t[6] = r + n * c, t[10] = a * s;
		} else if (e.order === "YXZ") {
			let e = s * l, n = s * u, r = c * l, i = c * u;
			t[0] = e + i * o, t[4] = r * o - n, t[8] = a * c, t[1] = a * u, t[5] = a * l, t[9] = -o, t[2] = n * o - r, t[6] = i + e * o, t[10] = a * s;
		} else if (e.order === "ZXY") {
			let e = s * l, n = s * u, r = c * l, i = c * u;
			t[0] = e - i * o, t[4] = -a * u, t[8] = r + n * o, t[1] = n + r * o, t[5] = a * l, t[9] = i - e * o, t[2] = -a * c, t[6] = o, t[10] = a * s;
		} else if (e.order === "ZYX") {
			let e = a * l, n = a * u, r = o * l, i = o * u;
			t[0] = s * l, t[4] = r * c - n, t[8] = e * c + i, t[1] = s * u, t[5] = i * c + e, t[9] = n * c - r, t[2] = -c, t[6] = o * s, t[10] = a * s;
		} else if (e.order === "YZX") {
			let e = a * s, n = a * c, r = o * s, i = o * c;
			t[0] = s * l, t[4] = i - e * u, t[8] = r * u + n, t[1] = u, t[5] = a * l, t[9] = -o * l, t[2] = -c * l, t[6] = n * u + r, t[10] = e - i * u;
		} else if (e.order === "XZY") {
			let e = a * s, n = a * c, r = o * s, i = o * c;
			t[0] = s * l, t[4] = -u, t[8] = c * l, t[1] = e * u + i, t[5] = a * l, t[9] = n * u - r, t[2] = r * u - n, t[6] = o * l, t[10] = i * u + e;
		}
		return t[3] = 0, t[7] = 0, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
	}
	makeRotationFromQuaternion(e) {
		return this.compose(yt, e, bt);
	}
	lookAt(e, t, n) {
		let r = this.elements;
		return Ct.subVectors(e, t), Ct.lengthSq() === 0 && (Ct.z = 1), Ct.normalize(), xt.crossVectors(n, Ct), xt.lengthSq() === 0 && (Math.abs(n.z) === 1 ? Ct.x += 1e-4 : Ct.z += 1e-4, Ct.normalize(), xt.crossVectors(n, Ct)), xt.normalize(), St.crossVectors(Ct, xt), r[0] = xt.x, r[4] = St.x, r[8] = Ct.x, r[1] = xt.y, r[5] = St.y, r[9] = Ct.y, r[2] = xt.z, r[6] = St.z, r[10] = Ct.z, this;
	}
	multiply(e, t) {
		return t === void 0 ? this.multiplyMatrices(this, e) : (console.warn("THREE.Matrix4: .multiply() now only accepts one argument. Use .multiplyMatrices( a, b ) instead."), this.multiplyMatrices(e, t));
	}
	premultiply(e) {
		return this.multiplyMatrices(e, this);
	}
	multiplyMatrices(e, t) {
		let n = e.elements, r = t.elements, i = this.elements, a = n[0], o = n[4], s = n[8], c = n[12], l = n[1], u = n[5], d = n[9], f = n[13], p = n[2], m = n[6], h = n[10], g = n[14], _ = n[3], v = n[7], y = n[11], b = n[15], x = r[0], S = r[4], C = r[8], w = r[12], T = r[1], E = r[5], D = r[9], ee = r[13], te = r[2], ne = r[6], re = r[10], O = r[14], k = r[3], A = r[7], ie = r[11], ae = r[15];
		return i[0] = a * x + o * T + s * te + c * k, i[4] = a * S + o * E + s * ne + c * A, i[8] = a * C + o * D + s * re + c * ie, i[12] = a * w + o * ee + s * O + c * ae, i[1] = l * x + u * T + d * te + f * k, i[5] = l * S + u * E + d * ne + f * A, i[9] = l * C + u * D + d * re + f * ie, i[13] = l * w + u * ee + d * O + f * ae, i[2] = p * x + m * T + h * te + g * k, i[6] = p * S + m * E + h * ne + g * A, i[10] = p * C + m * D + h * re + g * ie, i[14] = p * w + m * ee + h * O + g * ae, i[3] = _ * x + v * T + y * te + b * k, i[7] = _ * S + v * E + y * ne + b * A, i[11] = _ * C + v * D + y * re + b * ie, i[15] = _ * w + v * ee + y * O + b * ae, this;
	}
	multiplyScalar(e) {
		let t = this.elements;
		return t[0] *= e, t[4] *= e, t[8] *= e, t[12] *= e, t[1] *= e, t[5] *= e, t[9] *= e, t[13] *= e, t[2] *= e, t[6] *= e, t[10] *= e, t[14] *= e, t[3] *= e, t[7] *= e, t[11] *= e, t[15] *= e, this;
	}
	determinant() {
		let e = this.elements, t = e[0], n = e[4], r = e[8], i = e[12], a = e[1], o = e[5], s = e[9], c = e[13], l = e[2], u = e[6], d = e[10], f = e[14], p = e[3], m = e[7], h = e[11], g = e[15];
		return p * (+i * s * u - r * c * u - i * o * d + n * c * d + r * o * f - n * s * f) + m * (+t * s * f - t * c * d + i * a * d - r * a * f + r * c * l - i * s * l) + h * (+t * c * u - t * o * f - i * a * u + n * a * f + i * o * l - n * c * l) + g * (-r * o * l - t * s * u + t * o * d + r * a * u - n * a * d + n * s * l);
	}
	transpose() {
		let e = this.elements, t;
		return t = e[1], e[1] = e[4], e[4] = t, t = e[2], e[2] = e[8], e[8] = t, t = e[6], e[6] = e[9], e[9] = t, t = e[3], e[3] = e[12], e[12] = t, t = e[7], e[7] = e[13], e[13] = t, t = e[11], e[11] = e[14], e[14] = t, this;
	}
	setPosition(e, t, n) {
		let r = this.elements;
		return e.isVector3 ? (r[12] = e.x, r[13] = e.y, r[14] = e.z) : (r[12] = e, r[13] = t, r[14] = n), this;
	}
	invert() {
		let e = this.elements, t = e[0], n = e[1], r = e[2], i = e[3], a = e[4], o = e[5], s = e[6], c = e[7], l = e[8], u = e[9], d = e[10], f = e[11], p = e[12], m = e[13], h = e[14], g = e[15], _ = u * h * c - m * d * c + m * s * f - o * h * f - u * s * g + o * d * g, v = p * d * c - l * h * c - p * s * f + a * h * f + l * s * g - a * d * g, y = l * m * c - p * u * c + p * o * f - a * m * f - l * o * g + a * u * g, b = p * u * s - l * m * s - p * o * d + a * m * d + l * o * h - a * u * h, x = t * _ + n * v + r * y + i * b;
		if (x === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
		let S = 1 / x;
		return e[0] = _ * S, e[1] = (m * d * i - u * h * i - m * r * f + n * h * f + u * r * g - n * d * g) * S, e[2] = (o * h * i - m * s * i + m * r * c - n * h * c - o * r * g + n * s * g) * S, e[3] = (u * s * i - o * d * i - u * r * c + n * d * c + o * r * f - n * s * f) * S, e[4] = v * S, e[5] = (l * h * i - p * d * i + p * r * f - t * h * f - l * r * g + t * d * g) * S, e[6] = (p * s * i - a * h * i - p * r * c + t * h * c + a * r * g - t * s * g) * S, e[7] = (a * d * i - l * s * i + l * r * c - t * d * c - a * r * f + t * s * f) * S, e[8] = y * S, e[9] = (p * u * i - l * m * i - p * n * f + t * m * f + l * n * g - t * u * g) * S, e[10] = (a * m * i - p * o * i + p * n * c - t * m * c - a * n * g + t * o * g) * S, e[11] = (l * o * i - a * u * i - l * n * c + t * u * c + a * n * f - t * o * f) * S, e[12] = b * S, e[13] = (l * m * r - p * u * r + p * n * d - t * m * d - l * n * h + t * u * h) * S, e[14] = (p * o * r - a * m * r - p * n * s + t * m * s + a * n * h - t * o * h) * S, e[15] = (a * u * r - l * o * r + l * n * s - t * u * s - a * n * d + t * o * d) * S, this;
	}
	scale(e) {
		let t = this.elements, n = e.x, r = e.y, i = e.z;
		return t[0] *= n, t[4] *= r, t[8] *= i, t[1] *= n, t[5] *= r, t[9] *= i, t[2] *= n, t[6] *= r, t[10] *= i, t[3] *= n, t[7] *= r, t[11] *= i, this;
	}
	getMaxScaleOnAxis() {
		let e = this.elements, t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2], n = e[4] * e[4] + e[5] * e[5] + e[6] * e[6], r = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
		return Math.sqrt(Math.max(t, n, r));
	}
	makeTranslation(e, t, n) {
		return this.set(1, 0, 0, e, 0, 1, 0, t, 0, 0, 1, n, 0, 0, 0, 1), this;
	}
	makeRotationX(e) {
		let t = Math.cos(e), n = Math.sin(e);
		return this.set(1, 0, 0, 0, 0, t, -n, 0, 0, n, t, 0, 0, 0, 0, 1), this;
	}
	makeRotationY(e) {
		let t = Math.cos(e), n = Math.sin(e);
		return this.set(t, 0, n, 0, 0, 1, 0, 0, -n, 0, t, 0, 0, 0, 0, 1), this;
	}
	makeRotationZ(e) {
		let t = Math.cos(e), n = Math.sin(e);
		return this.set(t, -n, 0, 0, n, t, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
	}
	makeRotationAxis(e, t) {
		let n = Math.cos(t), r = Math.sin(t), i = 1 - n, a = e.x, o = e.y, s = e.z, c = i * a, l = i * o;
		return this.set(c * a + n, c * o - r * s, c * s + r * o, 0, c * o + r * s, l * o + n, l * s - r * a, 0, c * s - r * o, l * s + r * a, i * s * s + n, 0, 0, 0, 0, 1), this;
	}
	makeScale(e, t, n) {
		return this.set(e, 0, 0, 0, 0, t, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this;
	}
	makeShear(e, t, n) {
		return this.set(1, t, n, 0, e, 1, n, 0, e, t, 1, 0, 0, 0, 0, 1), this;
	}
	compose(e, t, n) {
		let r = this.elements, i = t._x, a = t._y, o = t._z, s = t._w, c = i + i, l = a + a, u = o + o, d = i * c, f = i * l, p = i * u, m = a * l, h = a * u, g = o * u, _ = s * c, v = s * l, y = s * u, b = n.x, x = n.y, S = n.z;
		return r[0] = (1 - (m + g)) * b, r[1] = (f + y) * b, r[2] = (p - v) * b, r[3] = 0, r[4] = (f - y) * x, r[5] = (1 - (d + g)) * x, r[6] = (h + _) * x, r[7] = 0, r[8] = (p + v) * S, r[9] = (h - _) * S, r[10] = (1 - (d + m)) * S, r[11] = 0, r[12] = e.x, r[13] = e.y, r[14] = e.z, r[15] = 1, this;
	}
	decompose(e, t, n) {
		let r = this.elements, i = _t.set(r[0], r[1], r[2]).length(), a = _t.set(r[4], r[5], r[6]).length(), o = _t.set(r[8], r[9], r[10]).length();
		this.determinant() < 0 && (i = -i), e.x = r[12], e.y = r[13], e.z = r[14], vt.copy(this);
		let s = 1 / i, c = 1 / a, l = 1 / o;
		return vt.elements[0] *= s, vt.elements[1] *= s, vt.elements[2] *= s, vt.elements[4] *= c, vt.elements[5] *= c, vt.elements[6] *= c, vt.elements[8] *= l, vt.elements[9] *= l, vt.elements[10] *= l, t.setFromRotationMatrix(vt), n.x = i, n.y = a, n.z = o, this;
	}
	makePerspective(e, t, n, r, i, a) {
		a === void 0 && console.warn("THREE.Matrix4: .makePerspective() has been redefined and has a new signature. Please check the docs.");
		let o = this.elements, s = 2 * i / (t - e), c = 2 * i / (n - r), l = (t + e) / (t - e), u = (n + r) / (n - r), d = -(a + i) / (a - i), f = -2 * a * i / (a - i);
		return o[0] = s, o[4] = 0, o[8] = l, o[12] = 0, o[1] = 0, o[5] = c, o[9] = u, o[13] = 0, o[2] = 0, o[6] = 0, o[10] = d, o[14] = f, o[3] = 0, o[7] = 0, o[11] = -1, o[15] = 0, this;
	}
	makeOrthographic(e, t, n, r, i, a) {
		let o = this.elements, s = 1 / (t - e), c = 1 / (n - r), l = 1 / (a - i), u = (t + e) * s, d = (n + r) * c, f = (a + i) * l;
		return o[0] = 2 * s, o[4] = 0, o[8] = 0, o[12] = -u, o[1] = 0, o[5] = 2 * c, o[9] = 0, o[13] = -d, o[2] = 0, o[6] = 0, o[10] = -2 * l, o[14] = -f, o[3] = 0, o[7] = 0, o[11] = 0, o[15] = 1, this;
	}
	equals(e) {
		let t = this.elements, n = e.elements;
		for (let e = 0; e < 16; e++) if (t[e] !== n[e]) return !1;
		return !0;
	}
	fromArray(e, t = 0) {
		for (let n = 0; n < 16; n++) this.elements[n] = e[n + t];
		return this;
	}
	toArray(e = [], t = 0) {
		let n = this.elements;
		return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e[t + 9] = n[9], e[t + 10] = n[10], e[t + 11] = n[11], e[t + 12] = n[12], e[t + 13] = n[13], e[t + 14] = n[14], e[t + 15] = n[15], e;
	}
};
V.prototype.isMatrix4 = !0;
var _t = /*@__PURE__*/ new B(), vt = /*@__PURE__*/ new V(), yt = /*@__PURE__*/ new B(0, 0, 0), bt = /*@__PURE__*/ new B(1, 1, 1), xt = /*@__PURE__*/ new B(), St = /*@__PURE__*/ new B(), Ct = /*@__PURE__*/ new B(), wt = /*@__PURE__*/ new V(), Tt = /*@__PURE__*/ new Be(), Et = class e {
	constructor(t = 0, n = 0, r = 0, i = e.DefaultOrder) {
		this._x = t, this._y = n, this._z = r, this._order = i;
	}
	get x() {
		return this._x;
	}
	set x(e) {
		this._x = e, this._onChangeCallback();
	}
	get y() {
		return this._y;
	}
	set y(e) {
		this._y = e, this._onChangeCallback();
	}
	get z() {
		return this._z;
	}
	set z(e) {
		this._z = e, this._onChangeCallback();
	}
	get order() {
		return this._order;
	}
	set order(e) {
		this._order = e, this._onChangeCallback();
	}
	set(e, t, n, r) {
		return this._x = e, this._y = t, this._z = n, this._order = r || this._order, this._onChangeCallback(), this;
	}
	clone() {
		return new this.constructor(this._x, this._y, this._z, this._order);
	}
	copy(e) {
		return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this;
	}
	setFromRotationMatrix(e, t, n) {
		let r = e.elements, i = r[0], a = r[4], o = r[8], s = r[1], c = r[5], l = r[9], u = r[2], d = r[6], f = r[10];
		switch (t ||= this._order) {
			case "XYZ":
				this._y = Math.asin(Ee(o, -1, 1)), Math.abs(o) < .9999999 ? (this._x = Math.atan2(-l, f), this._z = Math.atan2(-a, i)) : (this._x = Math.atan2(d, c), this._z = 0);
				break;
			case "YXZ":
				this._x = Math.asin(-Ee(l, -1, 1)), Math.abs(l) < .9999999 ? (this._y = Math.atan2(o, f), this._z = Math.atan2(s, c)) : (this._y = Math.atan2(-u, i), this._z = 0);
				break;
			case "ZXY":
				this._x = Math.asin(Ee(d, -1, 1)), Math.abs(d) < .9999999 ? (this._y = Math.atan2(-u, f), this._z = Math.atan2(-a, c)) : (this._y = 0, this._z = Math.atan2(s, i));
				break;
			case "ZYX":
				this._y = Math.asin(-Ee(u, -1, 1)), Math.abs(u) < .9999999 ? (this._x = Math.atan2(d, f), this._z = Math.atan2(s, i)) : (this._x = 0, this._z = Math.atan2(-a, c));
				break;
			case "YZX":
				this._z = Math.asin(Ee(s, -1, 1)), Math.abs(s) < .9999999 ? (this._x = Math.atan2(-l, c), this._y = Math.atan2(-u, i)) : (this._x = 0, this._y = Math.atan2(o, f));
				break;
			case "XZY":
				this._z = Math.asin(-Ee(a, -1, 1)), Math.abs(a) < .9999999 ? (this._x = Math.atan2(d, c), this._y = Math.atan2(o, i)) : (this._x = Math.atan2(-l, f), this._y = 0);
				break;
			default: console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + t);
		}
		return this._order = t, n !== !1 && this._onChangeCallback(), this;
	}
	setFromQuaternion(e, t, n) {
		return wt.makeRotationFromQuaternion(e), this.setFromRotationMatrix(wt, t, n);
	}
	setFromVector3(e, t) {
		return this.set(e.x, e.y, e.z, t || this._order);
	}
	reorder(e) {
		return Tt.setFromEuler(this), this.setFromQuaternion(Tt, e);
	}
	equals(e) {
		return e._x === this._x && e._y === this._y && e._z === this._z && e._order === this._order;
	}
	fromArray(e) {
		return this._x = e[0], this._y = e[1], this._z = e[2], e[3] !== void 0 && (this._order = e[3]), this._onChangeCallback(), this;
	}
	toArray(e = [], t = 0) {
		return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._order, e;
	}
	toVector3(e) {
		return e ? e.set(this._x, this._y, this._z) : new B(this._x, this._y, this._z);
	}
	_onChange(e) {
		return this._onChangeCallback = e, this;
	}
	_onChangeCallback() {}
};
Et.prototype.isEuler = !0, Et.DefaultOrder = "XYZ", Et.RotationOrders = [
	"XYZ",
	"YZX",
	"ZXY",
	"XZY",
	"YXZ",
	"ZYX"
];
var Dt = class {
	constructor() {
		this.mask = 1;
	}
	set(e) {
		this.mask = 1 << e;
	}
	enable(e) {
		this.mask |= 1 << e;
	}
	enableAll() {
		this.mask = -1;
	}
	toggle(e) {
		this.mask ^= 1 << e;
	}
	disable(e) {
		this.mask &= ~(1 << e);
	}
	disableAll() {
		this.mask = 0;
	}
	test(e) {
		return (this.mask & e.mask) !== 0;
	}
}, Ot = 0, kt = new B(), At = new Be(), jt = new V(), Mt = new B(), Nt = new B(), Pt = new B(), Ft = new Be(), It = new B(1, 0, 0), Lt = new B(0, 1, 0), Rt = new B(0, 0, 1), zt = { type: "added" }, H = { type: "removed" }, U = class e extends Se {
	constructor() {
		super(), Object.defineProperty(this, "id", { value: Ot++ }), this.uuid = Te(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = e.DefaultUp.clone();
		let t = new B(), n = new Et(), r = new Be(), i = new B(1, 1, 1);
		function a() {
			r.setFromEuler(n, !1);
		}
		function o() {
			n.setFromQuaternion(r, void 0, !1);
		}
		n._onChange(a), r._onChange(o), Object.defineProperties(this, {
			position: {
				configurable: !0,
				enumerable: !0,
				value: t
			},
			rotation: {
				configurable: !0,
				enumerable: !0,
				value: n
			},
			quaternion: {
				configurable: !0,
				enumerable: !0,
				value: r
			},
			scale: {
				configurable: !0,
				enumerable: !0,
				value: i
			},
			modelViewMatrix: { value: new V() },
			normalMatrix: { value: new Me() }
		}), this.matrix = new V(), this.matrixWorld = new V(), this.matrixAutoUpdate = e.DefaultMatrixAutoUpdate, this.matrixWorldNeedsUpdate = !1, this.layers = new Dt(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.userData = {};
	}
	onBeforeRender() {}
	onAfterRender() {}
	applyMatrix4(e) {
		this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(e), this.matrix.decompose(this.position, this.quaternion, this.scale);
	}
	applyQuaternion(e) {
		return this.quaternion.premultiply(e), this;
	}
	setRotationFromAxisAngle(e, t) {
		this.quaternion.setFromAxisAngle(e, t);
	}
	setRotationFromEuler(e) {
		this.quaternion.setFromEuler(e, !0);
	}
	setRotationFromMatrix(e) {
		this.quaternion.setFromRotationMatrix(e);
	}
	setRotationFromQuaternion(e) {
		this.quaternion.copy(e);
	}
	rotateOnAxis(e, t) {
		return At.setFromAxisAngle(e, t), this.quaternion.multiply(At), this;
	}
	rotateOnWorldAxis(e, t) {
		return At.setFromAxisAngle(e, t), this.quaternion.premultiply(At), this;
	}
	rotateX(e) {
		return this.rotateOnAxis(It, e);
	}
	rotateY(e) {
		return this.rotateOnAxis(Lt, e);
	}
	rotateZ(e) {
		return this.rotateOnAxis(Rt, e);
	}
	translateOnAxis(e, t) {
		return kt.copy(e).applyQuaternion(this.quaternion), this.position.add(kt.multiplyScalar(t)), this;
	}
	translateX(e) {
		return this.translateOnAxis(It, e);
	}
	translateY(e) {
		return this.translateOnAxis(Lt, e);
	}
	translateZ(e) {
		return this.translateOnAxis(Rt, e);
	}
	localToWorld(e) {
		return e.applyMatrix4(this.matrixWorld);
	}
	worldToLocal(e) {
		return e.applyMatrix4(jt.copy(this.matrixWorld).invert());
	}
	lookAt(e, t, n) {
		e.isVector3 ? Mt.copy(e) : Mt.set(e, t, n);
		let r = this.parent;
		this.updateWorldMatrix(!0, !1), Nt.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? jt.lookAt(Nt, Mt, this.up) : jt.lookAt(Mt, Nt, this.up), this.quaternion.setFromRotationMatrix(jt), r && (jt.extractRotation(r.matrixWorld), At.setFromRotationMatrix(jt), this.quaternion.premultiply(At.invert()));
	}
	add(e) {
		if (arguments.length > 1) {
			for (let e = 0; e < arguments.length; e++) this.add(arguments[e]);
			return this;
		}
		return e === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", e), this) : (e && e.isObject3D ? (e.parent !== null && e.parent.remove(e), e.parent = this, this.children.push(e), e.dispatchEvent(zt)) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", e), this);
	}
	remove(e) {
		if (arguments.length > 1) {
			for (let e = 0; e < arguments.length; e++) this.remove(arguments[e]);
			return this;
		}
		let t = this.children.indexOf(e);
		return t !== -1 && (e.parent = null, this.children.splice(t, 1), e.dispatchEvent(H)), this;
	}
	clear() {
		for (let e = 0; e < this.children.length; e++) {
			let t = this.children[e];
			t.parent = null, t.dispatchEvent(H);
		}
		return this.children.length = 0, this;
	}
	attach(e) {
		return this.updateWorldMatrix(!0, !1), jt.copy(this.matrixWorld).invert(), e.parent !== null && (e.parent.updateWorldMatrix(!0, !1), jt.multiply(e.parent.matrixWorld)), e.applyMatrix4(jt), this.add(e), e.updateWorldMatrix(!1, !0), this;
	}
	getObjectById(e) {
		return this.getObjectByProperty("id", e);
	}
	getObjectByName(e) {
		return this.getObjectByProperty("name", e);
	}
	getObjectByProperty(e, t) {
		if (this[e] === t) return this;
		for (let n = 0, r = this.children.length; n < r; n++) {
			let r = this.children[n].getObjectByProperty(e, t);
			if (r !== void 0) return r;
		}
	}
	getWorldPosition(e) {
		return e === void 0 && (console.warn("THREE.Object3D: .getWorldPosition() target is now required"), e = new B()), this.updateWorldMatrix(!0, !1), e.setFromMatrixPosition(this.matrixWorld);
	}
	getWorldQuaternion(e) {
		return e === void 0 && (console.warn("THREE.Object3D: .getWorldQuaternion() target is now required"), e = new Be()), this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Nt, e, Pt), e;
	}
	getWorldScale(e) {
		return e === void 0 && (console.warn("THREE.Object3D: .getWorldScale() target is now required"), e = new B()), this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Nt, Ft, e), e;
	}
	getWorldDirection(e) {
		e === void 0 && (console.warn("THREE.Object3D: .getWorldDirection() target is now required"), e = new B()), this.updateWorldMatrix(!0, !1);
		let t = this.matrixWorld.elements;
		return e.set(t[8], t[9], t[10]).normalize();
	}
	raycast() {}
	traverse(e) {
		e(this);
		let t = this.children;
		for (let n = 0, r = t.length; n < r; n++) t[n].traverse(e);
	}
	traverseVisible(e) {
		if (this.visible === !1) return;
		e(this);
		let t = this.children;
		for (let n = 0, r = t.length; n < r; n++) t[n].traverseVisible(e);
	}
	traverseAncestors(e) {
		let t = this.parent;
		t !== null && (e(t), t.traverseAncestors(e));
	}
	updateMatrix() {
		this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = !0;
	}
	updateMatrixWorld(e) {
		this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || e) && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix), this.matrixWorldNeedsUpdate = !1, e = !0);
		let t = this.children;
		for (let n = 0, r = t.length; n < r; n++) t[n].updateMatrixWorld(e);
	}
	updateWorldMatrix(e, t) {
		let n = this.parent;
		if (e === !0 && n !== null && n.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix), t === !0) {
			let e = this.children;
			for (let t = 0, n = e.length; t < n; t++) e[t].updateWorldMatrix(!1, !0);
		}
	}
	toJSON(e) {
		let t = e === void 0 || typeof e == "string", n = {};
		t && (e = {
			geometries: {},
			materials: {},
			textures: {},
			images: {},
			shapes: {},
			skeletons: {},
			animations: {}
		}, n.metadata = {
			version: 4.5,
			type: "Object",
			generator: "Object3D.toJSON"
		});
		let r = {};
		r.uuid = this.uuid, r.type = this.type, this.name !== "" && (r.name = this.name), this.castShadow === !0 && (r.castShadow = !0), this.receiveShadow === !0 && (r.receiveShadow = !0), this.visible === !1 && (r.visible = !1), this.frustumCulled === !1 && (r.frustumCulled = !1), this.renderOrder !== 0 && (r.renderOrder = this.renderOrder), JSON.stringify(this.userData) !== "{}" && (r.userData = this.userData), r.layers = this.layers.mask, r.matrix = this.matrix.toArray(), this.matrixAutoUpdate === !1 && (r.matrixAutoUpdate = !1), this.isInstancedMesh && (r.type = "InstancedMesh", r.count = this.count, r.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (r.instanceColor = this.instanceColor.toJSON()));
		function i(t, n) {
			return t[n.uuid] === void 0 && (t[n.uuid] = n.toJSON(e)), n.uuid;
		}
		if (this.isMesh || this.isLine || this.isPoints) {
			r.geometry = i(e.geometries, this.geometry);
			let t = this.geometry.parameters;
			if (t !== void 0 && t.shapes !== void 0) {
				let n = t.shapes;
				if (Array.isArray(n)) for (let t = 0, r = n.length; t < r; t++) {
					let r = n[t];
					i(e.shapes, r);
				}
				else i(e.shapes, n);
			}
		}
		if (this.isSkinnedMesh && (r.bindMode = this.bindMode, r.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (i(e.skeletons, this.skeleton), r.skeleton = this.skeleton.uuid)), this.material !== void 0) {
			if (Array.isArray(this.material)) {
				let t = [];
				for (let n = 0, r = this.material.length; n < r; n++) t.push(i(e.materials, this.material[n]));
				r.material = t;
			} else r.material = i(e.materials, this.material);
		}
		if (this.children.length > 0) {
			r.children = [];
			for (let t = 0; t < this.children.length; t++) r.children.push(this.children[t].toJSON(e).object);
		}
		if (this.animations.length > 0) {
			r.animations = [];
			for (let t = 0; t < this.animations.length; t++) {
				let n = this.animations[t];
				r.animations.push(i(e.animations, n));
			}
		}
		if (t) {
			let t = a(e.geometries), r = a(e.materials), i = a(e.textures), o = a(e.images), s = a(e.shapes), c = a(e.skeletons), l = a(e.animations);
			t.length > 0 && (n.geometries = t), r.length > 0 && (n.materials = r), i.length > 0 && (n.textures = i), o.length > 0 && (n.images = o), s.length > 0 && (n.shapes = s), c.length > 0 && (n.skeletons = c), l.length > 0 && (n.animations = l);
		}
		return n.object = r, n;
		function a(e) {
			let t = [];
			for (let n in e) {
				let r = e[n];
				delete r.metadata, t.push(r);
			}
			return t;
		}
	}
	clone(e) {
		return new this.constructor().copy(this, e);
	}
	copy(e, t = !0) {
		if (this.name = e.name, this.up.copy(e.up), this.position.copy(e.position), this.rotation.order = e.rotation.order, this.quaternion.copy(e.quaternion), this.scale.copy(e.scale), this.matrix.copy(e.matrix), this.matrixWorld.copy(e.matrixWorld), this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate, this.layers.mask = e.layers.mask, this.visible = e.visible, this.castShadow = e.castShadow, this.receiveShadow = e.receiveShadow, this.frustumCulled = e.frustumCulled, this.renderOrder = e.renderOrder, this.userData = JSON.parse(JSON.stringify(e.userData)), t === !0) for (let t = 0; t < e.children.length; t++) {
			let n = e.children[t];
			this.add(n.clone());
		}
		return this;
	}
};
U.DefaultUp = new B(0, 1, 0), U.DefaultMatrixAutoUpdate = !0, U.prototype.isObject3D = !0;
var Bt = /*@__PURE__*/ new B(), Vt = /*@__PURE__*/ new B(), Ht = /*@__PURE__*/ new Me(), Ut = class {
	constructor(e = new B(1, 0, 0), t = 0) {
		this.normal = e, this.constant = t;
	}
	set(e, t) {
		return this.normal.copy(e), this.constant = t, this;
	}
	setComponents(e, t, n, r) {
		return this.normal.set(e, t, n), this.constant = r, this;
	}
	setFromNormalAndCoplanarPoint(e, t) {
		return this.normal.copy(e), this.constant = -t.dot(this.normal), this;
	}
	setFromCoplanarPoints(e, t, n) {
		let r = Bt.subVectors(n, t).cross(Vt.subVectors(e, t)).normalize();
		return this.setFromNormalAndCoplanarPoint(r, e), this;
	}
	copy(e) {
		return this.normal.copy(e.normal), this.constant = e.constant, this;
	}
	normalize() {
		let e = 1 / this.normal.length();
		return this.normal.multiplyScalar(e), this.constant *= e, this;
	}
	negate() {
		return this.constant *= -1, this.normal.negate(), this;
	}
	distanceToPoint(e) {
		return this.normal.dot(e) + this.constant;
	}
	distanceToSphere(e) {
		return this.distanceToPoint(e.center) - e.radius;
	}
	projectPoint(e, t) {
		return t === void 0 && (console.warn("THREE.Plane: .projectPoint() target is now required"), t = new B()), t.copy(this.normal).multiplyScalar(-this.distanceToPoint(e)).add(e);
	}
	intersectLine(e, t) {
		t === void 0 && (console.warn("THREE.Plane: .intersectLine() target is now required"), t = new B());
		let n = e.delta(Bt), r = this.normal.dot(n);
		if (r === 0) return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
		let i = -(e.start.dot(this.normal) + this.constant) / r;
		return i < 0 || i > 1 ? null : t.copy(n).multiplyScalar(i).add(e.start);
	}
	intersectsLine(e) {
		let t = this.distanceToPoint(e.start), n = this.distanceToPoint(e.end);
		return t < 0 && n > 0 || n < 0 && t > 0;
	}
	intersectsBox(e) {
		return e.intersectsPlane(this);
	}
	intersectsSphere(e) {
		return e.intersectsPlane(this);
	}
	coplanarPoint(e) {
		return e === void 0 && (console.warn("THREE.Plane: .coplanarPoint() target is now required"), e = new B()), e.copy(this.normal).multiplyScalar(-this.constant);
	}
	applyMatrix4(e, t) {
		let n = t || Ht.getNormalMatrix(e), r = this.coplanarPoint(Bt).applyMatrix4(e), i = this.normal.applyMatrix3(n).normalize();
		return this.constant = -r.dot(i), this;
	}
	translate(e) {
		return this.constant -= e.dot(this.normal), this;
	}
	equals(e) {
		return e.normal.equals(this.normal) && e.constant === this.constant;
	}
	clone() {
		return new this.constructor().copy(this);
	}
};
Ut.prototype.isPlane = !0;
var Wt = /*@__PURE__*/ new B(), Gt = /*@__PURE__*/ new B(), Kt = /*@__PURE__*/ new B(), qt = /*@__PURE__*/ new B(), Jt = /*@__PURE__*/ new B(), Yt = /*@__PURE__*/ new B(), Xt = /*@__PURE__*/ new B(), Zt = /*@__PURE__*/ new B(), Qt = /*@__PURE__*/ new B(), $t = /*@__PURE__*/ new B(), en = class e {
	constructor(e = new B(), t = new B(), n = new B()) {
		this.a = e, this.b = t, this.c = n;
	}
	static getNormal(e, t, n, r) {
		r === void 0 && (console.warn("THREE.Triangle: .getNormal() target is now required"), r = new B()), r.subVectors(n, t), Wt.subVectors(e, t), r.cross(Wt);
		let i = r.lengthSq();
		return i > 0 ? r.multiplyScalar(1 / Math.sqrt(i)) : r.set(0, 0, 0);
	}
	static getBarycoord(e, t, n, r, i) {
		Wt.subVectors(r, t), Gt.subVectors(n, t), Kt.subVectors(e, t);
		let a = Wt.dot(Wt), o = Wt.dot(Gt), s = Wt.dot(Kt), c = Gt.dot(Gt), l = Gt.dot(Kt), u = a * c - o * o;
		if (i === void 0 && (console.warn("THREE.Triangle: .getBarycoord() target is now required"), i = new B()), u === 0) return i.set(-2, -1, -1);
		let d = 1 / u, f = (c * s - o * l) * d, p = (a * l - o * s) * d;
		return i.set(1 - f - p, p, f);
	}
	static containsPoint(e, t, n, r) {
		return this.getBarycoord(e, t, n, r, qt), qt.x >= 0 && qt.y >= 0 && qt.x + qt.y <= 1;
	}
	static getUV(e, t, n, r, i, a, o, s) {
		return this.getBarycoord(e, t, n, r, qt), s.set(0, 0), s.addScaledVector(i, qt.x), s.addScaledVector(a, qt.y), s.addScaledVector(o, qt.z), s;
	}
	static isFrontFacing(e, t, n, r) {
		return Wt.subVectors(n, t), Gt.subVectors(e, t), Wt.cross(Gt).dot(r) < 0;
	}
	set(e, t, n) {
		return this.a.copy(e), this.b.copy(t), this.c.copy(n), this;
	}
	setFromPointsAndIndices(e, t, n, r) {
		return this.a.copy(e[t]), this.b.copy(e[n]), this.c.copy(e[r]), this;
	}
	clone() {
		return new this.constructor().copy(this);
	}
	copy(e) {
		return this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this;
	}
	getArea() {
		return Wt.subVectors(this.c, this.b), Gt.subVectors(this.a, this.b), Wt.cross(Gt).length() * .5;
	}
	getMidpoint(e) {
		return e === void 0 && (console.warn("THREE.Triangle: .getMidpoint() target is now required"), e = new B()), e.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
	}
	getNormal(t) {
		return e.getNormal(this.a, this.b, this.c, t);
	}
	getPlane(e) {
		return e === void 0 && (console.warn("THREE.Triangle: .getPlane() target is now required"), e = new Ut()), e.setFromCoplanarPoints(this.a, this.b, this.c);
	}
	getBarycoord(t, n) {
		return e.getBarycoord(t, this.a, this.b, this.c, n);
	}
	getUV(t, n, r, i, a) {
		return e.getUV(t, this.a, this.b, this.c, n, r, i, a);
	}
	containsPoint(t) {
		return e.containsPoint(t, this.a, this.b, this.c);
	}
	isFrontFacing(t) {
		return e.isFrontFacing(this.a, this.b, this.c, t);
	}
	intersectsBox(e) {
		return e.intersectsTriangle(this);
	}
	closestPointToPoint(e, t) {
		t === void 0 && (console.warn("THREE.Triangle: .closestPointToPoint() target is now required"), t = new B());
		let n = this.a, r = this.b, i = this.c, a, o;
		Jt.subVectors(r, n), Yt.subVectors(i, n), Zt.subVectors(e, n);
		let s = Jt.dot(Zt), c = Yt.dot(Zt);
		if (s <= 0 && c <= 0) return t.copy(n);
		Qt.subVectors(e, r);
		let l = Jt.dot(Qt), u = Yt.dot(Qt);
		if (l >= 0 && u <= l) return t.copy(r);
		let d = s * u - l * c;
		if (d <= 0 && s >= 0 && l <= 0) return a = s / (s - l), t.copy(n).addScaledVector(Jt, a);
		$t.subVectors(e, i);
		let f = Jt.dot($t), p = Yt.dot($t);
		if (p >= 0 && f <= p) return t.copy(i);
		let m = f * c - s * p;
		if (m <= 0 && c >= 0 && p <= 0) return o = c / (c - p), t.copy(n).addScaledVector(Yt, o);
		let h = l * p - f * u;
		if (h <= 0 && u - l >= 0 && f - p >= 0) return Xt.subVectors(i, r), o = (u - l) / (u - l + (f - p)), t.copy(r).addScaledVector(Xt, o);
		let g = 1 / (h + m + d);
		return a = m * g, o = d * g, t.copy(n).addScaledVector(Jt, a).addScaledVector(Yt, o);
	}
	equals(e) {
		return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
	}
}, tn = 0;
function nn() {
	Object.defineProperty(this, "id", { value: tn++ }), this.uuid = Te(), this.name = "", this.type = "Material", this.fog = !0, this.blending = 1, this.side = 0, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.blendSrc = 204, this.blendDst = 205, this.blendEquation = 100, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.depthFunc = 3, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = 519, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = ye, this.stencilZFail = ye, this.stencilZPass = ye, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaTest = 0, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0;
}
nn.prototype = Object.assign(Object.create(Se.prototype), {
	constructor: nn,
	isMaterial: !0,
	onBuild: function() {},
	onBeforeCompile: function() {},
	customProgramCacheKey: function() {
		return this.onBeforeCompile.toString();
	},
	setValues: function(e) {
		if (e !== void 0) for (let t in e) {
			let n = e[t];
			if (n === void 0) {
				console.warn("THREE.Material: '" + t + "' parameter is undefined.");
				continue;
			}
			if (t === "shading") {
				console.warn("THREE." + this.type + ": .shading has been removed. Use the boolean .flatShading instead."), this.flatShading = n === 1;
				continue;
			}
			let r = this[t];
			r === void 0 ? console.warn("THREE." + this.type + ": '" + t + "' is not a property of this material.") : r && r.isColor ? r.set(n) : r && r.isVector3 && n && n.isVector3 ? r.copy(n) : this[t] = n;
		}
	},
	toJSON: function(e) {
		let t = e === void 0 || typeof e == "string";
		t && (e = {
			textures: {},
			images: {}
		});
		let n = { metadata: {
			version: 4.5,
			type: "Material",
			generator: "Material.toJSON"
		} };
		n.uuid = this.uuid, n.type = this.type, this.name !== "" && (n.name = this.name), this.color && this.color.isColor && (n.color = this.color.getHex()), this.roughness !== void 0 && (n.roughness = this.roughness), this.metalness !== void 0 && (n.metalness = this.metalness), this.sheen && this.sheen.isColor && (n.sheen = this.sheen.getHex()), this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()), this.emissiveIntensity && this.emissiveIntensity !== 1 && (n.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (n.specular = this.specular.getHex()), this.shininess !== void 0 && (n.shininess = this.shininess), this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (n.clearcoatMap = this.clearcoatMap.toJSON(e).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid, n.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.map && this.map.isTexture && (n.map = this.map.toJSON(e).uuid), this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(e).uuid), this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(e).uuid), this.lightMap && this.lightMap.isTexture && (n.lightMap = this.lightMap.toJSON(e).uuid, n.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (n.aoMap = this.aoMap.toJSON(e).uuid, n.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (n.bumpMap = this.bumpMap.toJSON(e).uuid, n.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (n.normalMap = this.normalMap.toJSON(e).uuid, n.normalMapType = this.normalMapType, n.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (n.displacementMap = this.displacementMap.toJSON(e).uuid, n.displacementScale = this.displacementScale, n.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (n.roughnessMap = this.roughnessMap.toJSON(e).uuid), this.metalnessMap && this.metalnessMap.isTexture && (n.metalnessMap = this.metalnessMap.toJSON(e).uuid), this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(e).uuid), this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(e).uuid), this.envMap && this.envMap.isTexture && (n.envMap = this.envMap.toJSON(e).uuid, this.combine !== void 0 && (n.combine = this.combine)), this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(e).uuid), this.size !== void 0 && (n.size = this.size), this.shadowSide !== null && (n.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation), this.blending !== 1 && (n.blending = this.blending), this.side !== 0 && (n.side = this.side), this.vertexColors && (n.vertexColors = !0), this.opacity < 1 && (n.opacity = this.opacity), this.transparent === !0 && (n.transparent = this.transparent), n.depthFunc = this.depthFunc, n.depthTest = this.depthTest, n.depthWrite = this.depthWrite, n.colorWrite = this.colorWrite, n.stencilWrite = this.stencilWrite, n.stencilWriteMask = this.stencilWriteMask, n.stencilFunc = this.stencilFunc, n.stencilRef = this.stencilRef, n.stencilFuncMask = this.stencilFuncMask, n.stencilFail = this.stencilFail, n.stencilZFail = this.stencilZFail, n.stencilZPass = this.stencilZPass, this.rotation && this.rotation !== 0 && (n.rotation = this.rotation), this.polygonOffset === !0 && (n.polygonOffset = !0), this.polygonOffsetFactor !== 0 && (n.polygonOffsetFactor = this.polygonOffsetFactor), this.polygonOffsetUnits !== 0 && (n.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth && this.linewidth !== 1 && (n.linewidth = this.linewidth), this.dashSize !== void 0 && (n.dashSize = this.dashSize), this.gapSize !== void 0 && (n.gapSize = this.gapSize), this.scale !== void 0 && (n.scale = this.scale), this.dithering === !0 && (n.dithering = !0), this.alphaTest > 0 && (n.alphaTest = this.alphaTest), this.alphaToCoverage === !0 && (n.alphaToCoverage = this.alphaToCoverage), this.premultipliedAlpha === !0 && (n.premultipliedAlpha = this.premultipliedAlpha), this.wireframe === !0 && (n.wireframe = this.wireframe), this.wireframeLinewidth > 1 && (n.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (n.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== "round" && (n.wireframeLinejoin = this.wireframeLinejoin), this.morphTargets === !0 && (n.morphTargets = !0), this.morphNormals === !0 && (n.morphNormals = !0), this.skinning === !0 && (n.skinning = !0), this.flatShading === !0 && (n.flatShading = this.flatShading), this.visible === !1 && (n.visible = !1), this.toneMapped === !1 && (n.toneMapped = !1), JSON.stringify(this.userData) !== "{}" && (n.userData = this.userData);
		function r(e) {
			let t = [];
			for (let n in e) {
				let r = e[n];
				delete r.metadata, t.push(r);
			}
			return t;
		}
		if (t) {
			let t = r(e.textures), i = r(e.images);
			t.length > 0 && (n.textures = t), i.length > 0 && (n.images = i);
		}
		return n;
	},
	clone: function() {
		return new this.constructor().copy(this);
	},
	copy: function(e) {
		this.name = e.name, this.fog = e.fog, this.blending = e.blending, this.side = e.side, this.vertexColors = e.vertexColors, this.opacity = e.opacity, this.transparent = e.transparent, this.blendSrc = e.blendSrc, this.blendDst = e.blendDst, this.blendEquation = e.blendEquation, this.blendSrcAlpha = e.blendSrcAlpha, this.blendDstAlpha = e.blendDstAlpha, this.blendEquationAlpha = e.blendEquationAlpha, this.depthFunc = e.depthFunc, this.depthTest = e.depthTest, this.depthWrite = e.depthWrite, this.stencilWriteMask = e.stencilWriteMask, this.stencilFunc = e.stencilFunc, this.stencilRef = e.stencilRef, this.stencilFuncMask = e.stencilFuncMask, this.stencilFail = e.stencilFail, this.stencilZFail = e.stencilZFail, this.stencilZPass = e.stencilZPass, this.stencilWrite = e.stencilWrite;
		let t = e.clippingPlanes, n = null;
		if (t !== null) {
			let e = t.length;
			n = Array(e);
			for (let r = 0; r !== e; ++r) n[r] = t[r].clone();
		}
		return this.clippingPlanes = n, this.clipIntersection = e.clipIntersection, this.clipShadows = e.clipShadows, this.shadowSide = e.shadowSide, this.colorWrite = e.colorWrite, this.precision = e.precision, this.polygonOffset = e.polygonOffset, this.polygonOffsetFactor = e.polygonOffsetFactor, this.polygonOffsetUnits = e.polygonOffsetUnits, this.dithering = e.dithering, this.alphaTest = e.alphaTest, this.alphaToCoverage = e.alphaToCoverage, this.premultipliedAlpha = e.premultipliedAlpha, this.visible = e.visible, this.toneMapped = e.toneMapped, this.userData = JSON.parse(JSON.stringify(e.userData)), this;
	},
	dispose: function() {
		this.dispatchEvent({ type: "dispose" });
	}
}), Object.defineProperty(nn.prototype, "needsUpdate", { set: function(e) {
	e === !0 && this.version++;
} });
var rn = {
	aliceblue: 0xf0f8ff,
	antiquewhite: 0xfaebd7,
	aqua: 65535,
	aquamarine: 8388564,
	azure: 0xf0ffff,
	beige: 0xf5f5dc,
	bisque: 0xffe4c4,
	black: 0,
	blanchedalmond: 0xffebcd,
	blue: 255,
	blueviolet: 9055202,
	brown: 0xa52a2a,
	burlywood: 0xdeb887,
	cadetblue: 6266528,
	chartreuse: 8388352,
	chocolate: 0xd2691e,
	coral: 0xff7f50,
	cornflowerblue: 6591981,
	cornsilk: 0xfff8dc,
	crimson: 0xdc143c,
	cyan: 65535,
	darkblue: 139,
	darkcyan: 35723,
	darkgoldenrod: 0xb8860b,
	darkgray: 0xa9a9a9,
	darkgreen: 25600,
	darkgrey: 0xa9a9a9,
	darkkhaki: 0xbdb76b,
	darkmagenta: 9109643,
	darkolivegreen: 5597999,
	darkorange: 0xff8c00,
	darkorchid: 0x9932cc,
	darkred: 9109504,
	darksalmon: 0xe9967a,
	darkseagreen: 9419919,
	darkslateblue: 4734347,
	darkslategray: 3100495,
	darkslategrey: 3100495,
	darkturquoise: 52945,
	darkviolet: 9699539,
	deeppink: 0xff1493,
	deepskyblue: 49151,
	dimgray: 6908265,
	dimgrey: 6908265,
	dodgerblue: 2003199,
	firebrick: 0xb22222,
	floralwhite: 0xfffaf0,
	forestgreen: 2263842,
	fuchsia: 0xff00ff,
	gainsboro: 0xdcdcdc,
	ghostwhite: 0xf8f8ff,
	gold: 0xffd700,
	goldenrod: 0xdaa520,
	gray: 8421504,
	green: 32768,
	greenyellow: 0xadff2f,
	grey: 8421504,
	honeydew: 0xf0fff0,
	hotpink: 0xff69b4,
	indianred: 0xcd5c5c,
	indigo: 4915330,
	ivory: 0xfffff0,
	khaki: 0xf0e68c,
	lavender: 0xe6e6fa,
	lavenderblush: 0xfff0f5,
	lawngreen: 8190976,
	lemonchiffon: 0xfffacd,
	lightblue: 0xadd8e6,
	lightcoral: 0xf08080,
	lightcyan: 0xe0ffff,
	lightgoldenrodyellow: 0xfafad2,
	lightgray: 0xd3d3d3,
	lightgreen: 9498256,
	lightgrey: 0xd3d3d3,
	lightpink: 0xffb6c1,
	lightsalmon: 0xffa07a,
	lightseagreen: 2142890,
	lightskyblue: 8900346,
	lightslategray: 7833753,
	lightslategrey: 7833753,
	lightsteelblue: 0xb0c4de,
	lightyellow: 0xffffe0,
	lime: 65280,
	limegreen: 3329330,
	linen: 0xfaf0e6,
	magenta: 0xff00ff,
	maroon: 8388608,
	mediumaquamarine: 6737322,
	mediumblue: 205,
	mediumorchid: 0xba55d3,
	mediumpurple: 9662683,
	mediumseagreen: 3978097,
	mediumslateblue: 8087790,
	mediumspringgreen: 64154,
	mediumturquoise: 4772300,
	mediumvioletred: 0xc71585,
	midnightblue: 1644912,
	mintcream: 0xf5fffa,
	mistyrose: 0xffe4e1,
	moccasin: 0xffe4b5,
	navajowhite: 0xffdead,
	navy: 128,
	oldlace: 0xfdf5e6,
	olive: 8421376,
	olivedrab: 7048739,
	orange: 0xffa500,
	orangered: 0xff4500,
	orchid: 0xda70d6,
	palegoldenrod: 0xeee8aa,
	palegreen: 0x98fb98,
	paleturquoise: 0xafeeee,
	palevioletred: 0xdb7093,
	papayawhip: 0xffefd5,
	peachpuff: 0xffdab9,
	peru: 0xcd853f,
	pink: 0xffc0cb,
	plum: 0xdda0dd,
	powderblue: 0xb0e0e6,
	purple: 8388736,
	rebeccapurple: 6697881,
	red: 0xff0000,
	rosybrown: 0xbc8f8f,
	royalblue: 4286945,
	saddlebrown: 9127187,
	salmon: 0xfa8072,
	sandybrown: 0xf4a460,
	seagreen: 3050327,
	seashell: 0xfff5ee,
	sienna: 0xa0522d,
	silver: 0xc0c0c0,
	skyblue: 8900331,
	slateblue: 6970061,
	slategray: 7372944,
	slategrey: 7372944,
	snow: 0xfffafa,
	springgreen: 65407,
	steelblue: 4620980,
	tan: 0xd2b48c,
	teal: 32896,
	thistle: 0xd8bfd8,
	tomato: 0xff6347,
	turquoise: 4251856,
	violet: 0xee82ee,
	wheat: 0xf5deb3,
	white: 0xffffff,
	whitesmoke: 0xf5f5f5,
	yellow: 0xffff00,
	yellowgreen: 0x9acd32
}, an = {
	h: 0,
	s: 0,
	l: 0
}, on = {
	h: 0,
	s: 0,
	l: 0
};
function sn(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * 6 * n : n < .5 ? t : n < 2 / 3 ? e + (t - e) * 6 * (2 / 3 - n) : e;
}
function cn(e) {
	return e < .04045 ? e * .0773993808 : (e * .9478672986 + .0521327014) ** 2.4;
}
function ln(e) {
	return e < .0031308 ? e * 12.92 : 1.055 * e ** .41666 - .055;
}
var W = class {
	constructor(e, t, n) {
		return t === void 0 && n === void 0 ? this.set(e) : this.setRGB(e, t, n);
	}
	set(e) {
		return e && e.isColor ? this.copy(e) : typeof e == "number" ? this.setHex(e) : typeof e == "string" && this.setStyle(e), this;
	}
	setScalar(e) {
		return this.r = e, this.g = e, this.b = e, this;
	}
	setHex(e) {
		return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (e & 255) / 255, this;
	}
	setRGB(e, t, n) {
		return this.r = e, this.g = t, this.b = n, this;
	}
	setHSL(e, t, n) {
		if (e = De(e, 1), t = Ee(t, 0, 1), n = Ee(n, 0, 1), t === 0) this.r = this.g = this.b = n;
		else {
			let r = n <= .5 ? n * (1 + t) : n + t - n * t, i = 2 * n - r;
			this.r = sn(i, r, e + 1 / 3), this.g = sn(i, r, e), this.b = sn(i, r, e - 1 / 3);
		}
		return this;
	}
	setStyle(e) {
		function t(t) {
			t !== void 0 && parseFloat(t) < 1 && console.warn("THREE.Color: Alpha component of " + e + " will be ignored.");
		}
		let n;
		if (n = /^((?:rgb|hsl)a?)\(([^\)]*)\)/.exec(e)) {
			let e, r = n[1], i = n[2];
			switch (r) {
				case "rgb":
				case "rgba":
					if (e = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(i)) return this.r = Math.min(255, parseInt(e[1], 10)) / 255, this.g = Math.min(255, parseInt(e[2], 10)) / 255, this.b = Math.min(255, parseInt(e[3], 10)) / 255, t(e[4]), this;
					if (e = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(i)) return this.r = Math.min(100, parseInt(e[1], 10)) / 100, this.g = Math.min(100, parseInt(e[2], 10)) / 100, this.b = Math.min(100, parseInt(e[3], 10)) / 100, t(e[4]), this;
					break;
				case "hsl":
				case "hsla": if (e = /^\s*(\d*\.?\d+)\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(i)) {
					let n = parseFloat(e[1]) / 360, r = parseInt(e[2], 10) / 100, i = parseInt(e[3], 10) / 100;
					return t(e[4]), this.setHSL(n, r, i);
				}
			}
		} else if (n = /^\#([A-Fa-f\d]+)$/.exec(e)) {
			let e = n[1], t = e.length;
			if (t === 3) return this.r = parseInt(e.charAt(0) + e.charAt(0), 16) / 255, this.g = parseInt(e.charAt(1) + e.charAt(1), 16) / 255, this.b = parseInt(e.charAt(2) + e.charAt(2), 16) / 255, this;
			if (t === 6) return this.r = parseInt(e.charAt(0) + e.charAt(1), 16) / 255, this.g = parseInt(e.charAt(2) + e.charAt(3), 16) / 255, this.b = parseInt(e.charAt(4) + e.charAt(5), 16) / 255, this;
		}
		return e && e.length > 0 ? this.setColorName(e) : this;
	}
	setColorName(e) {
		let t = rn[e.toLowerCase()];
		return t === void 0 ? console.warn("THREE.Color: Unknown color " + e) : this.setHex(t), this;
	}
	clone() {
		return new this.constructor(this.r, this.g, this.b);
	}
	copy(e) {
		return this.r = e.r, this.g = e.g, this.b = e.b, this;
	}
	copyGammaToLinear(e, t = 2) {
		return this.r = e.r ** +t, this.g = e.g ** +t, this.b = e.b ** +t, this;
	}
	copyLinearToGamma(e, t = 2) {
		let n = t > 0 ? 1 / t : 1;
		return this.r = e.r ** +n, this.g = e.g ** +n, this.b = e.b ** +n, this;
	}
	convertGammaToLinear(e) {
		return this.copyGammaToLinear(this, e), this;
	}
	convertLinearToGamma(e) {
		return this.copyLinearToGamma(this, e), this;
	}
	copySRGBToLinear(e) {
		return this.r = cn(e.r), this.g = cn(e.g), this.b = cn(e.b), this;
	}
	copyLinearToSRGB(e) {
		return this.r = ln(e.r), this.g = ln(e.g), this.b = ln(e.b), this;
	}
	convertSRGBToLinear() {
		return this.copySRGBToLinear(this), this;
	}
	convertLinearToSRGB() {
		return this.copyLinearToSRGB(this), this;
	}
	getHex() {
		return this.r * 255 << 16 ^ this.g * 255 << 8 ^ this.b * 255;
	}
	getHexString() {
		return ("000000" + this.getHex().toString(16)).slice(-6);
	}
	getHSL(e) {
		e === void 0 && (console.warn("THREE.Color: .getHSL() target is now required"), e = {
			h: 0,
			s: 0,
			l: 0
		});
		let t = this.r, n = this.g, r = this.b, i = Math.max(t, n, r), a = Math.min(t, n, r), o, s, c = (a + i) / 2;
		if (a === i) o = 0, s = 0;
		else {
			let e = i - a;
			switch (s = c <= .5 ? e / (i + a) : e / (2 - i - a), i) {
				case t:
					o = (n - r) / e + (n < r ? 6 : 0);
					break;
				case n:
					o = (r - t) / e + 2;
					break;
				case r: o = (t - n) / e + 4;
			}
			o /= 6;
		}
		return e.h = o, e.s = s, e.l = c, e;
	}
	getStyle() {
		return "rgb(" + (this.r * 255 | 0) + "," + (this.g * 255 | 0) + "," + (this.b * 255 | 0) + ")";
	}
	offsetHSL(e, t, n) {
		return this.getHSL(an), an.h += e, an.s += t, an.l += n, this.setHSL(an.h, an.s, an.l), this;
	}
	add(e) {
		return this.r += e.r, this.g += e.g, this.b += e.b, this;
	}
	addColors(e, t) {
		return this.r = e.r + t.r, this.g = e.g + t.g, this.b = e.b + t.b, this;
	}
	addScalar(e) {
		return this.r += e, this.g += e, this.b += e, this;
	}
	sub(e) {
		return this.r = Math.max(0, this.r - e.r), this.g = Math.max(0, this.g - e.g), this.b = Math.max(0, this.b - e.b), this;
	}
	multiply(e) {
		return this.r *= e.r, this.g *= e.g, this.b *= e.b, this;
	}
	multiplyScalar(e) {
		return this.r *= e, this.g *= e, this.b *= e, this;
	}
	lerp(e, t) {
		return this.r += (e.r - this.r) * t, this.g += (e.g - this.g) * t, this.b += (e.b - this.b) * t, this;
	}
	lerpColors(e, t, n) {
		return this.r = e.r + (t.r - e.r) * n, this.g = e.g + (t.g - e.g) * n, this.b = e.b + (t.b - e.b) * n, this;
	}
	lerpHSL(e, t) {
		this.getHSL(an), e.getHSL(on);
		let n = Oe(an.h, on.h, t), r = Oe(an.s, on.s, t), i = Oe(an.l, on.l, t);
		return this.setHSL(n, r, i), this;
	}
	equals(e) {
		return e.r === this.r && e.g === this.g && e.b === this.b;
	}
	fromArray(e, t = 0) {
		return this.r = e[t], this.g = e[t + 1], this.b = e[t + 2], this;
	}
	toArray(e = [], t = 0) {
		return e[t] = this.r, e[t + 1] = this.g, e[t + 2] = this.b, e;
	}
	fromBufferAttribute(e, t) {
		return this.r = e.getX(t), this.g = e.getY(t), this.b = e.getZ(t), e.normalized === !0 && (this.r /= 255, this.g /= 255, this.b /= 255), this;
	}
	toJSON() {
		return this.getHex();
	}
};
W.NAMES = rn, W.prototype.isColor = !0, W.prototype.r = 1, W.prototype.g = 1, W.prototype.b = 1;
var un = class extends nn {
	constructor(e) {
		super(), this.type = "MeshBasicMaterial", this.color = new W(0xffffff), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.combine = 0, this.reflectivity = 1, this.refractionRatio = .98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.skinning = !1, this.morphTargets = !1, this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.skinning = e.skinning, this.morphTargets = e.morphTargets, this;
	}
};
un.prototype.isMeshBasicMaterial = !0;
var dn = new B(), fn = new R(), pn = class {
	constructor(e, t, n) {
		if (Array.isArray(e)) throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");
		this.name = "", this.array = e, this.itemSize = t, this.count = e === void 0 ? 0 : e.length / t, this.normalized = n === !0, this.usage = be, this.updateRange = {
			offset: 0,
			count: -1
		}, this.version = 0, this.onUploadCallback = function() {};
	}
	set needsUpdate(e) {
		e === !0 && this.version++;
	}
	setUsage(e) {
		return this.usage = e, this;
	}
	copy(e) {
		return this.name = e.name, this.array = new e.array.constructor(e.array), this.itemSize = e.itemSize, this.count = e.count, this.normalized = e.normalized, this.usage = e.usage, this;
	}
	copyAt(e, t, n) {
		e *= this.itemSize, n *= t.itemSize;
		for (let r = 0, i = this.itemSize; r < i; r++) this.array[e + r] = t.array[n + r];
		return this;
	}
	copyArray(e) {
		return this.array.set(e), this;
	}
	copyColorsArray(e) {
		let t = this.array, n = 0;
		for (let r = 0, i = e.length; r < i; r++) {
			let i = e[r];
			i === void 0 && (console.warn("THREE.BufferAttribute.copyColorsArray(): color is undefined", r), i = new W()), t[n++] = i.r, t[n++] = i.g, t[n++] = i.b;
		}
		return this;
	}
	copyVector2sArray(e) {
		let t = this.array, n = 0;
		for (let r = 0, i = e.length; r < i; r++) {
			let i = e[r];
			i === void 0 && (console.warn("THREE.BufferAttribute.copyVector2sArray(): vector is undefined", r), i = new R()), t[n++] = i.x, t[n++] = i.y;
		}
		return this;
	}
	copyVector3sArray(e) {
		let t = this.array, n = 0;
		for (let r = 0, i = e.length; r < i; r++) {
			let i = e[r];
			i === void 0 && (console.warn("THREE.BufferAttribute.copyVector3sArray(): vector is undefined", r), i = new B()), t[n++] = i.x, t[n++] = i.y, t[n++] = i.z;
		}
		return this;
	}
	copyVector4sArray(e) {
		let t = this.array, n = 0;
		for (let r = 0, i = e.length; r < i; r++) {
			let i = e[r];
			i === void 0 && (console.warn("THREE.BufferAttribute.copyVector4sArray(): vector is undefined", r), i = new z()), t[n++] = i.x, t[n++] = i.y, t[n++] = i.z, t[n++] = i.w;
		}
		return this;
	}
	applyMatrix3(e) {
		if (this.itemSize === 2) for (let t = 0, n = this.count; t < n; t++) fn.fromBufferAttribute(this, t), fn.applyMatrix3(e), this.setXY(t, fn.x, fn.y);
		else if (this.itemSize === 3) for (let t = 0, n = this.count; t < n; t++) dn.fromBufferAttribute(this, t), dn.applyMatrix3(e), this.setXYZ(t, dn.x, dn.y, dn.z);
		return this;
	}
	applyMatrix4(e) {
		for (let t = 0, n = this.count; t < n; t++) dn.x = this.getX(t), dn.y = this.getY(t), dn.z = this.getZ(t), dn.applyMatrix4(e), this.setXYZ(t, dn.x, dn.y, dn.z);
		return this;
	}
	applyNormalMatrix(e) {
		for (let t = 0, n = this.count; t < n; t++) dn.x = this.getX(t), dn.y = this.getY(t), dn.z = this.getZ(t), dn.applyNormalMatrix(e), this.setXYZ(t, dn.x, dn.y, dn.z);
		return this;
	}
	transformDirection(e) {
		for (let t = 0, n = this.count; t < n; t++) dn.x = this.getX(t), dn.y = this.getY(t), dn.z = this.getZ(t), dn.transformDirection(e), this.setXYZ(t, dn.x, dn.y, dn.z);
		return this;
	}
	set(e, t = 0) {
		return this.array.set(e, t), this;
	}
	getX(e) {
		return this.array[e * this.itemSize];
	}
	setX(e, t) {
		return this.array[e * this.itemSize] = t, this;
	}
	getY(e) {
		return this.array[e * this.itemSize + 1];
	}
	setY(e, t) {
		return this.array[e * this.itemSize + 1] = t, this;
	}
	getZ(e) {
		return this.array[e * this.itemSize + 2];
	}
	setZ(e, t) {
		return this.array[e * this.itemSize + 2] = t, this;
	}
	getW(e) {
		return this.array[e * this.itemSize + 3];
	}
	setW(e, t) {
		return this.array[e * this.itemSize + 3] = t, this;
	}
	setXY(e, t, n) {
		return e *= this.itemSize, this.array[e + 0] = t, this.array[e + 1] = n, this;
	}
	setXYZ(e, t, n, r) {
		return e *= this.itemSize, this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = r, this;
	}
	setXYZW(e, t, n, r, i) {
		return e *= this.itemSize, this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = r, this.array[e + 3] = i, this;
	}
	onUpload(e) {
		return this.onUploadCallback = e, this;
	}
	clone() {
		return new this.constructor(this.array, this.itemSize).copy(this);
	}
	toJSON() {
		let e = {
			itemSize: this.itemSize,
			type: this.array.constructor.name,
			array: Array.prototype.slice.call(this.array),
			normalized: this.normalized
		};
		return this.name !== "" && (e.name = this.name), this.usage !== 35044 && (e.usage = this.usage), (this.updateRange.offset !== 0 || this.updateRange.count !== -1) && (e.updateRange = this.updateRange), e;
	}
};
pn.prototype.isBufferAttribute = !0;
var mn = class extends pn {
	constructor(e, t, n) {
		super(new Uint16Array(e), t, n);
	}
}, hn = class extends pn {
	constructor(e, t, n) {
		super(new Uint32Array(e), t, n);
	}
}, gn = class extends pn {
	constructor(e, t, n) {
		super(new Uint16Array(e), t, n);
	}
};
gn.prototype.isFloat16BufferAttribute = !0;
var G = class extends pn {
	constructor(e, t, n) {
		super(new Float32Array(e), t, n);
	}
};
function _n(e) {
	if (e.length === 0) return -1e400;
	let t = e[0];
	for (let n = 1, r = e.length; n < r; ++n) e[n] > t && (t = e[n]);
	return t;
}
var vn = 0, yn = new V(), bn = new U(), xn = new B(), Sn = new Ue(), Cn = new Ue(), wn = new B(), K = class e extends Se {
	constructor() {
		super(), Object.defineProperty(this, "id", { value: vn++ }), this.uuid = Te(), this.name = "", this.type = "BufferGeometry", this.index = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = {
			start: 0,
			count: 1e400
		}, this.userData = {};
	}
	getIndex() {
		return this.index;
	}
	setIndex(e) {
		return this.index = Array.isArray(e) ? new (_n(e) > 65535 ? hn : mn)(e, 1) : e, this;
	}
	getAttribute(e) {
		return this.attributes[e];
	}
	setAttribute(e, t) {
		return this.attributes[e] = t, this;
	}
	deleteAttribute(e) {
		return delete this.attributes[e], this;
	}
	hasAttribute(e) {
		return this.attributes[e] !== void 0;
	}
	addGroup(e, t, n = 0) {
		this.groups.push({
			start: e,
			count: t,
			materialIndex: n
		});
	}
	clearGroups() {
		this.groups = [];
	}
	setDrawRange(e, t) {
		this.drawRange.start = e, this.drawRange.count = t;
	}
	applyMatrix4(e) {
		let t = this.attributes.position;
		t !== void 0 && (t.applyMatrix4(e), t.needsUpdate = !0);
		let n = this.attributes.normal;
		if (n !== void 0) {
			let t = new Me().getNormalMatrix(e);
			n.applyNormalMatrix(t), n.needsUpdate = !0;
		}
		let r = this.attributes.tangent;
		return r !== void 0 && (r.transformDirection(e), r.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
	}
	rotateX(e) {
		return yn.makeRotationX(e), this.applyMatrix4(yn), this;
	}
	rotateY(e) {
		return yn.makeRotationY(e), this.applyMatrix4(yn), this;
	}
	rotateZ(e) {
		return yn.makeRotationZ(e), this.applyMatrix4(yn), this;
	}
	translate(e, t, n) {
		return yn.makeTranslation(e, t, n), this.applyMatrix4(yn), this;
	}
	scale(e, t, n) {
		return yn.makeScale(e, t, n), this.applyMatrix4(yn), this;
	}
	lookAt(e) {
		return bn.lookAt(e), bn.updateMatrix(), this.applyMatrix4(bn.matrix), this;
	}
	center() {
		return this.computeBoundingBox(), this.boundingBox.getCenter(xn).negate(), this.translate(xn.x, xn.y, xn.z), this;
	}
	setFromPoints(e) {
		let t = [];
		for (let n = 0, r = e.length; n < r; n++) {
			let r = e[n];
			t.push(r.x, r.y, r.z || 0);
		}
		return this.setAttribute("position", new G(t, 3)), this;
	}
	computeBoundingBox() {
		this.boundingBox === null && (this.boundingBox = new Ue());
		let e = this.attributes.position, t = this.morphAttributes.position;
		if (e && e.isGLBufferAttribute) console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set \"mesh.frustumCulled\" to \"false\".", this), this.boundingBox.set(new B(-1e400, -1e400, -1e400), new B(1e400, 1e400, 1e400));
		else {
			if (e !== void 0) {
				if (this.boundingBox.setFromBufferAttribute(e), t) for (let e = 0, n = t.length; e < n; e++) {
					let n = t[e];
					Sn.setFromBufferAttribute(n), this.morphTargetsRelative ? (wn.addVectors(this.boundingBox.min, Sn.min), this.boundingBox.expandByPoint(wn), wn.addVectors(this.boundingBox.max, Sn.max), this.boundingBox.expandByPoint(wn)) : (this.boundingBox.expandByPoint(Sn.min), this.boundingBox.expandByPoint(Sn.max));
				}
			} else this.boundingBox.makeEmpty();
			(isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error("THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The \"position\" attribute is likely to have NaN values.", this);
		}
	}
	computeBoundingSphere() {
		this.boundingSphere === null && (this.boundingSphere = new ct());
		let e = this.attributes.position, t = this.morphAttributes.position;
		if (e && e.isGLBufferAttribute) console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set \"mesh.frustumCulled\" to \"false\".", this), this.boundingSphere.set(new B(), 1e400);
		else if (e) {
			let n = this.boundingSphere.center;
			if (Sn.setFromBufferAttribute(e), t) for (let e = 0, n = t.length; e < n; e++) {
				let n = t[e];
				Cn.setFromBufferAttribute(n), this.morphTargetsRelative ? (wn.addVectors(Sn.min, Cn.min), Sn.expandByPoint(wn), wn.addVectors(Sn.max, Cn.max), Sn.expandByPoint(wn)) : (Sn.expandByPoint(Cn.min), Sn.expandByPoint(Cn.max));
			}
			Sn.getCenter(n);
			let r = 0;
			for (let t = 0, i = e.count; t < i; t++) wn.fromBufferAttribute(e, t), r = Math.max(r, n.distanceToSquared(wn));
			if (t) for (let i = 0, a = t.length; i < a; i++) {
				let a = t[i], o = this.morphTargetsRelative;
				for (let t = 0, i = a.count; t < i; t++) wn.fromBufferAttribute(a, t), o && (xn.fromBufferAttribute(e, t), wn.add(xn)), r = Math.max(r, n.distanceToSquared(wn));
			}
			this.boundingSphere.radius = Math.sqrt(r), isNaN(this.boundingSphere.radius) && console.error("THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The \"position\" attribute is likely to have NaN values.", this);
		}
	}
	computeFaceNormals() {}
	computeTangents() {
		let e = this.index, t = this.attributes;
		if (e === null || t.position === void 0 || t.normal === void 0 || t.uv === void 0) {
			console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
			return;
		}
		let n = e.array, r = t.position.array, i = t.normal.array, a = t.uv.array, o = r.length / 3;
		t.tangent === void 0 && this.setAttribute("tangent", new pn(new Float32Array(4 * o), 4));
		let s = t.tangent.array, c = [], l = [];
		for (let e = 0; e < o; e++) c[e] = new B(), l[e] = new B();
		let u = new B(), d = new B(), f = new B(), p = new R(), m = new R(), h = new R(), g = new B(), _ = new B();
		function v(e, t, n) {
			u.fromArray(r, e * 3), d.fromArray(r, t * 3), f.fromArray(r, n * 3), p.fromArray(a, e * 2), m.fromArray(a, t * 2), h.fromArray(a, n * 2), d.sub(u), f.sub(u), m.sub(p), h.sub(p);
			let i = 1 / (m.x * h.y - h.x * m.y);
			isFinite(i) && (g.copy(d).multiplyScalar(h.y).addScaledVector(f, -m.y).multiplyScalar(i), _.copy(f).multiplyScalar(m.x).addScaledVector(d, -h.x).multiplyScalar(i), c[e].add(g), c[t].add(g), c[n].add(g), l[e].add(_), l[t].add(_), l[n].add(_));
		}
		let y = this.groups;
		y.length === 0 && (y = [{
			start: 0,
			count: n.length
		}]);
		for (let e = 0, t = y.length; e < t; ++e) {
			let t = y[e], r = t.start, i = t.count;
			for (let e = r, t = r + i; e < t; e += 3) v(n[e + 0], n[e + 1], n[e + 2]);
		}
		let b = new B(), x = new B(), S = new B(), C = new B();
		function w(e) {
			S.fromArray(i, e * 3), C.copy(S);
			let t = c[e];
			b.copy(t), b.sub(S.multiplyScalar(S.dot(t))).normalize(), x.crossVectors(C, t);
			let n = x.dot(l[e]) < 0 ? -1 : 1;
			s[e * 4] = b.x, s[e * 4 + 1] = b.y, s[e * 4 + 2] = b.z, s[e * 4 + 3] = n;
		}
		for (let e = 0, t = y.length; e < t; ++e) {
			let t = y[e], r = t.start, i = t.count;
			for (let e = r, t = r + i; e < t; e += 3) w(n[e + 0]), w(n[e + 1]), w(n[e + 2]);
		}
	}
	computeVertexNormals() {
		let e = this.index, t = this.getAttribute("position");
		if (t !== void 0) {
			let n = this.getAttribute("normal");
			if (n === void 0) n = new pn(new Float32Array(t.count * 3), 3), this.setAttribute("normal", n);
			else for (let e = 0, t = n.count; e < t; e++) n.setXYZ(e, 0, 0, 0);
			let r = new B(), i = new B(), a = new B(), o = new B(), s = new B(), c = new B(), l = new B(), u = new B();
			if (e) for (let d = 0, f = e.count; d < f; d += 3) {
				let f = e.getX(d + 0), p = e.getX(d + 1), m = e.getX(d + 2);
				r.fromBufferAttribute(t, f), i.fromBufferAttribute(t, p), a.fromBufferAttribute(t, m), l.subVectors(a, i), u.subVectors(r, i), l.cross(u), o.fromBufferAttribute(n, f), s.fromBufferAttribute(n, p), c.fromBufferAttribute(n, m), o.add(l), s.add(l), c.add(l), n.setXYZ(f, o.x, o.y, o.z), n.setXYZ(p, s.x, s.y, s.z), n.setXYZ(m, c.x, c.y, c.z);
			}
			else for (let e = 0, o = t.count; e < o; e += 3) r.fromBufferAttribute(t, e + 0), i.fromBufferAttribute(t, e + 1), a.fromBufferAttribute(t, e + 2), l.subVectors(a, i), u.subVectors(r, i), l.cross(u), n.setXYZ(e + 0, l.x, l.y, l.z), n.setXYZ(e + 1, l.x, l.y, l.z), n.setXYZ(e + 2, l.x, l.y, l.z);
			this.normalizeNormals(), n.needsUpdate = !0;
		}
	}
	merge(e, t) {
		if (!(e && e.isBufferGeometry)) {
			console.error("THREE.BufferGeometry.merge(): geometry not an instance of THREE.BufferGeometry.", e);
			return;
		}
		t === void 0 && (t = 0, console.warn("THREE.BufferGeometry.merge(): Overwriting original geometry, starting at offset=0. Use BufferGeometryUtils.mergeBufferGeometries() for lossless merge."));
		let n = this.attributes;
		for (let r in n) {
			if (e.attributes[r] === void 0) continue;
			let i = n[r].array, a = e.attributes[r], o = a.array, s = a.itemSize * t, c = Math.min(o.length, i.length - s);
			for (let e = 0, t = s; e < c; e++, t++) i[t] = o[e];
		}
		return this;
	}
	normalizeNormals() {
		let e = this.attributes.normal;
		for (let t = 0, n = e.count; t < n; t++) wn.fromBufferAttribute(e, t), wn.normalize(), e.setXYZ(t, wn.x, wn.y, wn.z);
	}
	toNonIndexed() {
		function t(e, t) {
			let n = e.array, r = e.itemSize, i = e.normalized, a = new n.constructor(t.length * r), o = 0, s = 0;
			for (let e = 0, i = t.length; e < i; e++) {
				o = t[e] * r;
				for (let e = 0; e < r; e++) a[s++] = n[o++];
			}
			return new pn(a, r, i);
		}
		if (this.index === null) return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
		let n = new e(), r = this.index.array, i = this.attributes;
		for (let e in i) {
			let a = t(i[e], r);
			n.setAttribute(e, a);
		}
		let a = this.morphAttributes;
		for (let e in a) {
			let i = [], o = a[e];
			for (let e = 0, n = o.length; e < n; e++) {
				let n = t(o[e], r);
				i.push(n);
			}
			n.morphAttributes[e] = i;
		}
		n.morphTargetsRelative = this.morphTargetsRelative;
		let o = this.groups;
		for (let e = 0, t = o.length; e < t; e++) {
			let t = o[e];
			n.addGroup(t.start, t.count, t.materialIndex);
		}
		return n;
	}
	toJSON() {
		let e = { metadata: {
			version: 4.5,
			type: "BufferGeometry",
			generator: "BufferGeometry.toJSON"
		} };
		if (e.uuid = this.uuid, e.type = this.type, this.name !== "" && (e.name = this.name), Object.keys(this.userData).length > 0 && (e.userData = this.userData), this.parameters !== void 0) {
			let t = this.parameters;
			for (let n in t) t[n] !== void 0 && (e[n] = t[n]);
			return e;
		}
		e.data = { attributes: {} };
		let t = this.index;
		t !== null && (e.data.index = {
			type: t.array.constructor.name,
			array: Array.prototype.slice.call(t.array)
		});
		let n = this.attributes;
		for (let t in n) {
			let r = n[t];
			e.data.attributes[t] = r.toJSON(e.data);
		}
		let r = {}, i = !1;
		for (let t in this.morphAttributes) {
			let n = this.morphAttributes[t], a = [];
			for (let t = 0, r = n.length; t < r; t++) {
				let r = n[t];
				a.push(r.toJSON(e.data));
			}
			a.length > 0 && (r[t] = a, i = !0);
		}
		i && (e.data.morphAttributes = r, e.data.morphTargetsRelative = this.morphTargetsRelative);
		let a = this.groups;
		a.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(a)));
		let o = this.boundingSphere;
		return o !== null && (e.data.boundingSphere = {
			center: o.center.toArray(),
			radius: o.radius
		}), e;
	}
	clone() {
		return new e().copy(this);
	}
	copy(e) {
		this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
		let t = {};
		this.name = e.name;
		let n = e.index;
		n !== null && this.setIndex(n.clone(t));
		let r = e.attributes;
		for (let e in r) {
			let n = r[e];
			this.setAttribute(e, n.clone(t));
		}
		let i = e.morphAttributes;
		for (let e in i) {
			let n = [], r = i[e];
			for (let e = 0, i = r.length; e < i; e++) n.push(r[e].clone(t));
			this.morphAttributes[e] = n;
		}
		this.morphTargetsRelative = e.morphTargetsRelative;
		let a = e.groups;
		for (let e = 0, t = a.length; e < t; e++) {
			let t = a[e];
			this.addGroup(t.start, t.count, t.materialIndex);
		}
		let o = e.boundingBox;
		o !== null && (this.boundingBox = o.clone());
		let s = e.boundingSphere;
		return s !== null && (this.boundingSphere = s.clone()), this.drawRange.start = e.drawRange.start, this.drawRange.count = e.drawRange.count, this.userData = e.userData, this;
	}
	dispose() {
		this.dispatchEvent({ type: "dispose" });
	}
};
K.prototype.isBufferGeometry = !0;
var Tn = /*@__PURE__*/ new V(), En = /*@__PURE__*/ new gt(), Dn = /*@__PURE__*/ new ct(), On = /*@__PURE__*/ new B(), kn = /*@__PURE__*/ new B(), An = /*@__PURE__*/ new B(), jn = /*@__PURE__*/ new B(), Mn = /*@__PURE__*/ new B(), Nn = /*@__PURE__*/ new B(), Pn = /*@__PURE__*/ new B(), Fn = /*@__PURE__*/ new B(), In = /*@__PURE__*/ new B(), Ln = /*@__PURE__*/ new R(), Rn = /*@__PURE__*/ new R(), zn = /*@__PURE__*/ new R(), Bn = /*@__PURE__*/ new B(), Vn = /*@__PURE__*/ new B(), Hn = class extends U {
	constructor(e = new K(), t = new un()) {
		super(), this.type = "Mesh", this.geometry = e, this.material = t, this.updateMorphTargets();
	}
	copy(e) {
		return super.copy(e), e.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = e.morphTargetInfluences.slice()), e.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary)), this.material = e.material, this.geometry = e.geometry, this;
	}
	updateMorphTargets() {
		let e = this.geometry;
		if (e.isBufferGeometry) {
			let t = e.morphAttributes, n = Object.keys(t);
			if (n.length > 0) {
				let e = t[n[0]];
				if (e !== void 0) {
					this.morphTargetInfluences = [], this.morphTargetDictionary = {};
					for (let t = 0, n = e.length; t < n; t++) {
						let n = e[t].name || String(t);
						this.morphTargetInfluences.push(0), this.morphTargetDictionary[n] = t;
					}
				}
			}
		} else {
			let t = e.morphTargets;
			t !== void 0 && t.length > 0 && console.error("THREE.Mesh.updateMorphTargets() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");
		}
	}
	raycast(e, t) {
		let n = this.geometry, r = this.material, i = this.matrixWorld;
		if (r === void 0 || (n.boundingSphere === null && n.computeBoundingSphere(), Dn.copy(n.boundingSphere), Dn.applyMatrix4(i), e.ray.intersectsSphere(Dn) === !1) || (Tn.copy(i).invert(), En.copy(e.ray).applyMatrix4(Tn), n.boundingBox !== null && En.intersectsBox(n.boundingBox) === !1)) return;
		let a;
		if (n.isBufferGeometry) {
			let i = n.index, o = n.attributes.position, s = n.morphAttributes.position, c = n.morphTargetsRelative, l = n.attributes.uv, u = n.attributes.uv2, d = n.groups, f = n.drawRange;
			if (i !== null) {
				if (Array.isArray(r)) for (let n = 0, p = d.length; n < p; n++) {
					let p = d[n], m = r[p.materialIndex], h = Math.max(p.start, f.start), g = Math.min(p.start + p.count, f.start + f.count);
					for (let n = h, r = g; n < r; n += 3) {
						let r = i.getX(n), d = i.getX(n + 1), f = i.getX(n + 2);
						a = Wn(this, m, e, En, o, s, c, l, u, r, d, f), a && (a.faceIndex = Math.floor(n / 3), a.face.materialIndex = p.materialIndex, t.push(a));
					}
				}
				else {
					let n = Math.max(0, f.start), d = Math.min(i.count, f.start + f.count);
					for (let f = n, p = d; f < p; f += 3) {
						let n = i.getX(f), d = i.getX(f + 1), p = i.getX(f + 2);
						a = Wn(this, r, e, En, o, s, c, l, u, n, d, p), a && (a.faceIndex = Math.floor(f / 3), t.push(a));
					}
				}
			} else if (o !== void 0) {
				if (Array.isArray(r)) for (let n = 0, i = d.length; n < i; n++) {
					let i = d[n], p = r[i.materialIndex], m = Math.max(i.start, f.start), h = Math.min(i.start + i.count, f.start + f.count);
					for (let n = m, r = h; n < r; n += 3) {
						let r = n, d = n + 1, f = n + 2;
						a = Wn(this, p, e, En, o, s, c, l, u, r, d, f), a && (a.faceIndex = Math.floor(n / 3), a.face.materialIndex = i.materialIndex, t.push(a));
					}
				}
				else {
					let n = Math.max(0, f.start), i = Math.min(o.count, f.start + f.count);
					for (let d = n, f = i; d < f; d += 3) {
						let n = d, i = d + 1, f = d + 2;
						a = Wn(this, r, e, En, o, s, c, l, u, n, i, f), a && (a.faceIndex = Math.floor(d / 3), t.push(a));
					}
				}
			}
		} else n.isGeometry && console.error("THREE.Mesh.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");
	}
};
Hn.prototype.isMesh = !0;
function Un(e, t, n, r, i, a, o, s) {
	let c;
	if (c = t.side === 1 ? r.intersectTriangle(o, a, i, !0, s) : r.intersectTriangle(i, a, o, t.side !== 2, s), c === null) return null;
	Vn.copy(s), Vn.applyMatrix4(e.matrixWorld);
	let l = n.ray.origin.distanceTo(Vn);
	return l < n.near || l > n.far ? null : {
		distance: l,
		point: Vn.clone(),
		object: e
	};
}
function Wn(e, t, n, r, i, a, o, s, c, l, u, d) {
	On.fromBufferAttribute(i, l), kn.fromBufferAttribute(i, u), An.fromBufferAttribute(i, d);
	let f = e.morphTargetInfluences;
	if (t.morphTargets && a && f) {
		Pn.set(0, 0, 0), Fn.set(0, 0, 0), In.set(0, 0, 0);
		for (let e = 0, t = a.length; e < t; e++) {
			let t = f[e], n = a[e];
			t !== 0 && (jn.fromBufferAttribute(n, l), Mn.fromBufferAttribute(n, u), Nn.fromBufferAttribute(n, d), o ? (Pn.addScaledVector(jn, t), Fn.addScaledVector(Mn, t), In.addScaledVector(Nn, t)) : (Pn.addScaledVector(jn.sub(On), t), Fn.addScaledVector(Mn.sub(kn), t), In.addScaledVector(Nn.sub(An), t)));
		}
		On.add(Pn), kn.add(Fn), An.add(In);
	}
	e.isSkinnedMesh && t.skinning && (e.boneTransform(l, On), e.boneTransform(u, kn), e.boneTransform(d, An));
	let p = Un(e, t, n, r, On, kn, An, Bn);
	if (p) {
		s && (Ln.fromBufferAttribute(s, l), Rn.fromBufferAttribute(s, u), zn.fromBufferAttribute(s, d), p.uv = en.getUV(Bn, On, kn, An, Ln, Rn, zn, new R())), c && (Ln.fromBufferAttribute(c, l), Rn.fromBufferAttribute(c, u), zn.fromBufferAttribute(c, d), p.uv2 = en.getUV(Bn, On, kn, An, Ln, Rn, zn, new R()));
		let e = {
			a: l,
			b: u,
			c: d,
			normal: new B(),
			materialIndex: 0
		};
		en.getNormal(On, kn, An, e.normal), p.face = e;
	}
	return p;
}
var Gn = class extends K {
	constructor(e = 1, t = 1, n = 1, r = 1, i = 1, a = 1) {
		super(), this.type = "BoxGeometry", this.parameters = {
			width: e,
			height: t,
			depth: n,
			widthSegments: r,
			heightSegments: i,
			depthSegments: a
		};
		let o = this;
		r = Math.floor(r), i = Math.floor(i), a = Math.floor(a);
		let s = [], c = [], l = [], u = [], d = 0, f = 0;
		p("z", "y", "x", -1, -1, n, t, e, a, i, 0), p("z", "y", "x", 1, -1, n, t, -e, a, i, 1), p("x", "z", "y", 1, 1, e, n, t, r, a, 2), p("x", "z", "y", 1, -1, e, n, -t, r, a, 3), p("x", "y", "z", 1, -1, e, t, n, r, i, 4), p("x", "y", "z", -1, -1, e, t, -n, r, i, 5), this.setIndex(s), this.setAttribute("position", new G(c, 3)), this.setAttribute("normal", new G(l, 3)), this.setAttribute("uv", new G(u, 2));
		function p(e, t, n, r, i, a, p, m, h, g, _) {
			let v = a / h, y = p / g, b = a / 2, x = p / 2, S = m / 2, C = h + 1, w = g + 1, T = 0, E = 0, D = new B();
			for (let a = 0; a < w; a++) {
				let o = a * y - x;
				for (let s = 0; s < C; s++) D[e] = (s * v - b) * r, D[t] = o * i, D[n] = S, c.push(D.x, D.y, D.z), D[e] = 0, D[t] = 0, D[n] = m > 0 ? 1 : -1, l.push(D.x, D.y, D.z), u.push(s / h), u.push(1 - a / g), T += 1;
			}
			for (let e = 0; e < g; e++) for (let t = 0; t < h; t++) {
				let n = d + t + C * e, r = d + t + C * (e + 1), i = d + (t + 1) + C * (e + 1), a = d + (t + 1) + C * e;
				s.push(n, r, a), s.push(r, i, a), E += 6;
			}
			o.addGroup(f, E, _), f += E, d += T;
		}
	}
};
function Kn(e) {
	let t = {};
	for (let n in e) {
		t[n] = {};
		for (let r in e[n]) {
			let i = e[n][r];
			i && (i.isColor || i.isMatrix3 || i.isMatrix4 || i.isVector2 || i.isVector3 || i.isVector4 || i.isTexture || i.isQuaternion) ? t[n][r] = i.clone() : Array.isArray(i) ? t[n][r] = i.slice() : t[n][r] = i;
		}
	}
	return t;
}
function qn(e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = Kn(e[n]);
		for (let e in r) t[e] = r[e];
	}
	return t;
}
var Jn = {
	clone: Kn,
	merge: qn
}, Yn = "void main() {\n	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n}", Xn = "void main() {\n	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );\n}", Zn = class extends nn {
	constructor(e) {
		super(), this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.vertexShader = Yn, this.fragmentShader = Xn, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.skinning = !1, this.morphTargets = !1, this.morphNormals = !1, this.extensions = {
			derivatives: !1,
			fragDepth: !1,
			drawBuffers: !1,
			shaderTextureLOD: !1
		}, this.defaultAttributeValues = {
			color: [
				1,
				1,
				1
			],
			uv: [0, 0],
			uv2: [0, 0]
		}, this.index0AttributeName = void 0, this.uniformsNeedUpdate = !1, this.glslVersion = null, e !== void 0 && (e.attributes !== void 0 && console.error("THREE.ShaderMaterial: attributes should now be defined in THREE.BufferGeometry instead."), this.setValues(e));
	}
	copy(e) {
		return super.copy(e), this.fragmentShader = e.fragmentShader, this.vertexShader = e.vertexShader, this.uniforms = Kn(e.uniforms), this.defines = Object.assign({}, e.defines), this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.lights = e.lights, this.clipping = e.clipping, this.skinning = e.skinning, this.morphTargets = e.morphTargets, this.morphNormals = e.morphNormals, this.extensions = Object.assign({}, e.extensions), this.glslVersion = e.glslVersion, this;
	}
	toJSON(e) {
		let t = super.toJSON(e);
		t.glslVersion = this.glslVersion, t.uniforms = {};
		for (let n in this.uniforms) {
			let r = this.uniforms[n].value;
			r && r.isTexture ? t.uniforms[n] = {
				type: "t",
				value: r.toJSON(e).uuid
			} : r && r.isColor ? t.uniforms[n] = {
				type: "c",
				value: r.getHex()
			} : r && r.isVector2 ? t.uniforms[n] = {
				type: "v2",
				value: r.toArray()
			} : r && r.isVector3 ? t.uniforms[n] = {
				type: "v3",
				value: r.toArray()
			} : r && r.isVector4 ? t.uniforms[n] = {
				type: "v4",
				value: r.toArray()
			} : r && r.isMatrix3 ? t.uniforms[n] = {
				type: "m3",
				value: r.toArray()
			} : r && r.isMatrix4 ? t.uniforms[n] = {
				type: "m4",
				value: r.toArray()
			} : t.uniforms[n] = { value: r };
		}
		Object.keys(this.defines).length > 0 && (t.defines = this.defines), t.vertexShader = this.vertexShader, t.fragmentShader = this.fragmentShader;
		let n = {};
		for (let e in this.extensions) this.extensions[e] === !0 && (n[e] = !0);
		return Object.keys(n).length > 0 && (t.extensions = n), t;
	}
};
Zn.prototype.isShaderMaterial = !0;
var Qn = class extends U {
	constructor() {
		super(), this.type = "Camera", this.matrixWorldInverse = new V(), this.projectionMatrix = new V(), this.projectionMatrixInverse = new V();
	}
	copy(e, t) {
		return super.copy(e, t), this.matrixWorldInverse.copy(e.matrixWorldInverse), this.projectionMatrix.copy(e.projectionMatrix), this.projectionMatrixInverse.copy(e.projectionMatrixInverse), this;
	}
	getWorldDirection(e) {
		e === void 0 && (console.warn("THREE.Camera: .getWorldDirection() target is now required"), e = new B()), this.updateWorldMatrix(!0, !1);
		let t = this.matrixWorld.elements;
		return e.set(-t[8], -t[9], -t[10]).normalize();
	}
	updateMatrixWorld(e) {
		super.updateMatrixWorld(e), this.matrixWorldInverse.copy(this.matrixWorld).invert();
	}
	updateWorldMatrix(e, t) {
		super.updateWorldMatrix(e, t), this.matrixWorldInverse.copy(this.matrixWorld).invert();
	}
	clone() {
		return new this.constructor().copy(this);
	}
};
Qn.prototype.isCamera = !0;
var $n = class extends Qn {
	constructor(e = 50, t = 1, n = .1, r = 2e3) {
		super(), this.type = "PerspectiveCamera", this.fov = e, this.zoom = 1, this.near = n, this.far = r, this.focus = 10, this.aspect = t, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
	}
	copy(e, t) {
		return super.copy(e, t), this.fov = e.fov, this.zoom = e.zoom, this.near = e.near, this.far = e.far, this.focus = e.focus, this.aspect = e.aspect, this.view = e.view === null ? null : Object.assign({}, e.view), this.filmGauge = e.filmGauge, this.filmOffset = e.filmOffset, this;
	}
	setFocalLength(e) {
		let t = .5 * this.getFilmHeight() / e;
		this.fov = we * 2 * Math.atan(t), this.updateProjectionMatrix();
	}
	getFocalLength() {
		let e = Math.tan(Ce * .5 * this.fov);
		return .5 * this.getFilmHeight() / e;
	}
	getEffectiveFOV() {
		return we * 2 * Math.atan(Math.tan(Ce * .5 * this.fov) / this.zoom);
	}
	getFilmWidth() {
		return this.filmGauge * Math.min(this.aspect, 1);
	}
	getFilmHeight() {
		return this.filmGauge / Math.max(this.aspect, 1);
	}
	setViewOffset(e, t, n, r, i, a) {
		this.aspect = e / t, this.view === null && (this.view = {
			enabled: !0,
			fullWidth: 1,
			fullHeight: 1,
			offsetX: 0,
			offsetY: 0,
			width: 1,
			height: 1
		}), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = r, this.view.width = i, this.view.height = a, this.updateProjectionMatrix();
	}
	clearViewOffset() {
		this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
	}
	updateProjectionMatrix() {
		let e = this.near, t = e * Math.tan(Ce * .5 * this.fov) / this.zoom, n = 2 * t, r = this.aspect * n, i = -.5 * r, a = this.view;
		if (this.view !== null && this.view.enabled) {
			let e = a.fullWidth, o = a.fullHeight;
			i += a.offsetX * r / e, t -= a.offsetY * n / o, r *= a.width / e, n *= a.height / o;
		}
		let o = this.filmOffset;
		o !== 0 && (i += e * o / this.getFilmWidth()), this.projectionMatrix.makePerspective(i, i + r, t, t - n, e, this.far), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
	}
	toJSON(e) {
		let t = super.toJSON(e);
		return t.object.fov = this.fov, t.object.zoom = this.zoom, t.object.near = this.near, t.object.far = this.far, t.object.focus = this.focus, t.object.aspect = this.aspect, this.view !== null && (t.object.view = Object.assign({}, this.view)), t.object.filmGauge = this.filmGauge, t.object.filmOffset = this.filmOffset, t;
	}
};
$n.prototype.isPerspectiveCamera = !0;
var er = 90, tr = 1, nr = class extends U {
	constructor(e, t, n) {
		if (super(), this.type = "CubeCamera", n.isWebGLCubeRenderTarget !== !0) {
			console.error("THREE.CubeCamera: The constructor now expects an instance of WebGLCubeRenderTarget as third parameter.");
			return;
		}
		this.renderTarget = n;
		let r = new $n(er, tr, e, t);
		r.layers = this.layers, r.up.set(0, -1, 0), r.lookAt(new B(1, 0, 0)), this.add(r);
		let i = new $n(er, tr, e, t);
		i.layers = this.layers, i.up.set(0, -1, 0), i.lookAt(new B(-1, 0, 0)), this.add(i);
		let a = new $n(er, tr, e, t);
		a.layers = this.layers, a.up.set(0, 0, 1), a.lookAt(new B(0, 1, 0)), this.add(a);
		let o = new $n(er, tr, e, t);
		o.layers = this.layers, o.up.set(0, 0, -1), o.lookAt(new B(0, -1, 0)), this.add(o);
		let s = new $n(er, tr, e, t);
		s.layers = this.layers, s.up.set(0, -1, 0), s.lookAt(new B(0, 0, 1)), this.add(s);
		let c = new $n(er, tr, e, t);
		c.layers = this.layers, c.up.set(0, -1, 0), c.lookAt(new B(0, 0, -1)), this.add(c);
	}
	update(e, t) {
		this.parent === null && this.updateMatrixWorld();
		let n = this.renderTarget, [r, i, a, o, s, c] = this.children, l = e.xr.enabled, u = e.getRenderTarget();
		e.xr.enabled = !1;
		let d = n.texture.generateMipmaps;
		n.texture.generateMipmaps = !1, e.setRenderTarget(n, 0), e.render(t, r), e.setRenderTarget(n, 1), e.render(t, i), e.setRenderTarget(n, 2), e.render(t, a), e.setRenderTarget(n, 3), e.render(t, o), e.setRenderTarget(n, 4), e.render(t, s), n.texture.generateMipmaps = d, e.setRenderTarget(n, 5), e.render(t, c), e.setRenderTarget(u), e.xr.enabled = l;
	}
}, rr = class extends Ie {
	constructor(e, t, n, r, i, a, o, s, c, l) {
		e = e === void 0 ? [] : e, t = t === void 0 ? 301 : t, o = o === void 0 ? k : o, super(e, t, n, r, i, a, o, s, c, l), this._needsFlipEnvMap = !0, this.flipY = !1;
	}
	get images() {
		return this.image;
	}
	set images(e) {
		this.image = e;
	}
};
rr.prototype.isCubeTexture = !0;
var ir = class extends Re {
	constructor(e, t, n) {
		Number.isInteger(t) && (console.warn("THREE.WebGLCubeRenderTarget: constructor signature is now WebGLCubeRenderTarget( size, options )"), t = n), super(e, e, t), t ||= {}, this.texture = new rr(void 0, t.mapping, t.wrapS, t.wrapT, t.magFilter, t.minFilter, t.format, t.type, t.anisotropy, t.encoding), this.texture.generateMipmaps = t.generateMipmaps !== void 0 && t.generateMipmaps, this.texture.minFilter = t.minFilter === void 0 ? E : t.minFilter, this.texture._needsFlipEnvMap = !1;
	}
	fromEquirectangularTexture(e, t) {
		this.texture.type = t.type, this.texture.format = A, this.texture.encoding = t.encoding, this.texture.generateMipmaps = t.generateMipmaps, this.texture.minFilter = t.minFilter, this.texture.magFilter = t.magFilter;
		let n = {
			uniforms: { tEquirect: { value: null } },
			vertexShader: "\n\n				varying vec3 vWorldDirection;\n\n				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n\n					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n\n				}\n\n				void main() {\n\n					vWorldDirection = transformDirection( position, modelMatrix );\n\n					#include <begin_vertex>\n					#include <project_vertex>\n\n				}\n			",
			fragmentShader: "\n\n				uniform sampler2D tEquirect;\n\n				varying vec3 vWorldDirection;\n\n				#include <common>\n\n				void main() {\n\n					vec3 direction = normalize( vWorldDirection );\n\n					vec2 sampleUV = equirectUv( direction );\n\n					gl_FragColor = texture2D( tEquirect, sampleUV );\n\n				}\n			"
		}, r = new Gn(5, 5, 5), i = new Zn({
			name: "CubemapFromEquirect",
			uniforms: Kn(n.uniforms),
			vertexShader: n.vertexShader,
			fragmentShader: n.fragmentShader,
			side: 1,
			blending: 0
		});
		i.uniforms.tEquirect.value = t;
		let a = new Hn(r, i), o = t.minFilter;
		return t.minFilter === 1008 && (t.minFilter = E), new nr(1, 10, this).update(e, a), t.minFilter = o, a.geometry.dispose(), a.material.dispose(), this;
	}
	clear(e, t, n, r) {
		let i = e.getRenderTarget();
		for (let i = 0; i < 6; i++) e.setRenderTarget(this, i), e.clear(t, n, r);
		e.setRenderTarget(i);
	}
};
ir.prototype.isWebGLCubeRenderTarget = !0;
var ar = class extends Ie {
	constructor(e, t, n, r, i, a, o, s, c, l, u, d) {
		super(null, a, o, s, c, l, r, i, u, d), this.image = {
			data: e || null,
			width: t || 1,
			height: n || 1
		}, this.magFilter = c === void 0 ? C : c, this.minFilter = l === void 0 ? C : l, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.needsUpdate = !0;
	}
};
ar.prototype.isDataTexture = !0;
var or = /*@__PURE__*/ new ct(), sr = /*@__PURE__*/ new B(), cr = class {
	constructor(e = new Ut(), t = new Ut(), n = new Ut(), r = new Ut(), i = new Ut(), a = new Ut()) {
		this.planes = [
			e,
			t,
			n,
			r,
			i,
			a
		];
	}
	set(e, t, n, r, i, a) {
		let o = this.planes;
		return o[0].copy(e), o[1].copy(t), o[2].copy(n), o[3].copy(r), o[4].copy(i), o[5].copy(a), this;
	}
	copy(e) {
		let t = this.planes;
		for (let n = 0; n < 6; n++) t[n].copy(e.planes[n]);
		return this;
	}
	setFromProjectionMatrix(e) {
		let t = this.planes, n = e.elements, r = n[0], i = n[1], a = n[2], o = n[3], s = n[4], c = n[5], l = n[6], u = n[7], d = n[8], f = n[9], p = n[10], m = n[11], h = n[12], g = n[13], _ = n[14], v = n[15];
		return t[0].setComponents(o - r, u - s, m - d, v - h).normalize(), t[1].setComponents(o + r, u + s, m + d, v + h).normalize(), t[2].setComponents(o + i, u + c, m + f, v + g).normalize(), t[3].setComponents(o - i, u - c, m - f, v - g).normalize(), t[4].setComponents(o - a, u - l, m - p, v - _).normalize(), t[5].setComponents(o + a, u + l, m + p, v + _).normalize(), this;
	}
	intersectsObject(e) {
		let t = e.geometry;
		return t.boundingSphere === null && t.computeBoundingSphere(), or.copy(t.boundingSphere).applyMatrix4(e.matrixWorld), this.intersectsSphere(or);
	}
	intersectsSprite(e) {
		return or.center.set(0, 0, 0), or.radius = .7071067811865476, or.applyMatrix4(e.matrixWorld), this.intersectsSphere(or);
	}
	intersectsSphere(e) {
		let t = this.planes, n = e.center, r = -e.radius;
		for (let e = 0; e < 6; e++) if (t[e].distanceToPoint(n) < r) return !1;
		return !0;
	}
	intersectsBox(e) {
		let t = this.planes;
		for (let n = 0; n < 6; n++) {
			let r = t[n];
			if (sr.x = r.normal.x > 0 ? e.max.x : e.min.x, sr.y = r.normal.y > 0 ? e.max.y : e.min.y, sr.z = r.normal.z > 0 ? e.max.z : e.min.z, r.distanceToPoint(sr) < 0) return !1;
		}
		return !0;
	}
	containsPoint(e) {
		let t = this.planes;
		for (let n = 0; n < 6; n++) if (t[n].distanceToPoint(e) < 0) return !1;
		return !0;
	}
	clone() {
		return new this.constructor().copy(this);
	}
};
function lr() {
	let e = null, t = !1, n = null, r = null;
	function i(t, a) {
		n(t, a), r = e.requestAnimationFrame(i);
	}
	return {
		start: function() {
			t !== !0 && n !== null && (r = e.requestAnimationFrame(i), t = !0);
		},
		stop: function() {
			e.cancelAnimationFrame(r), t = !1;
		},
		setAnimationLoop: function(e) {
			n = e;
		},
		setContext: function(t) {
			e = t;
		}
	};
}
function ur(e, t) {
	let n = t.isWebGL2, r = /* @__PURE__ */ new WeakMap();
	function i(t, r) {
		let i = t.array, a = t.usage, o = e.createBuffer();
		e.bindBuffer(r, o), e.bufferData(r, i, a), t.onUploadCallback();
		let s = 5126;
		return i instanceof Float32Array ? s = 5126 : i instanceof Float64Array ? console.warn("THREE.WebGLAttributes: Unsupported data buffer format: Float64Array.") : i instanceof Uint16Array ? t.isFloat16BufferAttribute ? n ? s = 5131 : console.warn("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.") : s = 5123 : i instanceof Int16Array ? s = 5122 : i instanceof Uint32Array ? s = 5125 : i instanceof Int32Array ? s = 5124 : i instanceof Int8Array ? s = 5120 : i instanceof Uint8Array && (s = 5121), {
			buffer: o,
			type: s,
			bytesPerElement: i.BYTES_PER_ELEMENT,
			version: t.version
		};
	}
	function a(t, r, i) {
		let a = r.array, o = r.updateRange;
		e.bindBuffer(i, t), o.count === -1 ? e.bufferSubData(i, 0, a) : (n ? e.bufferSubData(i, o.offset * a.BYTES_PER_ELEMENT, a, o.offset, o.count) : e.bufferSubData(i, o.offset * a.BYTES_PER_ELEMENT, a.subarray(o.offset, o.offset + o.count)), o.count = -1);
	}
	function o(e) {
		return e.isInterleavedBufferAttribute && (e = e.data), r.get(e);
	}
	function s(t) {
		t.isInterleavedBufferAttribute && (t = t.data);
		let n = r.get(t);
		n && (e.deleteBuffer(n.buffer), r.delete(t));
	}
	function c(e, t) {
		if (e.isGLBufferAttribute) {
			let t = r.get(e);
			(!t || t.version < e.version) && r.set(e, {
				buffer: e.buffer,
				type: e.type,
				bytesPerElement: e.elementSize,
				version: e.version
			});
			return;
		}
		e.isInterleavedBufferAttribute && (e = e.data);
		let n = r.get(e);
		n === void 0 ? r.set(e, i(e, t)) : n.version < e.version && (a(n.buffer, e, t), n.version = e.version);
	}
	return {
		get: o,
		remove: s,
		update: c
	};
}
var dr = class extends K {
	constructor(e = 1, t = 1, n = 1, r = 1) {
		super(), this.type = "PlaneGeometry", this.parameters = {
			width: e,
			height: t,
			widthSegments: n,
			heightSegments: r
		};
		let i = e / 2, a = t / 2, o = Math.floor(n), s = Math.floor(r), c = o + 1, l = s + 1, u = e / o, d = t / s, f = [], p = [], m = [], h = [];
		for (let e = 0; e < l; e++) {
			let t = e * d - a;
			for (let n = 0; n < c; n++) {
				let r = n * u - i;
				p.push(r, -t, 0), m.push(0, 0, 1), h.push(n / o), h.push(1 - e / s);
			}
		}
		for (let e = 0; e < s; e++) for (let t = 0; t < o; t++) {
			let n = t + c * e, r = t + c * (e + 1), i = t + 1 + c * (e + 1), a = t + 1 + c * e;
			f.push(n, r, a), f.push(r, i, a);
		}
		this.setIndex(f), this.setAttribute("position", new G(p, 3)), this.setAttribute("normal", new G(m, 3)), this.setAttribute("uv", new G(h, 2));
	}
}, q = {
	alphamap_fragment: "#ifdef USE_ALPHAMAP\n	diffuseColor.a *= texture2D( alphaMap, vUv ).g;\n#endif",
	alphamap_pars_fragment: "#ifdef USE_ALPHAMAP\n	uniform sampler2D alphaMap;\n#endif",
	alphatest_fragment: "#ifdef ALPHATEST\n	if ( diffuseColor.a < ALPHATEST ) discard;\n#endif",
	aomap_fragment: "#ifdef USE_AOMAP\n	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;\n	reflectedLight.indirectDiffuse *= ambientOcclusion;\n	#if defined( USE_ENVMAP ) && defined( STANDARD )\n		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );\n		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.specularRoughness );\n	#endif\n#endif",
	aomap_pars_fragment: "#ifdef USE_AOMAP\n	uniform sampler2D aoMap;\n	uniform float aoMapIntensity;\n#endif",
	begin_vertex: "vec3 transformed = vec3( position );",
	beginnormal_vertex: "vec3 objectNormal = vec3( normal );\n#ifdef USE_TANGENT\n	vec3 objectTangent = vec3( tangent.xyz );\n#endif",
	bsdfs: "vec2 integrateSpecularBRDF( const in float dotNV, const in float roughness ) {\n	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );\n	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );\n	vec4 r = roughness * c0 + c1;\n	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;\n	return vec2( -1.04, 1.04 ) * a004 + r.zw;\n}\nfloat punctualLightIntensityToIrradianceFactor( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {\n#if defined ( PHYSICALLY_CORRECT_LIGHTS )\n	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );\n	if( cutoffDistance > 0.0 ) {\n		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );\n	}\n	return distanceFalloff;\n#else\n	if( cutoffDistance > 0.0 && decayExponent > 0.0 ) {\n		return pow( saturate( -lightDistance / cutoffDistance + 1.0 ), decayExponent );\n	}\n	return 1.0;\n#endif\n}\nvec3 BRDF_Diffuse_Lambert( const in vec3 diffuseColor ) {\n	return RECIPROCAL_PI * diffuseColor;\n}\nvec3 F_Schlick( const in vec3 specularColor, const in float dotLH ) {\n	float fresnel = exp2( ( -5.55473 * dotLH - 6.98316 ) * dotLH );\n	return ( 1.0 - specularColor ) * fresnel + specularColor;\n}\nvec3 F_Schlick_RoughnessDependent( const in vec3 F0, const in float dotNV, const in float roughness ) {\n	float fresnel = exp2( ( -5.55473 * dotNV - 6.98316 ) * dotNV );\n	vec3 Fr = max( vec3( 1.0 - roughness ), F0 ) - F0;\n	return Fr * fresnel + F0;\n}\nfloat G_GGX_Smith( const in float alpha, const in float dotNL, const in float dotNV ) {\n	float a2 = pow2( alpha );\n	float gl = dotNL + sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );\n	float gv = dotNV + sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );\n	return 1.0 / ( gl * gv );\n}\nfloat G_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {\n	float a2 = pow2( alpha );\n	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );\n	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );\n	return 0.5 / max( gv + gl, EPSILON );\n}\nfloat D_GGX( const in float alpha, const in float dotNH ) {\n	float a2 = pow2( alpha );\n	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;\n	return RECIPROCAL_PI * a2 / pow2( denom );\n}\nvec3 BRDF_Specular_GGX( const in IncidentLight incidentLight, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float roughness ) {\n	float alpha = pow2( roughness );\n	vec3 halfDir = normalize( incidentLight.direction + viewDir );\n	float dotNL = saturate( dot( normal, incidentLight.direction ) );\n	float dotNV = saturate( dot( normal, viewDir ) );\n	float dotNH = saturate( dot( normal, halfDir ) );\n	float dotLH = saturate( dot( incidentLight.direction, halfDir ) );\n	vec3 F = F_Schlick( specularColor, dotLH );\n	float G = G_GGX_SmithCorrelated( alpha, dotNL, dotNV );\n	float D = D_GGX( alpha, dotNH );\n	return F * ( G * D );\n}\nvec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {\n	const float LUT_SIZE = 64.0;\n	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;\n	const float LUT_BIAS = 0.5 / LUT_SIZE;\n	float dotNV = saturate( dot( N, V ) );\n	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );\n	uv = uv * LUT_SCALE + LUT_BIAS;\n	return uv;\n}\nfloat LTC_ClippedSphereFormFactor( const in vec3 f ) {\n	float l = length( f );\n	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );\n}\nvec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {\n	float x = dot( v1, v2 );\n	float y = abs( x );\n	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;\n	float b = 3.4175940 + ( 4.1616724 + y ) * y;\n	float v = a / b;\n	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;\n	return cross( v1, v2 ) * theta_sintheta;\n}\nvec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {\n	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];\n	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];\n	vec3 lightNormal = cross( v1, v2 );\n	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );\n	vec3 T1, T2;\n	T1 = normalize( V - N * dot( V, N ) );\n	T2 = - cross( N, T1 );\n	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );\n	vec3 coords[ 4 ];\n	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );\n	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );\n	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );\n	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );\n	coords[ 0 ] = normalize( coords[ 0 ] );\n	coords[ 1 ] = normalize( coords[ 1 ] );\n	coords[ 2 ] = normalize( coords[ 2 ] );\n	coords[ 3 ] = normalize( coords[ 3 ] );\n	vec3 vectorFormFactor = vec3( 0.0 );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );\n	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );\n	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );\n	return vec3( result );\n}\nvec3 BRDF_Specular_GGX_Environment( const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float roughness ) {\n	float dotNV = saturate( dot( normal, viewDir ) );\n	vec2 brdf = integrateSpecularBRDF( dotNV, roughness );\n	return specularColor * brdf.x + brdf.y;\n}\nvoid BRDF_Specular_Multiscattering_Environment( const in GeometricContext geometry, const in vec3 specularColor, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {\n	float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );\n	vec3 F = F_Schlick_RoughnessDependent( specularColor, dotNV, roughness );\n	vec2 brdf = integrateSpecularBRDF( dotNV, roughness );\n	vec3 FssEss = F * brdf.x + brdf.y;\n	float Ess = brdf.x + brdf.y;\n	float Ems = 1.0 - Ess;\n	vec3 Favg = specularColor + ( 1.0 - specularColor ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );\n	singleScatter += FssEss;\n	multiScatter += Fms * Ems;\n}\nfloat G_BlinnPhong_Implicit( ) {\n	return 0.25;\n}\nfloat D_BlinnPhong( const in float shininess, const in float dotNH ) {\n	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );\n}\nvec3 BRDF_Specular_BlinnPhong( const in IncidentLight incidentLight, const in GeometricContext geometry, const in vec3 specularColor, const in float shininess ) {\n	vec3 halfDir = normalize( incidentLight.direction + geometry.viewDir );\n	float dotNH = saturate( dot( geometry.normal, halfDir ) );\n	float dotLH = saturate( dot( incidentLight.direction, halfDir ) );\n	vec3 F = F_Schlick( specularColor, dotLH );\n	float G = G_BlinnPhong_Implicit( );\n	float D = D_BlinnPhong( shininess, dotNH );\n	return F * ( G * D );\n}\nfloat GGXRoughnessToBlinnExponent( const in float ggxRoughness ) {\n	return ( 2.0 / pow2( ggxRoughness + 0.0001 ) - 2.0 );\n}\nfloat BlinnExponentToGGXRoughness( const in float blinnExponent ) {\n	return sqrt( 2.0 / ( blinnExponent + 2.0 ) );\n}\n#if defined( USE_SHEEN )\nfloat D_Charlie(float roughness, float NoH) {\n	float invAlpha = 1.0 / roughness;\n	float cos2h = NoH * NoH;\n	float sin2h = max(1.0 - cos2h, 0.0078125);	return (2.0 + invAlpha) * pow(sin2h, invAlpha * 0.5) / (2.0 * PI);\n}\nfloat V_Neubelt(float NoV, float NoL) {\n	return saturate(1.0 / (4.0 * (NoL + NoV - NoL * NoV)));\n}\nvec3 BRDF_Specular_Sheen( const in float roughness, const in vec3 L, const in GeometricContext geometry, vec3 specularColor ) {\n	vec3 N = geometry.normal;\n	vec3 V = geometry.viewDir;\n	vec3 H = normalize( V + L );\n	float dotNH = saturate( dot( N, H ) );\n	return specularColor * D_Charlie( roughness, dotNH ) * V_Neubelt( dot(N, V), dot(N, L) );\n}\n#endif",
	bumpmap_pars_fragment: "#ifdef USE_BUMPMAP\n	uniform sampler2D bumpMap;\n	uniform float bumpScale;\n	vec2 dHdxy_fwd() {\n		vec2 dSTdx = dFdx( vUv );\n		vec2 dSTdy = dFdy( vUv );\n		float Hll = bumpScale * texture2D( bumpMap, vUv ).x;\n		float dBx = bumpScale * texture2D( bumpMap, vUv + dSTdx ).x - Hll;\n		float dBy = bumpScale * texture2D( bumpMap, vUv + dSTdy ).x - Hll;\n		return vec2( dBx, dBy );\n	}\n	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {\n		vec3 vSigmaX = vec3( dFdx( surf_pos.x ), dFdx( surf_pos.y ), dFdx( surf_pos.z ) );\n		vec3 vSigmaY = vec3( dFdy( surf_pos.x ), dFdy( surf_pos.y ), dFdy( surf_pos.z ) );\n		vec3 vN = surf_norm;\n		vec3 R1 = cross( vSigmaY, vN );\n		vec3 R2 = cross( vN, vSigmaX );\n		float fDet = dot( vSigmaX, R1 ) * faceDirection;\n		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );\n		return normalize( abs( fDet ) * surf_norm - vGrad );\n	}\n#endif",
	clipping_planes_fragment: "#if NUM_CLIPPING_PLANES > 0\n	vec4 plane;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {\n		plane = clippingPlanes[ i ];\n		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;\n	}\n	#pragma unroll_loop_end\n	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES\n		bool clipped = true;\n		#pragma unroll_loop_start\n		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {\n			plane = clippingPlanes[ i ];\n			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;\n		}\n		#pragma unroll_loop_end\n		if ( clipped ) discard;\n	#endif\n#endif",
	clipping_planes_pars_fragment: "#if NUM_CLIPPING_PLANES > 0\n	varying vec3 vClipPosition;\n	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];\n#endif",
	clipping_planes_pars_vertex: "#if NUM_CLIPPING_PLANES > 0\n	varying vec3 vClipPosition;\n#endif",
	clipping_planes_vertex: "#if NUM_CLIPPING_PLANES > 0\n	vClipPosition = - mvPosition.xyz;\n#endif",
	color_fragment: "#if defined( USE_COLOR_ALPHA )\n	diffuseColor *= vColor;\n#elif defined( USE_COLOR )\n	diffuseColor.rgb *= vColor;\n#endif",
	color_pars_fragment: "#if defined( USE_COLOR_ALPHA )\n	varying vec4 vColor;\n#elif defined( USE_COLOR )\n	varying vec3 vColor;\n#endif",
	color_pars_vertex: "#if defined( USE_COLOR_ALPHA )\n	varying vec4 vColor;\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )\n	varying vec3 vColor;\n#endif",
	color_vertex: "#if defined( USE_COLOR_ALPHA )\n	vColor = vec4( 1.0 );\n#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )\n	vColor = vec3( 1.0 );\n#endif\n#ifdef USE_COLOR\n	vColor *= color;\n#endif\n#ifdef USE_INSTANCING_COLOR\n	vColor.xyz *= instanceColor.xyz;\n#endif",
	common: "#define PI 3.141592653589793\n#define PI2 6.283185307179586\n#define PI_HALF 1.5707963267948966\n#define RECIPROCAL_PI 0.3183098861837907\n#define RECIPROCAL_PI2 0.15915494309189535\n#define EPSILON 1e-6\n#ifndef saturate\n#define saturate(a) clamp( a, 0.0, 1.0 )\n#endif\n#define whiteComplement(a) ( 1.0 - saturate( a ) )\nfloat pow2( const in float x ) { return x*x; }\nfloat pow3( const in float x ) { return x*x*x; }\nfloat pow4( const in float x ) { float x2 = x*x; return x2*x2; }\nfloat average( const in vec3 color ) { return dot( color, vec3( 0.3333 ) ); }\nhighp float rand( const in vec2 uv ) {\n	const highp float a = 12.9898, b = 78.233, c = 43758.5453;\n	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );\n	return fract(sin(sn) * c);\n}\n#ifdef HIGH_PRECISION\n	float precisionSafeLength( vec3 v ) { return length( v ); }\n#else\n	float max3( vec3 v ) { return max( max( v.x, v.y ), v.z ); }\n	float precisionSafeLength( vec3 v ) {\n		float maxComponent = max3( abs( v ) );\n		return length( v / maxComponent ) * maxComponent;\n	}\n#endif\nstruct IncidentLight {\n	vec3 color;\n	vec3 direction;\n	bool visible;\n};\nstruct ReflectedLight {\n	vec3 directDiffuse;\n	vec3 directSpecular;\n	vec3 indirectDiffuse;\n	vec3 indirectSpecular;\n};\nstruct GeometricContext {\n	vec3 position;\n	vec3 normal;\n	vec3 viewDir;\n#ifdef CLEARCOAT\n	vec3 clearcoatNormal;\n#endif\n};\nvec3 transformDirection( in vec3 dir, in mat4 matrix ) {\n	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );\n}\nvec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {\n	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );\n}\nvec3 projectOnPlane(in vec3 point, in vec3 pointOnPlane, in vec3 planeNormal ) {\n	float distance = dot( planeNormal, point - pointOnPlane );\n	return - distance * planeNormal + point;\n}\nfloat sideOfPlane( in vec3 point, in vec3 pointOnPlane, in vec3 planeNormal ) {\n	return sign( dot( point - pointOnPlane, planeNormal ) );\n}\nvec3 linePlaneIntersect( in vec3 pointOnLine, in vec3 lineDirection, in vec3 pointOnPlane, in vec3 planeNormal ) {\n	return lineDirection * ( dot( planeNormal, pointOnPlane - pointOnLine ) / dot( planeNormal, lineDirection ) ) + pointOnLine;\n}\nmat3 transposeMat3( const in mat3 m ) {\n	mat3 tmp;\n	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );\n	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );\n	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );\n	return tmp;\n}\nfloat linearToRelativeLuminance( const in vec3 color ) {\n	vec3 weights = vec3( 0.2126, 0.7152, 0.0722 );\n	return dot( weights, color.rgb );\n}\nbool isPerspectiveMatrix( mat4 m ) {\n	return m[ 2 ][ 3 ] == - 1.0;\n}\nvec2 equirectUv( in vec3 dir ) {\n	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;\n	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;\n	return vec2( u, v );\n}",
	cube_uv_reflection_fragment: "#ifdef ENVMAP_TYPE_CUBE_UV\n	#define cubeUV_maxMipLevel 8.0\n	#define cubeUV_minMipLevel 4.0\n	#define cubeUV_maxTileSize 256.0\n	#define cubeUV_minTileSize 16.0\n	float getFace( vec3 direction ) {\n		vec3 absDirection = abs( direction );\n		float face = - 1.0;\n		if ( absDirection.x > absDirection.z ) {\n			if ( absDirection.x > absDirection.y )\n				face = direction.x > 0.0 ? 0.0 : 3.0;\n			else\n				face = direction.y > 0.0 ? 1.0 : 4.0;\n		} else {\n			if ( absDirection.z > absDirection.y )\n				face = direction.z > 0.0 ? 2.0 : 5.0;\n			else\n				face = direction.y > 0.0 ? 1.0 : 4.0;\n		}\n		return face;\n	}\n	vec2 getUV( vec3 direction, float face ) {\n		vec2 uv;\n		if ( face == 0.0 ) {\n			uv = vec2( direction.z, direction.y ) / abs( direction.x );\n		} else if ( face == 1.0 ) {\n			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );\n		} else if ( face == 2.0 ) {\n			uv = vec2( - direction.x, direction.y ) / abs( direction.z );\n		} else if ( face == 3.0 ) {\n			uv = vec2( - direction.z, direction.y ) / abs( direction.x );\n		} else if ( face == 4.0 ) {\n			uv = vec2( - direction.x, direction.z ) / abs( direction.y );\n		} else {\n			uv = vec2( direction.x, direction.y ) / abs( direction.z );\n		}\n		return 0.5 * ( uv + 1.0 );\n	}\n	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {\n		float face = getFace( direction );\n		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );\n		mipInt = max( mipInt, cubeUV_minMipLevel );\n		float faceSize = exp2( mipInt );\n		float texelSize = 1.0 / ( 3.0 * cubeUV_maxTileSize );\n		vec2 uv = getUV( direction, face ) * ( faceSize - 1.0 );\n		vec2 f = fract( uv );\n		uv += 0.5 - f;\n		if ( face > 2.0 ) {\n			uv.y += faceSize;\n			face -= 3.0;\n		}\n		uv.x += face * faceSize;\n		if ( mipInt < cubeUV_maxMipLevel ) {\n			uv.y += 2.0 * cubeUV_maxTileSize;\n		}\n		uv.y += filterInt * 2.0 * cubeUV_minTileSize;\n		uv.x += 3.0 * max( 0.0, cubeUV_maxTileSize - 2.0 * faceSize );\n		uv *= texelSize;\n		vec3 tl = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;\n		uv.x += texelSize;\n		vec3 tr = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;\n		uv.y += texelSize;\n		vec3 br = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;\n		uv.x -= texelSize;\n		vec3 bl = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;\n		vec3 tm = mix( tl, tr, f.x );\n		vec3 bm = mix( bl, br, f.x );\n		return mix( tm, bm, f.y );\n	}\n	#define r0 1.0\n	#define v0 0.339\n	#define m0 - 2.0\n	#define r1 0.8\n	#define v1 0.276\n	#define m1 - 1.0\n	#define r4 0.4\n	#define v4 0.046\n	#define m4 2.0\n	#define r5 0.305\n	#define v5 0.016\n	#define m5 3.0\n	#define r6 0.21\n	#define v6 0.0038\n	#define m6 4.0\n	float roughnessToMip( float roughness ) {\n		float mip = 0.0;\n		if ( roughness >= r1 ) {\n			mip = ( r0 - roughness ) * ( m1 - m0 ) / ( r0 - r1 ) + m0;\n		} else if ( roughness >= r4 ) {\n			mip = ( r1 - roughness ) * ( m4 - m1 ) / ( r1 - r4 ) + m1;\n		} else if ( roughness >= r5 ) {\n			mip = ( r4 - roughness ) * ( m5 - m4 ) / ( r4 - r5 ) + m4;\n		} else if ( roughness >= r6 ) {\n			mip = ( r5 - roughness ) * ( m6 - m5 ) / ( r5 - r6 ) + m5;\n		} else {\n			mip = - 2.0 * log2( 1.16 * roughness );		}\n		return mip;\n	}\n	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {\n		float mip = clamp( roughnessToMip( roughness ), m0, cubeUV_maxMipLevel );\n		float mipF = fract( mip );\n		float mipInt = floor( mip );\n		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );\n		if ( mipF == 0.0 ) {\n			return vec4( color0, 1.0 );\n		} else {\n			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );\n			return vec4( mix( color0, color1, mipF ), 1.0 );\n		}\n	}\n#endif",
	defaultnormal_vertex: "vec3 transformedNormal = objectNormal;\n#ifdef USE_INSTANCING\n	mat3 m = mat3( instanceMatrix );\n	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );\n	transformedNormal = m * transformedNormal;\n#endif\ntransformedNormal = normalMatrix * transformedNormal;\n#ifdef FLIP_SIDED\n	transformedNormal = - transformedNormal;\n#endif\n#ifdef USE_TANGENT\n	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;\n	#ifdef FLIP_SIDED\n		transformedTangent = - transformedTangent;\n	#endif\n#endif",
	displacementmap_pars_vertex: "#ifdef USE_DISPLACEMENTMAP\n	uniform sampler2D displacementMap;\n	uniform float displacementScale;\n	uniform float displacementBias;\n#endif",
	displacementmap_vertex: "#ifdef USE_DISPLACEMENTMAP\n	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );\n#endif",
	emissivemap_fragment: "#ifdef USE_EMISSIVEMAP\n	vec4 emissiveColor = texture2D( emissiveMap, vUv );\n	emissiveColor.rgb = emissiveMapTexelToLinear( emissiveColor ).rgb;\n	totalEmissiveRadiance *= emissiveColor.rgb;\n#endif",
	emissivemap_pars_fragment: "#ifdef USE_EMISSIVEMAP\n	uniform sampler2D emissiveMap;\n#endif",
	encodings_fragment: "gl_FragColor = linearToOutputTexel( gl_FragColor );",
	encodings_pars_fragment: "\nvec4 LinearToLinear( in vec4 value ) {\n	return value;\n}\nvec4 GammaToLinear( in vec4 value, in float gammaFactor ) {\n	return vec4( pow( value.rgb, vec3( gammaFactor ) ), value.a );\n}\nvec4 LinearToGamma( in vec4 value, in float gammaFactor ) {\n	return vec4( pow( value.rgb, vec3( 1.0 / gammaFactor ) ), value.a );\n}\nvec4 sRGBToLinear( in vec4 value ) {\n	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );\n}\nvec4 LinearTosRGB( in vec4 value ) {\n	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );\n}\nvec4 RGBEToLinear( in vec4 value ) {\n	return vec4( value.rgb * exp2( value.a * 255.0 - 128.0 ), 1.0 );\n}\nvec4 LinearToRGBE( in vec4 value ) {\n	float maxComponent = max( max( value.r, value.g ), value.b );\n	float fExp = clamp( ceil( log2( maxComponent ) ), -128.0, 127.0 );\n	return vec4( value.rgb / exp2( fExp ), ( fExp + 128.0 ) / 255.0 );\n}\nvec4 RGBMToLinear( in vec4 value, in float maxRange ) {\n	return vec4( value.rgb * value.a * maxRange, 1.0 );\n}\nvec4 LinearToRGBM( in vec4 value, in float maxRange ) {\n	float maxRGB = max( value.r, max( value.g, value.b ) );\n	float M = clamp( maxRGB / maxRange, 0.0, 1.0 );\n	M = ceil( M * 255.0 ) / 255.0;\n	return vec4( value.rgb / ( M * maxRange ), M );\n}\nvec4 RGBDToLinear( in vec4 value, in float maxRange ) {\n	return vec4( value.rgb * ( ( maxRange / 255.0 ) / value.a ), 1.0 );\n}\nvec4 LinearToRGBD( in vec4 value, in float maxRange ) {\n	float maxRGB = max( value.r, max( value.g, value.b ) );\n	float D = max( maxRange / maxRGB, 1.0 );\n	D = clamp( floor( D ) / 255.0, 0.0, 1.0 );\n	return vec4( value.rgb * ( D * ( 255.0 / maxRange ) ), D );\n}\nconst mat3 cLogLuvM = mat3( 0.2209, 0.3390, 0.4184, 0.1138, 0.6780, 0.7319, 0.0102, 0.1130, 0.2969 );\nvec4 LinearToLogLuv( in vec4 value ) {\n	vec3 Xp_Y_XYZp = cLogLuvM * value.rgb;\n	Xp_Y_XYZp = max( Xp_Y_XYZp, vec3( 1e-6, 1e-6, 1e-6 ) );\n	vec4 vResult;\n	vResult.xy = Xp_Y_XYZp.xy / Xp_Y_XYZp.z;\n	float Le = 2.0 * log2(Xp_Y_XYZp.y) + 127.0;\n	vResult.w = fract( Le );\n	vResult.z = ( Le - ( floor( vResult.w * 255.0 ) ) / 255.0 ) / 255.0;\n	return vResult;\n}\nconst mat3 cLogLuvInverseM = mat3( 6.0014, -2.7008, -1.7996, -1.3320, 3.1029, -5.7721, 0.3008, -1.0882, 5.6268 );\nvec4 LogLuvToLinear( in vec4 value ) {\n	float Le = value.z * 255.0 + value.w;\n	vec3 Xp_Y_XYZp;\n	Xp_Y_XYZp.y = exp2( ( Le - 127.0 ) / 2.0 );\n	Xp_Y_XYZp.z = Xp_Y_XYZp.y / value.y;\n	Xp_Y_XYZp.x = value.x * Xp_Y_XYZp.z;\n	vec3 vRGB = cLogLuvInverseM * Xp_Y_XYZp.rgb;\n	return vec4( max( vRGB, 0.0 ), 1.0 );\n}",
	envmap_fragment: "#ifdef USE_ENVMAP\n	#ifdef ENV_WORLDPOS\n		vec3 cameraToFrag;\n		if ( isOrthographic ) {\n			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n		} else {\n			cameraToFrag = normalize( vWorldPosition - cameraPosition );\n		}\n		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );\n		#ifdef ENVMAP_MODE_REFLECTION\n			vec3 reflectVec = reflect( cameraToFrag, worldNormal );\n		#else\n			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );\n		#endif\n	#else\n		vec3 reflectVec = vReflect;\n	#endif\n	#ifdef ENVMAP_TYPE_CUBE\n		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );\n	#elif defined( ENVMAP_TYPE_CUBE_UV )\n		vec4 envColor = textureCubeUV( envMap, reflectVec, 0.0 );\n	#else\n		vec4 envColor = vec4( 0.0 );\n	#endif\n	#ifndef ENVMAP_TYPE_CUBE_UV\n		envColor = envMapTexelToLinear( envColor );\n	#endif\n	#ifdef ENVMAP_BLENDING_MULTIPLY\n		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );\n	#elif defined( ENVMAP_BLENDING_MIX )\n		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );\n	#elif defined( ENVMAP_BLENDING_ADD )\n		outgoingLight += envColor.xyz * specularStrength * reflectivity;\n	#endif\n#endif",
	envmap_common_pars_fragment: "#ifdef USE_ENVMAP\n	uniform float envMapIntensity;\n	uniform float flipEnvMap;\n	uniform int maxMipLevel;\n	#ifdef ENVMAP_TYPE_CUBE\n		uniform samplerCube envMap;\n	#else\n		uniform sampler2D envMap;\n	#endif\n	\n#endif",
	envmap_pars_fragment: "#ifdef USE_ENVMAP\n	uniform float reflectivity;\n	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG )\n		#define ENV_WORLDPOS\n	#endif\n	#ifdef ENV_WORLDPOS\n		varying vec3 vWorldPosition;\n		uniform float refractionRatio;\n	#else\n		varying vec3 vReflect;\n	#endif\n#endif",
	envmap_pars_vertex: "#ifdef USE_ENVMAP\n	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) ||defined( PHONG )\n		#define ENV_WORLDPOS\n	#endif\n	#ifdef ENV_WORLDPOS\n		\n		varying vec3 vWorldPosition;\n	#else\n		varying vec3 vReflect;\n		uniform float refractionRatio;\n	#endif\n#endif",
	envmap_physical_pars_fragment: "#if defined( USE_ENVMAP )\n	#ifdef ENVMAP_MODE_REFRACTION\n		uniform float refractionRatio;\n	#endif\n	vec3 getLightProbeIndirectIrradiance( const in GeometricContext geometry, const in int maxMIPLevel ) {\n		vec3 worldNormal = inverseTransformDirection( geometry.normal, viewMatrix );\n		#ifdef ENVMAP_TYPE_CUBE\n			vec3 queryVec = vec3( flipEnvMap * worldNormal.x, worldNormal.yz );\n			#ifdef TEXTURE_LOD_EXT\n				vec4 envMapColor = textureCubeLodEXT( envMap, queryVec, float( maxMIPLevel ) );\n			#else\n				vec4 envMapColor = textureCube( envMap, queryVec, float( maxMIPLevel ) );\n			#endif\n			envMapColor.rgb = envMapTexelToLinear( envMapColor ).rgb;\n		#elif defined( ENVMAP_TYPE_CUBE_UV )\n			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );\n		#else\n			vec4 envMapColor = vec4( 0.0 );\n		#endif\n		return PI * envMapColor.rgb * envMapIntensity;\n	}\n	float getSpecularMIPLevel( const in float roughness, const in int maxMIPLevel ) {\n		float maxMIPLevelScalar = float( maxMIPLevel );\n		float sigma = PI * roughness * roughness / ( 1.0 + roughness );\n		float desiredMIPLevel = maxMIPLevelScalar + log2( sigma );\n		return clamp( desiredMIPLevel, 0.0, maxMIPLevelScalar );\n	}\n	vec3 getLightProbeIndirectRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in int maxMIPLevel ) {\n		#ifdef ENVMAP_MODE_REFLECTION\n			vec3 reflectVec = reflect( -viewDir, normal );\n			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );\n		#else\n			vec3 reflectVec = refract( -viewDir, normal, refractionRatio );\n		#endif\n		reflectVec = inverseTransformDirection( reflectVec, viewMatrix );\n		float specularMIPLevel = getSpecularMIPLevel( roughness, maxMIPLevel );\n		#ifdef ENVMAP_TYPE_CUBE\n			vec3 queryReflectVec = vec3( flipEnvMap * reflectVec.x, reflectVec.yz );\n			#ifdef TEXTURE_LOD_EXT\n				vec4 envMapColor = textureCubeLodEXT( envMap, queryReflectVec, specularMIPLevel );\n			#else\n				vec4 envMapColor = textureCube( envMap, queryReflectVec, specularMIPLevel );\n			#endif\n			envMapColor.rgb = envMapTexelToLinear( envMapColor ).rgb;\n		#elif defined( ENVMAP_TYPE_CUBE_UV )\n			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );\n		#endif\n		return envMapColor.rgb * envMapIntensity;\n	}\n#endif",
	envmap_vertex: "#ifdef USE_ENVMAP\n	#ifdef ENV_WORLDPOS\n		vWorldPosition = worldPosition.xyz;\n	#else\n		vec3 cameraToVertex;\n		if ( isOrthographic ) {\n			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );\n		} else {\n			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );\n		}\n		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n		#ifdef ENVMAP_MODE_REFLECTION\n			vReflect = reflect( cameraToVertex, worldNormal );\n		#else\n			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );\n		#endif\n	#endif\n#endif",
	fog_vertex: "#ifdef USE_FOG\n	fogDepth = - mvPosition.z;\n#endif",
	fog_pars_vertex: "#ifdef USE_FOG\n	varying float fogDepth;\n#endif",
	fog_fragment: "#ifdef USE_FOG\n	#ifdef FOG_EXP2\n		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * fogDepth * fogDepth );\n	#else\n		float fogFactor = smoothstep( fogNear, fogFar, fogDepth );\n	#endif\n	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );\n#endif",
	fog_pars_fragment: "#ifdef USE_FOG\n	uniform vec3 fogColor;\n	varying float fogDepth;\n	#ifdef FOG_EXP2\n		uniform float fogDensity;\n	#else\n		uniform float fogNear;\n		uniform float fogFar;\n	#endif\n#endif",
	gradientmap_pars_fragment: "#ifdef USE_GRADIENTMAP\n	uniform sampler2D gradientMap;\n#endif\nvec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {\n	float dotNL = dot( normal, lightDirection );\n	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );\n	#ifdef USE_GRADIENTMAP\n		return texture2D( gradientMap, coord ).rgb;\n	#else\n		return ( coord.x < 0.7 ) ? vec3( 0.7 ) : vec3( 1.0 );\n	#endif\n}",
	lightmap_fragment: "#ifdef USE_LIGHTMAP\n	vec4 lightMapTexel= texture2D( lightMap, vUv2 );\n	reflectedLight.indirectDiffuse += PI * lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;\n#endif",
	lightmap_pars_fragment: "#ifdef USE_LIGHTMAP\n	uniform sampler2D lightMap;\n	uniform float lightMapIntensity;\n#endif",
	lights_lambert_vertex: "vec3 diffuse = vec3( 1.0 );\nGeometricContext geometry;\ngeometry.position = mvPosition.xyz;\ngeometry.normal = normalize( transformedNormal );\ngeometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( -mvPosition.xyz );\nGeometricContext backGeometry;\nbackGeometry.position = geometry.position;\nbackGeometry.normal = -geometry.normal;\nbackGeometry.viewDir = geometry.viewDir;\nvLightFront = vec3( 0.0 );\nvIndirectFront = vec3( 0.0 );\n#ifdef DOUBLE_SIDED\n	vLightBack = vec3( 0.0 );\n	vIndirectBack = vec3( 0.0 );\n#endif\nIncidentLight directLight;\nfloat dotNL;\nvec3 directLightColor_Diffuse;\nvIndirectFront += getAmbientLightIrradiance( ambientLightColor );\nvIndirectFront += getLightProbeIrradiance( lightProbe, geometry );\n#ifdef DOUBLE_SIDED\n	vIndirectBack += getAmbientLightIrradiance( ambientLightColor );\n	vIndirectBack += getLightProbeIrradiance( lightProbe, backGeometry );\n#endif\n#if NUM_POINT_LIGHTS > 0\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {\n		getPointDirectLightIrradiance( pointLights[ i ], geometry, directLight );\n		dotNL = dot( geometry.normal, directLight.direction );\n		directLightColor_Diffuse = PI * directLight.color;\n		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;\n		#ifdef DOUBLE_SIDED\n			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;\n		#endif\n	}\n	#pragma unroll_loop_end\n#endif\n#if NUM_SPOT_LIGHTS > 0\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {\n		getSpotDirectLightIrradiance( spotLights[ i ], geometry, directLight );\n		dotNL = dot( geometry.normal, directLight.direction );\n		directLightColor_Diffuse = PI * directLight.color;\n		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;\n		#ifdef DOUBLE_SIDED\n			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;\n		#endif\n	}\n	#pragma unroll_loop_end\n#endif\n#if NUM_DIR_LIGHTS > 0\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {\n		getDirectionalDirectLightIrradiance( directionalLights[ i ], geometry, directLight );\n		dotNL = dot( geometry.normal, directLight.direction );\n		directLightColor_Diffuse = PI * directLight.color;\n		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;\n		#ifdef DOUBLE_SIDED\n			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;\n		#endif\n	}\n	#pragma unroll_loop_end\n#endif\n#if NUM_HEMI_LIGHTS > 0\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {\n		vIndirectFront += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry );\n		#ifdef DOUBLE_SIDED\n			vIndirectBack += getHemisphereLightIrradiance( hemisphereLights[ i ], backGeometry );\n		#endif\n	}\n	#pragma unroll_loop_end\n#endif",
	lights_pars_begin: "uniform bool receiveShadow;\nuniform vec3 ambientLightColor;\nuniform vec3 lightProbe[ 9 ];\nvec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {\n	float x = normal.x, y = normal.y, z = normal.z;\n	vec3 result = shCoefficients[ 0 ] * 0.886227;\n	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;\n	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;\n	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;\n	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;\n	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;\n	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );\n	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;\n	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );\n	return result;\n}\nvec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in GeometricContext geometry ) {\n	vec3 worldNormal = inverseTransformDirection( geometry.normal, viewMatrix );\n	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );\n	return irradiance;\n}\nvec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {\n	vec3 irradiance = ambientLightColor;\n	#ifndef PHYSICALLY_CORRECT_LIGHTS\n		irradiance *= PI;\n	#endif\n	return irradiance;\n}\n#if NUM_DIR_LIGHTS > 0\n	struct DirectionalLight {\n		vec3 direction;\n		vec3 color;\n	};\n	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];\n	void getDirectionalDirectLightIrradiance( const in DirectionalLight directionalLight, const in GeometricContext geometry, out IncidentLight directLight ) {\n		directLight.color = directionalLight.color;\n		directLight.direction = directionalLight.direction;\n		directLight.visible = true;\n	}\n#endif\n#if NUM_POINT_LIGHTS > 0\n	struct PointLight {\n		vec3 position;\n		vec3 color;\n		float distance;\n		float decay;\n	};\n	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];\n	void getPointDirectLightIrradiance( const in PointLight pointLight, const in GeometricContext geometry, out IncidentLight directLight ) {\n		vec3 lVector = pointLight.position - geometry.position;\n		directLight.direction = normalize( lVector );\n		float lightDistance = length( lVector );\n		directLight.color = pointLight.color;\n		directLight.color *= punctualLightIntensityToIrradianceFactor( lightDistance, pointLight.distance, pointLight.decay );\n		directLight.visible = ( directLight.color != vec3( 0.0 ) );\n	}\n#endif\n#if NUM_SPOT_LIGHTS > 0\n	struct SpotLight {\n		vec3 position;\n		vec3 direction;\n		vec3 color;\n		float distance;\n		float decay;\n		float coneCos;\n		float penumbraCos;\n	};\n	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];\n	void getSpotDirectLightIrradiance( const in SpotLight spotLight, const in GeometricContext geometry, out IncidentLight directLight ) {\n		vec3 lVector = spotLight.position - geometry.position;\n		directLight.direction = normalize( lVector );\n		float lightDistance = length( lVector );\n		float angleCos = dot( directLight.direction, spotLight.direction );\n		if ( angleCos > spotLight.coneCos ) {\n			float spotEffect = smoothstep( spotLight.coneCos, spotLight.penumbraCos, angleCos );\n			directLight.color = spotLight.color;\n			directLight.color *= spotEffect * punctualLightIntensityToIrradianceFactor( lightDistance, spotLight.distance, spotLight.decay );\n			directLight.visible = true;\n		} else {\n			directLight.color = vec3( 0.0 );\n			directLight.visible = false;\n		}\n	}\n#endif\n#if NUM_RECT_AREA_LIGHTS > 0\n	struct RectAreaLight {\n		vec3 color;\n		vec3 position;\n		vec3 halfWidth;\n		vec3 halfHeight;\n	};\n	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;\n	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];\n#endif\n#if NUM_HEMI_LIGHTS > 0\n	struct HemisphereLight {\n		vec3 direction;\n		vec3 skyColor;\n		vec3 groundColor;\n	};\n	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];\n	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in GeometricContext geometry ) {\n		float dotNL = dot( geometry.normal, hemiLight.direction );\n		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;\n		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );\n		#ifndef PHYSICALLY_CORRECT_LIGHTS\n			irradiance *= PI;\n		#endif\n		return irradiance;\n	}\n#endif",
	lights_toon_fragment: "ToonMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;",
	lights_toon_pars_fragment: "varying vec3 vViewPosition;\n#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n#endif\nstruct ToonMaterial {\n	vec3 diffuseColor;\n};\nvoid RE_Direct_Toon( const in IncidentLight directLight, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n	vec3 irradiance = getGradientIrradiance( geometry.normal, directLight.direction ) * directLight.color;\n	#ifndef PHYSICALLY_CORRECT_LIGHTS\n		irradiance *= PI;\n	#endif\n	reflectedLight.directDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );\n}\n#define RE_Direct				RE_Direct_Toon\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon\n#define Material_LightProbeLOD( material )	(0)",
	lights_phong_fragment: "BlinnPhongMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb;\nmaterial.specularColor = specular;\nmaterial.specularShininess = shininess;\nmaterial.specularStrength = specularStrength;",
	lights_phong_pars_fragment: "varying vec3 vViewPosition;\n#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n#endif\nstruct BlinnPhongMaterial {\n	vec3 diffuseColor;\n	vec3 specularColor;\n	float specularShininess;\n	float specularStrength;\n};\nvoid RE_Direct_BlinnPhong( const in IncidentLight directLight, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );\n	vec3 irradiance = dotNL * directLight.color;\n	#ifndef PHYSICALLY_CORRECT_LIGHTS\n		irradiance *= PI;\n	#endif\n	reflectedLight.directDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );\n	reflectedLight.directSpecular += irradiance * BRDF_Specular_BlinnPhong( directLight, geometry, material.specularColor, material.specularShininess ) * material.specularStrength;\n}\nvoid RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );\n}\n#define RE_Direct				RE_Direct_BlinnPhong\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong\n#define Material_LightProbeLOD( material )	(0)",
	lights_physical_fragment: "PhysicalMaterial material;\nmaterial.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );\nvec3 dxy = max( abs( dFdx( geometryNormal ) ), abs( dFdy( geometryNormal ) ) );\nfloat geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );\nmaterial.specularRoughness = max( roughnessFactor, 0.0525 );material.specularRoughness += geometryRoughness;\nmaterial.specularRoughness = min( material.specularRoughness, 1.0 );\n#ifdef REFLECTIVITY\n	material.specularColor = mix( vec3( MAXIMUM_SPECULAR_COEFFICIENT * pow2( reflectivity ) ), diffuseColor.rgb, metalnessFactor );\n#else\n	material.specularColor = mix( vec3( DEFAULT_SPECULAR_COEFFICIENT ), diffuseColor.rgb, metalnessFactor );\n#endif\n#ifdef CLEARCOAT\n	material.clearcoat = clearcoat;\n	material.clearcoatRoughness = clearcoatRoughness;\n	#ifdef USE_CLEARCOATMAP\n		material.clearcoat *= texture2D( clearcoatMap, vUv ).x;\n	#endif\n	#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vUv ).y;\n	#endif\n	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );\n	material.clearcoatRoughness += geometryRoughness;\n	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );\n#endif\n#ifdef USE_SHEEN\n	material.sheenColor = sheen;\n#endif",
	lights_physical_pars_fragment: "struct PhysicalMaterial {\n	vec3 diffuseColor;\n	float specularRoughness;\n	vec3 specularColor;\n#ifdef CLEARCOAT\n	float clearcoat;\n	float clearcoatRoughness;\n#endif\n#ifdef USE_SHEEN\n	vec3 sheenColor;\n#endif\n};\n#define MAXIMUM_SPECULAR_COEFFICIENT 0.16\n#define DEFAULT_SPECULAR_COEFFICIENT 0.04\nfloat clearcoatDHRApprox( const in float roughness, const in float dotNL ) {\n	return DEFAULT_SPECULAR_COEFFICIENT + ( 1.0 - DEFAULT_SPECULAR_COEFFICIENT ) * ( pow( 1.0 - dotNL, 5.0 ) * pow( 1.0 - roughness, 2.0 ) );\n}\n#if NUM_RECT_AREA_LIGHTS > 0\n	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n		vec3 normal = geometry.normal;\n		vec3 viewDir = geometry.viewDir;\n		vec3 position = geometry.position;\n		vec3 lightPos = rectAreaLight.position;\n		vec3 halfWidth = rectAreaLight.halfWidth;\n		vec3 halfHeight = rectAreaLight.halfHeight;\n		vec3 lightColor = rectAreaLight.color;\n		float roughness = material.specularRoughness;\n		vec3 rectCoords[ 4 ];\n		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;\n		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;\n		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;\n		vec2 uv = LTC_Uv( normal, viewDir, roughness );\n		vec4 t1 = texture2D( ltc_1, uv );\n		vec4 t2 = texture2D( ltc_2, uv );\n		mat3 mInv = mat3(\n			vec3( t1.x, 0, t1.y ),\n			vec3(    0, 1,    0 ),\n			vec3( t1.z, 0, t1.w )\n		);\n		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );\n		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );\n		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );\n	}\n#endif\nvoid RE_Direct_Physical( const in IncidentLight directLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );\n	vec3 irradiance = dotNL * directLight.color;\n	#ifndef PHYSICALLY_CORRECT_LIGHTS\n		irradiance *= PI;\n	#endif\n	#ifdef CLEARCOAT\n		float ccDotNL = saturate( dot( geometry.clearcoatNormal, directLight.direction ) );\n		vec3 ccIrradiance = ccDotNL * directLight.color;\n		#ifndef PHYSICALLY_CORRECT_LIGHTS\n			ccIrradiance *= PI;\n		#endif\n		float clearcoatDHR = material.clearcoat * clearcoatDHRApprox( material.clearcoatRoughness, ccDotNL );\n		reflectedLight.directSpecular += ccIrradiance * material.clearcoat * BRDF_Specular_GGX( directLight, geometry.viewDir, geometry.clearcoatNormal, vec3( DEFAULT_SPECULAR_COEFFICIENT ), material.clearcoatRoughness );\n	#else\n		float clearcoatDHR = 0.0;\n	#endif\n	#ifdef USE_SHEEN\n		reflectedLight.directSpecular += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Specular_Sheen(\n			material.specularRoughness,\n			directLight.direction,\n			geometry,\n			material.sheenColor\n		);\n	#else\n		reflectedLight.directSpecular += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Specular_GGX( directLight, geometry.viewDir, geometry.normal, material.specularColor, material.specularRoughness);\n	#endif\n	reflectedLight.directDiffuse += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {\n	reflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );\n}\nvoid RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {\n	#ifdef CLEARCOAT\n		float ccDotNV = saturate( dot( geometry.clearcoatNormal, geometry.viewDir ) );\n		reflectedLight.indirectSpecular += clearcoatRadiance * material.clearcoat * BRDF_Specular_GGX_Environment( geometry.viewDir, geometry.clearcoatNormal, vec3( DEFAULT_SPECULAR_COEFFICIENT ), material.clearcoatRoughness );\n		float ccDotNL = ccDotNV;\n		float clearcoatDHR = material.clearcoat * clearcoatDHRApprox( material.clearcoatRoughness, ccDotNL );\n	#else\n		float clearcoatDHR = 0.0;\n	#endif\n	float clearcoatInv = 1.0 - clearcoatDHR;\n	vec3 singleScattering = vec3( 0.0 );\n	vec3 multiScattering = vec3( 0.0 );\n	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;\n	BRDF_Specular_Multiscattering_Environment( geometry, material.specularColor, material.specularRoughness, singleScattering, multiScattering );\n	vec3 diffuse = material.diffuseColor * ( 1.0 - ( singleScattering + multiScattering ) );\n	reflectedLight.indirectSpecular += clearcoatInv * radiance * singleScattering;\n	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;\n	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;\n}\n#define RE_Direct				RE_Direct_Physical\n#define RE_Direct_RectArea		RE_Direct_RectArea_Physical\n#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical\n#define RE_IndirectSpecular		RE_IndirectSpecular_Physical\nfloat computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {\n	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );\n}",
	lights_fragment_begin: "\nGeometricContext geometry;\ngeometry.position = - vViewPosition;\ngeometry.normal = normal;\ngeometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );\n#ifdef CLEARCOAT\n	geometry.clearcoatNormal = clearcoatNormal;\n#endif\nIncidentLight directLight;\n#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )\n	PointLight pointLight;\n	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0\n	PointLightShadow pointLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {\n		pointLight = pointLights[ i ];\n		getPointDirectLightIrradiance( pointLight, geometry, directLight );\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )\n		pointLightShadow = pointLightShadows[ i ];\n		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometry, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )\n	SpotLight spotLight;\n	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0\n	SpotLightShadow spotLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {\n		spotLight = spotLights[ i ];\n		getSpotDirectLightIrradiance( spotLight, geometry, directLight );\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n		spotLightShadow = spotLightShadows[ i ];\n		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometry, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )\n	DirectionalLight directionalLight;\n	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0\n	DirectionalLightShadow directionalLightShadow;\n	#endif\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {\n		directionalLight = directionalLights[ i ];\n		getDirectionalDirectLightIrradiance( directionalLight, geometry, directLight );\n		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )\n		directionalLightShadow = directionalLightShadows[ i ];\n		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n		#endif\n		RE_Direct( directLight, geometry, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )\n	RectAreaLight rectAreaLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {\n		rectAreaLight = rectAreaLights[ i ];\n		RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );\n	}\n	#pragma unroll_loop_end\n#endif\n#if defined( RE_IndirectDiffuse )\n	vec3 iblIrradiance = vec3( 0.0 );\n	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );\n	irradiance += getLightProbeIrradiance( lightProbe, geometry );\n	#if ( NUM_HEMI_LIGHTS > 0 )\n		#pragma unroll_loop_start\n		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {\n			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry );\n		}\n		#pragma unroll_loop_end\n	#endif\n#endif\n#if defined( RE_IndirectSpecular )\n	vec3 radiance = vec3( 0.0 );\n	vec3 clearcoatRadiance = vec3( 0.0 );\n#endif",
	lights_fragment_maps: "#if defined( RE_IndirectDiffuse )\n	#ifdef USE_LIGHTMAP\n		vec4 lightMapTexel= texture2D( lightMap, vUv2 );\n		vec3 lightMapIrradiance = lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;\n		#ifndef PHYSICALLY_CORRECT_LIGHTS\n			lightMapIrradiance *= PI;\n		#endif\n		irradiance += lightMapIrradiance;\n	#endif\n	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )\n		iblIrradiance += getLightProbeIndirectIrradiance( geometry, maxMipLevel );\n	#endif\n#endif\n#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )\n	radiance += getLightProbeIndirectRadiance( geometry.viewDir, geometry.normal, material.specularRoughness, maxMipLevel );\n	#ifdef CLEARCOAT\n		clearcoatRadiance += getLightProbeIndirectRadiance( geometry.viewDir, geometry.clearcoatNormal, material.clearcoatRoughness, maxMipLevel );\n	#endif\n#endif",
	lights_fragment_end: "#if defined( RE_IndirectDiffuse )\n	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );\n#endif\n#if defined( RE_IndirectSpecular )\n	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );\n#endif",
	logdepthbuf_fragment: "#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )\n	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;\n#endif",
	logdepthbuf_pars_fragment: "#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )\n	uniform float logDepthBufFC;\n	varying float vFragDepth;\n	varying float vIsPerspective;\n#endif",
	logdepthbuf_pars_vertex: "#ifdef USE_LOGDEPTHBUF\n	#ifdef USE_LOGDEPTHBUF_EXT\n		varying float vFragDepth;\n		varying float vIsPerspective;\n	#else\n		uniform float logDepthBufFC;\n	#endif\n#endif",
	logdepthbuf_vertex: "#ifdef USE_LOGDEPTHBUF\n	#ifdef USE_LOGDEPTHBUF_EXT\n		vFragDepth = 1.0 + gl_Position.w;\n		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );\n	#else\n		if ( isPerspectiveMatrix( projectionMatrix ) ) {\n			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;\n			gl_Position.z *= gl_Position.w;\n		}\n	#endif\n#endif",
	map_fragment: "#ifdef USE_MAP\n	vec4 texelColor = texture2D( map, vUv );\n	texelColor = mapTexelToLinear( texelColor );\n	diffuseColor *= texelColor;\n#endif",
	map_pars_fragment: "#ifdef USE_MAP\n	uniform sampler2D map;\n#endif",
	map_particle_fragment: "#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;\n#endif\n#ifdef USE_MAP\n	vec4 mapTexel = texture2D( map, uv );\n	diffuseColor *= mapTexelToLinear( mapTexel );\n#endif\n#ifdef USE_ALPHAMAP\n	diffuseColor.a *= texture2D( alphaMap, uv ).g;\n#endif",
	map_particle_pars_fragment: "#if defined( USE_MAP ) || defined( USE_ALPHAMAP )\n	uniform mat3 uvTransform;\n#endif\n#ifdef USE_MAP\n	uniform sampler2D map;\n#endif\n#ifdef USE_ALPHAMAP\n	uniform sampler2D alphaMap;\n#endif",
	metalnessmap_fragment: "float metalnessFactor = metalness;\n#ifdef USE_METALNESSMAP\n	vec4 texelMetalness = texture2D( metalnessMap, vUv );\n	metalnessFactor *= texelMetalness.b;\n#endif",
	metalnessmap_pars_fragment: "#ifdef USE_METALNESSMAP\n	uniform sampler2D metalnessMap;\n#endif",
	morphnormal_vertex: "#ifdef USE_MORPHNORMALS\n	objectNormal *= morphTargetBaseInfluence;\n	objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];\n	objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];\n	objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];\n	objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];\n#endif",
	morphtarget_pars_vertex: "#ifdef USE_MORPHTARGETS\n	uniform float morphTargetBaseInfluence;\n	#ifndef USE_MORPHNORMALS\n		uniform float morphTargetInfluences[ 8 ];\n	#else\n		uniform float morphTargetInfluences[ 4 ];\n	#endif\n#endif",
	morphtarget_vertex: "#ifdef USE_MORPHTARGETS\n	transformed *= morphTargetBaseInfluence;\n	transformed += morphTarget0 * morphTargetInfluences[ 0 ];\n	transformed += morphTarget1 * morphTargetInfluences[ 1 ];\n	transformed += morphTarget2 * morphTargetInfluences[ 2 ];\n	transformed += morphTarget3 * morphTargetInfluences[ 3 ];\n	#ifndef USE_MORPHNORMALS\n		transformed += morphTarget4 * morphTargetInfluences[ 4 ];\n		transformed += morphTarget5 * morphTargetInfluences[ 5 ];\n		transformed += morphTarget6 * morphTargetInfluences[ 6 ];\n		transformed += morphTarget7 * morphTargetInfluences[ 7 ];\n	#endif\n#endif",
	normal_fragment_begin: "float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;\n#ifdef FLAT_SHADED\n	vec3 fdx = vec3( dFdx( vViewPosition.x ), dFdx( vViewPosition.y ), dFdx( vViewPosition.z ) );\n	vec3 fdy = vec3( dFdy( vViewPosition.x ), dFdy( vViewPosition.y ), dFdy( vViewPosition.z ) );\n	vec3 normal = normalize( cross( fdx, fdy ) );\n#else\n	vec3 normal = normalize( vNormal );\n	#ifdef DOUBLE_SIDED\n		normal = normal * faceDirection;\n	#endif\n	#ifdef USE_TANGENT\n		vec3 tangent = normalize( vTangent );\n		vec3 bitangent = normalize( vBitangent );\n		#ifdef DOUBLE_SIDED\n			tangent = tangent * faceDirection;\n			bitangent = bitangent * faceDirection;\n		#endif\n		#if defined( TANGENTSPACE_NORMALMAP ) || defined( USE_CLEARCOAT_NORMALMAP )\n			mat3 vTBN = mat3( tangent, bitangent, normal );\n		#endif\n	#endif\n#endif\nvec3 geometryNormal = normal;",
	normal_fragment_maps: "#ifdef OBJECTSPACE_NORMALMAP\n	normal = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;\n	#ifdef FLIP_SIDED\n		normal = - normal;\n	#endif\n	#ifdef DOUBLE_SIDED\n		normal = normal * faceDirection;\n	#endif\n	normal = normalize( normalMatrix * normal );\n#elif defined( TANGENTSPACE_NORMALMAP )\n	vec3 mapN = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;\n	mapN.xy *= normalScale;\n	#ifdef USE_TANGENT\n		normal = normalize( vTBN * mapN );\n	#else\n		normal = perturbNormal2Arb( -vViewPosition, normal, mapN, faceDirection );\n	#endif\n#elif defined( USE_BUMPMAP )\n	normal = perturbNormalArb( -vViewPosition, normal, dHdxy_fwd(), faceDirection );\n#endif",
	normalmap_pars_fragment: "#ifdef USE_NORMALMAP\n	uniform sampler2D normalMap;\n	uniform vec2 normalScale;\n#endif\n#ifdef OBJECTSPACE_NORMALMAP\n	uniform mat3 normalMatrix;\n#endif\n#if ! defined ( USE_TANGENT ) && ( defined ( TANGENTSPACE_NORMALMAP ) || defined ( USE_CLEARCOAT_NORMALMAP ) )\n	vec3 perturbNormal2Arb( vec3 eye_pos, vec3 surf_norm, vec3 mapN, float faceDirection ) {\n		vec3 q0 = vec3( dFdx( eye_pos.x ), dFdx( eye_pos.y ), dFdx( eye_pos.z ) );\n		vec3 q1 = vec3( dFdy( eye_pos.x ), dFdy( eye_pos.y ), dFdy( eye_pos.z ) );\n		vec2 st0 = dFdx( vUv.st );\n		vec2 st1 = dFdy( vUv.st );\n		vec3 N = surf_norm;\n		vec3 q1perp = cross( q1, N );\n		vec3 q0perp = cross( N, q0 );\n		vec3 T = q1perp * st0.x + q0perp * st1.x;\n		vec3 B = q1perp * st0.y + q0perp * st1.y;\n		float det = max( dot( T, T ), dot( B, B ) );\n		float scale = ( det == 0.0 ) ? 0.0 : faceDirection * inversesqrt( det );\n		return normalize( T * ( mapN.x * scale ) + B * ( mapN.y * scale ) + N * mapN.z );\n	}\n#endif",
	clearcoat_normal_fragment_begin: "#ifdef CLEARCOAT\n	vec3 clearcoatNormal = geometryNormal;\n#endif",
	clearcoat_normal_fragment_maps: "#ifdef USE_CLEARCOAT_NORMALMAP\n	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;\n	clearcoatMapN.xy *= clearcoatNormalScale;\n	#ifdef USE_TANGENT\n		clearcoatNormal = normalize( vTBN * clearcoatMapN );\n	#else\n		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );\n	#endif\n#endif",
	clearcoat_pars_fragment: "#ifdef USE_CLEARCOATMAP\n	uniform sampler2D clearcoatMap;\n#endif\n#ifdef USE_CLEARCOAT_ROUGHNESSMAP\n	uniform sampler2D clearcoatRoughnessMap;\n#endif\n#ifdef USE_CLEARCOAT_NORMALMAP\n	uniform sampler2D clearcoatNormalMap;\n	uniform vec2 clearcoatNormalScale;\n#endif",
	packing: "vec3 packNormalToRGB( const in vec3 normal ) {\n	return normalize( normal ) * 0.5 + 0.5;\n}\nvec3 unpackRGBToNormal( const in vec3 rgb ) {\n	return 2.0 * rgb.xyz - 1.0;\n}\nconst float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;\nconst vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );\nconst vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );\nconst float ShiftRight8 = 1. / 256.;\nvec4 packDepthToRGBA( const in float v ) {\n	vec4 r = vec4( fract( v * PackFactors ), v );\n	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;\n}\nfloat unpackRGBAToDepth( const in vec4 v ) {\n	return dot( v, UnpackFactors );\n}\nvec4 pack2HalfToRGBA( vec2 v ) {\n	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ));\n	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w);\n}\nvec2 unpackRGBATo2Half( vec4 v ) {\n	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );\n}\nfloat viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {\n	return ( viewZ + near ) / ( near - far );\n}\nfloat orthographicDepthToViewZ( const in float linearClipZ, const in float near, const in float far ) {\n	return linearClipZ * ( near - far ) - near;\n}\nfloat viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {\n	return (( near + viewZ ) * far ) / (( far - near ) * viewZ );\n}\nfloat perspectiveDepthToViewZ( const in float invClipZ, const in float near, const in float far ) {\n	return ( near * far ) / ( ( far - near ) * invClipZ - far );\n}",
	premultiplied_alpha_fragment: "#ifdef PREMULTIPLIED_ALPHA\n	gl_FragColor.rgb *= gl_FragColor.a;\n#endif",
	project_vertex: "vec4 mvPosition = vec4( transformed, 1.0 );\n#ifdef USE_INSTANCING\n	mvPosition = instanceMatrix * mvPosition;\n#endif\nmvPosition = modelViewMatrix * mvPosition;\ngl_Position = projectionMatrix * mvPosition;",
	dithering_fragment: "#ifdef DITHERING\n	gl_FragColor.rgb = dithering( gl_FragColor.rgb );\n#endif",
	dithering_pars_fragment: "#ifdef DITHERING\n	vec3 dithering( vec3 color ) {\n		float grid_position = rand( gl_FragCoord.xy );\n		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );\n		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );\n		return color + dither_shift_RGB;\n	}\n#endif",
	roughnessmap_fragment: "float roughnessFactor = roughness;\n#ifdef USE_ROUGHNESSMAP\n	vec4 texelRoughness = texture2D( roughnessMap, vUv );\n	roughnessFactor *= texelRoughness.g;\n#endif",
	roughnessmap_pars_fragment: "#ifdef USE_ROUGHNESSMAP\n	uniform sampler2D roughnessMap;\n#endif",
	shadowmap_pars_fragment: "#ifdef USE_SHADOWMAP\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];\n		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n		struct DirectionalLightShadow {\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_SPOT_LIGHT_SHADOWS > 0\n		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];\n		varying vec4 vSpotShadowCoord[ NUM_SPOT_LIGHT_SHADOWS ];\n		struct SpotLightShadow {\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];\n		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n		struct PointLightShadow {\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n			float shadowCameraNear;\n			float shadowCameraFar;\n		};\n		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n	#endif\n	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {\n		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );\n	}\n	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {\n		return unpackRGBATo2Half( texture2D( shadow, uv ) );\n	}\n	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){\n		float occlusion = 1.0;\n		vec2 distribution = texture2DDistribution( shadow, uv );\n		float hard_shadow = step( compare , distribution.x );\n		if (hard_shadow != 1.0 ) {\n			float distance = compare - distribution.x ;\n			float variance = max( 0.00000, distribution.y * distribution.y );\n			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );\n		}\n		return occlusion;\n	}\n	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {\n		float shadow = 1.0;\n		shadowCoord.xyz /= shadowCoord.w;\n		shadowCoord.z += shadowBias;\n		bvec4 inFrustumVec = bvec4 ( shadowCoord.x >= 0.0, shadowCoord.x <= 1.0, shadowCoord.y >= 0.0, shadowCoord.y <= 1.0 );\n		bool inFrustum = all( inFrustumVec );\n		bvec2 frustumTestVec = bvec2( inFrustum, shadowCoord.z <= 1.0 );\n		bool frustumTest = all( frustumTestVec );\n		if ( frustumTest ) {\n		#if defined( SHADOWMAP_TYPE_PCF )\n			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n			float dx0 = - texelSize.x * shadowRadius;\n			float dy0 = - texelSize.y * shadowRadius;\n			float dx1 = + texelSize.x * shadowRadius;\n			float dy1 = + texelSize.y * shadowRadius;\n			float dx2 = dx0 / 2.0;\n			float dy2 = dy0 / 2.0;\n			float dx3 = dx1 / 2.0;\n			float dy3 = dy1 / 2.0;\n			shadow = (\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )\n			) * ( 1.0 / 17.0 );\n		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )\n			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n			float dx = texelSize.x;\n			float dy = texelSize.y;\n			vec2 uv = shadowCoord.xy;\n			vec2 f = fract( uv * shadowMapSize + 0.5 );\n			uv -= f * texelSize;\n			shadow = (\n				texture2DCompare( shadowMap, uv, shadowCoord.z ) +\n				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +\n				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +\n				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ), \n					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),\n					 f.x ) +\n				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ), \n					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),\n					 f.x ) +\n				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ), \n					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),\n					 f.y ) +\n				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ), \n					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),\n					 f.y ) +\n				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ), \n						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),\n						  f.x ),\n					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ), \n						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),\n						  f.x ),\n					 f.y )\n			) * ( 1.0 / 9.0 );\n		#elif defined( SHADOWMAP_TYPE_VSM )\n			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );\n		#else\n			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );\n		#endif\n		}\n		return shadow;\n	}\n	vec2 cubeToUV( vec3 v, float texelSizeY ) {\n		vec3 absV = abs( v );\n		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );\n		absV *= scaleToCube;\n		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );\n		vec2 planar = v.xy;\n		float almostATexel = 1.5 * texelSizeY;\n		float almostOne = 1.0 - almostATexel;\n		if ( absV.z >= almostOne ) {\n			if ( v.z > 0.0 )\n				planar.x = 4.0 - v.x;\n		} else if ( absV.x >= almostOne ) {\n			float signX = sign( v.x );\n			planar.x = v.z * signX + 2.0 * signX;\n		} else if ( absV.y >= almostOne ) {\n			float signY = sign( v.y );\n			planar.x = v.x + 2.0 * signY + 2.0;\n			planar.y = v.z * signY - 2.0;\n		}\n		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );\n	}\n	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {\n		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );\n		vec3 lightToPosition = shadowCoord.xyz;\n		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;\n		vec3 bd3D = normalize( lightToPosition );\n		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )\n			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;\n			return (\n				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +\n				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +\n				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +\n				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +\n				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +\n				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +\n				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +\n				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +\n				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )\n			) * ( 1.0 / 9.0 );\n		#else\n			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );\n		#endif\n	}\n#endif",
	shadowmap_pars_vertex: "#ifdef USE_SHADOWMAP\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];\n		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];\n		struct DirectionalLightShadow {\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_SPOT_LIGHT_SHADOWS > 0\n		uniform mat4 spotShadowMatrix[ NUM_SPOT_LIGHT_SHADOWS ];\n		varying vec4 vSpotShadowCoord[ NUM_SPOT_LIGHT_SHADOWS ];\n		struct SpotLightShadow {\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n		};\n		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];\n		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];\n		struct PointLightShadow {\n			float shadowBias;\n			float shadowNormalBias;\n			float shadowRadius;\n			vec2 shadowMapSize;\n			float shadowCameraNear;\n			float shadowCameraFar;\n		};\n		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];\n	#endif\n#endif",
	shadowmap_vertex: "#ifdef USE_SHADOWMAP\n	#if NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SPOT_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0\n		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );\n		vec4 shadowWorldPosition;\n	#endif\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n		shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );\n		vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#if NUM_SPOT_LIGHT_SHADOWS > 0\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {\n		shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias, 0 );\n		vSpotShadowCoord[ i ] = spotShadowMatrix[ i ] * shadowWorldPosition;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n		shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );\n		vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;\n	}\n	#pragma unroll_loop_end\n	#endif\n#endif",
	shadowmask_pars_fragment: "float getShadowMask() {\n	float shadow = 1.0;\n	#ifdef USE_SHADOWMAP\n	#if NUM_DIR_LIGHT_SHADOWS > 0\n	DirectionalLightShadow directionalLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {\n		directionalLight = directionalLightShadows[ i ];\n		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#if NUM_SPOT_LIGHT_SHADOWS > 0\n	SpotLightShadow spotLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {\n		spotLight = spotLightShadows[ i ];\n		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#if NUM_POINT_LIGHT_SHADOWS > 0\n	PointLightShadow pointLight;\n	#pragma unroll_loop_start\n	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {\n		pointLight = pointLightShadows[ i ];\n		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;\n	}\n	#pragma unroll_loop_end\n	#endif\n	#endif\n	return shadow;\n}",
	skinbase_vertex: "#ifdef USE_SKINNING\n	mat4 boneMatX = getBoneMatrix( skinIndex.x );\n	mat4 boneMatY = getBoneMatrix( skinIndex.y );\n	mat4 boneMatZ = getBoneMatrix( skinIndex.z );\n	mat4 boneMatW = getBoneMatrix( skinIndex.w );\n#endif",
	skinning_pars_vertex: "#ifdef USE_SKINNING\n	uniform mat4 bindMatrix;\n	uniform mat4 bindMatrixInverse;\n	#ifdef BONE_TEXTURE\n		uniform highp sampler2D boneTexture;\n		uniform int boneTextureSize;\n		mat4 getBoneMatrix( const in float i ) {\n			float j = i * 4.0;\n			float x = mod( j, float( boneTextureSize ) );\n			float y = floor( j / float( boneTextureSize ) );\n			float dx = 1.0 / float( boneTextureSize );\n			float dy = 1.0 / float( boneTextureSize );\n			y = dy * ( y + 0.5 );\n			vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );\n			vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );\n			vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );\n			vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );\n			mat4 bone = mat4( v1, v2, v3, v4 );\n			return bone;\n		}\n	#else\n		uniform mat4 boneMatrices[ MAX_BONES ];\n		mat4 getBoneMatrix( const in float i ) {\n			mat4 bone = boneMatrices[ int(i) ];\n			return bone;\n		}\n	#endif\n#endif",
	skinning_vertex: "#ifdef USE_SKINNING\n	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );\n	vec4 skinned = vec4( 0.0 );\n	skinned += boneMatX * skinVertex * skinWeight.x;\n	skinned += boneMatY * skinVertex * skinWeight.y;\n	skinned += boneMatZ * skinVertex * skinWeight.z;\n	skinned += boneMatW * skinVertex * skinWeight.w;\n	transformed = ( bindMatrixInverse * skinned ).xyz;\n#endif",
	skinnormal_vertex: "#ifdef USE_SKINNING\n	mat4 skinMatrix = mat4( 0.0 );\n	skinMatrix += skinWeight.x * boneMatX;\n	skinMatrix += skinWeight.y * boneMatY;\n	skinMatrix += skinWeight.z * boneMatZ;\n	skinMatrix += skinWeight.w * boneMatW;\n	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;\n	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;\n	#ifdef USE_TANGENT\n		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;\n	#endif\n#endif",
	specularmap_fragment: "float specularStrength;\n#ifdef USE_SPECULARMAP\n	vec4 texelSpecular = texture2D( specularMap, vUv );\n	specularStrength = texelSpecular.r;\n#else\n	specularStrength = 1.0;\n#endif",
	specularmap_pars_fragment: "#ifdef USE_SPECULARMAP\n	uniform sampler2D specularMap;\n#endif",
	tonemapping_fragment: "#if defined( TONE_MAPPING )\n	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );\n#endif",
	tonemapping_pars_fragment: "#ifndef saturate\n#define saturate(a) clamp( a, 0.0, 1.0 )\n#endif\nuniform float toneMappingExposure;\nvec3 LinearToneMapping( vec3 color ) {\n	return toneMappingExposure * color;\n}\nvec3 ReinhardToneMapping( vec3 color ) {\n	color *= toneMappingExposure;\n	return saturate( color / ( vec3( 1.0 ) + color ) );\n}\nvec3 OptimizedCineonToneMapping( vec3 color ) {\n	color *= toneMappingExposure;\n	color = max( vec3( 0.0 ), color - 0.004 );\n	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );\n}\nvec3 RRTAndODTFit( vec3 v ) {\n	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;\n	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;\n	return a / b;\n}\nvec3 ACESFilmicToneMapping( vec3 color ) {\n	const mat3 ACESInputMat = mat3(\n		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),\n		vec3( 0.04823, 0.01566, 0.83777 )\n	);\n	const mat3 ACESOutputMat = mat3(\n		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),\n		vec3( -0.07367, -0.00605,  1.07602 )\n	);\n	color *= toneMappingExposure / 0.6;\n	color = ACESInputMat * color;\n	color = RRTAndODTFit( color );\n	color = ACESOutputMat * color;\n	return saturate( color );\n}\nvec3 CustomToneMapping( vec3 color ) { return color; }",
	transmissionmap_fragment: "#ifdef USE_TRANSMISSIONMAP\n	totalTransmission *= texture2D( transmissionMap, vUv ).r;\n#endif",
	transmissionmap_pars_fragment: "#ifdef USE_TRANSMISSIONMAP\n	uniform sampler2D transmissionMap;\n#endif",
	uv_pars_fragment: "#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )\n	varying vec2 vUv;\n#endif",
	uv_pars_vertex: "#ifdef USE_UV\n	#ifdef UVS_VERTEX_ONLY\n		vec2 vUv;\n	#else\n		varying vec2 vUv;\n	#endif\n	uniform mat3 uvTransform;\n#endif",
	uv_vertex: "#ifdef USE_UV\n	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n#endif",
	uv2_pars_fragment: "#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )\n	varying vec2 vUv2;\n#endif",
	uv2_pars_vertex: "#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )\n	attribute vec2 uv2;\n	varying vec2 vUv2;\n	uniform mat3 uv2Transform;\n#endif",
	uv2_vertex: "#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )\n	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;\n#endif",
	worldpos_vertex: "#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP )\n	vec4 worldPosition = vec4( transformed, 1.0 );\n	#ifdef USE_INSTANCING\n		worldPosition = instanceMatrix * worldPosition;\n	#endif\n	worldPosition = modelMatrix * worldPosition;\n#endif",
	background_frag: "uniform sampler2D t2D;\nvarying vec2 vUv;\nvoid main() {\n	vec4 texColor = texture2D( t2D, vUv );\n	gl_FragColor = mapTexelToLinear( texColor );\n	#include <tonemapping_fragment>\n	#include <encodings_fragment>\n}",
	background_vert: "varying vec2 vUv;\nuniform mat3 uvTransform;\nvoid main() {\n	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n	gl_Position = vec4( position.xy, 1.0, 1.0 );\n}",
	cube_frag: "#include <envmap_common_pars_fragment>\nuniform float opacity;\nvarying vec3 vWorldDirection;\n#include <cube_uv_reflection_fragment>\nvoid main() {\n	vec3 vReflect = vWorldDirection;\n	#include <envmap_fragment>\n	gl_FragColor = envColor;\n	gl_FragColor.a *= opacity;\n	#include <tonemapping_fragment>\n	#include <encodings_fragment>\n}",
	cube_vert: "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n	gl_Position.z = gl_Position.w;\n}",
	depth_frag: "#if DEPTH_PACKING == 3200\n	uniform float opacity;\n#endif\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n	#include <clipping_planes_fragment>\n	vec4 diffuseColor = vec4( 1.0 );\n	#if DEPTH_PACKING == 3200\n		diffuseColor.a = opacity;\n	#endif\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <logdepthbuf_fragment>\n	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;\n	#if DEPTH_PACKING == 3200\n		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );\n	#elif DEPTH_PACKING == 3201\n		gl_FragColor = packDepthToRGBA( fragCoordZ );\n	#endif\n}",
	depth_vert: "#include <common>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvarying vec2 vHighPrecisionZW;\nvoid main() {\n	#include <uv_vertex>\n	#include <skinbase_vertex>\n	#ifdef USE_DISPLACEMENTMAP\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vHighPrecisionZW = gl_Position.zw;\n}",
	distanceRGBA_frag: "#define DISTANCE\nuniform vec3 referencePosition;\nuniform float nearDistance;\nuniform float farDistance;\nvarying vec3 vWorldPosition;\n#include <common>\n#include <packing>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main () {\n	#include <clipping_planes_fragment>\n	vec4 diffuseColor = vec4( 1.0 );\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	float dist = length( vWorldPosition - referencePosition );\n	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );\n	dist = saturate( dist );\n	gl_FragColor = packDepthToRGBA( dist );\n}",
	distanceRGBA_vert: "#define DISTANCE\nvarying vec3 vWorldPosition;\n#include <common>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <skinbase_vertex>\n	#ifdef USE_DISPLACEMENTMAP\n		#include <beginnormal_vertex>\n		#include <morphnormal_vertex>\n		#include <skinnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <worldpos_vertex>\n	#include <clipping_planes_vertex>\n	vWorldPosition = worldPosition.xyz;\n}",
	equirect_frag: "uniform sampler2D tEquirect;\nvarying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vec3 direction = normalize( vWorldDirection );\n	vec2 sampleUV = equirectUv( direction );\n	vec4 texColor = texture2D( tEquirect, sampleUV );\n	gl_FragColor = mapTexelToLinear( texColor );\n	#include <tonemapping_fragment>\n	#include <encodings_fragment>\n}",
	equirect_vert: "varying vec3 vWorldDirection;\n#include <common>\nvoid main() {\n	vWorldDirection = transformDirection( position, modelMatrix );\n	#include <begin_vertex>\n	#include <project_vertex>\n}",
	linedashed_frag: "uniform vec3 diffuse;\nuniform float opacity;\nuniform float dashSize;\nuniform float totalSize;\nvarying float vLineDistance;\n#include <common>\n#include <color_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	#include <clipping_planes_fragment>\n	if ( mod( vLineDistance, totalSize ) > dashSize ) {\n		discard;\n	}\n	vec3 outgoingLight = vec3( 0.0 );\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <logdepthbuf_fragment>\n	#include <color_fragment>\n	outgoingLight = diffuseColor.rgb;\n	gl_FragColor = vec4( outgoingLight, diffuseColor.a );\n	#include <tonemapping_fragment>\n	#include <encodings_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n}",
	linedashed_vert: "uniform float scale;\nattribute float lineDistance;\nvarying float vLineDistance;\n#include <common>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	vLineDistance = scale * lineDistance;\n	#include <color_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n}",
	meshbasic_frag: "uniform vec3 diffuse;\nuniform float opacity;\n#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n#endif\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <uv2_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <cube_uv_reflection_fragment>\n#include <fog_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	#include <clipping_planes_fragment>\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <specularmap_fragment>\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	#ifdef USE_LIGHTMAP\n	\n		vec4 lightMapTexel= texture2D( lightMap, vUv2 );\n		reflectedLight.indirectDiffuse += lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;\n	#else\n		reflectedLight.indirectDiffuse += vec3( 1.0 );\n	#endif\n	#include <aomap_fragment>\n	reflectedLight.indirectDiffuse *= diffuseColor.rgb;\n	vec3 outgoingLight = reflectedLight.indirectDiffuse;\n	#include <envmap_fragment>\n	gl_FragColor = vec4( outgoingLight, diffuseColor.a );\n	#include <tonemapping_fragment>\n	#include <encodings_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
	meshbasic_vert: "#include <common>\n#include <uv_pars_vertex>\n#include <uv2_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <uv2_vertex>\n	#include <color_vertex>\n	#include <skinbase_vertex>\n	#ifdef USE_ENVMAP\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <worldpos_vertex>\n	#include <clipping_planes_vertex>\n	#include <envmap_vertex>\n	#include <fog_vertex>\n}",
	meshlambert_frag: "uniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\nvarying vec3 vLightFront;\nvarying vec3 vIndirectFront;\n#ifdef DOUBLE_SIDED\n	varying vec3 vLightBack;\n	varying vec3 vIndirectBack;\n#endif\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <uv2_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <cube_uv_reflection_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <fog_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	#include <clipping_planes_fragment>\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <specularmap_fragment>\n	#include <emissivemap_fragment>\n	#ifdef DOUBLE_SIDED\n		reflectedLight.indirectDiffuse += ( gl_FrontFacing ) ? vIndirectFront : vIndirectBack;\n	#else\n		reflectedLight.indirectDiffuse += vIndirectFront;\n	#endif\n	#include <lightmap_fragment>\n	reflectedLight.indirectDiffuse *= BRDF_Diffuse_Lambert( diffuseColor.rgb );\n	#ifdef DOUBLE_SIDED\n		reflectedLight.directDiffuse = ( gl_FrontFacing ) ? vLightFront : vLightBack;\n	#else\n		reflectedLight.directDiffuse = vLightFront;\n	#endif\n	reflectedLight.directDiffuse *= BRDF_Diffuse_Lambert( diffuseColor.rgb ) * getShadowMask();\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n	#include <envmap_fragment>\n	gl_FragColor = vec4( outgoingLight, diffuseColor.a );\n	#include <tonemapping_fragment>\n	#include <encodings_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
	meshlambert_vert: "#define LAMBERT\nvarying vec3 vLightFront;\nvarying vec3 vIndirectFront;\n#ifdef DOUBLE_SIDED\n	varying vec3 vLightBack;\n	varying vec3 vIndirectBack;\n#endif\n#include <common>\n#include <uv_pars_vertex>\n#include <uv2_pars_vertex>\n#include <envmap_pars_vertex>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <uv2_vertex>\n	#include <color_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <lights_lambert_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}",
	meshmatcap_frag: "#define MATCAP\nuniform vec3 diffuse;\nuniform float opacity;\nuniform sampler2D matcap;\nvarying vec3 vViewPosition;\n#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n#endif\n#include <common>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	#include <clipping_planes_fragment>\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	vec3 viewDir = normalize( vViewPosition );\n	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );\n	vec3 y = cross( viewDir, x );\n	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;\n	#ifdef USE_MATCAP\n		vec4 matcapColor = texture2D( matcap, uv );\n		matcapColor = matcapTexelToLinear( matcapColor );\n	#else\n		vec4 matcapColor = vec4( 1.0 );\n	#endif\n	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;\n	gl_FragColor = vec4( outgoingLight, diffuseColor.a );\n	#include <tonemapping_fragment>\n	#include <encodings_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
	meshmatcap_vert: "#define MATCAP\nvarying vec3 vViewPosition;\n#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n#endif\n#include <common>\n#include <uv_pars_vertex>\n#include <color_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <color_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#ifndef FLAT_SHADED\n		vNormal = normalize( transformedNormal );\n	#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n	vViewPosition = - mvPosition.xyz;\n}",
	meshtoon_frag: "#define TOON\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <uv2_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <gradientmap_pars_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <lights_toon_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	#include <clipping_planes_fragment>\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_toon_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;\n	gl_FragColor = vec4( outgoingLight, diffuseColor.a );\n	#include <tonemapping_fragment>\n	#include <encodings_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
	meshtoon_vert: "#define TOON\nvarying vec3 vViewPosition;\n#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n#endif\n#include <common>\n#include <uv_pars_vertex>\n#include <uv2_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <uv2_vertex>\n	#include <color_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n#ifndef FLAT_SHADED\n	vNormal = normalize( transformedNormal );\n#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}",
	meshphong_frag: "#define PHONG\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform vec3 specular;\nuniform float shininess;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <uv2_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_pars_fragment>\n#include <cube_uv_reflection_fragment>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <lights_phong_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	#include <clipping_planes_fragment>\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <specularmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <lights_phong_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;\n	#include <envmap_fragment>\n	gl_FragColor = vec4( outgoingLight, diffuseColor.a );\n	#include <tonemapping_fragment>\n	#include <encodings_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
	meshphong_vert: "#define PHONG\nvarying vec3 vViewPosition;\n#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n#endif\n#include <common>\n#include <uv_pars_vertex>\n#include <uv2_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <uv2_vertex>\n	#include <color_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n#ifndef FLAT_SHADED\n	vNormal = normalize( transformedNormal );\n#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <envmap_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}",
	meshphysical_frag: "#define STANDARD\n#ifdef PHYSICAL\n	#define REFLECTIVITY\n	#define CLEARCOAT\n	#define TRANSMISSION\n#endif\nuniform vec3 diffuse;\nuniform vec3 emissive;\nuniform float roughness;\nuniform float metalness;\nuniform float opacity;\n#ifdef TRANSMISSION\n	uniform float transmission;\n#endif\n#ifdef REFLECTIVITY\n	uniform float reflectivity;\n#endif\n#ifdef CLEARCOAT\n	uniform float clearcoat;\n	uniform float clearcoatRoughness;\n#endif\n#ifdef USE_SHEEN\n	uniform vec3 sheen;\n#endif\nvarying vec3 vViewPosition;\n#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n	#ifdef USE_TANGENT\n		varying vec3 vTangent;\n		varying vec3 vBitangent;\n	#endif\n#endif\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n#include <uv_pars_fragment>\n#include <uv2_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <aomap_pars_fragment>\n#include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n#include <transmissionmap_pars_fragment>\n#include <bsdfs>\n#include <cube_uv_reflection_fragment>\n#include <envmap_common_pars_fragment>\n#include <envmap_physical_pars_fragment>\n#include <fog_pars_fragment>\n#include <lights_pars_begin>\n#include <lights_physical_pars_fragment>\n#include <shadowmap_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <clearcoat_pars_fragment>\n#include <roughnessmap_pars_fragment>\n#include <metalnessmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	#include <clipping_planes_fragment>\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n	vec3 totalEmissiveRadiance = emissive;\n	#ifdef TRANSMISSION\n		float totalTransmission = transmission;\n	#endif\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <color_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	#include <roughnessmap_fragment>\n	#include <metalnessmap_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	#include <clearcoat_normal_fragment_begin>\n	#include <clearcoat_normal_fragment_maps>\n	#include <emissivemap_fragment>\n	#include <transmissionmap_fragment>\n	#include <lights_physical_fragment>\n	#include <lights_fragment_begin>\n	#include <lights_fragment_maps>\n	#include <lights_fragment_end>\n	#include <aomap_fragment>\n	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;\n	#ifdef TRANSMISSION\n		diffuseColor.a *= mix( saturate( 1. - totalTransmission + linearToRelativeLuminance( reflectedLight.directSpecular + reflectedLight.indirectSpecular ) ), 1.0, metalness );\n	#endif\n	gl_FragColor = vec4( outgoingLight, diffuseColor.a );\n	#include <tonemapping_fragment>\n	#include <encodings_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n	#include <dithering_fragment>\n}",
	meshphysical_vert: "#define STANDARD\nvarying vec3 vViewPosition;\n#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n	#ifdef USE_TANGENT\n		varying vec3 vTangent;\n		varying vec3 vBitangent;\n	#endif\n#endif\n#include <common>\n#include <uv_pars_vertex>\n#include <uv2_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <uv2_vertex>\n	#include <color_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n#ifndef FLAT_SHADED\n	vNormal = normalize( transformedNormal );\n	#ifdef USE_TANGENT\n		vTangent = normalize( transformedTangent );\n		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );\n	#endif\n#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	vViewPosition = - mvPosition.xyz;\n	#include <worldpos_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}",
	normal_frag: "#define NORMAL\nuniform float opacity;\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )\n	varying vec3 vViewPosition;\n#endif\n#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n	#ifdef USE_TANGENT\n		varying vec3 vTangent;\n		varying vec3 vBitangent;\n	#endif\n#endif\n#include <packing>\n#include <uv_pars_fragment>\n#include <bumpmap_pars_fragment>\n#include <normalmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	#include <clipping_planes_fragment>\n	#include <logdepthbuf_fragment>\n	#include <normal_fragment_begin>\n	#include <normal_fragment_maps>\n	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );\n}",
	normal_vert: "#define NORMAL\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )\n	varying vec3 vViewPosition;\n#endif\n#ifndef FLAT_SHADED\n	varying vec3 vNormal;\n	#ifdef USE_TANGENT\n		varying vec3 vTangent;\n		varying vec3 vBitangent;\n	#endif\n#endif\n#include <common>\n#include <uv_pars_vertex>\n#include <displacementmap_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n#ifndef FLAT_SHADED\n	vNormal = normalize( transformedNormal );\n	#ifdef USE_TANGENT\n		vTangent = normalize( transformedTangent );\n		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );\n	#endif\n#endif\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <skinning_vertex>\n	#include <displacementmap_vertex>\n	#include <project_vertex>\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )\n	vViewPosition = - mvPosition.xyz;\n#endif\n}",
	points_frag: "uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <color_pars_fragment>\n#include <map_particle_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	#include <clipping_planes_fragment>\n	vec3 outgoingLight = vec3( 0.0 );\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <logdepthbuf_fragment>\n	#include <map_particle_fragment>\n	#include <color_fragment>\n	#include <alphatest_fragment>\n	outgoingLight = diffuseColor.rgb;\n	gl_FragColor = vec4( outgoingLight, diffuseColor.a );\n	#include <tonemapping_fragment>\n	#include <encodings_fragment>\n	#include <fog_fragment>\n	#include <premultiplied_alpha_fragment>\n}",
	points_vert: "uniform float size;\nuniform float scale;\n#include <common>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <color_vertex>\n	#include <begin_vertex>\n	#include <morphtarget_vertex>\n	#include <project_vertex>\n	gl_PointSize = size;\n	#ifdef USE_SIZEATTENUATION\n		bool isPerspective = isPerspectiveMatrix( projectionMatrix );\n		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );\n	#endif\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <worldpos_vertex>\n	#include <fog_vertex>\n}",
	shadow_frag: "uniform vec3 color;\nuniform float opacity;\n#include <common>\n#include <packing>\n#include <fog_pars_fragment>\n#include <bsdfs>\n#include <lights_pars_begin>\n#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>\nvoid main() {\n	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );\n	#include <tonemapping_fragment>\n	#include <encodings_fragment>\n	#include <fog_fragment>\n}",
	shadow_vert: "#include <common>\n#include <fog_pars_vertex>\n#include <shadowmap_pars_vertex>\nvoid main() {\n	#include <begin_vertex>\n	#include <project_vertex>\n	#include <worldpos_vertex>\n	#include <beginnormal_vertex>\n	#include <morphnormal_vertex>\n	#include <skinbase_vertex>\n	#include <skinnormal_vertex>\n	#include <defaultnormal_vertex>\n	#include <shadowmap_vertex>\n	#include <fog_vertex>\n}",
	sprite_frag: "uniform vec3 diffuse;\nuniform float opacity;\n#include <common>\n#include <uv_pars_fragment>\n#include <map_pars_fragment>\n#include <alphamap_pars_fragment>\n#include <fog_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\nvoid main() {\n	#include <clipping_planes_fragment>\n	vec3 outgoingLight = vec3( 0.0 );\n	vec4 diffuseColor = vec4( diffuse, opacity );\n	#include <logdepthbuf_fragment>\n	#include <map_fragment>\n	#include <alphamap_fragment>\n	#include <alphatest_fragment>\n	outgoingLight = diffuseColor.rgb;\n	gl_FragColor = vec4( outgoingLight, diffuseColor.a );\n	#include <tonemapping_fragment>\n	#include <encodings_fragment>\n	#include <fog_fragment>\n}",
	sprite_vert: "uniform float rotation;\nuniform vec2 center;\n#include <common>\n#include <uv_pars_vertex>\n#include <fog_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\nvoid main() {\n	#include <uv_vertex>\n	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );\n	vec2 scale;\n	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );\n	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );\n	#ifndef USE_SIZEATTENUATION\n		bool isPerspective = isPerspectiveMatrix( projectionMatrix );\n		if ( isPerspective ) scale *= - mvPosition.z;\n	#endif\n	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;\n	vec2 rotatedPosition;\n	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;\n	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;\n	mvPosition.xy += rotatedPosition;\n	gl_Position = projectionMatrix * mvPosition;\n	#include <logdepthbuf_vertex>\n	#include <clipping_planes_vertex>\n	#include <fog_vertex>\n}"
}, J = {
	common: {
		diffuse: { value: new W(0xeeeeee) },
		opacity: { value: 1 },
		map: { value: null },
		uvTransform: { value: new Me() },
		uv2Transform: { value: new Me() },
		alphaMap: { value: null }
	},
	specularmap: { specularMap: { value: null } },
	envmap: {
		envMap: { value: null },
		flipEnvMap: { value: -1 },
		reflectivity: { value: 1 },
		refractionRatio: { value: .98 },
		maxMipLevel: { value: 0 }
	},
	aomap: {
		aoMap: { value: null },
		aoMapIntensity: { value: 1 }
	},
	lightmap: {
		lightMap: { value: null },
		lightMapIntensity: { value: 1 }
	},
	emissivemap: { emissiveMap: { value: null } },
	bumpmap: {
		bumpMap: { value: null },
		bumpScale: { value: 1 }
	},
	normalmap: {
		normalMap: { value: null },
		normalScale: { value: new R(1, 1) }
	},
	displacementmap: {
		displacementMap: { value: null },
		displacementScale: { value: 1 },
		displacementBias: { value: 0 }
	},
	roughnessmap: { roughnessMap: { value: null } },
	metalnessmap: { metalnessMap: { value: null } },
	gradientmap: { gradientMap: { value: null } },
	fog: {
		fogDensity: { value: 25e-5 },
		fogNear: { value: 1 },
		fogFar: { value: 2e3 },
		fogColor: { value: new W(0xffffff) }
	},
	lights: {
		ambientLightColor: { value: [] },
		lightProbe: { value: [] },
		directionalLights: {
			value: [],
			properties: {
				direction: {},
				color: {}
			}
		},
		directionalLightShadows: {
			value: [],
			properties: {
				shadowBias: {},
				shadowNormalBias: {},
				shadowRadius: {},
				shadowMapSize: {}
			}
		},
		directionalShadowMap: { value: [] },
		directionalShadowMatrix: { value: [] },
		spotLights: {
			value: [],
			properties: {
				color: {},
				position: {},
				direction: {},
				distance: {},
				coneCos: {},
				penumbraCos: {},
				decay: {}
			}
		},
		spotLightShadows: {
			value: [],
			properties: {
				shadowBias: {},
				shadowNormalBias: {},
				shadowRadius: {},
				shadowMapSize: {}
			}
		},
		spotShadowMap: { value: [] },
		spotShadowMatrix: { value: [] },
		pointLights: {
			value: [],
			properties: {
				color: {},
				position: {},
				decay: {},
				distance: {}
			}
		},
		pointLightShadows: {
			value: [],
			properties: {
				shadowBias: {},
				shadowNormalBias: {},
				shadowRadius: {},
				shadowMapSize: {},
				shadowCameraNear: {},
				shadowCameraFar: {}
			}
		},
		pointShadowMap: { value: [] },
		pointShadowMatrix: { value: [] },
		hemisphereLights: {
			value: [],
			properties: {
				direction: {},
				skyColor: {},
				groundColor: {}
			}
		},
		rectAreaLights: {
			value: [],
			properties: {
				color: {},
				position: {},
				width: {},
				height: {}
			}
		},
		ltc_1: { value: null },
		ltc_2: { value: null }
	},
	points: {
		diffuse: { value: new W(0xeeeeee) },
		opacity: { value: 1 },
		size: { value: 1 },
		scale: { value: 1 },
		map: { value: null },
		alphaMap: { value: null },
		uvTransform: { value: new Me() }
	},
	sprite: {
		diffuse: { value: new W(0xeeeeee) },
		opacity: { value: 1 },
		center: { value: new R(.5, .5) },
		rotation: { value: 0 },
		map: { value: null },
		alphaMap: { value: null },
		uvTransform: { value: new Me() }
	}
}, fr = {
	basic: {
		uniforms: qn([
			J.common,
			J.specularmap,
			J.envmap,
			J.aomap,
			J.lightmap,
			J.fog
		]),
		vertexShader: q.meshbasic_vert,
		fragmentShader: q.meshbasic_frag
	},
	lambert: {
		uniforms: qn([
			J.common,
			J.specularmap,
			J.envmap,
			J.aomap,
			J.lightmap,
			J.emissivemap,
			J.fog,
			J.lights,
			{ emissive: { value: new W(0) } }
		]),
		vertexShader: q.meshlambert_vert,
		fragmentShader: q.meshlambert_frag
	},
	phong: {
		uniforms: qn([
			J.common,
			J.specularmap,
			J.envmap,
			J.aomap,
			J.lightmap,
			J.emissivemap,
			J.bumpmap,
			J.normalmap,
			J.displacementmap,
			J.fog,
			J.lights,
			{
				emissive: { value: new W(0) },
				specular: { value: new W(1118481) },
				shininess: { value: 30 }
			}
		]),
		vertexShader: q.meshphong_vert,
		fragmentShader: q.meshphong_frag
	},
	standard: {
		uniforms: qn([
			J.common,
			J.envmap,
			J.aomap,
			J.lightmap,
			J.emissivemap,
			J.bumpmap,
			J.normalmap,
			J.displacementmap,
			J.roughnessmap,
			J.metalnessmap,
			J.fog,
			J.lights,
			{
				emissive: { value: new W(0) },
				roughness: { value: 1 },
				metalness: { value: 0 },
				envMapIntensity: { value: 1 }
			}
		]),
		vertexShader: q.meshphysical_vert,
		fragmentShader: q.meshphysical_frag
	},
	toon: {
		uniforms: qn([
			J.common,
			J.aomap,
			J.lightmap,
			J.emissivemap,
			J.bumpmap,
			J.normalmap,
			J.displacementmap,
			J.gradientmap,
			J.fog,
			J.lights,
			{ emissive: { value: new W(0) } }
		]),
		vertexShader: q.meshtoon_vert,
		fragmentShader: q.meshtoon_frag
	},
	matcap: {
		uniforms: qn([
			J.common,
			J.bumpmap,
			J.normalmap,
			J.displacementmap,
			J.fog,
			{ matcap: { value: null } }
		]),
		vertexShader: q.meshmatcap_vert,
		fragmentShader: q.meshmatcap_frag
	},
	points: {
		uniforms: qn([J.points, J.fog]),
		vertexShader: q.points_vert,
		fragmentShader: q.points_frag
	},
	dashed: {
		uniforms: qn([
			J.common,
			J.fog,
			{
				scale: { value: 1 },
				dashSize: { value: 1 },
				totalSize: { value: 2 }
			}
		]),
		vertexShader: q.linedashed_vert,
		fragmentShader: q.linedashed_frag
	},
	depth: {
		uniforms: qn([J.common, J.displacementmap]),
		vertexShader: q.depth_vert,
		fragmentShader: q.depth_frag
	},
	normal: {
		uniforms: qn([
			J.common,
			J.bumpmap,
			J.normalmap,
			J.displacementmap,
			{ opacity: { value: 1 } }
		]),
		vertexShader: q.normal_vert,
		fragmentShader: q.normal_frag
	},
	sprite: {
		uniforms: qn([J.sprite, J.fog]),
		vertexShader: q.sprite_vert,
		fragmentShader: q.sprite_frag
	},
	background: {
		uniforms: {
			uvTransform: { value: new Me() },
			t2D: { value: null }
		},
		vertexShader: q.background_vert,
		fragmentShader: q.background_frag
	},
	cube: {
		uniforms: qn([J.envmap, { opacity: { value: 1 } }]),
		vertexShader: q.cube_vert,
		fragmentShader: q.cube_frag
	},
	equirect: {
		uniforms: { tEquirect: { value: null } },
		vertexShader: q.equirect_vert,
		fragmentShader: q.equirect_frag
	},
	distanceRGBA: {
		uniforms: qn([
			J.common,
			J.displacementmap,
			{
				referencePosition: { value: new B() },
				nearDistance: { value: 1 },
				farDistance: { value: 1e3 }
			}
		]),
		vertexShader: q.distanceRGBA_vert,
		fragmentShader: q.distanceRGBA_frag
	},
	shadow: {
		uniforms: qn([
			J.lights,
			J.fog,
			{
				color: { value: new W(0) },
				opacity: { value: 1 }
			}
		]),
		vertexShader: q.shadow_vert,
		fragmentShader: q.shadow_frag
	}
};
fr.physical = {
	uniforms: qn([fr.standard.uniforms, {
		clearcoat: { value: 0 },
		clearcoatMap: { value: null },
		clearcoatRoughness: { value: 0 },
		clearcoatRoughnessMap: { value: null },
		clearcoatNormalScale: { value: new R(1, 1) },
		clearcoatNormalMap: { value: null },
		sheen: { value: new W(0) },
		transmission: { value: 0 },
		transmissionMap: { value: null }
	}]),
	vertexShader: q.meshphysical_vert,
	fragmentShader: q.meshphysical_frag
};
function pr(e, t, n, r, i) {
	let a = new W(0), o = 0, s, c, l = null, u = 0, d = null;
	function f(n, i, f, m) {
		let h = i.isScene === !0 ? i.background : null;
		h && h.isTexture && (h = t.get(h));
		let g = e.xr, _ = g.getSession && g.getSession();
		_ && _.environmentBlendMode === "additive" && (h = null), h === null ? p(a, o) : h && h.isColor && (p(h, 1), m = !0), (e.autoClear || m) && e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil), h && (h.isCubeTexture || h.mapping === 306) ? (c === void 0 && (c = new Hn(new Gn(1, 1, 1), new Zn({
			name: "BackgroundCubeMaterial",
			uniforms: Kn(fr.cube.uniforms),
			vertexShader: fr.cube.vertexShader,
			fragmentShader: fr.cube.fragmentShader,
			side: 1,
			depthTest: !1,
			depthWrite: !1,
			fog: !1
		})), c.geometry.deleteAttribute("normal"), c.geometry.deleteAttribute("uv"), c.onBeforeRender = function(e, t, n) {
			this.matrixWorld.copyPosition(n.matrixWorld);
		}, Object.defineProperty(c.material, "envMap", { get: function() {
			return this.uniforms.envMap.value;
		} }), r.update(c)), c.material.uniforms.envMap.value = h, c.material.uniforms.flipEnvMap.value = h.isCubeTexture && h._needsFlipEnvMap ? -1 : 1, (l !== h || u !== h.version || d !== e.toneMapping) && (c.material.needsUpdate = !0, l = h, u = h.version, d = e.toneMapping), n.unshift(c, c.geometry, c.material, 0, 0, null)) : h && h.isTexture && (s === void 0 && (s = new Hn(new dr(2, 2), new Zn({
			name: "BackgroundMaterial",
			uniforms: Kn(fr.background.uniforms),
			vertexShader: fr.background.vertexShader,
			fragmentShader: fr.background.fragmentShader,
			side: 0,
			depthTest: !1,
			depthWrite: !1,
			fog: !1
		})), s.geometry.deleteAttribute("normal"), Object.defineProperty(s.material, "map", { get: function() {
			return this.uniforms.t2D.value;
		} }), r.update(s)), s.material.uniforms.t2D.value = h, h.matrixAutoUpdate === !0 && h.updateMatrix(), s.material.uniforms.uvTransform.value.copy(h.matrix), (l !== h || u !== h.version || d !== e.toneMapping) && (s.material.needsUpdate = !0, l = h, u = h.version, d = e.toneMapping), n.unshift(s, s.geometry, s.material, 0, 0, null));
	}
	function p(e, t) {
		n.buffers.color.setClear(e.r, e.g, e.b, t, i);
	}
	return {
		getClearColor: function() {
			return a;
		},
		setClearColor: function(e, t = 1) {
			a.set(e), o = t, p(a, o);
		},
		getClearAlpha: function() {
			return o;
		},
		setClearAlpha: function(e) {
			o = e, p(a, o);
		},
		render: f
	};
}
function mr(e, t, n, r) {
	let i = e.getParameter(34921), a = r.isWebGL2 ? null : t.get("OES_vertex_array_object"), o = r.isWebGL2 || a !== null, s = {}, c = h(null), l = c;
	function u(t, r, i, a, s) {
		let c = !1;
		if (o) {
			let e = m(a, i, r);
			l !== e && (l = e, f(l.object)), c = g(a, s), c && _(a, s);
		} else {
			let e = r.wireframe === !0;
			(l.geometry !== a.id || l.program !== i.id || l.wireframe !== e) && (l.geometry = a.id, l.program = i.id, l.wireframe = e, c = !0);
		}
		t.isInstancedMesh === !0 && (c = !0), s !== null && n.update(s, 34963), c && (C(t, r, i, a), s !== null && e.bindBuffer(34963, n.get(s).buffer));
	}
	function d() {
		return r.isWebGL2 ? e.createVertexArray() : a.createVertexArrayOES();
	}
	function f(t) {
		return r.isWebGL2 ? e.bindVertexArray(t) : a.bindVertexArrayOES(t);
	}
	function p(t) {
		return r.isWebGL2 ? e.deleteVertexArray(t) : a.deleteVertexArrayOES(t);
	}
	function m(e, t, n) {
		let r = n.wireframe === !0, i = s[e.id];
		i === void 0 && (i = {}, s[e.id] = i);
		let a = i[t.id];
		a === void 0 && (a = {}, i[t.id] = a);
		let o = a[r];
		return o === void 0 && (o = h(d()), a[r] = o), o;
	}
	function h(e) {
		let t = [], n = [], r = [];
		for (let e = 0; e < i; e++) t[e] = 0, n[e] = 0, r[e] = 0;
		return {
			geometry: null,
			program: null,
			wireframe: !1,
			newAttributes: t,
			enabledAttributes: n,
			attributeDivisors: r,
			object: e,
			attributes: {},
			index: null
		};
	}
	function g(e, t) {
		let n = l.attributes, r = e.attributes, i = 0;
		for (let e in r) {
			let t = n[e], a = r[e];
			if (t === void 0 || t.attribute !== a || t.data !== a.data) return !0;
			i++;
		}
		return l.attributesNum !== i || l.index !== t;
	}
	function _(e, t) {
		let n = {}, r = e.attributes, i = 0;
		for (let e in r) {
			let t = r[e], a = {};
			a.attribute = t, t.data && (a.data = t.data), n[e] = a, i++;
		}
		l.attributes = n, l.attributesNum = i, l.index = t;
	}
	function v() {
		let e = l.newAttributes;
		for (let t = 0, n = e.length; t < n; t++) e[t] = 0;
	}
	function y(e) {
		b(e, 0);
	}
	function b(n, i) {
		let a = l.newAttributes, o = l.enabledAttributes, s = l.attributeDivisors;
		a[n] = 1, o[n] === 0 && (e.enableVertexAttribArray(n), o[n] = 1), s[n] !== i && ((r.isWebGL2 ? e : t.get("ANGLE_instanced_arrays"))[r.isWebGL2 ? "vertexAttribDivisor" : "vertexAttribDivisorANGLE"](n, i), s[n] = i);
	}
	function x() {
		let t = l.newAttributes, n = l.enabledAttributes;
		for (let r = 0, i = n.length; r < i; r++) n[r] !== t[r] && (e.disableVertexAttribArray(r), n[r] = 0);
	}
	function S(t, n, i, a, o, s) {
		r.isWebGL2 === !0 && (i === 5124 || i === 5125) ? e.vertexAttribIPointer(t, n, i, o, s) : e.vertexAttribPointer(t, n, i, a, o, s);
	}
	function C(i, a, o, s) {
		if (r.isWebGL2 === !1 && (i.isInstancedMesh || s.isInstancedBufferGeometry) && t.get("ANGLE_instanced_arrays") === null) return;
		v();
		let c = s.attributes, l = o.getAttributes(), u = a.defaultAttributeValues;
		for (let t in l) {
			let r = l[t];
			if (r >= 0) {
				let a = c[t];
				if (a !== void 0) {
					let t = a.normalized, i = a.itemSize, o = n.get(a);
					if (o === void 0) continue;
					let c = o.buffer, l = o.type, u = o.bytesPerElement;
					if (a.isInterleavedBufferAttribute) {
						let n = a.data, o = n.stride, d = a.offset;
						n && n.isInstancedInterleavedBuffer ? (b(r, n.meshPerAttribute), s._maxInstanceCount === void 0 && (s._maxInstanceCount = n.meshPerAttribute * n.count)) : y(r), e.bindBuffer(34962, c), S(r, i, l, t, o * u, d * u);
					} else a.isInstancedBufferAttribute ? (b(r, a.meshPerAttribute), s._maxInstanceCount === void 0 && (s._maxInstanceCount = a.meshPerAttribute * a.count)) : y(r), e.bindBuffer(34962, c), S(r, i, l, t, 0, 0);
				} else if (t === "instanceMatrix") {
					let t = n.get(i.instanceMatrix);
					if (t === void 0) continue;
					let a = t.buffer, o = t.type;
					b(r + 0, 1), b(r + 1, 1), b(r + 2, 1), b(r + 3, 1), e.bindBuffer(34962, a), e.vertexAttribPointer(r + 0, 4, o, !1, 64, 0), e.vertexAttribPointer(r + 1, 4, o, !1, 64, 16), e.vertexAttribPointer(r + 2, 4, o, !1, 64, 32), e.vertexAttribPointer(r + 3, 4, o, !1, 64, 48);
				} else if (t === "instanceColor") {
					let t = n.get(i.instanceColor);
					if (t === void 0) continue;
					let a = t.buffer, o = t.type;
					b(r, 1), e.bindBuffer(34962, a), e.vertexAttribPointer(r, 3, o, !1, 12, 0);
				} else if (u !== void 0) {
					let n = u[t];
					if (n !== void 0) switch (n.length) {
						case 2:
							e.vertexAttrib2fv(r, n);
							break;
						case 3:
							e.vertexAttrib3fv(r, n);
							break;
						case 4:
							e.vertexAttrib4fv(r, n);
							break;
						default: e.vertexAttrib1fv(r, n);
					}
				}
			}
		}
		x();
	}
	function w() {
		D();
		for (let e in s) {
			let t = s[e];
			for (let e in t) {
				let n = t[e];
				for (let e in n) p(n[e].object), delete n[e];
				delete t[e];
			}
			delete s[e];
		}
	}
	function T(e) {
		if (s[e.id] === void 0) return;
		let t = s[e.id];
		for (let e in t) {
			let n = t[e];
			for (let e in n) p(n[e].object), delete n[e];
			delete t[e];
		}
		delete s[e.id];
	}
	function E(e) {
		for (let t in s) {
			let n = s[t];
			if (n[e.id] === void 0) continue;
			let r = n[e.id];
			for (let e in r) p(r[e].object), delete r[e];
			delete n[e.id];
		}
	}
	function D() {
		ee(), l !== c && (l = c, f(l.object));
	}
	function ee() {
		c.geometry = null, c.program = null, c.wireframe = !1;
	}
	return {
		setup: u,
		reset: D,
		resetDefaultState: ee,
		dispose: w,
		releaseStatesOfGeometry: T,
		releaseStatesOfProgram: E,
		initAttributes: v,
		enableAttribute: y,
		disableUnusedAttributes: x
	};
}
function hr(e, t, n, r) {
	let i = r.isWebGL2, a;
	this.setMode = function(e) {
		a = e;
	}, this.render = function(t, r) {
		e.drawArrays(a, t, r), n.update(r, a, 1);
	}, this.renderInstances = function(r, o, s) {
		if (s === 0) return;
		let c, l;
		if (i) c = e, l = "drawArraysInstanced";
		else if (c = t.get("ANGLE_instanced_arrays"), l = "drawArraysInstancedANGLE", c === null) {
			console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");
			return;
		}
		c[l](a, r, o, s), n.update(o, a, s);
	};
}
function gr(e, t, n) {
	let r;
	function i() {
		if (r !== void 0) return r;
		if (t.has("EXT_texture_filter_anisotropic") === !0) {
			let n = t.get("EXT_texture_filter_anisotropic");
			r = e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
		} else r = 0;
		return r;
	}
	function a(t) {
		if (t === "highp") {
			if (e.getShaderPrecisionFormat(35633, 36338).precision > 0 && e.getShaderPrecisionFormat(35632, 36338).precision > 0) return "highp";
			t = "mediump";
		}
		return t === "mediump" && e.getShaderPrecisionFormat(35633, 36337).precision > 0 && e.getShaderPrecisionFormat(35632, 36337).precision > 0 ? "mediump" : "lowp";
	}
	let o = typeof WebGL2RenderingContext < "u" && e instanceof WebGL2RenderingContext || typeof WebGL2ComputeRenderingContext < "u" && e instanceof WebGL2ComputeRenderingContext, s = n.precision === void 0 ? "highp" : n.precision, c = a(s);
	c !== s && (console.warn("THREE.WebGLRenderer:", s, "not supported, using", c, "instead."), s = c);
	let l = n.logarithmicDepthBuffer === !0, u = e.getParameter(34930), d = e.getParameter(35660), f = e.getParameter(3379), p = e.getParameter(34076), m = e.getParameter(34921), h = e.getParameter(36347), g = e.getParameter(36348), _ = e.getParameter(36349), v = d > 0, y = o || t.has("OES_texture_float"), b = v && y, x = o ? e.getParameter(36183) : 0;
	return {
		isWebGL2: o,
		getMaxAnisotropy: i,
		getMaxPrecision: a,
		precision: s,
		logarithmicDepthBuffer: l,
		maxTextures: u,
		maxVertexTextures: d,
		maxTextureSize: f,
		maxCubemapSize: p,
		maxAttributes: m,
		maxVertexUniforms: h,
		maxVaryings: g,
		maxFragmentUniforms: _,
		vertexTextures: v,
		floatFragmentTextures: y,
		floatVertexTextures: b,
		maxSamples: x
	};
}
function _r(e) {
	let t = this, n = null, r = 0, i = !1, a = !1, o = new Ut(), s = new Me(), c = {
		value: null,
		needsUpdate: !1
	};
	this.uniform = c, this.numPlanes = 0, this.numIntersection = 0, this.init = function(e, t, a) {
		let o = e.length !== 0 || t || r !== 0 || i;
		return i = t, n = u(e, a, 0), r = e.length, o;
	}, this.beginShadows = function() {
		a = !0, u(null);
	}, this.endShadows = function() {
		a = !1, l();
	}, this.setState = function(t, o, s) {
		let d = t.clippingPlanes, f = t.clipIntersection, p = t.clipShadows, m = e.get(t);
		if (!i || d === null || d.length === 0 || a && !p) a ? u(null) : l();
		else {
			let e = a ? 0 : r, t = e * 4, i = m.clippingState || null;
			c.value = i, i = u(d, o, t, s);
			for (let e = 0; e !== t; ++e) i[e] = n[e];
			m.clippingState = i, this.numIntersection = f ? this.numPlanes : 0, this.numPlanes += e;
		}
	};
	function l() {
		c.value !== n && (c.value = n, c.needsUpdate = r > 0), t.numPlanes = r, t.numIntersection = 0;
	}
	function u(e, n, r, i) {
		let a = e === null ? 0 : e.length, l = null;
		if (a !== 0) {
			if (l = c.value, i !== !0 || l === null) {
				let t = r + a * 4, i = n.matrixWorldInverse;
				s.getNormalMatrix(i), (l === null || l.length < t) && (l = new Float32Array(t));
				for (let t = 0, n = r; t !== a; ++t, n += 4) o.copy(e[t]).applyMatrix4(i, s), o.normal.toArray(l, n), l[n + 3] = o.constant;
			}
			c.value = l, c.needsUpdate = !0;
		}
		return t.numPlanes = a, t.numIntersection = 0, l;
	}
}
function vr(e) {
	let t = /* @__PURE__ */ new WeakMap();
	function n(e, t) {
		return t === 303 ? e.mapping = 301 : t === 304 && (e.mapping = 302), e;
	}
	function r(r) {
		if (r && r.isTexture) {
			let a = r.mapping;
			if (a === 303 || a === 304) {
				if (t.has(r)) return n(t.get(r).texture, r.mapping);
				{
					let a = r.image;
					if (a && a.height > 0) {
						let o = e.getRenderTarget(), s = new ir(a.height / 2);
						return s.fromEquirectangularTexture(e, r), t.set(r, s), e.setRenderTarget(o), r.addEventListener("dispose", i), n(s.texture, r.mapping);
					}
					return null;
				}
			}
		}
		return r;
	}
	function i(e) {
		let n = e.target;
		n.removeEventListener("dispose", i);
		let r = t.get(n);
		r !== void 0 && (t.delete(n), r.dispose());
	}
	function a() {
		t = /* @__PURE__ */ new WeakMap();
	}
	return {
		get: r,
		dispose: a
	};
}
function yr(e) {
	let t = {};
	function n(n) {
		if (t[n] !== void 0) return t[n];
		let r;
		switch (n) {
			case "WEBGL_depth_texture":
				r = e.getExtension("WEBGL_depth_texture") || e.getExtension("MOZ_WEBGL_depth_texture") || e.getExtension("WEBKIT_WEBGL_depth_texture");
				break;
			case "EXT_texture_filter_anisotropic":
				r = e.getExtension("EXT_texture_filter_anisotropic") || e.getExtension("MOZ_EXT_texture_filter_anisotropic") || e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
				break;
			case "WEBGL_compressed_texture_s3tc":
				r = e.getExtension("WEBGL_compressed_texture_s3tc") || e.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
				break;
			case "WEBGL_compressed_texture_pvrtc":
				r = e.getExtension("WEBGL_compressed_texture_pvrtc") || e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
				break;
			default: r = e.getExtension(n);
		}
		return t[n] = r, r;
	}
	return {
		has: function(e) {
			return n(e) !== null;
		},
		init: function(e) {
			e.isWebGL2 ? n("EXT_color_buffer_float") : (n("WEBGL_depth_texture"), n("OES_texture_float"), n("OES_texture_half_float"), n("OES_texture_half_float_linear"), n("OES_standard_derivatives"), n("OES_element_index_uint"), n("OES_vertex_array_object"), n("ANGLE_instanced_arrays")), n("OES_texture_float_linear"), n("EXT_color_buffer_half_float");
		},
		get: function(e) {
			let t = n(e);
			return t === null && console.warn("THREE.WebGLRenderer: " + e + " extension not supported."), t;
		}
	};
}
function br(e, t, n, r) {
	let i = {}, a = /* @__PURE__ */ new WeakMap();
	function o(e) {
		let s = e.target;
		s.index !== null && t.remove(s.index);
		for (let e in s.attributes) t.remove(s.attributes[e]);
		s.removeEventListener("dispose", o), delete i[s.id];
		let c = a.get(s);
		c && (t.remove(c), a.delete(s)), r.releaseStatesOfGeometry(s), s.isInstancedBufferGeometry === !0 && delete s._maxInstanceCount, n.memory.geometries--;
	}
	function s(e, t) {
		return i[t.id] === !0 || (t.addEventListener("dispose", o), i[t.id] = !0, n.memory.geometries++), t;
	}
	function c(e) {
		let n = e.attributes;
		for (let e in n) t.update(n[e], 34962);
		let r = e.morphAttributes;
		for (let e in r) {
			let n = r[e];
			for (let e = 0, r = n.length; e < r; e++) t.update(n[e], 34962);
		}
	}
	function l(e) {
		let n = [], r = e.index, i = e.attributes.position, o = 0;
		if (r !== null) {
			let e = r.array;
			o = r.version;
			for (let t = 0, r = e.length; t < r; t += 3) {
				let r = e[t + 0], i = e[t + 1], a = e[t + 2];
				n.push(r, i, i, a, a, r);
			}
		} else {
			let e = i.array;
			o = i.version;
			for (let t = 0, r = e.length / 3 - 1; t < r; t += 3) {
				let e = t + 0, r = t + 1, i = t + 2;
				n.push(e, r, r, i, i, e);
			}
		}
		let s = new (_n(n) > 65535 ? hn : mn)(n, 1);
		s.version = o;
		let c = a.get(e);
		c && t.remove(c), a.set(e, s);
	}
	function u(e) {
		let t = a.get(e);
		if (t) {
			let n = e.index;
			n !== null && t.version < n.version && l(e);
		} else l(e);
		return a.get(e);
	}
	return {
		get: s,
		update: c,
		getWireframeAttribute: u
	};
}
function xr(e, t, n, r) {
	let i = r.isWebGL2, a, o, s;
	this.setMode = function(e) {
		a = e;
	}, this.setIndex = function(e) {
		o = e.type, s = e.bytesPerElement;
	}, this.render = function(t, r) {
		e.drawElements(a, r, o, t * s), n.update(r, a, 1);
	}, this.renderInstances = function(r, c, l) {
		if (l === 0) return;
		let u, d;
		if (i) u = e, d = "drawElementsInstanced";
		else if (u = t.get("ANGLE_instanced_arrays"), d = "drawElementsInstancedANGLE", u === null) {
			console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");
			return;
		}
		u[d](a, c, o, r * s, l), n.update(c, a, l);
	};
}
function Sr(e) {
	let t = {
		geometries: 0,
		textures: 0
	}, n = {
		frame: 0,
		calls: 0,
		triangles: 0,
		points: 0,
		lines: 0
	};
	function r(e, t, r) {
		switch (n.calls++, t) {
			case 4:
				n.triangles += e / 3 * r;
				break;
			case 1:
				n.lines += e / 2 * r;
				break;
			case 3:
				n.lines += r * (e - 1);
				break;
			case 2:
				n.lines += r * e;
				break;
			case 0:
				n.points += r * e;
				break;
			default: console.error("THREE.WebGLInfo: Unknown draw mode:", t);
		}
	}
	function i() {
		n.frame++, n.calls = 0, n.triangles = 0, n.points = 0, n.lines = 0;
	}
	return {
		memory: t,
		render: n,
		programs: null,
		autoReset: !0,
		reset: i,
		update: r
	};
}
function Cr(e, t) {
	return e[0] - t[0];
}
function wr(e, t) {
	return Math.abs(t[1]) - Math.abs(e[1]);
}
function Tr(e) {
	let t = {}, n = /* @__PURE__ */ new Float32Array(8), r = [];
	for (let e = 0; e < 8; e++) r[e] = [e, 0];
	function i(i, a, o, s) {
		let c = i.morphTargetInfluences, l = c === void 0 ? 0 : c.length, u = t[a.id];
		if (u === void 0) {
			u = [];
			for (let e = 0; e < l; e++) u[e] = [e, 0];
			t[a.id] = u;
		}
		for (let e = 0; e < l; e++) {
			let t = u[e];
			t[0] = e, t[1] = c[e];
		}
		u.sort(wr);
		for (let e = 0; e < 8; e++) e < l && u[e][1] ? (r[e][0] = u[e][0], r[e][1] = u[e][1]) : (r[e][0] = 2 ** 53 - 1, r[e][1] = 0);
		r.sort(Cr);
		let d = o.morphTargets && a.morphAttributes.position, f = o.morphNormals && a.morphAttributes.normal, p = 0;
		for (let e = 0; e < 8; e++) {
			let t = r[e], i = t[0], o = t[1];
			i !== 2 ** 53 - 1 && o ? (d && a.getAttribute("morphTarget" + e) !== d[i] && a.setAttribute("morphTarget" + e, d[i]), f && a.getAttribute("morphNormal" + e) !== f[i] && a.setAttribute("morphNormal" + e, f[i]), n[e] = o, p += o) : (d && a.hasAttribute("morphTarget" + e) === !0 && a.deleteAttribute("morphTarget" + e), f && a.hasAttribute("morphNormal" + e) === !0 && a.deleteAttribute("morphNormal" + e), n[e] = 0);
		}
		let m = a.morphTargetsRelative ? 1 : 1 - p;
		s.getUniforms().setValue(e, "morphTargetBaseInfluence", m), s.getUniforms().setValue(e, "morphTargetInfluences", n);
	}
	return { update: i };
}
function Er(e, t, n, r) {
	let i = /* @__PURE__ */ new WeakMap();
	function a(e) {
		let a = r.render.frame, o = e.geometry, c = t.get(e, o);
		return i.get(c) !== a && (t.update(c), i.set(c, a)), e.isInstancedMesh && (e.hasEventListener("dispose", s) === !1 && e.addEventListener("dispose", s), n.update(e.instanceMatrix, 34962), e.instanceColor !== null && n.update(e.instanceColor, 34962)), c;
	}
	function o() {
		i = /* @__PURE__ */ new WeakMap();
	}
	function s(e) {
		let t = e.target;
		t.removeEventListener("dispose", s), n.remove(t.instanceMatrix), t.instanceColor !== null && n.remove(t.instanceColor);
	}
	return {
		update: a,
		dispose: o
	};
}
var Dr = class extends Ie {
	constructor(e = null, t = 1, n = 1, r = 1) {
		super(null), this.image = {
			data: e,
			width: t,
			height: n,
			depth: r
		}, this.magFilter = C, this.minFilter = C, this.wrapR = x, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.needsUpdate = !0;
	}
};
Dr.prototype.isDataTexture2DArray = !0;
var Or = class extends Ie {
	constructor(e = null, t = 1, n = 1, r = 1) {
		super(null), this.image = {
			data: e,
			width: t,
			height: n,
			depth: r
		}, this.magFilter = C, this.minFilter = C, this.wrapR = x, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1, this.needsUpdate = !0;
	}
};
Or.prototype.isDataTexture3D = !0;
var kr = new Ie(), Ar = new Dr(), jr = new Or(), Mr = new rr(), Nr = [], Pr = [], Fr = /* @__PURE__ */ new Float32Array(16), Ir = /* @__PURE__ */ new Float32Array(9), Lr = /* @__PURE__ */ new Float32Array(4);
function Rr(e, t, n) {
	let r = e[0];
	if (r <= 0 || r > 0) return e;
	let i = t * n, a = Nr[i];
	if (a === void 0 && (a = new Float32Array(i), Nr[i] = a), t !== 0) {
		r.toArray(a, 0);
		for (let r = 1, i = 0; r !== t; ++r) i += n, e[r].toArray(a, i);
	}
	return a;
}
function zr(e, t) {
	if (e.length !== t.length) return !1;
	for (let n = 0, r = e.length; n < r; n++) if (e[n] !== t[n]) return !1;
	return !0;
}
function Br(e, t) {
	for (let n = 0, r = t.length; n < r; n++) e[n] = t[n];
}
function Vr(e, t) {
	let n = Pr[t];
	n === void 0 && (n = new Int32Array(t), Pr[t] = n);
	for (let r = 0; r !== t; ++r) n[r] = e.allocateTextureUnit();
	return n;
}
function Hr(e, t) {
	let n = this.cache;
	n[0] !== t && (e.uniform1f(this.addr, t), n[0] = t);
}
function Ur(e, t) {
	let n = this.cache;
	if (t.x !== void 0) (n[0] !== t.x || n[1] !== t.y) && (e.uniform2f(this.addr, t.x, t.y), n[0] = t.x, n[1] = t.y);
	else {
		if (zr(n, t)) return;
		e.uniform2fv(this.addr, t), Br(n, t);
	}
}
function Wr(e, t) {
	let n = this.cache;
	if (t.x !== void 0) (n[0] !== t.x || n[1] !== t.y || n[2] !== t.z) && (e.uniform3f(this.addr, t.x, t.y, t.z), n[0] = t.x, n[1] = t.y, n[2] = t.z);
	else if (t.r !== void 0) (n[0] !== t.r || n[1] !== t.g || n[2] !== t.b) && (e.uniform3f(this.addr, t.r, t.g, t.b), n[0] = t.r, n[1] = t.g, n[2] = t.b);
	else {
		if (zr(n, t)) return;
		e.uniform3fv(this.addr, t), Br(n, t);
	}
}
function Gr(e, t) {
	let n = this.cache;
	if (t.x !== void 0) (n[0] !== t.x || n[1] !== t.y || n[2] !== t.z || n[3] !== t.w) && (e.uniform4f(this.addr, t.x, t.y, t.z, t.w), n[0] = t.x, n[1] = t.y, n[2] = t.z, n[3] = t.w);
	else {
		if (zr(n, t)) return;
		e.uniform4fv(this.addr, t), Br(n, t);
	}
}
function Kr(e, t) {
	let n = this.cache, r = t.elements;
	if (r === void 0) {
		if (zr(n, t)) return;
		e.uniformMatrix2fv(this.addr, !1, t), Br(n, t);
	} else {
		if (zr(n, r)) return;
		Lr.set(r), e.uniformMatrix2fv(this.addr, !1, Lr), Br(n, r);
	}
}
function qr(e, t) {
	let n = this.cache, r = t.elements;
	if (r === void 0) {
		if (zr(n, t)) return;
		e.uniformMatrix3fv(this.addr, !1, t), Br(n, t);
	} else {
		if (zr(n, r)) return;
		Ir.set(r), e.uniformMatrix3fv(this.addr, !1, Ir), Br(n, r);
	}
}
function Jr(e, t) {
	let n = this.cache, r = t.elements;
	if (r === void 0) {
		if (zr(n, t)) return;
		e.uniformMatrix4fv(this.addr, !1, t), Br(n, t);
	} else {
		if (zr(n, r)) return;
		Fr.set(r), e.uniformMatrix4fv(this.addr, !1, Fr), Br(n, r);
	}
}
function Yr(e, t) {
	let n = this.cache;
	n[0] !== t && (e.uniform1i(this.addr, t), n[0] = t);
}
function Xr(e, t) {
	let n = this.cache;
	zr(n, t) || (e.uniform2iv(this.addr, t), Br(n, t));
}
function Zr(e, t) {
	let n = this.cache;
	zr(n, t) || (e.uniform3iv(this.addr, t), Br(n, t));
}
function Qr(e, t) {
	let n = this.cache;
	zr(n, t) || (e.uniform4iv(this.addr, t), Br(n, t));
}
function $r(e, t) {
	let n = this.cache;
	n[0] !== t && (e.uniform1ui(this.addr, t), n[0] = t);
}
function ei(e, t) {
	let n = this.cache;
	zr(n, t) || (e.uniform2uiv(this.addr, t), Br(n, t));
}
function ti(e, t) {
	let n = this.cache;
	zr(n, t) || (e.uniform3uiv(this.addr, t), Br(n, t));
}
function ni(e, t) {
	let n = this.cache;
	zr(n, t) || (e.uniform4uiv(this.addr, t), Br(n, t));
}
function ri(e, t, n) {
	let r = this.cache, i = n.allocateTextureUnit();
	r[0] !== i && (e.uniform1i(this.addr, i), r[0] = i), n.safeSetTexture2D(t || kr, i);
}
function ii(e, t, n) {
	let r = this.cache, i = n.allocateTextureUnit();
	r[0] !== i && (e.uniform1i(this.addr, i), r[0] = i), n.setTexture3D(t || jr, i);
}
function ai(e, t, n) {
	let r = this.cache, i = n.allocateTextureUnit();
	r[0] !== i && (e.uniform1i(this.addr, i), r[0] = i), n.safeSetTextureCube(t || Mr, i);
}
function oi(e, t, n) {
	let r = this.cache, i = n.allocateTextureUnit();
	r[0] !== i && (e.uniform1i(this.addr, i), r[0] = i), n.setTexture2DArray(t || Ar, i);
}
function si(e) {
	switch (e) {
		case 5126: return Hr;
		case 35664: return Ur;
		case 35665: return Wr;
		case 35666: return Gr;
		case 35674: return Kr;
		case 35675: return qr;
		case 35676: return Jr;
		case 5124:
		case 35670: return Yr;
		case 35667:
		case 35671: return Xr;
		case 35668:
		case 35672: return Zr;
		case 35669:
		case 35673: return Qr;
		case 5125: return $r;
		case 36294: return ei;
		case 36295: return ti;
		case 36296: return ni;
		case 35678:
		case 36198:
		case 36298:
		case 36306:
		case 35682: return ri;
		case 35679:
		case 36299:
		case 36307: return ii;
		case 35680:
		case 36300:
		case 36308:
		case 36293: return ai;
		case 36289:
		case 36303:
		case 36311:
		case 36292: return oi;
	}
}
function ci(e, t) {
	e.uniform1fv(this.addr, t);
}
function li(e, t) {
	let n = Rr(t, this.size, 2);
	e.uniform2fv(this.addr, n);
}
function ui(e, t) {
	let n = Rr(t, this.size, 3);
	e.uniform3fv(this.addr, n);
}
function di(e, t) {
	let n = Rr(t, this.size, 4);
	e.uniform4fv(this.addr, n);
}
function fi(e, t) {
	let n = Rr(t, this.size, 4);
	e.uniformMatrix2fv(this.addr, !1, n);
}
function pi(e, t) {
	let n = Rr(t, this.size, 9);
	e.uniformMatrix3fv(this.addr, !1, n);
}
function mi(e, t) {
	let n = Rr(t, this.size, 16);
	e.uniformMatrix4fv(this.addr, !1, n);
}
function hi(e, t) {
	e.uniform1iv(this.addr, t);
}
function gi(e, t) {
	e.uniform2iv(this.addr, t);
}
function _i(e, t) {
	e.uniform3iv(this.addr, t);
}
function vi(e, t) {
	e.uniform4iv(this.addr, t);
}
function yi(e, t) {
	e.uniform1uiv(this.addr, t);
}
function bi(e, t) {
	e.uniform2uiv(this.addr, t);
}
function xi(e, t) {
	e.uniform3uiv(this.addr, t);
}
function Si(e, t) {
	e.uniform4uiv(this.addr, t);
}
function Ci(e, t, n) {
	let r = t.length, i = Vr(n, r);
	e.uniform1iv(this.addr, i);
	for (let e = 0; e !== r; ++e) n.safeSetTexture2D(t[e] || kr, i[e]);
}
function wi(e, t, n) {
	let r = t.length, i = Vr(n, r);
	e.uniform1iv(this.addr, i);
	for (let e = 0; e !== r; ++e) n.safeSetTextureCube(t[e] || Mr, i[e]);
}
function Ti(e) {
	switch (e) {
		case 5126: return ci;
		case 35664: return li;
		case 35665: return ui;
		case 35666: return di;
		case 35674: return fi;
		case 35675: return pi;
		case 35676: return mi;
		case 5124:
		case 35670: return hi;
		case 35667:
		case 35671: return gi;
		case 35668:
		case 35672: return _i;
		case 35669:
		case 35673: return vi;
		case 5125: return yi;
		case 36294: return bi;
		case 36295: return xi;
		case 36296: return Si;
		case 35678:
		case 36198:
		case 36298:
		case 36306:
		case 35682: return Ci;
		case 35680:
		case 36300:
		case 36308:
		case 36293: return wi;
	}
}
function Ei(e, t, n) {
	this.id = e, this.addr = n, this.cache = [], this.setValue = si(t.type);
}
function Di(e, t, n) {
	this.id = e, this.addr = n, this.cache = [], this.size = t.size, this.setValue = Ti(t.type);
}
Di.prototype.updateCache = function(e) {
	let t = this.cache;
	e instanceof Float32Array && t.length !== e.length && (this.cache = new Float32Array(e.length)), Br(t, e);
};
function Oi(e) {
	this.id = e, this.seq = [], this.map = {};
}
Oi.prototype.setValue = function(e, t, n) {
	let r = this.seq;
	for (let i = 0, a = r.length; i !== a; ++i) {
		let a = r[i];
		a.setValue(e, t[a.id], n);
	}
};
var ki = /(\w+)(\])?(\[|\.)?/g;
function Ai(e, t) {
	e.seq.push(t), e.map[t.id] = t;
}
function ji(e, t, n) {
	let r = e.name, i = r.length;
	for (ki.lastIndex = 0;;) {
		let a = ki.exec(r), o = ki.lastIndex, s = a[1], c = a[2] === "]", l = a[3];
		if (c && (s |= 0), l === void 0 || l === "[" && o + 2 === i) {
			Ai(n, l === void 0 ? new Ei(s, e, t) : new Di(s, e, t));
			break;
		}
		{
			let e = n.map[s];
			e === void 0 && (e = new Oi(s), Ai(n, e)), n = e;
		}
	}
}
function Mi(e, t) {
	this.seq = [], this.map = {};
	let n = e.getProgramParameter(t, 35718);
	for (let r = 0; r < n; ++r) {
		let n = e.getActiveUniform(t, r);
		ji(n, e.getUniformLocation(t, n.name), this);
	}
}
Mi.prototype.setValue = function(e, t, n, r) {
	let i = this.map[t];
	i !== void 0 && i.setValue(e, n, r);
}, Mi.prototype.setOptional = function(e, t, n) {
	let r = t[n];
	r !== void 0 && this.setValue(e, n, r);
}, Mi.upload = function(e, t, n, r) {
	for (let i = 0, a = t.length; i !== a; ++i) {
		let a = t[i], o = n[a.id];
		o.needsUpdate !== !1 && a.setValue(e, o.value, r);
	}
}, Mi.seqWithValue = function(e, t) {
	let n = [];
	for (let r = 0, i = e.length; r !== i; ++r) {
		let i = e[r];
		i.id in t && n.push(i);
	}
	return n;
};
function Ni(e, t, n) {
	let r = e.createShader(t);
	return e.shaderSource(r, n), e.compileShader(r), r;
}
var Pi = 0;
function Fi(e) {
	let t = e.split("\n");
	for (let e = 0; e < t.length; e++) t[e] = e + 1 + ": " + t[e];
	return t.join("\n");
}
function Ii(e) {
	switch (e) {
		case ue: return ["Linear", "( value )"];
		case I: return ["sRGB", "( value )"];
		case fe: return ["RGBE", "( value )"];
		case me: return ["RGBM", "( value, 7.0 )"];
		case he: return ["RGBM", "( value, 16.0 )"];
		case ge: return ["RGBD", "( value, 256.0 )"];
		case de: return ["Gamma", "( value, float( GAMMA_FACTOR ) )"];
		case pe: return ["LogLuv", "( value )"];
		default: return console.warn("THREE.WebGLProgram: Unsupported encoding:", e), ["Linear", "( value )"];
	}
}
function Li(e, t, n) {
	let r = e.getShaderParameter(t, 35713), i = e.getShaderInfoLog(t).trim();
	if (r && i === "") return "";
	let a = e.getShaderSource(t);
	return "THREE.WebGLShader: gl.getShaderInfoLog() " + n + "\n" + i + Fi(a);
}
function Ri(e, t) {
	let n = Ii(t);
	return "vec4 " + e + "( vec4 value ) { return " + n[0] + "ToLinear" + n[1] + "; }";
}
function zi(e, t) {
	let n = Ii(t);
	return "vec4 " + e + "( vec4 value ) { return LinearTo" + n[0] + n[1] + "; }";
}
function Bi(e, t) {
	let n;
	switch (t) {
		case 1:
			n = "Linear";
			break;
		case 2:
			n = "Reinhard";
			break;
		case 3:
			n = "OptimizedCineon";
			break;
		case 4:
			n = "ACESFilmic";
			break;
		case 5:
			n = "Custom";
			break;
		default: console.warn("THREE.WebGLProgram: Unsupported toneMapping:", t), n = "Linear";
	}
	return "vec3 " + e + "( vec3 color ) { return " + n + "ToneMapping( color ); }";
}
function Vi(e) {
	return [
		e.extensionDerivatives || e.envMapCubeUV || e.bumpMap || e.tangentSpaceNormalMap || e.clearcoatNormalMap || e.flatShading || e.shaderID === "physical" ? "#extension GL_OES_standard_derivatives : enable" : "",
		(e.extensionFragDepth || e.logarithmicDepthBuffer) && e.rendererExtensionFragDepth ? "#extension GL_EXT_frag_depth : enable" : "",
		e.extensionDrawBuffers && e.rendererExtensionDrawBuffers ? "#extension GL_EXT_draw_buffers : require" : "",
		(e.extensionShaderTextureLOD || e.envMap) && e.rendererExtensionShaderTextureLod ? "#extension GL_EXT_shader_texture_lod : enable" : ""
	].filter(Wi).join("\n");
}
function Hi(e) {
	let t = [];
	for (let n in e) {
		let r = e[n];
		r !== !1 && t.push("#define " + n + " " + r);
	}
	return t.join("\n");
}
function Ui(e, t) {
	let n = {}, r = e.getProgramParameter(t, 35721);
	for (let i = 0; i < r; i++) {
		let r = e.getActiveAttrib(t, i).name;
		n[r] = e.getAttribLocation(t, r);
	}
	return n;
}
function Wi(e) {
	return e !== "";
}
function Gi(e, t) {
	return e.replace(/NUM_DIR_LIGHTS/g, t.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights).replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows);
}
function Ki(e, t) {
	return e.replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
}
var qi = /^[ \t]*#include +<([\w\d./]+)>/gm;
function Ji(e) {
	return e.replace(qi, Yi);
}
function Yi(e, t) {
	let n = q[t];
	if (n === void 0) throw Error("Can not resolve #include <" + t + ">");
	return Ji(n);
}
var Xi = /#pragma unroll_loop[\s]+?for \( int i \= (\d+)\; i < (\d+)\; i \+\+ \) \{([\s\S]+?)(?=\})\}/g, Zi = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function Qi(e) {
	return e.replace(Zi, ea).replace(Xi, $i);
}
function $i(e, t, n, r) {
	return console.warn("WebGLProgram: #pragma unroll_loop shader syntax is deprecated. Please use #pragma unroll_loop_start syntax instead."), ea(e, t, n, r);
}
function ea(e, t, n, r) {
	let i = "";
	for (let e = parseInt(t); e < parseInt(n); e++) i += r.replace(/\[\s*i\s*\]/g, "[ " + e + " ]").replace(/UNROLLED_LOOP_INDEX/g, e);
	return i;
}
function ta(e) {
	let t = "precision " + e.precision + " float;\nprecision " + e.precision + " int;";
	return e.precision === "highp" ? t += "\n#define HIGH_PRECISION" : e.precision === "mediump" ? t += "\n#define MEDIUM_PRECISION" : e.precision === "lowp" && (t += "\n#define LOW_PRECISION"), t;
}
function na(e) {
	let t = "SHADOWMAP_TYPE_BASIC";
	return e.shadowMapType === 1 ? t = "SHADOWMAP_TYPE_PCF" : e.shadowMapType === 2 ? t = "SHADOWMAP_TYPE_PCF_SOFT" : e.shadowMapType === 3 && (t = "SHADOWMAP_TYPE_VSM"), t;
}
function ra(e) {
	let t = "ENVMAP_TYPE_CUBE";
	if (e.envMap) switch (e.envMapMode) {
		case 301:
		case 302:
			t = "ENVMAP_TYPE_CUBE";
			break;
		case 306:
		case 307: t = "ENVMAP_TYPE_CUBE_UV";
	}
	return t;
}
function ia(e) {
	let t = "ENVMAP_MODE_REFLECTION";
	if (e.envMap) switch (e.envMapMode) {
		case 302:
		case 307: t = "ENVMAP_MODE_REFRACTION";
	}
	return t;
}
function aa(e) {
	let t = "ENVMAP_BLENDING_NONE";
	if (e.envMap) switch (e.combine) {
		case 0:
			t = "ENVMAP_BLENDING_MULTIPLY";
			break;
		case 1:
			t = "ENVMAP_BLENDING_MIX";
			break;
		case 2: t = "ENVMAP_BLENDING_ADD";
	}
	return t;
}
function oa(e, t, n, r) {
	let i = e.getContext(), a = n.defines, o = n.vertexShader, s = n.fragmentShader, c = na(n), l = ra(n), u = ia(n), d = aa(n), f = e.gammaFactor > 0 ? e.gammaFactor : 1, p = n.isWebGL2 ? "" : Vi(n), m = Hi(a), h = i.createProgram(), g, _, v = n.glslVersion ? "#version " + n.glslVersion + "\n" : "";
	n.isRawShaderMaterial ? (g = [m].filter(Wi).join("\n"), g.length > 0 && (g += "\n"), _ = [p, m].filter(Wi).join("\n"), _.length > 0 && (_ += "\n")) : (g = [
		ta(n),
		"#define SHADER_NAME " + n.shaderName,
		m,
		n.instancing ? "#define USE_INSTANCING" : "",
		n.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
		n.supportsVertexTextures ? "#define VERTEX_TEXTURES" : "",
		"#define GAMMA_FACTOR " + f,
		"#define MAX_BONES " + n.maxBones,
		n.useFog && n.fog ? "#define USE_FOG" : "",
		n.useFog && n.fogExp2 ? "#define FOG_EXP2" : "",
		n.map ? "#define USE_MAP" : "",
		n.envMap ? "#define USE_ENVMAP" : "",
		n.envMap ? "#define " + u : "",
		n.lightMap ? "#define USE_LIGHTMAP" : "",
		n.aoMap ? "#define USE_AOMAP" : "",
		n.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
		n.bumpMap ? "#define USE_BUMPMAP" : "",
		n.normalMap ? "#define USE_NORMALMAP" : "",
		n.normalMap && n.objectSpaceNormalMap ? "#define OBJECTSPACE_NORMALMAP" : "",
		n.normalMap && n.tangentSpaceNormalMap ? "#define TANGENTSPACE_NORMALMAP" : "",
		n.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
		n.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
		n.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
		n.displacementMap && n.supportsVertexTextures ? "#define USE_DISPLACEMENTMAP" : "",
		n.specularMap ? "#define USE_SPECULARMAP" : "",
		n.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
		n.metalnessMap ? "#define USE_METALNESSMAP" : "",
		n.alphaMap ? "#define USE_ALPHAMAP" : "",
		n.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
		n.vertexTangents ? "#define USE_TANGENT" : "",
		n.vertexColors ? "#define USE_COLOR" : "",
		n.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
		n.vertexUvs ? "#define USE_UV" : "",
		n.uvsVertexOnly ? "#define UVS_VERTEX_ONLY" : "",
		n.flatShading ? "#define FLAT_SHADED" : "",
		n.skinning ? "#define USE_SKINNING" : "",
		n.useVertexTexture ? "#define BONE_TEXTURE" : "",
		n.morphTargets ? "#define USE_MORPHTARGETS" : "",
		n.morphNormals && n.flatShading === !1 ? "#define USE_MORPHNORMALS" : "",
		n.doubleSided ? "#define DOUBLE_SIDED" : "",
		n.flipSided ? "#define FLIP_SIDED" : "",
		n.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
		n.shadowMapEnabled ? "#define " + c : "",
		n.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
		n.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
		n.logarithmicDepthBuffer && n.rendererExtensionFragDepth ? "#define USE_LOGDEPTHBUF_EXT" : "",
		"uniform mat4 modelMatrix;",
		"uniform mat4 modelViewMatrix;",
		"uniform mat4 projectionMatrix;",
		"uniform mat4 viewMatrix;",
		"uniform mat3 normalMatrix;",
		"uniform vec3 cameraPosition;",
		"uniform bool isOrthographic;",
		"#ifdef USE_INSTANCING",
		"	attribute mat4 instanceMatrix;",
		"#endif",
		"#ifdef USE_INSTANCING_COLOR",
		"	attribute vec3 instanceColor;",
		"#endif",
		"attribute vec3 position;",
		"attribute vec3 normal;",
		"attribute vec2 uv;",
		"#ifdef USE_TANGENT",
		"	attribute vec4 tangent;",
		"#endif",
		"#if defined( USE_COLOR_ALPHA )",
		"	attribute vec4 color;",
		"#elif defined( USE_COLOR )",
		"	attribute vec3 color;",
		"#endif",
		"#ifdef USE_MORPHTARGETS",
		"	attribute vec3 morphTarget0;",
		"	attribute vec3 morphTarget1;",
		"	attribute vec3 morphTarget2;",
		"	attribute vec3 morphTarget3;",
		"	#ifdef USE_MORPHNORMALS",
		"		attribute vec3 morphNormal0;",
		"		attribute vec3 morphNormal1;",
		"		attribute vec3 morphNormal2;",
		"		attribute vec3 morphNormal3;",
		"	#else",
		"		attribute vec3 morphTarget4;",
		"		attribute vec3 morphTarget5;",
		"		attribute vec3 morphTarget6;",
		"		attribute vec3 morphTarget7;",
		"	#endif",
		"#endif",
		"#ifdef USE_SKINNING",
		"	attribute vec4 skinIndex;",
		"	attribute vec4 skinWeight;",
		"#endif",
		"\n"
	].filter(Wi).join("\n"), _ = [
		p,
		ta(n),
		"#define SHADER_NAME " + n.shaderName,
		m,
		n.alphaTest ? "#define ALPHATEST " + n.alphaTest + (n.alphaTest % 1 ? "" : ".0") : "",
		"#define GAMMA_FACTOR " + f,
		n.useFog && n.fog ? "#define USE_FOG" : "",
		n.useFog && n.fogExp2 ? "#define FOG_EXP2" : "",
		n.map ? "#define USE_MAP" : "",
		n.matcap ? "#define USE_MATCAP" : "",
		n.envMap ? "#define USE_ENVMAP" : "",
		n.envMap ? "#define " + l : "",
		n.envMap ? "#define " + u : "",
		n.envMap ? "#define " + d : "",
		n.lightMap ? "#define USE_LIGHTMAP" : "",
		n.aoMap ? "#define USE_AOMAP" : "",
		n.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
		n.bumpMap ? "#define USE_BUMPMAP" : "",
		n.normalMap ? "#define USE_NORMALMAP" : "",
		n.normalMap && n.objectSpaceNormalMap ? "#define OBJECTSPACE_NORMALMAP" : "",
		n.normalMap && n.tangentSpaceNormalMap ? "#define TANGENTSPACE_NORMALMAP" : "",
		n.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
		n.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
		n.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
		n.specularMap ? "#define USE_SPECULARMAP" : "",
		n.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
		n.metalnessMap ? "#define USE_METALNESSMAP" : "",
		n.alphaMap ? "#define USE_ALPHAMAP" : "",
		n.sheen ? "#define USE_SHEEN" : "",
		n.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
		n.vertexTangents ? "#define USE_TANGENT" : "",
		n.vertexColors || n.instancingColor ? "#define USE_COLOR" : "",
		n.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
		n.vertexUvs ? "#define USE_UV" : "",
		n.uvsVertexOnly ? "#define UVS_VERTEX_ONLY" : "",
		n.gradientMap ? "#define USE_GRADIENTMAP" : "",
		n.flatShading ? "#define FLAT_SHADED" : "",
		n.doubleSided ? "#define DOUBLE_SIDED" : "",
		n.flipSided ? "#define FLIP_SIDED" : "",
		n.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
		n.shadowMapEnabled ? "#define " + c : "",
		n.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
		n.physicallyCorrectLights ? "#define PHYSICALLY_CORRECT_LIGHTS" : "",
		n.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
		n.logarithmicDepthBuffer && n.rendererExtensionFragDepth ? "#define USE_LOGDEPTHBUF_EXT" : "",
		(n.extensionShaderTextureLOD || n.envMap) && n.rendererExtensionShaderTextureLod ? "#define TEXTURE_LOD_EXT" : "",
		"uniform mat4 viewMatrix;",
		"uniform vec3 cameraPosition;",
		"uniform bool isOrthographic;",
		n.toneMapping === 0 ? "" : "#define TONE_MAPPING",
		n.toneMapping === 0 ? "" : q.tonemapping_pars_fragment,
		n.toneMapping === 0 ? "" : Bi("toneMapping", n.toneMapping),
		n.dithering ? "#define DITHERING" : "",
		q.encodings_pars_fragment,
		n.map ? Ri("mapTexelToLinear", n.mapEncoding) : "",
		n.matcap ? Ri("matcapTexelToLinear", n.matcapEncoding) : "",
		n.envMap ? Ri("envMapTexelToLinear", n.envMapEncoding) : "",
		n.emissiveMap ? Ri("emissiveMapTexelToLinear", n.emissiveMapEncoding) : "",
		n.lightMap ? Ri("lightMapTexelToLinear", n.lightMapEncoding) : "",
		zi("linearToOutputTexel", n.outputEncoding),
		n.depthPacking ? "#define DEPTH_PACKING " + n.depthPacking : "",
		"\n"
	].filter(Wi).join("\n")), o = Ji(o), o = Gi(o, n), o = Ki(o, n), s = Ji(s), s = Gi(s, n), s = Ki(s, n), o = Qi(o), s = Qi(s), n.isWebGL2 && n.isRawShaderMaterial !== !0 && (v = "#version 300 es\n", g = "#define attribute in\n#define varying out\n#define texture2D texture\n" + g, _ = [
		"#define varying in",
		n.glslVersion === "300 es" ? "" : "out highp vec4 pc_fragColor;",
		n.glslVersion === "300 es" ? "" : "#define gl_FragColor pc_fragColor",
		"#define gl_FragDepthEXT gl_FragDepth",
		"#define texture2D texture",
		"#define textureCube texture",
		"#define texture2DProj textureProj",
		"#define texture2DLodEXT textureLod",
		"#define texture2DProjLodEXT textureProjLod",
		"#define textureCubeLodEXT textureLod",
		"#define texture2DGradEXT textureGrad",
		"#define texture2DProjGradEXT textureProjGrad",
		"#define textureCubeGradEXT textureGrad"
	].join("\n") + "\n" + _);
	let y = v + g + o, b = v + _ + s, x = Ni(i, 35633, y), S = Ni(i, 35632, b);
	if (i.attachShader(h, x), i.attachShader(h, S), n.index0AttributeName === void 0 ? n.morphTargets === !0 && i.bindAttribLocation(h, 0, "position") : i.bindAttribLocation(h, 0, n.index0AttributeName), i.linkProgram(h), e.debug.checkShaderErrors) {
		let e = i.getProgramInfoLog(h).trim(), t = i.getShaderInfoLog(x).trim(), n = i.getShaderInfoLog(S).trim(), r = !0, a = !0;
		if (i.getProgramParameter(h, 35714) === !1) {
			r = !1;
			let t = Li(i, x, "vertex"), n = Li(i, S, "fragment");
			console.error("THREE.WebGLProgram: shader error: ", i.getError(), "35715", i.getProgramParameter(h, 35715), "gl.getProgramInfoLog", e, t, n);
		} else e === "" ? (t === "" || n === "") && (a = !1) : console.warn("THREE.WebGLProgram: gl.getProgramInfoLog()", e);
		a && (this.diagnostics = {
			runnable: r,
			programLog: e,
			vertexShader: {
				log: t,
				prefix: g
			},
			fragmentShader: {
				log: n,
				prefix: _
			}
		});
	}
	i.deleteShader(x), i.deleteShader(S);
	let C;
	this.getUniforms = function() {
		return C === void 0 && (C = new Mi(i, h)), C;
	};
	let w;
	return this.getAttributes = function() {
		return w === void 0 && (w = Ui(i, h)), w;
	}, this.destroy = function() {
		r.releaseStatesOfProgram(this), i.deleteProgram(h), this.program = void 0;
	}, this.name = n.shaderName, this.id = Pi++, this.cacheKey = t, this.usedTimes = 1, this.program = h, this.vertexShader = x, this.fragmentShader = S, this;
}
function sa(e, t, n, r, i, a) {
	let o = [], s = r.isWebGL2, c = r.logarithmicDepthBuffer, l = r.floatVertexTextures, u = r.maxVertexUniforms, d = r.vertexTextures, f = r.precision, p = {
		MeshDepthMaterial: "depth",
		MeshDistanceMaterial: "distanceRGBA",
		MeshNormalMaterial: "normal",
		MeshBasicMaterial: "basic",
		MeshLambertMaterial: "lambert",
		MeshPhongMaterial: "phong",
		MeshToonMaterial: "toon",
		MeshStandardMaterial: "physical",
		MeshPhysicalMaterial: "physical",
		MeshMatcapMaterial: "matcap",
		LineBasicMaterial: "basic",
		LineDashedMaterial: "dashed",
		PointsMaterial: "points",
		ShadowMaterial: "shadow",
		SpriteMaterial: "sprite"
	}, m = /* @__PURE__ */ "precision.isWebGL2.supportsVertexTextures.outputEncoding.instancing.instancingColor.map.mapEncoding.matcap.matcapEncoding.envMap.envMapMode.envMapEncoding.envMapCubeUV.lightMap.lightMapEncoding.aoMap.emissiveMap.emissiveMapEncoding.bumpMap.normalMap.objectSpaceNormalMap.tangentSpaceNormalMap.clearcoatMap.clearcoatRoughnessMap.clearcoatNormalMap.displacementMap.specularMap.roughnessMap.metalnessMap.gradientMap.alphaMap.combine.vertexColors.vertexAlphas.vertexTangents.vertexUvs.uvsVertexOnly.fog.useFog.fogExp2.flatShading.sizeAttenuation.logarithmicDepthBuffer.skinning.maxBones.useVertexTexture.morphTargets.morphNormals.premultipliedAlpha.numDirLights.numPointLights.numSpotLights.numHemiLights.numRectAreaLights.numDirLightShadows.numPointLightShadows.numSpotLightShadows.shadowMapEnabled.shadowMapType.toneMapping.physicallyCorrectLights.alphaTest.doubleSided.flipSided.numClippingPlanes.numClipIntersection.depthPacking.dithering.sheen.transmissionMap".split(".");
	function h(e) {
		let t = e.skeleton.bones;
		if (l) return 1024;
		{
			let e = Math.floor((u - 20) / 4), n = Math.min(e, t.length);
			return n < t.length ? (console.warn("THREE.WebGLRenderer: Skeleton has " + t.length + " bones. This GPU supports " + n + "."), 0) : n;
		}
	}
	function g(e) {
		let t;
		return e && e.isTexture ? t = e.encoding : e && e.isWebGLRenderTarget ? (console.warn("THREE.WebGLPrograms.getTextureEncodingFromMap: don't use render targets as textures. Use their .texture property instead."), t = e.texture.encoding) : t = ue, t;
	}
	function _(i, o, u, m, _) {
		let v = m.fog, y = i.isMeshStandardMaterial ? m.environment : null, b = t.get(i.envMap || y), x = p[i.type], S = _.isSkinnedMesh ? h(_) : 0;
		i.precision !== null && (f = r.getMaxPrecision(i.precision), f !== i.precision && console.warn("THREE.WebGLProgram.getParameters:", i.precision, "not supported, using", f, "instead."));
		let C, w;
		if (x) {
			let e = fr[x];
			C = e.vertexShader, w = e.fragmentShader;
		} else C = i.vertexShader, w = i.fragmentShader;
		let T = e.getRenderTarget();
		return {
			isWebGL2: s,
			shaderID: x,
			shaderName: i.type,
			vertexShader: C,
			fragmentShader: w,
			defines: i.defines,
			isRawShaderMaterial: i.isRawShaderMaterial === !0,
			glslVersion: i.glslVersion,
			precision: f,
			instancing: _.isInstancedMesh === !0,
			instancingColor: _.isInstancedMesh === !0 && _.instanceColor !== null,
			supportsVertexTextures: d,
			outputEncoding: T === null ? e.outputEncoding : g(T.texture),
			map: !!i.map,
			mapEncoding: g(i.map),
			matcap: !!i.matcap,
			matcapEncoding: g(i.matcap),
			envMap: !!b,
			envMapMode: b && b.mapping,
			envMapEncoding: g(b),
			envMapCubeUV: !!b && (b.mapping === 306 || b.mapping === 307),
			lightMap: !!i.lightMap,
			lightMapEncoding: g(i.lightMap),
			aoMap: !!i.aoMap,
			emissiveMap: !!i.emissiveMap,
			emissiveMapEncoding: g(i.emissiveMap),
			bumpMap: !!i.bumpMap,
			normalMap: !!i.normalMap,
			objectSpaceNormalMap: i.normalMapType === 1,
			tangentSpaceNormalMap: i.normalMapType === 0,
			clearcoatMap: !!i.clearcoatMap,
			clearcoatRoughnessMap: !!i.clearcoatRoughnessMap,
			clearcoatNormalMap: !!i.clearcoatNormalMap,
			displacementMap: !!i.displacementMap,
			roughnessMap: !!i.roughnessMap,
			metalnessMap: !!i.metalnessMap,
			specularMap: !!i.specularMap,
			alphaMap: !!i.alphaMap,
			gradientMap: !!i.gradientMap,
			sheen: !!i.sheen,
			transmissionMap: !!i.transmissionMap,
			combine: i.combine,
			vertexTangents: i.normalMap && i.vertexTangents,
			vertexColors: i.vertexColors,
			vertexAlphas: i.vertexColors === !0 && _.geometry && _.geometry.attributes.color && _.geometry.attributes.color.itemSize === 4,
			vertexUvs: !!i.map || !!i.bumpMap || !!i.normalMap || !!i.specularMap || !!i.alphaMap || !!i.emissiveMap || !!i.roughnessMap || !!i.metalnessMap || !!i.clearcoatMap || !!i.clearcoatRoughnessMap || !!i.clearcoatNormalMap || !!i.displacementMap || !!i.transmissionMap,
			uvsVertexOnly: !(i.map || i.bumpMap || i.normalMap || i.specularMap || i.alphaMap || i.emissiveMap || i.roughnessMap || i.metalnessMap || i.clearcoatNormalMap || i.transmissionMap) && !!i.displacementMap,
			fog: !!v,
			useFog: i.fog,
			fogExp2: v && v.isFogExp2,
			flatShading: !!i.flatShading,
			sizeAttenuation: i.sizeAttenuation,
			logarithmicDepthBuffer: c,
			skinning: i.skinning && S > 0,
			maxBones: S,
			useVertexTexture: l,
			morphTargets: i.morphTargets,
			morphNormals: i.morphNormals,
			numDirLights: o.directional.length,
			numPointLights: o.point.length,
			numSpotLights: o.spot.length,
			numRectAreaLights: o.rectArea.length,
			numHemiLights: o.hemi.length,
			numDirLightShadows: o.directionalShadowMap.length,
			numPointLightShadows: o.pointShadowMap.length,
			numSpotLightShadows: o.spotShadowMap.length,
			numClippingPlanes: a.numPlanes,
			numClipIntersection: a.numIntersection,
			dithering: i.dithering,
			shadowMapEnabled: e.shadowMap.enabled && u.length > 0,
			shadowMapType: e.shadowMap.type,
			toneMapping: i.toneMapped ? e.toneMapping : 0,
			physicallyCorrectLights: e.physicallyCorrectLights,
			premultipliedAlpha: i.premultipliedAlpha,
			alphaTest: i.alphaTest,
			doubleSided: i.side === 2,
			flipSided: i.side === 1,
			depthPacking: i.depthPacking !== void 0 && i.depthPacking,
			index0AttributeName: i.index0AttributeName,
			extensionDerivatives: i.extensions && i.extensions.derivatives,
			extensionFragDepth: i.extensions && i.extensions.fragDepth,
			extensionDrawBuffers: i.extensions && i.extensions.drawBuffers,
			extensionShaderTextureLOD: i.extensions && i.extensions.shaderTextureLOD,
			rendererExtensionFragDepth: s || n.has("EXT_frag_depth"),
			rendererExtensionDrawBuffers: s || n.has("WEBGL_draw_buffers"),
			rendererExtensionShaderTextureLod: s || n.has("EXT_shader_texture_lod"),
			customProgramCacheKey: i.customProgramCacheKey()
		};
	}
	function v(t) {
		let n = [];
		if (t.shaderID ? n.push(t.shaderID) : (n.push(t.fragmentShader), n.push(t.vertexShader)), t.defines !== void 0) for (let e in t.defines) n.push(e), n.push(t.defines[e]);
		if (t.isRawShaderMaterial === !1) {
			for (let e = 0; e < m.length; e++) n.push(t[m[e]]);
			n.push(e.outputEncoding), n.push(e.gammaFactor);
		}
		return n.push(t.customProgramCacheKey), n.join();
	}
	function y(e) {
		let t = p[e.type], n;
		if (t) {
			let e = fr[t];
			n = Jn.clone(e.uniforms);
		} else n = e.uniforms;
		return n;
	}
	function b(t, n) {
		let r;
		for (let e = 0, t = o.length; e < t; e++) {
			let t = o[e];
			if (t.cacheKey === n) {
				r = t, ++r.usedTimes;
				break;
			}
		}
		return r === void 0 && (r = new oa(e, n, t, i), o.push(r)), r;
	}
	function x(e) {
		if (--e.usedTimes === 0) {
			let t = o.indexOf(e);
			o[t] = o[o.length - 1], o.pop(), e.destroy();
		}
	}
	return {
		getParameters: _,
		getProgramCacheKey: v,
		getUniforms: y,
		acquireProgram: b,
		releaseProgram: x,
		programs: o
	};
}
function ca() {
	let e = /* @__PURE__ */ new WeakMap();
	function t(t) {
		let n = e.get(t);
		return n === void 0 && (n = {}, e.set(t, n)), n;
	}
	function n(t) {
		e.delete(t);
	}
	function r(t, n, r) {
		e.get(t)[n] = r;
	}
	function i() {
		e = /* @__PURE__ */ new WeakMap();
	}
	return {
		get: t,
		remove: n,
		update: r,
		dispose: i
	};
}
function la(e, t) {
	return e.groupOrder === t.groupOrder ? e.renderOrder === t.renderOrder ? e.program === t.program ? e.material.id === t.material.id ? e.z === t.z ? e.id - t.id : e.z - t.z : e.material.id - t.material.id : e.program.id - t.program.id : e.renderOrder - t.renderOrder : e.groupOrder - t.groupOrder;
}
function ua(e, t) {
	return e.groupOrder === t.groupOrder ? e.renderOrder === t.renderOrder ? e.z === t.z ? e.id - t.id : t.z - e.z : e.renderOrder - t.renderOrder : e.groupOrder - t.groupOrder;
}
function da(e) {
	let t = [], n = 0, r = [], i = [], a = { id: -1 };
	function o() {
		n = 0, r.length = 0, i.length = 0;
	}
	function s(r, i, o, s, c, l) {
		let u = t[n], d = e.get(o);
		return u === void 0 ? (u = {
			id: r.id,
			object: r,
			geometry: i,
			material: o,
			program: d.program || a,
			groupOrder: s,
			renderOrder: r.renderOrder,
			z: c,
			group: l
		}, t[n] = u) : (u.id = r.id, u.object = r, u.geometry = i, u.material = o, u.program = d.program || a, u.groupOrder = s, u.renderOrder = r.renderOrder, u.z = c, u.group = l), n++, u;
	}
	function c(e, t, n, a, o, c) {
		let l = s(e, t, n, a, o, c);
		(n.transparent === !0 ? i : r).push(l);
	}
	function l(e, t, n, a, o, c) {
		let l = s(e, t, n, a, o, c);
		(n.transparent === !0 ? i : r).unshift(l);
	}
	function u(e, t) {
		r.length > 1 && r.sort(e || la), i.length > 1 && i.sort(t || ua);
	}
	function d() {
		for (let e = n, r = t.length; e < r; e++) {
			let n = t[e];
			if (n.id === null) break;
			n.id = null, n.object = null, n.geometry = null, n.material = null, n.program = null, n.group = null;
		}
	}
	return {
		opaque: r,
		transparent: i,
		init: o,
		push: c,
		unshift: l,
		finish: d,
		sort: u
	};
}
function fa(e) {
	let t = /* @__PURE__ */ new WeakMap();
	function n(n, r) {
		let i;
		return t.has(n) === !1 ? (i = new da(e), t.set(n, [i])) : r >= t.get(n).length ? (i = new da(e), t.get(n).push(i)) : i = t.get(n)[r], i;
	}
	function r() {
		t = /* @__PURE__ */ new WeakMap();
	}
	return {
		get: n,
		dispose: r
	};
}
function pa() {
	let e = {};
	return { get: function(t) {
		if (e[t.id] !== void 0) return e[t.id];
		let n;
		switch (t.type) {
			case "DirectionalLight":
				n = {
					direction: new B(),
					color: new W()
				};
				break;
			case "SpotLight":
				n = {
					position: new B(),
					direction: new B(),
					color: new W(),
					distance: 0,
					coneCos: 0,
					penumbraCos: 0,
					decay: 0
				};
				break;
			case "PointLight":
				n = {
					position: new B(),
					color: new W(),
					distance: 0,
					decay: 0
				};
				break;
			case "HemisphereLight":
				n = {
					direction: new B(),
					skyColor: new W(),
					groundColor: new W()
				};
				break;
			case "RectAreaLight": n = {
				color: new W(),
				position: new B(),
				halfWidth: new B(),
				halfHeight: new B()
			};
		}
		return e[t.id] = n, n;
	} };
}
function ma() {
	let e = {};
	return { get: function(t) {
		if (e[t.id] !== void 0) return e[t.id];
		let n;
		switch (t.type) {
			case "DirectionalLight":
			case "SpotLight":
				n = {
					shadowBias: 0,
					shadowNormalBias: 0,
					shadowRadius: 1,
					shadowMapSize: new R()
				};
				break;
			case "PointLight": n = {
				shadowBias: 0,
				shadowNormalBias: 0,
				shadowRadius: 1,
				shadowMapSize: new R(),
				shadowCameraNear: 1,
				shadowCameraFar: 1e3
			};
		}
		return e[t.id] = n, n;
	} };
}
var ha = 0;
function ga(e, t) {
	return +!!t.castShadow - !!e.castShadow;
}
function _a(e, t) {
	let n = new pa(), r = ma(), i = {
		version: 0,
		hash: {
			directionalLength: -1,
			pointLength: -1,
			spotLength: -1,
			rectAreaLength: -1,
			hemiLength: -1,
			numDirectionalShadows: -1,
			numPointShadows: -1,
			numSpotShadows: -1
		},
		ambient: [
			0,
			0,
			0
		],
		probe: [],
		directional: [],
		directionalShadow: [],
		directionalShadowMap: [],
		directionalShadowMatrix: [],
		spot: [],
		spotShadow: [],
		spotShadowMap: [],
		spotShadowMatrix: [],
		rectArea: [],
		rectAreaLTC1: null,
		rectAreaLTC2: null,
		point: [],
		pointShadow: [],
		pointShadowMap: [],
		pointShadowMatrix: [],
		hemi: []
	};
	for (let e = 0; e < 9; e++) i.probe.push(new B());
	let a = new B(), o = new V(), s = new V();
	function c(a) {
		let o = 0, s = 0, c = 0;
		for (let e = 0; e < 9; e++) i.probe[e].set(0, 0, 0);
		let l = 0, u = 0, d = 0, f = 0, p = 0, m = 0, h = 0, g = 0;
		a.sort(ga);
		for (let e = 0, t = a.length; e < t; e++) {
			let t = a[e], _ = t.color, v = t.intensity, y = t.distance, b = t.shadow && t.shadow.map ? t.shadow.map.texture : null;
			if (t.isAmbientLight) o += _.r * v, s += _.g * v, c += _.b * v;
			else if (t.isLightProbe) for (let e = 0; e < 9; e++) i.probe[e].addScaledVector(t.sh.coefficients[e], v);
			else if (t.isDirectionalLight) {
				let e = n.get(t);
				if (e.color.copy(t.color).multiplyScalar(t.intensity), t.castShadow) {
					let e = t.shadow, n = r.get(t);
					n.shadowBias = e.bias, n.shadowNormalBias = e.normalBias, n.shadowRadius = e.radius, n.shadowMapSize = e.mapSize, i.directionalShadow[l] = n, i.directionalShadowMap[l] = b, i.directionalShadowMatrix[l] = t.shadow.matrix, m++;
				}
				i.directional[l] = e, l++;
			} else if (t.isSpotLight) {
				let e = n.get(t);
				if (e.position.setFromMatrixPosition(t.matrixWorld), e.color.copy(_).multiplyScalar(v), e.distance = y, e.coneCos = Math.cos(t.angle), e.penumbraCos = Math.cos(t.angle * (1 - t.penumbra)), e.decay = t.decay, t.castShadow) {
					let e = t.shadow, n = r.get(t);
					n.shadowBias = e.bias, n.shadowNormalBias = e.normalBias, n.shadowRadius = e.radius, n.shadowMapSize = e.mapSize, i.spotShadow[d] = n, i.spotShadowMap[d] = b, i.spotShadowMatrix[d] = t.shadow.matrix, g++;
				}
				i.spot[d] = e, d++;
			} else if (t.isRectAreaLight) {
				let e = n.get(t);
				e.color.copy(_).multiplyScalar(v), e.halfWidth.set(t.width * .5, 0, 0), e.halfHeight.set(0, t.height * .5, 0), i.rectArea[f] = e, f++;
			} else if (t.isPointLight) {
				let e = n.get(t);
				if (e.color.copy(t.color).multiplyScalar(t.intensity), e.distance = t.distance, e.decay = t.decay, t.castShadow) {
					let e = t.shadow, n = r.get(t);
					n.shadowBias = e.bias, n.shadowNormalBias = e.normalBias, n.shadowRadius = e.radius, n.shadowMapSize = e.mapSize, n.shadowCameraNear = e.camera.near, n.shadowCameraFar = e.camera.far, i.pointShadow[u] = n, i.pointShadowMap[u] = b, i.pointShadowMatrix[u] = t.shadow.matrix, h++;
				}
				i.point[u] = e, u++;
			} else if (t.isHemisphereLight) {
				let e = n.get(t);
				e.skyColor.copy(t.color).multiplyScalar(v), e.groundColor.copy(t.groundColor).multiplyScalar(v), i.hemi[p] = e, p++;
			}
		}
		f > 0 && (t.isWebGL2 || e.has("OES_texture_float_linear") === !0 ? (i.rectAreaLTC1 = J.LTC_FLOAT_1, i.rectAreaLTC2 = J.LTC_FLOAT_2) : e.has("OES_texture_half_float_linear") === !0 ? (i.rectAreaLTC1 = J.LTC_HALF_1, i.rectAreaLTC2 = J.LTC_HALF_2) : console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")), i.ambient[0] = o, i.ambient[1] = s, i.ambient[2] = c;
		let _ = i.hash;
		(_.directionalLength !== l || _.pointLength !== u || _.spotLength !== d || _.rectAreaLength !== f || _.hemiLength !== p || _.numDirectionalShadows !== m || _.numPointShadows !== h || _.numSpotShadows !== g) && (i.directional.length = l, i.spot.length = d, i.rectArea.length = f, i.point.length = u, i.hemi.length = p, i.directionalShadow.length = m, i.directionalShadowMap.length = m, i.pointShadow.length = h, i.pointShadowMap.length = h, i.spotShadow.length = g, i.spotShadowMap.length = g, i.directionalShadowMatrix.length = m, i.pointShadowMatrix.length = h, i.spotShadowMatrix.length = g, _.directionalLength = l, _.pointLength = u, _.spotLength = d, _.rectAreaLength = f, _.hemiLength = p, _.numDirectionalShadows = m, _.numPointShadows = h, _.numSpotShadows = g, i.version = ha++);
	}
	function l(e, t) {
		let n = 0, r = 0, c = 0, l = 0, u = 0, d = t.matrixWorldInverse;
		for (let t = 0, f = e.length; t < f; t++) {
			let f = e[t];
			if (f.isDirectionalLight) {
				let e = i.directional[n];
				e.direction.setFromMatrixPosition(f.matrixWorld), a.setFromMatrixPosition(f.target.matrixWorld), e.direction.sub(a), e.direction.transformDirection(d), n++;
			} else if (f.isSpotLight) {
				let e = i.spot[c];
				e.position.setFromMatrixPosition(f.matrixWorld), e.position.applyMatrix4(d), e.direction.setFromMatrixPosition(f.matrixWorld), a.setFromMatrixPosition(f.target.matrixWorld), e.direction.sub(a), e.direction.transformDirection(d), c++;
			} else if (f.isRectAreaLight) {
				let e = i.rectArea[l];
				e.position.setFromMatrixPosition(f.matrixWorld), e.position.applyMatrix4(d), s.identity(), o.copy(f.matrixWorld), o.premultiply(d), s.extractRotation(o), e.halfWidth.set(f.width * .5, 0, 0), e.halfHeight.set(0, f.height * .5, 0), e.halfWidth.applyMatrix4(s), e.halfHeight.applyMatrix4(s), l++;
			} else if (f.isPointLight) {
				let e = i.point[r];
				e.position.setFromMatrixPosition(f.matrixWorld), e.position.applyMatrix4(d), r++;
			} else if (f.isHemisphereLight) {
				let e = i.hemi[u];
				e.direction.setFromMatrixPosition(f.matrixWorld), e.direction.transformDirection(d), e.direction.normalize(), u++;
			}
		}
	}
	return {
		setup: c,
		setupView: l,
		state: i
	};
}
function va(e, t) {
	let n = new _a(e, t), r = [], i = [];
	function a() {
		r.length = 0, i.length = 0;
	}
	function o(e) {
		r.push(e);
	}
	function s(e) {
		i.push(e);
	}
	function c() {
		n.setup(r);
	}
	function l(e) {
		n.setupView(r, e);
	}
	return {
		init: a,
		state: {
			lightsArray: r,
			shadowsArray: i,
			lights: n
		},
		setupLights: c,
		setupLightsView: l,
		pushLight: o,
		pushShadow: s
	};
}
function ya(e, t) {
	let n = /* @__PURE__ */ new WeakMap();
	function r(r, i = 0) {
		let a;
		return n.has(r) === !1 ? (a = new va(e, t), n.set(r, [a])) : i >= n.get(r).length ? (a = new va(e, t), n.get(r).push(a)) : a = n.get(r)[i], a;
	}
	function i() {
		n = /* @__PURE__ */ new WeakMap();
	}
	return {
		get: r,
		dispose: i
	};
}
var ba = class extends nn {
	constructor(e) {
		super(), this.type = "MeshDepthMaterial", this.depthPacking = _e, this.skinning = !1, this.morphTargets = !1, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.depthPacking = e.depthPacking, this.skinning = e.skinning, this.morphTargets = e.morphTargets, this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this;
	}
};
ba.prototype.isMeshDepthMaterial = !0;
var xa = class extends nn {
	constructor(e) {
		super(), this.type = "MeshDistanceMaterial", this.referencePosition = new B(), this.nearDistance = 1, this.farDistance = 1e3, this.skinning = !1, this.morphTargets = !1, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.fog = !1, this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.referencePosition.copy(e.referencePosition), this.nearDistance = e.nearDistance, this.farDistance = e.farDistance, this.skinning = e.skinning, this.morphTargets = e.morphTargets, this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this;
	}
};
xa.prototype.isMeshDistanceMaterial = !0;
var Sa = "uniform sampler2D shadow_pass;\nuniform vec2 resolution;\nuniform float radius;\n#include <packing>\nvoid main() {\n	float mean = 0.0;\n	float squared_mean = 0.0;\n	float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy ) / resolution ) );\n	for ( float i = -1.0; i < 1.0 ; i += SAMPLE_RATE) {\n		#ifdef HORIZONTAL_PASS\n			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( i, 0.0 ) * radius ) / resolution ) );\n			mean += distribution.x;\n			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;\n		#else\n			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, i ) * radius ) / resolution ) );\n			mean += depth;\n			squared_mean += depth * depth;\n		#endif\n	}\n	mean = mean * HALF_SAMPLE_RATE;\n	squared_mean = squared_mean * HALF_SAMPLE_RATE;\n	float std_dev = sqrt( squared_mean - mean * mean );\n	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );\n}", Ca = "void main() {\n	gl_Position = vec4( position, 1.0 );\n}";
function wa(e, t, n) {
	let r = new cr(), i = new R(), a = new R(), o = new z(), s = [], c = [], l = {}, u = n.maxTextureSize, d = {
		0: 1,
		1: 0,
		2: 2
	}, f = new Zn({
		defines: {
			SAMPLE_RATE: .25,
			HALF_SAMPLE_RATE: 1 / 8
		},
		uniforms: {
			shadow_pass: { value: null },
			resolution: { value: new R() },
			radius: { value: 4 }
		},
		vertexShader: Ca,
		fragmentShader: Sa
	}), p = f.clone();
	p.defines.HORIZONTAL_PASS = 1;
	let m = new K();
	m.setAttribute("position", new pn(new Float32Array([
		-1,
		-1,
		.5,
		3,
		-1,
		.5,
		-1,
		3,
		.5
	]), 3));
	let h = new Hn(m, f), g = this;
	this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = 1, this.render = function(t, n, s) {
		if (g.enabled === !1 || g.autoUpdate === !1 && g.needsUpdate === !1 || t.length === 0) return;
		let c = e.getRenderTarget(), l = e.getActiveCubeFace(), d = e.getActiveMipmapLevel(), f = e.state;
		f.setBlending(0), f.buffers.color.setClear(1, 1, 1, 1), f.buffers.depth.setTest(!0), f.setScissorTest(!1);
		for (let c = 0, l = t.length; c < l; c++) {
			let l = t[c], d = l.shadow;
			if (d === void 0) {
				console.warn("THREE.WebGLShadowMap:", l, "has no shadow.");
				continue;
			}
			if (d.autoUpdate === !1 && d.needsUpdate === !1) continue;
			i.copy(d.mapSize);
			let p = d.getFrameExtents();
			if (i.multiply(p), a.copy(d.mapSize), (i.x > u || i.y > u) && (i.x > u && (a.x = Math.floor(u / p.x), i.x = a.x * p.x, d.mapSize.x = a.x), i.y > u && (a.y = Math.floor(u / p.y), i.y = a.y * p.y, d.mapSize.y = a.y)), d.map === null && !d.isPointLightShadow && this.type === 3) {
				let e = {
					minFilter: E,
					magFilter: E,
					format: A
				};
				d.map = new Re(i.x, i.y, e), d.map.texture.name = l.name + ".shadowMap", d.mapPass = new Re(i.x, i.y, e), d.camera.updateProjectionMatrix();
			}
			if (d.map === null) {
				let e = {
					minFilter: C,
					magFilter: C,
					format: A
				};
				d.map = new Re(i.x, i.y, e), d.map.texture.name = l.name + ".shadowMap", d.camera.updateProjectionMatrix();
			}
			e.setRenderTarget(d.map), e.clear();
			let m = d.getViewportCount();
			for (let e = 0; e < m; e++) {
				let t = d.getViewport(e);
				o.set(a.x * t.x, a.y * t.y, a.x * t.z, a.y * t.w), f.viewport(o), d.updateMatrices(l, e), r = d.getFrustum(), x(n, s, d.camera, l, this.type);
			}
			!d.isPointLightShadow && this.type === 3 && _(d, s), d.needsUpdate = !1;
		}
		g.needsUpdate = !1, e.setRenderTarget(c, l, d);
	};
	function _(n, r) {
		let i = t.update(h);
		f.uniforms.shadow_pass.value = n.map.texture, f.uniforms.resolution.value = n.mapSize, f.uniforms.radius.value = n.radius, e.setRenderTarget(n.mapPass), e.clear(), e.renderBufferDirect(r, null, i, f, h, null), p.uniforms.shadow_pass.value = n.mapPass.texture, p.uniforms.resolution.value = n.mapSize, p.uniforms.radius.value = n.radius, e.setRenderTarget(n.map), e.clear(), e.renderBufferDirect(r, null, i, p, h, null);
	}
	function v(e, t, n) {
		let r = e | 0 | t << 1 | n << 2, i = s[r];
		return i === void 0 && (i = new ba({
			depthPacking: ve,
			morphTargets: e,
			skinning: t
		}), s[r] = i), i;
	}
	function y(e, t, n) {
		let r = e | 0 | t << 1 | n << 2, i = c[r];
		return i === void 0 && (i = new xa({
			morphTargets: e,
			skinning: t
		}), c[r] = i), i;
	}
	function b(t, n, r, i, a, o, s) {
		let c = null, u = v, f = t.customDepthMaterial;
		if (i.isPointLight === !0 && (u = y, f = t.customDistanceMaterial), f === void 0) {
			let e = !1;
			r.morphTargets === !0 && (e = n.morphAttributes && n.morphAttributes.position && n.morphAttributes.position.length > 0);
			let i = !1;
			t.isSkinnedMesh === !0 && (r.skinning === !0 ? i = !0 : console.warn("THREE.WebGLShadowMap: THREE.SkinnedMesh with material.skinning set to false:", t));
			let a = t.isInstancedMesh === !0;
			c = u(e, i, a);
		} else c = f;
		if (e.localClippingEnabled && r.clipShadows === !0 && r.clippingPlanes.length !== 0) {
			let e = c.uuid, t = r.uuid, n = l[e];
			n === void 0 && (n = {}, l[e] = n);
			let i = n[t];
			i === void 0 && (i = c.clone(), n[t] = i), c = i;
		}
		return c.visible = r.visible, c.wireframe = r.wireframe, s === 3 ? c.side = r.shadowSide === null ? r.side : r.shadowSide : c.side = r.shadowSide === null ? d[r.side] : r.shadowSide, c.clipShadows = r.clipShadows, c.clippingPlanes = r.clippingPlanes, c.clipIntersection = r.clipIntersection, c.wireframeLinewidth = r.wireframeLinewidth, c.linewidth = r.linewidth, i.isPointLight === !0 && c.isMeshDistanceMaterial === !0 && (c.referencePosition.setFromMatrixPosition(i.matrixWorld), c.nearDistance = a, c.farDistance = o), c;
	}
	function x(n, i, a, o, s) {
		if (n.visible === !1) return;
		if (n.layers.test(i.layers) && (n.isMesh || n.isLine || n.isPoints) && (n.castShadow || n.receiveShadow && s === 3) && (!n.frustumCulled || r.intersectsObject(n))) {
			n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse, n.matrixWorld);
			let r = t.update(n), i = n.material;
			if (Array.isArray(i)) {
				let t = r.groups;
				for (let c = 0, l = t.length; c < l; c++) {
					let l = t[c], u = i[l.materialIndex];
					if (u && u.visible) {
						let t = b(n, r, u, o, a.near, a.far, s);
						e.renderBufferDirect(a, null, r, t, n, l);
					}
				}
			} else if (i.visible) {
				let t = b(n, r, i, o, a.near, a.far, s);
				e.renderBufferDirect(a, null, r, t, n, null);
			}
		}
		let c = n.children;
		for (let e = 0, t = c.length; e < t; e++) x(c[e], i, a, o, s);
	}
}
function Ta(e, t, n) {
	let r = n.isWebGL2;
	function i() {
		let t = !1, n = new z(), r = null, i = new z(0, 0, 0, 0);
		return {
			setMask: function(n) {
				r !== n && !t && (e.colorMask(n, n, n, n), r = n);
			},
			setLocked: function(e) {
				t = e;
			},
			setClear: function(t, r, a, o, s) {
				s === !0 && (t *= o, r *= o, a *= o), n.set(t, r, a, o), i.equals(n) === !1 && (e.clearColor(t, r, a, o), i.copy(n));
			},
			reset: function() {
				t = !1, r = null, i.set(-1, 0, 0, 0);
			}
		};
	}
	function a() {
		let t = !1, n = null, r = null, i = null;
		return {
			setTest: function(e) {
				e ? j(2929) : M(2929);
			},
			setMask: function(r) {
				n !== r && !t && (e.depthMask(r), n = r);
			},
			setFunc: function(t) {
				if (r !== t) {
					if (t) switch (t) {
						case 0:
							e.depthFunc(512);
							break;
						case 1:
							e.depthFunc(519);
							break;
						case 2:
							e.depthFunc(513);
							break;
						case 3:
							e.depthFunc(515);
							break;
						case 4:
							e.depthFunc(514);
							break;
						case 5:
							e.depthFunc(518);
							break;
						case 6:
							e.depthFunc(516);
							break;
						case 7:
							e.depthFunc(517);
							break;
						default: e.depthFunc(515);
					}
					else e.depthFunc(515);
					r = t;
				}
			},
			setLocked: function(e) {
				t = e;
			},
			setClear: function(t) {
				i !== t && (e.clearDepth(t), i = t);
			},
			reset: function() {
				t = !1, n = null, r = null, i = null;
			}
		};
	}
	function o() {
		let t = !1, n = null, r = null, i = null, a = null, o = null, s = null, c = null, l = null;
		return {
			setTest: function(e) {
				t || (e ? j(2960) : M(2960));
			},
			setMask: function(r) {
				n !== r && !t && (e.stencilMask(r), n = r);
			},
			setFunc: function(t, n, o) {
				(r !== t || i !== n || a !== o) && (e.stencilFunc(t, n, o), r = t, i = n, a = o);
			},
			setOp: function(t, n, r) {
				(o !== t || s !== n || c !== r) && (e.stencilOp(t, n, r), o = t, s = n, c = r);
			},
			setLocked: function(e) {
				t = e;
			},
			setClear: function(t) {
				l !== t && (e.clearStencil(t), l = t);
			},
			reset: function() {
				t = !1, n = null, r = null, i = null, a = null, o = null, s = null, c = null, l = null;
			}
		};
	}
	let s = new i(), c = new a(), l = new o(), u = {}, d = null, f = {}, p = null, m = !1, h = null, g = null, _ = null, v = null, y = null, b = null, x = null, S = !1, C = null, w = null, T = null, E = null, D = null, ee = e.getParameter(35661), te = !1, ne = 0, re = e.getParameter(7938);
	re.indexOf("WebGL") === -1 ? re.indexOf("OpenGL ES") !== -1 && (ne = parseFloat(/^OpenGL ES (\d)/.exec(re)[1]), te = ne >= 2) : (ne = parseFloat(/^WebGL (\d)/.exec(re)[1]), te = ne >= 1);
	let O = null, k = {}, A = new z(0, 0, e.canvas.width, e.canvas.height), ie = new z(0, 0, e.canvas.width, e.canvas.height);
	function ae(t, n, r) {
		let i = /* @__PURE__ */ new Uint8Array(4), a = e.createTexture();
		e.bindTexture(t, a), e.texParameteri(t, 10241, 9728), e.texParameteri(t, 10240, 9728);
		for (let t = 0; t < r; t++) e.texImage2D(n + t, 0, 6408, 1, 1, 0, 6408, 5121, i);
		return a;
	}
	let oe = {};
	oe[3553] = ae(3553, 3553, 1), oe[34067] = ae(34067, 34069, 6), s.setClear(0, 0, 0, 1), c.setClear(1), l.setClear(0), j(2929), c.setFunc(3), I(!1), de(1), j(2884), F(0);
	function j(t) {
		u[t] !== !0 && (e.enable(t), u[t] = !0);
	}
	function M(t) {
		u[t] !== !1 && (e.disable(t), u[t] = !1);
	}
	function se(t) {
		t !== d && (e.bindFramebuffer(36160, t), d = t);
	}
	function ce(t, n) {
		n === null && d !== null && (n = d), f[t] !== n && (e.bindFramebuffer(t, n), f[t] = n, r && (t === 36009 && (f[36160] = n), t === 36160 && (f[36009] = n)));
	}
	function N(t) {
		return p !== t && (e.useProgram(t), p = t, !0);
	}
	let le = {
		100: 32774,
		101: 32778,
		102: 32779
	};
	if (r) le[103] = 32775, le[104] = 32776;
	else {
		let e = t.get("EXT_blend_minmax");
		e !== null && (le[103] = e.MIN_EXT, le[104] = e.MAX_EXT);
	}
	let P = {
		200: 0,
		201: 1,
		202: 768,
		204: 770,
		210: 776,
		208: 774,
		206: 772,
		203: 769,
		205: 771,
		209: 775,
		207: 773
	};
	function F(t, n, r, i, a, o, s, c) {
		if (t === 0) m === !0 && (M(3042), m = !1);
		else if (m === !1 && (j(3042), m = !0), t !== 5) {
			if (t !== h || c !== S) {
				if ((g !== 100 || y !== 100) && (e.blendEquation(32774), g = 100, y = 100), c) switch (t) {
					case 1:
						e.blendFuncSeparate(1, 771, 1, 771);
						break;
					case 2:
						e.blendFunc(1, 1);
						break;
					case 3:
						e.blendFuncSeparate(0, 0, 769, 771);
						break;
					case 4:
						e.blendFuncSeparate(0, 768, 0, 770);
						break;
					default: console.error("THREE.WebGLState: Invalid blending: ", t);
				}
				else switch (t) {
					case 1:
						e.blendFuncSeparate(770, 771, 1, 771);
						break;
					case 2:
						e.blendFunc(770, 1);
						break;
					case 3:
						e.blendFunc(0, 769);
						break;
					case 4:
						e.blendFunc(0, 768);
						break;
					default: console.error("THREE.WebGLState: Invalid blending: ", t);
				}
				_ = null, v = null, b = null, x = null, h = t, S = c;
			}
		} else a ||= n, o ||= r, s ||= i, (n !== g || a !== y) && (e.blendEquationSeparate(le[n], le[a]), g = n, y = a), (r !== _ || i !== v || o !== b || s !== x) && (e.blendFuncSeparate(P[r], P[i], P[o], P[s]), _ = r, v = i, b = o, x = s), h = t, S = null;
	}
	function ue(e, t) {
		e.side === 2 ? M(2884) : j(2884);
		let n = e.side === 1;
		t && (n = !n), I(n), e.blending === 1 && e.transparent === !1 ? F(0) : F(e.blending, e.blendEquation, e.blendSrc, e.blendDst, e.blendEquationAlpha, e.blendSrcAlpha, e.blendDstAlpha, e.premultipliedAlpha), c.setFunc(e.depthFunc), c.setTest(e.depthTest), c.setMask(e.depthWrite), s.setMask(e.colorWrite);
		let r = e.stencilWrite;
		l.setTest(r), r && (l.setMask(e.stencilWriteMask), l.setFunc(e.stencilFunc, e.stencilRef, e.stencilFuncMask), l.setOp(e.stencilFail, e.stencilZFail, e.stencilZPass)), pe(e.polygonOffset, e.polygonOffsetFactor, e.polygonOffsetUnits), e.alphaToCoverage === !0 ? j(32926) : M(32926);
	}
	function I(t) {
		C !== t && (t ? e.frontFace(2304) : e.frontFace(2305), C = t);
	}
	function de(t) {
		t === 0 ? M(2884) : (j(2884), t !== w && (t === 1 ? e.cullFace(1029) : t === 2 ? e.cullFace(1028) : e.cullFace(1032))), w = t;
	}
	function fe(t) {
		t !== T && (te && e.lineWidth(t), T = t);
	}
	function pe(t, n, r) {
		t ? (j(32823), (E !== n || D !== r) && (e.polygonOffset(n, r), E = n, D = r)) : M(32823);
	}
	function me(e) {
		e ? j(3089) : M(3089);
	}
	function he(t) {
		t === void 0 && (t = 33984 + ee - 1), O !== t && (e.activeTexture(t), O = t);
	}
	function ge(t, n) {
		O === null && he();
		let r = k[O];
		r === void 0 && (r = {
			type: void 0,
			texture: void 0
		}, k[O] = r), (r.type !== t || r.texture !== n) && (e.bindTexture(t, n || oe[t]), r.type = t, r.texture = n);
	}
	function _e() {
		let t = k[O];
		t !== void 0 && t.type !== void 0 && (e.bindTexture(t.type, null), t.type = void 0, t.texture = void 0);
	}
	function ve() {
		try {
			e.compressedTexImage2D.apply(e, arguments);
		} catch (e) {
			console.error("THREE.WebGLState:", e);
		}
	}
	function ye() {
		try {
			e.texImage2D.apply(e, arguments);
		} catch (e) {
			console.error("THREE.WebGLState:", e);
		}
	}
	function be() {
		try {
			e.texImage3D.apply(e, arguments);
		} catch (e) {
			console.error("THREE.WebGLState:", e);
		}
	}
	function xe(t) {
		A.equals(t) === !1 && (e.scissor(t.x, t.y, t.z, t.w), A.copy(t));
	}
	function Se(t) {
		ie.equals(t) === !1 && (e.viewport(t.x, t.y, t.z, t.w), ie.copy(t));
	}
	function L() {
		e.disable(3042), e.disable(2884), e.disable(2929), e.disable(32823), e.disable(3089), e.disable(2960), e.disable(32926), e.blendEquation(32774), e.blendFunc(1, 0), e.blendFuncSeparate(1, 0, 1, 0), e.colorMask(!0, !0, !0, !0), e.clearColor(0, 0, 0, 0), e.depthMask(!0), e.depthFunc(513), e.clearDepth(1), e.stencilMask(0xffffffff), e.stencilFunc(519, 0, 0xffffffff), e.stencilOp(7680, 7680, 7680), e.clearStencil(0), e.cullFace(1029), e.frontFace(2305), e.polygonOffset(0, 0), e.activeTexture(33984), e.bindFramebuffer(36160, null), r === !0 && (e.bindFramebuffer(36009, null), e.bindFramebuffer(36008, null)), e.useProgram(null), e.lineWidth(1), e.scissor(0, 0, e.canvas.width, e.canvas.height), e.viewport(0, 0, e.canvas.width, e.canvas.height), u = {}, O = null, k = {}, d = null, f = {}, p = null, m = !1, h = null, g = null, _ = null, v = null, y = null, b = null, x = null, S = !1, C = null, w = null, T = null, E = null, D = null, A.set(0, 0, e.canvas.width, e.canvas.height), ie.set(0, 0, e.canvas.width, e.canvas.height), s.reset(), c.reset(), l.reset();
	}
	return {
		buffers: {
			color: s,
			depth: c,
			stencil: l
		},
		enable: j,
		disable: M,
		bindFramebuffer: ce,
		bindXRFramebuffer: se,
		useProgram: N,
		setBlending: F,
		setMaterial: ue,
		setFlipSided: I,
		setCullFace: de,
		setLineWidth: fe,
		setPolygonOffset: pe,
		setScissorTest: me,
		activeTexture: he,
		bindTexture: ge,
		unbindTexture: _e,
		compressedTexImage2D: ve,
		texImage2D: ye,
		texImage3D: be,
		scissor: xe,
		viewport: Se,
		reset: L
	};
}
function Ea(e, t, n, r, i, a, o) {
	let s = i.isWebGL2, c = i.maxTextures, l = i.maxCubemapSize, u = i.maxTextureSize, d = i.maxSamples, f = /* @__PURE__ */ new WeakMap(), p, m = !1;
	try {
		m = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
	} catch {}
	function h(e, t) {
		return m ? new OffscreenCanvas(e, t) : document.createElementNS("http://www.w3.org/1999/xhtml", "canvas");
	}
	function g(e, t, n, r) {
		let i = 1;
		if ((e.width > r || e.height > r) && (i = r / Math.max(e.width, e.height)), i < 1 || t === !0) {
			if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap) {
				let r = t ? je : Math.floor, a = r(i * e.width), o = r(i * e.height);
				p === void 0 && (p = h(a, o));
				let s = n ? h(a, o) : p;
				return s.width = a, s.height = o, s.getContext("2d").drawImage(e, 0, 0, a, o), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + e.width + "x" + e.height + ") to (" + a + "x" + o + ")."), s;
			}
			return "data" in e && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + e.width + "x" + e.height + ")."), e;
		}
		return e;
	}
	function _(e) {
		return ke(e.width) && ke(e.height);
	}
	function v(e) {
		return s ? !1 : e.wrapS !== 1001 || e.wrapT !== 1001 || e.minFilter !== 1003 && e.minFilter !== 1006;
	}
	function y(e, t) {
		return e.generateMipmaps && t && e.minFilter !== 1003 && e.minFilter !== 1006;
	}
	function te(t, n, i, a) {
		e.generateMipmap(t);
		let o = r.get(n);
		o.__maxMipLevel = Math.log2(Math.max(i, a));
	}
	function re(n, r, i) {
		if (s === !1) return r;
		if (n !== null) {
			if (e[n] !== void 0) return e[n];
			console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + n + "'");
		}
		let a = r;
		return r === 6403 && (i === 5126 && (a = 33326), i === 5131 && (a = 33325), i === 5121 && (a = 33321)), r === 6407 && (i === 5126 && (a = 34837), i === 5131 && (a = 34843), i === 5121 && (a = 32849)), r === 6408 && (i === 5126 && (a = 34836), i === 5131 && (a = 34842), i === 5121 && (a = 32856)), (a === 33325 || a === 33326 || a === 34842 || a === 34836) && t.get("EXT_color_buffer_float"), a;
	}
	function k(e) {
		return e === 1003 || e === 1004 || e === 1005 ? 9728 : 9729;
	}
	function ie(e) {
		let t = e.target;
		t.removeEventListener("dispose", ie), oe(t), t.isVideoTexture && f.delete(t), o.memory.textures--;
	}
	function ae(e) {
		let t = e.target;
		t.removeEventListener("dispose", ae), j(t), o.memory.textures--;
	}
	function oe(t) {
		let n = r.get(t);
		n.__webglInit !== void 0 && (e.deleteTexture(n.__webglTexture), r.remove(t));
	}
	function j(t) {
		let n = t.texture, i = r.get(t), a = r.get(n);
		if (t) {
			if (a.__webglTexture !== void 0 && e.deleteTexture(a.__webglTexture), t.depthTexture && t.depthTexture.dispose(), t.isWebGLCubeRenderTarget) for (let t = 0; t < 6; t++) e.deleteFramebuffer(i.__webglFramebuffer[t]), i.__webglDepthbuffer && e.deleteRenderbuffer(i.__webglDepthbuffer[t]);
			else e.deleteFramebuffer(i.__webglFramebuffer), i.__webglDepthbuffer && e.deleteRenderbuffer(i.__webglDepthbuffer), i.__webglMultisampledFramebuffer && e.deleteFramebuffer(i.__webglMultisampledFramebuffer), i.__webglColorRenderbuffer && e.deleteRenderbuffer(i.__webglColorRenderbuffer), i.__webglDepthRenderbuffer && e.deleteRenderbuffer(i.__webglDepthRenderbuffer);
			r.remove(n), r.remove(t);
		}
	}
	let M = 0;
	function se(e, t) {
		let i = r.get(e);
		if (e.isVideoTexture && ge(e), e.version > 0 && i.__version !== e.version) {
			let n = e.image;
			if (n === void 0) console.warn("THREE.WebGLRenderer: Texture marked for update but image is undefined");
			else if (n.complete === !1) console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
			else {
				ue(i, e, t);
				return;
			}
		}
		n.activeTexture(33984 + t), n.bindTexture(3553, i.__webglTexture);
	}
	function ce(e, t) {
		let i = r.get(e);
		e.version > 0 && i.__version !== e.version ? I(i, e, t) : (n.activeTexture(33984 + t), n.bindTexture(34067, i.__webglTexture));
	}
	let N = {
		[b]: 10497,
		[x]: 33071,
		[S]: 33648
	}, le = {
		[C]: 9728,
		[w]: 9984,
		[T]: 9986,
		[E]: 9729,
		[D]: 9985,
		[ee]: 9987
	};
	function P(n, a, o) {
		if (o ? (e.texParameteri(n, 10242, N[a.wrapS]), e.texParameteri(n, 10243, N[a.wrapT]), (n === 32879 || n === 35866) && e.texParameteri(n, 32882, N[a.wrapR]), e.texParameteri(n, 10240, le[a.magFilter]), e.texParameteri(n, 10241, le[a.minFilter])) : (e.texParameteri(n, 10242, 33071), e.texParameteri(n, 10243, 33071), (n === 32879 || n === 35866) && e.texParameteri(n, 32882, 33071), (a.wrapS !== 1001 || a.wrapT !== 1001) && console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."), e.texParameteri(n, 10240, k(a.magFilter)), e.texParameteri(n, 10241, k(a.minFilter)), a.minFilter !== 1003 && a.minFilter !== 1006 && console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")), t.has("EXT_texture_filter_anisotropic") === !0) {
			let o = t.get("EXT_texture_filter_anisotropic");
			if (a.type === 1015 && t.has("OES_texture_float_linear") === !1 || s === !1 && a.type === 1016 && t.has("OES_texture_half_float_linear") === !1) return;
			(a.anisotropy > 1 || r.get(a).__currentAnisotropy) && (e.texParameterf(n, o.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(a.anisotropy, i.getMaxAnisotropy())), r.get(a).__currentAnisotropy = a.anisotropy);
		}
	}
	function F(t, n) {
		t.__webglInit === void 0 && (t.__webglInit = !0, n.addEventListener("dispose", ie), t.__webglTexture = e.createTexture(), o.memory.textures++);
	}
	function ue(t, r, i) {
		let o = 3553;
		r.isDataTexture2DArray && (o = 35866), r.isDataTexture3D && (o = 32879), F(t, r), n.activeTexture(33984 + i), n.bindTexture(o, t.__webglTexture), e.pixelStorei(37440, r.flipY), e.pixelStorei(37441, r.premultiplyAlpha), e.pixelStorei(3317, r.unpackAlignment), e.pixelStorei(37443, 0);
		let c = v(r) && _(r.image) === !1, l = g(r.image, c, !1, u), d = _(l) || s, f = a.convert(r.format), p = a.convert(r.type), m = re(r.internalFormat, f, p);
		P(o, r, d);
		let h, b = r.mipmaps;
		if (r.isDepthTexture) m = 6402, s ? m = r.type === 1015 ? 36012 : r.type === 1014 ? 33190 : r.type === 1020 ? 35056 : 33189 : r.type === 1015 && console.error("WebGLRenderer: Floating point depth texture requires WebGL2."), r.format === 1026 && m === 6402 && r.type !== 1012 && r.type !== 1014 && (console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."), r.type = ne, p = a.convert(r.type)), r.format === 1027 && m === 6402 && (m = 34041, r.type !== 1020 && (console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."), r.type = O, p = a.convert(r.type))), n.texImage2D(3553, 0, m, l.width, l.height, 0, f, p, null);
		else if (r.isDataTexture) {
			if (b.length > 0 && d) {
				for (let e = 0, t = b.length; e < t; e++) h = b[e], n.texImage2D(3553, e, m, h.width, h.height, 0, f, p, h.data);
				r.generateMipmaps = !1, t.__maxMipLevel = b.length - 1;
			} else n.texImage2D(3553, 0, m, l.width, l.height, 0, f, p, l.data), t.__maxMipLevel = 0;
		} else if (r.isCompressedTexture) {
			for (let e = 0, t = b.length; e < t; e++) h = b[e], r.format !== 1023 && r.format !== 1022 ? f === null ? console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : n.compressedTexImage2D(3553, e, m, h.width, h.height, 0, h.data) : n.texImage2D(3553, e, m, h.width, h.height, 0, f, p, h.data);
			t.__maxMipLevel = b.length - 1;
		} else if (r.isDataTexture2DArray) n.texImage3D(35866, 0, m, l.width, l.height, l.depth, 0, f, p, l.data), t.__maxMipLevel = 0;
		else if (r.isDataTexture3D) n.texImage3D(32879, 0, m, l.width, l.height, l.depth, 0, f, p, l.data), t.__maxMipLevel = 0;
		else if (b.length > 0 && d) {
			for (let e = 0, t = b.length; e < t; e++) h = b[e], n.texImage2D(3553, e, m, f, p, h);
			r.generateMipmaps = !1, t.__maxMipLevel = b.length - 1;
		} else n.texImage2D(3553, 0, m, f, p, l), t.__maxMipLevel = 0;
		y(r, d) && te(o, r, l.width, l.height), t.__version = r.version, r.onUpdate && r.onUpdate(r);
	}
	function I(t, r, i) {
		if (r.image.length !== 6) return;
		F(t, r), n.activeTexture(33984 + i), n.bindTexture(34067, t.__webglTexture), e.pixelStorei(37440, r.flipY), e.pixelStorei(37441, r.premultiplyAlpha), e.pixelStorei(3317, r.unpackAlignment), e.pixelStorei(37443, 0);
		let o = r && (r.isCompressedTexture || r.image[0].isCompressedTexture), c = r.image[0] && r.image[0].isDataTexture, u = [];
		for (let e = 0; e < 6; e++) !o && !c ? u[e] = g(r.image[e], !1, !0, l) : u[e] = c ? r.image[e].image : r.image[e];
		let d = u[0], f = _(d) || s, p = a.convert(r.format), m = a.convert(r.type), h = re(r.internalFormat, p, m);
		P(34067, r, f);
		let v;
		if (o) {
			for (let e = 0; e < 6; e++) {
				v = u[e].mipmaps;
				for (let t = 0; t < v.length; t++) {
					let i = v[t];
					r.format !== 1023 && r.format !== 1022 ? p === null ? console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : n.compressedTexImage2D(34069 + e, t, h, i.width, i.height, 0, i.data) : n.texImage2D(34069 + e, t, h, i.width, i.height, 0, p, m, i.data);
				}
			}
			t.__maxMipLevel = v.length - 1;
		} else {
			v = r.mipmaps;
			for (let e = 0; e < 6; e++) if (c) {
				n.texImage2D(34069 + e, 0, h, u[e].width, u[e].height, 0, p, m, u[e].data);
				for (let t = 0; t < v.length; t++) {
					let r = v[t].image[e].image;
					n.texImage2D(34069 + e, t + 1, h, r.width, r.height, 0, p, m, r.data);
				}
			} else {
				n.texImage2D(34069 + e, 0, h, p, m, u[e]);
				for (let t = 0; t < v.length; t++) {
					let r = v[t];
					n.texImage2D(34069 + e, t + 1, h, p, m, r.image[e]);
				}
			}
			t.__maxMipLevel = v.length;
		}
		y(r, f) && te(34067, r, d.width, d.height), t.__version = r.version, r.onUpdate && r.onUpdate(r);
	}
	function de(t, i, o, s) {
		let c = i.texture, l = a.convert(c.format), u = a.convert(c.type), d = re(c.internalFormat, l, u);
		s === 32879 || s === 35866 ? n.texImage3D(s, 0, d, i.width, i.height, i.depth, 0, l, u, null) : n.texImage2D(s, 0, d, i.width, i.height, 0, l, u, null), n.bindFramebuffer(36160, t), e.framebufferTexture2D(36160, o, s, r.get(c).__webglTexture, 0), n.bindFramebuffer(36160, null);
	}
	function fe(t, n, r) {
		if (e.bindRenderbuffer(36161, t), n.depthBuffer && !n.stencilBuffer) {
			let i = 33189;
			if (r) {
				let t = n.depthTexture;
				t && t.isDepthTexture && (t.type === 1015 ? i = 36012 : t.type === 1014 && (i = 33190));
				let r = he(n);
				e.renderbufferStorageMultisample(36161, r, i, n.width, n.height);
			} else e.renderbufferStorage(36161, i, n.width, n.height);
			e.framebufferRenderbuffer(36160, 36096, 36161, t);
		} else if (n.depthBuffer && n.stencilBuffer) {
			if (r) {
				let t = he(n);
				e.renderbufferStorageMultisample(36161, t, 35056, n.width, n.height);
			} else e.renderbufferStorage(36161, 34041, n.width, n.height);
			e.framebufferRenderbuffer(36160, 33306, 36161, t);
		} else {
			let t = n.texture, i = a.convert(t.format), o = a.convert(t.type), s = re(t.internalFormat, i, o);
			if (r) {
				let t = he(n);
				e.renderbufferStorageMultisample(36161, t, s, n.width, n.height);
			} else e.renderbufferStorage(36161, s, n.width, n.height);
		}
		e.bindRenderbuffer(36161, null);
	}
	function pe(t, i) {
		if (i && i.isWebGLCubeRenderTarget) throw Error("Depth Texture with cube render targets is not supported");
		if (n.bindFramebuffer(36160, t), !(i.depthTexture && i.depthTexture.isDepthTexture)) throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
		r.get(i.depthTexture).__webglTexture && i.depthTexture.image.width === i.width && i.depthTexture.image.height === i.height || (i.depthTexture.image.width = i.width, i.depthTexture.image.height = i.height, i.depthTexture.needsUpdate = !0), se(i.depthTexture, 0);
		let a = r.get(i.depthTexture).__webglTexture;
		if (i.depthTexture.format === 1026) e.framebufferTexture2D(36160, 36096, 3553, a, 0);
		else if (i.depthTexture.format === 1027) e.framebufferTexture2D(36160, 33306, 3553, a, 0);
		else throw Error("Unknown depthTexture format");
	}
	function me(t) {
		let i = r.get(t), a = t.isWebGLCubeRenderTarget === !0;
		if (t.depthTexture) {
			if (a) throw Error("target.depthTexture not supported in Cube render targets");
			pe(i.__webglFramebuffer, t);
		} else if (a) {
			i.__webglDepthbuffer = [];
			for (let r = 0; r < 6; r++) n.bindFramebuffer(36160, i.__webglFramebuffer[r]), i.__webglDepthbuffer[r] = e.createRenderbuffer(), fe(i.__webglDepthbuffer[r], t, !1);
		} else n.bindFramebuffer(36160, i.__webglFramebuffer), i.__webglDepthbuffer = e.createRenderbuffer(), fe(i.__webglDepthbuffer, t, !1);
		n.bindFramebuffer(36160, null);
	}
	function he(e) {
		return s && e.isWebGLMultisampleRenderTarget ? Math.min(d, e.samples) : 0;
	}
	function ge(e) {
		let t = o.render.frame;
		f.get(e) !== t && (f.set(e, t), e.update());
	}
	let _e = !1, ve = !1;
	this.allocateTextureUnit = function() {
		let e = M;
		return e >= c && console.warn("THREE.WebGLTextures: Trying to use " + e + " texture units while this GPU supports only " + c), M += 1, e;
	}, this.resetTextureUnits = function() {
		M = 0;
	}, this.setTexture2D = se, this.setTexture2DArray = function(e, t) {
		let i = r.get(e);
		e.version > 0 && i.__version !== e.version ? ue(i, e, t) : (n.activeTexture(33984 + t), n.bindTexture(35866, i.__webglTexture));
	}, this.setTexture3D = function(e, t) {
		let i = r.get(e);
		e.version > 0 && i.__version !== e.version ? ue(i, e, t) : (n.activeTexture(33984 + t), n.bindTexture(32879, i.__webglTexture));
	}, this.setTextureCube = ce, this.setupRenderTarget = function(t) {
		let i = t.texture, c = r.get(t), l = r.get(i);
		t.addEventListener("dispose", ae), l.__webglTexture = e.createTexture(), l.__version = i.version, o.memory.textures++;
		let u = t.isWebGLCubeRenderTarget === !0, d = t.isWebGLMultisampleRenderTarget === !0, f = i.isDataTexture3D || i.isDataTexture2DArray, p = _(t) || s;
		if (s && i.format === 1022 && (i.type === 1015 || i.type === 1016) && (i.format = A, console.warn("THREE.WebGLRenderer: Rendering to textures with RGB format is not supported. Using RGBA format instead.")), u) {
			c.__webglFramebuffer = [];
			for (let t = 0; t < 6; t++) c.__webglFramebuffer[t] = e.createFramebuffer();
		} else if (c.__webglFramebuffer = e.createFramebuffer(), d) {
			if (s) {
				c.__webglMultisampledFramebuffer = e.createFramebuffer(), c.__webglColorRenderbuffer = e.createRenderbuffer(), e.bindRenderbuffer(36161, c.__webglColorRenderbuffer);
				let r = a.convert(i.format), o = a.convert(i.type), s = re(i.internalFormat, r, o), l = he(t);
				e.renderbufferStorageMultisample(36161, l, s, t.width, t.height), n.bindFramebuffer(36160, c.__webglMultisampledFramebuffer), e.framebufferRenderbuffer(36160, 36064, 36161, c.__webglColorRenderbuffer), e.bindRenderbuffer(36161, null), t.depthBuffer && (c.__webglDepthRenderbuffer = e.createRenderbuffer(), fe(c.__webglDepthRenderbuffer, t, !0)), n.bindFramebuffer(36160, null);
			} else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.");
		}
		if (u) {
			n.bindTexture(34067, l.__webglTexture), P(34067, i, p);
			for (let e = 0; e < 6; e++) de(c.__webglFramebuffer[e], t, 36064, 34069 + e);
			y(i, p) && te(34067, i, t.width, t.height), n.bindTexture(34067, null);
		} else {
			let e = 3553;
			f && (s ? e = i.isDataTexture3D ? 32879 : 35866 : console.warn("THREE.DataTexture3D and THREE.DataTexture2DArray only supported with WebGL2.")), n.bindTexture(e, l.__webglTexture), P(e, i, p), de(c.__webglFramebuffer, t, 36064, e), y(i, p) && te(3553, i, t.width, t.height), n.bindTexture(3553, null);
		}
		t.depthBuffer && me(t);
	}, this.updateRenderTargetMipmap = function(e) {
		let t = e.texture;
		if (y(t, _(e) || s)) {
			let i = e.isWebGLCubeRenderTarget ? 34067 : 3553, a = r.get(t).__webglTexture;
			n.bindTexture(i, a), te(i, t, e.width, e.height), n.bindTexture(i, null);
		}
	}, this.updateMultisampleRenderTarget = function(t) {
		if (t.isWebGLMultisampleRenderTarget) {
			if (s) {
				let i = t.width, a = t.height, o = 16384;
				t.depthBuffer && (o |= 256), t.stencilBuffer && (o |= 1024);
				let s = r.get(t);
				n.bindFramebuffer(36008, s.__webglMultisampledFramebuffer), n.bindFramebuffer(36009, s.__webglFramebuffer), e.blitFramebuffer(0, 0, i, a, 0, 0, i, a, o, 9728), n.bindFramebuffer(36008, null), n.bindFramebuffer(36009, s.__webglMultisampledFramebuffer);
			} else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.");
		}
	}, this.safeSetTexture2D = function(e, t) {
		e && e.isWebGLRenderTarget && (_e === !1 && (console.warn("THREE.WebGLTextures.safeSetTexture2D: don't use render targets as textures. Use their .texture property instead."), _e = !0), e = e.texture), se(e, t);
	}, this.safeSetTextureCube = function(e, t) {
		e && e.isWebGLCubeRenderTarget && (ve === !1 && (console.warn("THREE.WebGLTextures.safeSetTextureCube: don't use cube render targets as textures. Use their .texture property instead."), ve = !0), e = e.texture), ce(e, t);
	};
}
function Da(e, t, n) {
	let r = n.isWebGL2;
	function i(e) {
		let n;
		if (e === 1009) return 5121;
		if (e === 1017) return 32819;
		if (e === 1018) return 32820;
		if (e === 1019) return 33635;
		if (e === 1010) return 5120;
		if (e === 1011) return 5122;
		if (e === 1012) return 5123;
		if (e === 1013) return 5124;
		if (e === 1014) return 5125;
		if (e === 1015) return 5126;
		if (e === 1016) return r ? 5131 : (n = t.get("OES_texture_half_float"), n === null ? null : n.HALF_FLOAT_OES);
		if (e === 1021) return 6406;
		if (e === 1022) return 6407;
		if (e === 1023) return 6408;
		if (e === 1024) return 6409;
		if (e === 1025) return 6410;
		if (e === 1026) return 6402;
		if (e === 1027) return 34041;
		if (e === 1028) return 6403;
		if (e === 1029) return 36244;
		if (e === 1030) return 33319;
		if (e === 1031) return 33320;
		if (e === 1032) return 36248;
		if (e === 1033) return 36249;
		if (e === 33776 || e === 33777 || e === 33778 || e === 33779) {
			if (n = t.get("WEBGL_compressed_texture_s3tc"), n !== null) {
				if (e === 33776) return n.COMPRESSED_RGB_S3TC_DXT1_EXT;
				if (e === 33777) return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;
				if (e === 33778) return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;
				if (e === 33779) return n.COMPRESSED_RGBA_S3TC_DXT5_EXT;
			} else return null;
		}
		if (e === 35840 || e === 35841 || e === 35842 || e === 35843) {
			if (n = t.get("WEBGL_compressed_texture_pvrtc"), n !== null) {
				if (e === 35840) return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
				if (e === 35841) return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
				if (e === 35842) return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
				if (e === 35843) return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
			} else return null;
		}
		if (e === 36196) return n = t.get("WEBGL_compressed_texture_etc1"), n === null ? null : n.COMPRESSED_RGB_ETC1_WEBGL;
		if ((e === 37492 || e === 37496) && (n = t.get("WEBGL_compressed_texture_etc"), n !== null)) {
			if (e === 37492) return n.COMPRESSED_RGB8_ETC2;
			if (e === 37496) return n.COMPRESSED_RGBA8_ETC2_EAC;
		}
		if (e === 37808 || e === 37809 || e === 37810 || e === 37811 || e === 37812 || e === 37813 || e === 37814 || e === 37815 || e === 37816 || e === 37817 || e === 37818 || e === 37819 || e === 37820 || e === 37821 || e === 37840 || e === 37841 || e === 37842 || e === 37843 || e === 37844 || e === 37845 || e === 37846 || e === 37847 || e === 37848 || e === 37849 || e === 37850 || e === 37851 || e === 37852 || e === 37853) return n = t.get("WEBGL_compressed_texture_astc"), n === null ? null : e;
		if (e === 36492) return n = t.get("EXT_texture_compression_bptc"), n === null ? null : e;
		if (e === 1020) return r ? 34042 : (n = t.get("WEBGL_depth_texture"), n === null ? null : n.UNSIGNED_INT_24_8_WEBGL);
	}
	return { convert: i };
}
var Oa = class extends $n {
	constructor(e = []) {
		super(), this.cameras = e;
	}
};
Oa.prototype.isArrayCamera = !0;
var ka = class extends U {
	constructor() {
		super(), this.type = "Group";
	}
};
ka.prototype.isGroup = !0;
var Aa = { type: "move" }, ja = class {
	constructor() {
		this._targetRay = null, this._grip = null, this._hand = null;
	}
	getHandSpace() {
		return this._hand === null && (this._hand = new ka(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = { pinching: !1 }), this._hand;
	}
	getTargetRaySpace() {
		return this._targetRay === null && (this._targetRay = new ka(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new B(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new B()), this._targetRay;
	}
	getGripSpace() {
		return this._grip === null && (this._grip = new ka(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new B(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new B()), this._grip;
	}
	dispatchEvent(e) {
		return this._targetRay !== null && this._targetRay.dispatchEvent(e), this._grip !== null && this._grip.dispatchEvent(e), this._hand !== null && this._hand.dispatchEvent(e), this;
	}
	disconnect(e) {
		return this.dispatchEvent({
			type: "disconnected",
			data: e
		}), this._targetRay !== null && (this._targetRay.visible = !1), this._grip !== null && (this._grip.visible = !1), this._hand !== null && (this._hand.visible = !1), this;
	}
	update(e, t, n) {
		let r = null, i = null, a = null, o = this._targetRay, s = this._grip, c = this._hand;
		if (e && t.session.visibilityState !== "visible-blurred") {
			if (o !== null && (r = t.getPose(e.targetRaySpace, n), r !== null && (o.matrix.fromArray(r.transform.matrix), o.matrix.decompose(o.position, o.rotation, o.scale), r.linearVelocity ? (o.hasLinearVelocity = !0, o.linearVelocity.copy(r.linearVelocity)) : o.hasLinearVelocity = !1, r.angularVelocity ? (o.hasAngularVelocity = !0, o.angularVelocity.copy(r.angularVelocity)) : o.hasAngularVelocity = !1, this.dispatchEvent(Aa))), c && e.hand) {
				a = !0;
				for (let r of e.hand.values()) {
					let e = t.getJointPose(r, n);
					if (c.joints[r.jointName] === void 0) {
						let e = new ka();
						e.matrixAutoUpdate = !1, e.visible = !1, c.joints[r.jointName] = e, c.add(e);
					}
					let i = c.joints[r.jointName];
					e !== null && (i.matrix.fromArray(e.transform.matrix), i.matrix.decompose(i.position, i.rotation, i.scale), i.jointRadius = e.radius), i.visible = e !== null;
				}
				let r = c.joints["index-finger-tip"], i = c.joints["thumb-tip"], o = r.position.distanceTo(i.position);
				c.inputState.pinching && o > .025 ? (c.inputState.pinching = !1, this.dispatchEvent({
					type: "pinchend",
					handedness: e.handedness,
					target: this
				})) : !c.inputState.pinching && o <= .015 && (c.inputState.pinching = !0, this.dispatchEvent({
					type: "pinchstart",
					handedness: e.handedness,
					target: this
				}));
			} else s !== null && e.gripSpace && (i = t.getPose(e.gripSpace, n), i !== null && (s.matrix.fromArray(i.transform.matrix), s.matrix.decompose(s.position, s.rotation, s.scale), i.linearVelocity ? (s.hasLinearVelocity = !0, s.linearVelocity.copy(i.linearVelocity)) : s.hasLinearVelocity = !1, i.angularVelocity ? (s.hasAngularVelocity = !0, s.angularVelocity.copy(i.angularVelocity)) : s.hasAngularVelocity = !1));
		}
		return o !== null && (o.visible = r !== null), s !== null && (s.visible = i !== null), c !== null && (c.visible = a !== null), this;
	}
}, Ma = class extends Se {
	constructor(e, t) {
		super();
		let n = this, r = e.state, i = null, a = 1, o = null, s = "local-floor", c = null, l = [], u = /* @__PURE__ */ new Map(), d = new $n();
		d.layers.enable(1), d.viewport = new z();
		let f = new $n();
		f.layers.enable(2), f.viewport = new z();
		let p = [d, f], m = new Oa();
		m.layers.enable(1), m.layers.enable(2);
		let h = null, g = null;
		this.enabled = !1, this.isPresenting = !1, this.getController = function(e) {
			let t = l[e];
			return t === void 0 && (t = new ja(), l[e] = t), t.getTargetRaySpace();
		}, this.getControllerGrip = function(e) {
			let t = l[e];
			return t === void 0 && (t = new ja(), l[e] = t), t.getGripSpace();
		}, this.getHand = function(e) {
			let t = l[e];
			return t === void 0 && (t = new ja(), l[e] = t), t.getHandSpace();
		};
		function _(e) {
			let t = u.get(e.inputSource);
			t && t.dispatchEvent({
				type: e.type,
				data: e.inputSource
			});
		}
		function v() {
			u.forEach(function(e, t) {
				e.disconnect(t);
			}), u.clear(), h = null, g = null, r.bindXRFramebuffer(null), e.setRenderTarget(e.getRenderTarget()), E.stop(), n.isPresenting = !1, n.dispatchEvent({ type: "sessionend" });
		}
		this.setFramebufferScaleFactor = function(e) {
			a = e, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
		}, this.setReferenceSpaceType = function(e) {
			s = e, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
		}, this.getReferenceSpace = function() {
			return o;
		}, this.getSession = function() {
			return i;
		}, this.setSession = async function(e) {
			if (i = e, i !== null) {
				i.addEventListener("select", _), i.addEventListener("selectstart", _), i.addEventListener("selectend", _), i.addEventListener("squeeze", _), i.addEventListener("squeezestart", _), i.addEventListener("squeezeend", _), i.addEventListener("end", v), i.addEventListener("inputsourceschange", y);
				let e = t.getContextAttributes();
				e.xrCompatible !== !0 && await t.makeXRCompatible();
				let r = {
					antialias: e.antialias,
					alpha: e.alpha,
					depth: e.depth,
					stencil: e.stencil,
					framebufferScaleFactor: a
				}, c = new XRWebGLLayer(i, t, r);
				i.updateRenderState({ baseLayer: c }), o = await i.requestReferenceSpace(s), E.setContext(i), E.start(), n.isPresenting = !0, n.dispatchEvent({ type: "sessionstart" });
			}
		};
		function y(e) {
			let t = i.inputSources;
			for (let e = 0; e < l.length; e++) u.set(t[e], l[e]);
			for (let t = 0; t < e.removed.length; t++) {
				let n = e.removed[t], r = u.get(n);
				r && (r.dispatchEvent({
					type: "disconnected",
					data: n
				}), u.delete(n));
			}
			for (let t = 0; t < e.added.length; t++) {
				let n = e.added[t], r = u.get(n);
				r && r.dispatchEvent({
					type: "connected",
					data: n
				});
			}
		}
		let b = new B(), x = new B();
		function S(e, t, n) {
			b.setFromMatrixPosition(t.matrixWorld), x.setFromMatrixPosition(n.matrixWorld);
			let r = b.distanceTo(x), i = t.projectionMatrix.elements, a = n.projectionMatrix.elements, o = i[14] / (i[10] - 1), s = i[14] / (i[10] + 1), c = (i[9] + 1) / i[5], l = (i[9] - 1) / i[5], u = (i[8] - 1) / i[0], d = (a[8] + 1) / a[0], f = o * u, p = o * d, m = r / (-u + d), h = m * -u;
			t.matrixWorld.decompose(e.position, e.quaternion, e.scale), e.translateX(h), e.translateZ(m), e.matrixWorld.compose(e.position, e.quaternion, e.scale), e.matrixWorldInverse.copy(e.matrixWorld).invert();
			let g = o + m, _ = s + m, v = f - h, y = p + (r - h), S = c * s / _ * g, C = l * s / _ * g;
			e.projectionMatrix.makePerspective(v, y, S, C, g, _);
		}
		function C(e, t) {
			t === null ? e.matrixWorld.copy(e.matrix) : e.matrixWorld.multiplyMatrices(t.matrixWorld, e.matrix), e.matrixWorldInverse.copy(e.matrixWorld).invert();
		}
		this.getCamera = function(e) {
			m.near = f.near = d.near = e.near, m.far = f.far = d.far = e.far, (h !== m.near || g !== m.far) && (i.updateRenderState({
				depthNear: m.near,
				depthFar: m.far
			}), h = m.near, g = m.far);
			let t = e.parent, n = m.cameras;
			C(m, t);
			for (let e = 0; e < n.length; e++) C(n[e], t);
			e.matrixWorld.copy(m.matrixWorld), e.matrix.copy(m.matrix), e.matrix.decompose(e.position, e.quaternion, e.scale);
			let r = e.children;
			for (let e = 0, t = r.length; e < t; e++) r[e].updateMatrixWorld(!0);
			return n.length === 2 ? S(m, d, f) : m.projectionMatrix.copy(d.projectionMatrix), m;
		};
		let w = null;
		function T(e, t) {
			if (c = t.getViewerPose(o), c !== null) {
				let e = c.views, t = i.renderState.baseLayer;
				r.bindXRFramebuffer(t.framebuffer);
				let n = !1;
				e.length !== m.cameras.length && (m.cameras.length = 0, n = !0);
				for (let r = 0; r < e.length; r++) {
					let i = e[r], a = t.getViewport(i), o = p[r];
					o.matrix.fromArray(i.transform.matrix), o.projectionMatrix.fromArray(i.projectionMatrix), o.viewport.set(a.x, a.y, a.width, a.height), r === 0 && m.matrix.copy(o.matrix), n === !0 && m.cameras.push(o);
				}
			}
			let n = i.inputSources;
			for (let e = 0; e < l.length; e++) {
				let r = l[e], i = n[e];
				r.update(i, t, o);
			}
			w && w(e, t);
		}
		let E = new lr();
		E.setAnimationLoop(T), this.setAnimationLoop = function(e) {
			w = e;
		}, this.dispose = function() {};
	}
};
function Na(e) {
	function t(e, t) {
		e.fogColor.value.copy(t.color), t.isFog ? (e.fogNear.value = t.near, e.fogFar.value = t.far) : t.isFogExp2 && (e.fogDensity.value = t.density);
	}
	function n(e, t, n, _) {
		t.isMeshBasicMaterial ? r(e, t) : t.isMeshLambertMaterial ? (r(e, t), c(e, t)) : t.isMeshToonMaterial ? (r(e, t), u(e, t)) : t.isMeshPhongMaterial ? (r(e, t), l(e, t)) : t.isMeshStandardMaterial ? (r(e, t), t.isMeshPhysicalMaterial ? f(e, t) : d(e, t)) : t.isMeshMatcapMaterial ? (r(e, t), p(e, t)) : t.isMeshDepthMaterial ? (r(e, t), m(e, t)) : t.isMeshDistanceMaterial ? (r(e, t), h(e, t)) : t.isMeshNormalMaterial ? (r(e, t), g(e, t)) : t.isLineBasicMaterial ? (i(e, t), t.isLineDashedMaterial && a(e, t)) : t.isPointsMaterial ? o(e, t, n, _) : t.isSpriteMaterial ? s(e, t) : t.isShadowMaterial ? (e.color.value.copy(t.color), e.opacity.value = t.opacity) : t.isShaderMaterial && (t.uniformsNeedUpdate = !1);
	}
	function r(t, n) {
		t.opacity.value = n.opacity, n.color && t.diffuse.value.copy(n.color), n.emissive && t.emissive.value.copy(n.emissive).multiplyScalar(n.emissiveIntensity), n.map && (t.map.value = n.map), n.alphaMap && (t.alphaMap.value = n.alphaMap), n.specularMap && (t.specularMap.value = n.specularMap);
		let r = e.get(n).envMap;
		if (r) {
			t.envMap.value = r, t.flipEnvMap.value = r.isCubeTexture && r._needsFlipEnvMap ? -1 : 1, t.reflectivity.value = n.reflectivity, t.refractionRatio.value = n.refractionRatio;
			let i = e.get(r).__maxMipLevel;
			i !== void 0 && (t.maxMipLevel.value = i);
		}
		n.lightMap && (t.lightMap.value = n.lightMap, t.lightMapIntensity.value = n.lightMapIntensity), n.aoMap && (t.aoMap.value = n.aoMap, t.aoMapIntensity.value = n.aoMapIntensity);
		let i;
		n.map ? i = n.map : n.specularMap ? i = n.specularMap : n.displacementMap ? i = n.displacementMap : n.normalMap ? i = n.normalMap : n.bumpMap ? i = n.bumpMap : n.roughnessMap ? i = n.roughnessMap : n.metalnessMap ? i = n.metalnessMap : n.alphaMap ? i = n.alphaMap : n.emissiveMap ? i = n.emissiveMap : n.clearcoatMap ? i = n.clearcoatMap : n.clearcoatNormalMap ? i = n.clearcoatNormalMap : n.clearcoatRoughnessMap && (i = n.clearcoatRoughnessMap), i !== void 0 && (i.isWebGLRenderTarget && (i = i.texture), i.matrixAutoUpdate === !0 && i.updateMatrix(), t.uvTransform.value.copy(i.matrix));
		let a;
		n.aoMap ? a = n.aoMap : n.lightMap && (a = n.lightMap), a !== void 0 && (a.isWebGLRenderTarget && (a = a.texture), a.matrixAutoUpdate === !0 && a.updateMatrix(), t.uv2Transform.value.copy(a.matrix));
	}
	function i(e, t) {
		e.diffuse.value.copy(t.color), e.opacity.value = t.opacity;
	}
	function a(e, t) {
		e.dashSize.value = t.dashSize, e.totalSize.value = t.dashSize + t.gapSize, e.scale.value = t.scale;
	}
	function o(e, t, n, r) {
		e.diffuse.value.copy(t.color), e.opacity.value = t.opacity, e.size.value = t.size * n, e.scale.value = r * .5, t.map && (e.map.value = t.map), t.alphaMap && (e.alphaMap.value = t.alphaMap);
		let i;
		t.map ? i = t.map : t.alphaMap && (i = t.alphaMap), i !== void 0 && (i.matrixAutoUpdate === !0 && i.updateMatrix(), e.uvTransform.value.copy(i.matrix));
	}
	function s(e, t) {
		e.diffuse.value.copy(t.color), e.opacity.value = t.opacity, e.rotation.value = t.rotation, t.map && (e.map.value = t.map), t.alphaMap && (e.alphaMap.value = t.alphaMap);
		let n;
		t.map ? n = t.map : t.alphaMap && (n = t.alphaMap), n !== void 0 && (n.matrixAutoUpdate === !0 && n.updateMatrix(), e.uvTransform.value.copy(n.matrix));
	}
	function c(e, t) {
		t.emissiveMap && (e.emissiveMap.value = t.emissiveMap);
	}
	function l(e, t) {
		e.specular.value.copy(t.specular), e.shininess.value = Math.max(t.shininess, 1e-4), t.emissiveMap && (e.emissiveMap.value = t.emissiveMap), t.bumpMap && (e.bumpMap.value = t.bumpMap, e.bumpScale.value = t.bumpScale, t.side === 1 && (e.bumpScale.value *= -1)), t.normalMap && (e.normalMap.value = t.normalMap, e.normalScale.value.copy(t.normalScale), t.side === 1 && e.normalScale.value.negate()), t.displacementMap && (e.displacementMap.value = t.displacementMap, e.displacementScale.value = t.displacementScale, e.displacementBias.value = t.displacementBias);
	}
	function u(e, t) {
		t.gradientMap && (e.gradientMap.value = t.gradientMap), t.emissiveMap && (e.emissiveMap.value = t.emissiveMap), t.bumpMap && (e.bumpMap.value = t.bumpMap, e.bumpScale.value = t.bumpScale, t.side === 1 && (e.bumpScale.value *= -1)), t.normalMap && (e.normalMap.value = t.normalMap, e.normalScale.value.copy(t.normalScale), t.side === 1 && e.normalScale.value.negate()), t.displacementMap && (e.displacementMap.value = t.displacementMap, e.displacementScale.value = t.displacementScale, e.displacementBias.value = t.displacementBias);
	}
	function d(t, n) {
		t.roughness.value = n.roughness, t.metalness.value = n.metalness, n.roughnessMap && (t.roughnessMap.value = n.roughnessMap), n.metalnessMap && (t.metalnessMap.value = n.metalnessMap), n.emissiveMap && (t.emissiveMap.value = n.emissiveMap), n.bumpMap && (t.bumpMap.value = n.bumpMap, t.bumpScale.value = n.bumpScale, n.side === 1 && (t.bumpScale.value *= -1)), n.normalMap && (t.normalMap.value = n.normalMap, t.normalScale.value.copy(n.normalScale), n.side === 1 && t.normalScale.value.negate()), n.displacementMap && (t.displacementMap.value = n.displacementMap, t.displacementScale.value = n.displacementScale, t.displacementBias.value = n.displacementBias), e.get(n).envMap && (t.envMapIntensity.value = n.envMapIntensity);
	}
	function f(e, t) {
		d(e, t), e.reflectivity.value = t.reflectivity, e.clearcoat.value = t.clearcoat, e.clearcoatRoughness.value = t.clearcoatRoughness, t.sheen && e.sheen.value.copy(t.sheen), t.clearcoatMap && (e.clearcoatMap.value = t.clearcoatMap), t.clearcoatRoughnessMap && (e.clearcoatRoughnessMap.value = t.clearcoatRoughnessMap), t.clearcoatNormalMap && (e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale), e.clearcoatNormalMap.value = t.clearcoatNormalMap, t.side === 1 && e.clearcoatNormalScale.value.negate()), e.transmission.value = t.transmission, t.transmissionMap && (e.transmissionMap.value = t.transmissionMap);
	}
	function p(e, t) {
		t.matcap && (e.matcap.value = t.matcap), t.bumpMap && (e.bumpMap.value = t.bumpMap, e.bumpScale.value = t.bumpScale, t.side === 1 && (e.bumpScale.value *= -1)), t.normalMap && (e.normalMap.value = t.normalMap, e.normalScale.value.copy(t.normalScale), t.side === 1 && e.normalScale.value.negate()), t.displacementMap && (e.displacementMap.value = t.displacementMap, e.displacementScale.value = t.displacementScale, e.displacementBias.value = t.displacementBias);
	}
	function m(e, t) {
		t.displacementMap && (e.displacementMap.value = t.displacementMap, e.displacementScale.value = t.displacementScale, e.displacementBias.value = t.displacementBias);
	}
	function h(e, t) {
		t.displacementMap && (e.displacementMap.value = t.displacementMap, e.displacementScale.value = t.displacementScale, e.displacementBias.value = t.displacementBias), e.referencePosition.value.copy(t.referencePosition), e.nearDistance.value = t.nearDistance, e.farDistance.value = t.farDistance;
	}
	function g(e, t) {
		t.bumpMap && (e.bumpMap.value = t.bumpMap, e.bumpScale.value = t.bumpScale, t.side === 1 && (e.bumpScale.value *= -1)), t.normalMap && (e.normalMap.value = t.normalMap, e.normalScale.value.copy(t.normalScale), t.side === 1 && e.normalScale.value.negate()), t.displacementMap && (e.displacementMap.value = t.displacementMap, e.displacementScale.value = t.displacementScale, e.displacementBias.value = t.displacementBias);
	}
	return {
		refreshFogUniforms: t,
		refreshMaterialUniforms: n
	};
}
function Pa() {
	let e = document.createElementNS("http://www.w3.org/1999/xhtml", "canvas");
	return e.style.display = "block", e;
}
function Y(e) {
	e ||= {};
	let t = e.canvas === void 0 ? Pa() : e.canvas, n = e.context === void 0 ? null : e.context, r = e.alpha !== void 0 && e.alpha, i = e.depth === void 0 || e.depth, a = e.stencil === void 0 || e.stencil, o = e.antialias !== void 0 && e.antialias, s = e.premultipliedAlpha === void 0 || e.premultipliedAlpha, c = e.preserveDrawingBuffer !== void 0 && e.preserveDrawingBuffer, l = e.powerPreference === void 0 ? "default" : e.powerPreference, u = e.failIfMajorPerformanceCaveat !== void 0 && e.failIfMajorPerformanceCaveat, d = null, f = null, p = [], m = [];
	this.domElement = t, this.debug = { checkShaderErrors: !0 }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this.gammaFactor = 2, this.outputEncoding = ue, this.physicallyCorrectLights = !1, this.toneMapping = 0, this.toneMappingExposure = 1;
	let h = this, g = !1, _ = 0, v = 0, y = null, b = -1, x = null, S = new z(), C = new z(), w = null, T = t.width, E = t.height, D = 1, ee = null, te = null, ne = new z(0, 0, T, E), O = new z(0, 0, T, E), k = !1, ie = new cr(), ae = !1, oe = !1, j = new V(), M = new B(), se = {
		background: null,
		fog: null,
		environment: null,
		overrideMaterial: null,
		isScene: !0
	};
	function ce() {
		return y === null ? D : 1;
	}
	let N = n;
	function le(e, n) {
		for (let r = 0; r < e.length; r++) {
			let i = e[r], a = t.getContext(i, n);
			if (a !== null) return a;
		}
		return null;
	}
	try {
		let e = {
			alpha: r,
			depth: i,
			stencil: a,
			antialias: o,
			premultipliedAlpha: s,
			preserveDrawingBuffer: c,
			powerPreference: l,
			failIfMajorPerformanceCaveat: u
		};
		if (t.addEventListener("webglcontextlost", Me, !1), t.addEventListener("webglcontextrestored", Ne, !1), N === null) {
			let t = [
				"webgl2",
				"webgl",
				"experimental-webgl"
			];
			if (h.isWebGL1Renderer === !0 && t.shift(), N = le(t, e), N === null) throw le(t) ? Error("Error creating WebGL context with your selected attributes.") : Error("Error creating WebGL context.");
		}
		N.getShaderPrecisionFormat === void 0 && (N.getShaderPrecisionFormat = function() {
			return {
				rangeMin: 1,
				rangeMax: 1,
				precision: 1
			};
		});
	} catch (e) {
		throw console.error("THREE.WebGLRenderer: " + e.message), e;
	}
	let P, F, I, de, fe, pe, me, he, ge, _e, ve, ye, be, xe, Se, L, Ce, we, Te, Ee, De, Oe;
	function ke() {
		P = new yr(N), F = new gr(N, P, e), P.init(F), De = new Da(N, P, F), I = new Ta(N, P, F), de = new Sr(N), fe = new ca(), pe = new Ea(N, P, I, fe, F, De, de), me = new vr(h), he = new ur(N, F), Oe = new mr(N, P, he, F), ge = new br(N, he, de, Oe), _e = new Er(N, ge, he, de), we = new Tr(N), Se = new _r(fe), ve = new sa(h, me, P, F, Oe, Se), ye = new Na(fe), be = new fa(fe), xe = new ya(P, F), Ce = new pr(h, me, I, _e, s), L = new wa(h, _e, F), Te = new hr(N, P, de, F), Ee = new xr(N, P, de, F), de.programs = ve.programs, h.capabilities = F, h.extensions = P, h.properties = fe, h.renderLists = be, h.shadowMap = L, h.state = I, h.info = de;
	}
	ke();
	let je = new Ma(h, N);
	this.xr = je, this.getContext = function() {
		return N;
	}, this.getContextAttributes = function() {
		return N.getContextAttributes();
	}, this.forceContextLoss = function() {
		let e = P.get("WEBGL_lose_context");
		e && e.loseContext();
	}, this.forceContextRestore = function() {
		let e = P.get("WEBGL_lose_context");
		e && e.restoreContext();
	}, this.getPixelRatio = function() {
		return D;
	}, this.setPixelRatio = function(e) {
		e !== void 0 && (D = e, this.setSize(T, E, !1));
	}, this.getSize = function(e) {
		return e === void 0 && (console.warn("WebGLRenderer: .getsize() now requires a Vector2 as an argument"), e = new R()), e.set(T, E);
	}, this.setSize = function(e, n, r) {
		je.isPresenting ? console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.") : (T = e, E = n, t.width = Math.floor(e * D), t.height = Math.floor(n * D), r !== !1 && (t.style.width = e + "px", t.style.height = n + "px"), this.setViewport(0, 0, e, n));
	}, this.getDrawingBufferSize = function(e) {
		return e === void 0 && (console.warn("WebGLRenderer: .getdrawingBufferSize() now requires a Vector2 as an argument"), e = new R()), e.set(T * D, E * D).floor();
	}, this.setDrawingBufferSize = function(e, n, r) {
		T = e, E = n, D = r, t.width = Math.floor(e * r), t.height = Math.floor(n * r), this.setViewport(0, 0, e, n);
	}, this.getCurrentViewport = function(e) {
		return e === void 0 && (console.warn("WebGLRenderer: .getCurrentViewport() now requires a Vector4 as an argument"), e = new z()), e.copy(S);
	}, this.getViewport = function(e) {
		return e.copy(ne);
	}, this.setViewport = function(e, t, n, r) {
		e.isVector4 ? ne.set(e.x, e.y, e.z, e.w) : ne.set(e, t, n, r), I.viewport(S.copy(ne).multiplyScalar(D).floor());
	}, this.getScissor = function(e) {
		return e.copy(O);
	}, this.setScissor = function(e, t, n, r) {
		e.isVector4 ? O.set(e.x, e.y, e.z, e.w) : O.set(e, t, n, r), I.scissor(C.copy(O).multiplyScalar(D).floor());
	}, this.getScissorTest = function() {
		return k;
	}, this.setScissorTest = function(e) {
		I.setScissorTest(k = e);
	}, this.setOpaqueSort = function(e) {
		ee = e;
	}, this.setTransparentSort = function(e) {
		te = e;
	}, this.getClearColor = function(e) {
		return e === void 0 && (console.warn("WebGLRenderer: .getClearColor() now requires a Color as an argument"), e = new W()), e.copy(Ce.getClearColor());
	}, this.setClearColor = function() {
		Ce.setClearColor.apply(Ce, arguments);
	}, this.getClearAlpha = function() {
		return Ce.getClearAlpha();
	}, this.setClearAlpha = function() {
		Ce.setClearAlpha.apply(Ce, arguments);
	}, this.clear = function(e, t, n) {
		let r = 0;
		(e === void 0 || e) && (r |= 16384), (t === void 0 || t) && (r |= 256), (n === void 0 || n) && (r |= 1024), N.clear(r);
	}, this.clearColor = function() {
		this.clear(!0, !1, !1);
	}, this.clearDepth = function() {
		this.clear(!1, !0, !1);
	}, this.clearStencil = function() {
		this.clear(!1, !1, !0);
	}, this.dispose = function() {
		t.removeEventListener("webglcontextlost", Me, !1), t.removeEventListener("webglcontextrestored", Ne, !1), be.dispose(), xe.dispose(), fe.dispose(), me.dispose(), _e.dispose(), Oe.dispose(), je.dispose(), je.removeEventListener("sessionstart", Be), je.removeEventListener("sessionend", Ve), He.stop();
	};
	function Me(e) {
		e.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), g = !0;
	}
	function Ne() {
		console.log("THREE.WebGLRenderer: Context Restored."), g = !1;
		let e = de.autoReset, t = L.enabled, n = L.autoUpdate, r = L.needsUpdate, i = L.type;
		ke(), de.autoReset = e, L.enabled = t, L.autoUpdate = n, L.needsUpdate = r, L.type = i;
	}
	function Pe(e) {
		let t = e.target;
		t.removeEventListener("dispose", Pe), Fe(t);
	}
	function Fe(e) {
		Ie(e), fe.remove(e);
	}
	function Ie(e) {
		let t = fe.get(e).programs;
		t !== void 0 && t.forEach(function(e) {
			ve.releaseProgram(e);
		});
	}
	function Le(e, t) {
		e.render(function(e) {
			h.renderBufferImmediate(e, t);
		});
	}
	this.renderBufferImmediate = function(e, t) {
		Oe.initAttributes();
		let n = fe.get(e);
		e.hasPositions && !n.position && (n.position = N.createBuffer()), e.hasNormals && !n.normal && (n.normal = N.createBuffer()), e.hasUvs && !n.uv && (n.uv = N.createBuffer()), e.hasColors && !n.color && (n.color = N.createBuffer());
		let r = t.getAttributes();
		e.hasPositions && (N.bindBuffer(34962, n.position), N.bufferData(34962, e.positionArray, 35048), Oe.enableAttribute(r.position), N.vertexAttribPointer(r.position, 3, 5126, !1, 0, 0)), e.hasNormals && (N.bindBuffer(34962, n.normal), N.bufferData(34962, e.normalArray, 35048), Oe.enableAttribute(r.normal), N.vertexAttribPointer(r.normal, 3, 5126, !1, 0, 0)), e.hasUvs && (N.bindBuffer(34962, n.uv), N.bufferData(34962, e.uvArray, 35048), Oe.enableAttribute(r.uv), N.vertexAttribPointer(r.uv, 2, 5126, !1, 0, 0)), e.hasColors && (N.bindBuffer(34962, n.color), N.bufferData(34962, e.colorArray, 35048), Oe.enableAttribute(r.color), N.vertexAttribPointer(r.color, 3, 5126, !1, 0, 0)), Oe.disableUnusedAttributes(), N.drawArrays(4, 0, e.count), e.count = 0;
	}, this.renderBufferDirect = function(e, t, n, r, i, a) {
		t === null && (t = se);
		let o = i.isMesh && i.matrixWorld.determinant() < 0, s = Je(e, t, r, i);
		I.setMaterial(r, o);
		let c = n.index, l = n.attributes.position;
		if (c === null) {
			if (l === void 0 || l.count === 0) return;
		} else if (c.count === 0) return;
		let u = 1;
		r.wireframe === !0 && (c = ge.getWireframeAttribute(n), u = 2), (r.morphTargets || r.morphNormals) && we.update(i, n, r, s), Oe.setup(i, r, s, n, c);
		let d, f = Te;
		c !== null && (d = he.get(c), f = Ee, f.setIndex(d));
		let p = c === null ? l.count : c.count, m = n.drawRange.start * u, h = n.drawRange.count * u, g = a === null ? 0 : a.start * u, _ = a === null ? 1e400 : a.count * u, v = Math.max(m, g), y = Math.min(p, m + h, g + _) - 1, b = Math.max(0, y - v + 1);
		if (b !== 0) {
			if (i.isMesh) r.wireframe === !0 ? (I.setLineWidth(r.wireframeLinewidth * ce()), f.setMode(1)) : f.setMode(4);
			else if (i.isLine) {
				let e = r.linewidth;
				e === void 0 && (e = 1), I.setLineWidth(e * ce()), i.isLineSegments ? f.setMode(1) : i.isLineLoop ? f.setMode(2) : f.setMode(3);
			} else i.isPoints ? f.setMode(0) : i.isSprite && f.setMode(4);
			if (i.isInstancedMesh) f.renderInstances(v, b, i.count);
			else if (n.isInstancedBufferGeometry) {
				let e = Math.min(n.instanceCount, n._maxInstanceCount);
				f.renderInstances(v, b, e);
			} else f.render(v, b);
		}
	}, this.compile = function(e, t) {
		f = xe.get(e), f.init(), e.traverseVisible(function(e) {
			e.isLight && e.layers.test(t.layers) && (f.pushLight(e), e.castShadow && f.pushShadow(e));
		}), f.setupLights(), e.traverse(function(t) {
			let n = t.material;
			if (n) {
				if (Array.isArray(n)) for (let r = 0; r < n.length; r++) Ke(n[r], e, t);
				else Ke(n, e, t);
			}
		});
	};
	let Re = null;
	function ze(e) {
		Re && Re(e);
	}
	function Be() {
		He.stop();
	}
	function Ve() {
		He.start();
	}
	let He = new lr();
	He.setAnimationLoop(ze), typeof window < "u" && He.setContext(window), this.setAnimationLoop = function(e) {
		Re = e, je.setAnimationLoop(e), e === null ? He.stop() : He.start();
	}, je.addEventListener("sessionstart", Be), je.addEventListener("sessionend", Ve), this.render = function(e, t) {
		let n, r;
		if (arguments[2] !== void 0 && (console.warn("THREE.WebGLRenderer.render(): the renderTarget argument has been removed. Use .setRenderTarget() instead."), n = arguments[2]), arguments[3] !== void 0 && (console.warn("THREE.WebGLRenderer.render(): the forceClear argument has been removed. Use .clear() instead."), r = arguments[3]), t !== void 0 && t.isCamera !== !0) {
			console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
			return;
		}
		if (g === !0) return;
		e.autoUpdate === !0 && e.updateMatrixWorld(), t.parent === null && t.updateMatrixWorld(), je.enabled === !0 && je.isPresenting === !0 && (t = je.getCamera(t)), e.isScene === !0 && e.onBeforeRender(h, e, t, n || y), f = xe.get(e, m.length), f.init(), m.push(f), j.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse), ie.setFromProjectionMatrix(j), oe = this.localClippingEnabled, ae = Se.init(this.clippingPlanes, oe, t), d = be.get(e, p.length), d.init(), p.push(d), Ue(e, t, 0, h.sortObjects), d.finish(), h.sortObjects === !0 && d.sort(ee, te), ae === !0 && Se.beginShadows();
		let i = f.state.shadowsArray;
		L.render(i, e, t), f.setupLights(), f.setupLightsView(t), ae === !0 && Se.endShadows(), this.info.autoReset === !0 && this.info.reset(), n !== void 0 && this.setRenderTarget(n), Ce.render(d, e, t, r);
		let a = d.opaque, o = d.transparent;
		a.length > 0 && We(a, e, t), o.length > 0 && We(o, e, t), y !== null && (pe.updateRenderTargetMipmap(y), pe.updateMultisampleRenderTarget(y)), e.isScene === !0 && e.onAfterRender(h, e, t), I.buffers.depth.setTest(!0), I.buffers.depth.setMask(!0), I.buffers.color.setMask(!0), I.setPolygonOffset(!1), Oe.resetDefaultState(), b = -1, x = null, m.pop(), f = m.length > 0 ? m[m.length - 1] : null, p.pop(), d = p.length > 0 ? p[p.length - 1] : null;
	};
	function Ue(e, t, n, r) {
		if (e.visible === !1) return;
		if (e.layers.test(t.layers)) {
			if (e.isGroup) n = e.renderOrder;
			else if (e.isLOD) e.autoUpdate === !0 && e.update(t);
			else if (e.isLight) f.pushLight(e), e.castShadow && f.pushShadow(e);
			else if (e.isSprite) {
				if (!e.frustumCulled || ie.intersectsSprite(e)) {
					r && M.setFromMatrixPosition(e.matrixWorld).applyMatrix4(j);
					let t = _e.update(e), i = e.material;
					i.visible && d.push(e, t, i, n, M.z, null);
				}
			} else if (e.isImmediateRenderObject) r && M.setFromMatrixPosition(e.matrixWorld).applyMatrix4(j), d.push(e, null, e.material, n, M.z, null);
			else if ((e.isMesh || e.isLine || e.isPoints) && (e.isSkinnedMesh && e.skeleton.frame !== de.render.frame && (e.skeleton.update(), e.skeleton.frame = de.render.frame), !e.frustumCulled || ie.intersectsObject(e))) {
				r && M.setFromMatrixPosition(e.matrixWorld).applyMatrix4(j);
				let t = _e.update(e), i = e.material;
				if (Array.isArray(i)) {
					let r = t.groups;
					for (let a = 0, o = r.length; a < o; a++) {
						let o = r[a], s = i[o.materialIndex];
						s && s.visible && d.push(e, t, s, n, M.z, o);
					}
				} else i.visible && d.push(e, t, i, n, M.z, null);
			}
		}
		let i = e.children;
		for (let e = 0, a = i.length; e < a; e++) Ue(i[e], t, n, r);
	}
	function We(e, t, n) {
		let r = t.isScene === !0 ? t.overrideMaterial : null;
		for (let i = 0, a = e.length; i < a; i++) {
			let a = e[i], o = a.object, s = a.geometry, c = r === null ? a.material : r, l = a.group;
			if (n.isArrayCamera) {
				let e = n.cameras;
				for (let n = 0, r = e.length; n < r; n++) {
					let r = e[n];
					o.layers.test(r.layers) && (I.viewport(S.copy(r.viewport)), f.setupLightsView(r), Ge(o, t, r, s, c, l));
				}
			} else Ge(o, t, n, s, c, l);
		}
	}
	function Ge(e, t, n, r, i, a) {
		if (e.onBeforeRender(h, t, n, r, i, a), e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse, e.matrixWorld), e.normalMatrix.getNormalMatrix(e.modelViewMatrix), e.isImmediateRenderObject) {
			let r = Je(n, t, i, e);
			I.setMaterial(i), Oe.reset(), Le(e, r);
		} else h.renderBufferDirect(n, t, r, i, e, a);
		e.onAfterRender(h, t, n, r, i, a);
	}
	function Ke(e, t, n) {
		t.isScene !== !0 && (t = se);
		let r = fe.get(e), i = f.state.lights, a = f.state.shadowsArray, o = i.state.version, s = ve.getParameters(e, i.state, a, t, n), c = ve.getProgramCacheKey(s), l = r.programs;
		r.environment = e.isMeshStandardMaterial ? t.environment : null, r.fog = t.fog, r.envMap = me.get(e.envMap || r.environment), l === void 0 && (e.addEventListener("dispose", Pe), l = /* @__PURE__ */ new Map(), r.programs = l);
		let u = l.get(c);
		if (u !== void 0) {
			if (r.currentProgram === u && r.lightsStateVersion === o) return qe(e, s), u;
		} else s.uniforms = ve.getUniforms(e), e.onBuild(s, h), e.onBeforeCompile(s, h), u = ve.acquireProgram(s, c), l.set(c, u), r.uniforms = s.uniforms;
		let d = r.uniforms;
		(!e.isShaderMaterial && !e.isRawShaderMaterial || e.clipping === !0) && (d.clippingPlanes = Se.uniform), qe(e, s), r.needsLights = Xe(e), r.lightsStateVersion = o, r.needsLights && (d.ambientLightColor.value = i.state.ambient, d.lightProbe.value = i.state.probe, d.directionalLights.value = i.state.directional, d.directionalLightShadows.value = i.state.directionalShadow, d.spotLights.value = i.state.spot, d.spotLightShadows.value = i.state.spotShadow, d.rectAreaLights.value = i.state.rectArea, d.ltc_1.value = i.state.rectAreaLTC1, d.ltc_2.value = i.state.rectAreaLTC2, d.pointLights.value = i.state.point, d.pointLightShadows.value = i.state.pointShadow, d.hemisphereLights.value = i.state.hemi, d.directionalShadowMap.value = i.state.directionalShadowMap, d.directionalShadowMatrix.value = i.state.directionalShadowMatrix, d.spotShadowMap.value = i.state.spotShadowMap, d.spotShadowMatrix.value = i.state.spotShadowMatrix, d.pointShadowMap.value = i.state.pointShadowMap, d.pointShadowMatrix.value = i.state.pointShadowMatrix);
		let p = u.getUniforms(), m = Mi.seqWithValue(p.seq, d);
		return r.currentProgram = u, r.uniformsList = m, u;
	}
	function qe(e, t) {
		let n = fe.get(e);
		n.outputEncoding = t.outputEncoding, n.instancing = t.instancing, n.numClippingPlanes = t.numClippingPlanes, n.numIntersection = t.numClipIntersection, n.vertexAlphas = t.vertexAlphas;
	}
	function Je(e, t, n, r) {
		t.isScene !== !0 && (t = se), pe.resetTextureUnits();
		let i = t.fog, a = n.isMeshStandardMaterial ? t.environment : null, o = y === null ? h.outputEncoding : y.texture.encoding, s = me.get(n.envMap || a), c = n.vertexColors === !0 && r.geometry && r.geometry.attributes.color && r.geometry.attributes.color.itemSize === 4, l = fe.get(n), u = f.state.lights;
		if (ae === !0 && (oe === !0 || e !== x)) {
			let t = e === x && n.id === b;
			Se.setState(n, e, t);
		}
		let d = !1;
		n.version === l.__version ? l.needsLights && l.lightsStateVersion !== u.state.version ? d = !0 : l.outputEncoding === o ? r.isInstancedMesh && l.instancing === !1 || !r.isInstancedMesh && l.instancing === !0 ? d = !0 : l.envMap === s ? (n.fog && l.fog !== i || l.numClippingPlanes !== void 0 && (l.numClippingPlanes !== Se.numPlanes || l.numIntersection !== Se.numIntersection) || l.vertexAlphas !== c) && (d = !0) : d = !0 : d = !0 : (d = !0, l.__version = n.version);
		let p = l.currentProgram;
		d === !0 && (p = Ke(n, t, r));
		let m = !1, g = !1, _ = !1, v = p.getUniforms(), S = l.uniforms;
		if (I.useProgram(p.program) && (m = !0, g = !0, _ = !0), n.id !== b && (b = n.id, g = !0), m || x !== e) {
			if (v.setValue(N, "projectionMatrix", e.projectionMatrix), F.logarithmicDepthBuffer && v.setValue(N, "logDepthBufFC", 2 / (Math.log(e.far + 1) / Math.LN2)), x !== e && (x = e, g = !0, _ = !0), n.isShaderMaterial || n.isMeshPhongMaterial || n.isMeshToonMaterial || n.isMeshStandardMaterial || n.envMap) {
				let t = v.map.cameraPosition;
				t !== void 0 && t.setValue(N, M.setFromMatrixPosition(e.matrixWorld));
			}
			(n.isMeshPhongMaterial || n.isMeshToonMaterial || n.isMeshLambertMaterial || n.isMeshBasicMaterial || n.isMeshStandardMaterial || n.isShaderMaterial) && v.setValue(N, "isOrthographic", e.isOrthographicCamera === !0), (n.isMeshPhongMaterial || n.isMeshToonMaterial || n.isMeshLambertMaterial || n.isMeshBasicMaterial || n.isMeshStandardMaterial || n.isShaderMaterial || n.isShadowMaterial || n.skinning) && v.setValue(N, "viewMatrix", e.matrixWorldInverse);
		}
		if (n.skinning) {
			v.setOptional(N, r, "bindMatrix"), v.setOptional(N, r, "bindMatrixInverse");
			let e = r.skeleton;
			if (e) {
				let t = e.bones;
				if (F.floatVertexTextures) {
					if (e.boneTexture === null) {
						let n = Math.sqrt(t.length * 4);
						n = Ae(n), n = Math.max(n, 4);
						let r = new Float32Array(n * n * 4);
						r.set(e.boneMatrices);
						let i = new ar(r, n, n, A, re);
						e.boneMatrices = r, e.boneTexture = i, e.boneTextureSize = n;
					}
					v.setValue(N, "boneTexture", e.boneTexture, pe), v.setValue(N, "boneTextureSize", e.boneTextureSize);
				} else v.setOptional(N, e, "boneMatrices");
			}
		}
		return (g || l.receiveShadow !== r.receiveShadow) && (l.receiveShadow = r.receiveShadow, v.setValue(N, "receiveShadow", r.receiveShadow)), g && (v.setValue(N, "toneMappingExposure", h.toneMappingExposure), l.needsLights && Ye(S, _), i && n.fog && ye.refreshFogUniforms(S, i), ye.refreshMaterialUniforms(S, n, D, E), Mi.upload(N, l.uniformsList, S, pe)), n.isShaderMaterial && n.uniformsNeedUpdate === !0 && (Mi.upload(N, l.uniformsList, S, pe), n.uniformsNeedUpdate = !1), n.isSpriteMaterial && v.setValue(N, "center", r.center), v.setValue(N, "modelViewMatrix", r.modelViewMatrix), v.setValue(N, "normalMatrix", r.normalMatrix), v.setValue(N, "modelMatrix", r.matrixWorld), p;
	}
	function Ye(e, t) {
		e.ambientLightColor.needsUpdate = t, e.lightProbe.needsUpdate = t, e.directionalLights.needsUpdate = t, e.directionalLightShadows.needsUpdate = t, e.pointLights.needsUpdate = t, e.pointLightShadows.needsUpdate = t, e.spotLights.needsUpdate = t, e.spotLightShadows.needsUpdate = t, e.rectAreaLights.needsUpdate = t, e.hemisphereLights.needsUpdate = t;
	}
	function Xe(e) {
		return e.isMeshLambertMaterial || e.isMeshToonMaterial || e.isMeshPhongMaterial || e.isMeshStandardMaterial || e.isShadowMaterial || e.isShaderMaterial && e.lights === !0;
	}
	this.getActiveCubeFace = function() {
		return _;
	}, this.getActiveMipmapLevel = function() {
		return v;
	}, this.getRenderTarget = function() {
		return y;
	}, this.setRenderTarget = function(e, t = 0, n = 0) {
		y = e, _ = t, v = n, e && fe.get(e).__webglFramebuffer === void 0 && pe.setupRenderTarget(e);
		let r = null, i = !1, a = !1;
		if (e) {
			let n = e.texture;
			(n.isDataTexture3D || n.isDataTexture2DArray) && (a = !0);
			let o = fe.get(e).__webglFramebuffer;
			e.isWebGLCubeRenderTarget ? (r = o[t], i = !0) : r = e.isWebGLMultisampleRenderTarget ? fe.get(e).__webglMultisampledFramebuffer : o, S.copy(e.viewport), C.copy(e.scissor), w = e.scissorTest;
		} else S.copy(ne).multiplyScalar(D).floor(), C.copy(O).multiplyScalar(D).floor(), w = k;
		if (I.bindFramebuffer(36160, r), I.viewport(S), I.scissor(C), I.setScissorTest(w), i) {
			let r = fe.get(e.texture);
			N.framebufferTexture2D(36160, 36064, 34069 + t, r.__webglTexture, n);
		} else if (a) {
			let r = fe.get(e.texture), i = t || 0;
			N.framebufferTextureLayer(36160, 36064, r.__webglTexture, n || 0, i);
		}
	}, this.readRenderTargetPixels = function(e, t, n, r, i, a, o) {
		if (!(e && e.isWebGLRenderTarget)) {
			console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
			return;
		}
		let s = fe.get(e).__webglFramebuffer;
		if (e.isWebGLCubeRenderTarget && o !== void 0 && (s = s[o]), s) {
			I.bindFramebuffer(36160, s);
			try {
				let o = e.texture, s = o.format, c = o.type;
				if (s !== 1023 && De.convert(s) !== N.getParameter(35739)) {
					console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
					return;
				}
				let l = c === 1016 && (P.has("EXT_color_buffer_half_float") || F.isWebGL2 && P.has("EXT_color_buffer_float"));
				if (c !== 1009 && De.convert(c) !== N.getParameter(35738) && !(c === 1015 && (F.isWebGL2 || P.has("OES_texture_float") || P.has("WEBGL_color_buffer_float"))) && !l) {
					console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
					return;
				}
				N.checkFramebufferStatus(36160) === 36053 ? t >= 0 && t <= e.width - r && n >= 0 && n <= e.height - i && N.readPixels(t, n, r, i, De.convert(s), De.convert(c), a) : console.error("THREE.WebGLRenderer.readRenderTargetPixels: readPixels from renderTarget failed. Framebuffer not complete.");
			} finally {
				let e = y === null ? null : fe.get(y).__webglFramebuffer;
				I.bindFramebuffer(36160, e);
			}
		}
	}, this.copyFramebufferToTexture = function(e, t, n = 0) {
		let r = 2 ** -n, i = Math.floor(t.image.width * r), a = Math.floor(t.image.height * r), o = De.convert(t.format);
		pe.setTexture2D(t, 0), N.copyTexImage2D(3553, n, o, e.x, e.y, i, a, 0), I.unbindTexture();
	}, this.copyTextureToTexture = function(e, t, n, r = 0) {
		let i = t.image.width, a = t.image.height, o = De.convert(n.format), s = De.convert(n.type);
		pe.setTexture2D(n, 0), N.pixelStorei(37440, n.flipY), N.pixelStorei(37441, n.premultiplyAlpha), N.pixelStorei(3317, n.unpackAlignment), t.isDataTexture ? N.texSubImage2D(3553, r, e.x, e.y, i, a, o, s, t.image.data) : t.isCompressedTexture ? N.compressedTexSubImage2D(3553, r, e.x, e.y, t.mipmaps[0].width, t.mipmaps[0].height, o, t.mipmaps[0].data) : N.texSubImage2D(3553, r, e.x, e.y, o, s, t.image), r === 0 && n.generateMipmaps && N.generateMipmap(3553), I.unbindTexture();
	}, this.copyTextureToTexture3D = function(e, t, n, r, i = 0) {
		if (h.isWebGL1Renderer) {
			console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");
			return;
		}
		let { width: a, height: o, data: s } = n.image, c = De.convert(r.format), l = De.convert(r.type), u;
		if (r.isDataTexture3D) pe.setTexture3D(r, 0), u = 32879;
		else if (r.isDataTexture2DArray) pe.setTexture2DArray(r, 0), u = 35866;
		else {
			console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");
			return;
		}
		N.pixelStorei(37440, r.flipY), N.pixelStorei(37441, r.premultiplyAlpha), N.pixelStorei(3317, r.unpackAlignment);
		let d = N.getParameter(3314), f = N.getParameter(32878), p = N.getParameter(3316), m = N.getParameter(3315), g = N.getParameter(32877);
		N.pixelStorei(3314, a), N.pixelStorei(32878, o), N.pixelStorei(3316, e.min.x), N.pixelStorei(3315, e.min.y), N.pixelStorei(32877, e.min.z), N.texSubImage3D(u, i, t.x, t.y, t.z, e.max.x - e.min.x + 1, e.max.y - e.min.y + 1, e.max.z - e.min.z + 1, c, l, s), N.pixelStorei(3314, d), N.pixelStorei(32878, f), N.pixelStorei(3316, p), N.pixelStorei(3315, m), N.pixelStorei(32877, g), i === 0 && r.generateMipmaps && N.generateMipmap(u), I.unbindTexture();
	}, this.initTexture = function(e) {
		pe.setTexture2D(e, 0), I.unbindTexture();
	}, this.resetState = function() {
		_ = 0, v = 0, y = null, I.reset(), Oe.reset();
	}, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
}
var Fa = class extends Y {};
Fa.prototype.isWebGL1Renderer = !0;
var Ia = class e {
	constructor(e, t = 25e-5) {
		this.name = "", this.color = new W(e), this.density = t;
	}
	clone() {
		return new e(this.color, this.density);
	}
	toJSON() {
		return {
			type: "FogExp2",
			color: this.color.getHex(),
			density: this.density
		};
	}
};
Ia.prototype.isFogExp2 = !0;
var La = class e {
	constructor(e, t = 1, n = 1e3) {
		this.name = "", this.color = new W(e), this.near = t, this.far = n;
	}
	clone() {
		return new e(this.color, this.near, this.far);
	}
	toJSON() {
		return {
			type: "Fog",
			color: this.color.getHex(),
			near: this.near,
			far: this.far
		};
	}
};
La.prototype.isFog = !0;
var Ra = class extends U {
	constructor() {
		super(), this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.overrideMaterial = null, this.autoUpdate = !0, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
	}
	copy(e, t) {
		return super.copy(e, t), e.background !== null && (this.background = e.background.clone()), e.environment !== null && (this.environment = e.environment.clone()), e.fog !== null && (this.fog = e.fog.clone()), e.overrideMaterial !== null && (this.overrideMaterial = e.overrideMaterial.clone()), this.autoUpdate = e.autoUpdate, this.matrixAutoUpdate = e.matrixAutoUpdate, this;
	}
	toJSON(e) {
		let t = super.toJSON(e);
		return this.background !== null && (t.object.background = this.background.toJSON(e)), this.environment !== null && (t.object.environment = this.environment.toJSON(e)), this.fog !== null && (t.object.fog = this.fog.toJSON()), t;
	}
};
Ra.prototype.isScene = !0;
var za = class e {
	constructor(e, t) {
		this.array = e, this.stride = t, this.count = e === void 0 ? 0 : e.length / t, this.usage = be, this.updateRange = {
			offset: 0,
			count: -1
		}, this.version = 0, this.uuid = Te(), this.onUploadCallback = function() {};
	}
	set needsUpdate(e) {
		e === !0 && this.version++;
	}
	setUsage(e) {
		return this.usage = e, this;
	}
	copy(e) {
		return this.array = new e.array.constructor(e.array), this.count = e.count, this.stride = e.stride, this.usage = e.usage, this;
	}
	copyAt(e, t, n) {
		e *= this.stride, n *= t.stride;
		for (let r = 0, i = this.stride; r < i; r++) this.array[e + r] = t.array[n + r];
		return this;
	}
	set(e, t = 0) {
		return this.array.set(e, t), this;
	}
	clone(t) {
		t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Te()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer);
		let n = new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]), r = new e(n, this.stride);
		return r.setUsage(this.usage), r;
	}
	onUpload(e) {
		return this.onUploadCallback = e, this;
	}
	toJSON(e) {
		return e.arrayBuffers === void 0 && (e.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Te()), e.arrayBuffers[this.array.buffer._uuid] === void 0 && (e.arrayBuffers[this.array.buffer._uuid] = Array.prototype.slice.call(new Uint32Array(this.array.buffer))), {
			uuid: this.uuid,
			buffer: this.array.buffer._uuid,
			type: this.array.constructor.name,
			stride: this.stride
		};
	}
};
za.prototype.isInterleavedBuffer = !0;
var Ba = new B(), Va = class e {
	constructor(e, t, n, r) {
		this.name = "", this.data = e, this.itemSize = t, this.offset = n, this.normalized = r === !0;
	}
	get count() {
		return this.data.count;
	}
	get array() {
		return this.data.array;
	}
	set needsUpdate(e) {
		this.data.needsUpdate = e;
	}
	applyMatrix4(e) {
		for (let t = 0, n = this.data.count; t < n; t++) Ba.x = this.getX(t), Ba.y = this.getY(t), Ba.z = this.getZ(t), Ba.applyMatrix4(e), this.setXYZ(t, Ba.x, Ba.y, Ba.z);
		return this;
	}
	applyNormalMatrix(e) {
		for (let t = 0, n = this.count; t < n; t++) Ba.x = this.getX(t), Ba.y = this.getY(t), Ba.z = this.getZ(t), Ba.applyNormalMatrix(e), this.setXYZ(t, Ba.x, Ba.y, Ba.z);
		return this;
	}
	transformDirection(e) {
		for (let t = 0, n = this.count; t < n; t++) Ba.x = this.getX(t), Ba.y = this.getY(t), Ba.z = this.getZ(t), Ba.transformDirection(e), this.setXYZ(t, Ba.x, Ba.y, Ba.z);
		return this;
	}
	setX(e, t) {
		return this.data.array[e * this.data.stride + this.offset] = t, this;
	}
	setY(e, t) {
		return this.data.array[e * this.data.stride + this.offset + 1] = t, this;
	}
	setZ(e, t) {
		return this.data.array[e * this.data.stride + this.offset + 2] = t, this;
	}
	setW(e, t) {
		return this.data.array[e * this.data.stride + this.offset + 3] = t, this;
	}
	getX(e) {
		return this.data.array[e * this.data.stride + this.offset];
	}
	getY(e) {
		return this.data.array[e * this.data.stride + this.offset + 1];
	}
	getZ(e) {
		return this.data.array[e * this.data.stride + this.offset + 2];
	}
	getW(e) {
		return this.data.array[e * this.data.stride + this.offset + 3];
	}
	setXY(e, t, n) {
		return e = e * this.data.stride + this.offset, this.data.array[e + 0] = t, this.data.array[e + 1] = n, this;
	}
	setXYZ(e, t, n, r) {
		return e = e * this.data.stride + this.offset, this.data.array[e + 0] = t, this.data.array[e + 1] = n, this.data.array[e + 2] = r, this;
	}
	setXYZW(e, t, n, r, i) {
		return e = e * this.data.stride + this.offset, this.data.array[e + 0] = t, this.data.array[e + 1] = n, this.data.array[e + 2] = r, this.data.array[e + 3] = i, this;
	}
	clone(t) {
		if (t === void 0) {
			console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interlaved buffer attribute will deinterleave buffer data.");
			let e = [];
			for (let t = 0; t < this.count; t++) {
				let n = t * this.data.stride + this.offset;
				for (let t = 0; t < this.itemSize; t++) e.push(this.data.array[n + t]);
			}
			return new pn(new this.array.constructor(e), this.itemSize, this.normalized);
		}
		return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.clone(t)), new e(t.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
	}
	toJSON(e) {
		if (e === void 0) {
			console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interlaved buffer attribute will deinterleave buffer data.");
			let e = [];
			for (let t = 0; t < this.count; t++) {
				let n = t * this.data.stride + this.offset;
				for (let t = 0; t < this.itemSize; t++) e.push(this.data.array[n + t]);
			}
			return {
				itemSize: this.itemSize,
				type: this.array.constructor.name,
				array: e,
				normalized: this.normalized
			};
		}
		return e.interleavedBuffers === void 0 && (e.interleavedBuffers = {}), e.interleavedBuffers[this.data.uuid] === void 0 && (e.interleavedBuffers[this.data.uuid] = this.data.toJSON(e)), {
			isInterleavedBufferAttribute: !0,
			itemSize: this.itemSize,
			data: this.data.uuid,
			offset: this.offset,
			normalized: this.normalized
		};
	}
};
Va.prototype.isInterleavedBufferAttribute = !0;
var Ha = class extends nn {
	constructor(e) {
		super(), this.type = "SpriteMaterial", this.color = new W(0xffffff), this.map = null, this.alphaMap = null, this.rotation = 0, this.sizeAttenuation = !0, this.transparent = !0, this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.color.copy(e.color), this.map = e.map, this.alphaMap = e.alphaMap, this.rotation = e.rotation, this.sizeAttenuation = e.sizeAttenuation, this;
	}
};
Ha.prototype.isSpriteMaterial = !0;
var Ua, Wa = /*@__PURE__*/ new B(), Ga = /*@__PURE__*/ new B(), Ka = /*@__PURE__*/ new B(), qa = /*@__PURE__*/ new R(), Ja = /*@__PURE__*/ new R(), Ya = /*@__PURE__*/ new V(), Xa = /*@__PURE__*/ new B(), Za = /*@__PURE__*/ new B(), Qa = /*@__PURE__*/ new B(), $a = /*@__PURE__*/ new R(), eo = /*@__PURE__*/ new R(), to = /*@__PURE__*/ new R(), no = class extends U {
	constructor(e) {
		if (super(), this.type = "Sprite", Ua === void 0) {
			Ua = new K();
			let e = new za(new Float32Array([
				-.5,
				-.5,
				0,
				0,
				0,
				.5,
				-.5,
				0,
				1,
				0,
				.5,
				.5,
				0,
				1,
				1,
				-.5,
				.5,
				0,
				0,
				1
			]), 5);
			Ua.setIndex([
				0,
				1,
				2,
				0,
				2,
				3
			]), Ua.setAttribute("position", new Va(e, 3, 0, !1)), Ua.setAttribute("uv", new Va(e, 2, 3, !1));
		}
		this.geometry = Ua, this.material = e === void 0 ? new Ha() : e, this.center = new R(.5, .5);
	}
	raycast(e, t) {
		e.camera === null && console.error("THREE.Sprite: \"Raycaster.camera\" needs to be set in order to raycast against sprites."), Ga.setFromMatrixScale(this.matrixWorld), Ya.copy(e.camera.matrixWorld), this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse, this.matrixWorld), Ka.setFromMatrixPosition(this.modelViewMatrix), e.camera.isPerspectiveCamera && this.material.sizeAttenuation === !1 && Ga.multiplyScalar(-Ka.z);
		let n = this.material.rotation, r, i;
		n !== 0 && (i = Math.cos(n), r = Math.sin(n));
		let a = this.center;
		ro(Xa.set(-.5, -.5, 0), Ka, a, Ga, r, i), ro(Za.set(.5, -.5, 0), Ka, a, Ga, r, i), ro(Qa.set(.5, .5, 0), Ka, a, Ga, r, i), $a.set(0, 0), eo.set(1, 0), to.set(1, 1);
		let o = e.ray.intersectTriangle(Xa, Za, Qa, !1, Wa);
		if (o === null && (ro(Za.set(-.5, .5, 0), Ka, a, Ga, r, i), eo.set(0, 1), o = e.ray.intersectTriangle(Xa, Qa, Za, !1, Wa), o === null)) return;
		let s = e.ray.origin.distanceTo(Wa);
		s < e.near || s > e.far || t.push({
			distance: s,
			point: Wa.clone(),
			uv: en.getUV(Wa, Xa, Za, Qa, $a, eo, to, new R()),
			face: null,
			object: this
		});
	}
	copy(e) {
		return super.copy(e), e.center !== void 0 && this.center.copy(e.center), this.material = e.material, this;
	}
};
no.prototype.isSprite = !0;
function ro(e, t, n, r, i, a) {
	qa.subVectors(e, n).addScalar(.5).multiply(r), i === void 0 ? Ja.copy(qa) : (Ja.x = a * qa.x - i * qa.y, Ja.y = i * qa.x + a * qa.y), e.copy(t), e.x += Ja.x, e.y += Ja.y, e.applyMatrix4(Ya);
}
var io = /*@__PURE__*/ new B(), ao = /*@__PURE__*/ new z(), oo = /*@__PURE__*/ new z(), so = /*@__PURE__*/ new B(), co = /*@__PURE__*/ new V(), lo = class extends Hn {
	constructor(e, t) {
		super(e, t), this.type = "SkinnedMesh", this.bindMode = "attached", this.bindMatrix = new V(), this.bindMatrixInverse = new V();
	}
	copy(e) {
		return super.copy(e), this.bindMode = e.bindMode, this.bindMatrix.copy(e.bindMatrix), this.bindMatrixInverse.copy(e.bindMatrixInverse), this.skeleton = e.skeleton, this;
	}
	bind(e, t) {
		this.skeleton = e, t === void 0 && (this.updateMatrixWorld(!0), this.skeleton.calculateInverses(), t = this.matrixWorld), this.bindMatrix.copy(t), this.bindMatrixInverse.copy(t).invert();
	}
	pose() {
		this.skeleton.pose();
	}
	normalizeSkinWeights() {
		let e = new z(), t = this.geometry.attributes.skinWeight;
		for (let n = 0, r = t.count; n < r; n++) {
			e.x = t.getX(n), e.y = t.getY(n), e.z = t.getZ(n), e.w = t.getW(n);
			let r = 1 / e.manhattanLength();
			r === 1e400 ? e.set(1, 0, 0, 0) : e.multiplyScalar(r), t.setXYZW(n, e.x, e.y, e.z, e.w);
		}
	}
	updateMatrixWorld(e) {
		super.updateMatrixWorld(e), this.bindMode === "attached" ? this.bindMatrixInverse.copy(this.matrixWorld).invert() : this.bindMode === "detached" ? this.bindMatrixInverse.copy(this.bindMatrix).invert() : console.warn("THREE.SkinnedMesh: Unrecognized bindMode: " + this.bindMode);
	}
	boneTransform(e, t) {
		let n = this.skeleton, r = this.geometry;
		ao.fromBufferAttribute(r.attributes.skinIndex, e), oo.fromBufferAttribute(r.attributes.skinWeight, e), io.fromBufferAttribute(r.attributes.position, e).applyMatrix4(this.bindMatrix), t.set(0, 0, 0);
		for (let e = 0; e < 4; e++) {
			let r = oo.getComponent(e);
			if (r !== 0) {
				let i = ao.getComponent(e);
				co.multiplyMatrices(n.bones[i].matrixWorld, n.boneInverses[i]), t.addScaledVector(so.copy(io).applyMatrix4(co), r);
			}
		}
		return t.applyMatrix4(this.bindMatrixInverse);
	}
};
lo.prototype.isSkinnedMesh = !0;
var uo = class extends U {
	constructor() {
		super(), this.type = "Bone";
	}
};
uo.prototype.isBone = !0;
var fo = /*@__PURE__*/ new V(), po = /*@__PURE__*/ new V(), mo = [], ho = /*@__PURE__*/ new Hn(), go = class extends Hn {
	constructor(e, t, n) {
		super(e, t), this.instanceMatrix = new pn(new Float32Array(n * 16), 16), this.instanceColor = null, this.count = n, this.frustumCulled = !1;
	}
	copy(e) {
		return super.copy(e), this.instanceMatrix.copy(e.instanceMatrix), e.instanceColor !== null && (this.instanceColor = e.instanceColor.clone()), this.count = e.count, this;
	}
	getColorAt(e, t) {
		t.fromArray(this.instanceColor.array, e * 3);
	}
	getMatrixAt(e, t) {
		t.fromArray(this.instanceMatrix.array, e * 16);
	}
	raycast(e, t) {
		let n = this.matrixWorld, r = this.count;
		if (ho.geometry = this.geometry, ho.material = this.material, ho.material !== void 0) for (let i = 0; i < r; i++) {
			this.getMatrixAt(i, fo), po.multiplyMatrices(n, fo), ho.matrixWorld = po, ho.raycast(e, mo);
			for (let e = 0, n = mo.length; e < n; e++) {
				let n = mo[e];
				n.instanceId = i, n.object = this, t.push(n);
			}
			mo.length = 0;
		}
	}
	setColorAt(e, t) {
		this.instanceColor === null && (this.instanceColor = new pn(new Float32Array(this.count * 3), 3)), t.toArray(this.instanceColor.array, e * 3);
	}
	setMatrixAt(e, t) {
		t.toArray(this.instanceMatrix.array, e * 16);
	}
	updateMorphTargets() {}
	dispose() {
		this.dispatchEvent({ type: "dispose" });
	}
};
go.prototype.isInstancedMesh = !0;
var _o = class extends nn {
	constructor(e) {
		super(), this.type = "LineBasicMaterial", this.color = new W(0xffffff), this.linewidth = 1, this.linecap = "round", this.linejoin = "round", this.morphTargets = !1, this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.color.copy(e.color), this.linewidth = e.linewidth, this.linecap = e.linecap, this.linejoin = e.linejoin, this.morphTargets = e.morphTargets, this;
	}
};
_o.prototype.isLineBasicMaterial = !0;
var vo = /*@__PURE__*/ new B(), yo = /*@__PURE__*/ new B(), bo = /*@__PURE__*/ new V(), xo = /*@__PURE__*/ new gt(), So = /*@__PURE__*/ new ct(), Co = class extends U {
	constructor(e = new K(), t = new _o()) {
		super(), this.type = "Line", this.geometry = e, this.material = t, this.updateMorphTargets();
	}
	copy(e) {
		return super.copy(e), this.material = e.material, this.geometry = e.geometry, this;
	}
	computeLineDistances() {
		let e = this.geometry;
		if (e.isBufferGeometry) {
			if (e.index === null) {
				let t = e.attributes.position, n = [0];
				for (let e = 1, r = t.count; e < r; e++) vo.fromBufferAttribute(t, e - 1), yo.fromBufferAttribute(t, e), n[e] = n[e - 1], n[e] += vo.distanceTo(yo);
				e.setAttribute("lineDistance", new G(n, 1));
			} else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
		} else e.isGeometry && console.error("THREE.Line.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");
		return this;
	}
	raycast(e, t) {
		let n = this.geometry, r = this.matrixWorld, i = e.params.Line.threshold, a = n.drawRange;
		if (n.boundingSphere === null && n.computeBoundingSphere(), So.copy(n.boundingSphere), So.applyMatrix4(r), So.radius += i, e.ray.intersectsSphere(So) === !1) return;
		bo.copy(r).invert(), xo.copy(e.ray).applyMatrix4(bo);
		let o = i / ((this.scale.x + this.scale.y + this.scale.z) / 3), s = o * o, c = new B(), l = new B(), u = new B(), d = new B(), f = this.isLineSegments ? 2 : 1;
		if (n.isBufferGeometry) {
			let r = n.index, i = n.attributes.position;
			if (r !== null) {
				let n = Math.max(0, a.start), o = Math.min(r.count, a.start + a.count);
				for (let a = n, p = o - 1; a < p; a += f) {
					let n = r.getX(a), o = r.getX(a + 1);
					if (c.fromBufferAttribute(i, n), l.fromBufferAttribute(i, o), xo.distanceSqToSegment(c, l, d, u) > s) continue;
					d.applyMatrix4(this.matrixWorld);
					let f = e.ray.origin.distanceTo(d);
					f < e.near || f > e.far || t.push({
						distance: f,
						point: u.clone().applyMatrix4(this.matrixWorld),
						index: a,
						face: null,
						faceIndex: null,
						object: this
					});
				}
			} else {
				let n = Math.max(0, a.start), r = Math.min(i.count, a.start + a.count);
				for (let a = n, o = r - 1; a < o; a += f) {
					if (c.fromBufferAttribute(i, a), l.fromBufferAttribute(i, a + 1), xo.distanceSqToSegment(c, l, d, u) > s) continue;
					d.applyMatrix4(this.matrixWorld);
					let n = e.ray.origin.distanceTo(d);
					n < e.near || n > e.far || t.push({
						distance: n,
						point: u.clone().applyMatrix4(this.matrixWorld),
						index: a,
						face: null,
						faceIndex: null,
						object: this
					});
				}
			}
		} else n.isGeometry && console.error("THREE.Line.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");
	}
	updateMorphTargets() {
		let e = this.geometry;
		if (e.isBufferGeometry) {
			let t = e.morphAttributes, n = Object.keys(t);
			if (n.length > 0) {
				let e = t[n[0]];
				if (e !== void 0) {
					this.morphTargetInfluences = [], this.morphTargetDictionary = {};
					for (let t = 0, n = e.length; t < n; t++) {
						let n = e[t].name || String(t);
						this.morphTargetInfluences.push(0), this.morphTargetDictionary[n] = t;
					}
				}
			}
		} else {
			let t = e.morphTargets;
			t !== void 0 && t.length > 0 && console.error("THREE.Line.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.");
		}
	}
};
Co.prototype.isLine = !0;
var wo = /*@__PURE__*/ new B(), To = /*@__PURE__*/ new B(), Eo = class extends Co {
	constructor(e, t) {
		super(e, t), this.type = "LineSegments";
	}
	computeLineDistances() {
		let e = this.geometry;
		if (e.isBufferGeometry) {
			if (e.index === null) {
				let t = e.attributes.position, n = [];
				for (let e = 0, r = t.count; e < r; e += 2) wo.fromBufferAttribute(t, e), To.fromBufferAttribute(t, e + 1), n[e] = e === 0 ? 0 : n[e - 1], n[e + 1] = n[e] + wo.distanceTo(To);
				e.setAttribute("lineDistance", new G(n, 1));
			} else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");
		} else e.isGeometry && console.error("THREE.LineSegments.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");
		return this;
	}
};
Eo.prototype.isLineSegments = !0;
var Do = class extends Co {
	constructor(e, t) {
		super(e, t), this.type = "LineLoop";
	}
};
Do.prototype.isLineLoop = !0;
var Oo = class extends nn {
	constructor(e) {
		super(), this.type = "PointsMaterial", this.color = new W(0xffffff), this.map = null, this.alphaMap = null, this.size = 1, this.sizeAttenuation = !0, this.morphTargets = !1, this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.color.copy(e.color), this.map = e.map, this.alphaMap = e.alphaMap, this.size = e.size, this.sizeAttenuation = e.sizeAttenuation, this.morphTargets = e.morphTargets, this;
	}
};
Oo.prototype.isPointsMaterial = !0;
var ko = /*@__PURE__*/ new V(), Ao = /*@__PURE__*/ new gt(), jo = /*@__PURE__*/ new ct(), Mo = /*@__PURE__*/ new B(), No = class extends U {
	constructor(e = new K(), t = new Oo()) {
		super(), this.type = "Points", this.geometry = e, this.material = t, this.updateMorphTargets();
	}
	copy(e) {
		return super.copy(e), this.material = e.material, this.geometry = e.geometry, this;
	}
	raycast(e, t) {
		let n = this.geometry, r = this.matrixWorld, i = e.params.Points.threshold, a = n.drawRange;
		if (n.boundingSphere === null && n.computeBoundingSphere(), jo.copy(n.boundingSphere), jo.applyMatrix4(r), jo.radius += i, e.ray.intersectsSphere(jo) === !1) return;
		ko.copy(r).invert(), Ao.copy(e.ray).applyMatrix4(ko);
		let o = i / ((this.scale.x + this.scale.y + this.scale.z) / 3), s = o * o;
		if (n.isBufferGeometry) {
			let i = n.index, o = n.attributes.position;
			if (i !== null) {
				let n = Math.max(0, a.start), c = Math.min(i.count, a.start + a.count);
				for (let a = n, l = c; a < l; a++) {
					let n = i.getX(a);
					Mo.fromBufferAttribute(o, n), Po(Mo, n, s, r, e, t, this);
				}
			} else {
				let n = Math.max(0, a.start), i = Math.min(o.count, a.start + a.count);
				for (let a = n, c = i; a < c; a++) Mo.fromBufferAttribute(o, a), Po(Mo, a, s, r, e, t, this);
			}
		} else console.error("THREE.Points.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");
	}
	updateMorphTargets() {
		let e = this.geometry;
		if (e.isBufferGeometry) {
			let t = e.morphAttributes, n = Object.keys(t);
			if (n.length > 0) {
				let e = t[n[0]];
				if (e !== void 0) {
					this.morphTargetInfluences = [], this.morphTargetDictionary = {};
					for (let t = 0, n = e.length; t < n; t++) {
						let n = e[t].name || String(t);
						this.morphTargetInfluences.push(0), this.morphTargetDictionary[n] = t;
					}
				}
			}
		} else {
			let t = e.morphTargets;
			t !== void 0 && t.length > 0 && console.error("THREE.Points.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.");
		}
	}
};
No.prototype.isPoints = !0;
function Po(e, t, n, r, i, a, o) {
	let s = Ao.distanceSqToPoint(e);
	if (s < n) {
		let n = new B();
		Ao.closestPointToPoint(e, n), n.applyMatrix4(r);
		let c = i.ray.origin.distanceTo(n);
		if (c < i.near || c > i.far) return;
		a.push({
			distance: c,
			distanceToRay: Math.sqrt(s),
			point: n,
			index: t,
			face: null,
			object: o
		});
	}
}
var Fo = class extends Ie {
	constructor(e, t, n, r, i, a, o, s, c) {
		super(e, t, n, r, i, a, o, s, c), this.format = o === void 0 ? k : o, this.minFilter = a === void 0 ? E : a, this.magFilter = i === void 0 ? E : i, this.generateMipmaps = !1;
		let l = this;
		function u() {
			l.needsUpdate = !0, e.requestVideoFrameCallback(u);
		}
		"requestVideoFrameCallback" in e && e.requestVideoFrameCallback(u);
	}
	clone() {
		return new this.constructor(this.image).copy(this);
	}
	update() {
		let e = this.image;
		!("requestVideoFrameCallback" in e) && e.readyState >= e.HAVE_CURRENT_DATA && (this.needsUpdate = !0);
	}
};
Fo.prototype.isVideoTexture = !0;
var Io = class extends Ie {
	constructor(e, t, n, r, i, a, o, s, c, l, u, d) {
		super(null, a, o, s, c, l, r, i, u, d), this.image = {
			width: t,
			height: n
		}, this.mipmaps = e, this.flipY = !1, this.generateMipmaps = !1;
	}
};
Io.prototype.isCompressedTexture = !0;
var Lo = class extends Ie {
	constructor(e, t, n, r, i, a, o, s, c) {
		super(e, t, n, r, i, a, o, s, c), this.needsUpdate = !0;
	}
};
Lo.prototype.isCanvasTexture = !0;
var Ro = class extends Ie {
	constructor(e, t, n, r, i, a, o, s, c, l) {
		if (l = l === void 0 ? ie : l, l !== 1026 && l !== 1027) throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
		n === void 0 && l === 1026 && (n = ne), n === void 0 && l === 1027 && (n = O), super(null, r, i, a, o, s, l, n, c), this.image = {
			width: e,
			height: t
		}, this.magFilter = o === void 0 ? C : o, this.minFilter = s === void 0 ? C : s, this.flipY = !1, this.generateMipmaps = !1;
	}
};
Ro.prototype.isDepthTexture = !0, new B(), new B(), new B(), new en();
var zo = { triangulate: function(e, t, n) {
	n ||= 2;
	let r = t && t.length, i = r ? t[0] * n : e.length, a = Bo(e, 0, i, n, !0), o = [];
	if (!a || a.next === a.prev) return o;
	let s, c, l, u, d, f, p;
	if (r && (a = qo(e, t, a, n)), e.length > 80 * n) {
		s = l = e[0], c = u = e[1];
		for (let t = n; t < i; t += n) d = e[t], f = e[t + 1], d < s && (s = d), f < c && (c = f), d > l && (l = d), f > u && (u = f);
		p = Math.max(l - s, u - c), p = p === 0 ? 0 : 1 / p;
	}
	return Ho(a, o, n, s, c, p), o;
} };
function Bo(e, t, n, r, i) {
	let a, o;
	if (i === gs(e, t, n, r) > 0) for (a = t; a < n; a += r) o = ps(a, e[a], e[a + 1], o);
	else for (a = n - r; a >= t; a -= r) o = ps(a, e[a], e[a + 1], o);
	return o && as(o, o.next) && (ms(o), o = o.next), o;
}
function Vo(e, t) {
	if (!e) return e;
	t ||= e;
	let n = e, r;
	do
		if (r = !1, !n.steiner && (as(n, n.next) || is(n.prev, n, n.next) === 0)) {
			if (ms(n), n = t = n.prev, n === n.next) break;
			r = !0;
		} else n = n.next;
	while (r || n !== t);
	return t;
}
function Ho(e, t, n, r, i, a, o) {
	if (!e) return;
	!o && a && Qo(e, r, i, a);
	let s = e, c, l;
	for (; e.prev !== e.next;) if (c = e.prev, l = e.next, a ? Wo(e, r, i, a) : Uo(e)) t.push(c.i / n), t.push(e.i / n), t.push(l.i / n), ms(e), e = l.next, s = l.next;
	else if (e = l, e === s) {
		o ? o === 1 ? (e = Go(Vo(e), t, n), Ho(e, t, n, r, i, a, 2)) : o === 2 && Ko(e, t, n, r, i, a) : Ho(Vo(e), t, n, r, i, a, 1);
		break;
	}
}
function Uo(e) {
	let t = e.prev, n = e, r = e.next;
	if (is(t, n, r) >= 0) return !1;
	let i = e.next.next;
	for (; i !== e.prev;) {
		if (ns(t.x, t.y, n.x, n.y, r.x, r.y, i.x, i.y) && is(i.prev, i, i.next) >= 0) return !1;
		i = i.next;
	}
	return !0;
}
function Wo(e, t, n, r) {
	let i = e.prev, a = e, o = e.next;
	if (is(i, a, o) >= 0) return !1;
	let s = i.x < a.x ? i.x < o.x ? i.x : o.x : a.x < o.x ? a.x : o.x, c = i.y < a.y ? i.y < o.y ? i.y : o.y : a.y < o.y ? a.y : o.y, l = i.x > a.x ? i.x > o.x ? i.x : o.x : a.x > o.x ? a.x : o.x, u = i.y > a.y ? i.y > o.y ? i.y : o.y : a.y > o.y ? a.y : o.y, d = es(s, c, t, n, r), f = es(l, u, t, n, r), p = e.prevZ, m = e.nextZ;
	for (; p && p.z >= d && m && m.z <= f;) {
		if (p !== e.prev && p !== e.next && ns(i.x, i.y, a.x, a.y, o.x, o.y, p.x, p.y) && is(p.prev, p, p.next) >= 0 || (p = p.prevZ, m !== e.prev && m !== e.next && ns(i.x, i.y, a.x, a.y, o.x, o.y, m.x, m.y) && is(m.prev, m, m.next) >= 0)) return !1;
		m = m.nextZ;
	}
	for (; p && p.z >= d;) {
		if (p !== e.prev && p !== e.next && ns(i.x, i.y, a.x, a.y, o.x, o.y, p.x, p.y) && is(p.prev, p, p.next) >= 0) return !1;
		p = p.prevZ;
	}
	for (; m && m.z <= f;) {
		if (m !== e.prev && m !== e.next && ns(i.x, i.y, a.x, a.y, o.x, o.y, m.x, m.y) && is(m.prev, m, m.next) >= 0) return !1;
		m = m.nextZ;
	}
	return !0;
}
function Go(e, t, n) {
	let r = e;
	do {
		let i = r.prev, a = r.next.next;
		!as(i, a) && os(i, r, r.next, a) && us(i, a) && us(a, i) && (t.push(i.i / n), t.push(r.i / n), t.push(a.i / n), ms(r), ms(r.next), r = e = a), r = r.next;
	} while (r !== e);
	return Vo(r);
}
function Ko(e, t, n, r, i, a) {
	let o = e;
	do {
		let e = o.next.next;
		for (; e !== o.prev;) {
			if (o.i !== e.i && rs(o, e)) {
				let s = fs(o, e);
				o = Vo(o, o.next), s = Vo(s, s.next), Ho(o, t, n, r, i, a), Ho(s, t, n, r, i, a);
				return;
			}
			e = e.next;
		}
		o = o.next;
	} while (o !== e);
}
function qo(e, t, n, r) {
	let i = [], a, o, s, c, l;
	for (a = 0, o = t.length; a < o; a++) s = t[a] * r, c = a < o - 1 ? t[a + 1] * r : e.length, l = Bo(e, s, c, r, !1), l === l.next && (l.steiner = !0), i.push(ts(l));
	for (i.sort(Jo), a = 0; a < i.length; a++) Yo(i[a], n), n = Vo(n, n.next);
	return n;
}
function Jo(e, t) {
	return e.x - t.x;
}
function Yo(e, t) {
	if (t = Xo(e, t)) {
		let n = fs(t, e);
		Vo(t, t.next), Vo(n, n.next);
	}
}
function Xo(e, t) {
	let n = t, r = e.x, i = e.y, a = -1e400, o;
	do {
		if (i <= n.y && i >= n.next.y && n.next.y !== n.y) {
			let e = n.x + (i - n.y) * (n.next.x - n.x) / (n.next.y - n.y);
			if (e <= r && e > a) {
				if (a = e, e === r) {
					if (i === n.y) return n;
					if (i === n.next.y) return n.next;
				}
				o = n.x < n.next.x ? n : n.next;
			}
		}
		n = n.next;
	} while (n !== t);
	if (!o) return null;
	if (r === a) return o;
	let s = o, c = o.x, l = o.y, u = 1e400, d;
	n = o;
	do
		r >= n.x && n.x >= c && r !== n.x && ns(i < l ? r : a, i, c, l, i < l ? a : r, i, n.x, n.y) && (d = Math.abs(i - n.y) / (r - n.x), us(n, e) && (d < u || d === u && (n.x > o.x || n.x === o.x && Zo(o, n))) && (o = n, u = d)), n = n.next;
	while (n !== s);
	return o;
}
function Zo(e, t) {
	return is(e.prev, e, t.prev) < 0 && is(t.next, e, e.next) < 0;
}
function Qo(e, t, n, r) {
	let i = e;
	do
		i.z === null && (i.z = es(i.x, i.y, t, n, r)), i.prevZ = i.prev, i.nextZ = i.next, i = i.next;
	while (i !== e);
	i.prevZ.nextZ = null, i.prevZ = null, $o(i);
}
function $o(e) {
	let t, n, r, i, a, o, s, c, l = 1;
	do {
		for (n = e, e = null, a = null, o = 0; n;) {
			for (o++, r = n, s = 0, t = 0; t < l && (s++, r = r.nextZ, r); t++);
			for (c = l; s > 0 || c > 0 && r;) s !== 0 && (c === 0 || !r || n.z <= r.z) ? (i = n, n = n.nextZ, s--) : (i = r, r = r.nextZ, c--), a ? a.nextZ = i : e = i, i.prevZ = a, a = i;
			n = r;
		}
		a.nextZ = null, l *= 2;
	} while (o > 1);
	return e;
}
function es(e, t, n, r, i) {
	return e = 32767 * (e - n) * i, t = 32767 * (t - r) * i, e = (e | e << 8) & 0xff00ff, e = (e | e << 4) & 0xf0f0f0f, e = (e | e << 2) & 858993459, e = (e | e << 1) & 0x55555555, t = (t | t << 8) & 0xff00ff, t = (t | t << 4) & 0xf0f0f0f, t = (t | t << 2) & 858993459, t = (t | t << 1) & 0x55555555, e | t << 1;
}
function ts(e) {
	let t = e, n = e;
	do
		(t.x < n.x || t.x === n.x && t.y < n.y) && (n = t), t = t.next;
	while (t !== e);
	return n;
}
function ns(e, t, n, r, i, a, o, s) {
	return (i - o) * (t - s) - (e - o) * (a - s) >= 0 && (e - o) * (r - s) - (n - o) * (t - s) >= 0 && (n - o) * (a - s) - (i - o) * (r - s) >= 0;
}
function rs(e, t) {
	return e.next.i !== t.i && e.prev.i !== t.i && !ls(e, t) && (us(e, t) && us(t, e) && ds(e, t) && (is(e.prev, e, t.prev) || is(e, t.prev, t)) || as(e, t) && is(e.prev, e, e.next) > 0 && is(t.prev, t, t.next) > 0);
}
function is(e, t, n) {
	return (t.y - e.y) * (n.x - t.x) - (t.x - e.x) * (n.y - t.y);
}
function as(e, t) {
	return e.x === t.x && e.y === t.y;
}
function os(e, t, n, r) {
	let i = cs(is(e, t, n)), a = cs(is(e, t, r)), o = cs(is(n, r, e)), s = cs(is(n, r, t));
	return !!(i !== a && o !== s || i === 0 && ss(e, n, t) || a === 0 && ss(e, r, t) || o === 0 && ss(n, e, r) || s === 0 && ss(n, t, r));
}
function ss(e, t, n) {
	return t.x <= Math.max(e.x, n.x) && t.x >= Math.min(e.x, n.x) && t.y <= Math.max(e.y, n.y) && t.y >= Math.min(e.y, n.y);
}
function cs(e) {
	return e > 0 ? 1 : e < 0 ? -1 : 0;
}
function ls(e, t) {
	let n = e;
	do {
		if (n.i !== e.i && n.next.i !== e.i && n.i !== t.i && n.next.i !== t.i && os(n, n.next, e, t)) return !0;
		n = n.next;
	} while (n !== e);
	return !1;
}
function us(e, t) {
	return is(e.prev, e, e.next) < 0 ? is(e, t, e.next) >= 0 && is(e, e.prev, t) >= 0 : is(e, t, e.prev) < 0 || is(e, e.next, t) < 0;
}
function ds(e, t) {
	let n = e, r = !1, i = (e.x + t.x) / 2, a = (e.y + t.y) / 2;
	do
		n.y > a != n.next.y > a && n.next.y !== n.y && i < (n.next.x - n.x) * (a - n.y) / (n.next.y - n.y) + n.x && (r = !r), n = n.next;
	while (n !== e);
	return r;
}
function fs(e, t) {
	let n = new hs(e.i, e.x, e.y), r = new hs(t.i, t.x, t.y), i = e.next, a = t.prev;
	return e.next = t, t.prev = e, n.next = i, i.prev = n, r.next = n, n.prev = r, a.next = r, r.prev = a, r;
}
function ps(e, t, n, r) {
	let i = new hs(e, t, n);
	return r ? (i.next = r.next, i.prev = r, r.next.prev = i, r.next = i) : (i.prev = i, i.next = i), i;
}
function ms(e) {
	e.next.prev = e.prev, e.prev.next = e.next, e.prevZ && (e.prevZ.nextZ = e.nextZ), e.nextZ && (e.nextZ.prevZ = e.prevZ);
}
function hs(e, t, n) {
	this.i = e, this.x = t, this.y = n, this.prev = null, this.next = null, this.z = null, this.prevZ = null, this.nextZ = null, this.steiner = !1;
}
function gs(e, t, n, r) {
	let i = 0;
	for (let a = t, o = n - r; a < n; a += r) i += (e[o] - e[a]) * (e[a + 1] + e[o + 1]), o = a;
	return i;
}
var _s = class e {
	static area(e) {
		let t = e.length, n = 0;
		for (let r = t - 1, i = 0; i < t; r = i++) n += e[r].x * e[i].y - e[i].x * e[r].y;
		return n * .5;
	}
	static isClockWise(t) {
		return e.area(t) < 0;
	}
	static triangulateShape(e, t) {
		let n = [], r = [], i = [];
		vs(e), ys(n, e);
		let a = e.length;
		t.forEach(vs);
		for (let e = 0; e < t.length; e++) r.push(a), a += t[e].length, ys(n, t[e]);
		let o = zo.triangulate(n, r);
		for (let e = 0; e < o.length; e += 3) i.push(o.slice(e, e + 3));
		return i;
	}
};
function vs(e) {
	let t = e.length;
	t > 2 && e[t - 1].equals(e[0]) && e.pop();
}
function ys(e, t) {
	for (let n = 0; n < t.length; n++) e.push(t[n].x), e.push(t[n].y);
}
var bs = class extends K {
	constructor(e, t) {
		super(), this.type = "ExtrudeGeometry", this.parameters = {
			shapes: e,
			options: t
		}, e = Array.isArray(e) ? e : [e];
		let n = this, r = [], i = [];
		for (let t = 0, n = e.length; t < n; t++) a(e[t]);
		this.setAttribute("position", new G(r, 3)), this.setAttribute("uv", new G(i, 2)), this.computeVertexNormals();
		function a(e) {
			let a = [], o = t.curveSegments === void 0 ? 12 : t.curveSegments, s = t.steps === void 0 ? 1 : t.steps, c = t.depth === void 0 ? 100 : t.depth, l = t.bevelEnabled === void 0 || t.bevelEnabled, u = t.bevelThickness === void 0 ? 6 : t.bevelThickness, d = t.bevelSize === void 0 ? u - 2 : t.bevelSize, f = t.bevelOffset === void 0 ? 0 : t.bevelOffset, p = t.bevelSegments === void 0 ? 3 : t.bevelSegments, m = t.extrudePath, h = t.UVGenerator === void 0 ? xs : t.UVGenerator;
			t.amount !== void 0 && (console.warn("THREE.ExtrudeBufferGeometry: amount has been renamed to depth."), c = t.amount);
			let g, _ = !1, v, y, b, x;
			m && (g = m.getSpacedPoints(s), _ = !0, l = !1, v = m.computeFrenetFrames(s, !1), y = new B(), b = new B(), x = new B()), l || (p = 0, u = 0, d = 0, f = 0);
			let S = e.extractPoints(o), C = S.shape, w = S.holes;
			if (!_s.isClockWise(C)) {
				C = C.reverse();
				for (let e = 0, t = w.length; e < t; e++) {
					let t = w[e];
					_s.isClockWise(t) && (w[e] = t.reverse());
				}
			}
			let T = _s.triangulateShape(C, w), E = C;
			for (let e = 0, t = w.length; e < t; e++) {
				let t = w[e];
				C = C.concat(t);
			}
			function D(e, t, n) {
				return t || console.error("THREE.ExtrudeGeometry: vec does not exist"), t.clone().multiplyScalar(n).add(e);
			}
			let ee = C.length, te = T.length;
			function ne(e, t, n) {
				let r, i, a, o = e.x - t.x, s = e.y - t.y, c = n.x - e.x, l = n.y - e.y, u = o * o + s * s, d = o * l - s * c;
				if (Math.abs(d) > 2 ** -52) {
					let d = Math.sqrt(u), f = Math.sqrt(c * c + l * l), p = t.x - s / d, m = t.y + o / d, h = n.x - l / f, g = n.y + c / f, _ = ((h - p) * l - (g - m) * c) / (o * l - s * c);
					r = p + o * _ - e.x, i = m + s * _ - e.y;
					let v = r * r + i * i;
					if (v <= 2) return new R(r, i);
					a = Math.sqrt(v / 2);
				} else {
					let e = !1;
					o > 2 ** -52 ? c > 2 ** -52 && (e = !0) : o < -(2 ** -52) ? c < -(2 ** -52) && (e = !0) : Math.sign(s) === Math.sign(l) && (e = !0), e ? (r = -s, i = o, a = Math.sqrt(u)) : (r = o, i = s, a = Math.sqrt(u / 2));
				}
				return new R(r / a, i / a);
			}
			let re = [];
			for (let e = 0, t = E.length, n = t - 1, r = e + 1; e < t; e++, n++, r++) n === t && (n = 0), r === t && (r = 0), re[e] = ne(E[e], E[n], E[r]);
			let O = [], k, A = re.concat();
			for (let e = 0, t = w.length; e < t; e++) {
				let t = w[e];
				k = [];
				for (let e = 0, n = t.length, r = n - 1, i = e + 1; e < n; e++, r++, i++) r === n && (r = 0), i === n && (i = 0), k[e] = ne(t[e], t[r], t[i]);
				O.push(k), A = A.concat(k);
			}
			for (let e = 0; e < p; e++) {
				let t = e / p, n = u * Math.cos(t * Math.PI / 2), r = d * Math.sin(t * Math.PI / 2) + f;
				for (let e = 0, t = E.length; e < t; e++) {
					let t = D(E[e], re[e], r);
					M(t.x, t.y, -n);
				}
				for (let e = 0, t = w.length; e < t; e++) {
					let t = w[e];
					k = O[e];
					for (let e = 0, i = t.length; e < i; e++) {
						let i = D(t[e], k[e], r);
						M(i.x, i.y, -n);
					}
				}
			}
			let ie = d + f;
			for (let e = 0; e < ee; e++) {
				let t = l ? D(C[e], A[e], ie) : C[e];
				_ ? (b.copy(v.normals[0]).multiplyScalar(t.x), y.copy(v.binormals[0]).multiplyScalar(t.y), x.copy(g[0]).add(b).add(y), M(x.x, x.y, x.z)) : M(t.x, t.y, 0);
			}
			for (let e = 1; e <= s; e++) for (let t = 0; t < ee; t++) {
				let n = l ? D(C[t], A[t], ie) : C[t];
				_ ? (b.copy(v.normals[e]).multiplyScalar(n.x), y.copy(v.binormals[e]).multiplyScalar(n.y), x.copy(g[e]).add(b).add(y), M(x.x, x.y, x.z)) : M(n.x, n.y, c / s * e);
			}
			for (let e = p - 1; e >= 0; e--) {
				let t = e / p, n = u * Math.cos(t * Math.PI / 2), r = d * Math.sin(t * Math.PI / 2) + f;
				for (let e = 0, t = E.length; e < t; e++) {
					let t = D(E[e], re[e], r);
					M(t.x, t.y, c + n);
				}
				for (let e = 0, t = w.length; e < t; e++) {
					let t = w[e];
					k = O[e];
					for (let e = 0, i = t.length; e < i; e++) {
						let i = D(t[e], k[e], r);
						_ ? M(i.x, i.y + g[s - 1].y, g[s - 1].x + n) : M(i.x, i.y, c + n);
					}
				}
			}
			ae(), oe();
			function ae() {
				let e = r.length / 3;
				if (l) {
					let e = 0, t = ee * e;
					for (let e = 0; e < te; e++) {
						let n = T[e];
						se(n[2] + t, n[1] + t, n[0] + t);
					}
					e = s + p * 2, t = ee * e;
					for (let e = 0; e < te; e++) {
						let n = T[e];
						se(n[0] + t, n[1] + t, n[2] + t);
					}
				} else {
					for (let e = 0; e < te; e++) {
						let t = T[e];
						se(t[2], t[1], t[0]);
					}
					for (let e = 0; e < te; e++) {
						let t = T[e];
						se(t[0] + ee * s, t[1] + ee * s, t[2] + ee * s);
					}
				}
				n.addGroup(e, r.length / 3 - e, 0);
			}
			function oe() {
				let e = r.length / 3, t = 0;
				j(E, t), t += E.length;
				for (let e = 0, n = w.length; e < n; e++) {
					let n = w[e];
					j(n, t), t += n.length;
				}
				n.addGroup(e, r.length / 3 - e, 1);
			}
			function j(e, t) {
				let n = e.length;
				for (; --n >= 0;) {
					let r = n, i = n - 1;
					i < 0 && (i = e.length - 1);
					for (let e = 0, n = s + p * 2; e < n; e++) {
						let n = ee * e, a = ee * (e + 1);
						ce(t + r + n, t + i + n, t + i + a, t + r + a);
					}
				}
			}
			function M(e, t, n) {
				a.push(e), a.push(t), a.push(n);
			}
			function se(e, t, i) {
				N(e), N(t), N(i);
				let a = r.length / 3, o = h.generateTopUV(n, r, a - 3, a - 2, a - 1);
				le(o[0]), le(o[1]), le(o[2]);
			}
			function ce(e, t, i, a) {
				N(e), N(t), N(a), N(t), N(i), N(a);
				let o = r.length / 3, s = h.generateSideWallUV(n, r, o - 6, o - 3, o - 2, o - 1);
				le(s[0]), le(s[1]), le(s[3]), le(s[1]), le(s[2]), le(s[3]);
			}
			function N(e) {
				r.push(a[e * 3 + 0]), r.push(a[e * 3 + 1]), r.push(a[e * 3 + 2]);
			}
			function le(e) {
				i.push(e.x), i.push(e.y);
			}
		}
	}
	toJSON() {
		let e = K.prototype.toJSON.call(this);
		return Ss(this.parameters.shapes, this.parameters.options, e);
	}
}, xs = {
	generateTopUV: function(e, t, n, r, i) {
		let a = t[n * 3], o = t[n * 3 + 1], s = t[r * 3], c = t[r * 3 + 1], l = t[i * 3], u = t[i * 3 + 1];
		return [
			new R(a, o),
			new R(s, c),
			new R(l, u)
		];
	},
	generateSideWallUV: function(e, t, n, r, i, a) {
		let o = t[n * 3], s = t[n * 3 + 1], c = t[n * 3 + 2], l = t[r * 3], u = t[r * 3 + 1], d = t[r * 3 + 2], f = t[i * 3], p = t[i * 3 + 1], m = t[i * 3 + 2], h = t[a * 3], g = t[a * 3 + 1], _ = t[a * 3 + 2];
		return Math.abs(s - u) < .01 ? [
			new R(o, 1 - c),
			new R(l, 1 - d),
			new R(f, 1 - m),
			new R(h, 1 - _)
		] : [
			new R(s, 1 - c),
			new R(u, 1 - d),
			new R(p, 1 - m),
			new R(g, 1 - _)
		];
	}
};
function Ss(e, t, n) {
	if (n.shapes = [], Array.isArray(e)) for (let t = 0, r = e.length; t < r; t++) {
		let r = e[t];
		n.shapes.push(r.uuid);
	}
	else n.shapes.push(e.uuid);
	return t.extrudePath !== void 0 && (n.options.extrudePath = t.extrudePath.toJSON()), n;
}
var Cs = class extends K {
	constructor(e, t = 12) {
		super(), this.type = "ShapeGeometry", this.parameters = {
			shapes: e,
			curveSegments: t
		};
		let n = [], r = [], i = [], a = [], o = 0, s = 0;
		if (Array.isArray(e) === !1) c(e);
		else for (let t = 0; t < e.length; t++) c(e[t]), this.addGroup(o, s, t), o += s, s = 0;
		this.setIndex(n), this.setAttribute("position", new G(r, 3)), this.setAttribute("normal", new G(i, 3)), this.setAttribute("uv", new G(a, 2));
		function c(e) {
			let o = r.length / 3, c = e.extractPoints(t), l = c.shape, u = c.holes;
			_s.isClockWise(l) === !1 && (l = l.reverse());
			for (let e = 0, t = u.length; e < t; e++) {
				let t = u[e];
				_s.isClockWise(t) === !0 && (u[e] = t.reverse());
			}
			let d = _s.triangulateShape(l, u);
			for (let e = 0, t = u.length; e < t; e++) {
				let t = u[e];
				l = l.concat(t);
			}
			for (let e = 0, t = l.length; e < t; e++) {
				let t = l[e];
				r.push(t.x, t.y, 0), i.push(0, 0, 1), a.push(t.x, t.y);
			}
			for (let e = 0, t = d.length; e < t; e++) {
				let t = d[e], r = t[0] + o, i = t[1] + o, a = t[2] + o;
				n.push(r, i, a), s += 3;
			}
		}
	}
	toJSON() {
		let e = K.prototype.toJSON.call(this);
		return ws(this.parameters.shapes, e);
	}
};
function ws(e, t) {
	if (t.shapes = [], Array.isArray(e)) for (let n = 0, r = e.length; n < r; n++) {
		let r = e[n];
		t.shapes.push(r.uuid);
	}
	else t.shapes.push(e.uuid);
	return t;
}
var Ts = class extends K {
	constructor(e = 1, t = 8, n = 6, r = 0, i = Math.PI * 2, a = 0, o = Math.PI) {
		super(), this.type = "SphereGeometry", this.parameters = {
			radius: e,
			widthSegments: t,
			heightSegments: n,
			phiStart: r,
			phiLength: i,
			thetaStart: a,
			thetaLength: o
		}, t = Math.max(3, Math.floor(t)), n = Math.max(2, Math.floor(n));
		let s = Math.min(a + o, Math.PI), c = 0, l = [], u = new B(), d = new B(), f = [], p = [], m = [], h = [];
		for (let f = 0; f <= n; f++) {
			let g = [], _ = f / n, v = 0;
			f == 0 && a == 0 ? v = .5 / t : f == n && s == Math.PI && (v = -.5 / t);
			for (let n = 0; n <= t; n++) {
				let s = n / t;
				u.x = -e * Math.cos(r + s * i) * Math.sin(a + _ * o), u.y = e * Math.cos(a + _ * o), u.z = e * Math.sin(r + s * i) * Math.sin(a + _ * o), p.push(u.x, u.y, u.z), d.copy(u).normalize(), m.push(d.x, d.y, d.z), h.push(s + v, 1 - _), g.push(c++);
			}
			l.push(g);
		}
		for (let e = 0; e < n; e++) for (let r = 0; r < t; r++) {
			let t = l[e][r + 1], i = l[e][r], o = l[e + 1][r], c = l[e + 1][r + 1];
			(e !== 0 || a > 0) && f.push(t, i, c), (e !== n - 1 || s < Math.PI) && f.push(i, o, c);
		}
		this.setIndex(f), this.setAttribute("position", new G(p, 3)), this.setAttribute("normal", new G(m, 3)), this.setAttribute("uv", new G(h, 2));
	}
}, Es = class extends nn {
	constructor(e) {
		super(), this.type = "ShadowMaterial", this.color = new W(0), this.transparent = !0, this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.color.copy(e.color), this;
	}
};
Es.prototype.isShadowMaterial = !0;
var Ds = class extends Zn {
	constructor(e) {
		super(e), this.type = "RawShaderMaterial";
	}
};
Ds.prototype.isRawShaderMaterial = !0;
var Os = class extends nn {
	constructor(e) {
		super(), this.defines = { STANDARD: "" }, this.type = "MeshStandardMaterial", this.color = new W(0xffffff), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new W(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new R(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapIntensity = 1, this.refractionRatio = .98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.skinning = !1, this.morphTargets = !1, this.morphNormals = !1, this.flatShading = !1, this.vertexTangents = !1, this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.defines = { STANDARD: "" }, this.color.copy(e.color), this.roughness = e.roughness, this.metalness = e.metalness, this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.roughnessMap = e.roughnessMap, this.metalnessMap = e.metalnessMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapIntensity = e.envMapIntensity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.skinning = e.skinning, this.morphTargets = e.morphTargets, this.morphNormals = e.morphNormals, this.flatShading = e.flatShading, this.vertexTangents = e.vertexTangents, this;
	}
};
Os.prototype.isMeshStandardMaterial = !0;
var ks = class extends Os {
	constructor(e) {
		super(), this.defines = {
			STANDARD: "",
			PHYSICAL: ""
		}, this.type = "MeshPhysicalMaterial", this.clearcoat = 0, this.clearcoatMap = null, this.clearcoatRoughness = 0, this.clearcoatRoughnessMap = null, this.clearcoatNormalScale = new R(1, 1), this.clearcoatNormalMap = null, this.reflectivity = .5, Object.defineProperty(this, "ior", {
			get: function() {
				return (1 + .4 * this.reflectivity) / (1 - .4 * this.reflectivity);
			},
			set: function(e) {
				this.reflectivity = Ee(2.5 * (e - 1) / (e + 1), 0, 1);
			}
		}), this.sheen = null, this.transmission = 0, this.transmissionMap = null, this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.defines = {
			STANDARD: "",
			PHYSICAL: ""
		}, this.clearcoat = e.clearcoat, this.clearcoatMap = e.clearcoatMap, this.clearcoatRoughness = e.clearcoatRoughness, this.clearcoatRoughnessMap = e.clearcoatRoughnessMap, this.clearcoatNormalMap = e.clearcoatNormalMap, this.clearcoatNormalScale.copy(e.clearcoatNormalScale), this.reflectivity = e.reflectivity, this.sheen = e.sheen ? (this.sheen || new W()).copy(e.sheen) : null, this.transmission = e.transmission, this.transmissionMap = e.transmissionMap, this;
	}
};
ks.prototype.isMeshPhysicalMaterial = !0;
var As = class extends nn {
	constructor(e) {
		super(), this.type = "MeshPhongMaterial", this.color = new W(0xffffff), this.specular = new W(1118481), this.shininess = 30, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new W(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new R(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.combine = 0, this.reflectivity = 1, this.refractionRatio = .98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.skinning = !1, this.morphTargets = !1, this.morphNormals = !1, this.flatShading = !1, this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.color.copy(e.color), this.specular.copy(e.specular), this.shininess = e.shininess, this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.skinning = e.skinning, this.morphTargets = e.morphTargets, this.morphNormals = e.morphNormals, this.flatShading = e.flatShading, this;
	}
};
As.prototype.isMeshPhongMaterial = !0;
var js = class extends nn {
	constructor(e) {
		super(), this.defines = { TOON: "" }, this.type = "MeshToonMaterial", this.color = new W(0xffffff), this.map = null, this.gradientMap = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new W(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new R(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.alphaMap = null, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.skinning = !1, this.morphTargets = !1, this.morphNormals = !1, this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.color.copy(e.color), this.map = e.map, this.gradientMap = e.gradientMap, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.alphaMap = e.alphaMap, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.skinning = e.skinning, this.morphTargets = e.morphTargets, this.morphNormals = e.morphNormals, this;
	}
};
js.prototype.isMeshToonMaterial = !0;
var Ms = class extends nn {
	constructor(e) {
		super(), this.type = "MeshNormalMaterial", this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new R(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.skinning = !1, this.morphTargets = !1, this.morphNormals = !1, this.flatShading = !1, this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.skinning = e.skinning, this.morphTargets = e.morphTargets, this.morphNormals = e.morphNormals, this.flatShading = e.flatShading, this;
	}
};
Ms.prototype.isMeshNormalMaterial = !0;
var Ns = class extends nn {
	constructor(e) {
		super(), this.type = "MeshLambertMaterial", this.color = new W(0xffffff), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new W(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.combine = 0, this.reflectivity = 1, this.refractionRatio = .98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.skinning = !1, this.morphTargets = !1, this.morphNormals = !1, this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.skinning = e.skinning, this.morphTargets = e.morphTargets, this.morphNormals = e.morphNormals, this;
	}
};
Ns.prototype.isMeshLambertMaterial = !0;
var Ps = class extends nn {
	constructor(e) {
		super(), this.defines = { MATCAP: "" }, this.type = "MeshMatcapMaterial", this.color = new W(0xffffff), this.matcap = null, this.map = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = 0, this.normalScale = new R(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.alphaMap = null, this.skinning = !1, this.morphTargets = !1, this.morphNormals = !1, this.flatShading = !1, this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.defines = { MATCAP: "" }, this.color.copy(e.color), this.matcap = e.matcap, this.map = e.map, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.alphaMap = e.alphaMap, this.skinning = e.skinning, this.morphTargets = e.morphTargets, this.morphNormals = e.morphNormals, this.flatShading = e.flatShading, this;
	}
};
Ps.prototype.isMeshMatcapMaterial = !0;
var Fs = class extends _o {
	constructor(e) {
		super(), this.type = "LineDashedMaterial", this.scale = 1, this.dashSize = 3, this.gapSize = 1, this.setValues(e);
	}
	copy(e) {
		return super.copy(e), this.scale = e.scale, this.dashSize = e.dashSize, this.gapSize = e.gapSize, this;
	}
};
Fs.prototype.isLineDashedMaterial = !0;
var Is = {
	arraySlice: function(e, t, n) {
		return Is.isTypedArray(e) ? new e.constructor(e.subarray(t, n === void 0 ? e.length : n)) : e.slice(t, n);
	},
	convertArray: function(e, t, n) {
		return !e || !n && e.constructor === t ? e : typeof t.BYTES_PER_ELEMENT == "number" ? new t(e) : Array.prototype.slice.call(e);
	},
	isTypedArray: function(e) {
		return ArrayBuffer.isView(e) && !(e instanceof DataView);
	},
	getKeyframeOrder: function(e) {
		function t(t, n) {
			return e[t] - e[n];
		}
		let n = e.length, r = Array(n);
		for (let e = 0; e !== n; ++e) r[e] = e;
		return r.sort(t), r;
	},
	sortedArray: function(e, t, n) {
		let r = e.length, i = new e.constructor(r);
		for (let a = 0, o = 0; o !== r; ++a) {
			let r = n[a] * t;
			for (let n = 0; n !== t; ++n) i[o++] = e[r + n];
		}
		return i;
	},
	flattenJSON: function(e, t, n, r) {
		let i = 1, a = e[0];
		for (; a !== void 0 && a[r] === void 0;) a = e[i++];
		if (a === void 0) return;
		let o = a[r];
		if (o !== void 0) {
			if (Array.isArray(o)) do
				o = a[r], o !== void 0 && (t.push(a.time), n.push.apply(n, o)), a = e[i++];
			while (a !== void 0);
			else if (o.toArray !== void 0) do
				o = a[r], o !== void 0 && (t.push(a.time), o.toArray(n, n.length)), a = e[i++];
			while (a !== void 0);
			else do
				o = a[r], o !== void 0 && (t.push(a.time), n.push(o)), a = e[i++];
			while (a !== void 0);
		}
	},
	subclip: function(e, t, n, r, i = 30) {
		let a = e.clone();
		a.name = t;
		let o = [];
		for (let e = 0; e < a.tracks.length; ++e) {
			let t = a.tracks[e], s = t.getValueSize(), c = [], l = [];
			for (let e = 0; e < t.times.length; ++e) {
				let a = t.times[e] * i;
				if (!(a < n || a >= r)) {
					c.push(t.times[e]);
					for (let n = 0; n < s; ++n) l.push(t.values[e * s + n]);
				}
			}
			c.length !== 0 && (t.times = Is.convertArray(c, t.times.constructor), t.values = Is.convertArray(l, t.values.constructor), o.push(t));
		}
		a.tracks = o;
		let s = 1e400;
		for (let e = 0; e < a.tracks.length; ++e) s > a.tracks[e].times[0] && (s = a.tracks[e].times[0]);
		for (let e = 0; e < a.tracks.length; ++e) a.tracks[e].shift(-1 * s);
		return a.resetDuration(), a;
	},
	makeClipAdditive: function(e, t = 0, n = e, r = 30) {
		r <= 0 && (r = 30);
		let i = n.tracks.length, a = t / r;
		for (let t = 0; t < i; ++t) {
			let r = n.tracks[t], i = r.ValueTypeName;
			if (i === "bool" || i === "string") continue;
			let o = e.tracks.find(function(e) {
				return e.name === r.name && e.ValueTypeName === i;
			});
			if (o === void 0) continue;
			let s = 0, c = r.getValueSize();
			r.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline && (s = c / 3);
			let l = 0, u = o.getValueSize();
			o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline && (l = u / 3);
			let d = r.times.length - 1, f;
			if (a <= r.times[0]) {
				let e = s, t = c - s;
				f = Is.arraySlice(r.values, e, t);
			} else if (a >= r.times[d]) {
				let e = d * c + s, t = e + c - s;
				f = Is.arraySlice(r.values, e, t);
			} else {
				let e = r.createInterpolant(), t = s, n = c - s;
				e.evaluate(a), f = Is.arraySlice(e.resultBuffer, t, n);
			}
			i === "quaternion" && new Be().fromArray(f).normalize().conjugate().toArray(f);
			let p = o.times.length;
			for (let e = 0; e < p; ++e) {
				let t = e * u + l;
				if (i === "quaternion") Be.multiplyQuaternionsFlat(o.values, t, f, 0, o.values, t);
				else {
					let e = u - l * 2;
					for (let n = 0; n < e; ++n) o.values[t + n] -= f[n];
				}
			}
		}
		return e.blendMode = F, e;
	}
}, Ls = class {
	constructor(e, t, n, r) {
		this.parameterPositions = e, this._cachedIndex = 0, this.resultBuffer = r === void 0 ? new t.constructor(n) : r, this.sampleValues = t, this.valueSize = n, this.settings = null, this.DefaultSettings_ = {};
	}
	evaluate(e) {
		let t = this.parameterPositions, n = this._cachedIndex, r = t[n], i = t[n - 1];
		e: {
			t: {
				let a;
				n: {
					r: if (!(e < r)) {
						for (let a = n + 2;;) {
							if (r === void 0) {
								if (e < i) break r;
								return n = t.length, this._cachedIndex = n, this.afterEnd_(n - 1, e, i);
							}
							if (n === a) break;
							if (i = r, r = t[++n], e < r) break t;
						}
						a = t.length;
						break n;
					}
					if (!(e >= i)) {
						let o = t[1];
						e < o && (n = 2, i = o);
						for (let a = n - 2;;) {
							if (i === void 0) return this._cachedIndex = 0, this.beforeStart_(0, e, r);
							if (n === a) break;
							if (r = i, i = t[--n - 1], e >= i) break t;
						}
						a = n, n = 0;
						break n;
					}
					break e;
				}
				for (; n < a;) {
					let r = n + a >>> 1;
					e < t[r] ? a = r : n = r + 1;
				}
				if (r = t[n], i = t[n - 1], i === void 0) return this._cachedIndex = 0, this.beforeStart_(0, e, r);
				if (r === void 0) return n = t.length, this._cachedIndex = n, this.afterEnd_(n - 1, i, e);
			}
			this._cachedIndex = n, this.intervalChanged_(n, i, r);
		}
		return this.interpolate_(n, i, e, r);
	}
	getSettings_() {
		return this.settings || this.DefaultSettings_;
	}
	copySampleValue_(e) {
		let t = this.resultBuffer, n = this.sampleValues, r = this.valueSize, i = e * r;
		for (let e = 0; e !== r; ++e) t[e] = n[i + e];
		return t;
	}
	interpolate_() {
		throw Error("call to abstract method");
	}
	intervalChanged_() {}
};
Ls.prototype.beforeStart_ = Ls.prototype.copySampleValue_, Ls.prototype.afterEnd_ = Ls.prototype.copySampleValue_;
var Rs = class extends Ls {
	constructor(e, t, n, r) {
		super(e, t, n, r), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = {
			endingStart: ce,
			endingEnd: ce
		};
	}
	intervalChanged_(e, t, n) {
		let r = this.parameterPositions, i = e - 2, a = e + 1, o = r[i], s = r[a];
		if (o === void 0) switch (this.getSettings_().endingStart) {
			case N:
				i = e, o = 2 * t - n;
				break;
			case le:
				i = r.length - 2, o = t + r[i] - r[i + 1];
				break;
			default: i = e, o = n;
		}
		if (s === void 0) switch (this.getSettings_().endingEnd) {
			case N:
				a = e, s = 2 * n - t;
				break;
			case le:
				a = 1, s = n + r[1] - r[0];
				break;
			default: a = e - 1, s = t;
		}
		let c = (n - t) * .5, l = this.valueSize;
		this._weightPrev = c / (t - o), this._weightNext = c / (s - n), this._offsetPrev = i * l, this._offsetNext = a * l;
	}
	interpolate_(e, t, n, r) {
		let i = this.resultBuffer, a = this.sampleValues, o = this.valueSize, s = e * o, c = s - o, l = this._offsetPrev, u = this._offsetNext, d = this._weightPrev, f = this._weightNext, p = (n - t) / (r - t), m = p * p, h = m * p, g = -d * h + 2 * d * m - d * p, _ = (1 + d) * h + (-1.5 - 2 * d) * m + (-.5 + d) * p + 1, v = (-1 - f) * h + (1.5 + f) * m + .5 * p, y = f * h - f * m;
		for (let e = 0; e !== o; ++e) i[e] = g * a[l + e] + _ * a[c + e] + v * a[s + e] + y * a[u + e];
		return i;
	}
}, zs = class extends Ls {
	constructor(e, t, n, r) {
		super(e, t, n, r);
	}
	interpolate_(e, t, n, r) {
		let i = this.resultBuffer, a = this.sampleValues, o = this.valueSize, s = e * o, c = s - o, l = (n - t) / (r - t), u = 1 - l;
		for (let e = 0; e !== o; ++e) i[e] = a[c + e] * u + a[s + e] * l;
		return i;
	}
}, Bs = class extends Ls {
	constructor(e, t, n, r) {
		super(e, t, n, r);
	}
	interpolate_(e) {
		return this.copySampleValue_(e - 1);
	}
}, Vs = class {
	constructor(e, t, n, r) {
		if (e === void 0) throw Error("THREE.KeyframeTrack: track name is undefined");
		if (t === void 0 || t.length === 0) throw Error("THREE.KeyframeTrack: no keyframes in track named " + e);
		this.name = e, this.times = Is.convertArray(t, this.TimeBufferType), this.values = Is.convertArray(n, this.ValueBufferType), this.setInterpolation(r || this.DefaultInterpolation);
	}
	static toJSON(e) {
		let t = e.constructor, n;
		if (t.toJSON !== this.toJSON) n = t.toJSON(e);
		else {
			n = {
				name: e.name,
				times: Is.convertArray(e.times, Array),
				values: Is.convertArray(e.values, Array)
			};
			let t = e.getInterpolation();
			t !== e.DefaultInterpolation && (n.interpolation = t);
		}
		return n.type = e.ValueTypeName, n;
	}
	InterpolantFactoryMethodDiscrete(e) {
		return new Bs(this.times, this.values, this.getValueSize(), e);
	}
	InterpolantFactoryMethodLinear(e) {
		return new zs(this.times, this.values, this.getValueSize(), e);
	}
	InterpolantFactoryMethodSmooth(e) {
		return new Rs(this.times, this.values, this.getValueSize(), e);
	}
	setInterpolation(e) {
		let t;
		switch (e) {
			case j:
				t = this.InterpolantFactoryMethodDiscrete;
				break;
			case M:
				t = this.InterpolantFactoryMethodLinear;
				break;
			case se: t = this.InterpolantFactoryMethodSmooth;
		}
		if (t === void 0) {
			let t = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
			if (this.createInterpolant === void 0) {
				if (e !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);
				else throw Error(t);
			}
			return console.warn("THREE.KeyframeTrack:", t), this;
		}
		return this.createInterpolant = t, this;
	}
	getInterpolation() {
		switch (this.createInterpolant) {
			case this.InterpolantFactoryMethodDiscrete: return j;
			case this.InterpolantFactoryMethodLinear: return M;
			case this.InterpolantFactoryMethodSmooth: return se;
		}
	}
	getValueSize() {
		return this.values.length / this.times.length;
	}
	shift(e) {
		if (e !== 0) {
			let t = this.times;
			for (let n = 0, r = t.length; n !== r; ++n) t[n] += e;
		}
		return this;
	}
	scale(e) {
		if (e !== 1) {
			let t = this.times;
			for (let n = 0, r = t.length; n !== r; ++n) t[n] *= e;
		}
		return this;
	}
	trim(e, t) {
		let n = this.times, r = n.length, i = 0, a = r - 1;
		for (; i !== r && n[i] < e;) ++i;
		for (; a !== -1 && n[a] > t;) --a;
		if (++a, i !== 0 || a !== r) {
			i >= a && (a = Math.max(a, 1), i = a - 1);
			let e = this.getValueSize();
			this.times = Is.arraySlice(n, i, a), this.values = Is.arraySlice(this.values, i * e, a * e);
		}
		return this;
	}
	validate() {
		let e = !0, t = this.getValueSize();
		t - Math.floor(t) !== 0 && (console.error("THREE.KeyframeTrack: Invalid value size in track.", this), e = !1);
		let n = this.times, r = this.values, i = n.length;
		i === 0 && (console.error("THREE.KeyframeTrack: Track is empty.", this), e = !1);
		let a = null;
		for (let t = 0; t !== i; t++) {
			let r = n[t];
			if (typeof r == "number" && isNaN(r)) {
				console.error("THREE.KeyframeTrack: Time is not a valid number.", this, t, r), e = !1;
				break;
			}
			if (a !== null && a > r) {
				console.error("THREE.KeyframeTrack: Out of order keys.", this, t, r, a), e = !1;
				break;
			}
			a = r;
		}
		if (r !== void 0 && Is.isTypedArray(r)) for (let t = 0, n = r.length; t !== n; ++t) {
			let n = r[t];
			if (isNaN(n)) {
				console.error("THREE.KeyframeTrack: Value is not a valid number.", this, t, n), e = !1;
				break;
			}
		}
		return e;
	}
	optimize() {
		let e = Is.arraySlice(this.times), t = Is.arraySlice(this.values), n = this.getValueSize(), r = this.getInterpolation() === se, i = e.length - 1, a = 1;
		for (let o = 1; o < i; ++o) {
			let i = !1, s = e[o];
			if (s !== e[o + 1] && (o !== 1 || s !== e[0])) {
				if (r) i = !0;
				else {
					let e = o * n, r = e - n, a = e + n;
					for (let o = 0; o !== n; ++o) {
						let n = t[e + o];
						if (n !== t[r + o] || n !== t[a + o]) {
							i = !0;
							break;
						}
					}
				}
			}
			if (i) {
				if (o !== a) {
					e[a] = e[o];
					let r = o * n, i = a * n;
					for (let e = 0; e !== n; ++e) t[i + e] = t[r + e];
				}
				++a;
			}
		}
		if (i > 0) {
			e[a] = e[i];
			for (let e = i * n, r = a * n, o = 0; o !== n; ++o) t[r + o] = t[e + o];
			++a;
		}
		return a === e.length ? (this.times = e, this.values = t) : (this.times = Is.arraySlice(e, 0, a), this.values = Is.arraySlice(t, 0, a * n)), this;
	}
	clone() {
		let e = Is.arraySlice(this.times, 0), t = Is.arraySlice(this.values, 0), n = new this.constructor(this.name, e, t);
		return n.createInterpolant = this.createInterpolant, n;
	}
};
Vs.prototype.TimeBufferType = Float32Array, Vs.prototype.ValueBufferType = Float32Array, Vs.prototype.DefaultInterpolation = M;
var Hs = class extends Vs {};
Hs.prototype.ValueTypeName = "bool", Hs.prototype.ValueBufferType = Array, Hs.prototype.DefaultInterpolation = j, Hs.prototype.InterpolantFactoryMethodLinear = void 0, Hs.prototype.InterpolantFactoryMethodSmooth = void 0;
var Us = class extends Vs {};
Us.prototype.ValueTypeName = "color";
var Ws = class extends Vs {};
Ws.prototype.ValueTypeName = "number";
var Gs = class extends Ls {
	constructor(e, t, n, r) {
		super(e, t, n, r);
	}
	interpolate_(e, t, n, r) {
		let i = this.resultBuffer, a = this.sampleValues, o = this.valueSize, s = (n - t) / (r - t), c = e * o;
		for (let e = c + o; c !== e; c += 4) Be.slerpFlat(i, 0, a, c - o, a, c, s);
		return i;
	}
}, Ks = class extends Vs {
	InterpolantFactoryMethodLinear(e) {
		return new Gs(this.times, this.values, this.getValueSize(), e);
	}
};
Ks.prototype.ValueTypeName = "quaternion", Ks.prototype.DefaultInterpolation = M, Ks.prototype.InterpolantFactoryMethodSmooth = void 0;
var qs = class extends Vs {};
qs.prototype.ValueTypeName = "string", qs.prototype.ValueBufferType = Array, qs.prototype.DefaultInterpolation = j, qs.prototype.InterpolantFactoryMethodLinear = void 0, qs.prototype.InterpolantFactoryMethodSmooth = void 0;
var Js = class extends Vs {};
Js.prototype.ValueTypeName = "vector";
var Ys = class {
	constructor(e, t = -1, n, r = P) {
		this.name = e, this.tracks = n, this.duration = t, this.blendMode = r, this.uuid = Te(), this.duration < 0 && this.resetDuration();
	}
	static parse(e) {
		let t = [], n = e.tracks, r = 1 / (e.fps || 1);
		for (let e = 0, i = n.length; e !== i; ++e) t.push(Zs(n[e]).scale(r));
		let i = new this(e.name, e.duration, t, e.blendMode);
		return i.uuid = e.uuid, i;
	}
	static toJSON(e) {
		let t = [], n = e.tracks, r = {
			name: e.name,
			duration: e.duration,
			tracks: t,
			uuid: e.uuid,
			blendMode: e.blendMode
		};
		for (let e = 0, r = n.length; e !== r; ++e) t.push(Vs.toJSON(n[e]));
		return r;
	}
	static CreateFromMorphTargetSequence(e, t, n, r) {
		let i = t.length, a = [];
		for (let e = 0; e < i; e++) {
			let o = [], s = [];
			o.push((e + i - 1) % i, e, (e + 1) % i), s.push(0, 1, 0);
			let c = Is.getKeyframeOrder(o);
			o = Is.sortedArray(o, 1, c), s = Is.sortedArray(s, 1, c), !r && o[0] === 0 && (o.push(i), s.push(s[0])), a.push(new Ws(".morphTargetInfluences[" + t[e].name + "]", o, s).scale(1 / n));
		}
		return new this(e, -1, a);
	}
	static findByName(e, t) {
		let n = e;
		if (!Array.isArray(e)) {
			let t = e;
			n = t.geometry && t.geometry.animations || t.animations;
		}
		for (let e = 0; e < n.length; e++) if (n[e].name === t) return n[e];
		return null;
	}
	static CreateClipsFromMorphTargetSequences(e, t, n) {
		let r = {}, i = /^([\w-]*?)([\d]+)$/;
		for (let t = 0, n = e.length; t < n; t++) {
			let n = e[t], a = n.name.match(i);
			if (a && a.length > 1) {
				let e = a[1], t = r[e];
				t || (r[e] = t = []), t.push(n);
			}
		}
		let a = [];
		for (let e in r) a.push(this.CreateFromMorphTargetSequence(e, r[e], t, n));
		return a;
	}
	static parseAnimation(e, t) {
		if (!e) return console.error("THREE.AnimationClip: No animation in JSONLoader data."), null;
		let n = function(e, t, n, r, i) {
			if (n.length !== 0) {
				let a = [], o = [];
				Is.flattenJSON(n, a, o, r), a.length !== 0 && i.push(new e(t, a, o));
			}
		}, r = [], i = e.name || "default", a = e.fps || 30, o = e.blendMode, s = e.length || -1, c = e.hierarchy || [];
		for (let e = 0; e < c.length; e++) {
			let i = c[e].keys;
			if (i && i.length !== 0) {
				if (i[0].morphTargets) {
					let e = {}, t = 0;
					for (; t < i.length; t++) if (i[t].morphTargets) for (let n = 0; n < i[t].morphTargets.length; n++) e[i[t].morphTargets[n]] = -1;
					for (let n in e) {
						let e = [], a = [];
						for (let r = 0; r !== i[t].morphTargets.length; ++r) {
							let r = i[t];
							e.push(r.time), a.push(+(r.morphTarget === n));
						}
						r.push(new Ws(".morphTargetInfluence[" + n + "]", e, a));
					}
					s = e.length * (a || 1);
				} else {
					let a = ".bones[" + t[e].name + "]";
					n(Js, a + ".position", i, "pos", r), n(Ks, a + ".quaternion", i, "rot", r), n(Js, a + ".scale", i, "scl", r);
				}
			}
		}
		return r.length === 0 ? null : new this(i, s, r, o);
	}
	resetDuration() {
		let e = this.tracks, t = 0;
		for (let n = 0, r = e.length; n !== r; ++n) {
			let e = this.tracks[n];
			t = Math.max(t, e.times[e.times.length - 1]);
		}
		return this.duration = t, this;
	}
	trim() {
		for (let e = 0; e < this.tracks.length; e++) this.tracks[e].trim(0, this.duration);
		return this;
	}
	validate() {
		let e = !0;
		for (let t = 0; t < this.tracks.length; t++) e &&= this.tracks[t].validate();
		return e;
	}
	optimize() {
		for (let e = 0; e < this.tracks.length; e++) this.tracks[e].optimize();
		return this;
	}
	clone() {
		let e = [];
		for (let t = 0; t < this.tracks.length; t++) e.push(this.tracks[t].clone());
		return new this.constructor(this.name, this.duration, e, this.blendMode);
	}
	toJSON() {
		return this.constructor.toJSON(this);
	}
};
function Xs(e) {
	switch (e.toLowerCase()) {
		case "scalar":
		case "double":
		case "float":
		case "number":
		case "integer": return Ws;
		case "vector":
		case "vector2":
		case "vector3":
		case "vector4": return Js;
		case "color": return Us;
		case "quaternion": return Ks;
		case "bool":
		case "boolean": return Hs;
		case "string": return qs;
	}
	throw Error("THREE.KeyframeTrack: Unsupported typeName: " + e);
}
function Zs(e) {
	if (e.type === void 0) throw Error("THREE.KeyframeTrack: track type undefined, can not parse");
	let t = Xs(e.type);
	if (e.times === void 0) {
		let t = [], n = [];
		Is.flattenJSON(e.keys, t, n, "value"), e.times = t, e.values = n;
	}
	return t.parse === void 0 ? new t(e.name, e.times, e.values, e.interpolation) : t.parse(e);
}
var Qs = {
	enabled: !1,
	files: {},
	add: function(e, t) {
		this.enabled !== !1 && (this.files[e] = t);
	},
	get: function(e) {
		if (this.enabled !== !1) return this.files[e];
	},
	remove: function(e) {
		delete this.files[e];
	},
	clear: function() {
		this.files = {};
	}
}, $s = new class {
	constructor(e, t, n) {
		let r = this, i = !1, a = 0, o = 0, s, c = [];
		this.onStart = void 0, this.onLoad = e, this.onProgress = t, this.onError = n, this.itemStart = function(e) {
			o++, i === !1 && r.onStart !== void 0 && r.onStart(e, a, o), i = !0;
		}, this.itemEnd = function(e) {
			a++, r.onProgress !== void 0 && r.onProgress(e, a, o), a === o && (i = !1, r.onLoad !== void 0 && r.onLoad());
		}, this.itemError = function(e) {
			r.onError !== void 0 && r.onError(e);
		}, this.resolveURL = function(e) {
			return s ? s(e) : e;
		}, this.setURLModifier = function(e) {
			return s = e, this;
		}, this.addHandler = function(e, t) {
			return c.push(e, t), this;
		}, this.removeHandler = function(e) {
			let t = c.indexOf(e);
			return t !== -1 && c.splice(t, 2), this;
		}, this.getHandler = function(e) {
			for (let t = 0, n = c.length; t < n; t += 2) {
				let n = c[t], r = c[t + 1];
				if (n.global && (n.lastIndex = 0), n.test(e)) return r;
			}
			return null;
		};
	}
}(), ec = class {
	constructor(e) {
		this.manager = e === void 0 ? $s : e, this.crossOrigin = "anonymous", this.withCredentials = !1, this.path = "", this.resourcePath = "", this.requestHeader = {};
	}
	load() {}
	loadAsync(e, t) {
		let n = this;
		return new Promise(function(r, i) {
			n.load(e, r, t, i);
		});
	}
	parse() {}
	setCrossOrigin(e) {
		return this.crossOrigin = e, this;
	}
	setWithCredentials(e) {
		return this.withCredentials = e, this;
	}
	setPath(e) {
		return this.path = e, this;
	}
	setResourcePath(e) {
		return this.resourcePath = e, this;
	}
	setRequestHeader(e) {
		return this.requestHeader = e, this;
	}
}, tc = {}, nc = class extends ec {
	constructor(e) {
		super(e);
	}
	load(e, t, n, r) {
		e === void 0 && (e = ""), this.path !== void 0 && (e = this.path + e), e = this.manager.resolveURL(e);
		let i = this, a = Qs.get(e);
		if (a !== void 0) return i.manager.itemStart(e), setTimeout(function() {
			t && t(a), i.manager.itemEnd(e);
		}, 0), a;
		if (tc[e] !== void 0) {
			tc[e].push({
				onLoad: t,
				onProgress: n,
				onError: r
			});
			return;
		}
		let o = e.match(/^data:(.*?)(;base64)?,(.*)$/), s;
		if (o) {
			let n = o[1], a = !!o[2], s = o[3];
			s = decodeURIComponent(s), a && (s = atob(s));
			try {
				let r, a = (this.responseType || "").toLowerCase();
				switch (a) {
					case "arraybuffer":
					case "blob":
						let e = new Uint8Array(s.length);
						for (let t = 0; t < s.length; t++) e[t] = s.charCodeAt(t);
						r = a === "blob" ? new Blob([e.buffer], { type: n }) : e.buffer;
						break;
					case "document":
						r = new DOMParser().parseFromString(s, n);
						break;
					case "json":
						r = JSON.parse(s);
						break;
					default: r = s;
				}
				setTimeout(function() {
					t && t(r), i.manager.itemEnd(e);
				}, 0);
			} catch (t) {
				setTimeout(function() {
					r && r(t), i.manager.itemError(e), i.manager.itemEnd(e);
				}, 0);
			}
		} else {
			tc[e] = [], tc[e].push({
				onLoad: t,
				onProgress: n,
				onError: r
			}), s = new XMLHttpRequest(), s.open("GET", e, !0), s.addEventListener("load", function(t) {
				let n = this.response, r = tc[e];
				if (delete tc[e], this.status === 200 || this.status === 0) {
					this.status === 0 && console.warn("THREE.FileLoader: HTTP Status 0 received."), Qs.add(e, n);
					for (let e = 0, t = r.length; e < t; e++) {
						let t = r[e];
						t.onLoad && t.onLoad(n);
					}
					i.manager.itemEnd(e);
				} else {
					for (let e = 0, n = r.length; e < n; e++) {
						let n = r[e];
						n.onError && n.onError(t);
					}
					i.manager.itemError(e), i.manager.itemEnd(e);
				}
			}, !1), s.addEventListener("progress", function(t) {
				let n = tc[e];
				for (let e = 0, r = n.length; e < r; e++) {
					let r = n[e];
					r.onProgress && r.onProgress(t);
				}
			}, !1), s.addEventListener("error", function(t) {
				let n = tc[e];
				delete tc[e];
				for (let e = 0, r = n.length; e < r; e++) {
					let r = n[e];
					r.onError && r.onError(t);
				}
				i.manager.itemError(e), i.manager.itemEnd(e);
			}, !1), s.addEventListener("abort", function(t) {
				let n = tc[e];
				delete tc[e];
				for (let e = 0, r = n.length; e < r; e++) {
					let r = n[e];
					r.onError && r.onError(t);
				}
				i.manager.itemError(e), i.manager.itemEnd(e);
			}, !1), this.responseType !== void 0 && (s.responseType = this.responseType), this.withCredentials !== void 0 && (s.withCredentials = this.withCredentials), s.overrideMimeType && s.overrideMimeType(this.mimeType === void 0 ? "text/plain" : this.mimeType);
			for (let e in this.requestHeader) s.setRequestHeader(e, this.requestHeader[e]);
			s.send(null);
		}
		return i.manager.itemStart(e), s;
	}
	setResponseType(e) {
		return this.responseType = e, this;
	}
	setMimeType(e) {
		return this.mimeType = e, this;
	}
}, rc = class extends ec {
	constructor(e) {
		super(e);
	}
	load(e, t, n, r) {
		this.path !== void 0 && (e = this.path + e), e = this.manager.resolveURL(e);
		let i = this, a = Qs.get(e);
		if (a !== void 0) return i.manager.itemStart(e), setTimeout(function() {
			t && t(a), i.manager.itemEnd(e);
		}, 0), a;
		let o = document.createElementNS("http://www.w3.org/1999/xhtml", "img");
		function s() {
			o.removeEventListener("load", s, !1), o.removeEventListener("error", c, !1), Qs.add(e, this), t && t(this), i.manager.itemEnd(e);
		}
		function c(t) {
			o.removeEventListener("load", s, !1), o.removeEventListener("error", c, !1), r && r(t), i.manager.itemError(e), i.manager.itemEnd(e);
		}
		return o.addEventListener("load", s, !1), o.addEventListener("error", c, !1), e.substr(0, 5) !== "data:" && this.crossOrigin !== void 0 && (o.crossOrigin = this.crossOrigin), i.manager.itemStart(e), o.src = e, o;
	}
}, ic = class extends ec {
	constructor(e) {
		super(e);
	}
	load(e, t, n, r) {
		let i = new rr(), a = new rc(this.manager);
		a.setCrossOrigin(this.crossOrigin), a.setPath(this.path);
		let o = 0;
		function s(n) {
			a.load(e[n], function(e) {
				i.images[n] = e, o++, o === 6 && (i.needsUpdate = !0, t && t(i));
			}, void 0, r);
		}
		for (let t = 0; t < e.length; ++t) s(t);
		return i;
	}
}, ac = class extends ec {
	constructor(e) {
		super(e);
	}
	load(e, t, n, r) {
		let i = new Ie(), a = new rc(this.manager);
		return a.setCrossOrigin(this.crossOrigin), a.setPath(this.path), a.load(e, function(n) {
			i.image = n;
			let r = e.search(/\.jpe?g($|\?)/i) > 0 || e.search(/^data\:image\/jpeg/) === 0;
			i.format = r ? k : A, i.needsUpdate = !0, t !== void 0 && t(i);
		}, n, r), i;
	}
}, oc = class {
	constructor() {
		this.type = "Curve", this.arcLengthDivisions = 200;
	}
	getPoint() {
		return console.warn("THREE.Curve: .getPoint() not implemented."), null;
	}
	getPointAt(e, t) {
		let n = this.getUtoTmapping(e);
		return this.getPoint(n, t);
	}
	getPoints(e = 5) {
		let t = [];
		for (let n = 0; n <= e; n++) t.push(this.getPoint(n / e));
		return t;
	}
	getSpacedPoints(e = 5) {
		let t = [];
		for (let n = 0; n <= e; n++) t.push(this.getPointAt(n / e));
		return t;
	}
	getLength() {
		let e = this.getLengths();
		return e[e.length - 1];
	}
	getLengths(e = this.arcLengthDivisions) {
		if (this.cacheArcLengths && this.cacheArcLengths.length === e + 1 && !this.needsUpdate) return this.cacheArcLengths;
		this.needsUpdate = !1;
		let t = [], n, r = this.getPoint(0), i = 0;
		t.push(0);
		for (let a = 1; a <= e; a++) n = this.getPoint(a / e), i += n.distanceTo(r), t.push(i), r = n;
		return this.cacheArcLengths = t, t;
	}
	updateArcLengths() {
		this.needsUpdate = !0, this.getLengths();
	}
	getUtoTmapping(e, t) {
		let n = this.getLengths(), r = 0, i = n.length, a;
		a = t || e * n[i - 1];
		let o = 0, s = i - 1, c;
		for (; o <= s;) if (r = Math.floor(o + (s - o) / 2), c = n[r] - a, c < 0) o = r + 1;
		else if (c > 0) s = r - 1;
		else {
			s = r;
			break;
		}
		if (r = s, n[r] === a) return r / (i - 1);
		let l = n[r], u = n[r + 1] - l, d = (a - l) / u;
		return (r + d) / (i - 1);
	}
	getTangent(e, t) {
		let n = 1e-4, r = e - n, i = e + n;
		r < 0 && (r = 0), i > 1 && (i = 1);
		let a = this.getPoint(r), o = this.getPoint(i), s = t || (a.isVector2 ? new R() : new B());
		return s.copy(o).sub(a).normalize(), s;
	}
	getTangentAt(e, t) {
		let n = this.getUtoTmapping(e);
		return this.getTangent(n, t);
	}
	computeFrenetFrames(e, t) {
		let n = new B(), r = [], i = [], a = [], o = new B(), s = new V();
		for (let t = 0; t <= e; t++) {
			let n = t / e;
			r[t] = this.getTangentAt(n, new B()), r[t].normalize();
		}
		i[0] = new B(), a[0] = new B();
		let c = Number.MAX_VALUE, l = Math.abs(r[0].x), u = Math.abs(r[0].y), d = Math.abs(r[0].z);
		l <= c && (c = l, n.set(1, 0, 0)), u <= c && (c = u, n.set(0, 1, 0)), d <= c && n.set(0, 0, 1), o.crossVectors(r[0], n).normalize(), i[0].crossVectors(r[0], o), a[0].crossVectors(r[0], i[0]);
		for (let t = 1; t <= e; t++) {
			if (i[t] = i[t - 1].clone(), a[t] = a[t - 1].clone(), o.crossVectors(r[t - 1], r[t]), o.length() > 2 ** -52) {
				o.normalize();
				let e = Math.acos(Ee(r[t - 1].dot(r[t]), -1, 1));
				i[t].applyMatrix4(s.makeRotationAxis(o, e));
			}
			a[t].crossVectors(r[t], i[t]);
		}
		if (t === !0) {
			let t = Math.acos(Ee(i[0].dot(i[e]), -1, 1));
			t /= e, r[0].dot(o.crossVectors(i[0], i[e])) > 0 && (t = -t);
			for (let n = 1; n <= e; n++) i[n].applyMatrix4(s.makeRotationAxis(r[n], t * n)), a[n].crossVectors(r[n], i[n]);
		}
		return {
			tangents: r,
			normals: i,
			binormals: a
		};
	}
	clone() {
		return new this.constructor().copy(this);
	}
	copy(e) {
		return this.arcLengthDivisions = e.arcLengthDivisions, this;
	}
	toJSON() {
		let e = { metadata: {
			version: 4.5,
			type: "Curve",
			generator: "Curve.toJSON"
		} };
		return e.arcLengthDivisions = this.arcLengthDivisions, e.type = this.type, e;
	}
	fromJSON(e) {
		return this.arcLengthDivisions = e.arcLengthDivisions, this;
	}
}, sc = class extends oc {
	constructor(e = 0, t = 0, n = 1, r = 1, i = 0, a = Math.PI * 2, o = !1, s = 0) {
		super(), this.type = "EllipseCurve", this.aX = e, this.aY = t, this.xRadius = n, this.yRadius = r, this.aStartAngle = i, this.aEndAngle = a, this.aClockwise = o, this.aRotation = s;
	}
	getPoint(e, t) {
		let n = t || new R(), r = Math.PI * 2, i = this.aEndAngle - this.aStartAngle, a = Math.abs(i) < 2 ** -52;
		for (; i < 0;) i += r;
		for (; i > r;) i -= r;
		i < 2 ** -52 && (i = a ? 0 : r), this.aClockwise === !0 && !a && (i === r ? i = -r : i -= r);
		let o = this.aStartAngle + e * i, s = this.aX + this.xRadius * Math.cos(o), c = this.aY + this.yRadius * Math.sin(o);
		if (this.aRotation !== 0) {
			let e = Math.cos(this.aRotation), t = Math.sin(this.aRotation), n = s - this.aX, r = c - this.aY;
			s = n * e - r * t + this.aX, c = n * t + r * e + this.aY;
		}
		return n.set(s, c);
	}
	copy(e) {
		return super.copy(e), this.aX = e.aX, this.aY = e.aY, this.xRadius = e.xRadius, this.yRadius = e.yRadius, this.aStartAngle = e.aStartAngle, this.aEndAngle = e.aEndAngle, this.aClockwise = e.aClockwise, this.aRotation = e.aRotation, this;
	}
	toJSON() {
		let e = super.toJSON();
		return e.aX = this.aX, e.aY = this.aY, e.xRadius = this.xRadius, e.yRadius = this.yRadius, e.aStartAngle = this.aStartAngle, e.aEndAngle = this.aEndAngle, e.aClockwise = this.aClockwise, e.aRotation = this.aRotation, e;
	}
	fromJSON(e) {
		return super.fromJSON(e), this.aX = e.aX, this.aY = e.aY, this.xRadius = e.xRadius, this.yRadius = e.yRadius, this.aStartAngle = e.aStartAngle, this.aEndAngle = e.aEndAngle, this.aClockwise = e.aClockwise, this.aRotation = e.aRotation, this;
	}
};
sc.prototype.isEllipseCurve = !0;
var cc = class extends sc {
	constructor(e, t, n, r, i, a) {
		super(e, t, n, n, r, i, a), this.type = "ArcCurve";
	}
};
cc.prototype.isArcCurve = !0;
function lc() {
	let e = 0, t = 0, n = 0, r = 0;
	function i(i, a, o, s) {
		e = i, t = o, n = -3 * i + 3 * a - 2 * o - s, r = 2 * i - 2 * a + o + s;
	}
	return {
		initCatmullRom: function(e, t, n, r, a) {
			i(t, n, a * (n - e), a * (r - t));
		},
		initNonuniformCatmullRom: function(e, t, n, r, a, o, s) {
			let c = (t - e) / a - (n - e) / (a + o) + (n - t) / o, l = (n - t) / o - (r - t) / (o + s) + (r - n) / s;
			c *= o, l *= o, i(t, n, c, l);
		},
		calc: function(i) {
			let a = i * i, o = a * i;
			return e + t * i + n * a + r * o;
		}
	};
}
var uc = new B(), dc = new lc(), fc = new lc(), pc = new lc(), X = class extends oc {
	constructor(e = [], t = !1, n = "centripetal", r = .5) {
		super(), this.type = "CatmullRomCurve3", this.points = e, this.closed = t, this.curveType = n, this.tension = r;
	}
	getPoint(e, t = new B()) {
		let n = t, r = this.points, i = r.length, a = (i - +!this.closed) * e, o = Math.floor(a), s = a - o;
		this.closed ? o += o > 0 ? 0 : (Math.floor(Math.abs(o) / i) + 1) * i : s === 0 && o === i - 1 && (o = i - 2, s = 1);
		let c, l;
		this.closed || o > 0 ? c = r[(o - 1) % i] : (uc.subVectors(r[0], r[1]).add(r[0]), c = uc);
		let u = r[o % i], d = r[(o + 1) % i];
		if (this.closed || o + 2 < i ? l = r[(o + 2) % i] : (uc.subVectors(r[i - 1], r[i - 2]).add(r[i - 1]), l = uc), this.curveType === "centripetal" || this.curveType === "chordal") {
			let e = this.curveType === "chordal" ? .5 : .25, t = c.distanceToSquared(u) ** +e, n = u.distanceToSquared(d) ** +e, r = d.distanceToSquared(l) ** +e;
			n < 1e-4 && (n = 1), t < 1e-4 && (t = n), r < 1e-4 && (r = n), dc.initNonuniformCatmullRom(c.x, u.x, d.x, l.x, t, n, r), fc.initNonuniformCatmullRom(c.y, u.y, d.y, l.y, t, n, r), pc.initNonuniformCatmullRom(c.z, u.z, d.z, l.z, t, n, r);
		} else this.curveType === "catmullrom" && (dc.initCatmullRom(c.x, u.x, d.x, l.x, this.tension), fc.initCatmullRom(c.y, u.y, d.y, l.y, this.tension), pc.initCatmullRom(c.z, u.z, d.z, l.z, this.tension));
		return n.set(dc.calc(s), fc.calc(s), pc.calc(s)), n;
	}
	copy(e) {
		super.copy(e), this.points = [];
		for (let t = 0, n = e.points.length; t < n; t++) {
			let n = e.points[t];
			this.points.push(n.clone());
		}
		return this.closed = e.closed, this.curveType = e.curveType, this.tension = e.tension, this;
	}
	toJSON() {
		let e = super.toJSON();
		e.points = [];
		for (let t = 0, n = this.points.length; t < n; t++) {
			let n = this.points[t];
			e.points.push(n.toArray());
		}
		return e.closed = this.closed, e.curveType = this.curveType, e.tension = this.tension, e;
	}
	fromJSON(e) {
		super.fromJSON(e), this.points = [];
		for (let t = 0, n = e.points.length; t < n; t++) {
			let n = e.points[t];
			this.points.push(new B().fromArray(n));
		}
		return this.closed = e.closed, this.curveType = e.curveType, this.tension = e.tension, this;
	}
};
X.prototype.isCatmullRomCurve3 = !0;
function mc(e, t, n, r, i) {
	let a = (r - t) * .5, o = (i - n) * .5, s = e * e, c = e * s;
	return (2 * n - 2 * r + a + o) * c + (-3 * n + 3 * r - 2 * a - o) * s + a * e + n;
}
function hc(e, t) {
	let n = 1 - e;
	return n * n * t;
}
function gc(e, t) {
	return 2 * (1 - e) * e * t;
}
function _c(e, t) {
	return e * e * t;
}
function vc(e, t, n, r) {
	return hc(e, t) + gc(e, n) + _c(e, r);
}
function yc(e, t) {
	let n = 1 - e;
	return n * n * n * t;
}
function bc(e, t) {
	let n = 1 - e;
	return 3 * n * n * e * t;
}
function xc(e, t) {
	return 3 * (1 - e) * e * e * t;
}
function Sc(e, t) {
	return e * e * e * t;
}
function Cc(e, t, n, r, i) {
	return yc(e, t) + bc(e, n) + xc(e, r) + Sc(e, i);
}
var wc = class extends oc {
	constructor(e = new R(), t = new R(), n = new R(), r = new R()) {
		super(), this.type = "CubicBezierCurve", this.v0 = e, this.v1 = t, this.v2 = n, this.v3 = r;
	}
	getPoint(e, t = new R()) {
		let n = t, r = this.v0, i = this.v1, a = this.v2, o = this.v3;
		return n.set(Cc(e, r.x, i.x, a.x, o.x), Cc(e, r.y, i.y, a.y, o.y)), n;
	}
	copy(e) {
		return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this.v3.copy(e.v3), this;
	}
	toJSON() {
		let e = super.toJSON();
		return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e.v3 = this.v3.toArray(), e;
	}
	fromJSON(e) {
		return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this.v3.fromArray(e.v3), this;
	}
};
wc.prototype.isCubicBezierCurve = !0;
var Tc = class extends oc {
	constructor(e = new B(), t = new B(), n = new B(), r = new B()) {
		super(), this.type = "CubicBezierCurve3", this.v0 = e, this.v1 = t, this.v2 = n, this.v3 = r;
	}
	getPoint(e, t = new B()) {
		let n = t, r = this.v0, i = this.v1, a = this.v2, o = this.v3;
		return n.set(Cc(e, r.x, i.x, a.x, o.x), Cc(e, r.y, i.y, a.y, o.y), Cc(e, r.z, i.z, a.z, o.z)), n;
	}
	copy(e) {
		return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this.v3.copy(e.v3), this;
	}
	toJSON() {
		let e = super.toJSON();
		return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e.v3 = this.v3.toArray(), e;
	}
	fromJSON(e) {
		return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this.v3.fromArray(e.v3), this;
	}
};
Tc.prototype.isCubicBezierCurve3 = !0;
var Ec = class extends oc {
	constructor(e = new R(), t = new R()) {
		super(), this.type = "LineCurve", this.v1 = e, this.v2 = t;
	}
	getPoint(e, t = new R()) {
		let n = t;
		return e === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(e).add(this.v1)), n;
	}
	getPointAt(e, t) {
		return this.getPoint(e, t);
	}
	getTangent(e, t) {
		let n = t || new R();
		return n.copy(this.v2).sub(this.v1).normalize(), n;
	}
	copy(e) {
		return super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
	}
	toJSON() {
		let e = super.toJSON();
		return e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
	}
	fromJSON(e) {
		return super.fromJSON(e), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
	}
};
Ec.prototype.isLineCurve = !0;
var Dc = class extends oc {
	constructor(e = new B(), t = new B()) {
		super(), this.type = "LineCurve3", this.isLineCurve3 = !0, this.v1 = e, this.v2 = t;
	}
	getPoint(e, t = new B()) {
		let n = t;
		return e === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(e).add(this.v1)), n;
	}
	getPointAt(e, t) {
		return this.getPoint(e, t);
	}
	copy(e) {
		return super.copy(e), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
	}
	toJSON() {
		let e = super.toJSON();
		return e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
	}
	fromJSON(e) {
		return super.fromJSON(e), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
	}
}, Oc = class extends oc {
	constructor(e = new R(), t = new R(), n = new R()) {
		super(), this.type = "QuadraticBezierCurve", this.v0 = e, this.v1 = t, this.v2 = n;
	}
	getPoint(e, t = new R()) {
		let n = t, r = this.v0, i = this.v1, a = this.v2;
		return n.set(vc(e, r.x, i.x, a.x), vc(e, r.y, i.y, a.y)), n;
	}
	copy(e) {
		return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
	}
	toJSON() {
		let e = super.toJSON();
		return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
	}
	fromJSON(e) {
		return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
	}
};
Oc.prototype.isQuadraticBezierCurve = !0;
var kc = class extends oc {
	constructor(e = new B(), t = new B(), n = new B()) {
		super(), this.type = "QuadraticBezierCurve3", this.v0 = e, this.v1 = t, this.v2 = n;
	}
	getPoint(e, t = new B()) {
		let n = t, r = this.v0, i = this.v1, a = this.v2;
		return n.set(vc(e, r.x, i.x, a.x), vc(e, r.y, i.y, a.y), vc(e, r.z, i.z, a.z)), n;
	}
	copy(e) {
		return super.copy(e), this.v0.copy(e.v0), this.v1.copy(e.v1), this.v2.copy(e.v2), this;
	}
	toJSON() {
		let e = super.toJSON();
		return e.v0 = this.v0.toArray(), e.v1 = this.v1.toArray(), e.v2 = this.v2.toArray(), e;
	}
	fromJSON(e) {
		return super.fromJSON(e), this.v0.fromArray(e.v0), this.v1.fromArray(e.v1), this.v2.fromArray(e.v2), this;
	}
};
kc.prototype.isQuadraticBezierCurve3 = !0;
var Ac = class extends oc {
	constructor(e = []) {
		super(), this.type = "SplineCurve", this.points = e;
	}
	getPoint(e, t = new R()) {
		let n = t, r = this.points, i = (r.length - 1) * e, a = Math.floor(i), o = i - a, s = r[a === 0 ? a : a - 1], c = r[a], l = r[a > r.length - 2 ? r.length - 1 : a + 1], u = r[a > r.length - 3 ? r.length - 1 : a + 2];
		return n.set(mc(o, s.x, c.x, l.x, u.x), mc(o, s.y, c.y, l.y, u.y)), n;
	}
	copy(e) {
		super.copy(e), this.points = [];
		for (let t = 0, n = e.points.length; t < n; t++) {
			let n = e.points[t];
			this.points.push(n.clone());
		}
		return this;
	}
	toJSON() {
		let e = super.toJSON();
		e.points = [];
		for (let t = 0, n = this.points.length; t < n; t++) {
			let n = this.points[t];
			e.points.push(n.toArray());
		}
		return e;
	}
	fromJSON(e) {
		super.fromJSON(e), this.points = [];
		for (let t = 0, n = e.points.length; t < n; t++) {
			let n = e.points[t];
			this.points.push(new R().fromArray(n));
		}
		return this;
	}
};
Ac.prototype.isSplineCurve = !0;
var jc = /*#__PURE__*/ Object.freeze({
	__proto__: null,
	ArcCurve: cc,
	CatmullRomCurve3: X,
	CubicBezierCurve: wc,
	CubicBezierCurve3: Tc,
	EllipseCurve: sc,
	LineCurve: Ec,
	LineCurve3: Dc,
	QuadraticBezierCurve: Oc,
	QuadraticBezierCurve3: kc,
	SplineCurve: Ac
}), Mc = class extends oc {
	constructor() {
		super(), this.type = "CurvePath", this.curves = [], this.autoClose = !1;
	}
	add(e) {
		this.curves.push(e);
	}
	closePath() {
		let e = this.curves[0].getPoint(0), t = this.curves[this.curves.length - 1].getPoint(1);
		e.equals(t) || this.curves.push(new Ec(t, e));
	}
	getPoint(e) {
		let t = e * this.getLength(), n = this.getCurveLengths(), r = 0;
		for (; r < n.length;) {
			if (n[r] >= t) {
				let e = n[r] - t, i = this.curves[r], a = i.getLength(), o = a === 0 ? 0 : 1 - e / a;
				return i.getPointAt(o);
			}
			r++;
		}
		return null;
	}
	getLength() {
		let e = this.getCurveLengths();
		return e[e.length - 1];
	}
	updateArcLengths() {
		this.needsUpdate = !0, this.cacheLengths = null, this.getCurveLengths();
	}
	getCurveLengths() {
		if (this.cacheLengths && this.cacheLengths.length === this.curves.length) return this.cacheLengths;
		let e = [], t = 0;
		for (let n = 0, r = this.curves.length; n < r; n++) t += this.curves[n].getLength(), e.push(t);
		return this.cacheLengths = e, e;
	}
	getSpacedPoints(e = 40) {
		let t = [];
		for (let n = 0; n <= e; n++) t.push(this.getPoint(n / e));
		return this.autoClose && t.push(t[0]), t;
	}
	getPoints(e = 12) {
		let t = [], n;
		for (let r = 0, i = this.curves; r < i.length; r++) {
			let a = i[r], o = a && a.isEllipseCurve ? e * 2 : a && (a.isLineCurve || a.isLineCurve3) ? 1 : a && a.isSplineCurve ? e * a.points.length : e, s = a.getPoints(o);
			for (let e = 0; e < s.length; e++) {
				let r = s[e];
				n && n.equals(r) || (t.push(r), n = r);
			}
		}
		return this.autoClose && t.length > 1 && !t[t.length - 1].equals(t[0]) && t.push(t[0]), t;
	}
	copy(e) {
		super.copy(e), this.curves = [];
		for (let t = 0, n = e.curves.length; t < n; t++) {
			let n = e.curves[t];
			this.curves.push(n.clone());
		}
		return this.autoClose = e.autoClose, this;
	}
	toJSON() {
		let e = super.toJSON();
		e.autoClose = this.autoClose, e.curves = [];
		for (let t = 0, n = this.curves.length; t < n; t++) {
			let n = this.curves[t];
			e.curves.push(n.toJSON());
		}
		return e;
	}
	fromJSON(e) {
		super.fromJSON(e), this.autoClose = e.autoClose, this.curves = [];
		for (let t = 0, n = e.curves.length; t < n; t++) {
			let n = e.curves[t];
			this.curves.push(new jc[n.type]().fromJSON(n));
		}
		return this;
	}
}, Nc = class extends Mc {
	constructor(e) {
		super(), this.type = "Path", this.currentPoint = new R(), e && this.setFromPoints(e);
	}
	setFromPoints(e) {
		this.moveTo(e[0].x, e[0].y);
		for (let t = 1, n = e.length; t < n; t++) this.lineTo(e[t].x, e[t].y);
		return this;
	}
	moveTo(e, t) {
		return this.currentPoint.set(e, t), this;
	}
	lineTo(e, t) {
		let n = new Ec(this.currentPoint.clone(), new R(e, t));
		return this.curves.push(n), this.currentPoint.set(e, t), this;
	}
	quadraticCurveTo(e, t, n, r) {
		let i = new Oc(this.currentPoint.clone(), new R(e, t), new R(n, r));
		return this.curves.push(i), this.currentPoint.set(n, r), this;
	}
	bezierCurveTo(e, t, n, r, i, a) {
		let o = new wc(this.currentPoint.clone(), new R(e, t), new R(n, r), new R(i, a));
		return this.curves.push(o), this.currentPoint.set(i, a), this;
	}
	splineThru(e) {
		let t = new Ac([this.currentPoint.clone()].concat(e));
		return this.curves.push(t), this.currentPoint.copy(e[e.length - 1]), this;
	}
	arc(e, t, n, r, i, a) {
		let o = this.currentPoint.x, s = this.currentPoint.y;
		return this.absarc(e + o, t + s, n, r, i, a), this;
	}
	absarc(e, t, n, r, i, a) {
		return this.absellipse(e, t, n, n, r, i, a), this;
	}
	ellipse(e, t, n, r, i, a, o, s) {
		let c = this.currentPoint.x, l = this.currentPoint.y;
		return this.absellipse(e + c, t + l, n, r, i, a, o, s), this;
	}
	absellipse(e, t, n, r, i, a, o, s) {
		let c = new sc(e, t, n, r, i, a, o, s);
		if (this.curves.length > 0) {
			let e = c.getPoint(0);
			e.equals(this.currentPoint) || this.lineTo(e.x, e.y);
		}
		this.curves.push(c);
		let l = c.getPoint(1);
		return this.currentPoint.copy(l), this;
	}
	copy(e) {
		return super.copy(e), this.currentPoint.copy(e.currentPoint), this;
	}
	toJSON() {
		let e = super.toJSON();
		return e.currentPoint = this.currentPoint.toArray(), e;
	}
	fromJSON(e) {
		return super.fromJSON(e), this.currentPoint.fromArray(e.currentPoint), this;
	}
}, Pc = class extends Nc {
	constructor(e) {
		super(e), this.uuid = Te(), this.type = "Shape", this.holes = [];
	}
	getPointsHoles(e) {
		let t = [];
		for (let n = 0, r = this.holes.length; n < r; n++) t[n] = this.holes[n].getPoints(e);
		return t;
	}
	extractPoints(e) {
		return {
			shape: this.getPoints(e),
			holes: this.getPointsHoles(e)
		};
	}
	copy(e) {
		super.copy(e), this.holes = [];
		for (let t = 0, n = e.holes.length; t < n; t++) {
			let n = e.holes[t];
			this.holes.push(n.clone());
		}
		return this;
	}
	toJSON() {
		let e = super.toJSON();
		e.uuid = this.uuid, e.holes = [];
		for (let t = 0, n = this.holes.length; t < n; t++) {
			let n = this.holes[t];
			e.holes.push(n.toJSON());
		}
		return e;
	}
	fromJSON(e) {
		super.fromJSON(e), this.uuid = e.uuid, this.holes = [];
		for (let t = 0, n = e.holes.length; t < n; t++) {
			let n = e.holes[t];
			this.holes.push(new Nc().fromJSON(n));
		}
		return this;
	}
}, Fc = class extends U {
	constructor(e, t = 1) {
		super(), this.type = "Light", this.color = new W(e), this.intensity = t;
	}
	dispose() {}
	copy(e) {
		return super.copy(e), this.color.copy(e.color), this.intensity = e.intensity, this;
	}
	toJSON(e) {
		let t = super.toJSON(e);
		return t.object.color = this.color.getHex(), t.object.intensity = this.intensity, this.groundColor !== void 0 && (t.object.groundColor = this.groundColor.getHex()), this.distance !== void 0 && (t.object.distance = this.distance), this.angle !== void 0 && (t.object.angle = this.angle), this.decay !== void 0 && (t.object.decay = this.decay), this.penumbra !== void 0 && (t.object.penumbra = this.penumbra), this.shadow !== void 0 && (t.object.shadow = this.shadow.toJSON()), t;
	}
};
Fc.prototype.isLight = !0;
var Ic = class extends Fc {
	constructor(e, t, n) {
		super(e, n), this.type = "HemisphereLight", this.position.copy(U.DefaultUp), this.updateMatrix(), this.groundColor = new W(t);
	}
	copy(e) {
		return Fc.prototype.copy.call(this, e), this.groundColor.copy(e.groundColor), this;
	}
};
Ic.prototype.isHemisphereLight = !0;
var Lc = /*@__PURE__*/ new V(), Rc = /*@__PURE__*/ new B(), zc = /*@__PURE__*/ new B(), Bc = class {
	constructor(e) {
		this.camera = e, this.bias = 0, this.normalBias = 0, this.radius = 1, this.mapSize = new R(512, 512), this.map = null, this.mapPass = null, this.matrix = new V(), this.autoUpdate = !0, this.needsUpdate = !1, this._frustum = new cr(), this._frameExtents = new R(1, 1), this._viewportCount = 1, this._viewports = [new z(0, 0, 1, 1)];
	}
	getViewportCount() {
		return this._viewportCount;
	}
	getFrustum() {
		return this._frustum;
	}
	updateMatrices(e) {
		let t = this.camera, n = this.matrix;
		Rc.setFromMatrixPosition(e.matrixWorld), t.position.copy(Rc), zc.setFromMatrixPosition(e.target.matrixWorld), t.lookAt(zc), t.updateMatrixWorld(), Lc.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Lc), n.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1), n.multiply(t.projectionMatrix), n.multiply(t.matrixWorldInverse);
	}
	getViewport(e) {
		return this._viewports[e];
	}
	getFrameExtents() {
		return this._frameExtents;
	}
	dispose() {
		this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
	}
	copy(e) {
		return this.camera = e.camera.clone(), this.bias = e.bias, this.radius = e.radius, this.mapSize.copy(e.mapSize), this;
	}
	clone() {
		return new this.constructor().copy(this);
	}
	toJSON() {
		let e = {};
		return this.bias !== 0 && (e.bias = this.bias), this.normalBias !== 0 && (e.normalBias = this.normalBias), this.radius !== 1 && (e.radius = this.radius), (this.mapSize.x !== 512 || this.mapSize.y !== 512) && (e.mapSize = this.mapSize.toArray()), e.camera = this.camera.toJSON(!1).object, delete e.camera.matrix, e;
	}
}, Vc = class extends Bc {
	constructor() {
		super(new $n(50, 1, .5, 500)), this.focus = 1;
	}
	updateMatrices(e) {
		let t = this.camera, n = we * 2 * e.angle * this.focus, r = this.mapSize.width / this.mapSize.height, i = e.distance || t.far;
		(n !== t.fov || r !== t.aspect || i !== t.far) && (t.fov = n, t.aspect = r, t.far = i, t.updateProjectionMatrix()), super.updateMatrices(e);
	}
	copy(e) {
		return super.copy(e), this.focus = e.focus, this;
	}
};
Vc.prototype.isSpotLightShadow = !0;
var Hc = class extends Fc {
	constructor(e, t, n = 0, r = Math.PI / 3, i = 0, a = 1) {
		super(e, t), this.type = "SpotLight", this.position.copy(U.DefaultUp), this.updateMatrix(), this.target = new U(), this.distance = n, this.angle = r, this.penumbra = i, this.decay = a, this.shadow = new Vc();
	}
	get power() {
		return this.intensity * Math.PI;
	}
	set power(e) {
		this.intensity = e / Math.PI;
	}
	dispose() {
		this.shadow.dispose();
	}
	copy(e) {
		return super.copy(e), this.distance = e.distance, this.angle = e.angle, this.penumbra = e.penumbra, this.decay = e.decay, this.target = e.target.clone(), this.shadow = e.shadow.clone(), this;
	}
};
Hc.prototype.isSpotLight = !0;
var Z = /*@__PURE__*/ new V(), Uc = /*@__PURE__*/ new B(), Wc = /*@__PURE__*/ new B(), Gc = class extends Bc {
	constructor() {
		super(new $n(90, 1, .5, 500)), this._frameExtents = new R(4, 2), this._viewportCount = 6, this._viewports = [
			new z(2, 1, 1, 1),
			new z(0, 1, 1, 1),
			new z(3, 1, 1, 1),
			new z(1, 1, 1, 1),
			new z(3, 0, 1, 1),
			new z(1, 0, 1, 1)
		], this._cubeDirections = [
			new B(1, 0, 0),
			new B(-1, 0, 0),
			new B(0, 0, 1),
			new B(0, 0, -1),
			new B(0, 1, 0),
			new B(0, -1, 0)
		], this._cubeUps = [
			new B(0, 1, 0),
			new B(0, 1, 0),
			new B(0, 1, 0),
			new B(0, 1, 0),
			new B(0, 0, 1),
			new B(0, 0, -1)
		];
	}
	updateMatrices(e, t = 0) {
		let n = this.camera, r = this.matrix, i = e.distance || n.far;
		i !== n.far && (n.far = i, n.updateProjectionMatrix()), Uc.setFromMatrixPosition(e.matrixWorld), n.position.copy(Uc), Wc.copy(n.position), Wc.add(this._cubeDirections[t]), n.up.copy(this._cubeUps[t]), n.lookAt(Wc), n.updateMatrixWorld(), r.makeTranslation(-Uc.x, -Uc.y, -Uc.z), Z.multiplyMatrices(n.projectionMatrix, n.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Z);
	}
};
Gc.prototype.isPointLightShadow = !0;
var Kc = class extends Fc {
	constructor(e, t, n = 0, r = 1) {
		super(e, t), this.type = "PointLight", this.distance = n, this.decay = r, this.shadow = new Gc();
	}
	get power() {
		return this.intensity * 4 * Math.PI;
	}
	set power(e) {
		this.intensity = e / (4 * Math.PI);
	}
	dispose() {
		this.shadow.dispose();
	}
	copy(e) {
		return super.copy(e), this.distance = e.distance, this.decay = e.decay, this.shadow = e.shadow.clone(), this;
	}
};
Kc.prototype.isPointLight = !0;
var qc = class extends Qn {
	constructor(e = -1, t = 1, n = 1, r = -1, i = .1, a = 2e3) {
		super(), this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = e, this.right = t, this.top = n, this.bottom = r, this.near = i, this.far = a, this.updateProjectionMatrix();
	}
	copy(e, t) {
		return super.copy(e, t), this.left = e.left, this.right = e.right, this.top = e.top, this.bottom = e.bottom, this.near = e.near, this.far = e.far, this.zoom = e.zoom, this.view = e.view === null ? null : Object.assign({}, e.view), this;
	}
	setViewOffset(e, t, n, r, i, a) {
		this.view === null && (this.view = {
			enabled: !0,
			fullWidth: 1,
			fullHeight: 1,
			offsetX: 0,
			offsetY: 0,
			width: 1,
			height: 1
		}), this.view.enabled = !0, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = r, this.view.width = i, this.view.height = a, this.updateProjectionMatrix();
	}
	clearViewOffset() {
		this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
	}
	updateProjectionMatrix() {
		let e = (this.right - this.left) / (2 * this.zoom), t = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, r = (this.top + this.bottom) / 2, i = n - e, a = n + e, o = r + t, s = r - t;
		if (this.view !== null && this.view.enabled) {
			let e = (this.right - this.left) / this.view.fullWidth / this.zoom, t = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
			i += e * this.view.offsetX, a = i + e * this.view.width, o -= t * this.view.offsetY, s = o - t * this.view.height;
		}
		this.projectionMatrix.makeOrthographic(i, a, o, s, this.near, this.far), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
	}
	toJSON(e) {
		let t = super.toJSON(e);
		return t.object.zoom = this.zoom, t.object.left = this.left, t.object.right = this.right, t.object.top = this.top, t.object.bottom = this.bottom, t.object.near = this.near, t.object.far = this.far, this.view !== null && (t.object.view = Object.assign({}, this.view)), t;
	}
};
qc.prototype.isOrthographicCamera = !0;
var Jc = class extends Bc {
	constructor() {
		super(new qc(-5, 5, 5, -5, .5, 500));
	}
};
Jc.prototype.isDirectionalLightShadow = !0;
var Yc = class extends Fc {
	constructor(e, t) {
		super(e, t), this.type = "DirectionalLight", this.position.copy(U.DefaultUp), this.updateMatrix(), this.target = new U(), this.shadow = new Jc();
	}
	dispose() {
		this.shadow.dispose();
	}
	copy(e) {
		return super.copy(e), this.target = e.target.clone(), this.shadow = e.shadow.clone(), this;
	}
};
Yc.prototype.isDirectionalLight = !0;
var Xc = class extends Fc {
	constructor(e, t) {
		super(e, t), this.type = "AmbientLight";
	}
};
Xc.prototype.isAmbientLight = !0;
var Zc = class extends Fc {
	constructor(e, t, n = 10, r = 10) {
		super(e, t), this.type = "RectAreaLight", this.width = n, this.height = r;
	}
	copy(e) {
		return super.copy(e), this.width = e.width, this.height = e.height, this;
	}
	toJSON(e) {
		let t = super.toJSON(e);
		return t.object.width = this.width, t.object.height = this.height, t;
	}
};
Zc.prototype.isRectAreaLight = !0;
var Qc = class {
	constructor() {
		this.coefficients = [];
		for (let e = 0; e < 9; e++) this.coefficients.push(new B());
	}
	set(e) {
		for (let t = 0; t < 9; t++) this.coefficients[t].copy(e[t]);
		return this;
	}
	zero() {
		for (let e = 0; e < 9; e++) this.coefficients[e].set(0, 0, 0);
		return this;
	}
	getAt(e, t) {
		let n = e.x, r = e.y, i = e.z, a = this.coefficients;
		return t.copy(a[0]).multiplyScalar(.282095), t.addScaledVector(a[1], .488603 * r), t.addScaledVector(a[2], .488603 * i), t.addScaledVector(a[3], .488603 * n), t.addScaledVector(a[4], n * r * 1.092548), t.addScaledVector(a[5], r * i * 1.092548), t.addScaledVector(a[6], .315392 * (3 * i * i - 1)), t.addScaledVector(a[7], n * i * 1.092548), t.addScaledVector(a[8], .546274 * (n * n - r * r)), t;
	}
	getIrradianceAt(e, t) {
		let n = e.x, r = e.y, i = e.z, a = this.coefficients;
		return t.copy(a[0]).multiplyScalar(.886227), t.addScaledVector(a[1], 1.023328 * r), t.addScaledVector(a[2], 1.023328 * i), t.addScaledVector(a[3], 1.023328 * n), t.addScaledVector(a[4], .858086 * n * r), t.addScaledVector(a[5], .858086 * r * i), t.addScaledVector(a[6], .743125 * i * i - .247708), t.addScaledVector(a[7], .858086 * n * i), t.addScaledVector(a[8], .429043 * (n * n - r * r)), t;
	}
	add(e) {
		for (let t = 0; t < 9; t++) this.coefficients[t].add(e.coefficients[t]);
		return this;
	}
	addScaledSH(e, t) {
		for (let n = 0; n < 9; n++) this.coefficients[n].addScaledVector(e.coefficients[n], t);
		return this;
	}
	scale(e) {
		for (let t = 0; t < 9; t++) this.coefficients[t].multiplyScalar(e);
		return this;
	}
	lerp(e, t) {
		for (let n = 0; n < 9; n++) this.coefficients[n].lerp(e.coefficients[n], t);
		return this;
	}
	equals(e) {
		for (let t = 0; t < 9; t++) if (!this.coefficients[t].equals(e.coefficients[t])) return !1;
		return !0;
	}
	copy(e) {
		return this.set(e.coefficients);
	}
	clone() {
		return new this.constructor().copy(this);
	}
	fromArray(e, t = 0) {
		let n = this.coefficients;
		for (let r = 0; r < 9; r++) n[r].fromArray(e, t + r * 3);
		return this;
	}
	toArray(e = [], t = 0) {
		let n = this.coefficients;
		for (let r = 0; r < 9; r++) n[r].toArray(e, t + r * 3);
		return e;
	}
	static getBasisAt(e, t) {
		let n = e.x, r = e.y, i = e.z;
		t[0] = .282095, t[1] = .488603 * r, t[2] = .488603 * i, t[3] = .488603 * n, t[4] = 1.092548 * n * r, t[5] = 1.092548 * r * i, t[6] = .315392 * (3 * i * i - 1), t[7] = 1.092548 * n * i, t[8] = .546274 * (n * n - r * r);
	}
};
Qc.prototype.isSphericalHarmonics3 = !0;
var $c = class extends Fc {
	constructor(e = new Qc(), t = 1) {
		super(void 0, t), this.sh = e;
	}
	copy(e) {
		return super.copy(e), this.sh.copy(e.sh), this;
	}
	fromJSON(e) {
		return this.intensity = e.intensity, this.sh.fromArray(e.sh), this;
	}
	toJSON(e) {
		let t = super.toJSON(e);
		return t.object.sh = this.sh.toArray(), t;
	}
};
$c.prototype.isLightProbe = !0;
var el = class {
	static decodeText(e) {
		if (typeof TextDecoder < "u") return new TextDecoder().decode(e);
		let t = "";
		for (let n = 0, r = e.length; n < r; n++) t += String.fromCharCode(e[n]);
		try {
			return decodeURIComponent(escape(t));
		} catch {
			return t;
		}
	}
	static extractUrlBase(e) {
		let t = e.lastIndexOf("/");
		return t === -1 ? "./" : e.substr(0, t + 1);
	}
}, tl = class extends K {
	constructor() {
		super(), this.type = "InstancedBufferGeometry", this.instanceCount = 1e400;
	}
	copy(e) {
		return super.copy(e), this.instanceCount = e.instanceCount, this;
	}
	clone() {
		return new this.constructor().copy(this);
	}
	toJSON() {
		let e = super.toJSON(this);
		return e.instanceCount = this.instanceCount, e.isInstancedBufferGeometry = !0, e;
	}
};
tl.prototype.isInstancedBufferGeometry = !0;
var nl = class extends pn {
	constructor(e, t, n, r) {
		typeof n == "number" && (r = n, n = !1, console.error("THREE.InstancedBufferAttribute: The constructor now expects normalized as the third argument.")), super(e, t, n), this.meshPerAttribute = r || 1;
	}
	copy(e) {
		return super.copy(e), this.meshPerAttribute = e.meshPerAttribute, this;
	}
	toJSON() {
		let e = super.toJSON();
		return e.meshPerAttribute = this.meshPerAttribute, e.isInstancedBufferAttribute = !0, e;
	}
};
nl.prototype.isInstancedBufferAttribute = !0;
var rl = class extends ec {
	constructor(e) {
		super(e), typeof createImageBitmap > "u" && console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."), typeof fetch > "u" && console.warn("THREE.ImageBitmapLoader: fetch() not supported."), this.options = { premultiplyAlpha: "none" };
	}
	setOptions(e) {
		return this.options = e, this;
	}
	load(e, t, n, r) {
		e === void 0 && (e = ""), this.path !== void 0 && (e = this.path + e), e = this.manager.resolveURL(e);
		let i = this, a = Qs.get(e);
		if (a !== void 0) return i.manager.itemStart(e), setTimeout(function() {
			t && t(a), i.manager.itemEnd(e);
		}, 0), a;
		let o = {};
		o.credentials = this.crossOrigin === "anonymous" ? "same-origin" : "include", o.headers = this.requestHeader, fetch(e, o).then(function(e) {
			return e.blob();
		}).then(function(e) {
			return createImageBitmap(e, Object.assign(i.options, { colorSpaceConversion: "none" }));
		}).then(function(n) {
			Qs.add(e, n), t && t(n), i.manager.itemEnd(e);
		}).catch(function(t) {
			r && r(t), i.manager.itemError(e), i.manager.itemEnd(e);
		}), i.manager.itemStart(e);
	}
};
rl.prototype.isImageBitmapLoader = !0;
var il = class {
	constructor() {
		this.type = "ShapePath", this.color = new W(), this.subPaths = [], this.currentPath = null;
	}
	moveTo(e, t) {
		return this.currentPath = new Nc(), this.subPaths.push(this.currentPath), this.currentPath.moveTo(e, t), this;
	}
	lineTo(e, t) {
		return this.currentPath.lineTo(e, t), this;
	}
	quadraticCurveTo(e, t, n, r) {
		return this.currentPath.quadraticCurveTo(e, t, n, r), this;
	}
	bezierCurveTo(e, t, n, r, i, a) {
		return this.currentPath.bezierCurveTo(e, t, n, r, i, a), this;
	}
	splineThru(e) {
		return this.currentPath.splineThru(e), this;
	}
	toShapes(e, t) {
		function n(e) {
			let t = [];
			for (let n = 0, r = e.length; n < r; n++) {
				let r = e[n], i = new Pc();
				i.curves = r.curves, t.push(i);
			}
			return t;
		}
		function r(e, t) {
			let n = t.length, r = !1;
			for (let i = n - 1, a = 0; a < n; i = a++) {
				let n = t[i], o = t[a], s = o.x - n.x, c = o.y - n.y;
				if (Math.abs(c) > 2 ** -52) {
					if (c < 0 && (n = t[a], s = -s, o = t[i], c = -c), e.y < n.y || e.y > o.y) continue;
					if (e.y === n.y) {
						if (e.x === n.x) return !0;
					} else {
						let t = c * (e.x - n.x) - s * (e.y - n.y);
						if (t === 0) return !0;
						if (t < 0) continue;
						r = !r;
					}
				} else {
					if (e.y !== n.y) continue;
					if (o.x <= e.x && e.x <= n.x || n.x <= e.x && e.x <= o.x) return !0;
				}
			}
			return r;
		}
		let i = _s.isClockWise, a = this.subPaths;
		if (a.length === 0) return [];
		if (t === !0) return n(a);
		let o, s, c, l = [];
		if (a.length === 1) return s = a[0], c = new Pc(), c.curves = s.curves, l.push(c), l;
		let u = !i(a[0].getPoints());
		u = e ? !u : u;
		let d = [], f = [], p = [], m = 0, h;
		f[m] = void 0, p[m] = [];
		for (let t = 0, n = a.length; t < n; t++) s = a[t], h = s.getPoints(), o = i(h), o = e ? !o : o, o ? (!u && f[m] && m++, f[m] = {
			s: new Pc(),
			p: h
		}, f[m].s.curves = s.curves, u && m++, p[m] = []) : p[m].push({
			h: s,
			p: h[0]
		});
		if (!f[0]) return n(a);
		if (f.length > 1) {
			let e = !1, t = [];
			for (let e = 0, t = f.length; e < t; e++) d[e] = [];
			for (let n = 0, i = f.length; n < i; n++) {
				let i = p[n];
				for (let a = 0; a < i.length; a++) {
					let o = i[a], s = !0;
					for (let i = 0; i < f.length; i++) r(o.p, f[i].p) && (n !== i && t.push({
						froms: n,
						tos: i,
						hole: a
					}), s ? (s = !1, d[i].push(o)) : e = !0);
					s && d[n].push(o);
				}
			}
			t.length > 0 && (e || (p = d));
		}
		let g;
		for (let e = 0, t = f.length; e < t; e++) {
			c = f[e].s, l.push(c), g = p[e];
			for (let e = 0, t = g.length; e < t; e++) c.holes.push(g[e].h);
		}
		return l;
	}
}, al = class {
	constructor(e) {
		this.type = "Font", this.data = e;
	}
	generateShapes(e, t = 100) {
		let n = [], r = ol(e, t, this.data);
		for (let e = 0, t = r.length; e < t; e++) Array.prototype.push.apply(n, r[e].toShapes());
		return n;
	}
};
function ol(e, t, n) {
	let r = Array.from(e), i = t / n.resolution, a = (n.boundingBox.yMax - n.boundingBox.yMin + n.underlineThickness) * i, o = [], s = 0, c = 0;
	for (let e = 0; e < r.length; e++) {
		let t = r[e];
		if (t === "\n") s = 0, c -= a;
		else {
			let e = sl(t, i, s, c, n);
			s += e.offsetX, o.push(e.path);
		}
	}
	return o;
}
function sl(e, t, n, r, i) {
	let a = i.glyphs[e] || i.glyphs["?"];
	if (!a) {
		console.error("THREE.Font: character \"" + e + "\" does not exists in font family " + i.familyName + ".");
		return;
	}
	let o = new il(), s, c, l, u, d, f, p, m;
	if (a.o) {
		let e = a._cachedOutline ||= a.o.split(" ");
		for (let i = 0, a = e.length; i < a;) switch (e[i++]) {
			case "m":
				s = e[i++] * t + n, c = e[i++] * t + r, o.moveTo(s, c);
				break;
			case "l":
				s = e[i++] * t + n, c = e[i++] * t + r, o.lineTo(s, c);
				break;
			case "q":
				l = e[i++] * t + n, u = e[i++] * t + r, d = e[i++] * t + n, f = e[i++] * t + r, o.quadraticCurveTo(d, f, l, u);
				break;
			case "b": l = e[i++] * t + n, u = e[i++] * t + r, d = e[i++] * t + n, f = e[i++] * t + r, p = e[i++] * t + n, m = e[i++] * t + r, o.bezierCurveTo(d, f, p, m, l, u);
		}
	}
	return {
		offsetX: a.ha * t,
		path: o
	};
}
al.prototype.isFont = !0;
var cl, ll = {
	getContext: function() {
		return cl === void 0 && (cl = new (window.AudioContext || window.webkitAudioContext)()), cl;
	},
	setContext: function(e) {
		cl = e;
	}
}, ul = class extends ec {
	constructor(e) {
		super(e);
	}
	load(e, t, n, r) {
		let i = this, a = new nc(this.manager);
		a.setResponseType("arraybuffer"), a.setPath(this.path), a.setRequestHeader(this.requestHeader), a.setWithCredentials(this.withCredentials), a.load(e, function(n) {
			try {
				let e = n.slice(0);
				ll.getContext().decodeAudioData(e, function(e) {
					t(e);
				});
			} catch (t) {
				r ? r(t) : console.error(t), i.manager.itemError(e);
			}
		}, n, r);
	}
}, dl = class extends $c {
	constructor(e, t, n = 1) {
		super(void 0, n);
		let r = new W().set(e), i = new W().set(t), a = new B(r.r, r.g, r.b), o = new B(i.r, i.g, i.b), s = Math.sqrt(Math.PI), c = s * Math.sqrt(.75);
		this.sh.coefficients[0].copy(a).add(o).multiplyScalar(s), this.sh.coefficients[1].copy(a).sub(o).multiplyScalar(c);
	}
};
dl.prototype.isHemisphereLightProbe = !0;
var fl = class extends $c {
	constructor(e, t = 1) {
		super(void 0, t);
		let n = new W().set(e);
		this.sh.coefficients[0].set(n.r, n.g, n.b).multiplyScalar(2 * Math.sqrt(Math.PI));
	}
};
fl.prototype.isAmbientLightProbe = !0;
var pl = class extends U {
	constructor(e) {
		super(), this.type = "Audio", this.listener = e, this.context = e.context, this.gain = this.context.createGain(), this.gain.connect(e.getInput()), this.autoplay = !1, this.buffer = null, this.detune = 0, this.loop = !1, this.loopStart = 0, this.loopEnd = 0, this.offset = 0, this.duration = void 0, this.playbackRate = 1, this.isPlaying = !1, this.hasPlaybackControl = !0, this.source = null, this.sourceType = "empty", this._startedAt = 0, this._progress = 0, this._connected = !1, this.filters = [];
	}
	getOutput() {
		return this.gain;
	}
	setNodeSource(e) {
		return this.hasPlaybackControl = !1, this.sourceType = "audioNode", this.source = e, this.connect(), this;
	}
	setMediaElementSource(e) {
		return this.hasPlaybackControl = !1, this.sourceType = "mediaNode", this.source = this.context.createMediaElementSource(e), this.connect(), this;
	}
	setMediaStreamSource(e) {
		return this.hasPlaybackControl = !1, this.sourceType = "mediaStreamNode", this.source = this.context.createMediaStreamSource(e), this.connect(), this;
	}
	setBuffer(e) {
		return this.buffer = e, this.sourceType = "buffer", this.autoplay && this.play(), this;
	}
	play(e = 0) {
		if (this.isPlaying === !0) {
			console.warn("THREE.Audio: Audio is already playing.");
			return;
		}
		if (this.hasPlaybackControl === !1) {
			console.warn("THREE.Audio: this Audio has no playback control.");
			return;
		}
		this._startedAt = this.context.currentTime + e;
		let t = this.context.createBufferSource();
		return t.buffer = this.buffer, t.loop = this.loop, t.loopStart = this.loopStart, t.loopEnd = this.loopEnd, t.onended = this.onEnded.bind(this), t.start(this._startedAt, this._progress + this.offset, this.duration), this.isPlaying = !0, this.source = t, this.setDetune(this.detune), this.setPlaybackRate(this.playbackRate), this.connect();
	}
	pause() {
		if (this.hasPlaybackControl === !1) console.warn("THREE.Audio: this Audio has no playback control.");
		else return this.isPlaying === !0 && (this._progress += Math.max(this.context.currentTime - this._startedAt, 0) * this.playbackRate, this.loop === !0 && (this._progress %= this.duration || this.buffer.duration), this.source.stop(), this.source.onended = null, this.isPlaying = !1), this;
	}
	stop() {
		if (this.hasPlaybackControl === !1) console.warn("THREE.Audio: this Audio has no playback control.");
		else return this._progress = 0, this.source.stop(), this.source.onended = null, this.isPlaying = !1, this;
	}
	connect() {
		if (this.filters.length > 0) {
			this.source.connect(this.filters[0]);
			for (let e = 1, t = this.filters.length; e < t; e++) this.filters[e - 1].connect(this.filters[e]);
			this.filters[this.filters.length - 1].connect(this.getOutput());
		} else this.source.connect(this.getOutput());
		return this._connected = !0, this;
	}
	disconnect() {
		if (this.filters.length > 0) {
			this.source.disconnect(this.filters[0]);
			for (let e = 1, t = this.filters.length; e < t; e++) this.filters[e - 1].disconnect(this.filters[e]);
			this.filters[this.filters.length - 1].disconnect(this.getOutput());
		} else this.source.disconnect(this.getOutput());
		return this._connected = !1, this;
	}
	getFilters() {
		return this.filters;
	}
	setFilters(e) {
		return e ||= [], this._connected === !0 ? (this.disconnect(), this.filters = e.slice(), this.connect()) : this.filters = e.slice(), this;
	}
	setDetune(e) {
		if (this.detune = e, this.source.detune !== void 0) return this.isPlaying === !0 && this.source.detune.setTargetAtTime(this.detune, this.context.currentTime, .01), this;
	}
	getDetune() {
		return this.detune;
	}
	getFilter() {
		return this.getFilters()[0];
	}
	setFilter(e) {
		return this.setFilters(e ? [e] : []);
	}
	setPlaybackRate(e) {
		if (this.hasPlaybackControl === !1) console.warn("THREE.Audio: this Audio has no playback control.");
		else return this.playbackRate = e, this.isPlaying === !0 && this.source.playbackRate.setTargetAtTime(this.playbackRate, this.context.currentTime, .01), this;
	}
	getPlaybackRate() {
		return this.playbackRate;
	}
	onEnded() {
		this.isPlaying = !1;
	}
	getLoop() {
		return this.hasPlaybackControl === !1 ? (console.warn("THREE.Audio: this Audio has no playback control."), !1) : this.loop;
	}
	setLoop(e) {
		if (this.hasPlaybackControl === !1) console.warn("THREE.Audio: this Audio has no playback control.");
		else return this.loop = e, this.isPlaying === !0 && (this.source.loop = this.loop), this;
	}
	setLoopStart(e) {
		return this.loopStart = e, this;
	}
	setLoopEnd(e) {
		return this.loopEnd = e, this;
	}
	getVolume() {
		return this.gain.gain.value;
	}
	setVolume(e) {
		return this.gain.gain.setTargetAtTime(e, this.context.currentTime, .01), this;
	}
}, ml = class {
	constructor(e, t = 2048) {
		this.analyser = e.context.createAnalyser(), this.analyser.fftSize = t, this.data = new Uint8Array(this.analyser.frequencyBinCount), e.getOutput().connect(this.analyser);
	}
	getFrequencyData() {
		return this.analyser.getByteFrequencyData(this.data), this.data;
	}
	getAverageFrequency() {
		let e = 0, t = this.getFrequencyData();
		for (let n = 0; n < t.length; n++) e += t[n];
		return e / t.length;
	}
}, hl = class {
	constructor(e, t, n) {
		this.binding = e, this.valueSize = n;
		let r, i, a;
		switch (t) {
			case "quaternion":
				r = this._slerp, i = this._slerpAdditive, a = this._setAdditiveIdentityQuaternion, this.buffer = new Float64Array(n * 6), this._workIndex = 5;
				break;
			case "string":
			case "bool":
				r = this._select, i = this._select, a = this._setAdditiveIdentityOther, this.buffer = Array(n * 5);
				break;
			default: r = this._lerp, i = this._lerpAdditive, a = this._setAdditiveIdentityNumeric, this.buffer = new Float64Array(n * 5);
		}
		this._mixBufferRegion = r, this._mixBufferRegionAdditive = i, this._setIdentity = a, this._origIndex = 3, this._addIndex = 4, this.cumulativeWeight = 0, this.cumulativeWeightAdditive = 0, this.useCount = 0, this.referenceCount = 0;
	}
	accumulate(e, t) {
		let n = this.buffer, r = this.valueSize, i = e * r + r, a = this.cumulativeWeight;
		if (a === 0) {
			for (let e = 0; e !== r; ++e) n[i + e] = n[e];
			a = t;
		} else {
			a += t;
			let e = t / a;
			this._mixBufferRegion(n, i, 0, e, r);
		}
		this.cumulativeWeight = a;
	}
	accumulateAdditive(e) {
		let t = this.buffer, n = this.valueSize, r = n * this._addIndex;
		this.cumulativeWeightAdditive === 0 && this._setIdentity(), this._mixBufferRegionAdditive(t, r, 0, e, n), this.cumulativeWeightAdditive += e;
	}
	apply(e) {
		let t = this.valueSize, n = this.buffer, r = e * t + t, i = this.cumulativeWeight, a = this.cumulativeWeightAdditive, o = this.binding;
		if (this.cumulativeWeight = 0, this.cumulativeWeightAdditive = 0, i < 1) {
			let e = t * this._origIndex;
			this._mixBufferRegion(n, r, e, 1 - i, t);
		}
		a > 0 && this._mixBufferRegionAdditive(n, r, this._addIndex * t, 1, t);
		for (let e = t, i = t + t; e !== i; ++e) if (n[e] !== n[e + t]) {
			o.setValue(n, r);
			break;
		}
	}
	saveOriginalState() {
		let e = this.binding, t = this.buffer, n = this.valueSize, r = n * this._origIndex;
		e.getValue(t, r);
		for (let e = n, i = r; e !== i; ++e) t[e] = t[r + e % n];
		this._setIdentity(), this.cumulativeWeight = 0, this.cumulativeWeightAdditive = 0;
	}
	restoreOriginalState() {
		let e = this.valueSize * 3;
		this.binding.setValue(this.buffer, e);
	}
	_setAdditiveIdentityNumeric() {
		let e = this._addIndex * this.valueSize, t = e + this.valueSize;
		for (let n = e; n < t; n++) this.buffer[n] = 0;
	}
	_setAdditiveIdentityQuaternion() {
		this._setAdditiveIdentityNumeric(), this.buffer[this._addIndex * this.valueSize + 3] = 1;
	}
	_setAdditiveIdentityOther() {
		let e = this._origIndex * this.valueSize, t = this._addIndex * this.valueSize;
		for (let n = 0; n < this.valueSize; n++) this.buffer[t + n] = this.buffer[e + n];
	}
	_select(e, t, n, r, i) {
		if (r >= .5) for (let r = 0; r !== i; ++r) e[t + r] = e[n + r];
	}
	_slerp(e, t, n, r) {
		Be.slerpFlat(e, t, e, t, e, n, r);
	}
	_slerpAdditive(e, t, n, r, i) {
		let a = this._workIndex * i;
		Be.multiplyQuaternionsFlat(e, a, e, t, e, n), Be.slerpFlat(e, t, e, t, e, a, r);
	}
	_lerp(e, t, n, r, i) {
		let a = 1 - r;
		for (let o = 0; o !== i; ++o) {
			let i = t + o;
			e[i] = e[i] * a + e[n + o] * r;
		}
	}
	_lerpAdditive(e, t, n, r, i) {
		for (let a = 0; a !== i; ++a) {
			let i = t + a;
			e[i] = e[i] + e[n + a] * r;
		}
	}
}, gl = "\\[\\]\\.:\\/", _l = /* @__PURE__ */ RegExp("[\\[\\]\\.:\\/]", "g"), vl = "[^\\[\\]\\.:\\/]", yl = "[^" + gl.replace("\\.", "") + "]", bl = "((?:WC+[\\/:])*)".replace("WC", vl), xl = "(WCOD+)?".replace("WCOD", yl), Sl = "(?:\\.(WC+)(?:\\[(.+)\\])?)?".replace("WC", vl), Cl = "\\.(WC+)(?:\\[(.+)\\])?".replace("WC", vl), wl = RegExp("^" + bl + xl + Sl + Cl + "$"), Tl = [
	"material",
	"materials",
	"bones"
], El = class {
	constructor(e, t, n) {
		let r = n || Q.parseTrackName(t);
		this._targetGroup = e, this._bindings = e.subscribe_(t, r);
	}
	getValue(e, t) {
		this.bind();
		let n = this._targetGroup.nCachedObjects_, r = this._bindings[n];
		r !== void 0 && r.getValue(e, t);
	}
	setValue(e, t) {
		let n = this._bindings;
		for (let r = this._targetGroup.nCachedObjects_, i = n.length; r !== i; ++r) n[r].setValue(e, t);
	}
	bind() {
		let e = this._bindings;
		for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].bind();
	}
	unbind() {
		let e = this._bindings;
		for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].unbind();
	}
}, Q = class e {
	constructor(t, n, r) {
		this.path = n, this.parsedPath = r || e.parseTrackName(n), this.node = e.findNode(t, this.parsedPath.nodeName) || t, this.rootNode = t, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
	}
	static create(t, n, r) {
		return t && t.isAnimationObjectGroup ? new e.Composite(t, n, r) : new e(t, n, r);
	}
	static sanitizeNodeName(e) {
		return e.replace(/\s/g, "_").replace(_l, "");
	}
	static parseTrackName(e) {
		let t = wl.exec(e);
		if (!t) throw Error("PropertyBinding: Cannot parse trackName: " + e);
		let n = {
			nodeName: t[2],
			objectName: t[3],
			objectIndex: t[4],
			propertyName: t[5],
			propertyIndex: t[6]
		}, r = n.nodeName && n.nodeName.lastIndexOf(".");
		if (r !== void 0 && r !== -1) {
			let e = n.nodeName.substring(r + 1);
			Tl.indexOf(e) !== -1 && (n.nodeName = n.nodeName.substring(0, r), n.objectName = e);
		}
		if (n.propertyName === null || n.propertyName.length === 0) throw Error("PropertyBinding: can not parse propertyName from trackName: " + e);
		return n;
	}
	static findNode(e, t) {
		if (!t || t === "" || t === "." || t === -1 || t === e.name || t === e.uuid) return e;
		if (e.skeleton) {
			let n = e.skeleton.getBoneByName(t);
			if (n !== void 0) return n;
		}
		if (e.children) {
			let n = function(e) {
				for (let r = 0; r < e.length; r++) {
					let i = e[r];
					if (i.name === t || i.uuid === t) return i;
					let a = n(i.children);
					if (a) return a;
				}
				return null;
			}, r = n(e.children);
			if (r) return r;
		}
		return null;
	}
	_getValue_unavailable() {}
	_setValue_unavailable() {}
	_getValue_direct(e, t) {
		e[t] = this.node[this.propertyName];
	}
	_getValue_array(e, t) {
		let n = this.resolvedProperty;
		for (let r = 0, i = n.length; r !== i; ++r) e[t++] = n[r];
	}
	_getValue_arrayElement(e, t) {
		e[t] = this.resolvedProperty[this.propertyIndex];
	}
	_getValue_toArray(e, t) {
		this.resolvedProperty.toArray(e, t);
	}
	_setValue_direct(e, t) {
		this.targetObject[this.propertyName] = e[t];
	}
	_setValue_direct_setNeedsUpdate(e, t) {
		this.targetObject[this.propertyName] = e[t], this.targetObject.needsUpdate = !0;
	}
	_setValue_direct_setMatrixWorldNeedsUpdate(e, t) {
		this.targetObject[this.propertyName] = e[t], this.targetObject.matrixWorldNeedsUpdate = !0;
	}
	_setValue_array(e, t) {
		let n = this.resolvedProperty;
		for (let r = 0, i = n.length; r !== i; ++r) n[r] = e[t++];
	}
	_setValue_array_setNeedsUpdate(e, t) {
		let n = this.resolvedProperty;
		for (let r = 0, i = n.length; r !== i; ++r) n[r] = e[t++];
		this.targetObject.needsUpdate = !0;
	}
	_setValue_array_setMatrixWorldNeedsUpdate(e, t) {
		let n = this.resolvedProperty;
		for (let r = 0, i = n.length; r !== i; ++r) n[r] = e[t++];
		this.targetObject.matrixWorldNeedsUpdate = !0;
	}
	_setValue_arrayElement(e, t) {
		this.resolvedProperty[this.propertyIndex] = e[t];
	}
	_setValue_arrayElement_setNeedsUpdate(e, t) {
		this.resolvedProperty[this.propertyIndex] = e[t], this.targetObject.needsUpdate = !0;
	}
	_setValue_arrayElement_setMatrixWorldNeedsUpdate(e, t) {
		this.resolvedProperty[this.propertyIndex] = e[t], this.targetObject.matrixWorldNeedsUpdate = !0;
	}
	_setValue_fromArray(e, t) {
		this.resolvedProperty.fromArray(e, t);
	}
	_setValue_fromArray_setNeedsUpdate(e, t) {
		this.resolvedProperty.fromArray(e, t), this.targetObject.needsUpdate = !0;
	}
	_setValue_fromArray_setMatrixWorldNeedsUpdate(e, t) {
		this.resolvedProperty.fromArray(e, t), this.targetObject.matrixWorldNeedsUpdate = !0;
	}
	_getValue_unbound(e, t) {
		this.bind(), this.getValue(e, t);
	}
	_setValue_unbound(e, t) {
		this.bind(), this.setValue(e, t);
	}
	bind() {
		let t = this.node, n = this.parsedPath, r = n.objectName, i = n.propertyName, a = n.propertyIndex;
		if (t || (t = e.findNode(this.rootNode, n.nodeName) || this.rootNode, this.node = t), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable, !t) {
			console.error("THREE.PropertyBinding: Trying to update node for track: " + this.path + " but it wasn't found.");
			return;
		}
		if (r) {
			let e = n.objectIndex;
			switch (r) {
				case "materials":
					if (!t.material) {
						console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.", this);
						return;
					}
					if (!t.material.materials) {
						console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
						return;
					}
					t = t.material.materials;
					break;
				case "bones":
					if (!t.skeleton) {
						console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
						return;
					}
					t = t.skeleton.bones;
					for (let n = 0; n < t.length; n++) if (t[n].name === e) {
						e = n;
						break;
					}
					break;
				default:
					if (t[r] === void 0) {
						console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.", this);
						return;
					}
					t = t[r];
			}
			if (e !== void 0) {
				if (t[e] === void 0) {
					console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, t);
					return;
				}
				t = t[e];
			}
		}
		let o = t[i];
		if (o === void 0) {
			let e = n.nodeName;
			console.error("THREE.PropertyBinding: Trying to update property for track: " + e + "." + i + " but it wasn't found.", t);
			return;
		}
		let s = this.Versioning.None;
		this.targetObject = t, t.needsUpdate === void 0 ? t.matrixWorldNeedsUpdate !== void 0 && (s = this.Versioning.MatrixWorldNeedsUpdate) : s = this.Versioning.NeedsUpdate;
		let c = this.BindingType.Direct;
		if (a !== void 0) {
			if (i === "morphTargetInfluences") {
				if (!t.geometry) {
					console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
					return;
				}
				if (t.geometry.isBufferGeometry) {
					if (!t.geometry.morphAttributes) {
						console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
						return;
					}
					t.morphTargetDictionary[a] !== void 0 && (a = t.morphTargetDictionary[a]);
				} else {
					console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences on THREE.Geometry. Use THREE.BufferGeometry instead.", this);
					return;
				}
			}
			c = this.BindingType.ArrayElement, this.resolvedProperty = o, this.propertyIndex = a;
		} else o.fromArray !== void 0 && o.toArray !== void 0 ? (c = this.BindingType.HasFromToArray, this.resolvedProperty = o) : Array.isArray(o) ? (c = this.BindingType.EntireArray, this.resolvedProperty = o) : this.propertyName = i;
		this.getValue = this.GetterByBindingType[c], this.setValue = this.SetterByBindingTypeAndVersioning[c][s];
	}
	unbind() {
		this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
	}
};
Q.Composite = El, Q.prototype.BindingType = {
	Direct: 0,
	EntireArray: 1,
	ArrayElement: 2,
	HasFromToArray: 3
}, Q.prototype.Versioning = {
	None: 0,
	NeedsUpdate: 1,
	MatrixWorldNeedsUpdate: 2
}, Q.prototype.GetterByBindingType = [
	Q.prototype._getValue_direct,
	Q.prototype._getValue_array,
	Q.prototype._getValue_arrayElement,
	Q.prototype._getValue_toArray
], Q.prototype.SetterByBindingTypeAndVersioning = [
	[
		Q.prototype._setValue_direct,
		Q.prototype._setValue_direct_setNeedsUpdate,
		Q.prototype._setValue_direct_setMatrixWorldNeedsUpdate
	],
	[
		Q.prototype._setValue_array,
		Q.prototype._setValue_array_setNeedsUpdate,
		Q.prototype._setValue_array_setMatrixWorldNeedsUpdate
	],
	[
		Q.prototype._setValue_arrayElement,
		Q.prototype._setValue_arrayElement_setNeedsUpdate,
		Q.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate
	],
	[
		Q.prototype._setValue_fromArray,
		Q.prototype._setValue_fromArray_setNeedsUpdate,
		Q.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate
	]
];
var Dl = class {
	constructor() {
		this.uuid = Te(), this._objects = Array.prototype.slice.call(arguments), this.nCachedObjects_ = 0;
		let e = {};
		this._indicesByUUID = e;
		for (let t = 0, n = arguments.length; t !== n; ++t) e[arguments[t].uuid] = t;
		this._paths = [], this._parsedPaths = [], this._bindings = [], this._bindingsIndicesByPath = {};
		let t = this;
		this.stats = {
			objects: {
				get total() {
					return t._objects.length;
				},
				get inUse() {
					return this.total - t.nCachedObjects_;
				}
			},
			get bindingsPerObject() {
				return t._bindings.length;
			}
		};
	}
	add() {
		let e = this._objects, t = this._indicesByUUID, n = this._paths, r = this._parsedPaths, i = this._bindings, a = i.length, o, s = e.length, c = this.nCachedObjects_;
		for (let l = 0, u = arguments.length; l !== u; ++l) {
			let u = arguments[l], d = u.uuid, f = t[d];
			if (f === void 0) {
				f = s++, t[d] = f, e.push(u);
				for (let e = 0, t = a; e !== t; ++e) i[e].push(new Q(u, n[e], r[e]));
			} else if (f < c) {
				o = e[f];
				let s = --c, l = e[s];
				t[l.uuid] = f, e[f] = l, t[d] = s, e[s] = u;
				for (let e = 0, t = a; e !== t; ++e) {
					let t = i[e], a = t[s], o = t[f];
					t[f] = a, o === void 0 && (o = new Q(u, n[e], r[e])), t[s] = o;
				}
			} else e[f] !== o && console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.");
		}
		this.nCachedObjects_ = c;
	}
	remove() {
		let e = this._objects, t = this._indicesByUUID, n = this._bindings, r = n.length, i = this.nCachedObjects_;
		for (let a = 0, o = arguments.length; a !== o; ++a) {
			let o = arguments[a], s = o.uuid, c = t[s];
			if (c !== void 0 && c >= i) {
				let a = i++, l = e[a];
				t[l.uuid] = c, e[c] = l, t[s] = a, e[a] = o;
				for (let e = 0, t = r; e !== t; ++e) {
					let t = n[e], r = t[a], i = t[c];
					t[c] = r, t[a] = i;
				}
			}
		}
		this.nCachedObjects_ = i;
	}
	uncache() {
		let e = this._objects, t = this._indicesByUUID, n = this._bindings, r = n.length, i = this.nCachedObjects_, a = e.length;
		for (let o = 0, s = arguments.length; o !== s; ++o) {
			let s = arguments[o].uuid, c = t[s];
			if (c !== void 0) {
				if (delete t[s], c < i) {
					let o = --i, s = e[o], l = --a, u = e[l];
					t[s.uuid] = c, e[c] = s, t[u.uuid] = o, e[o] = u, e.pop();
					for (let e = 0, t = r; e !== t; ++e) {
						let t = n[e], r = t[o], i = t[l];
						t[c] = r, t[o] = i, t.pop();
					}
				} else {
					let i = --a, o = e[i];
					i > 0 && (t[o.uuid] = c), e[c] = o, e.pop();
					for (let e = 0, t = r; e !== t; ++e) {
						let t = n[e];
						t[c] = t[i], t.pop();
					}
				}
			}
		}
		this.nCachedObjects_ = i;
	}
	subscribe_(e, t) {
		let n = this._bindingsIndicesByPath, r = n[e], i = this._bindings;
		if (r !== void 0) return i[r];
		let a = this._paths, o = this._parsedPaths, s = this._objects, c = s.length, l = this.nCachedObjects_, u = Array(c);
		r = i.length, n[e] = r, a.push(e), o.push(t), i.push(u);
		for (let n = l, r = s.length; n !== r; ++n) {
			let r = s[n];
			u[n] = new Q(r, e, t);
		}
		return u;
	}
	unsubscribe_(e) {
		let t = this._bindingsIndicesByPath, n = t[e];
		if (n !== void 0) {
			let r = this._paths, i = this._parsedPaths, a = this._bindings, o = a.length - 1, s = a[o], c = e[o];
			t[c] = n, a[n] = s, a.pop(), i[n] = i[o], i.pop(), r[n] = r[o], r.pop();
		}
	}
};
Dl.prototype.isAnimationObjectGroup = !0;
var Ol = class {
	constructor(e, t, n = null, r = t.blendMode) {
		this._mixer = e, this._clip = t, this._localRoot = n, this.blendMode = r;
		let i = t.tracks, a = i.length, o = Array(a), s = {
			endingStart: ce,
			endingEnd: ce
		};
		for (let e = 0; e !== a; ++e) {
			let t = i[e].createInterpolant(null);
			o[e] = t, t.settings = s;
		}
		this._interpolantSettings = s, this._interpolants = o, this._propertyBindings = Array(a), this._cacheIndex = null, this._byClipCacheIndex = null, this._timeScaleInterpolant = null, this._weightInterpolant = null, this.loop = ae, this._loopCount = -1, this._startTime = null, this.time = 0, this.timeScale = 1, this._effectiveTimeScale = 1, this.weight = 1, this._effectiveWeight = 1, this.repetitions = 1e400, this.paused = !1, this.enabled = !0, this.clampWhenFinished = !1, this.zeroSlopeAtStart = !0, this.zeroSlopeAtEnd = !0;
	}
	play() {
		return this._mixer._activateAction(this), this;
	}
	stop() {
		return this._mixer._deactivateAction(this), this.reset();
	}
	reset() {
		return this.paused = !1, this.enabled = !0, this.time = 0, this._loopCount = -1, this._startTime = null, this.stopFading().stopWarping();
	}
	isRunning() {
		return this.enabled && !this.paused && this.timeScale !== 0 && this._startTime === null && this._mixer._isActiveAction(this);
	}
	isScheduled() {
		return this._mixer._isActiveAction(this);
	}
	startAt(e) {
		return this._startTime = e, this;
	}
	setLoop(e, t) {
		return this.loop = e, this.repetitions = t, this;
	}
	setEffectiveWeight(e) {
		return this.weight = e, this._effectiveWeight = this.enabled ? e : 0, this.stopFading();
	}
	getEffectiveWeight() {
		return this._effectiveWeight;
	}
	fadeIn(e) {
		return this._scheduleFading(e, 0, 1);
	}
	fadeOut(e) {
		return this._scheduleFading(e, 1, 0);
	}
	crossFadeFrom(e, t, n) {
		if (e.fadeOut(t), this.fadeIn(t), n) {
			let n = this._clip.duration, r = e._clip.duration, i = r / n, a = n / r;
			e.warp(1, i, t), this.warp(a, 1, t);
		}
		return this;
	}
	crossFadeTo(e, t, n) {
		return e.crossFadeFrom(this, t, n);
	}
	stopFading() {
		let e = this._weightInterpolant;
		return e !== null && (this._weightInterpolant = null, this._mixer._takeBackControlInterpolant(e)), this;
	}
	setEffectiveTimeScale(e) {
		return this.timeScale = e, this._effectiveTimeScale = this.paused ? 0 : e, this.stopWarping();
	}
	getEffectiveTimeScale() {
		return this._effectiveTimeScale;
	}
	setDuration(e) {
		return this.timeScale = this._clip.duration / e, this.stopWarping();
	}
	syncWith(e) {
		return this.time = e.time, this.timeScale = e.timeScale, this.stopWarping();
	}
	halt(e) {
		return this.warp(this._effectiveTimeScale, 0, e);
	}
	warp(e, t, n) {
		let r = this._mixer, i = r.time, a = this.timeScale, o = this._timeScaleInterpolant;
		o === null && (o = r._lendControlInterpolant(), this._timeScaleInterpolant = o);
		let s = o.parameterPositions, c = o.sampleValues;
		return s[0] = i, s[1] = i + n, c[0] = e / a, c[1] = t / a, this;
	}
	stopWarping() {
		let e = this._timeScaleInterpolant;
		return e !== null && (this._timeScaleInterpolant = null, this._mixer._takeBackControlInterpolant(e)), this;
	}
	getMixer() {
		return this._mixer;
	}
	getClip() {
		return this._clip;
	}
	getRoot() {
		return this._localRoot || this._mixer._root;
	}
	_update(e, t, n, r) {
		if (!this.enabled) {
			this._updateWeight(e);
			return;
		}
		let i = this._startTime;
		if (i !== null) {
			let r = (e - i) * n;
			if (r < 0 || n === 0) return;
			this._startTime = null, t = n * r;
		}
		t *= this._updateTimeScale(e);
		let a = this._updateTime(t), o = this._updateWeight(e);
		if (o > 0) {
			let e = this._interpolants, t = this._propertyBindings;
			switch (this.blendMode) {
				case F:
					for (let n = 0, r = e.length; n !== r; ++n) e[n].evaluate(a), t[n].accumulateAdditive(o);
					break;
				case P:
				default: for (let n = 0, i = e.length; n !== i; ++n) e[n].evaluate(a), t[n].accumulate(r, o);
			}
		}
	}
	_updateWeight(e) {
		let t = 0;
		if (this.enabled) {
			t = this.weight;
			let n = this._weightInterpolant;
			if (n !== null) {
				let r = n.evaluate(e)[0];
				t *= r, e > n.parameterPositions[1] && (this.stopFading(), r === 0 && (this.enabled = !1));
			}
		}
		return this._effectiveWeight = t, t;
	}
	_updateTimeScale(e) {
		let t = 0;
		if (!this.paused) {
			t = this.timeScale;
			let n = this._timeScaleInterpolant;
			if (n !== null) {
				let r = n.evaluate(e)[0];
				t *= r, e > n.parameterPositions[1] && (this.stopWarping(), t === 0 ? this.paused = !0 : this.timeScale = t);
			}
		}
		return this._effectiveTimeScale = t, t;
	}
	_updateTime(e) {
		let t = this._clip.duration, n = this.loop, r = this.time + e, i = this._loopCount, a = n === oe;
		if (e === 0) return i === -1 ? r : a && (i & 1) == 1 ? t - r : r;
		if (n === 2200) {
			i === -1 && (this._loopCount = 0, this._setEndings(!0, !0, !1));
			e: {
				if (r >= t) r = t;
				else if (r < 0) r = 0;
				else {
					this.time = r;
					break e;
				}
				this.clampWhenFinished ? this.paused = !0 : this.enabled = !1, this.time = r, this._mixer.dispatchEvent({
					type: "finished",
					action: this,
					direction: e < 0 ? -1 : 1
				});
			}
		} else {
			if (i === -1 && (e >= 0 ? (i = 0, this._setEndings(!0, this.repetitions === 0, a)) : this._setEndings(this.repetitions === 0, !0, a)), r >= t || r < 0) {
				let n = Math.floor(r / t);
				r -= t * n, i += Math.abs(n);
				let o = this.repetitions - i;
				if (o <= 0) this.clampWhenFinished ? this.paused = !0 : this.enabled = !1, r = e > 0 ? t : 0, this.time = r, this._mixer.dispatchEvent({
					type: "finished",
					action: this,
					direction: e > 0 ? 1 : -1
				});
				else {
					if (o === 1) {
						let t = e < 0;
						this._setEndings(t, !t, a);
					} else this._setEndings(!1, !1, a);
					this._loopCount = i, this.time = r, this._mixer.dispatchEvent({
						type: "loop",
						action: this,
						loopDelta: n
					});
				}
			} else this.time = r;
			if (a && (i & 1) == 1) return t - r;
		}
		return r;
	}
	_setEndings(e, t, n) {
		let r = this._interpolantSettings;
		n ? (r.endingStart = N, r.endingEnd = N) : (r.endingStart = e ? this.zeroSlopeAtStart ? N : ce : le, r.endingEnd = t ? this.zeroSlopeAtEnd ? N : ce : le);
	}
	_scheduleFading(e, t, n) {
		let r = this._mixer, i = r.time, a = this._weightInterpolant;
		a === null && (a = r._lendControlInterpolant(), this._weightInterpolant = a);
		let o = a.parameterPositions, s = a.sampleValues;
		return o[0] = i, s[0] = t, o[1] = i + e, s[1] = n, this;
	}
}, kl = class extends Se {
	constructor(e) {
		super(), this._root = e, this._initMemoryManager(), this._accuIndex = 0, this.time = 0, this.timeScale = 1;
	}
	_bindAction(e, t) {
		let n = e._localRoot || this._root, r = e._clip.tracks, i = r.length, a = e._propertyBindings, o = e._interpolants, s = n.uuid, c = this._bindingsByRootAndName, l = c[s];
		l === void 0 && (l = {}, c[s] = l);
		for (let e = 0; e !== i; ++e) {
			let i = r[e], c = i.name, u = l[c];
			if (u !== void 0) a[e] = u;
			else {
				if (u = a[e], u !== void 0) {
					u._cacheIndex === null && (++u.referenceCount, this._addInactiveBinding(u, s, c));
					continue;
				}
				let r = t && t._propertyBindings[e].binding.parsedPath;
				u = new hl(Q.create(n, c, r), i.ValueTypeName, i.getValueSize()), ++u.referenceCount, this._addInactiveBinding(u, s, c), a[e] = u;
			}
			o[e].resultBuffer = u.buffer;
		}
	}
	_activateAction(e) {
		if (!this._isActiveAction(e)) {
			if (e._cacheIndex === null) {
				let t = (e._localRoot || this._root).uuid, n = e._clip.uuid, r = this._actionsByClip[n];
				this._bindAction(e, r && r.knownActions[0]), this._addInactiveAction(e, n, t);
			}
			let t = e._propertyBindings;
			for (let e = 0, n = t.length; e !== n; ++e) {
				let n = t[e];
				n.useCount++ === 0 && (this._lendBinding(n), n.saveOriginalState());
			}
			this._lendAction(e);
		}
	}
	_deactivateAction(e) {
		if (this._isActiveAction(e)) {
			let t = e._propertyBindings;
			for (let e = 0, n = t.length; e !== n; ++e) {
				let n = t[e];
				--n.useCount === 0 && (n.restoreOriginalState(), this._takeBackBinding(n));
			}
			this._takeBackAction(e);
		}
	}
	_initMemoryManager() {
		this._actions = [], this._nActiveActions = 0, this._actionsByClip = {}, this._bindings = [], this._nActiveBindings = 0, this._bindingsByRootAndName = {}, this._controlInterpolants = [], this._nActiveControlInterpolants = 0;
		let e = this;
		this.stats = {
			actions: {
				get total() {
					return e._actions.length;
				},
				get inUse() {
					return e._nActiveActions;
				}
			},
			bindings: {
				get total() {
					return e._bindings.length;
				},
				get inUse() {
					return e._nActiveBindings;
				}
			},
			controlInterpolants: {
				get total() {
					return e._controlInterpolants.length;
				},
				get inUse() {
					return e._nActiveControlInterpolants;
				}
			}
		};
	}
	_isActiveAction(e) {
		let t = e._cacheIndex;
		return t !== null && t < this._nActiveActions;
	}
	_addInactiveAction(e, t, n) {
		let r = this._actions, i = this._actionsByClip, a = i[t];
		if (a === void 0) a = {
			knownActions: [e],
			actionByRoot: {}
		}, e._byClipCacheIndex = 0, i[t] = a;
		else {
			let t = a.knownActions;
			e._byClipCacheIndex = t.length, t.push(e);
		}
		e._cacheIndex = r.length, r.push(e), a.actionByRoot[n] = e;
	}
	_removeInactiveAction(e) {
		let t = this._actions, n = t[t.length - 1], r = e._cacheIndex;
		n._cacheIndex = r, t[r] = n, t.pop(), e._cacheIndex = null;
		let i = e._clip.uuid, a = this._actionsByClip, o = a[i], s = o.knownActions, c = s[s.length - 1], l = e._byClipCacheIndex;
		c._byClipCacheIndex = l, s[l] = c, s.pop(), e._byClipCacheIndex = null;
		let u = o.actionByRoot, d = (e._localRoot || this._root).uuid;
		delete u[d], s.length === 0 && delete a[i], this._removeInactiveBindingsForAction(e);
	}
	_removeInactiveBindingsForAction(e) {
		let t = e._propertyBindings;
		for (let e = 0, n = t.length; e !== n; ++e) {
			let n = t[e];
			--n.referenceCount === 0 && this._removeInactiveBinding(n);
		}
	}
	_lendAction(e) {
		let t = this._actions, n = e._cacheIndex, r = this._nActiveActions++, i = t[r];
		e._cacheIndex = r, t[r] = e, i._cacheIndex = n, t[n] = i;
	}
	_takeBackAction(e) {
		let t = this._actions, n = e._cacheIndex, r = --this._nActiveActions, i = t[r];
		e._cacheIndex = r, t[r] = e, i._cacheIndex = n, t[n] = i;
	}
	_addInactiveBinding(e, t, n) {
		let r = this._bindingsByRootAndName, i = this._bindings, a = r[t];
		a === void 0 && (a = {}, r[t] = a), a[n] = e, e._cacheIndex = i.length, i.push(e);
	}
	_removeInactiveBinding(e) {
		let t = this._bindings, n = e.binding, r = n.rootNode.uuid, i = n.path, a = this._bindingsByRootAndName, o = a[r], s = t[t.length - 1], c = e._cacheIndex;
		s._cacheIndex = c, t[c] = s, t.pop(), delete o[i], Object.keys(o).length === 0 && delete a[r];
	}
	_lendBinding(e) {
		let t = this._bindings, n = e._cacheIndex, r = this._nActiveBindings++, i = t[r];
		e._cacheIndex = r, t[r] = e, i._cacheIndex = n, t[n] = i;
	}
	_takeBackBinding(e) {
		let t = this._bindings, n = e._cacheIndex, r = --this._nActiveBindings, i = t[r];
		e._cacheIndex = r, t[r] = e, i._cacheIndex = n, t[n] = i;
	}
	_lendControlInterpolant() {
		let e = this._controlInterpolants, t = this._nActiveControlInterpolants++, n = e[t];
		return n === void 0 && (n = new zs(/* @__PURE__ */ new Float32Array(2), /* @__PURE__ */ new Float32Array(2), 1, this._controlInterpolantsResultBuffer), n.__cacheIndex = t, e[t] = n), n;
	}
	_takeBackControlInterpolant(e) {
		let t = this._controlInterpolants, n = e.__cacheIndex, r = --this._nActiveControlInterpolants, i = t[r];
		e.__cacheIndex = r, t[r] = e, i.__cacheIndex = n, t[n] = i;
	}
	clipAction(e, t, n) {
		let r = t || this._root, i = r.uuid, a = typeof e == "string" ? Ys.findByName(r, e) : e, o = a === null ? e : a.uuid, s = this._actionsByClip[o], c = null;
		if (n === void 0 && (n = a === null ? P : a.blendMode), s !== void 0) {
			let e = s.actionByRoot[i];
			if (e !== void 0 && e.blendMode === n) return e;
			c = s.knownActions[0], a === null && (a = c._clip);
		}
		if (a === null) return null;
		let l = new Ol(this, a, t, n);
		return this._bindAction(l, c), this._addInactiveAction(l, o, i), l;
	}
	existingAction(e, t) {
		let n = t || this._root, r = n.uuid, i = typeof e == "string" ? Ys.findByName(n, e) : e, a = i ? i.uuid : e, o = this._actionsByClip[a];
		return o === void 0 ? null : o.actionByRoot[r] || null;
	}
	stopAllAction() {
		let e = this._actions, t = this._nActiveActions;
		for (let n = t - 1; n >= 0; --n) e[n].stop();
		return this;
	}
	update(e) {
		e *= this.timeScale;
		let t = this._actions, n = this._nActiveActions, r = this.time += e, i = Math.sign(e), a = this._accuIndex ^= 1;
		for (let o = 0; o !== n; ++o) t[o]._update(r, e, i, a);
		let o = this._bindings, s = this._nActiveBindings;
		for (let e = 0; e !== s; ++e) o[e].apply(a);
		return this;
	}
	setTime(e) {
		this.time = 0;
		for (let e = 0; e < this._actions.length; e++) this._actions[e].time = 0;
		return this.update(e);
	}
	getRoot() {
		return this._root;
	}
	uncacheClip(e) {
		let t = this._actions, n = e.uuid, r = this._actionsByClip, i = r[n];
		if (i !== void 0) {
			let e = i.knownActions;
			for (let n = 0, r = e.length; n !== r; ++n) {
				let r = e[n];
				this._deactivateAction(r);
				let i = r._cacheIndex, a = t[t.length - 1];
				r._cacheIndex = null, r._byClipCacheIndex = null, a._cacheIndex = i, t[i] = a, t.pop(), this._removeInactiveBindingsForAction(r);
			}
			delete r[n];
		}
	}
	uncacheRoot(e) {
		let t = e.uuid, n = this._actionsByClip;
		for (let e in n) {
			let r = n[e].actionByRoot[t];
			r !== void 0 && (this._deactivateAction(r), this._removeInactiveAction(r));
		}
		let r = this._bindingsByRootAndName[t];
		if (r !== void 0) for (let e in r) {
			let t = r[e];
			t.restoreOriginalState(), this._removeInactiveBinding(t);
		}
	}
	uncacheAction(e, t) {
		let n = this.existingAction(e, t);
		n !== null && (this._deactivateAction(n), this._removeInactiveAction(n));
	}
};
kl.prototype._controlInterpolantsResultBuffer = /* @__PURE__ */ new Float32Array(1);
var Al = class e {
	constructor(e) {
		typeof e == "string" && (console.warn("THREE.Uniform: Type parameter is no longer needed."), e = arguments[1]), this.value = e;
	}
	clone() {
		return new e(this.value.clone === void 0 ? this.value : this.value.clone());
	}
}, jl = class extends za {
	constructor(e, t, n = 1) {
		super(e, t), this.meshPerAttribute = n || 1;
	}
	copy(e) {
		return super.copy(e), this.meshPerAttribute = e.meshPerAttribute, this;
	}
	clone(e) {
		let t = super.clone(e);
		return t.meshPerAttribute = this.meshPerAttribute, t;
	}
	toJSON(e) {
		let t = super.toJSON(e);
		return t.isInstancedInterleavedBuffer = !0, t.meshPerAttribute = this.meshPerAttribute, t;
	}
};
jl.prototype.isInstancedInterleavedBuffer = !0;
var Ml = class {
	constructor(e, t, n, r, i) {
		this.buffer = e, this.type = t, this.itemSize = n, this.elementSize = r, this.count = i, this.version = 0;
	}
	set needsUpdate(e) {
		e === !0 && this.version++;
	}
	setBuffer(e) {
		return this.buffer = e, this;
	}
	setType(e, t) {
		return this.type = e, this.elementSize = t, this;
	}
	setItemSize(e) {
		return this.itemSize = e, this;
	}
	setCount(e) {
		return this.count = e, this;
	}
};
Ml.prototype.isGLBufferAttribute = !0;
var Nl = /*@__PURE__*/ new R(), Pl = class {
	constructor(e = new R(1e400, 1e400), t = new R(-1e400, -1e400)) {
		this.min = e, this.max = t;
	}
	set(e, t) {
		return this.min.copy(e), this.max.copy(t), this;
	}
	setFromPoints(e) {
		this.makeEmpty();
		for (let t = 0, n = e.length; t < n; t++) this.expandByPoint(e[t]);
		return this;
	}
	setFromCenterAndSize(e, t) {
		let n = Nl.copy(t).multiplyScalar(.5);
		return this.min.copy(e).sub(n), this.max.copy(e).add(n), this;
	}
	clone() {
		return new this.constructor().copy(this);
	}
	copy(e) {
		return this.min.copy(e.min), this.max.copy(e.max), this;
	}
	makeEmpty() {
		return this.min.x = this.min.y = 1e400, this.max.x = this.max.y = -1e400, this;
	}
	isEmpty() {
		return this.max.x < this.min.x || this.max.y < this.min.y;
	}
	getCenter(e) {
		return e === void 0 && (console.warn("THREE.Box2: .getCenter() target is now required"), e = new R()), this.isEmpty() ? e.set(0, 0) : e.addVectors(this.min, this.max).multiplyScalar(.5);
	}
	getSize(e) {
		return e === void 0 && (console.warn("THREE.Box2: .getSize() target is now required"), e = new R()), this.isEmpty() ? e.set(0, 0) : e.subVectors(this.max, this.min);
	}
	expandByPoint(e) {
		return this.min.min(e), this.max.max(e), this;
	}
	expandByVector(e) {
		return this.min.sub(e), this.max.add(e), this;
	}
	expandByScalar(e) {
		return this.min.addScalar(-e), this.max.addScalar(e), this;
	}
	containsPoint(e) {
		return !(e.x < this.min.x || e.x > this.max.x || e.y < this.min.y || e.y > this.max.y);
	}
	containsBox(e) {
		return this.min.x <= e.min.x && e.max.x <= this.max.x && this.min.y <= e.min.y && e.max.y <= this.max.y;
	}
	getParameter(e, t) {
		return t === void 0 && (console.warn("THREE.Box2: .getParameter() target is now required"), t = new R()), t.set((e.x - this.min.x) / (this.max.x - this.min.x), (e.y - this.min.y) / (this.max.y - this.min.y));
	}
	intersectsBox(e) {
		return !(e.max.x < this.min.x || e.min.x > this.max.x || e.max.y < this.min.y || e.min.y > this.max.y);
	}
	clampPoint(e, t) {
		return t === void 0 && (console.warn("THREE.Box2: .clampPoint() target is now required"), t = new R()), t.copy(e).clamp(this.min, this.max);
	}
	distanceToPoint(e) {
		return Nl.copy(e).clamp(this.min, this.max).sub(e).length();
	}
	intersect(e) {
		return this.min.max(e.min), this.max.min(e.max), this;
	}
	union(e) {
		return this.min.min(e.min), this.max.max(e.max), this;
	}
	translate(e) {
		return this.min.add(e), this.max.add(e), this;
	}
	equals(e) {
		return e.min.equals(this.min) && e.max.equals(this.max);
	}
};
Pl.prototype.isBox2 = !0;
var Fl = /*@__PURE__*/ new B(), Il = /*@__PURE__*/ new B(), Ll = class {
	constructor(e = new B(), t = new B()) {
		this.start = e, this.end = t;
	}
	set(e, t) {
		return this.start.copy(e), this.end.copy(t), this;
	}
	copy(e) {
		return this.start.copy(e.start), this.end.copy(e.end), this;
	}
	getCenter(e) {
		return e === void 0 && (console.warn("THREE.Line3: .getCenter() target is now required"), e = new B()), e.addVectors(this.start, this.end).multiplyScalar(.5);
	}
	delta(e) {
		return e === void 0 && (console.warn("THREE.Line3: .delta() target is now required"), e = new B()), e.subVectors(this.end, this.start);
	}
	distanceSq() {
		return this.start.distanceToSquared(this.end);
	}
	distance() {
		return this.start.distanceTo(this.end);
	}
	at(e, t) {
		return t === void 0 && (console.warn("THREE.Line3: .at() target is now required"), t = new B()), this.delta(t).multiplyScalar(e).add(this.start);
	}
	closestPointToPointParameter(e, t) {
		Fl.subVectors(e, this.start), Il.subVectors(this.end, this.start);
		let n = Il.dot(Il), r = Il.dot(Fl) / n;
		return t && (r = Ee(r, 0, 1)), r;
	}
	closestPointToPoint(e, t, n) {
		let r = this.closestPointToPointParameter(e, t);
		return n === void 0 && (console.warn("THREE.Line3: .closestPointToPoint() target is now required"), n = new B()), this.delta(n).multiplyScalar(r).add(this.start);
	}
	applyMatrix4(e) {
		return this.start.applyMatrix4(e), this.end.applyMatrix4(e), this;
	}
	equals(e) {
		return e.start.equals(this.start) && e.end.equals(this.end);
	}
	clone() {
		return new this.constructor().copy(this);
	}
}, Rl = class extends U {
	constructor(e) {
		super(), this.material = e, this.render = function() {}, this.hasPositions = !1, this.hasNormals = !1, this.hasColors = !1, this.hasUvs = !1, this.positionArray = null, this.normalArray = null, this.colorArray = null, this.uvArray = null, this.count = 0;
	}
};
Rl.prototype.isImmediateRenderObject = !0;
var $ = /*@__PURE__*/ new B(), zl = /*@__PURE__*/ new V(), Bl = /*@__PURE__*/ new V(), Vl = class extends Eo {
	constructor(e) {
		let t = Hl(e), n = new K(), r = [], i = [], a = new W(0, 0, 1), o = new W(0, 1, 0);
		for (let e = 0; e < t.length; e++) {
			let n = t[e];
			n.parent && n.parent.isBone && (r.push(0, 0, 0), r.push(0, 0, 0), i.push(a.r, a.g, a.b), i.push(o.r, o.g, o.b));
		}
		n.setAttribute("position", new G(r, 3)), n.setAttribute("color", new G(i, 3));
		let s = new _o({
			vertexColors: !0,
			depthTest: !1,
			depthWrite: !1,
			toneMapped: !1,
			transparent: !0
		});
		super(n, s), this.type = "SkeletonHelper", this.isSkeletonHelper = !0, this.root = e, this.bones = t, this.matrix = e.matrixWorld, this.matrixAutoUpdate = !1;
	}
	updateMatrixWorld(e) {
		let t = this.bones, n = this.geometry, r = n.getAttribute("position");
		Bl.copy(this.root.matrixWorld).invert();
		for (let e = 0, n = 0; e < t.length; e++) {
			let i = t[e];
			i.parent && i.parent.isBone && (zl.multiplyMatrices(Bl, i.matrixWorld), $.setFromMatrixPosition(zl), r.setXYZ(n, $.x, $.y, $.z), zl.multiplyMatrices(Bl, i.parent.matrixWorld), $.setFromMatrixPosition(zl), r.setXYZ(n + 1, $.x, $.y, $.z), n += 2);
		}
		n.getAttribute("position").needsUpdate = !0, super.updateMatrixWorld(e);
	}
};
function Hl(e) {
	let t = [];
	e && e.isBone && t.push(e);
	for (let n = 0; n < e.children.length; n++) t.push.apply(t, Hl(e.children[n]));
	return t;
}
var Ul = class extends Eo {
	constructor(e = 10, t = 10, n = 4473924, r = 8947848) {
		n = new W(n), r = new W(r);
		let i = t / 2, a = e / t, o = e / 2, s = [], c = [];
		for (let e = 0, l = 0, u = -o; e <= t; e++, u += a) {
			s.push(-o, 0, u, o, 0, u), s.push(u, 0, -o, u, 0, o);
			let t = e === i ? n : r;
			t.toArray(c, l), l += 3, t.toArray(c, l), l += 3, t.toArray(c, l), l += 3, t.toArray(c, l), l += 3;
		}
		let l = new K();
		l.setAttribute("position", new G(s, 3)), l.setAttribute("color", new G(c, 3));
		let u = new _o({
			vertexColors: !0,
			toneMapped: !1
		});
		super(l, u), this.type = "GridHelper";
	}
};
new Int32Array((/* @__PURE__ */ new Float32Array(1)).buffer);
var Wl = 4, Gl = 8, Kl = [
	.125,
	.215,
	.35,
	.446,
	.526,
	.582
], ql = 5 + Kl.length, Jl = new un({
	side: 1,
	depthWrite: !1,
	depthTest: !1
});
new Hn(new Gn(), Jl);
var { _lodPlanes: Yl, _sizeLods: Xl, _sigmas: Zl } = /*@__PURE__*/ eu(), Ql = (1 + Math.sqrt(5)) / 2, $l = 1 / Ql;
-$l, -$l, -Ql;
function eu() {
	let e = [], t = [], n = [], r = Gl;
	for (let i = 0; i < ql; i++) {
		let a = 2 ** r;
		t.push(a);
		let o = 1 / a;
		i > 4 ? o = Kl[i - Gl + Wl - 1] : i == 0 && (o = 0), n.push(o);
		let s = 1 / (a - 1), c = -s / 2, l = 1 + s / 2, u = [
			c,
			c,
			l,
			c,
			l,
			l,
			c,
			c,
			l,
			l,
			c,
			l
		], d = /* @__PURE__ */ new Float32Array(108), f = /* @__PURE__ */ new Float32Array(72), p = /* @__PURE__ */ new Float32Array(36);
		for (let e = 0; e < 6; e++) {
			let t = e % 3 * 2 / 3 - 1, n = e > 2 ? 0 : -1, r = [
				t,
				n,
				0,
				t + 2 / 3,
				n,
				0,
				t + 2 / 3,
				n + 1,
				0,
				t,
				n,
				0,
				t + 2 / 3,
				n + 1,
				0,
				t,
				n + 1,
				0
			];
			d.set(r, 18 * e), f.set(u, 12 * e);
			let i = [
				e,
				e,
				e,
				e,
				e,
				e
			];
			p.set(i, 6 * e);
		}
		let m = new K();
		m.setAttribute("position", new pn(d, 3)), m.setAttribute("uv", new pn(f, 2)), m.setAttribute("faceIndex", new pn(p, 1)), e.push(m), r > Wl && r--;
	}
	return {
		_lodPlanes: e,
		_sizeLods: t,
		_sigmas: n
	};
}
oc.create = function(e, t) {
	return console.log("THREE.Curve.create() has been deprecated"), e.prototype = Object.create(oc.prototype), e.prototype.constructor = e, e.prototype.getPoint = t, e;
}, Nc.prototype.fromPoints = function(e) {
	return console.warn("THREE.Path: .fromPoints() has been renamed to .setFromPoints()."), this.setFromPoints(e);
}, Ul.prototype.setColors = function() {
	console.error("THREE.GridHelper: setColors() has been deprecated, pass them in the constructor instead.");
}, Vl.prototype.update = function() {
	console.error("THREE.SkeletonHelper: update() no longer needs to be called.");
}, ec.prototype.extractUrlBase = function(e) {
	return console.warn("THREE.Loader: .extractUrlBase() has been deprecated. Use THREE.LoaderUtils.extractUrlBase() instead."), el.extractUrlBase(e);
}, ec.Handlers = {
	add: function() {
		console.error("THREE.Loader: Handlers.add() has been removed. Use LoadingManager.addHandler() instead.");
	},
	get: function() {
		console.error("THREE.Loader: Handlers.get() has been removed. Use LoadingManager.getHandler() instead.");
	}
}, Pl.prototype.center = function(e) {
	return console.warn("THREE.Box2: .center() has been renamed to .getCenter()."), this.getCenter(e);
}, Pl.prototype.empty = function() {
	return console.warn("THREE.Box2: .empty() has been renamed to .isEmpty()."), this.isEmpty();
}, Pl.prototype.isIntersectionBox = function(e) {
	return console.warn("THREE.Box2: .isIntersectionBox() has been renamed to .intersectsBox()."), this.intersectsBox(e);
}, Pl.prototype.size = function(e) {
	return console.warn("THREE.Box2: .size() has been renamed to .getSize()."), this.getSize(e);
}, Ue.prototype.center = function(e) {
	return console.warn("THREE.Box3: .center() has been renamed to .getCenter()."), this.getCenter(e);
}, Ue.prototype.empty = function() {
	return console.warn("THREE.Box3: .empty() has been renamed to .isEmpty()."), this.isEmpty();
}, Ue.prototype.isIntersectionBox = function(e) {
	return console.warn("THREE.Box3: .isIntersectionBox() has been renamed to .intersectsBox()."), this.intersectsBox(e);
}, Ue.prototype.isIntersectionSphere = function(e) {
	return console.warn("THREE.Box3: .isIntersectionSphere() has been renamed to .intersectsSphere()."), this.intersectsSphere(e);
}, Ue.prototype.size = function(e) {
	return console.warn("THREE.Box3: .size() has been renamed to .getSize()."), this.getSize(e);
}, ct.prototype.empty = function() {
	return console.warn("THREE.Sphere: .empty() has been renamed to .isEmpty()."), this.isEmpty();
}, cr.prototype.setFromMatrix = function(e) {
	return console.warn("THREE.Frustum: .setFromMatrix() has been renamed to .setFromProjectionMatrix()."), this.setFromProjectionMatrix(e);
}, Ll.prototype.center = function(e) {
	return console.warn("THREE.Line3: .center() has been renamed to .getCenter()."), this.getCenter(e);
}, Me.prototype.flattenToArrayOffset = function(e, t) {
	return console.warn("THREE.Matrix3: .flattenToArrayOffset() has been deprecated. Use .toArray() instead."), this.toArray(e, t);
}, Me.prototype.multiplyVector3 = function(e) {
	return console.warn("THREE.Matrix3: .multiplyVector3() has been removed. Use vector.applyMatrix3( matrix ) instead."), e.applyMatrix3(this);
}, Me.prototype.multiplyVector3Array = function() {
	console.error("THREE.Matrix3: .multiplyVector3Array() has been removed.");
}, Me.prototype.applyToBufferAttribute = function(e) {
	return console.warn("THREE.Matrix3: .applyToBufferAttribute() has been removed. Use attribute.applyMatrix3( matrix ) instead."), e.applyMatrix3(this);
}, Me.prototype.applyToVector3Array = function() {
	console.error("THREE.Matrix3: .applyToVector3Array() has been removed.");
}, Me.prototype.getInverse = function(e) {
	return console.warn("THREE.Matrix3: .getInverse() has been removed. Use matrixInv.copy( matrix ).invert(); instead."), this.copy(e).invert();
}, V.prototype.extractPosition = function(e) {
	return console.warn("THREE.Matrix4: .extractPosition() has been renamed to .copyPosition()."), this.copyPosition(e);
}, V.prototype.flattenToArrayOffset = function(e, t) {
	return console.warn("THREE.Matrix4: .flattenToArrayOffset() has been deprecated. Use .toArray() instead."), this.toArray(e, t);
}, V.prototype.getPosition = function() {
	return console.warn("THREE.Matrix4: .getPosition() has been removed. Use Vector3.setFromMatrixPosition( matrix ) instead."), new B().setFromMatrixColumn(this, 3);
}, V.prototype.setRotationFromQuaternion = function(e) {
	return console.warn("THREE.Matrix4: .setRotationFromQuaternion() has been renamed to .makeRotationFromQuaternion()."), this.makeRotationFromQuaternion(e);
}, V.prototype.multiplyToArray = function() {
	console.warn("THREE.Matrix4: .multiplyToArray() has been removed.");
}, V.prototype.multiplyVector3 = function(e) {
	return console.warn("THREE.Matrix4: .multiplyVector3() has been removed. Use vector.applyMatrix4( matrix ) instead."), e.applyMatrix4(this);
}, V.prototype.multiplyVector4 = function(e) {
	return console.warn("THREE.Matrix4: .multiplyVector4() has been removed. Use vector.applyMatrix4( matrix ) instead."), e.applyMatrix4(this);
}, V.prototype.multiplyVector3Array = function() {
	console.error("THREE.Matrix4: .multiplyVector3Array() has been removed.");
}, V.prototype.rotateAxis = function(e) {
	console.warn("THREE.Matrix4: .rotateAxis() has been removed. Use Vector3.transformDirection( matrix ) instead."), e.transformDirection(this);
}, V.prototype.crossVector = function(e) {
	return console.warn("THREE.Matrix4: .crossVector() has been removed. Use vector.applyMatrix4( matrix ) instead."), e.applyMatrix4(this);
}, V.prototype.translate = function() {
	console.error("THREE.Matrix4: .translate() has been removed.");
}, V.prototype.rotateX = function() {
	console.error("THREE.Matrix4: .rotateX() has been removed.");
}, V.prototype.rotateY = function() {
	console.error("THREE.Matrix4: .rotateY() has been removed.");
}, V.prototype.rotateZ = function() {
	console.error("THREE.Matrix4: .rotateZ() has been removed.");
}, V.prototype.rotateByAxis = function() {
	console.error("THREE.Matrix4: .rotateByAxis() has been removed.");
}, V.prototype.applyToBufferAttribute = function(e) {
	return console.warn("THREE.Matrix4: .applyToBufferAttribute() has been removed. Use attribute.applyMatrix4( matrix ) instead."), e.applyMatrix4(this);
}, V.prototype.applyToVector3Array = function() {
	console.error("THREE.Matrix4: .applyToVector3Array() has been removed.");
}, V.prototype.makeFrustum = function(e, t, n, r, i, a) {
	return console.warn("THREE.Matrix4: .makeFrustum() has been removed. Use .makePerspective( left, right, top, bottom, near, far ) instead."), this.makePerspective(e, t, r, n, i, a);
}, V.prototype.getInverse = function(e) {
	return console.warn("THREE.Matrix4: .getInverse() has been removed. Use matrixInv.copy( matrix ).invert(); instead."), this.copy(e).invert();
}, Ut.prototype.isIntersectionLine = function(e) {
	return console.warn("THREE.Plane: .isIntersectionLine() has been renamed to .intersectsLine()."), this.intersectsLine(e);
}, Be.prototype.multiplyVector3 = function(e) {
	return console.warn("THREE.Quaternion: .multiplyVector3() has been removed. Use is now vector.applyQuaternion( quaternion ) instead."), e.applyQuaternion(this);
}, Be.prototype.inverse = function() {
	return console.warn("THREE.Quaternion: .inverse() has been renamed to invert()."), this.invert();
}, gt.prototype.isIntersectionBox = function(e) {
	return console.warn("THREE.Ray: .isIntersectionBox() has been renamed to .intersectsBox()."), this.intersectsBox(e);
}, gt.prototype.isIntersectionPlane = function(e) {
	return console.warn("THREE.Ray: .isIntersectionPlane() has been renamed to .intersectsPlane()."), this.intersectsPlane(e);
}, gt.prototype.isIntersectionSphere = function(e) {
	return console.warn("THREE.Ray: .isIntersectionSphere() has been renamed to .intersectsSphere()."), this.intersectsSphere(e);
}, en.prototype.area = function() {
	return console.warn("THREE.Triangle: .area() has been renamed to .getArea()."), this.getArea();
}, en.prototype.barycoordFromPoint = function(e, t) {
	return console.warn("THREE.Triangle: .barycoordFromPoint() has been renamed to .getBarycoord()."), this.getBarycoord(e, t);
}, en.prototype.midpoint = function(e) {
	return console.warn("THREE.Triangle: .midpoint() has been renamed to .getMidpoint()."), this.getMidpoint(e);
}, en.prototypenormal = function(e) {
	return console.warn("THREE.Triangle: .normal() has been renamed to .getNormal()."), this.getNormal(e);
}, en.prototype.plane = function(e) {
	return console.warn("THREE.Triangle: .plane() has been renamed to .getPlane()."), this.getPlane(e);
}, en.barycoordFromPoint = function(e, t, n, r, i) {
	return console.warn("THREE.Triangle: .barycoordFromPoint() has been renamed to .getBarycoord()."), en.getBarycoord(e, t, n, r, i);
}, en.normal = function(e, t, n, r) {
	return console.warn("THREE.Triangle: .normal() has been renamed to .getNormal()."), en.getNormal(e, t, n, r);
}, Pc.prototype.extractAllPoints = function(e) {
	return console.warn("THREE.Shape: .extractAllPoints() has been removed. Use .extractPoints() instead."), this.extractPoints(e);
}, Pc.prototype.extrude = function(e) {
	return console.warn("THREE.Shape: .extrude() has been removed. Use ExtrudeGeometry() instead."), new bs(this, e);
}, Pc.prototype.makeGeometry = function(e) {
	return console.warn("THREE.Shape: .makeGeometry() has been removed. Use ShapeGeometry() instead."), new Cs(this, e);
}, R.prototype.fromAttribute = function(e, t, n) {
	return console.warn("THREE.Vector2: .fromAttribute() has been renamed to .fromBufferAttribute()."), this.fromBufferAttribute(e, t, n);
}, R.prototype.distanceToManhattan = function(e) {
	return console.warn("THREE.Vector2: .distanceToManhattan() has been renamed to .manhattanDistanceTo()."), this.manhattanDistanceTo(e);
}, R.prototype.lengthManhattan = function() {
	return console.warn("THREE.Vector2: .lengthManhattan() has been renamed to .manhattanLength()."), this.manhattanLength();
}, B.prototype.setEulerFromRotationMatrix = function() {
	console.error("THREE.Vector3: .setEulerFromRotationMatrix() has been removed. Use Euler.setFromRotationMatrix() instead.");
}, B.prototype.setEulerFromQuaternion = function() {
	console.error("THREE.Vector3: .setEulerFromQuaternion() has been removed. Use Euler.setFromQuaternion() instead.");
}, B.prototype.getPositionFromMatrix = function(e) {
	return console.warn("THREE.Vector3: .getPositionFromMatrix() has been renamed to .setFromMatrixPosition()."), this.setFromMatrixPosition(e);
}, B.prototype.getScaleFromMatrix = function(e) {
	return console.warn("THREE.Vector3: .getScaleFromMatrix() has been renamed to .setFromMatrixScale()."), this.setFromMatrixScale(e);
}, B.prototype.getColumnFromMatrix = function(e, t) {
	return console.warn("THREE.Vector3: .getColumnFromMatrix() has been renamed to .setFromMatrixColumn()."), this.setFromMatrixColumn(t, e);
}, B.prototype.applyProjection = function(e) {
	return console.warn("THREE.Vector3: .applyProjection() has been removed. Use .applyMatrix4( m ) instead."), this.applyMatrix4(e);
}, B.prototype.fromAttribute = function(e, t, n) {
	return console.warn("THREE.Vector3: .fromAttribute() has been renamed to .fromBufferAttribute()."), this.fromBufferAttribute(e, t, n);
}, B.prototype.distanceToManhattan = function(e) {
	return console.warn("THREE.Vector3: .distanceToManhattan() has been renamed to .manhattanDistanceTo()."), this.manhattanDistanceTo(e);
}, B.prototype.lengthManhattan = function() {
	return console.warn("THREE.Vector3: .lengthManhattan() has been renamed to .manhattanLength()."), this.manhattanLength();
}, z.prototype.fromAttribute = function(e, t, n) {
	return console.warn("THREE.Vector4: .fromAttribute() has been renamed to .fromBufferAttribute()."), this.fromBufferAttribute(e, t, n);
}, z.prototype.lengthManhattan = function() {
	return console.warn("THREE.Vector4: .lengthManhattan() has been renamed to .manhattanLength()."), this.manhattanLength();
}, U.prototype.getChildByName = function(e) {
	return console.warn("THREE.Object3D: .getChildByName() has been renamed to .getObjectByName()."), this.getObjectByName(e);
}, U.prototype.renderDepth = function() {
	console.warn("THREE.Object3D: .renderDepth has been removed. Use .renderOrder, instead.");
}, U.prototype.translate = function(e, t) {
	return console.warn("THREE.Object3D: .translate() has been removed. Use .translateOnAxis( axis, distance ) instead."), this.translateOnAxis(t, e);
}, U.prototype.getWorldRotation = function() {
	console.error("THREE.Object3D: .getWorldRotation() has been removed. Use THREE.Object3D.getWorldQuaternion( target ) instead.");
}, U.prototype.applyMatrix = function(e) {
	return console.warn("THREE.Object3D: .applyMatrix() has been renamed to .applyMatrix4()."), this.applyMatrix4(e);
}, Object.defineProperties(U.prototype, {
	eulerOrder: {
		get: function() {
			return console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."), this.rotation.order;
		},
		set: function(e) {
			console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."), this.rotation.order = e;
		}
	},
	useQuaternion: {
		get: function() {
			console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.");
		},
		set: function() {
			console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.");
		}
	}
}), Hn.prototype.setDrawMode = function() {
	console.error("THREE.Mesh: .setDrawMode() has been removed. The renderer now always assumes THREE.TrianglesDrawMode. Transform your geometry via BufferGeometryUtils.toTrianglesDrawMode() if necessary.");
}, Object.defineProperties(Hn.prototype, { drawMode: {
	get: function() {
		return console.error("THREE.Mesh: .drawMode has been removed. The renderer now always assumes THREE.TrianglesDrawMode."), 0;
	},
	set: function() {
		console.error("THREE.Mesh: .drawMode has been removed. The renderer now always assumes THREE.TrianglesDrawMode. Transform your geometry via BufferGeometryUtils.toTrianglesDrawMode() if necessary.");
	}
} }), lo.prototype.initBones = function() {
	console.error("THREE.SkinnedMesh: initBones() has been removed.");
}, $n.prototype.setLens = function(e, t) {
	console.warn("THREE.PerspectiveCamera.setLens is deprecated. Use .setFocalLength and .filmGauge for a photographic setup."), t !== void 0 && (this.filmGauge = t), this.setFocalLength(e);
}, Object.defineProperties(Fc.prototype, {
	onlyShadow: { set: function() {
		console.warn("THREE.Light: .onlyShadow has been removed.");
	} },
	shadowCameraFov: { set: function(e) {
		console.warn("THREE.Light: .shadowCameraFov is now .shadow.camera.fov."), this.shadow.camera.fov = e;
	} },
	shadowCameraLeft: { set: function(e) {
		console.warn("THREE.Light: .shadowCameraLeft is now .shadow.camera.left."), this.shadow.camera.left = e;
	} },
	shadowCameraRight: { set: function(e) {
		console.warn("THREE.Light: .shadowCameraRight is now .shadow.camera.right."), this.shadow.camera.right = e;
	} },
	shadowCameraTop: { set: function(e) {
		console.warn("THREE.Light: .shadowCameraTop is now .shadow.camera.top."), this.shadow.camera.top = e;
	} },
	shadowCameraBottom: { set: function(e) {
		console.warn("THREE.Light: .shadowCameraBottom is now .shadow.camera.bottom."), this.shadow.camera.bottom = e;
	} },
	shadowCameraNear: { set: function(e) {
		console.warn("THREE.Light: .shadowCameraNear is now .shadow.camera.near."), this.shadow.camera.near = e;
	} },
	shadowCameraFar: { set: function(e) {
		console.warn("THREE.Light: .shadowCameraFar is now .shadow.camera.far."), this.shadow.camera.far = e;
	} },
	shadowCameraVisible: { set: function() {
		console.warn("THREE.Light: .shadowCameraVisible has been removed. Use new THREE.CameraHelper( light.shadow.camera ) instead.");
	} },
	shadowBias: { set: function(e) {
		console.warn("THREE.Light: .shadowBias is now .shadow.bias."), this.shadow.bias = e;
	} },
	shadowDarkness: { set: function() {
		console.warn("THREE.Light: .shadowDarkness has been removed.");
	} },
	shadowMapWidth: { set: function(e) {
		console.warn("THREE.Light: .shadowMapWidth is now .shadow.mapSize.width."), this.shadow.mapSize.width = e;
	} },
	shadowMapHeight: { set: function(e) {
		console.warn("THREE.Light: .shadowMapHeight is now .shadow.mapSize.height."), this.shadow.mapSize.height = e;
	} }
}), Object.defineProperties(pn.prototype, {
	length: { get: function() {
		return console.warn("THREE.BufferAttribute: .length has been deprecated. Use .count instead."), this.array.length;
	} },
	dynamic: {
		get: function() {
			return console.warn("THREE.BufferAttribute: .dynamic has been deprecated. Use .usage instead."), this.usage === xe;
		},
		set: function() {
			console.warn("THREE.BufferAttribute: .dynamic has been deprecated. Use .usage instead."), this.setUsage(xe);
		}
	}
}), pn.prototype.setDynamic = function(e) {
	return console.warn("THREE.BufferAttribute: .setDynamic() has been deprecated. Use .setUsage() instead."), this.setUsage(e === !0 ? xe : be), this;
}, pn.prototype.copyIndicesArray = function() {
	console.error("THREE.BufferAttribute: .copyIndicesArray() has been removed.");
}, pn.prototype.setArray = function() {
	console.error("THREE.BufferAttribute: .setArray has been removed. Use BufferGeometry .setAttribute to replace/resize attribute buffers");
}, K.prototype.addIndex = function(e) {
	console.warn("THREE.BufferGeometry: .addIndex() has been renamed to .setIndex()."), this.setIndex(e);
}, K.prototype.addAttribute = function(e, t) {
	return console.warn("THREE.BufferGeometry: .addAttribute() has been renamed to .setAttribute()."), !(t && t.isBufferAttribute) && !(t && t.isInterleavedBufferAttribute) ? (console.warn("THREE.BufferGeometry: .addAttribute() now expects ( name, attribute )."), this.setAttribute(e, new pn(arguments[1], arguments[2]))) : e === "index" ? (console.warn("THREE.BufferGeometry.addAttribute: Use .setIndex() for index attribute."), this.setIndex(t), this) : this.setAttribute(e, t);
}, K.prototype.addDrawCall = function(e, t, n) {
	n !== void 0 && console.warn("THREE.BufferGeometry: .addDrawCall() no longer supports indexOffset."), console.warn("THREE.BufferGeometry: .addDrawCall() is now .addGroup()."), this.addGroup(e, t);
}, K.prototype.clearDrawCalls = function() {
	console.warn("THREE.BufferGeometry: .clearDrawCalls() is now .clearGroups()."), this.clearGroups();
}, K.prototype.computeOffsets = function() {
	console.warn("THREE.BufferGeometry: .computeOffsets() has been removed.");
}, K.prototype.removeAttribute = function(e) {
	return console.warn("THREE.BufferGeometry: .removeAttribute() has been renamed to .deleteAttribute()."), this.deleteAttribute(e);
}, K.prototype.applyMatrix = function(e) {
	return console.warn("THREE.BufferGeometry: .applyMatrix() has been renamed to .applyMatrix4()."), this.applyMatrix4(e);
}, Object.defineProperties(K.prototype, {
	drawcalls: { get: function() {
		return console.error("THREE.BufferGeometry: .drawcalls has been renamed to .groups."), this.groups;
	} },
	offsets: { get: function() {
		return console.warn("THREE.BufferGeometry: .offsets has been renamed to .groups."), this.groups;
	} }
}), za.prototype.setDynamic = function(e) {
	return console.warn("THREE.InterleavedBuffer: .setDynamic() has been deprecated. Use .setUsage() instead."), this.setUsage(e === !0 ? xe : be), this;
}, za.prototype.setArray = function() {
	console.error("THREE.InterleavedBuffer: .setArray has been removed. Use BufferGeometry .setAttribute to replace/resize attribute buffers");
}, bs.prototype.getArrays = function() {
	console.error("THREE.ExtrudeGeometry: .getArrays() has been removed.");
}, bs.prototype.addShapeList = function() {
	console.error("THREE.ExtrudeGeometry: .addShapeList() has been removed.");
}, bs.prototype.addShape = function() {
	console.error("THREE.ExtrudeGeometry: .addShape() has been removed.");
}, Ra.prototype.dispose = function() {
	console.error("THREE.Scene: .dispose() has been removed.");
}, Al.prototype.onUpdate = function() {
	return console.warn("THREE.Uniform: .onUpdate() has been removed. Use object.onBeforeRender() instead."), this;
}, Object.defineProperties(nn.prototype, {
	wrapAround: {
		get: function() {
			console.warn("THREE.Material: .wrapAround has been removed.");
		},
		set: function() {
			console.warn("THREE.Material: .wrapAround has been removed.");
		}
	},
	overdraw: {
		get: function() {
			console.warn("THREE.Material: .overdraw has been removed.");
		},
		set: function() {
			console.warn("THREE.Material: .overdraw has been removed.");
		}
	},
	wrapRGB: { get: function() {
		return console.warn("THREE.Material: .wrapRGB has been removed."), new W();
	} },
	shading: {
		get: function() {
			console.error("THREE." + this.type + ": .shading has been removed. Use the boolean .flatShading instead.");
		},
		set: function(e) {
			console.warn("THREE." + this.type + ": .shading has been removed. Use the boolean .flatShading instead."), this.flatShading = e === 1;
		}
	},
	stencilMask: {
		get: function() {
			return console.warn("THREE." + this.type + ": .stencilMask has been removed. Use .stencilFuncMask instead."), this.stencilFuncMask;
		},
		set: function(e) {
			console.warn("THREE." + this.type + ": .stencilMask has been removed. Use .stencilFuncMask instead."), this.stencilFuncMask = e;
		}
	}
}), Object.defineProperties(Zn.prototype, { derivatives: {
	get: function() {
		return console.warn("THREE.ShaderMaterial: .derivatives has been moved to .extensions.derivatives."), this.extensions.derivatives;
	},
	set: function(e) {
		console.warn("THREE. ShaderMaterial: .derivatives has been moved to .extensions.derivatives."), this.extensions.derivatives = e;
	}
} }), Y.prototype.clearTarget = function(e, t, n, r) {
	console.warn("THREE.WebGLRenderer: .clearTarget() has been deprecated. Use .setRenderTarget() and .clear() instead."), this.setRenderTarget(e), this.clear(t, n, r);
}, Y.prototype.animate = function(e) {
	console.warn("THREE.WebGLRenderer: .animate() is now .setAnimationLoop()."), this.setAnimationLoop(e);
}, Y.prototype.getCurrentRenderTarget = function() {
	return console.warn("THREE.WebGLRenderer: .getCurrentRenderTarget() is now .getRenderTarget()."), this.getRenderTarget();
}, Y.prototype.getMaxAnisotropy = function() {
	return console.warn("THREE.WebGLRenderer: .getMaxAnisotropy() is now .capabilities.getMaxAnisotropy()."), this.capabilities.getMaxAnisotropy();
}, Y.prototype.getPrecision = function() {
	return console.warn("THREE.WebGLRenderer: .getPrecision() is now .capabilities.precision."), this.capabilities.precision;
}, Y.prototype.resetGLState = function() {
	return console.warn("THREE.WebGLRenderer: .resetGLState() is now .state.reset()."), this.state.reset();
}, Y.prototype.supportsFloatTextures = function() {
	return console.warn("THREE.WebGLRenderer: .supportsFloatTextures() is now .extensions.get( 'OES_texture_float' )."), this.extensions.get("OES_texture_float");
}, Y.prototype.supportsHalfFloatTextures = function() {
	return console.warn("THREE.WebGLRenderer: .supportsHalfFloatTextures() is now .extensions.get( 'OES_texture_half_float' )."), this.extensions.get("OES_texture_half_float");
}, Y.prototype.supportsStandardDerivatives = function() {
	return console.warn("THREE.WebGLRenderer: .supportsStandardDerivatives() is now .extensions.get( 'OES_standard_derivatives' )."), this.extensions.get("OES_standard_derivatives");
}, Y.prototype.supportsCompressedTextureS3TC = function() {
	return console.warn("THREE.WebGLRenderer: .supportsCompressedTextureS3TC() is now .extensions.get( 'WEBGL_compressed_texture_s3tc' )."), this.extensions.get("WEBGL_compressed_texture_s3tc");
}, Y.prototype.supportsCompressedTexturePVRTC = function() {
	return console.warn("THREE.WebGLRenderer: .supportsCompressedTexturePVRTC() is now .extensions.get( 'WEBGL_compressed_texture_pvrtc' )."), this.extensions.get("WEBGL_compressed_texture_pvrtc");
}, Y.prototype.supportsBlendMinMax = function() {
	return console.warn("THREE.WebGLRenderer: .supportsBlendMinMax() is now .extensions.get( 'EXT_blend_minmax' )."), this.extensions.get("EXT_blend_minmax");
}, Y.prototype.supportsVertexTextures = function() {
	return console.warn("THREE.WebGLRenderer: .supportsVertexTextures() is now .capabilities.vertexTextures."), this.capabilities.vertexTextures;
}, Y.prototype.supportsInstancedArrays = function() {
	return console.warn("THREE.WebGLRenderer: .supportsInstancedArrays() is now .extensions.get( 'ANGLE_instanced_arrays' )."), this.extensions.get("ANGLE_instanced_arrays");
}, Y.prototype.enableScissorTest = function(e) {
	console.warn("THREE.WebGLRenderer: .enableScissorTest() is now .setScissorTest()."), this.setScissorTest(e);
}, Y.prototype.initMaterial = function() {
	console.warn("THREE.WebGLRenderer: .initMaterial() has been removed.");
}, Y.prototype.addPrePlugin = function() {
	console.warn("THREE.WebGLRenderer: .addPrePlugin() has been removed.");
}, Y.prototype.addPostPlugin = function() {
	console.warn("THREE.WebGLRenderer: .addPostPlugin() has been removed.");
}, Y.prototype.updateShadowMap = function() {
	console.warn("THREE.WebGLRenderer: .updateShadowMap() has been removed.");
}, Y.prototype.setFaceCulling = function() {
	console.warn("THREE.WebGLRenderer: .setFaceCulling() has been removed.");
}, Y.prototype.allocTextureUnit = function() {
	console.warn("THREE.WebGLRenderer: .allocTextureUnit() has been removed.");
}, Y.prototype.setTexture = function() {
	console.warn("THREE.WebGLRenderer: .setTexture() has been removed.");
}, Y.prototype.setTexture2D = function() {
	console.warn("THREE.WebGLRenderer: .setTexture2D() has been removed.");
}, Y.prototype.setTextureCube = function() {
	console.warn("THREE.WebGLRenderer: .setTextureCube() has been removed.");
}, Y.prototype.getActiveMipMapLevel = function() {
	return console.warn("THREE.WebGLRenderer: .getActiveMipMapLevel() is now .getActiveMipmapLevel()."), this.getActiveMipmapLevel();
}, Object.defineProperties(Y.prototype, {
	shadowMapEnabled: {
		get: function() {
			return this.shadowMap.enabled;
		},
		set: function(e) {
			console.warn("THREE.WebGLRenderer: .shadowMapEnabled is now .shadowMap.enabled."), this.shadowMap.enabled = e;
		}
	},
	shadowMapType: {
		get: function() {
			return this.shadowMap.type;
		},
		set: function(e) {
			console.warn("THREE.WebGLRenderer: .shadowMapType is now .shadowMap.type."), this.shadowMap.type = e;
		}
	},
	shadowMapCullFace: {
		get: function() {
			console.warn("THREE.WebGLRenderer: .shadowMapCullFace has been removed. Set Material.shadowSide instead.");
		},
		set: function() {
			console.warn("THREE.WebGLRenderer: .shadowMapCullFace has been removed. Set Material.shadowSide instead.");
		}
	},
	context: { get: function() {
		return console.warn("THREE.WebGLRenderer: .context has been removed. Use .getContext() instead."), this.getContext();
	} },
	vr: { get: function() {
		return console.warn("THREE.WebGLRenderer: .vr has been renamed to .xr"), this.xr;
	} },
	gammaInput: {
		get: function() {
			return console.warn("THREE.WebGLRenderer: .gammaInput has been removed. Set the encoding for textures via Texture.encoding instead."), !1;
		},
		set: function() {
			console.warn("THREE.WebGLRenderer: .gammaInput has been removed. Set the encoding for textures via Texture.encoding instead.");
		}
	},
	gammaOutput: {
		get: function() {
			return console.warn("THREE.WebGLRenderer: .gammaOutput has been removed. Set WebGLRenderer.outputEncoding instead."), !1;
		},
		set: function(e) {
			console.warn("THREE.WebGLRenderer: .gammaOutput has been removed. Set WebGLRenderer.outputEncoding instead."), this.outputEncoding = e === !0 ? I : ue;
		}
	},
	toneMappingWhitePoint: {
		get: function() {
			return console.warn("THREE.WebGLRenderer: .toneMappingWhitePoint has been removed."), 1;
		},
		set: function() {
			console.warn("THREE.WebGLRenderer: .toneMappingWhitePoint has been removed.");
		}
	}
}), Object.defineProperties(wa.prototype, {
	cullFace: {
		get: function() {
			console.warn("THREE.WebGLRenderer: .shadowMap.cullFace has been removed. Set Material.shadowSide instead.");
		},
		set: function() {
			console.warn("THREE.WebGLRenderer: .shadowMap.cullFace has been removed. Set Material.shadowSide instead.");
		}
	},
	renderReverseSided: {
		get: function() {
			console.warn("THREE.WebGLRenderer: .shadowMap.renderReverseSided has been removed. Set Material.shadowSide instead.");
		},
		set: function() {
			console.warn("THREE.WebGLRenderer: .shadowMap.renderReverseSided has been removed. Set Material.shadowSide instead.");
		}
	},
	renderSingleSided: {
		get: function() {
			console.warn("THREE.WebGLRenderer: .shadowMap.renderSingleSided has been removed. Set Material.shadowSide instead.");
		},
		set: function() {
			console.warn("THREE.WebGLRenderer: .shadowMap.renderSingleSided has been removed. Set Material.shadowSide instead.");
		}
	}
}), Object.defineProperties(Re.prototype, {
	wrapS: {
		get: function() {
			return console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."), this.texture.wrapS;
		},
		set: function(e) {
			console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."), this.texture.wrapS = e;
		}
	},
	wrapT: {
		get: function() {
			return console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."), this.texture.wrapT;
		},
		set: function(e) {
			console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."), this.texture.wrapT = e;
		}
	},
	magFilter: {
		get: function() {
			return console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."), this.texture.magFilter;
		},
		set: function(e) {
			console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."), this.texture.magFilter = e;
		}
	},
	minFilter: {
		get: function() {
			return console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."), this.texture.minFilter;
		},
		set: function(e) {
			console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."), this.texture.minFilter = e;
		}
	},
	anisotropy: {
		get: function() {
			return console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."), this.texture.anisotropy;
		},
		set: function(e) {
			console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."), this.texture.anisotropy = e;
		}
	},
	offset: {
		get: function() {
			return console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."), this.texture.offset;
		},
		set: function(e) {
			console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."), this.texture.offset = e;
		}
	},
	repeat: {
		get: function() {
			return console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."), this.texture.repeat;
		},
		set: function(e) {
			console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."), this.texture.repeat = e;
		}
	},
	format: {
		get: function() {
			return console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."), this.texture.format;
		},
		set: function(e) {
			console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."), this.texture.format = e;
		}
	},
	type: {
		get: function() {
			return console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."), this.texture.type;
		},
		set: function(e) {
			console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."), this.texture.type = e;
		}
	},
	generateMipmaps: {
		get: function() {
			return console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."), this.texture.generateMipmaps;
		},
		set: function(e) {
			console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."), this.texture.generateMipmaps = e;
		}
	}
}), pl.prototype.load = function(e) {
	console.warn("THREE.Audio: .load has been deprecated. Use THREE.AudioLoader instead.");
	let t = this;
	return new ul().load(e, function(e) {
		t.setBuffer(e);
	}), this;
}, ml.prototype.getData = function() {
	return console.warn("THREE.AudioAnalyser: .getData() is now .getFrequencyData()."), this.getFrequencyData();
}, nr.prototype.updateCubeMap = function(e, t) {
	return console.warn("THREE.CubeCamera: .updateCubeMap() is now .update()."), this.update(e, t);
}, nr.prototype.clear = function(e, t, n, r) {
	return console.warn("THREE.CubeCamera: .clear() is now .renderTarget.clear()."), this.renderTarget.clear(e, t, n, r);
}, Pe.crossOrigin = void 0, Pe.loadTexture = function(e, t, n, r) {
	console.warn("THREE.ImageUtils.loadTexture has been deprecated. Use THREE.TextureLoader() instead.");
	let i = new ac();
	i.setCrossOrigin(this.crossOrigin);
	let a = i.load(e, n, void 0, r);
	return t && (a.mapping = t), a;
}, Pe.loadTextureCube = function(e, t, n, r) {
	console.warn("THREE.ImageUtils.loadTextureCube has been deprecated. Use THREE.CubeTextureLoader() instead.");
	let i = new ic();
	i.setCrossOrigin(this.crossOrigin);
	let a = i.load(e, n, void 0, r);
	return t && (a.mapping = t), a;
}, Pe.loadCompressedTexture = function() {
	console.error("THREE.ImageUtils.loadCompressedTexture has been removed. Use THREE.DDSLoader instead.");
}, Pe.loadCompressedTextureCube = function() {
	console.error("THREE.ImageUtils.loadCompressedTextureCube has been removed. Use THREE.DDSLoader instead.");
}, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: "128" } })), typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "128");
// node_modules/@designcodeio/threeui/lib-dist/shaders/orbital-sphere/orbitalSphereRenderer.js
var tu = {
	speed: 1,
	particleSize: .015,
	particleOpacity: .8,
	orbitOpacity: .25,
	scale: 1,
	haloOpacity: .2,
	hue: 0
};
function nu(e, t) {
	let n = new Ra(), r = new $n(45, 1, .1, 1e3), i = new Y({
		canvas: e,
		alpha: !0,
		antialias: !0
	});
	i.setPixelRatio(Math.min(window.devicePixelRatio, 2));
	let a = new ka();
	n.add(a);
	let o = 2.2, s = 15e3, c = new Float32Array(s * 3), l = new Float32Array(s * 3), u = new W(0xa78bfa), d = new W(7346805), f = 0;
	for (let e = 0; e < s; e += 1) {
		let t = Math.acos(-1 + 2 * e / s), n = Math.sqrt(s * Math.PI) * t, r = o * Math.cos(n) * Math.sin(t), i = o * Math.sin(n) * Math.sin(t), a = o * Math.cos(t), p = Math.sin(r * 3.5) * Math.cos(i * 3.5) * Math.sin(a * 3.5) + Math.cos(r * 6) * .4;
		if (p <= -.1) continue;
		let m = 1 + p * .1;
		c[f * 3] = r * m, c[f * 3 + 1] = i * m, c[f * 3 + 2] = a * m;
		let h = d.clone().lerp(u, p > .5 ? 1 : .3);
		l[f * 3] = h.r, l[f * 3 + 1] = h.g, l[f * 3 + 2] = h.b, f += 1;
	}
	let p = new K();
	p.setAttribute("position", new pn(c.slice(0, f * 3), 3)), p.setAttribute("color", new pn(l.slice(0, f * 3), 3));
	let m = new Oo({
		size: .015,
		vertexColors: !0,
		transparent: !0,
		opacity: .8,
		blending: 2,
		depthWrite: !1
	});
	a.add(new No(p, m));
	let h = new _o({
		color: 9133302,
		transparent: !0,
		opacity: .25,
		blending: 2
	}), g = [], _ = [], v = [], y = [], b = 1;
	for (let e = 0; e < 6; e += 1) {
		let t = new K(), n = [], r = o * (1.08 + Math.random() * .2);
		for (let e = 0; e <= 90; e += 1) {
			let t = e / 90 * Math.PI * 2;
			n.push(Math.cos(t) * r, Math.sin(t) * r, Math.sin(t * 4) * .1);
		}
		t.setAttribute("position", new G(n, 3)), g.push(t);
		let i = new Co(t, h);
		if (i.rotation.x = Math.random() * Math.PI * 2, i.rotation.y = Math.random() * Math.PI * 2, a.add(i), e % 2 != 0) {
			let e = new Ts(.025, 16, 16), t = new un({ color: 0xd946ef }), n = new Hn(e, t), a = Math.random() * Math.PI * 2;
			n.position.set(Math.cos(a) * r, Math.sin(a) * r, 0), i.add(n);
			let o = new Ts(.08, 16, 16), s = new un({
				color: 0xc084fc,
				transparent: !0,
				opacity: .2,
				blending: 2
			}), c = new Hn(o, s);
			n.add(c), _.push(e, o), v.push(t, s), y.push(s);
		}
	}
	return {
		resize(e, n) {
			r.aspect = e / Math.max(1, n), r.updateProjectionMatrix(), i.setSize(e, n, !1);
			let o = t();
			e >= 1024 ? (a.position.set(2.5, 0, -2), b = 1.15, r.position.z = 5.5) : (a.position.set(0, -1, -3), b = 1, r.position.z = 6.5), a.scale.setScalar(b * o.scale);
		},
		render() {
			let e = t();
			m.size = e.particleSize, m.opacity = e.particleOpacity, h.opacity = e.orbitOpacity, y.forEach((t) => t.opacity = e.haloOpacity), a.scale.setScalar(b * e.scale), a.rotation.y += 8e-4 * e.speed, a.rotation.x += 3e-4 * e.speed, a.children.forEach((t, n) => {
				t.type === "Line" && (t.rotation.z += 4e-4 * e.speed * (n % 2 == 0 ? 1 : -1));
			}), i.render(n, r);
		},
		dispose() {
			p.dispose(), m.dispose(), h.dispose(), g.forEach((e) => e.dispose()), _.forEach((e) => e.dispose()), v.forEach((e) => e.dispose()), i.dispose();
		}
	};
}
// node_modules/@designcodeio/threeui/lib-dist/shaders/orbital-sphere/OrbitalSphereBackground.js
var ru = y();
function iu({ className: e = "", ...t }) {
	let n = (0, g.useRef)(null), r = (0, g.useRef)(null), i = (0, g.useRef)({
		...tu,
		...t
	});
	return i.current = {
		...tu,
		...t
	}, (0, g.useEffect)(() => {
		let e = n.current, t = r.current;
		if (!e || !t) return;
		let a = nu(t, () => i.current), o = 0, s = !0, c = () => {
			let t = e.getBoundingClientRect();
			a.resize(t.width, t.height), a.render();
		}, l = () => {
			a.render(), o = s && !document.hidden ? requestAnimationFrame(l) : 0;
		}, u = new ResizeObserver(c), d = new IntersectionObserver(([e]) => {
			s = e?.isIntersecting ?? !0, s && !o && (o = requestAnimationFrame(l)), !s && o && (cancelAnimationFrame(o), o = 0);
		});
		return u.observe(e), d.observe(e), c(), o = requestAnimationFrame(l), () => {
			o && cancelAnimationFrame(o), u.disconnect(), d.disconnect(), a.dispose();
		};
	}, []), /* @__PURE__ */ (0, ru.jsx)("div", {
		ref: n,
		className: `threeui-background orbital-sphere${e ? ` ${e}` : ""}`,
		children: /* @__PURE__ */ (0, ru.jsx)("canvas", {
			ref: r,
			style: { filter: `hue-rotate(${i.current.hue}deg)` }
		})
	});
}
// src/sphere.jsx
var au = document.getElementById("tui-bg");
au && (0, _.createRoot)(au).render(/* @__PURE__ */ (0, ru.jsx)("div", {
	style: {
		position: "absolute",
		top: 0,
		height: "100%",
		left: "-74%",
		width: "200%"
	},
	children: /* @__PURE__ */ (0, ru.jsx)(iu, {
		className: "tui-full",
		style: {
			position: "absolute",
			inset: 0,
			width: "100%",
			height: "100%"
		},
		scale: .8,
		particleOpacity: 1,
		orbitOpacity: .4,
		haloOpacity: .35,
		particleSize: .019
	})
}));
