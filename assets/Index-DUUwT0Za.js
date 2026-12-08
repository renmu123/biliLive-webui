import { $ as onUnmounted, Ct as ref, I as defineComponent, Q as onMounted, V as init_runtime_core_esm_bundler, a as useRoute, gt as init_reactivity_esm_bundler, k as createBlock, kt as unref, tt as openBlock } from "./request-CWdytPTI.js";
import { t as useMessage } from "./use-message-BF57W4_6.js";
import { r as getDanmaStream } from "./common-Me8ij35F.js";
import { l as useTitle } from "./core-op4Z_SjH.js";
import { t as Index_default$1 } from "./Index-G5jo5lIm.js";
//#region src/renderer/src/pages/LiveVideoPlayer/Index.vue?vue&type=script&setup=true&lang.ts
init_runtime_core_esm_bundler();
init_reactivity_esm_bundler();
//#endregion
//#region src/renderer/src/pages/LiveVideoPlayer/Index.vue
var Index_default = /* @__PURE__ */ defineComponent({
	name: "LiveVideoPlayer",
	__name: "Index",
	setup(__props) {
		const query = useRoute().query;
		useTitle(`${query.owner} 直播中`);
		const message = useMessage();
		let eventSource = null;
		let unmounted = false;
		async function streamLogs() {
			const source = await getDanmaStream(query.liveId);
			if (unmounted) {
				source.close();
				return;
			}
			eventSource = source;
			source.onmessage = function(event) {
				const data = JSON.parse(event.data);
				if (data.type === "error") {
					source.close();
					if (eventSource === source) eventSource = null;
					message.error(data.message || "弹幕连接失败");
					return;
				}
				if (!videoInstance.value) return;
				if (data.type === "super_chat") {
					videoInstance.value.artplayerPluginSC?.emit({
						text: data.text,
						user: data.sender?.name,
						price: data.price,
						avatar: data.sender?.avatar
					});
					return;
				}
				if (!data.text && !data.img) return;
				let mode = 0;
				if ([
					1,
					2,
					3
				].includes(data.mode ?? "")) mode = 0;
				else if (data.mode === 4) mode = 2;
				else if (data.mode === 5) mode = 1;
				videoInstance?.value?.artplayerPluginDanmuku?.emit({
					mode,
					text: data.text,
					img: data.img,
					emoticons: data.emoticons,
					color: data.color,
					border: false
				});
			};
			source.addEventListener("close", () => {
				source.close();
				if (eventSource === source) eventSource = null;
			});
		}
		onMounted(() => {
			streamLogs();
		});
		onUnmounted(() => {
			unmounted = true;
			eventSource?.close();
			eventSource = null;
		});
		const videoInstance = ref(null);
		const handleVideoReady = async (instance) => {
			videoInstance.value = instance;
			if (query.url) {}
		};
		return (_ctx, _cache) => {
			return openBlock(), createBlock(Index_default$1, {
				ref: "videoRef",
				style: { "aspect-ratio": "16 / 9" },
				option: {
					fullscreen: true,
					url: unref(query).url
				},
				"is-live": "",
				plugins: [
					"danmuku",
					"hls",
					"sc"
				],
				onReady: handleVideoReady
			}, null, 8, ["option"]);
		};
	}
});
//#endregion
export { Index_default as default };
