import type { PioConfig } from "../types/config";

// Pio 看板娘配置
export const pioConfig: PioConfig = {
	enable: true, // 啓用看板娘
	models: ["/pio/models/NOIR/noir.model3.json"], // 默認模型路徑
	position: "left", // 模型位置
	width: 210, // 默認寬度
	height: 190, // 默認高度
	mode: "draggable", // 默認爲可拖拽模式
	hiddenOnMobile: true, // 默認在移動設備上隱藏
	hideAboutMenu: false, // 隱藏內置 About 菜單按鈕
	dialog: {
		welcome: "歡迎來到 Nekocat 的 Blog！",
		touch: ["你在做什麼？", "不要再摸我了！"],
		home: "點這裡回首頁！",
		skin: ["想看我的新衣服嗎？"],
		close: "下次見～",
		link: "https://github.com/Catneko-0422",
	},
};
