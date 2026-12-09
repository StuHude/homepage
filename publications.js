// ✏️ 论文列表：按此数组顺序显示。新增论文时复制一个 { ... } 块修改即可
// selected: true 表示出现在默认的 "Show selected" 视图中
// date: 录用/投稿时间 (YYYY-MM)，"Show by date" 视图按它从新到旧排序
// image: 论文配图（放在 assets/pubs/ 下）；文件不存在时会自动隐藏图片位
const ME = "<strong>Yicheng Xiao</strong>";
const ME_EQ = "<strong>Yicheng Xiao<sup>*</sup></strong>";  // 共同一作（* 一起加粗）

const publications = [
  {
    year: 2026,
    selected: true,
    topics: ["Fine-grained Vision-Language Understanding"],
    image: "assets/pubs/pixvl.png",
    date: "2026-12",
    title: "PixVL: Scaling for Pixel-Level MLLMs via Unified Mask–Text Consistency Training",
    authors: `${ME_EQ}, Haoxuan Ma<sup>*</sup>, Caorui Li, Yucheng Wu, Weijie Wang, Haoxiao Wang, Shuang Chen, Fan Yang, Haiyun Guo, Jinqiao Wang`,
    shortVenue: "AAAI 2027 Poster",
    highlighted: true,
    links: [{ label: "arXiv", url: "https://arxiv.org/abs/2608.01354" }]
  },
  {
    year: 2026,
    selected: true,
    topics: ["Multimodal Reasoning"],
    image: "assets/pubs/dlmr.png",
    date: "2026-05",
    title: "Dual-Latent Memory Routing for Vision-Language Reasoning",
    authors: `Hao-Xuan Ma<sup>*</sup>, Jin-Fei Qi<sup>*</sup>, ${ME_EQ}, Han-Jia Ye`,
    shortVenue: "ICML 2026 Spotlight",
    highlighted: true,
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2609.05539" },
      { label: "Code", url: "https://github.com/Hunter-Wrynn/DLMR" }
    ]
  },
  {
    year: 2026,
    selected: true,
    topics: ["Fine-grained Vision-Language Understanding"],
    image: "assets/pubs/pixclip.png",
    date: "2026-05",
    title: "PixCLIP: Towards Fine-grained Vision-Language Understanding via Any-granularity Pixel-Text Alignment",
    authors: `${ME_EQ}, Yu Chen<sup>*</sup>, Haoxuan Ma<sup>*</sup>, Jiale Hong, Caorui Li, Lingxiang Wu, Haiyun Guo, Jinqiao Wang`,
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
    topics: ["Fine-grained Vision-Language Understanding", "Reinforcement Learning"],
    image: "assets/pubs/pixelopsd.png",
    date: "2026-11",
    title: "Pixel-OPSD: Beyond Scalar Rewards for Pixel-Level MLLMs via On-Policy Self-Distillation",
    authors: `${ME_EQ}, Yanwen Ding<sup>*</sup>, Yucheng Wu, Zhengbo Zhang, Gengsheng Li, Hongyan An, Hao-Xuan Ma, Jialie Shen, Haiyun Guo, Jinqiao Wang`,
    shortVenue: "CVPR 2027 (Under Review)",
    highlighted: false,
    links: [{ label: "OpenReview", url: "https://openreview.net/forum?id=lJR5LEIuJi" }]
  },
  {
    year: 2026,
    selected: true,
    topics: ["Streaming Video Understanding", "Multimodal Reasoning"],
    image: "assets/pubs/thinking.png",
    date: "2026-11",
    title: "Thinking without Speaking: Continuous Latent Reasoning for Streaming Video Understanding",
    authors: `${ME_EQ}, Xiangnan Wu<sup>*</sup>, Yu Chen, Chengqian Ma, Qianshan Wei, Weijie Wang, Shuang Chen, Hao-Xuan Ma, Jialie Shen, Haiyun Guo`,
    shortVenue: "CVPR 2027 (Under Review)",
    highlighted: false,
    links: []
  },
  {
    year: 2026,
    selected: true,
    topics: ["Streaming Video Understanding"],
    image: "assets/pubs/beyond.png",
    date: "2026-11",
    title: "Beyond Static Snapshots: Differential Entity State Transitions for Streaming Video Understanding",
    authors: `${ME_EQ}, Xiangnan Wu<sup>*</sup>, Chengqian Ma, Yu Chen, Pengyu Li, Haoxiao Wang, Yucheng Wu, Hao-Xuan Ma, Haiyun Guo`,
    shortVenue: "CVPR 2027 (Under Review)",
    highlighted: false,
    links: []
  },
  {
    year: 2026,
    selected: true,
    topics: ["Reinforcement Learning"],
    image: "assets/pubs/factoropd.png",
    date: "2026-09",
    title: "FACTOR-OPD: Allocate Reward-Specific Credit Before Combining Policy Gradients",
    authors: `Hao-Xuan Ma, ${ME}, Ruoxi Cheng, Xiaoliang Fu, Bowen Fang, Long Chen, Zhenguo Li, Han-Jia Ye`,
    shortVenue: "ICLR 2027 (Under Review)",
    highlighted: false,
    links: [{ label: "OpenReview", url: "https://openreview.net/forum?id=BXfjcYNYkF" }]
  },
  {
    year: 2026,
    selected: true,
    topics: ["Generation & Embodied AI"],
    image: "assets/pubs/drivegen3d.png",
    date: "2026-03",
    title: "DriveGen3D: Boosting Feed-Forward Driving Scene Generation with Efficient Video Diffusion",
    authors: `Weijie Wang, Jiagang Zhu, Zeyu Zhang, Xiaofeng Wang, Zheng Zhu, Guosheng Zhao, Chaojun Ni, Haoxiao Wang, Guan Huang, Xinze Chen, Yukun Zhou, Wenkang Qin, Duochao Shi, Haoyun Li, ${ME}, Donny Y. Chen, Jiwen Lu`,
    shortVenue: "ICME 2026 Oral",
    highlighted: true,
    links: [{ label: "arXiv", url: "https://arxiv.org/abs/2510.15264" }]
  },
  {
    year: 2026,
    selected: true,
    topics: ["Multimodal Reasoning", "Reinforcement Learning"],
    image: "assets/pubs/stablemm.png",
    date: "2026-08",
    title: "Stable-MM-R1: Anchoring Multimodal Reasoning Dynamics via Entropy-Guided Stratification",
    authors: `Yimeng Ye, Shuang Chen, Wenxuan Huang, Manyuan Zhang, Kaituo Feng, Zhangquan Chen, Jiayu Chen, Yucheng Zhou, ${ME}, Zhiyuan Feng, Tianyu Shi`,
    shortVenue: "EMNLP 2026",
    highlighted: true,
    links: [{ label: "arXiv", url: "https://arxiv.org/abs/2609.07148" }]
  },
  {
    year: 2026,
    selected: true,
    topics: ["Multimodal Reasoning"],
    image: "assets/pubs/tdtts.png",
    date: "2026-08",
    title: "Token-Disentangled Latent Test-Time Scaling for Vision-Language Reasoning",
    authors: `Hao-Xuan Ma, Yihao Liu, Yutao Sun, Yanting Miao, Mengyu Zhou, ${ME}, Long Chen, Zhenguo Li, Han-Jia Ye, Xiaoxi Jiang, Guanjun Jiang`,
    shortVenue: "EMNLP 2026",
    highlighted: true,
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2609.35228" },
      { label: "Code", url: "https://github.com/Qwen-Applications/TD-LTTS" }
    ]
  },
  {
    year: 2025,
    selected: true,
    topics: ["Generation & Embodied AI"],
    image: "assets/pubs/transdiff.png",
    date: "2025-01",
    title: "TransDiff: Diffusion-Based Method for Manipulating Transparent Objects Using a Single RGB-D Image",
    authors: `Haoxiao Wang, Kaichen Zhou, Binrui Gu, Zhiyuan Feng, Weijie Wang, Peilin Sun, ${ME}, Jianhua Zhang, Hao Dong`,
    shortVenue: "ICRA 2025",
    highlighted: true,
    links: [{ label: "arXiv", url: "https://arxiv.org/abs/2503.12779" }]
  }
];
