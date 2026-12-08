//#region ../../node_modules/.pnpm/naive-ui@2.44.1_vue@3.5.13_typescript-native-bridge@6.0.3-bridge.15.tsgo.7.0.2_/node_modules/naive-ui/es/_utils/css/format-length.mjs
var pureNumberRegex = /^(\d|\.)+$/;
var numberRegex = /(\d|\.)+/;
function formatLength(length, { c = 1, offset = 0, attachPx = true } = {}) {
	if (typeof length === "number") {
		const result = (length + offset) * c;
		if (result === 0) return "0";
		return `${result}px`;
	} else if (typeof length === "string") {
		if (pureNumberRegex.test(length)) {
			const result = (Number(length) + offset) * c;
			if (attachPx) {
				if (result === 0) return "0";
				return `${result}px`;
			} else return `${result}`;
		} else {
			const result = numberRegex.exec(length);
			if (!result) return length;
			return length.replace(numberRegex, String((Number(result[0]) + offset) * c));
		}
	}
	return length;
}
//#endregion
export { formatLength as t };
