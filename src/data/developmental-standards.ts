import type { Domain, StageStandard } from "@/types/baby";

export const DOMAINS: Domain[] = [
  "vision",
  "hearing",
  "tactile",
  "mobility",
  "language",
  "manual",
];

export const DOMAIN_LABELS: Record<
  Domain,
  { "zh-CN": string; "zh-TW": string; en: string }
> = {
  vision: { "zh-CN": "视觉", "zh-TW": "視覺", en: "Vision" },
  hearing: { "zh-CN": "听觉", "zh-TW": "聽覺", en: "Hearing" },
  tactile: { "zh-CN": "触觉", "zh-TW": "觸覺", en: "Tactile" },
  mobility: { "zh-CN": "肢体动作", "zh-TW": "肢體動作", en: "Mobility" },
  language: { "zh-CN": "语言能力", "zh-TW": "語言能力", en: "Language" },
  manual: { "zh-CN": "手的灵活度", "zh-TW": "手的靈活度", en: "Manual" },
};

/** IAHP / Glenn Doman developmental profile (0–6y), aligned with workshop CSV + overview chart. */
export const STAGES: StageStandard[] = [
  {
    id: 1,
    name: {
      "zh-CN": "第一阶段",
      "zh-TW": "第一階段",
      en: "Stage I",
    },
    brainArea: {
      "zh-CN": "延髓与脊髓",
      "zh-TW": "延髓與脊髓",
      en: "Medulla & Spinal Cord",
    },
    superiorMonths: 0.17, // ~5 days
    standardMonths: 1,
    delayedMonths: 2,
    domains: {
      vision: {
        "zh-CN": "光反射：对突然强光有瞳孔收缩反应",
        "zh-TW": "光反射：對突然強光有瞳孔收縮反應",
        en: "Light reflex: pupils constrict to sudden bright light",
      },
      hearing: {
        "zh-CN": "惊吓反射：对突然响声有惊跳反应",
        "zh-TW": "驚嚇反射：對突然響聲有驚跳反應",
        en: "Startle reflex to sudden loud sounds",
      },
      tactile: {
        "zh-CN": "巴宾斯基反射：刺激足底时脚趾呈扇形张开",
        "zh-TW": "巴賓斯基反射：刺激足底時腳趾呈扇形張開",
        en: "Babinski reflex when sole is stroked",
      },
      mobility: {
        "zh-CN": "出生时肢体不随意踢蹬",
        "zh-TW": "出生時肢體不隨意踢蹬",
        en: "Random kicking movements of limbs",
      },
      language: {
        "zh-CN": "出生发出的第一声无意义哭声",
        "zh-TW": "出生發出的第一聲無意義哭聲",
        en: "Birth cry without communicative meaning",
      },
      manual: {
        "zh-CN": "抓握反射：指触掌心时紧握手指",
        "zh-TW": "抓握反射：指觸掌心時緊握手指",
        en: "Grasp reflex when palm is touched",
      },
    },
    tips: {
      "zh-CN":
        "提供高对比黑白图卡；每天多次短时柔和声响与皮肤接触；安全抱姿与俯卧短练；及时回应哭声。",
      "zh-TW":
        "提供高對比黑白圖卡；每天多次短時柔和聲響與皮膚接觸；安全抱姿與俯臥短練；及時回應哭聲。",
      en: "Use high-contrast cards; short gentle sound and touch sessions; safe tummy time; respond promptly to crying.",
    },
    references: ["https://www.fhs.gov.hk/tc_chi/health_info/child/15648.pdf"],
  },
  {
    id: 2,
    name: {
      "zh-CN": "第二阶段",
      "zh-TW": "第二階段",
      en: "Stage II",
    },
    brainArea: {
      "zh-CN": "脑桥",
      "zh-TW": "腦橋",
      en: "Pons",
    },
    superiorMonths: 1,
    standardMonths: 2.5,
    delayedMonths: 5,
    domains: {
      vision: {
        "zh-CN": "能看见物体轮廓（如一块木头）",
        "zh-TW": "能看見物體輪廓（如一塊木頭）",
        en: "Sees outlines of objects (e.g. a block of wood)",
      },
      hearing: {
        "zh-CN": "对具威胁性的声音有反应",
        "zh-TW": "對具威脅性的聲音有反應",
        en: "Reacts to threatening or startling sounds",
      },
      tactile: {
        "zh-CN": "能分辨极端感觉（如冰与热）",
        "zh-TW": "能分辨極端感覺（如冰與熱）",
        en: "Distinguishes extreme sensations (ice vs heat)",
      },
      mobility: {
        "zh-CN": "在腹部姿位开始交叉式匍匐向前",
        "zh-TW": "在腹部姿位開始交叉式匍匐向前",
        en: "Cross-pattern belly crawling begins",
      },
      language: {
        "zh-CN": "因疼痛或威胁发出有意义的长时间哭声",
        "zh-TW": "因疼痛或威脅發出有意義的長時間哭聲",
        en: "Meaningful prolonged crying due to pain or threat",
      },
      manual: {
        "zh-CN": "能抓取并放开手中物品",
        "zh-TW": "能抓取並放開手中物品",
        en: "Grasps and releases objects",
      },
    },
    tips: {
      "zh-CN":
        "提供轮廓鲜明玩具；持续听觉刺激；温差安全触觉游戏；鼓励腹部交叉匍匐；练习抓放不同大小物品。",
      "zh-TW":
        "提供輪廓鮮明玩具；持續聽覺刺激；溫差安全觸覺遊戲；鼓勵腹部交叉匍匐；練習抓放不同大小物品。",
      en: "Offer high-outline toys; rich auditory input; safe temperature-touch play; encourage belly crawling; practice grasp/release.",
    },
    references: ["https://www.fhs.gov.hk/tc_chi/health_info/child/15650.pdf"],
  },
  {
    id: 3,
    name: {
      "zh-CN": "第三阶段",
      "zh-TW": "第三階段",
      en: "Stage III",
    },
    brainArea: {
      "zh-CN": "中脑",
      "zh-TW": "中腦",
      en: "Midbrain",
    },
    superiorMonths: 3.5,
    standardMonths: 7,
    delayedMonths: 14,
    domains: {
      vision: {
        "zh-CN": "能看清物体细节（如母亲微笑）",
        "zh-TW": "能看清物體細節（如母親微笑）",
        en: "Sees fine detail (e.g. mother's smile)",
      },
      hearing: {
        "zh-CN": "能理解声调/语调的含义",
        "zh-TW": "能理解聲調/語調的含義",
        en: "Understands meaning of tone and intonation",
      },
      tactile: {
        "zh-CN": "能分辨细微感觉差异（温与凉）",
        "zh-TW": "能分辨細微感覺差異（溫與涼）",
        en: "Distinguishes fine sensory differences (warm vs cool)",
      },
      mobility: {
        "zh-CN": "手膝交叉式爬行",
        "zh-TW": "手膝交叉式爬行",
        en: "Cross-pattern crawling on hands and knees",
      },
      language: {
        "zh-CN": "发出有意义的声音（如呀呀、咯咯笑）",
        "zh-TW": "發出有意義的聲音（如呀呀、咯咯笑）",
        en: "Produces meaningful vocalizations (babble, laughter)",
      },
      manual: {
        "zh-CN": "能有意抓取并持物",
        "zh-TW": "能有意抓取並持物",
        en: "Voluntarily grasps and holds objects",
      },
    },
    tips: {
      "zh-CN":
        "面对面微笑与表情游戏；丰富语调朗读；多样材质触觉；安全地面爬行；积木抓握与传递。",
      "zh-TW":
        "面對面微笑與表情遊戲；豐富語調朗讀；多樣材質觸覺；安全地面爬行；積木抓握與傳遞。",
      en: "Face-to-face smile play; expressive reading aloud; varied textures; safe crawling space; grasp and transfer toys.",
    },
    references: ["https://www.fhs.gov.hk/tc_chi/health_info/child/15678.pdf"],
  },
  {
    id: 4,
    name: {
      "zh-CN": "第四阶段",
      "zh-TW": "第四階段",
      en: "Stage IV",
    },
    brainArea: {
      "zh-CN": "大脑皮层·初期",
      "zh-TW": "大腦皮層·初期",
      en: "Cortical — Initial",
    },
    superiorMonths: 6,
    standardMonths: 12,
    delayedMonths: 24,
    domains: {
      vision: {
        "zh-CN": "立体视觉：双眼可判断物体距离",
        "zh-TW": "立體視覺：雙眼可判斷物體距離",
        en: "Stereoscopic vision / depth perception",
      },
      hearing: {
        "zh-CN": "能理解简单单词",
        "zh-TW": "能理解簡單單詞",
        en: "Understands simple words",
      },
      tactile: {
        "zh-CN": "通过触摸物体各面勾勒形状",
        "zh-TW": "透過觸摸物體各面勾勒形狀",
        en: "Outlines object shape by touching surfaces",
      },
      mobility: {
        "zh-CN": "手臂平举或更高以保持平衡，练习站走",
        "zh-TW": "手臂平舉或更高以保持平衡，練習站走",
        en: "Arms at/above shoulder height for balance while standing/walking",
      },
      language: {
        "zh-CN": "自然正确使用 1–2 个词",
        "zh-TW": "自然正確使用 1–2 個詞",
        en: "Uses 1–2 words meaningfully",
      },
      manual: {
        "zh-CN": "双手配合完成皮质层动作",
        "zh-TW": "雙手配合完成皮質層動作",
        en: "Bimanual cortical-level hand use",
      },
    },
    tips: {
      "zh-CN":
        "远近追逐游戏发展深度视觉；命名日常物品；闭眼摸物说形状；扶站与短距行走；双手传递玩具。",
      "zh-TW":
        "遠近追逐遊戲發展深度視覺；命名日常物品；閉眼摸物說形狀；扶站與短距行走；雙手傳遞玩具。",
      en: "Near-far tracking games; name everyday objects; feel-and-describe shapes; assisted standing/walking; two-hand transfer.",
    },
    references: ["https://www.fhs.gov.hk/tc_chi/health_info/child/15697.pdf"],
  },
  {
    id: 5,
    name: {
      "zh-CN": "第五阶段",
      "zh-TW": "第五階段",
      en: "Stage V",
    },
    brainArea: {
      "zh-CN": "大脑皮层·早期",
      "zh-TW": "大腦皮層·早期",
      en: "Cortical — Early",
    },
    superiorMonths: 9,
    standardMonths: 18,
    delayedMonths: 36,
    domains: {
      vision: {
        "zh-CN": "能分辨相似而不同的物体，识别简单视觉符号",
        "zh-TW": "能分辨相似而不同的物體，識別簡單視覺符號",
        en: "Distinguishes similar objects; recognizes simple visual symbols",
      },
      hearing: {
        "zh-CN": "能理解 10–25 个词",
        "zh-TW": "能理解 10–25 個詞",
        en: "Understands 10–25 words",
      },
      tactile: {
        "zh-CN": "能分辨相似物体的不同",
        "zh-TW": "能分辨相似物體的不同",
        en: "Distinguishes between similar objects by touch",
      },
      mobility: {
        "zh-CN": "双手自然下垂并保持平衡行走",
        "zh-TW": "雙手自然下垂並保持平衡行走",
        en: "Walks with hands down, maintaining balance",
      },
      language: {
        "zh-CN": "能使用 10–25 个词",
        "zh-TW": "能使用 10–25 個詞",
        en: "Uses 10–25 words",
      },
      manual: {
        "zh-CN": "双手合作完成动作（如拍手）",
        "zh-TW": "雙手合作完成動作（如拍手）",
        en: "Both hands cooperate (e.g. clapping)",
      },
    },
    tips: {
      "zh-CN":
        "配对相似图片；扩展理解词汇；触摸辨物游戏；独立平衡行走；拍手、串珠等双手协作。",
      "zh-TW":
        "配對相似圖片；擴展理解詞彙；觸摸辨物遊戲；獨立平衡行走；拍手、串珠等雙手協作。",
      en: "Match similar pictures; expand receptive vocabulary; tactile discrimination; balanced walking; clapping/beading.",
    },
    references: ["https://www.fhs.gov.hk/tc_chi/health_info/child/15654.pdf"],
  },
  {
    id: 6,
    name: {
      "zh-CN": "第六阶段",
      "zh-TW": "第六階段",
      en: "Stage VI",
    },
    brainArea: {
      "zh-CN": "大脑皮层·中期",
      "zh-TW": "大腦皮層·中期",
      en: "Cortical — Intermediate",
    },
    superiorMonths: 18,
    standardMonths: 36,
    delayedMonths: 72,
    domains: {
      vision: {
        "zh-CN": "依据经验识别视觉符号，可学习文字",
        "zh-TW": "依據經驗識別視覺符號，可學習文字",
        en: "Recognizes learned visual symbols; can begin reading characters",
      },
      hearing: {
        "zh-CN": "理解约 2000 词及简单句子",
        "zh-TW": "理解約 2000 詞及簡單句子",
        en: "Understands ~2000 words and simple sentences",
      },
      tactile: {
        "zh-CN": "能用触觉描述物体形状",
        "zh-TW": "能用觸覺描述物體形狀",
        en: "Describes object shape by touch",
      },
      mobility: {
        "zh-CN": "自然交叉模式行走或跑步",
        "zh-TW": "自然交叉模式行走或跑步",
        en: "Natural cross-pattern walking or running",
      },
      language: {
        "zh-CN": "词汇增至约 2000，能说简单句",
        "zh-TW": "詞彙增至約 2000，能說簡單句",
        en: "Vocabulary ~2000; speaks simple sentences",
      },
      manual: {
        "zh-CN": "双手均活跃，但一侧明显更灵巧",
        "zh-TW": "雙手均活躍，但一側明顯更靈巧",
        en: "Both hands active; one clearly more skilled",
      },
    },
    tips: {
      "zh-CN":
        "图卡识字与生活符号；亲子朗读对话；蒙眼摸形描述；户外跑跳交叉步；剪贴画与惯用手练习。",
      "zh-TW":
        "圖卡識字與生活符號；親子朗讀對話；蒙眼摸形描述；戶外跑跳交叉步；剪貼畫與慣用手練習。",
      en: "Symbol/character cards; shared reading; blindfold shape description; outdoor cross-pattern run; craft with preferred hand.",
    },
    references: ["https://www.fhs.gov.hk/tc_chi/health_info/child/15670.pdf"],
  },
  {
    id: 7,
    name: {
      "zh-CN": "第七阶段",
      "zh-TW": "第七階段",
      en: "Stage VII",
    },
    brainArea: {
      "zh-CN": "大脑皮层·晚期",
      "zh-TW": "大腦皮層·晚期",
      en: "Cortical — Advanced",
    },
    superiorMonths: 36,
    standardMonths: 72,
    delayedMonths: 144,
    domains: {
      vision: {
        "zh-CN": "能阅读",
        "zh-TW": "能閱讀",
        en: "Can read",
      },
      hearing: {
        "zh-CN": "完全理解大部分日常对话",
        "zh-TW": "完全理解大部分日常對話",
        en: "Fully understands most everyday conversation",
      },
      tactile: {
        "zh-CN": "立体触觉辨认：触摸即可判断物体是什么",
        "zh-TW": "立體觸覺辨認：觸摸即可判斷物體是什麼",
        en: "Stereognosis: identifies objects by touch alone",
      },
      mobility: {
        "zh-CN": "单侧肢体技巧动作（如单脚踢球）",
        "zh-TW": "單側肢體技巧動作（如單腳踢球）",
        en: "Skilled unilateral movement (e.g. kicking a ball with one foot)",
      },
      language: {
        "zh-CN": "完整词汇，语法正确的句子",
        "zh-TW": "完整詞彙，語法正確的句子",
        en: "Complete vocabulary; grammatically correct sentences",
      },
      manual: {
        "zh-CN": "用灵巧手书写（多为右手）",
        "zh-TW": "用靈巧手書寫（多為右手）",
        en: "Writes with the skilled (often right) hand",
      },
    },
    tips: {
      "zh-CN":
        "分级阅读与讨论；复杂指令游戏；蒙眼辨物竞赛；球类单侧技巧；日记或短句书写。",
      "zh-TW":
        "分級閱讀與討論；複雜指令遊戲；蒙眼辨物競賽；球類單側技巧；日記或短句書寫。",
      en: "Leveled reading & discussion; multi-step verbal games; stereognosis challenges; ball skills; short writing practice.",
    },
    references: ["https://www.fhs.gov.hk/tc_chi/health_info/child/15672.pdf"],
  },
];

export function getStage(id: number): StageStandard | undefined {
  return STAGES.find((s) => s.id === id);
}
