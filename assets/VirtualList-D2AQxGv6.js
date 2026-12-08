import { Ct as ref, I as defineComponent, V as init_runtime_core_esm_bundler, gt as init_reactivity_esm_bundler, z as h } from "./request-CWdytPTI.js";
import { p as VirtualList_default$1 } from "./Select-BnebkhqH.js";
import { ct as XScrollbar } from "./index-C5MVid5f.js";
//#region ../../node_modules/.pnpm/naive-ui@2.44.1_vue@3.5.13_typescript-native-bridge@6.0.3-bridge.15.tsgo.7.0.2_/node_modules/naive-ui/es/virtual-list/src/VirtualList.mjs
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
var VirtualList_default = defineComponent({
	name: "VirtualList",
	props: {
		scrollbarProps: Object,
		items: {
			type: Array,
			default: () => []
		},
		itemSize: {
			type: Number,
			required: true
		},
		itemResizable: Boolean,
		itemsStyle: [String, Object],
		visibleItemsTag: {
			type: [String, Object],
			default: "div"
		},
		visibleItemsProps: Object,
		ignoreItemResize: Boolean,
		onScroll: Function,
		onWheel: Function,
		onResize: Function,
		defaultScrollKey: [Number, String],
		defaultScrollIndex: Number,
		keyField: {
			type: String,
			default: "key"
		},
		paddingTop: {
			type: [Number, String],
			default: 0
		},
		paddingBottom: {
			type: [Number, String],
			default: 0
		}
	},
	setup(props) {
		const scrollbarInstRef = ref(null);
		const virtualListInstRef = ref(null);
		function syncScrollbar() {
			const { value: scrollbarInst } = scrollbarInstRef;
			if (scrollbarInst) scrollbarInst.sync();
		}
		function handleScroll(e) {
			var _a;
			syncScrollbar();
			(_a = props.onScroll) === null || _a === void 0 || _a.call(props, e);
		}
		function handleResize(e) {
			var _a;
			syncScrollbar();
			(_a = props.onResize) === null || _a === void 0 || _a.call(props, e);
		}
		function handleWheel(e) {
			var _a;
			(_a = props.onWheel) === null || _a === void 0 || _a.call(props, e);
		}
		function scrollTo(options, y) {
			var _a, _b;
			if (typeof options === "number") (_a = virtualListInstRef.value) === null || _a === void 0 || _a.scrollTo(options, y !== null && y !== void 0 ? y : 0);
			else (_b = virtualListInstRef.value) === null || _b === void 0 || _b.scrollTo(options);
		}
		function getScrollContainer() {
			var _a;
			return (_a = virtualListInstRef.value) === null || _a === void 0 ? void 0 : _a.listElRef;
		}
		function getScrollContent() {
			var _a;
			return (_a = virtualListInstRef.value) === null || _a === void 0 ? void 0 : _a.itemsElRef;
		}
		return {
			scrollTo,
			scrollbarInstRef,
			virtualListInstRef,
			getScrollContainer,
			getScrollContent,
			handleScroll,
			handleResize,
			handleWheel
		};
	},
	render() {
		return h(XScrollbar, Object.assign({}, this.scrollbarProps, {
			ref: "scrollbarInstRef",
			container: this.getScrollContainer,
			content: this.getScrollContent
		}), { default: () => {
			return h(VirtualList_default$1, {
				ref: "virtualListInstRef",
				showScrollbar: false,
				items: this.items,
				itemSize: this.itemSize,
				itemResizable: this.itemResizable,
				itemsStyle: this.itemsStyle,
				visibleItemsTag: this.visibleItemsTag,
				visibleItemsProps: this.visibleItemsProps,
				ignoreItemResize: this.ignoreItemResize,
				keyField: this.keyField,
				defaultScrollKey: this.defaultScrollKey,
				defaultScrollIndex: this.defaultScrollIndex,
				paddingTop: this.paddingTop,
				paddingBottom: this.paddingBottom,
				onScroll: this.handleScroll,
				onResize: this.handleResize,
				onWheel: this.handleWheel
			}, { default: ({ item, index }) => {
				var _a, _b;
				return (_b = (_a = this.$slots).default) === null || _b === void 0 ? void 0 : _b.call(_a, {
					item,
					index
				});
			} });
		} });
	}
});
//#endregion
export { VirtualList_default as t };
