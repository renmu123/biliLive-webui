import { H as inject, V as init_runtime_core_esm_bundler, s as throwError } from "./request-CWdytPTI.js";
import { T as messageApiInjectionKey } from "./index-C5MVid5f.js";
//#region ../../node_modules/.pnpm/naive-ui@2.44.1_vue@3.5.13_typescript-native-bridge@6.0.3-bridge.15.tsgo.7.0.2_/node_modules/naive-ui/es/message/src/use-message.mjs
init_runtime_core_esm_bundler();
function useMessage() {
	const api = inject(messageApiInjectionKey, null);
	if (api === null) throwError("use-message", "No outer <n-message-provider /> founded. See prerequisite in https://www.naiveui.com/en-US/os-theme/components/message for more details. If you want to use `useMessage` outside setup, please check https://www.naiveui.com/zh-CN/os-theme/components/message#Q-&-A.");
	return api;
}
//#endregion
export { useMessage as t };
