import { Component as e, createContext as t, createElement as n } from "react";
//#region node_modules/react-error-boundary/dist/react-error-boundary.js
var r = t(null), i = {
	didCatch: !1,
	error: null
}, a = class extends e {
	constructor(e) {
		super(e), this.resetErrorBoundary = this.resetErrorBoundary.bind(this), this.state = i;
	}
	static getDerivedStateFromError(e) {
		return {
			didCatch: !0,
			error: e
		};
	}
	resetErrorBoundary(...e) {
		let { didCatch: t } = this.state;
		t && (this.props.onReset?.({
			args: e,
			reason: "imperative-api"
		}), this.setState(i));
	}
	componentDidCatch(e, t) {
		this.props.onError?.(e, t);
	}
	componentDidUpdate(e, t) {
		let { didCatch: n } = this.state, { resetKeys: r } = this.props;
		n && t.didCatch && o(e.resetKeys, r) && (this.props.onReset?.({
			next: r,
			prev: e.resetKeys,
			reason: "keys"
		}), this.setState(i));
	}
	render() {
		let { children: e, fallbackRender: t, FallbackComponent: i, fallback: a } = this.props, { didCatch: o, error: s } = this.state, c = e;
		if (o) {
			let e = {
				error: s,
				resetErrorBoundary: this.resetErrorBoundary
			};
			if (typeof t == "function") c = t(e);
			else if (i) c = n(i, e);
			else if (a !== void 0) c = a;
			else throw s;
		}
		return n(r.Provider, { value: {
			didCatch: o,
			error: s,
			resetErrorBoundary: this.resetErrorBoundary
		} }, c);
	}
};
function o(e = [], t = []) {
	return e.length !== t.length || e.some((e, n) => !Object.is(e, t[n]));
}
//#endregion
export { a as t };

//# sourceMappingURL=react-error-boundary-BNV50oXY.js.map