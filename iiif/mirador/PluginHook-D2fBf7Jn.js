import { ft as e, mt as t, ot as n, st as r } from "./getters-H0mV17lW.js";
import { cloneElement as i, createElement as a, forwardRef as o, isValidElement as s, useContext as c } from "react";
//#region node_modules/classnames/index.js
var l = /* @__PURE__ */ e(((e, t) => {
	(function() {
		var e = {}.hasOwnProperty;
		function n() {
			for (var e = "", t = 0; t < arguments.length; t++) {
				var n = arguments[t];
				n && (e = i(e, r(n)));
			}
			return e;
		}
		function r(t) {
			if (typeof t == "string" || typeof t == "number") return t;
			if (typeof t != "object") return "";
			if (Array.isArray(t)) return n.apply(null, t);
			if (t.toString !== Object.prototype.toString && !t.toString.toString().includes("[native code]")) return t.toString();
			var r = "";
			for (var a in t) e.call(t, a) && t[a] && (r = i(r, a));
			return r;
		}
		function i(e, t) {
			return t ? e ? e + " " + t : e + t : e;
		}
		t !== void 0 && t.exports ? (n.default = n, t.exports = n) : typeof define == "function" && typeof define.amd == "object" && define.amd ? define("classnames", [], function() {
			return n;
		}) : window.classNames = n;
	})();
})), u = /* @__PURE__ */ t(r(), 1);
function d(e) {
	return { PluginComponents: ((c(n) || {})[e]?.add || []).map((e) => e.component) };
}
//#endregion
//#region src/components/PluginHook.jsx
var f = o(({ classes: e = {}, targetName: t, ...n }, r) => {
	let { PluginComponents: o } = d(t);
	return o ? o.map((e, t) => s(e) ? i(e, {
		...n,
		ref: r
	}) : /* @__PURE__ */ a(e, {
		ref: r,
		...n,
		key: t
	})) : null;
});
f.displayName = "PluginHook", f.propTypes = {
	classes: u.default.object,
	targetName: u.default.string.isRequired
};
//#endregion
export { d as n, l as r, f as t };

//# sourceMappingURL=PluginHook-D2fBf7Jn.js.map