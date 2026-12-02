import { p as e } from "./getters-H0mV17lW.js";
import { ht as t, l as n, r, u as i } from "./canvases-TKC-pP7H.js";
import { t as a } from "./action-types-DjIbTE-A.js";
//#region src/state/actions/canvas.js
function o(e, n, i = void 0, o = {}) {
	return (s, c) => {
		let l = c(), { preserveViewport: u } = t(l).osdConfig, d = i;
		d ||= (r(l, {
			canvasId: n,
			windowId: e
		}) || []).map((e) => e.id), s({
			canvasId: n,
			preserveViewport: o?.preserveViewport ?? u,
			type: a.SET_CANVAS,
			visibleCanvases: d,
			windowId: e
		});
	};
}
function s(e) {
	return (t, r) => {
		let i = r(), a = n(i, { windowId: e }), s = (a || []).map((e) => e.id);
		a && t(o(e, s[0], s));
	};
}
function c(e) {
	return (t, n) => {
		let r = n(), a = i(r, { windowId: e }), s = (a || []).map((e) => e.id);
		a && t(o(e, s[0], s));
	};
}
function l(e, t) {
	return {
		payload: t,
		type: a.UPDATE_VIEWPORT,
		windowId: e
	};
}
//#endregion
//#region src/config/css-ns.js
var u = (t) => [t].flat().map((t) => [e.createGenerateClassNameOptions.productionPrefix, t].join("-")).join(" ");
//#endregion
export { l as a, c as i, o as n, s as r, u as t };

//# sourceMappingURL=css-ns-BelKuXwM.js.map