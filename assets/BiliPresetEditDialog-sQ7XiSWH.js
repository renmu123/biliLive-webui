import { Ct as ref, D as computed, Et as toRef, F as createVNode, H as inject, I as defineComponent, O as createBaseVNode, P as createTextVNode, V as init_runtime_core_esm_bundler, W as mergeModels, dt as withCtx, ft as withDirectives, gt as init_reactivity_esm_bundler, j as createElementBlock, k as createBlock, kt as unref, l as createInjectionKey, nt as provide, p as init_runtime_dom_esm_bundler, s as throwError, st as useModel, tt as openBlock, v as vShow, z as h } from "./request-CWdytPTI.js";
import { i as happensIn } from "./create-CudfGvR5.js";
import { H as useMergedState } from "./_plugin-vue_export-helper-lM74Rkp9.js";
import { t as BiliSetting_default } from "./BiliSetting-CSiUXxDD.js";
import { t as ChevronLeft_default } from "./ChevronLeft-B6RtIU6p.js";
import { t as ChevronRight_default } from "./ChevronRight-D086ewFx.js";
import { $ as fadeInHeightExpandTransition, $r as cNotM, Bn as resolveSlotWithTypedProps, Cr as createId, Ct as useTheme, E as Modal_default, Et as useRtl, Hn as resolveWrappedSlotWithProps, Jr as c, K as Button, Nn as useThemeClass, Pn as useConfig, Qr as cM, St as Icon_default, V as collapseLight, W as Card_default, Yn as call, Yr as cB, Zr as cE, br as useFalseUntilTruthy, pt as FadeInExpandTransition_default, yr as useMemo } from "./index-C5MVid5f.js";
//#region ../../node_modules/.pnpm/naive-ui@2.44.1_vue@3.5.13_typescript-native-bridge@6.0.3-bridge.15.tsgo.7.0.2_/node_modules/naive-ui/es/collapse/src/styles/index.cssr.mjs
var index_cssr_default = cB("collapse", "width: 100%;", [cB("collapse-item", `
 font-size: var(--n-font-size);
 color: var(--n-text-color);
 transition:
 color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 margin: var(--n-item-margin);
 `, [
	cM("disabled", [cE("header", "cursor: not-allowed;", [cE("header-main", `
 color: var(--n-title-text-color-disabled);
 `), cB("collapse-item-arrow", `
 color: var(--n-arrow-color-disabled);
 `)])]),
	cB("collapse-item", "margin-left: 32px;"),
	c("&:first-child", "margin-top: 0;"),
	c("&:first-child >", [cE("header", "padding-top: 0;")]),
	cM("left-arrow-placement", [cE("header", [cB("collapse-item-arrow", "margin-right: 4px;")])]),
	cM("right-arrow-placement", [cE("header", [cB("collapse-item-arrow", "margin-left: 4px;")])]),
	cE("content-wrapper", [cE("content-inner", "padding-top: 16px;"), fadeInHeightExpandTransition({ duration: "0.15s" })]),
	cM("active", [cE("header", [cM("active", [cB("collapse-item-arrow", "transform: rotate(90deg);")])])]),
	c("&:not(:first-child)", "border-top: 1px solid var(--n-divider-color);"),
	cNotM("disabled", [
		cM("trigger-area-main", [cE("header", [cE("header-main", "cursor: pointer;"), cB("collapse-item-arrow", "cursor: default;")])]),
		cM("trigger-area-arrow", [cE("header", [cB("collapse-item-arrow", "cursor: pointer;")])]),
		cM("trigger-area-extra", [cE("header", [cE("header-extra", "cursor: pointer;")])])
	]),
	cE("header", `
 font-size: var(--n-title-font-size);
 display: flex;
 flex-wrap: nowrap;
 align-items: center;
 transition: color .3s var(--n-bezier);
 position: relative;
 padding: var(--n-title-padding);
 color: var(--n-title-text-color);
 `, [
		cE("header-main", `
 display: flex;
 flex-wrap: nowrap;
 align-items: center;
 font-weight: var(--n-title-font-weight);
 transition: color .3s var(--n-bezier);
 flex: 1;
 color: var(--n-title-text-color);
 `),
		cE("header-extra", `
 display: flex;
 align-items: center;
 transition: color .3s var(--n-bezier);
 color: var(--n-text-color);
 `),
		cB("collapse-item-arrow", `
 display: flex;
 transition:
 transform .15s var(--n-bezier),
 color .3s var(--n-bezier);
 font-size: 18px;
 color: var(--n-arrow-color);
 `)
	])
])]);
//#endregion
//#region ../../node_modules/.pnpm/naive-ui@2.44.1_vue@3.5.13_typescript-native-bridge@6.0.3-bridge.15.tsgo.7.0.2_/node_modules/naive-ui/es/collapse/src/Collapse.mjs
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
var collapseProps = Object.assign(Object.assign({}, useTheme.props), {
	defaultExpandedNames: {
		type: [Array, String],
		default: null
	},
	expandedNames: [Array, String],
	arrowPlacement: {
		type: String,
		default: "left"
	},
	accordion: {
		type: Boolean,
		default: false
	},
	displayDirective: {
		type: String,
		default: "if"
	},
	triggerAreas: {
		type: Array,
		default: () => [
			"main",
			"extra",
			"arrow"
		]
	},
	onItemHeaderClick: [Function, Array],
	"onUpdate:expandedNames": [Function, Array],
	onUpdateExpandedNames: [Function, Array],
	onExpandedNamesChange: {
		type: [Function, Array],
		validator: () => {
			return true;
		},
		default: void 0
	}
});
var collapseInjectionKey = createInjectionKey("n-collapse");
var Collapse_default = defineComponent({
	name: "Collapse",
	props: collapseProps,
	slots: Object,
	setup(props, { slots }) {
		const { mergedClsPrefixRef, inlineThemeDisabled, mergedRtlRef } = useConfig(props);
		const uncontrolledExpandedNamesRef = ref(props.defaultExpandedNames);
		const controlledExpandedNamesRef = computed(() => props.expandedNames);
		const mergedExpandedNamesRef = useMergedState(controlledExpandedNamesRef, uncontrolledExpandedNamesRef);
		const themeRef = useTheme("Collapse", "-collapse", index_cssr_default, collapseLight, props, mergedClsPrefixRef);
		function doUpdateExpandedNames(names) {
			const { "onUpdate:expandedNames": _onUpdateExpandedNames, onUpdateExpandedNames, onExpandedNamesChange } = props;
			if (onUpdateExpandedNames) call(onUpdateExpandedNames, names);
			if (_onUpdateExpandedNames) call(_onUpdateExpandedNames, names);
			if (onExpandedNamesChange) call(onExpandedNamesChange, names);
			uncontrolledExpandedNamesRef.value = names;
		}
		function doItemHeaderClick(info) {
			const { onItemHeaderClick } = props;
			if (onItemHeaderClick) call(onItemHeaderClick, info);
		}
		function toggleItem(collapse, name, event) {
			const { accordion } = props;
			const { value: expandedNames } = mergedExpandedNamesRef;
			if (accordion) {
				if (collapse) {
					doUpdateExpandedNames([name]);
					doItemHeaderClick({
						name,
						expanded: true,
						event
					});
				} else {
					doUpdateExpandedNames([]);
					doItemHeaderClick({
						name,
						expanded: false,
						event
					});
				}
			} else if (!Array.isArray(expandedNames)) {
				doUpdateExpandedNames([name]);
				doItemHeaderClick({
					name,
					expanded: true,
					event
				});
			} else {
				const activeNames = expandedNames.slice();
				const index = activeNames.findIndex((activeName) => name === activeName);
				if (~index) {
					activeNames.splice(index, 1);
					doUpdateExpandedNames(activeNames);
					doItemHeaderClick({
						name,
						expanded: false,
						event
					});
				} else {
					activeNames.push(name);
					doUpdateExpandedNames(activeNames);
					doItemHeaderClick({
						name,
						expanded: true,
						event
					});
				}
			}
		}
		provide(collapseInjectionKey, {
			props,
			mergedClsPrefixRef,
			expandedNamesRef: mergedExpandedNamesRef,
			slots,
			toggleItem
		});
		const rtlEnabledRef = useRtl("Collapse", mergedRtlRef, mergedClsPrefixRef);
		const cssVarsRef = computed(() => {
			const { common: { cubicBezierEaseInOut }, self: { titleFontWeight, dividerColor, titlePadding, titleTextColor, titleTextColorDisabled, textColor, arrowColor, fontSize, titleFontSize, arrowColorDisabled, itemMargin } } = themeRef.value;
			return {
				"--n-font-size": fontSize,
				"--n-bezier": cubicBezierEaseInOut,
				"--n-text-color": textColor,
				"--n-divider-color": dividerColor,
				"--n-title-padding": titlePadding,
				"--n-title-font-size": titleFontSize,
				"--n-title-text-color": titleTextColor,
				"--n-title-text-color-disabled": titleTextColorDisabled,
				"--n-title-font-weight": titleFontWeight,
				"--n-arrow-color": arrowColor,
				"--n-arrow-color-disabled": arrowColorDisabled,
				"--n-item-margin": itemMargin
			};
		});
		const themeClassHandle = inlineThemeDisabled ? useThemeClass("collapse", void 0, cssVarsRef, props) : void 0;
		return {
			rtlEnabled: rtlEnabledRef,
			mergedTheme: themeRef,
			mergedClsPrefix: mergedClsPrefixRef,
			cssVars: inlineThemeDisabled ? void 0 : cssVarsRef,
			themeClass: themeClassHandle === null || themeClassHandle === void 0 ? void 0 : themeClassHandle.themeClass,
			onRender: themeClassHandle === null || themeClassHandle === void 0 ? void 0 : themeClassHandle.onRender
		};
	},
	render() {
		var _a;
		(_a = this.onRender) === null || _a === void 0 || _a.call(this);
		return h("div", {
			class: [
				`${this.mergedClsPrefix}-collapse`,
				this.rtlEnabled && `${this.mergedClsPrefix}-collapse--rtl`,
				this.themeClass
			],
			style: this.cssVars
		}, this.$slots);
	}
});
//#endregion
//#region ../../node_modules/.pnpm/naive-ui@2.44.1_vue@3.5.13_typescript-native-bridge@6.0.3-bridge.15.tsgo.7.0.2_/node_modules/naive-ui/es/collapse/src/CollapseItemContent.mjs
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler(), init_runtime_dom_esm_bundler();
var CollapseItemContent_default = defineComponent({
	name: "CollapseItemContent",
	props: {
		displayDirective: {
			type: String,
			required: true
		},
		show: Boolean,
		clsPrefix: {
			type: String,
			required: true
		}
	},
	setup(props) {
		return { onceTrue: useFalseUntilTruthy(toRef(props, "show")) };
	},
	render() {
		return h(FadeInExpandTransition_default, null, { default: () => {
			const { show, displayDirective, onceTrue, clsPrefix } = this;
			const useVShow = displayDirective === "show" && onceTrue;
			const contentNode = h("div", { class: `${clsPrefix}-collapse-item__content-wrapper` }, h("div", { class: `${clsPrefix}-collapse-item__content-inner` }, this.$slots));
			return useVShow ? withDirectives(contentNode, [[vShow, show]]) : show ? contentNode : null;
		} });
	}
});
//#endregion
//#region ../../node_modules/.pnpm/naive-ui@2.44.1_vue@3.5.13_typescript-native-bridge@6.0.3-bridge.15.tsgo.7.0.2_/node_modules/naive-ui/es/collapse/src/CollapseItem.mjs
init_runtime_core_esm_bundler(), init_reactivity_esm_bundler();
var CollapseItem_default = defineComponent({
	name: "CollapseItem",
	props: {
		title: String,
		name: [String, Number],
		disabled: Boolean,
		displayDirective: String
	},
	setup(props) {
		const { mergedRtlRef } = useConfig(props);
		const randomName = createId();
		const mergedNameRef = useMemo(() => {
			var _a;
			return (_a = props.name) !== null && _a !== void 0 ? _a : randomName;
		});
		const NCollapse = inject(collapseInjectionKey);
		if (!NCollapse) throwError("collapse-item", "`n-collapse-item` must be placed inside `n-collapse`.");
		const { expandedNamesRef, props: collapseProps, mergedClsPrefixRef, slots: collapseSlots } = NCollapse;
		const collapsedRef = computed(() => {
			const { value: expandedNames } = expandedNamesRef;
			if (Array.isArray(expandedNames)) {
				const { value: name } = mergedNameRef;
				return !~expandedNames.findIndex((expandedName) => expandedName === name);
			} else if (expandedNames) {
				const { value: name } = mergedNameRef;
				return name !== expandedNames;
			}
			return true;
		});
		return {
			rtlEnabled: useRtl("Collapse", mergedRtlRef, mergedClsPrefixRef),
			collapseSlots,
			randomName,
			mergedClsPrefix: mergedClsPrefixRef,
			collapsed: collapsedRef,
			triggerAreas: toRef(collapseProps, "triggerAreas"),
			mergedDisplayDirective: computed(() => {
				const { displayDirective } = props;
				if (displayDirective) return displayDirective;
				else return collapseProps.displayDirective;
			}),
			arrowPlacement: computed(() => {
				return collapseProps.arrowPlacement;
			}),
			handleClick(e) {
				let happensInArea = "main";
				if (happensIn(e, "arrow")) happensInArea = "arrow";
				if (happensIn(e, "extra")) happensInArea = "extra";
				if (!collapseProps.triggerAreas.includes(happensInArea)) return;
				if (NCollapse && !props.disabled) NCollapse.toggleItem(collapsedRef.value, mergedNameRef.value, e);
			}
		};
	},
	render() {
		const { collapseSlots, $slots, arrowPlacement, collapsed, mergedDisplayDirective, mergedClsPrefix, disabled, triggerAreas } = this;
		const headerNode = resolveSlotWithTypedProps($slots.header, { collapsed }, () => [this.title]);
		const headerExtraSlot = $slots["header-extra"] || collapseSlots["header-extra"];
		const arrowSlot = $slots.arrow || collapseSlots.arrow;
		return h("div", { class: [
			`${mergedClsPrefix}-collapse-item`,
			`${mergedClsPrefix}-collapse-item--${arrowPlacement}-arrow-placement`,
			disabled && `${mergedClsPrefix}-collapse-item--disabled`,
			!collapsed && `${mergedClsPrefix}-collapse-item--active`,
			triggerAreas.map((area) => {
				return `${mergedClsPrefix}-collapse-item--trigger-area-${area}`;
			})
		] }, h("div", { class: [`${mergedClsPrefix}-collapse-item__header`, !collapsed && `${mergedClsPrefix}-collapse-item__header--active`] }, h("div", {
			class: `${mergedClsPrefix}-collapse-item__header-main`,
			onClick: this.handleClick
		}, arrowPlacement === "right" && headerNode, h("div", {
			class: `${mergedClsPrefix}-collapse-item-arrow`,
			key: this.rtlEnabled ? 0 : 1,
			"data-arrow": true
		}, resolveSlotWithTypedProps(arrowSlot, { collapsed }, () => [h(Icon_default, { clsPrefix: mergedClsPrefix }, { default: () => this.rtlEnabled ? h(ChevronLeft_default, null) : h(ChevronRight_default, null) })])), arrowPlacement === "left" && headerNode), resolveWrappedSlotWithProps(headerExtraSlot, { collapsed }, (children) => h("div", {
			class: `${mergedClsPrefix}-collapse-item__header-extra`,
			onClick: this.handleClick,
			"data-extra": true
		}, children))), h(CollapseItemContent_default, {
			clsPrefix: mergedClsPrefix,
			displayDirective: mergedDisplayDirective,
			show: !collapsed
		}, $slots));
	}
});
//#endregion
//#region ../../node_modules/.pnpm/@vicons+ionicons5@0.13.0/node_modules/@vicons/ionicons5/es/SettingsOutline.js
init_runtime_core_esm_bundler();
var _hoisted_1$1 = {
	xmlns: "http://www.w3.org/2000/svg",
	"xmlns:xlink": "http://www.w3.org/1999/xlink",
	viewBox: "0 0 512 512"
};
var SettingsOutline_default = defineComponent({
	name: "SettingsOutline",
	render: function render(_ctx, _cache) {
		return openBlock(), createElementBlock("svg", _hoisted_1$1, _cache[0] || (_cache[0] = [createBaseVNode("path", {
			d: "M262.29 192.31a64 64 0 1 0 57.4 57.4a64.13 64.13 0 0 0-57.4-57.4zM416.39 256a154.34 154.34 0 0 1-1.53 20.79l45.21 35.46a10.81 10.81 0 0 1 2.45 13.75l-42.77 74a10.81 10.81 0 0 1-13.14 4.59l-44.9-18.08a16.11 16.11 0 0 0-15.17 1.75A164.48 164.48 0 0 1 325 400.8a15.94 15.94 0 0 0-8.82 12.14l-6.73 47.89a11.08 11.08 0 0 1-10.68 9.17h-85.54a11.11 11.11 0 0 1-10.69-8.87l-6.72-47.82a16.07 16.07 0 0 0-9-12.22a155.3 155.3 0 0 1-21.46-12.57a16 16 0 0 0-15.11-1.71l-44.89 18.07a10.81 10.81 0 0 1-13.14-4.58l-42.77-74a10.8 10.8 0 0 1 2.45-13.75l38.21-30a16.05 16.05 0 0 0 6-14.08c-.36-4.17-.58-8.33-.58-12.5s.21-8.27.58-12.35a16 16 0 0 0-6.07-13.94l-38.19-30A10.81 10.81 0 0 1 49.48 186l42.77-74a10.81 10.81 0 0 1 13.14-4.59l44.9 18.08a16.11 16.11 0 0 0 15.17-1.75A164.48 164.48 0 0 1 187 111.2a15.94 15.94 0 0 0 8.82-12.14l6.73-47.89A11.08 11.08 0 0 1 213.23 42h85.54a11.11 11.11 0 0 1 10.69 8.87l6.72 47.82a16.07 16.07 0 0 0 9 12.22a155.3 155.3 0 0 1 21.46 12.57a16 16 0 0 0 15.11 1.71l44.89-18.07a10.81 10.81 0 0 1 13.14 4.58l42.77 74a10.8 10.8 0 0 1-2.45 13.75l-38.21 30a16.05 16.05 0 0 0-6.05 14.08c.33 4.14.55 8.3.55 12.47z",
			fill: "none",
			stroke: "currentColor",
			"stroke-linecap": "round",
			"stroke-linejoin": "round",
			"stroke-width": "32"
		}, null, -1)]));
	}
});
//#endregion
//#region src/renderer/src/components/BiliPresetEditDialog.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler();
init_reactivity_esm_bundler();
var _hoisted_1 = { style: {
	"max-height": "75vh",
	"overflow": "auto",
	"padding-right": "4px"
} };
var _hoisted_2 = { style: { "text-align": "right" } };
//#endregion
//#region src/renderer/src/components/BiliPresetEditDialog.vue
var BiliPresetEditDialog_default = /* @__PURE__ */ defineComponent({
	__name: "BiliPresetEditDialog",
	props: /*@__PURE__*/ mergeModels({
		presetId: {},
		title: { default: "编辑上传预设" }
	}, {
		"show": {
			type: Boolean,
			default: false
		},
		"showModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels(["saved"], ["update:show"]),
	setup(__props, { emit: __emit }) {
		const props = __props;
		const visible = useModel(__props, "show");
		const emits = __emit;
		const biliSettingRef = ref(null);
		const currentPreset = ref(null);
		const saving = ref(false);
		const handleChange = (value) => {
			currentPreset.value = value;
		};
		const handleSave = async () => {
			if (!biliSettingRef.value) return;
			saving.value = true;
			try {
				if (!await biliSettingRef.value.savePreset()) return;
				if (currentPreset.value) emits("saved", currentPreset.value);
				visible.value = false;
			} finally {
				saving.value = false;
			}
		};
		return (_ctx, _cache) => {
			const _component_n_button = Button;
			const _component_n_card = Card_default;
			const _component_n_modal = Modal_default;
			return openBlock(), createBlock(_component_n_modal, {
				show: visible.value,
				"onUpdate:show": _cache[1] || (_cache[1] = ($event) => visible.value = $event)
			}, {
				default: withCtx(() => [createVNode(_component_n_card, {
					style: { "width": "min(1100px, 92vw)" },
					bordered: false,
					role: "dialog",
					"aria-modal": "true",
					title: props.title
				}, {
					footer: withCtx(() => [createBaseVNode("div", _hoisted_2, [createVNode(_component_n_button, { onClick: _cache[0] || (_cache[0] = ($event) => visible.value = false) }, {
						default: withCtx(() => _cache[2] || (_cache[2] = [createTextVNode("取消")])),
						_: 1
					}), createVNode(_component_n_button, {
						type: "primary",
						style: { "margin-left": "10px" },
						loading: unref(saving),
						disabled: !props.presetId,
						onClick: handleSave
					}, {
						default: withCtx(() => _cache[3] || (_cache[3] = [createTextVNode(" 保存 ")])),
						_: 1
					}, 8, ["loading", "disabled"])])]),
					default: withCtx(() => [createBaseVNode("div", _hoisted_1, [createVNode(BiliSetting_default, {
						ref_key: "biliSettingRef",
						ref: biliSettingRef,
						mode: "edit-only",
						"preset-id": props.presetId,
						"show-action-buttons": false,
						onChange: handleChange
					}, null, 8, ["preset-id"])])]),
					_: 1
				}, 8, ["title"])]),
				_: 1
			}, 8, ["show"]);
		};
	}
});
//#endregion
export { Collapse_default as i, SettingsOutline_default as n, CollapseItem_default as r, BiliPresetEditDialog_default as t };
