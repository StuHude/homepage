// ✏️ 论文列表：新增论文时复制一个 { ... } 块修改即可
// selected: true 表示出现在默认的 "Show selected" 视图中
// image: 论文配图（放在 assets/pubs/ 下），留空 "" 则不显示图片
const ME = "<strong>Yicheng Xiao</strong>";

const publications = [
  {
    year: 2026,
    selected: true,
    topics: ["Fine-grained Vision-Language Understanding"],
    image: "assets/pubs/pixclip.png",
    title: "PixCLIP: Towards Fine-grained Vision-Language Understanding via Any-granularity Pixel-Text Alignment",
    authors: `${ME}<sup>*</sup>, Yu Chen<sup>*</sup>, Haoxuan Ma<sup>*</sup>, Jiale Hong, Caorui Li, Lingxiang Wu, Haiyun Guo, Jinqiao Wang`,
    shortVenue: "ICML 2026",
    highlighted: true,
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2511.04601" },
      { label: "Code", url: "https://github.com/StuHude/PixCLIP" }
    ]
  },
  {
    year: 2026,
    selected: true,
    topics: ["Multimodal Reasoning"],
    image: "",
    title: "Dual-Latent Memory Routing for Vision-Language Reasoning",
    authors: `Hao-Xuan Ma<sup>*</sup>, Jin-Fei Qi, ${ME}<sup>*</sup>, Han-Jia Ye`,
    shortVenue: "ICML 2026 Spotlight",
    highlighted: true,
    links: [{ label: "arXiv", url: "https://arxiv.org/abs/2609.05539" }]
  },
  {
    year: 2026,
    selected: true,
    topics: ["Fine-grained Vision-Language Understanding"],
    image: "",
    title: "PixVL: Scaling for Pixel-Level MLLMs via Unified Mask–Text Consistency Training",
    authors: `${ME}, Haoxuan Ma, Caorui Li, Yucheng Wu, Weijie Wang, Haoxiao Wang, Shuang Chen, Fan Yang, Haiyun Guo, Jinqiao Wang`,
    shortVenue: "Under Review",
    highlighted: false,
    links: [{ label: "arXiv", url: "https://arxiv.org/abs/2608.01354" }]
  },
  {
    year: 2026,
    selected: true,
    topics: ["Fine-grained Vision-Language Understanding", "Reinforcement Learning"],
    image: "",
    title: "Pixel-OPSD: Beyond Scalar Rewards for Pixel-Level MLLMs via On-Policy Self-Distillation",
    authors: `${ME}, et al.`,
    shortVenue: "Under Review",
    highlighted: false,
    links: [{ label: "OpenReview", url: "https://openreview.net/forum?id=lJR5LEIuJi" }]
  },
  {
    year: 2026,
    selected: true,
    topics: ["Multimodal Reasoning", "Reinforcement Learning"],
    image: "",
    title: "Mitigating Modality Interference for Unified Reasoning and Perception in Multimodal Large Language Models",
    authors: `${ME}<sup>*</sup>, et al.`,
    shortVenue: "Under Review",
    highlighted: false,
    links: [{ label: "OpenReview", url: "https://openreview.net/forum?id=QBTLAL9MR9" }]
  },
  {
    year: 2026,
    selected: false,
    topics: ["Multimodal Reasoning", "Reinforcement Learning"],
    image: "",
    title: "Stable-MM-R1: Anchoring Multimodal Reasoning Dynamics via Entropy-Guided Stratification",
    authors: `Yimeng Ye, Shuang Chen, Wenxuan Huang, Manyuan Zhang, Kaituo Feng, Zhangquan Chen, Jiayu Chen, Yucheng Zhou, ${ME}, Zhiyuan Feng, Tianyu Shi`,
    shortVenue: "EMNLP 2026",
    highlighted: true,
    links: [{ label: "arXiv", url: "https://arxiv.org/abs/2609.07148" }]
  },
  {
    year: 2026,
    selected: false,
    topics: ["Multimodal Reasoning"],
    image: "",
    title: "Token-Disentangled Latent Test-Time Scaling for Vision-Language Reasoning",
    authors: `Hao-Xuan Ma, Yihao Liu, Yutao Sun, Yanting Miao, Mengyu Zhou, ${ME}, Long Chen, Zhenguo Li, Han-Jia Ye, Xiaoxi Jiang, Guanjun Jiang`,
    shortVenue: "EMNLP 2026",
    highlighted: true,
    links: [{ label: "arXiv", url: "https://arxiv.org/abs/2609.35228" }]
  },
  {
    year: 2026,
    selected: false,
    topics: ["Generation & Embodied AI"],
    image: "",
    title: "DriveGen3D: Boosting Feed-Forward Driving Scene Generation with Efficient Video Diffusion",
    authors: `Weijie Wang, Jiagang Zhu, Zeyu Zhang, Xiaofeng Wang, Zheng Zhu, Guosheng Zhao, Chaojun Ni, Haoxiao Wang, Guan Huang, Xinze Chen, Yukun Zhou, Wenkang Qin, Duochao Shi, Haoyun Li, ${ME}, Donny Y. Chen, Jiwen Lu`,
    shortVenue: "ICME 2026 Oral",
    highlighted: true,
    links: [{ label: "arXiv", url: "https://arxiv.org/abs/2510.15264" }]
  },
  {
    year: 2025,
    selected: false,
    topics: ["Generation & Embodied AI"],
    image: "",
    title: "TransDiff: Diffusion-Based Method for Manipulating Transparent Objects Using a Single RGB-D Image",
    authors: `Haoxiao Wang, Kaichen Zhou, Binrui Gu, Zhiyuan Feng, Weijie Wang, Peilin Sun, ${ME}, Jianhua Zhang, Hao Dong`,
    shortVenue: "ICRA 2025",
    highlighted: true,
    links: [{ label: "arXiv", url: "https://arxiv.org/abs/2503.12779" }]
  }
];
