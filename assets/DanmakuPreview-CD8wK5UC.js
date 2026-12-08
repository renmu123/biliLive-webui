import { A as createCommentVNode, Ct as ref, D as computed, F as createVNode, H as inject, I as defineComponent, K as nextTick, Lt as init_shared_esm_bundler, O as createBaseVNode, P as createTextVNode, S as Fragment, V as init_runtime_core_esm_bundler, a as useRoute, dt as withCtx, g as useCssVars, gt as init_reactivity_esm_bundler, j as createElementBlock, k as createBlock, kt as unref, lt as watch, p as init_runtime_dom_esm_bundler, rt as renderList, tn as toDisplayString, tt as openBlock, wt as shallowRef, z as h } from "./request-CWdytPTI.js";
import { F as text_default, I as Input_default, O as secondsToTimemark, T as formatTime, t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-lM74Rkp9.js";
import { i as Tag_default, s as Empty_default, t as Select_default } from "./Select-BnebkhqH.js";
import { t as Space_default } from "./Space-DeT01VEN.js";
import { t as Alert_default } from "./Alert-BiI6uB4W.js";
import { t as Spin_default } from "./Spin-BJiq8Szz.js";
import { t as VirtualList_default } from "./VirtualList-D2AQxGv6.js";
import { Ct as useTheme, In as configProviderInjectionKey, Jr as c, K as Button, Nn as useThemeClass, Pn as useConfig, Qr as cM, W as Card_default, Yr as cB, ei as createKey, lt as derived, o as typographyLight } from "./index-C5MVid5f.js";
import { t as common } from "./common-Me8ij35F.js";
import { d as refDebounced } from "./shared-BRYNkJmg.js";
//#region ../../node_modules/.pnpm/naive-ui@2.44.1_vue@3.5.13_typescript-native-bridge@6.0.3-bridge.15.tsgo.7.0.2_/node_modules/naive-ui/es/typography/src/styles/header.cssr.mjs
var header_cssr_default = cB("h", `
 font-size: var(--n-font-size);
 font-weight: var(--n-font-weight);
 margin: var(--n-margin);
 transition: color .3s var(--n-bezier);
 color: var(--n-text-color);
`, [c("&:first-child", { marginTop: 0 }), cM("prefix-bar", {
	position: "relative",
	paddingLeft: "var(--n-prefix-width)"
}, [
	cM("align-text", { paddingLeft: 0 }, [c("&::before", { left: "calc(-1 * var(--n-prefix-width))" })]),
	c("&::before", `
 content: "";
 width: var(--n-bar-width);
 border-radius: calc(var(--n-bar-width) / 2);
 transition: background-color .3s var(--n-bezier);
 left: 0;
 top: 0;
 bottom: 0;
 position: absolute;
 `),
	c("&::before", { backgroundColor: "var(--n-bar-color)" })
])]);
//#endregion
//#region ../../node_modules/.pnpm/naive-ui@2.44.1_vue@3.5.13_typescript-native-bridge@6.0.3-bridge.15.tsgo.7.0.2_/node_modules/naive-ui/es/typography/src/create-header.mjs
init_runtime_core_esm_bundler();
var headerProps = Object.assign(Object.assign({}, useTheme.props), {
	type: {
		type: String,
		default: "default"
	},
	prefix: String,
	alignText: Boolean
});
var create_header_default = (level) => defineComponent({
	name: `H${level}`,
	props: headerProps,
	setup(props) {
		const { mergedClsPrefixRef, inlineThemeDisabled } = useConfig(props);
		const themeRef = useTheme("Typography", "-h", header_cssr_default, typographyLight, props, mergedClsPrefixRef);
		const cssVarsRef = computed(() => {
			const { type } = props;
			const { common: { cubicBezierEaseInOut }, self: { headerFontWeight, headerTextColor, [createKey("headerPrefixWidth", level)]: prefixWidth, [createKey("headerFontSize", level)]: fontSize, [createKey("headerMargin", level)]: margin, [createKey("headerBarWidth", level)]: barWidth, [createKey("headerBarColor", type)]: barColor } } = themeRef.value;
			return {
				"--n-bezier": cubicBezierEaseInOut,
				"--n-font-size": fontSize,
				"--n-margin": margin,
				"--n-bar-color": barColor,
				"--n-bar-width": barWidth,
				"--n-font-weight": headerFontWeight,
				"--n-text-color": headerTextColor,
				"--n-prefix-width": prefixWidth
			};
		});
		const themeClassHandle = inlineThemeDisabled ? useThemeClass(`h${level}`, computed(() => props.type[0]), cssVarsRef, props) : void 0;
		return {
			mergedClsPrefix: mergedClsPrefixRef,
			cssVars: inlineThemeDisabled ? void 0 : cssVarsRef,
			themeClass: themeClassHandle === null || themeClassHandle === void 0 ? void 0 : themeClassHandle.themeClass,
			onRender: themeClassHandle === null || themeClassHandle === void 0 ? void 0 : themeClassHandle.onRender
		};
	},
	render() {
		var _a;
		const { prefix, alignText, mergedClsPrefix, cssVars, $slots } = this;
		(_a = this.onRender) === null || _a === void 0 || _a.call(this);
		return h(`h${level}`, {
			class: [
				`${mergedClsPrefix}-h`,
				`${mergedClsPrefix}-h${level}`,
				this.themeClass,
				{
					[`${mergedClsPrefix}-h--prefix-bar`]: prefix,
					[`${mergedClsPrefix}-h--align-text`]: alignText
				}
			],
			style: cssVars
		}, $slots);
	}
});
create_header_default("1");
var NH2 = create_header_default("2");
create_header_default("3");
create_header_default("4");
create_header_default("5");
create_header_default("6");
//#endregion
//#region ../../node_modules/.pnpm/naive-ui@2.44.1_vue@3.5.13_typescript-native-bridge@6.0.3-bridge.15.tsgo.7.0.2_/node_modules/naive-ui/es/composables/use-theme-vars.mjs
init_runtime_core_esm_bundler();
function useThemeVars() {
	const configProviderInjection = inject(configProviderInjectionKey, null);
	return computed(() => {
		if (configProviderInjection === null) return derived;
		const { mergedThemeRef: { value: mergedTheme }, mergedThemeOverridesRef: { value: mergedThemeOverrides } } = configProviderInjection;
		const currentThemeVars = (mergedTheme === null || mergedTheme === void 0 ? void 0 : mergedTheme.common) || derived;
		if (mergedThemeOverrides === null || mergedThemeOverrides === void 0 ? void 0 : mergedThemeOverrides.common) return Object.assign({}, currentThemeVars, mergedThemeOverrides.common);
		else return currentThemeVars;
	});
}
//#endregion
//#region src/renderer/src/pages/DanmakuPreview/danmaku.ts
var danmakuLabels = {
	text: "弹幕",
	gift: "礼物",
	sc: "SC",
	guard: "上舰"
};
var timestampSeconds = (value) => {
	const timestamp = Number(value);
	if (!Number.isFinite(timestamp) || timestamp <= 0) return void 0;
	return timestamp > 1e10 ? timestamp / 1e3 : timestamp;
};
/** 与 VideoCut 使用相同的解析结果，补齐展示字段并合并四类记录。 */
function createPreviewItems(data) {
	const start = timestampSeconds(data.metadata?.video_start_time);
	const result = [];
	const groups = {
		text: data.danmu,
		gift: data.gift,
		sc: data.sc,
		guard: data.guard
	};
	for (const type of Object.keys(groups)) for (const [index, item] of (groups[type] ?? []).entries()) {
		const ts = Number(item.ts);
		let content = String(item.text ?? "");
		if (item.type === "gift" || item.type === "guard") {
			const name = String(item.gift_name || danmakuLabels[type]);
			const count = Number(item.gift_count);
			content = `${name}${Number.isFinite(count) && count > 0 ? ` × ${count}` : ""}${content ? ` · ${content}` : ""}`;
		} else if (type === "sc") {
			const price = Number(item.gift_price);
			if (Number.isFinite(price) && price > 0) content = `¥${price} ${content}`.trim();
		}
		result.push({
			key: `${type}-${index}`,
			type,
			ts,
			timestamp: timestampSeconds(item.timestamp) ?? (start !== void 0 && Number.isFinite(ts) && ts >= 0 ? start + ts : void 0),
			user: String(item.user ?? ""),
			content
		});
	}
	const sortTime = (item) => Number.isFinite(item.ts) && item.ts >= 0 ? item.ts : Infinity;
	return result.sort((a, b) => sortTime(a) - sortTime(b));
}
function filterPreviewItems(items, type, keyword, field) {
	const query = keyword.trim().toLocaleLowerCase();
	if (type === "all" && !query) return items;
	return items.filter((item) => {
		if (type !== "all" && item.type !== type) return false;
		if (!query) return true;
		return field !== "user" && item.content.toLocaleLowerCase().includes(query) || field !== "content" && item.user.toLocaleLowerCase().includes(query);
	});
}
//#endregion
//#region src/renderer/src/pages/DanmakuPreview/index.vue?vue&type=script&setup=true&lang.ts
init_runtime_dom_esm_bundler(), init_runtime_core_esm_bundler();
init_shared_esm_bundler(), init_reactivity_esm_bundler();
var _hoisted_1 = { class: "danmaku-preview-page" };
var _hoisted_2 = {
	key: 0,
	class: "metadata"
};
var _hoisted_3 = ["aria-busy"];
var _hoisted_4 = { class: "filters" };
var _hoisted_5 = { class: "search-controls" };
var _hoisted_6 = { class: "time-controls" };
var _hoisted_7 = {
	key: 0,
	class: "danmaku-table",
	role: "table",
	"aria-label": "弹幕列表"
};
var _hoisted_8 = {
	class: "table-header table-row",
	role: "row"
};
var _hoisted_9 = { role: "columnheader" };
var _hoisted_10 = {
	class: "time-cell",
	role: "cell"
};
var _hoisted_11 = { role: "cell" };
var _hoisted_12 = {
	class: "user-cell",
	role: "cell"
};
var _hoisted_13 = {
	class: "content-cell",
	role: "cell"
};
//#endregion
//#region src/renderer/src/pages/DanmakuPreview/index.vue
var DanmakuPreview_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "index",
	setup(__props) {
		useCssVars((_ctx) => ({
			"4992351a": unref(theme).tableHeaderColor,
			"bd8e2ad6": unref(theme).dividerColor,
			"a0106ddc": unref(theme).hoverColor,
			"1798f370": unref(theme).textColor3
		}));
		const route = useRoute();
		const theme = useThemeVars();
		const filePath = computed(() => typeof route.query.path === "string" ? route.query.path : "");
		const fileName = computed(() => filePath.value.split(/[\\/]/).pop());
		const kinds = [
			"text",
			"gift",
			"sc",
			"guard"
		];
		const items = shallowRef([]);
		const metadata = shallowRef();
		const loading = ref(false);
		const error = ref("");
		const reloadKey = ref(0);
		const virtualList = ref();
		const keyword = ref("");
		const debouncedKeyword = refDebounced(keyword, 300);
		const searchField = ref("all");
		const selectedType = ref("all");
		const timeMode = ref("relative");
		const searchFieldOptions = [
			{
				label: "内容 / 用户名",
				value: "all"
			},
			{
				label: "内容",
				value: "content"
			},
			{
				label: "用户名",
				value: "user"
			}
		];
		const timeOptions = [{
			label: "相对时间",
			value: "relative"
		}, {
			label: "实际时间",
			value: "absolute"
		}];
		const tagTypes = {
			text: "success",
			gift: "info",
			sc: "warning",
			guard: "error"
		};
		const counts = computed(() => {
			const counts = {
				text: 0,
				gift: 0,
				sc: 0,
				guard: 0
			};
			for (const item of items.value) counts[item.type]++;
			return counts;
		});
		const typeOptions = computed(() => [{
			label: "全部",
			value: "all",
			count: items.value.length
		}, ...kinds.map((type) => ({
			label: danmakuLabels[type],
			value: type,
			count: counts.value[type]
		}))]);
		const displayList = computed(() => filterPreviewItems(items.value, selectedType.value, debouncedKeyword.value, searchField.value));
		const displayTime = (item) => {
			if (timeMode.value === "absolute") return item.timestamp === void 0 ? "—" : formatTime(item.timestamp * 1e3);
			return Number.isFinite(item.ts) && item.ts >= 0 ? secondsToTimemark(item.ts) : "—";
		};
		watch([filePath, reloadKey], async ([path], _oldValue, onCleanup) => {
			const controller = new AbortController();
			onCleanup(() => controller.abort());
			items.value = [];
			metadata.value = void 0;
			error.value = "";
			loading.value = false;
			keyword.value = "";
			selectedType.value = "all";
			if (!path) {
				error.value = "缺少弹幕文件路径";
				return;
			}
			if (!path.toLowerCase().endsWith(".xml")) {
				error.value = "仅支持预览 XML 弹幕文件";
				return;
			}
			loading.value = true;
			try {
				const data = await common.parseDanmu(path, controller.signal);
				if (controller.signal.aborted) return;
				items.value = createPreviewItems(data);
				metadata.value = data.metadata;
			} catch (cause) {
				if (!controller.signal.aborted) error.value = cause?.message || String(cause || "解析文件失败");
			} finally {
				if (!controller.signal.aborted) loading.value = false;
			}
		}, { immediate: true });
		watch(displayList, async () => {
			await nextTick();
			virtualList.value?.scrollTo({ top: 0 });
		});
		return (_ctx, _cache) => {
			const _component_n_h2 = NH2;
			const _component_n_text = text_default;
			const _component_n_button = Button;
			const _component_n_space = Space_default;
			const _component_n_alert = Alert_default;
			const _component_n_card = Card_default;
			const _component_n_select = Select_default;
			const _component_n_input = Input_default;
			const _component_n_tag = Tag_default;
			const _component_n_virtual_list = VirtualList_default;
			const _component_n_empty = Empty_default;
			const _component_n_spin = Spin_default;
			return openBlock(), createElementBlock("div", _hoisted_1, [
				createBaseVNode("div", null, [
					createVNode(_component_n_h2, { class: "file-name" }, {
						default: withCtx(() => [createTextVNode(toDisplayString(fileName.value || "弹幕预览"), 1)]),
						_: 1
					}),
					createVNode(_component_n_text, {
						depth: "3",
						class: "file-path"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(filePath.value), 1)]),
						_: 1
					}),
					metadata.value?.streamer || metadata.value?.live_title ? (openBlock(), createElementBlock("div", _hoisted_2, [createVNode(_component_n_text, { depth: "3" }, {
						default: withCtx(() => [createTextVNode(toDisplayString([metadata.value.streamer, metadata.value.live_title].filter(Boolean).join(" · ")), 1)]),
						_: 1
					})])) : createCommentVNode("", true)
				]),
				error.value ? (openBlock(), createBlock(_component_n_alert, {
					key: 0,
					type: "error",
					title: "加载弹幕失败"
				}, {
					default: withCtx(() => [createVNode(_component_n_space, { align: "center" }, {
						default: withCtx(() => [createBaseVNode("span", null, toDisplayString(error.value), 1), createVNode(_component_n_button, {
							size: "small",
							onClick: _cache[0] || (_cache[0] = ($event) => reloadKey.value++)
						}, {
							default: withCtx(() => _cache[4] || (_cache[4] = [createTextVNode("重试")])),
							_: 1
						})]),
						_: 1
					})]),
					_: 1
				})) : createCommentVNode("", true),
				createVNode(_component_n_spin, {
					class: "preview-spin",
					show: loading.value,
					description: "正在解析弹幕文件…",
					"content-style": "height: 100%; min-height: 0;"
				}, {
					default: withCtx(() => [createBaseVNode("div", {
						class: "preview-content",
						"aria-busy": loading.value
					}, [
						createVNode(_component_n_card, { size: "small" }, {
							default: withCtx(() => [createVNode(_component_n_space, { size: 24 }, {
								default: withCtx(() => [createVNode(_component_n_text, null, {
									default: withCtx(() => [createTextVNode("总记录：" + toDisplayString(items.value.length.toLocaleString()), 1)]),
									_: 1
								}), (openBlock(), createElementBlock(Fragment, null, renderList(kinds, (type) => {
									return createVNode(_component_n_text, { key: type }, {
										default: withCtx(() => [createTextVNode(toDisplayString(unref(danmakuLabels)[type]) + "：" + toDisplayString(counts.value[type].toLocaleString()), 1)]),
										_: 2
									}, 1024);
								}), 64))]),
								_: 1
							})]),
							_: 1
						}),
						createBaseVNode("div", _hoisted_4, [
							createBaseVNode("div", _hoisted_5, [createVNode(_component_n_select, {
								value: searchField.value,
								"onUpdate:value": _cache[1] || (_cache[1] = ($event) => searchField.value = $event),
								class: "search-field",
								options: searchFieldOptions,
								"aria-label": "搜索范围"
							}, null, 8, ["value"]), createVNode(_component_n_input, {
								value: keyword.value,
								"onUpdate:value": _cache[2] || (_cache[2] = ($event) => keyword.value = $event),
								clearable: "",
								placeholder: "搜索弹幕内容或发送者",
								"aria-label": "搜索弹幕"
							}, null, 8, ["value"])]),
							!error.value ? (openBlock(), createBlock(_component_n_text, {
								key: 0,
								depth: "3",
								"aria-live": "polite"
							}, {
								default: withCtx(() => [createTextVNode(" 共 " + toDisplayString(items.value.length.toLocaleString()) + " 条记录，当前显示 " + toDisplayString(displayList.value.length.toLocaleString()) + " 条 ", 1)]),
								_: 1
							})) : createCommentVNode("", true),
							createBaseVNode("div", _hoisted_6, [createVNode(_component_n_text, { depth: "3" }, {
								default: withCtx(() => _cache[5] || (_cache[5] = [createTextVNode("时间显示")])),
								_: 1
							}), createVNode(_component_n_select, {
								value: timeMode.value,
								"onUpdate:value": _cache[3] || (_cache[3] = ($event) => timeMode.value = $event),
								class: "time-mode",
								options: timeOptions,
								"aria-label": "时间显示"
							}, null, 8, ["value"])])
						]),
						createVNode(_component_n_space, {
							size: 8,
							"aria-label": "弹幕类型筛选"
						}, {
							default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(typeOptions.value, (option) => {
								return openBlock(), createBlock(_component_n_button, {
									key: option.value,
									type: selectedType.value === option.value ? "primary" : "default",
									secondary: selectedType.value === option.value,
									"aria-pressed": selectedType.value === option.value,
									size: "small",
									onClick: ($event) => selectedType.value = option.value
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(option.label) + " " + toDisplayString(option.count.toLocaleString()), 1)]),
									_: 2
								}, 1032, [
									"type",
									"secondary",
									"aria-pressed",
									"onClick"
								]);
							}), 128))]),
							_: 1
						}),
						!error.value ? (openBlock(), createElementBlock("div", _hoisted_7, [createBaseVNode("div", _hoisted_8, [
							createBaseVNode("div", _hoisted_9, toDisplayString(timeMode.value === "relative" ? "出现时间" : "实际时间"), 1),
							_cache[6] || (_cache[6] = createBaseVNode("div", { role: "columnheader" }, "类型", -1)),
							_cache[7] || (_cache[7] = createBaseVNode("div", { role: "columnheader" }, "发送者", -1)),
							_cache[8] || (_cache[8] = createBaseVNode("div", { role: "columnheader" }, "内容", -1))
						]), displayList.value.length ? (openBlock(), createBlock(_component_n_virtual_list, {
							key: 0,
							ref_key: "virtualList",
							ref: virtualList,
							class: "danmaku-list",
							items: displayList.value,
							"item-size": 36,
							"item-resizable": "",
							role: "rowgroup"
						}, {
							default: withCtx(({ item }) => [(openBlock(), createElementBlock("div", {
								key: item.key,
								class: "table-row danmaku-row",
								role: "row"
							}, [
								createBaseVNode("div", _hoisted_10, toDisplayString(displayTime(item)), 1),
								createBaseVNode("div", _hoisted_11, [createVNode(_component_n_tag, {
									type: tagTypes[item.type],
									size: "small",
									bordered: false
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(danmakuLabels)[item.type]), 1)]),
									_: 2
								}, 1032, ["type"])]),
								createBaseVNode("div", _hoisted_12, toDisplayString(item.user || "—"), 1),
								createBaseVNode("div", _hoisted_13, toDisplayString(item.content || "—"), 1)
							]))]),
							_: 1
						}, 8, ["items"])) : (openBlock(), createBlock(_component_n_empty, {
							key: 1,
							class: "empty-list",
							description: loading.value ? "正在加载弹幕…" : items.value.length ? "没有匹配的记录" : "文件中没有弹幕记录"
						}, null, 8, ["description"]))])) : createCommentVNode("", true)
					], 8, _hoisted_3)]),
					_: 1
				}, 8, ["show"])
			]);
		};
	}
}), [["__scopeId", "data-v-3d837c80"]]);
//#endregion
export { DanmakuPreview_default as default };
