/**
 * mihomo配置覆写脚本（全量版）
 * 原作者：AIsouler
 * 上游仓库：https://github.com/AIsouler/MyClash
 * 本仓库：https://github.com/zt41/MyClash
 * 脚本链接：https://raw.githubusercontent.com/zt41/MyClash/main/Script/mihomoScript.js
 * 友情推荐，非常好用、省电且内存占用低的代理软件：https://github.com/appshubcc/Bettbox
 */

// --- 静态配置区域 ---

// 适配 Bettbox 自定义配置参数
const Compatible_With_Bettbox = { ruleOptionsEnable: true };

/**
 * 自定义配置选项
 * true = 启用
 * false = 禁用
 */
const ruleOptionsEnable = {
  // 基础策略组
  手动选择: true, // 是否启用手动选择策略组
  自动选择: true, // 是否启用自动选择策略组
  负载均衡: true, // 是否启用负载均衡策略组

  // 以下为分流策略配置
  FCM: true, // GoogleFCM服务
  YouTube: true, // YouTube视频平台
  Google: true, // Google服务
  AI: true, // 国外AI服务
  Microsoft: true, // Microsoft服务
  Apple: true, // Apple服务
  Telegram: true, // Telegram通讯软件
  Steam: true, // Steam游戏平台
  TikTok: true, // TikTok视频平台
  Twitter: true, // Twitter社交平台
  Meta: true, // Meta服务
  Line: true, // Line通讯软件
  Netflix: true, // Netflix视频平台
  Emby: true, // Emby媒体服务
  Nintendo: true, // 任天堂游戏服务
  PikPak: true, // PikPak网盘服务
  Spotify: true, // Spotify音乐服务
  Crypto: true, // 加密货币相关服务
  PayPal: true, // PayPal支付服务
  Patreon: true, // Patreon创作者赞助平台
  EHentai: true, // E-Hentai网站
  Bilibili: true, // B站视频平台（默认直连，可用于港澳台限定内容）
  AdBlock: true, // 广告拦截

  // 以下为非分流策略配置
  极简模式: false, // 是否启用极简模式
  生成地区自动选择组: true, // 是否生成地区自动选择策略组
  隐藏地区手动选择组: false, // 是否隐藏地区手动选择策略组
  生成倍率组: true, // 是否生成低倍率/高倍率策略组
  分流组添加所有节点: false, // 是否为分流策略组添加所有节点
  过滤低倍率节点: false, // 是否过滤低倍率节点
  过滤高倍率节点: false, // 是否过滤高倍率节点
  过滤非地区节点: true, // 是否过滤非地区节点
  屏蔽国外QUIC: true, // 是否屏蔽国外QUIC流量
  代理IPV4优先: false, // 是否将订阅节点统一为 IPv4 优先（与“代理IPV6优先”同时开启时不生效）
  代理IPV6优先: false, // 是否将订阅节点统一为 IPv6 优先（与“代理IPV4优先”同时开启时不生效）
};

// 定义前置规则
const prefixRules = [
  // 音乐/B站/QQ登录白名单直连（2026-12-30 joey 电脑 FlClash 这几个域名连接被拒绝，加白名单置顶）
  'DOMAIN-SUFFIX,qqmusic.qq.com,直连',
  'DOMAIN-SUFFIX,tc.qq.com,直连',
  'DOMAIN-SUFFIX,ptlogin2.qq.com,直连',
  'DOMAIN-SUFFIX,music.163.com,直连',
  'DOMAIN-SUFFIX,bilibili.com,直连',
  'DOMAIN-SUFFIX,music.126.net,直连',
  'DOMAIN-SUFFIX,apdcdn.com,直连',
  'DOMAIN-SUFFIX,y.qq.com,直连',
  'DOMAIN-SUFFIX,163jiasu.com,直连',
  'DOMAIN-SUFFIX,20110208.xyz,直连',
  'DOMAIN-SUFFIX,bileizhen.top,直连',
  'DOMAIN-SUFFIX,geekertao.com,直连',
  'DOMAIN-SUFFIX,ctcehs.com,直连',
  // Komari 面板直连（面板流量不经节点）
  'DOMAIN,zofgk.duckdns.org,默认代理',
  // 弹幕 API 直连（自建服务在 Rock 机器，挂梯打不开）
  'DOMAIN,danmu.ztljm.cc.cd,DIRECT',
  'DOMAIN,music.ztljm.cc.cd,DIRECT',
  'DOMAIN,192.236.226.182.sslip.io,默认代理',
  'IP-CIDR,192.236.226.182/32,DIRECT,no-resolve',
  // 寻星直连（走代理出口 IP 变化会踢登录，抢号期间必须直连）
  'DOMAIN-SUFFIX,findstars.cn,DIRECT',
  'DOMAIN-SUFFIX,ihezu.com,DIRECT',

  // 规则集下载域名，避免出现鸡蛋问题（规则集本身走 jsdmirror CDN，若被代理到国外节点可能拉取失败）
  'DOMAIN,cdn.jsdmirror.com,直连',

  // Muse 分流（走 AI 策略组）
  'DOMAIN-SUFFIX,muse.ai,AI',

  // 私有网络直连
  'RULE-SET,private,直连',

  // 国内直连
  'RULE-SET,geolocation-cn,直连',
  'RULE-SET,games_cn,直连', // 已包含 steam 下载域名
  'RULE-SET,epicgames,直连',
  'RULE-SET,nvidia_cn,直连',
  'RULE-SET,apple_cn,直连',
  'RULE-SET,microsoft_cn,直连',
  'DOMAIN,fsend.cn,直连',
  'DOMAIN,international-gfe.download.nvidia.com,直连',
];

// 此处添加自定义节点，填入下方[]内（可选，留空则不生成“自建节点”策略组）
// 自定义节点不参与节点过滤与 hosts 改写；与订阅节点（标准化后）重名时自动添加“自建-”前缀
// 示例：
// const customizeProxies = [
//   {
//     name: '自建-日本-01',
//     type: 'vmess',
//     server: '5.6.7.8',
//     port: 443,
//     uuid: 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',
//     alterId: 0,
//     cipher: 'auto',
//     tls: true,
//     servername: 'example.com',
//     network: 'ws',
//     'ws-opts': {
//       path: '/path',
//       headers: { Host: 'example.com' },
//     },
//   },
// ];
const customizeProxies = [];

// 定义全局排除节点的正则表达式，用于排除非地区节点
const excludeFilter =
  /群|返利|循环|官网|客服|网站|网址|获取|订阅|流量|到期|机场|下次|版本|官址|备用|过期|已用|联系|邮箱|工单|贩卖|通知|倒卖|防止|国内|地址|频道|电报|无法|说明|提示|访问|支持|教程|关注|更新|作者|加入|超时|收藏|优惠|福利|邀请|好友|失联|选择|剩余|公益|发布|DIZTNA|通路|登录|禁止|定时|渠道|牢记|永久|余额|阁下|本站|刷新|导航|建议|重置|以下|过滤|⚠️|@|t\.me\/\+|\bexpire\b|\bhttps?:\/\/|\.com|\btraffic\b/iu;

// 屏蔽国外QUIC
const blockForeignQuic = [
  'AND,((NETWORK,UDP),(DST-PORT,443),(NOT,((OR,((RULE-SET,cn_additional),(RULE-SET,cn_ip,no-resolve)))))),REJECT',
];

// 直连节点
const directProxies = [
  {
    name: '🇨🇳 直连 | 双栈',
    type: 'direct',
  },
  {
    name: '🇨🇳 直连 | IPv4优先',
    type: 'direct',
    'ip-version': 'ipv4-prefer',
  },
  {
    name: '🇨🇳 直连 | IPv6优先',
    type: 'direct',
    'ip-version': 'ipv6-prefer',
  },
  {
    name: '🇨🇳 直连 | 仅IPv4',
    type: 'direct',
    'ip-version': 'ipv4',
  },
  {
    name: '🇨🇳 直连 | 仅IPv6',
    type: 'direct',
    'ip-version': 'ipv6',
  },
];

// 图标 URL 公共前缀
// 策略组图标库：aaANDkk/Qure_Style_SVG（走 jsDelivr CDN）
// 通用图标在 icon/svg/common/，国旗图标在 icon/svg/flag/（iconFlagBaseUrl）
// 例外：Nintendo 组仍用本仓库 Icons/png/Nintendo.png（用户自备图）
const iconBaseUrl = 'https://cdn.jsdelivr.net/gh/aaANDkk/Qure_Style_SVG@main/icon/svg/common/';
const iconFlagBaseUrl = 'https://cdn.jsdelivr.net/gh/aaANDkk/Qure_Style_SVG@main/icon/svg/flag/';

// 规则集 URL 公共前缀
const ruleSetBaseUrl = 'https://cdn.jsdmirror.com/gh/appshubcc/bett-rules@meta/geo/';

// 定义地区策略组
const regionDefinitions = [
  {
    name: '香港',
    flag: '🇭🇰',
    regex: /🇭🇰|香港|V6 HK|(?<![A-Za-z])HKG?(?![A-Za-z])|hong\s*kong/i,
    icon: `${iconFlagBaseUrl}Hong_Kong.svg`,
  },
  {
    name: '日本',
    flag: '🇯🇵',
    regex: /🇯🇵|日本|东京|大阪|京都|(?<![A-Za-z])JPN?(?![A-Za-z])|japan/i,
    icon: `${iconFlagBaseUrl}Japan.svg`,
  },
  {
    name: '美国',
    flag: '🇺🇸',
    regex:
      /🇺🇸|美国|Rock US LA|纽约|洛杉矶|旧金山|芝加哥|休斯顿|迈阿密|西雅图|波士顿|华盛顿|拉斯维加斯|圣何塞|圣地亚哥|(?<![A-Za-z])USA?(?![A-Za-z])|america|united\s*states/i,
    icon: `${iconFlagBaseUrl}United_States.svg`,
  },
  {
    name: '新加坡',
    flag: '🇸🇬',
    regex: /🇸🇬|新加坡|狮城|(?<![A-Za-z])SGP?(?![A-Za-z])|singapore/i,
    icon: `${iconFlagBaseUrl}Singapore.svg`,
  },
  {
    name: '台湾',
    flag: '🇹🇼',
    regex: /🇹🇼|台湾|台北|高雄|(?<![A-Za-z])TWN?(?![A-Za-z])|taiwan/i,
    icon: `${iconFlagBaseUrl}China_Taiwan.svg`,
  },
  {
    name: '德国',
    flag: '🇩🇪',
    regex: /🇩🇪|德国|Zouter De|云途 De|法兰克福|(?<![A-Za-z])DEU?(?![A-Za-z])|germany|frankfurt/i,
    icon: `${iconFlagBaseUrl}Germany.svg`,
  },
  {
    // 自建节点：按固定命名匹配美国/香港/德国/日本自建的 Reality/Hy2/AnyTLS 节点，
    // 以及 Dmit Corona 节点；节点本体来自订阅（合并订阅等），
    // 脚本里不写任何凭据；无匹配时不生成该组
    name: '自建节点',
    regex: /^(?:🇺🇸|🇭🇰|🇩🇪|🇯🇵)?\s*(?:Rock US LA(?: v6)?|V6 HK|HK CDT|Zouter De(?: v6)?|云途 De)-(?:Reality|Hy2|AnyTLS)$|Dmit Corona/,
    icon: `${iconBaseUrl}Proxy.svg`,
  },
];

// 定义倍率策略组
const lowRateRegionName = '低倍率节点';
const highRateRegionName = '高倍率节点';

const rateRegionDefinitions = [
  {
    name: lowRateRegionName,
    regex:
      /^(?!.*(?:剩|期)).*(?:(?<!\d)0(\.[0-5]|[*×✕✖⨯⨉x倍]))|(?:[*×✕✖⨯⨉x]0)|^(?!.*(?:客户端|软件)).*下载|低倍|免费|(?<![A-Za-z])free(?![A-Za-z])/i,
    icon: `${iconBaseUrl}Available.svg`,
  },
  {
    name: highRateRegionName,
    regex:
      /(?:[*×✕✖⨯⨉x](?:[2-9]\d*|[1-9]\d+)(?:\.\d+)?)|(?:(?<![\d.])(?:[2-9]\d*|[1-9]\d+)(?:\.\d+)?(?:倍|[*×✕✖⨯⨉x]))/i,
    icon: `${iconBaseUrl}Airport.svg`,
  },
];

// 全部策略组定义（地区 + 倍率），统一用于节点匹配与归类
const allRegionDefinitions = [...regionDefinitions, ...rateRegionDefinitions];

// Rule Providers 通用配置
const ruleProviderCommonDomain = {
  type: 'http',
  format: 'mrs',
  interval: 86400,
  behavior: 'domain',
};
const ruleProviderCommonIpcidr = {
  type: 'http',
  format: 'mrs',
  interval: 86400,
  behavior: 'ipcidr',
};

// 定义基础 Rule Providers
const baseRuleProviders = {
  // --- 直连规则集 ---

  private: {
    ...ruleProviderCommonDomain,
    url: `${ruleSetBaseUrl}geosite/private.mrs`,
    path: './ruleset/private.mrs',
    'path-in-bundle': 'geo/geosite/private.mrs',
  },
  private_ip: {
    ...ruleProviderCommonIpcidr,
    url: `${ruleSetBaseUrl}geoip/private.mrs`,
    path: './ruleset/private_ip.mrs',
    'path-in-bundle': 'geo/geoip/private.mrs',
  },
  games_cn: {
    ...ruleProviderCommonDomain,
    url: `${ruleSetBaseUrl}geosite/category-games@cn.mrs`,
    path: './ruleset/category-games@cn.mrs',
    'path-in-bundle': 'geo/geosite/category-games@cn.mrs',
  },
  epicgames: {
    ...ruleProviderCommonDomain,
    url: `${ruleSetBaseUrl}geosite/epicgames.mrs`,
    path: './ruleset/epicgames.mrs',
    'path-in-bundle': 'geo/geosite/epicgames.mrs',
  },
  nvidia_cn: {
    ...ruleProviderCommonDomain,
    url: `${ruleSetBaseUrl}geosite/nvidia@cn.mrs`,
    path: './ruleset/nvidia@cn.mrs',
    'path-in-bundle': 'geo/geosite/nvidia@cn.mrs',
  },
  apple_cn: {
    ...ruleProviderCommonDomain,
    url: `${ruleSetBaseUrl}geosite/apple@cn.mrs`,
    path: './ruleset/apple@cn.mrs',
    'path-in-bundle': 'geo/geosite/apple@cn.mrs',
  },
  microsoft_cn: {
    ...ruleProviderCommonDomain,
    url: `${ruleSetBaseUrl}geosite/microsoft@cn.mrs`,
    path: './ruleset/microsoft@cn.mrs',
    'path-in-bundle': 'geo/geosite/microsoft@cn.mrs',
  },
  'geolocation-cn': {
    ...ruleProviderCommonDomain,
    url: `${ruleSetBaseUrl}geosite/geolocation-cn.mrs`,
    path: './ruleset/geolocation-cn.mrs',
    'path-in-bundle': 'geo/geosite/geolocation-cn.mrs',
  },
  cn_ip: {
    ...ruleProviderCommonIpcidr,
    url: `${ruleSetBaseUrl}geoip/cn.mrs`,
    path: './ruleset/cn_ip.mrs',
    'path-in-bundle': 'geo/geoip/cn.mrs',
  },

  // --- 代理规则集 ---

  'geolocation-!cn': {
    ...ruleProviderCommonDomain,
    url: `${ruleSetBaseUrl}geosite/geolocation-!cn.mrs`,
    path: './ruleset/geolocation-!cn.mrs',
    'path-in-bundle': 'geo/geosite/geolocation-!cn.mrs',
  },

  // --- 其他规则集 ---

  fakeip_filter: {
    ...ruleProviderCommonDomain,
    url: `${ruleSetBaseUrl}geosite/fakeip-filter.mrs`,
    path: './ruleset/fakeip-filter.mrs',
    'path-in-bundle': 'geo/geosite/fakeip-filter.mrs',
  },
  cn_additional: {
    ...ruleProviderCommonDomain,
    url: 'https://static-file-global.353355.xyz/rules/cn-additional-list.mrs',
    path: './ruleset/cn-additional-list.mrs',
    'path-in-bundle': 'geo/geosite/cn.mrs',
  },
  cn: {
    ...ruleProviderCommonDomain,
    url: `${ruleSetBaseUrl}geosite/cn.mrs`,
    path: './ruleset/cn.mrs',
    'path-in-bundle': 'geo/geosite/cn.mrs',
  },
  douyin: {
    ...ruleProviderCommonDomain,
    url: `${ruleSetBaseUrl}geosite/douyin.mrs`,
    path: './ruleset/douyin.mrs',
    'path-in-bundle': 'geo/geosite/douyin.mrs',
  },
};

// 策略组公共配置
const groupBaseOption = {
  interval: 600,
  timeout: 3000,
  url: 'https://www.apple.com/library/test/success.html',
  lazy: true,
  'max-failed-times': 3,
  'empty-fallback': 'REJECT',
};

// select策略组通用配置
const selectBaseOption = {
  ...groupBaseOption,
  type: 'select',
};

// url-test策略组通用配置
const urlTestBaseOption = {
  ...groupBaseOption,
  type: 'url-test',
  tolerance: 50,
  'exclude-type': 'DIRECT',
  icon: `${iconBaseUrl}Auto.svg`,
  hidden: true,
};

// load-balance策略组通用配置
const loadBalanceBaseOption = {
  ...groupBaseOption,
  type: 'load-balance',
  strategy: 'sticky-sessions',
  'exclude-type': 'DIRECT',
  icon: `${iconBaseUrl}RoundRobin.svg`,
  hidden: true,
};

// 定义基础策略组
const baseGroups = [
  {
    name: '手动选择',
    baseOption: selectBaseOption,
    includeAll: true,
    icon: `${iconBaseUrl}Static.svg`,
  },
  {
    name: '自动选择',
    baseOption: urlTestBaseOption,
    includeAll: true,
    icon: `${iconBaseUrl}Auto.svg`,
  },
  {
    name: '负载均衡',
    baseOption: loadBalanceBaseOption,
    includeAll: true,
    icon: `${iconBaseUrl}RoundRobin.svg`,
  },
];

// 定义分流策略组配置
const serviceConfigs = [
  ...baseGroups,
  {
    name: 'FCM',
    baseOption: selectBaseOption,
    direct: true,
    defaultSelected: '直连',
    providers: {
      googlefcm: {
        ...ruleProviderCommonDomain,
        url: `${ruleSetBaseUrl}geosite/googlefcm.mrs`,
        path: './ruleset/googlefcm.mrs',
        'path-in-bundle': 'geo/geosite/googlefcm.mrs',
      },
    },
    icon: `${iconBaseUrl}FCM.svg`,
    rules: ['RULE-SET,googlefcm,FCM'],
  },
  {
    name: 'YouTube',
    baseOption: selectBaseOption,
    providers: {
      youtube: {
        ...ruleProviderCommonDomain,
        url: `${ruleSetBaseUrl}geosite/youtube.mrs`,
        path: './ruleset/youtube.mrs',
        'path-in-bundle': 'geo/geosite/youtube.mrs',
      },
    },
    icon: `${iconBaseUrl}YouTube.svg`,
    rules: ['RULE-SET,youtube,YouTube'],
  },
  {
    name: 'Google',
    baseOption: selectBaseOption,
    providers: {
      google: {
        ...ruleProviderCommonDomain,
        url: `${ruleSetBaseUrl}geosite/google.mrs`,
        path: './ruleset/google.mrs',
        'path-in-bundle': 'geo/geosite/google.mrs',
      },
      google_ip: {
        ...ruleProviderCommonIpcidr,
        url: `${ruleSetBaseUrl}geoip/google.mrs`,
        path: './ruleset/google_ip.mrs',
        'path-in-bundle': 'geo/geoip/google.mrs',
      },
    },
    icon: `${iconBaseUrl}Google.svg`,
    rules: ['RULE-SET,google,Google', 'RULE-SET,google_ip,Google,no-resolve'],
  },
  {
    name: 'AI',
    baseOption: selectBaseOption,
    defaultSelected: '美国',
    providers: {
      ai: {
        ...ruleProviderCommonDomain,
        url: `${ruleSetBaseUrl}geosite/category-ai-!cn.mrs`,
        path: './ruleset/ai.mrs',
        'path-in-bundle': 'geo/geosite/category-ai-!cn.mrs',
      },
    },
    icon: `${iconBaseUrl}ChatGPT.svg`,
    rules: ['RULE-SET,ai,AI'],
  },
  {
    name: 'Microsoft',
    baseOption: selectBaseOption,
    direct: true,
    providers: {
      github: {
        ...ruleProviderCommonDomain,
        url: `${ruleSetBaseUrl}geosite/github.mrs`,
        path: './ruleset/github.mrs',
        'path-in-bundle': 'geo/geosite/github.mrs',
      },
      microsoft: {
        ...ruleProviderCommonDomain,
        url: `${ruleSetBaseUrl}geosite/microsoft.mrs`,
        path: './ruleset/microsoft.mrs',
        'path-in-bundle': 'geo/geosite/microsoft.mrs',
      },
      microsoft_ip: {
        ...ruleProviderCommonIpcidr,
        url: `${ruleSetBaseUrl}geoip/microsoft.mrs`,
        path: './ruleset/microsoft_ip.mrs',
        'path-in-bundle': 'geo/geoip/microsoft.mrs',
      },
    },
    icon: `${iconBaseUrl}Microsoft.svg`,
    rules: ['RULE-SET,github,默认代理', 'RULE-SET,microsoft,Microsoft', 'RULE-SET,microsoft_ip,Microsoft,no-resolve'],
  },
  {
    name: 'Apple',
    baseOption: selectBaseOption,
    direct: true,
    providers: {
      apple: {
        ...ruleProviderCommonDomain,
        url: `${ruleSetBaseUrl}geosite/apple.mrs`,
        path: './ruleset/apple.mrs',
        'path-in-bundle': 'geo/geosite/apple.mrs',
      },
      apple_ip: {
        ...ruleProviderCommonIpcidr,
        url: `${ruleSetBaseUrl}geoip/apple.mrs`,
        path: './ruleset/apple_ip.mrs',
        'path-in-bundle': 'geo/geoip/apple.mrs',
      },
    },
    icon: `${iconBaseUrl}Apple.svg`,
    rules: ['RULE-SET,apple,Apple', 'RULE-SET,apple_ip,Apple,no-resolve'],
  },
  {
    name: 'Telegram',
    baseOption: selectBaseOption,
    providers: {
      telegram: {
        ...ruleProviderCommonDomain,
        url: `${ruleSetBaseUrl}geosite/telegram.mrs`,
        path: './ruleset/telegram.mrs',
        'path-in-bundle': 'geo/geosite/telegram.mrs',
      },
      telegram_ip: {
        ...ruleProviderCommonIpcidr,
        url: `${ruleSetBaseUrl}geoip/telegram.mrs`,
        path: './ruleset/telegram_ip.mrs',
        'path-in-bundle': 'geo/geoip/telegram.mrs',
      },
    },
    icon: `${iconBaseUrl}Telegram.svg`,
    rules: ['RULE-SET,telegram,Telegram', 'RULE-SET,telegram_ip,Telegram,no-resolve'],
  },
  {
    name: 'Steam',
    baseOption: selectBaseOption,
    direct: true,
    providers: {
      steam: {
        ...ruleProviderCommonDomain,
        url: `${ruleSetBaseUrl}geosite/steam.mrs`,
        path: './ruleset/steam.mrs',
        'path-in-bundle': 'geo/geosite/steam.mrs',
      },
      steam_ip: {
        ...ruleProviderCommonIpcidr,
        url: `${ruleSetBaseUrl}geoip/steam.mrs`,
        path: './ruleset/steam_ip.mrs',
        'path-in-bundle': 'geo/geoip/steam.mrs',
      },
    },
    icon: `${iconBaseUrl}Steam.svg`,
    rules: ['RULE-SET,steam,Steam', 'RULE-SET,steam_ip,Steam,no-resolve'],
  },
  {
    name: 'Nintendo',
    baseOption: selectBaseOption,
    defaultSelected: '日本',
    providers: {
      nintendo: {
        ...ruleProviderCommonDomain,
        url: `${ruleSetBaseUrl}geosite/nintendo.mrs`,
        path: './ruleset/nintendo.mrs',
        'path-in-bundle': 'geo/geosite/nintendo.mrs',
      },
    },
    // 图标存放在 Icons/png/Nintendo.png（原图为用户提供）
    icon: 'https://cdn.jsdelivr.net/gh/zt41/MyClash@main/Icons/png/Nintendo.png',
    rules: [
      'RULE-SET,nintendo,Nintendo',
      // 任天堂服务器域名（补充）
      'DOMAIN-SUFFIX,nintendo.com,Nintendo',
      'DOMAIN-SUFFIX,nintendo.net,Nintendo',
      'DOMAIN-SUFFIX,nintendowifi.net,Nintendo',
      'DOMAIN-SUFFIX,nintendo.co.jp,Nintendo',
      'DOMAIN-SUFFIX,nintendo.co.uk,Nintendo',
      'DOMAIN-SUFFIX,nintendo-europe.com,Nintendo',
      'DOMAIN-SUFFIX,nintendo.com.hk,Nintendo',
      'DOMAIN-SUFFIX,nintendo.com.tw,Nintendo',
      'DOMAIN-SUFFIX,nintendo.co.kr,Nintendo',
      'DOMAIN-SUFFIX,nintendo.com.au,Nintendo',
      'DOMAIN-SUFFIX,nintendo.co.nz,Nintendo',
      'DOMAIN-SUFFIX,nintendoswitch.com,Nintendo',
      'DOMAIN-SUFFIX,nintendo-switch-online.com,Nintendo',
      'DOMAIN-SUFFIX,nintendocdn.com,Nintendo',
      'DOMAIN-SUFFIX,nintendojpn.com,Nintendo',
    ],
  },
  {
    name: 'TikTok',
    baseOption: selectBaseOption,
    defaultSelected: '日本',
    providers: {
      tiktok: {
        ...ruleProviderCommonDomain,
        url: `${ruleSetBaseUrl}geosite/tiktok.mrs`,
        path: './ruleset/tiktok.mrs',
        'path-in-bundle': 'geo/geosite/tiktok.mrs',
      },
      tiktok_ip: {
        ...ruleProviderCommonIpcidr,
        url: `${ruleSetBaseUrl}geoip/tiktok.mrs`,
        path: './ruleset/tiktok_ip.mrs',
        'path-in-bundle': 'geo/geoip/tiktok.mrs',
      },
    },
    icon: `${iconBaseUrl}TikTok.svg`,
    rules: ['RULE-SET,tiktok,TikTok', 'RULE-SET,tiktok_ip,TikTok,no-resolve'],
  },
  {
    name: 'Twitter',
    baseOption: selectBaseOption,
    providers: {
      twitter: {
        ...ruleProviderCommonDomain,
        url: `${ruleSetBaseUrl}geosite/twitter.mrs`,
        path: './ruleset/twitter.mrs',
        'path-in-bundle': 'geo/geosite/twitter.mrs',
      },
      twitter_ip: {
        ...ruleProviderCommonIpcidr,
        url: `${ruleSetBaseUrl}geoip/twitter.mrs`,
        path: './ruleset/twitter_ip.mrs',
        'path-in-bundle': 'geo/geoip/twitter.mrs',
      },
    },
    icon: `${iconBaseUrl}Twitter.svg`,
    rules: ['RULE-SET,twitter,Twitter', 'RULE-SET,twitter_ip,Twitter,no-resolve'],
  },
  {
    name: 'Meta',
    baseOption: selectBaseOption,
    providers: {
      meta: {
        ...ruleProviderCommonDomain,
        url: `${ruleSetBaseUrl}geosite/meta.mrs`,
        path: './ruleset/meta.mrs',
        'path-in-bundle': 'geo/geosite/meta.mrs',
      },
      facebook_ip: {
        ...ruleProviderCommonIpcidr,
        url: `${ruleSetBaseUrl}geoip/facebook.mrs`,
        path: './ruleset/facebook_ip.mrs',
        'path-in-bundle': 'geo/geoip/facebook.mrs',
      },
    },
    icon: `${iconBaseUrl}Meta.svg`,
    rules: ['RULE-SET,meta,Meta', 'RULE-SET,facebook_ip,Meta,no-resolve'],
  },
  {
    name: 'Line',
    baseOption: selectBaseOption,
    providers: {
      line: {
        ...ruleProviderCommonDomain,
        url: `${ruleSetBaseUrl}geosite/line.mrs`,
        path: './ruleset/line.mrs',
        'path-in-bundle': 'geo/geosite/line.mrs',
      },
    },
    icon: `${iconBaseUrl}Line.svg`,
    rules: ['RULE-SET,line,Line'],
  },
  {
    name: 'Netflix',
    baseOption: selectBaseOption,
    providers: {
      netflix: {
        ...ruleProviderCommonDomain,
        url: `${ruleSetBaseUrl}geosite/netflix.mrs`,
        path: './ruleset/netflix.mrs',
        'path-in-bundle': 'geo/geosite/netflix.mrs',
      },
      netflix_ip: {
        ...ruleProviderCommonIpcidr,
        url: `${ruleSetBaseUrl}geoip/netflix.mrs`,
        path: './ruleset/netflix_ip.mrs',
        'path-in-bundle': 'geo/geoip/netflix.mrs',
      },
    },
    icon: `${iconBaseUrl}Netflix.svg`,
    rules: ['RULE-SET,netflix,Netflix', 'RULE-SET,netflix_ip,Netflix,no-resolve'],
  },
  {
    name: 'Emby',
    baseOption: selectBaseOption,
    direct: true,
    providers: {
      emby: {
        ...ruleProviderCommonDomain,
        url: 'https://cdn.jsdmirror.com/gh/666OS/rules@release/mihomo/domain/Emby.mrs',
        path: './ruleset/emby.mrs',
        'path-in-bundle': 'geo/geosite/category-emby.mrs',
      },
      emos: {
        ...ruleProviderCommonDomain,
        url: 'https://cdn.jsdmirror.com/gh/binaryu/emos-proxy-rule@main/rules/emos-mihomo.mrs',
        path: './ruleset/emos.mrs',
        'path-in-bundle': 'geo/geosite/category-emby.mrs',
      },
    },
    icon: `${iconBaseUrl}Emby.svg`,
    rules: [
      // 自建/常用 Emby 访问地址 - 直连
      'DOMAIN-SUFFIX,10086.cn,直连',
      'DOMAIN-SUFFIX,13.yusen.cyou,直连',
      'DOMAIN-SUFFIX,139.com,直连',
      'DOMAIN-SUFFIX,2l.585820.xyz,直连',
      'DOMAIN-SUFFIX,5165163.xyz,直连',
      'DOMAIN-SUFFIX,a.huachu.xyz,直连',
      'DOMAIN-SUFFIX,api.1e.lol,直连',
      'DOMAIN-SUFFIX,aiyun.origamiart.uk,直连',
      'DOMAIN-SUFFIX,b.huachu.xyz,直连',
      'DOMAIN-SUFFIX,c.huachu.xyz,直连',
      'DOMAIN-SUFFIX,ca1.misaka.si,直连',
      'DOMAIN-SUFFIX,cdn.irisnb.com,直连',
      'DOMAIN-SUFFIX,cdn.origamiart.fun,直连',
      'DOMAIN-SUFFIX,cdn.zhezhi.art,直连',
      'DOMAIN-SUFFIX,cm.speedtest.sarl,直连',
      'DOMAIN-SUFFIX,cmecloud.cn,直连',
      'DOMAIN-SUFFIX,cn.mlhyy.top,直连',
      'DOMAIN-SUFFIX,ct.origamiart.uk,直连',
      'DOMAIN-SUFFIX,ct.speedtest.sarl,直连',
      'DOMAIN-SUFFIX,cu.speedtest.sarl,直连',
      'DOMAIN-SUFFIX,danmu.hinadesu.cc.cd,直连',
      'DOMAIN-SUFFIX,danmu.tty.mom,直连',
      'DOMAIN-SUFFIX,de.origamiart.uk,直连',
      'DOMAIN-SUFFIX,dee.origamiart.uk,直连',
      'DOMAIN-SUFFIX,dmit.origamiart.uk,直连',
      'DOMAIN-SUFFIX,dmit.origmiart.uk,直连',
      'DOMAIN-SUFFIX,dmit2.origamiart.uk,直连',
      'DOMAIN-SUFFIX,dmit3.origamiart.uk,直连',
      'DOMAIN-SUFFIX,ea139.aytplus.top,直连',
      'DOMAIN-SUFFIX,ea.eoos.top,直连',
      'DOMAIN-SUFFIX,eb.atrct.cn,直连',
      'DOMAIN-SUFFIX,em.mlhyy.top,直连',
      'DOMAIN-SUFFIX,w.mlhyy.top,直连',
      'DOMAIN-SUFFIX,emby.bbqwq.com,直连',
      'DOMAIN-SUFFIX,emby.di0.uk,直连',
      'DOMAIN-SUFFIX,emby.huangmin.cc.cd,直连',
      'DOMAIN-SUFFIX,emby.misaka.si,直连',
      'DOMAIN-SUFFIX,emby.my,直连',
      'DOMAIN-SUFFIX,emby.taotu.ink,直连',
      'DOMAIN-SUFFIX,emby.wawajiao.cc.cd,直连',
      'DOMAIN-SUFFIX,emby.yecaodi.xyz,直连',
      'DOMAIN-SUFFIX,emby.yusen.cc.cd,直连',
      'DOMAIN-SUFFIX,emby.z1000.cc.cd,直连',
      'DOMAIN-SUFFIX,emby2.huangmin.cc.cd,直连',
      'DOMAIN-SUFFIX,feimu.tv,直连',
      'DOMAIN-SUFFIX,gd.thesteiff.uk,直连',
      'DOMAIN-SUFFIX,gf.emby.yun,直连',
      'DOMAIN-SUFFIX,goemby.entertang.work,直连',
      'DOMAIN-SUFFIX,hhhk.origmiart.uk,直连',
      'DOMAIN-SUFFIX,iris.niceduck.lol,直连',
      'DOMAIN-SUFFIX,iris520.vip,直连',
      'DOMAIN-SUFFIX,iris-ppf.irisyyds.com,直连',
      'DOMAIN-SUFFIX,irisyyds.top,直连',
      'DOMAIN-SUFFIX,isif.origmiart.uk,直连',
      'DOMAIN-SUFFIX,link00.okemby.org,直连',
      'DOMAIN-SUFFIX,link01.okemby.org,直连',
      'DOMAIN-SUFFIX,live.chapanda.sbs,直连',
      'DOMAIN-SUFFIX,live.chapanda.site,直连',
      'DOMAIN-SUFFIX,lunarisvault.com,直连',
      'DOMAIN-SUFFIX,mygo.agagag.eu.org,直连',
      'DOMAIN-SUFFIX,mygo2.agagag.eu.org,直连',
      'DOMAIN-SUFFIX,mwyy.abharuto.online,直连',
      'DOMAIN-SUFFIX,mwyy.junyue.store,直连',
      'DOMAIN-SUFFIX,mwyy.woofle.space,直连',
      'DOMAIN-SUFFIX,mwyy.hetao.chat,直连',
      'DOMAIN-SUFFIX,nay.007.us.kg,直连',
      'DOMAIN-SUFFIX,nc1.misaka.si,直连',
      'DOMAIN-SUFFIX,od.emby.fan,直连',
      'DOMAIN-SUFFIX,od.emby.yun,直连',
      'DOMAIN-SUFFIX,onatoshi.114514.quest,直连',
      'DOMAIN-SUFFIX,one.liminalnet.com,直连',
      'DOMAIN-SUFFIX,plusde1.younoyes.com,直连',
      'DOMAIN-SUFFIX,plushk1.younoyes.com,直连',
      'DOMAIN-SUFFIX,plushk2.younoyes.com,直连',
      'DOMAIN-SUFFIX,plusjp1.younoyes.com,直连',
      'DOMAIN-SUFFIX,plusus1.younoyes.com,直连',
      'DOMAIN-SUFFIX,plusus2.younoyes.com,直连',
      'DOMAIN-SUFFIX,plusus3.younoyes.com,直连',
      'DOMAIN-SUFFIX,q8dg.65194798.xyz,直连',
      'DOMAIN-SUFFIX,saodu6.cn,直连',
      'DOMAIN-SUFFIX,saodu6.top,直连',
      'DOMAIN-SUFFIX,sg.gxwplay.com,直连',
      'DOMAIN-SUFFIX,sjc.origamiart.uk,直连',
      'DOMAIN-SUFFIX,sjc.origmiart.uk,直连',
      'DOMAIN-SUFFIX,st.stluma.com,直连',
      'DOMAIN-SUFFIX,stop.shayuemby.top,直连',
      'DOMAIN-SUFFIX,su.stluma.com,直连',
      'DOMAIN-SUFFIX,test.inemby.us.ci,直连',
      'DOMAIN-SUFFIX,us4837.origmiart.uk,直连',
      // 快手 / 快手小店 - 直连
      'DOMAIN-SUFFIX,adkwai.com,直连',
      'DOMAIN-SUFFIX,adukwai.com,直连',
      'DOMAIN-SUFFIX,eckwai.com,直连',
      'DOMAIN-SUFFIX,gifshow.com,直连',
      'DOMAIN-SUFFIX,gskwai.com,直连',
      'DOMAIN-SUFFIX,inkwai.com,直连',
      'DOMAIN-SUFFIX,ksapisrv.com,直连',
      'DOMAIN-SUFFIX,kskwai.com,直连',
      'DOMAIN-SUFFIX,kspkg.com,直连',
      'DOMAIN-SUFFIX,kstv.com,直连',
      'DOMAIN-SUFFIX,ksurl.cn,直连',
      'DOMAIN-SUFFIX,kuaiads.cn,直连',
      'DOMAIN-SUFFIX,kuaiads.com,直连',
      'DOMAIN-SUFFIX,kuaiapps.com,直连',
      'DOMAIN-SUFFIX,kuaishou.cn,直连',
      'DOMAIN-SUFFIX,kuaishou.com,直连',
      'DOMAIN-SUFFIX,kuaishouapp.cn,直连',
      'DOMAIN-SUFFIX,kuaishouapp.com,直连',
      'DOMAIN-SUFFIX,kuaishouapp.net,直连',
      'DOMAIN-SUFFIX,kuaishouapps.com,直连',
      'DOMAIN-SUFFIX,kuaishougroup.com,直连',
      'DOMAIN-SUFFIX,kuaishoupay.com,直连',
      'DOMAIN-SUFFIX,kuaishouzt.cn,直连',
      'DOMAIN-SUFFIX,kuaishouzt.com,直连',
      'DOMAIN-SUFFIX,kwai-group.com,直连',
      'DOMAIN-SUFFIX,kwai-pro.com,直连',
      'DOMAIN-SUFFIX,kwai.com,直连',
      'DOMAIN-SUFFIX,kwai.net,直连',
      'DOMAIN-SUFFIX,kwai.xyz,直连',
      'DOMAIN-SUFFIX,kwaiad.cn,直连',
      'DOMAIN-SUFFIX,kwaiadapp.cn,直连',
      'DOMAIN-SUFFIX,kwaiadapp.com,直连',
      'DOMAIN-SUFFIX,kwaiads.cn,直连',
      'DOMAIN-SUFFIX,kwaiads.com,直连',
      'DOMAIN-SUFFIX,kwaibusiness.cn,直连',
      'DOMAIN-SUFFIX,kwaibusiness.com,直连',
      'DOMAIN-SUFFIX,kwaicdn.com,直连',
      'DOMAIN-SUFFIX,kwaicdnx.com,直连',
      'DOMAIN-SUFFIX,kwaigroup.com,直连',
      'DOMAIN-SUFFIX,kwailai.cn,直连',
      'DOMAIN-SUFFIX,kwailai.com,直连',
      'DOMAIN-SUFFIX,kwailala.cn,直连',
      'DOMAIN-SUFFIX,kwailala.com,直连',
      'DOMAIN-SUFFIX,kwailine.com,直连',
      'DOMAIN-SUFFIX,kwaishou.cn,直连',
      'DOMAIN-SUFFIX,kwaishouapp.cn,直连',
      'DOMAIN-SUFFIX,kwaishouapp.com,直连',
      'DOMAIN-SUFFIX,kwaishouapp.net,直连',
      'DOMAIN-SUFFIX,kwaitalk.cn,直连',
      'DOMAIN-SUFFIX,kwaitalk.com,直连',
      'DOMAIN-SUFFIX,kwaitv.cn,直连',
      'DOMAIN-SUFFIX,kwaitv.com,直连',
      'DOMAIN-SUFFIX,kwaiying.cn,直连',
      'DOMAIN-SUFFIX,kwaiying.com,直连',
      'DOMAIN-SUFFIX,kwaizt.cn,直连',
      'DOMAIN-SUFFIX,kwaizt.com,直连',
      'DOMAIN-SUFFIX,kwimgs.com,直连',
      'DOMAIN-SUFFIX,kwaixiaodian.com,直连',
      'DOMAIN-SUFFIX,oskwai.com,直连',
      'DOMAIN-SUFFIX,oskwai.net,直连',
      'DOMAIN-SUFFIX,yximgs.com,直连',
      'DOMAIN-SUFFIX,video.emos.best,直连',
      'DOMAIN-SUFFIX,wcf.3msky.com,直连',
      'DOMAIN-SUFFIX,www.525778.xyz,直连',
      'DOMAIN-SUFFIX,yalao.7890888.xyz,直连',
      'DOMAIN-SUFFIX,yx.emby-cu.ccwu.cc,直连',
      'DOMAIN-SUFFIX,yy.eoos.lol,直连',
      'DOMAIN-SUFFIX,ztljm.cc.cd,直连',
      'DOMAIN-SUFFIX,zxngw-direct.gxwplay.top,直连',
      'RULE-SET,emby,Emby',
      'RULE-SET,emos,Emby',
      'DOMAIN-SUFFIX,mb3admin.com,Emby',
      'DOMAIN-SUFFIX,nubebelle.com,Emby',
      'DOMAIN-SUFFIX,cu-gd.mwyy.de,直连',
      'DOMAIN-SUFFIX,ct-gd.mwyy.de,直连',
      'DOMAIN-SUFFIX,cm-gd.mwyy.de,直连',
      'DOMAIN-SUFFIX,youde1.567741.xyz,直连',
      'DOMAIN-SUFFIX,youhk1.567741.xyz,直连',
      'DOMAIN-SUFFIX,youjp2.567741.xyz,直连',
      'DOMAIN-SUFFIX,youus2.567741.xyz,直连',
      'DOMAIN-SUFFIX,youus3.567741.xyz,直连',
      'DOMAIN-SUFFIX,youyes.567741.xyz,直连',
      'DOMAIN-SUFFIX,split.567741.xyz,直连',
      'DOMAIN-SUFFIX,younoyes.com,直连',
      'DOMAIN-SUFFIX,embycc.wybcs.work,直连',
      'DOMAIN-SUFFIX,yd.7890888.xyz,直连',
      'DOMAIN-SUFFIX,189.7890888.xyz,直连',
      'DOMAIN-SUFFIX,lizi.xiaoheixh.de,直连',
      'DOMAIN-SUFFIX,liuer.linkpc.net,直连',
      'DOMAIN-SUFFIX,emos.200038.xyz,直连',
      'DOMAIN-SUFFIX,xgayczz.xiaoheixh.de,直连',
      'DOMAIN-SUFFIX,swzhezhi.xiaoheixh.de,直连',
      'DOMAIN-SUFFIX,sg.emby.edenflix.cc,直连',
      'DOMAIN-SUFFIX,cdn.twmdzz.com,直连',
      'DOMAIN-SUFFIX,dyouno.xiaoheixh.de,直连',
      'DOMAIN-SUFFIX,zhezhi.dynv6.net,直连',
      'DOMAIN-SUFFIX,vip.fmby.taotu.ink,直连',
      'IP-CIDR,47.238.183.88/32,直连,no-resolve',
      'DOMAIN-SUFFIX,rtemby.2332888.xyz,直连',
      'DOMAIN-SUFFIX,caedeg.chapanda.site,直连',
      'DOMAIN-SUFFIX,usedeg.chapanda.site,直连',
      'DOMAIN-SUFFIX,deedeg.chapanda.site,直连',
      'DOMAIN-SUFFIX,fe.taotu.ink,直连',
      'DOMAIN-SUFFIX,zzemby.2332888.xyz,Emby',
      'DOMAIN-SUFFIX,std.cn2gias.uk,直连',
      'DOMAIN-SUFFIX,s2.array2026.cc,直连',
      'DOMAIN-SUFFIX,s3.array2026.com,直连',
      'DOMAIN-SUFFIX,k8ai.de,直连',
      'DOMAIN-SUFFIX,maoy.de,直连',
      'DOMAIN-SUFFIX,gd.maoy.de,直连',
      'DOMAIN-SUFFIX,yd.maoy.de,直连',
      'DOMAIN-SUFFIX,ct.k8ai.de,直连',
      'DOMAIN-SUFFIX,la.k8ai.de,直连',
      'DOMAIN-SUFFIX,oci.k8ai.de,直连',
      'DOMAIN-SUFFIX,cm.maoy.de,直连',
      'DOMAIN-SUFFIX,cm2.maoy.de,直连',
      'DOMAIN-SUFFIX,cm3.maoy.de,直连',
      'DOMAIN-SUFFIX,ct.maoy.de,直连',
      'DOMAIN-SUFFIX,ct2.maoy.de,直连',
      'DOMAIN-SUFFIX,ct3.maoy.de,直连',
      'DOMAIN-SUFFIX,cu.maoy.de,直连',
      'DOMAIN-SUFFIX,cu2.maoy.de,直连',
      'DOMAIN-SUFFIX,cu3.maoy.de,直连',
      'DOMAIN-SUFFIX,cu-nb.maoy.de,直连',
      'DOMAIN-SUFFIX,cu-nc.maoy.de,直连',
      'DOMAIN-SUFFIX,hk4.maoy.de,直连',
      'DOMAIN-SUFFIX,hk6.maoy.de,直连',
      'DOMAIN-SUFFIX,juemby.2332888.xyz,直连',
      'DOMAIN-SUFFIX,emby.shayuemby.top,直连',
      'DOMAIN-SUFFIX,cdn.eoos.top,直连',
      'DOMAIN-SUFFIX,cf.eoos.top,直连',
      'DOMAIN-SUFFIX,eoos.lol,直连',
      'DOMAIN-SUFFIX,hk.origamiart.uk,直连',
      'DOMAIN-SUFFIX,zy.kingemby.com,直连',
      'DOMAIN-SUFFIX,fd1.kingemby.xyz/fd,直连',
      'DOMAIN-SUFFIX,gz.kingmedia.cc.cd,直连',
      'DOMAIN-SUFFIX,dx.stieff.uk,直连',
      'DOMAIN-SUFFIX,cscs.stieff.uk,直连',

       // 自建/常用 Emby 访问地址 - 代理
      'DOMAIN-SUFFIX,mi.miraiemby.com,Emby',
      'DOMAIN-SUFFIX,iris.pvq.cc,Emby',
      'DOMAIN-SUFFIX,iris-s02.pvq.cc,Emby',
      'DOMAIN-SUFFIX,yuchu.tv,Emby',
      'DOMAIN-SUFFIX,ciallo.party,Emby',
      'DOMAIN-SUFFIX,embyplayer.top,Emby',
      'DOMAIN-SUFFIX,lite.saturdayent.top,Emby',
      'DOMAIN-SUFFIX,mygo3.agagag.eu.org,Emby',
      'DOMAIN-SUFFIX,movie.kingemby.com,Emby',
      'DOMAIN-SUFFIX,emby.zhongmo.kdns.fr,Emby',
      'DOMAIN-SUFFIX,zzxx.origamiart.uk,Emby',
      'DOMAIN-SUFFIX,emos.xunye8.dpdns.org,Emby',
      'DOMAIN-SUFFIX,stream-1.sadchicktv.com,Emby',
      'DOMAIN-SUFFIX,emby.sadchicktv.com,Emby',
      'DOMAIN-SUFFIX,emby101.origamiart.uk,Emby',
      'DOMAIN-SUFFIX,xzxz.origamiart.fun,Emby',
      'DOMAIN-SUFFIX,p3mc4.mobaiemby.site,Emby',
      'DOMAIN-SUFFIX,emby.levilde.bond,Emby',
      'DOMAIN-SUFFIX,emby.sl.a,Emby',
      'DOMAIN-SUFFIX,cf.imetyou.top,Emby',
      'DOMAIN-SUFFIX,tv.ash.yt,Emby',
      'DOMAIN-SUFFIX,ask.ash.yt,Emby',
      'DOMAIN-SUFFIX,xying1314.xyz,Emby',
      'DOMAIN-SUFFIX,v.chilledmelon.com,Emby',
      'DOMAIN-SUFFIX,lite.cn2gias.uk,Emby',
      'DOMAIN-SUFFIX,emby.teawaya.com,Emby',
      'DOMAIN-SUFFIX,emby.chapanda.site,Emby',
      'DOMAIN-SUFFIX,auto.dqx99999.shop,Emby',
      'DOMAIN-SUFFIX,cf.sfcj.org,Emby',
      'DOMAIN-SUFFIX,media.emby.pro,Emby',
      'DOMAIN-SUFFIX,gcf.betop.uk,Emby',
      'DOMAIN-SUFFIX,watch.vegatela.com,Emby',
      'DOMAIN-KEYWORD,emby,Emby',
      'PROCESS-NAME,com.mb.android,Emby',
      'PROCESS-NAME,tv.emby.embyatv,Emby',
      'PROCESS-NAME,com.hush.yamby,Emby',
      'PROCESS-NAME,com.jellycine.app,Emby',
      'PROCESS-NAME,com.mountains.hills,Emby',
      'PROCESS-NAME,RodelPlayer.App.exe,Emby',
      'PROCESS-NAME,com.feifeiduck.capyplayer,Emby',
    ],
  },
  {
    name: 'Bilibili',
    baseOption: selectBaseOption,
    defaultSelected: '直连',
    direct: true,
    providers: {
      bilibili: {
        ...ruleProviderCommonDomain,
        url: `${ruleSetBaseUrl}geosite/bilibili.mrs`,
        path: './ruleset/bilibili.mrs',
        'path-in-bundle': 'geo/geosite/bilibili.mrs',
      },
    },
    icon: `${iconBaseUrl}Bilibili.svg`,
    // 注意：RULE-SET,bilibili 规则在 main() 中注入到 geolocation-cn（国内直连）之前，
    // 否则会被国内直连规则提前命中，分组永远不生效
    rules: [],
  },
  {
    name: 'PikPak',
    baseOption: selectBaseOption,
    direct: true,
    providers: {
      pikpak: {
        ...ruleProviderCommonDomain,
        url: `${ruleSetBaseUrl}geosite/pikpak.mrs`,
        path: './ruleset/pikpak.mrs',
        'path-in-bundle': 'geo/geosite/pikpak.mrs',
      },
    },
    icon: `${iconBaseUrl}PikPak.svg`,
    rules: ['RULE-SET,pikpak,PikPak'],
  },
  {
    name: 'Spotify',
    baseOption: selectBaseOption,
    direct: true,
    providers: {
      spotify: {
        ...ruleProviderCommonDomain,
        url: `${ruleSetBaseUrl}geosite/spotify.mrs`,
        path: './ruleset/spotify.mrs',
        'path-in-bundle': 'geo/geosite/spotify.mrs',
      },
      spotify_ip: {
        ...ruleProviderCommonIpcidr,
        url: `${ruleSetBaseUrl}geoip/spotify.mrs`,
        path: './ruleset/spotify_ip.mrs',
        'path-in-bundle': 'geo/geoip/spotify.mrs',
      },
    },
    icon: `${iconBaseUrl}Spotify.svg`,
    rules: ['RULE-SET,spotify,Spotify', 'RULE-SET,spotify_ip,Spotify,no-resolve'],
  },
  {
    name: 'Crypto',
    baseOption: selectBaseOption,
    defaultSelected: '日本',
    providers: {
      cryptocurrency: {
        ...ruleProviderCommonDomain,
        url: `${ruleSetBaseUrl}geosite/category-cryptocurrency.mrs`,
        path: './ruleset/cryptocurrency.mrs',
        'path-in-bundle': 'geo/geosite/category-cryptocurrency.mrs',
      },
    },
    icon: `${iconBaseUrl}Bitcoin.svg`,
    rules: ['RULE-SET,cryptocurrency,Crypto'],
  },
  {
    name: 'PayPal',
    baseOption: selectBaseOption,
    defaultSelected: '美国',
    providers: {
      paypal: {
        ...ruleProviderCommonDomain,
        url: `${ruleSetBaseUrl}geosite/paypal.mrs`,
        path: './ruleset/paypal.mrs',
        'path-in-bundle': 'geo/geosite/paypal.mrs',
      },
    },
    icon: `${iconBaseUrl}PayPal.svg`,
    rules: ['RULE-SET,paypal,PayPal'],
  },
  {
    name: 'Patreon',
    baseOption: selectBaseOption,
    defaultSelected: '香港',
    providers: {
      patreon: {
        ...ruleProviderCommonDomain,
        url: `${ruleSetBaseUrl}geosite/patreon.mrs`,
        path: './ruleset/patreon.mrs',
        'path-in-bundle': 'geo/geosite/patreon.mrs',
      },
    },
    icon: `${iconBaseUrl}Patreon.svg`,
    rules: ['RULE-SET,patreon,Patreon'],
  },
  {
    name: 'EHentai',
    baseOption: selectBaseOption,
    direct: true,
    defaultSelected: '美国',
    providers: {
      ehentai: {
        ...ruleProviderCommonDomain,
        url: `${ruleSetBaseUrl}geosite/ehentai.mrs`,
        path: './ruleset/ehentai.mrs',
        'path-in-bundle': 'geo/geosite/ehentai.mrs',
      },
    },
    icon: `${iconBaseUrl}EHentai.svg`,
    rules: ['RULE-SET,ehentai,EHentai'],
  },
  {
    name: 'AdBlock',
    baseOption: selectBaseOption,
    reject: true,
    providers: {
      'category-ads': {
        ...ruleProviderCommonDomain,
        url: `${ruleSetBaseUrl}geosite/category-ads.mrs`,
        path: './ruleset/category-ads.mrs',
        'path-in-bundle': 'geo/geosite/category-ads.mrs',
      },
    },
    icon: `${iconBaseUrl}AdBlock.svg`,
    rules: ['RULE-SET,category-ads,AdBlock'],
  },
];

/**
 * 适配 Bettbox 策略组开关
 * 声明哪些开关属于策略组：基础策略组 + 全部分流策略组。
 */
Compatible_With_Bettbox.policyGroupOptions = serviceConfigs.map((svc) => svc.name);

// ---节点过滤、重命名及验证---

/**
 * 节点匹配缓存，避免重复执行正则
 */
const regionMatchCache = new Map();
function getMatchedRegions(proxyName) {
  if (regionMatchCache.has(proxyName)) {
    return regionMatchCache.get(proxyName);
  }

  const regions = allRegionDefinitions.filter((region) => region.regex.test(proxyName));
  regionMatchCache.set(proxyName, regions);

  return regions;
}

/**
 * 标准化节点名称：补全地区国旗、折叠多余空格，并预缓存匹配结果
 */
const flagRegex = /[\u{1F1E6}-\u{1F1FF}]{2}/u;
function normalizeProxyName(proxy) {
  const originalName = proxy.name;

  const flag = originalName.match(flagRegex)?.[0];

  const nameWithoutFlag = (flag ? originalName.replace(flag, '') : originalName).replace(/\s+/g, ' ').trim();

  const matchedRegions = getMatchedRegions(originalName);

  const regionFlag = flag || matchedRegions.find((region) => region.flag)?.flag;

  const normalizedName = regionFlag ? `${regionFlag} ${nameWithoutFlag}` : nameWithoutFlag;

  if (normalizedName !== originalName) {
    regionMatchCache.set(normalizedName, matchedRegions);
  }

  return normalizedName === originalName ? proxy : { ...proxy, name: normalizedName };
}

/**
 * 修复 dialer-proxy 引用：目标被重命名则更新，被移除或不存在则删除引用
 */
function fixDialerProxy(proxy, renameMap, normalizedProxyNames) {
  const target = proxy['dialer-proxy'];
  if (!target) return proxy;

  if (renameMap.has(target)) {
    return { ...proxy, 'dialer-proxy': renameMap.get(target) };
  }

  if (normalizedProxyNames.has(target)) {
    return proxy;
  }

  const copy = { ...proxy };
  delete copy['dialer-proxy'];
  return copy;
}

/**
 * 读取代理 IP 版本偏好：仅其中一个开关开启时返回对应偏好，
 * 同时开启或同时关闭时返回 null（不应用任何偏好，节点保持原样）
 */
function getIpVersionPreference() {
  const ipv4PreferEnabled = ruleOptionsEnable.代理IPV4优先;
  const ipv6PreferEnabled = ruleOptionsEnable.代理IPV6优先;

  if (ipv4PreferEnabled && !ipv6PreferEnabled) return 'ipv4-prefer';
  if (ipv6PreferEnabled && !ipv4PreferEnabled) return 'ipv6-prefer';
  return null;
}

/**
 * 过滤并标准化节点：剔除内置/信息节点、按配置过滤、去重、修复 dialer-proxy 引用，空列表时抛错
 */
function filterAndNormalizeProxies(config) {
  regionMatchCache.clear();

  const filterLowRateProxiesEnabled = ruleOptionsEnable.过滤低倍率节点;
  const filterHighRateProxiesEnabled = ruleOptionsEnable.过滤高倍率节点;
  const filterNonRegionProxiesEnabled = ruleOptionsEnable.过滤非地区节点;

  const lowRateRegex = filterLowRateProxiesEnabled
    ? rateRegionDefinitions.find((r) => r.name === lowRateRegionName)?.regex
    : null;
  const highRateRegex = filterHighRateProxiesEnabled
    ? rateRegionDefinitions.find((r) => r.name === highRateRegionName)?.regex
    : null;

  const originalProxies = config.proxies || [];

  const filteredRawProxies = originalProxies.filter((proxy) => {
    const type = String(proxy.type ?? '').toLowerCase();
    if (type === 'direct' || type === 'reject' || type === 'rematch') return false;

    if (lowRateRegex?.test(proxy.name) || highRateRegex?.test(proxy.name)) return false;

    if (!filterNonRegionProxiesEnabled) return true;

    const isRegionProxy = getMatchedRegions(proxy.name).some((region) => regionDefinitions.includes(region));

    return isRegionProxy || !excludeFilter.test(proxy.name);
  });

  const renameMap = new Map();
  const normalizedProxies = [];
  const uniqueNames = new Set();

  for (const rawProxy of filteredRawProxies) {
    const normalized = normalizeProxyName(rawProxy);
    if (normalized.name !== rawProxy.name) {
      renameMap.set(rawProxy.name, normalized.name);
    }
    if (!uniqueNames.has(normalized.name)) {
      uniqueNames.add(normalized.name);
      normalizedProxies.push(normalized);
    }
  }

  const normalizedProxyNames = new Set(normalizedProxies.map((p) => p.name));

  const filteredProxies = normalizedProxies.map((proxy) => fixDialerProxy(proxy, renameMap, normalizedProxyNames));

  if (!filteredProxies.length) {
    throw new Error('配置文件中未找到任何代理节点，请使用机场提供的配置文件进行覆写');
  }

  const ipVersionPreference = getIpVersionPreference();
  if (ipVersionPreference) {
    return filteredProxies.map((proxy) =>
      proxy['ip-version'] === ipVersionPreference ? proxy : { ...proxy, 'ip-version': ipVersionPreference },
    );
  }

  return filteredProxies;
}

// ---构建地区组和倍率组---

/**
 * 构建地区策略组，可附带自动选择组
 */
function createRegionGroup(name, icon, proxies) {
  const generateRegionAutoSelectEnabled = ruleOptionsEnable.生成地区自动选择组;
  const hideManualSelectGroupEnabled = ruleOptionsEnable.隐藏地区手动选择组;

  if (generateRegionAutoSelectEnabled) {
    const urlTestName = `${name}-自动选择`;
    return [
      {
        ...urlTestBaseOption,
        name: urlTestName,
        proxies,
      },
      {
        ...selectBaseOption,
        name,
        icon,
        proxies: [...proxies, urlTestName],
        hidden: hideManualSelectGroupEnabled,
      },
    ];
  }
  return [
    {
      ...selectBaseOption,
      name,
      icon,
      proxies,
      hidden: hideManualSelectGroupEnabled,
    },
  ];
}

/**
 * 将节点按地区/倍率归类，构建地区策略组、倍率策略组与“其他节点”组
 */
function buildRegionGroups(filteredProxies, customProxies) {
  const generateRateGroupEnabled = ruleOptionsEnable.生成倍率组;

  const regionGroups = Object.fromEntries(allRegionDefinitions.map(({ name }) => [name, []]));
  const otherProxies = [];

  for (const proxy of [...filteredProxies, ...customProxies]) {
    const matchedRegions = getMatchedRegions(proxy.name);
    const isRegionProxy = matchedRegions.some((region) => regionDefinitions.includes(region));

    for (const region of matchedRegions) {
      regionGroups[region.name].push(proxy.name);
    }

    if (!isRegionProxy) {
      otherProxies.push(proxy.name);
    }
  }

  const generatedRegionGroups = allRegionDefinitions
    .filter((r) => regionGroups[r.name].length > 0 && (generateRateGroupEnabled || !rateRegionDefinitions.includes(r)))
    .flatMap((r) => createRegionGroup(r.name, r.icon, regionGroups[r.name]));

  if (otherProxies.length > 0) {
    generatedRegionGroups.push(...createRegionGroup('其他节点', `${iconBaseUrl}WorldMap.svg`, otherProxies));
  }

  return generatedRegionGroups;
}

// ---构建自定义节点组---

/**
 * 处理自定义节点：标准化名称、与订阅节点重名时添加“自建-”前缀、内部去重，
 * 并构建“自建节点”策略组。
 * 自定义节点不参与订阅节点过滤，也不参与 hosts 改写及 DNS 域名处理。
 */
function buildCustomizeGroups(filteredProxies, customizeList = customizeProxies) {
  if (!customizeList.length) {
    return { customProxies: [], customProxyNames: [], customGroup: null };
  }

  const usedNames = new Set(filteredProxies.map((p) => p.name));
  const customPrefix = '自建-';
  const customProxies = [];

  for (const proxy of customizeList) {
    const normalized = normalizeProxyName(proxy);
    let name = normalized.name;
    while (usedNames.has(name)) {
      name = normalizeProxyName({ name: `${customPrefix}${name}` }).name.replace(`${customPrefix} `, customPrefix);
    }
    usedNames.add(name);

    customProxies.push(name === normalized.name ? normalized : { ...normalized, name });
  }

  const customProxyNames = customProxies.map((p) => p.name);

  const customGroup = {
    ...selectBaseOption,
    name: '自建节点',
    proxies: customProxyNames,
    icon: `${iconBaseUrl}Server.svg`,
  };

  return {
    customProxies,
    customProxyNames,
    customGroup,
  };
}

// ---构建基础策略组和分流策略组---

/**
 * 构建基础/分流策略组/部分节点组、GLOBAL 组与规则集，并汇总分流规则
 */
function buildFunctionalGroups(filteredProxies, generatedRegionGroups, customizeInfo) {
  const minimalModeEnabled = ruleOptionsEnable.极简模式;
  const blockForeignQuicEnabled = ruleOptionsEnable.屏蔽国外QUIC;
  const addAllNodesToServiceGroupsEnabled = ruleOptionsEnable.分流组添加所有节点;
  const hideManualSelectGroupEnabled = ruleOptionsEnable.隐藏地区手动选择组;

  const functionalGroups = [];
  const functionalRules = [];
  const finalRuleProviders = { ...baseRuleProviders };

  if (!blockForeignQuicEnabled) {
    delete finalRuleProviders.cn_additional;
  }

  const { customProxyNames = [], customGroup = null } = customizeInfo || {};
  const filteredProxyNames = filteredProxies.map((p) => p.name);
  const allProxiesNames = [...filteredProxyNames, ...customProxyNames];
  const groupNamesOfSelect = generatedRegionGroups.filter((g) => g.type === 'select').map((g) => g.name);
  const baseGroupNames = baseGroups.filter((g) => ruleOptionsEnable[g.name]).map((g) => g.name);
  const customGroupNames = customGroup ? [customGroup.name] : [];

  if (minimalModeEnabled) {
    const defaultGroup = {
      ...selectBaseOption,
      name: '默认代理',
      proxies: allProxiesNames,
      icon: `${iconBaseUrl}Proxy.svg`,
    };
    const finalRuleProviders = { ...baseRuleProviders };
    if (!blockForeignQuicEnabled) delete finalRuleProviders.cn_additional;
    const directGroup = {
      ...selectBaseOption,
      name: '直连',
      proxies: [...directProxies.map((p) => p.name)],
      icon: `${iconFlagBaseUrl}China.svg`,
      hidden: true,
    };
    const globalGroup = {
      ...selectBaseOption,
      name: 'GLOBAL',
      proxies: ['默认代理', ...customGroupNames, '直连'],
      icon: `${iconBaseUrl}Global.svg`,
    };
    return {
      globalGroup,
      functionalGroups: [defaultGroup],
      functionalRules: [],
      finalRuleProviders,
      directGroup,
    };
  }

  functionalGroups.push({
    ...selectBaseOption,
    name: '默认代理',
    proxies: [...groupNamesOfSelect, ...baseGroupNames, ...customGroupNames],
    icon: `${iconBaseUrl}Proxy.svg`,
  });

  const orderedServiceConfigs = [
    ...serviceConfigs.filter((svc) => svc.name === 'AdBlock'),
    ...serviceConfigs.filter((svc) => svc.name !== 'AdBlock'),
  ];
  for (const svc of orderedServiceConfigs) {
    if (!ruleOptionsEnable[svc.name]) continue;

    functionalRules.push(...(svc.rules || []));
    Object.assign(finalRuleProviders, svc.providers || {});
  }

  for (const svc of serviceConfigs) {
    if (!ruleOptionsEnable[svc.name]) continue;

    let groupProxies = [];
    if (svc.includeAll) {
      groupProxies = [...allProxiesNames];
    } else if (svc.reject) {
      groupProxies = ['REJECT', 'REJECT-DROP', 'PASS'];
    } else {
      groupProxies = !addAllNodesToServiceGroupsEnabled
        ? ['默认代理', ...customGroupNames, ...baseGroupNames, ...groupNamesOfSelect, ...(svc.direct ? ['直连'] : [])]
        : [
            '默认代理',
            ...customGroupNames,
            ...baseGroupNames,
            ...groupNamesOfSelect,
            ...allProxiesNames,
            ...(svc.direct ? ['直连'] : []),
          ];
    }

    functionalGroups.push({
      ...svc.baseOption,
      name: svc.name,
      icon: svc.icon,
      proxies: groupProxies,
      ...(svc.defaultSelected !== undefined && {
        'default-selected': svc.defaultSelected,
      }),
    });
  }

  functionalGroups.push({
    ...selectBaseOption,
    name: '漏网之鱼',
    proxies: ['默认代理', '直连', ...groupNamesOfSelect],
    icon: `${iconBaseUrl}Stack.svg`,
  });

  const directGroup = {
    ...selectBaseOption,
    name: '直连',
    proxies: [...directProxies.map((p) => p.name)],
    icon: `${iconFlagBaseUrl}China.svg`,
    hidden: hideManualSelectGroupEnabled,
  };

  const globalGroup = {
    ...selectBaseOption,
    name: 'GLOBAL',
    proxies: [
      ...functionalGroups.map((g) => g.name),
      ...customGroupNames,
      directGroup.name,
      ...generatedRegionGroups.map((g) => g.name),
    ],
    icon: `${iconBaseUrl}Global.svg`,
  };

  return { globalGroup, functionalGroups, functionalRules, finalRuleProviders, directGroup };
}

// ---dns和hosts相关处理---

// 常见的公共 DNS，用于过滤订阅中的公共 DNS
const commonDnsList = [
  // IPv4（国内）
  '223.5.5.5',
  '223.6.6.6',
  '119.29.29.29',
  '1.12.12.12',
  '120.53.53.53',
  '114.114.114.114',
  '180.76.76.76',
  '1.2.4.8',
  '116.116.116.116',
  '101.226.4.6',
  '123.125.81.6',
  '180.184.1.1',
  '180.184.2.2',

  // IPv6（国内）
  '2400:3200::1',
  '2400:3200:baba::1',
  '2402:4e00::',
  '2400:da00::6666',

  // IPv4（国外）
  '1.1.1.1',
  '1.0.0.1',
  '8.8.8.8',
  '8.8.4.4',
  '9.9.9.9',
  '149.112.112.112',
  '208.67.222.222',
  '208.67.220.220',
  '94.140.14.14',
  '94.140.15.15',
  '76.76.2.0',
  '76.76.10.0',
  '185.228.168.9',
  '185.228.169.9',
  '77.88.8.8',
  '77.88.8.1',
  '156.154.70.1',
  '156.154.71.1',

  // IPv6（国外）
  '2606:4700:4700::1111',
  '2606:4700:4700::1001',
  '2001:4860:4860::8888',
  '2001:4860:4860::8844',
  '2620:fe::fe',
  '2620:fe::9',
  '2620:119:35::35',
  '2620:119:53::53',
  '2a10:50c0::bad1:ff',
  '2a10:50c0::bad2:ff',
  '2a10:50c0::ad1:ff',
  '2a10:50c0::ad2:ff',
  '2a0d:2a00:1::2',
  '2a0d:2a00:2::2',
  '2a02:6b8::feed:0ff',
  '2a02:6b8:0:1::feed:0ff',
  '2610:a1:1018::1',
  '2610:a1:1019::1',

  // 关键词（国内）
  'alidns',
  'doh.pub',
  'dot.pub',
  'dns.pub',
  'dnspod',
  'dns.baidu',

  // 关键词（国外）
  'dns.google',
  'dns.cloudflare',
  'dns.apple',
  'cloudflare-dns',
  'quad9',
  'opendns',
  'nextdns',
  'adguard',
  'one.one.one.one',
];

// 预编译公共 DNS 正则
const commonDnsRegex = new RegExp(
  commonDnsList.map((dns) => dns.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'),
  'i',
);

// 国内外 DNS 定义
const chinaDNS = ['https://dns.alidns.com/dns-query#DIRECT', 'https://doh.pub/dns-query#DIRECT']; // 2026-12-30 UDP 53 直连会被 TUN dns-hijack 劫回系统解析（hosts 污染 127.0.0.1），改 DoH
const foreignDNS = ['https://cloudflare-dns.com/dns-query#默认代理', 'https://dns.google/dns-query#默认代理'];
const defaultDNS = ['114.114.114.114#DIRECT', 'tls://223.5.5.5#DIRECT', 'https://1.12.12.12/dns-query#DIRECT'];
const proxyServerDNS = ['114.114.114.114#DIRECT', 'tls://223.5.5.5#DIRECT', 'https://doh.pub/dns-query#DIRECT'];

/**
 * hosts 匹配优先级：精确 > +. > . > *（同级按出现顺序）
 */
function hostSpecificity(pattern) {
  if (pattern.startsWith('+.')) return 2;
  if (pattern.startsWith('.')) return 1;
  if (pattern.includes('*')) return 0;
  return 3;
}

/**
 * 判断域名规则（精确/通配）是否匹配节点域名集合，忽略大小写
 */
function matchDomainPattern(pattern, domains) {
  pattern = pattern.toLowerCase();

  // 精确匹配
  if (!pattern.includes('*') && !pattern.startsWith('+.') && !pattern.startsWith('.')) {
    return typeof domains === 'string'
      ? domains.toLowerCase() === pattern
      : [...domains].some((d) => d.toLowerCase() === pattern);
  }

  const domainList = typeof domains === 'string' ? [domains.toLowerCase()] : [...domains].map((d) => d.toLowerCase());

  // +.example.com
  if (pattern.startsWith('+.')) {
    const suffix = pattern.slice(2);
    return domainList.some((domain) => domain === suffix || domain.endsWith(`.${suffix}`));
  }

  // .example.com
  if (pattern.startsWith('.')) {
    const suffix = pattern.slice(1);
    return domainList.some((domain) => domain !== suffix && domain.endsWith(`.${suffix}`));
  }

  // *.example.com、example.*.com 等
  const patternParts = pattern.split('.');
  return domainList.some((domain) => {
    const domainParts = domain.split('.');
    return (
      patternParts.length === domainParts.length &&
      patternParts.every((part, index) => part === '*' || part === domainParts[index])
    );
  });
}

/**
 * 根据订阅 hosts 映射改写节点 server，改写后无需再复制 hosts 进新配置。
 * 支持链式映射（如 a: b、b: c 时节点 a 改写为 c）；
 * 回环映射（a: b、b: a）由内核校验拒绝，此处仅以已访问集合防御性终止
 */
function applyHostsToProxies(proxies, hosts) {
  if (!hosts || typeof hosts !== 'object') return proxies;

  const hostEntries = Object.entries(hosts)
    .filter(
      ([, value]) => (typeof value === 'string' && value.length > 0) || (Array.isArray(value) && value.length > 0),
    )
    .sort((a, b) => hostSpecificity(b[0]) - hostSpecificity(a[0]));

  if (hostEntries.length === 0) return proxies;

  const targetOf = (value) => {
    if (Array.isArray(value)) value = value.find((v) => typeof v === 'string' && v.length > 0);
    return typeof value === 'string' && value.length > 0 ? value : null;
  };

  const resolveCache = new Map();
  const resolve = (server) => {
    const cached = resolveCache.get(server);
    if (cached !== undefined) return cached;

    const seen = new Set();
    let current = server.toLowerCase();
    let result = server;
    while (!seen.has(current)) {
      seen.add(current);
      const entry = hostEntries.find(([pattern]) => matchDomainPattern(pattern, current));
      const target = entry && targetOf(entry[1]);
      if (!target) break;
      result = target;
      current = target.toLowerCase();
    }
    resolveCache.set(server, result);
    return result;
  };

  return proxies.map((proxy) => {
    if (typeof proxy.server !== 'string') return proxy;
    const server = resolve(proxy.server);
    return server === proxy.server ? proxy : { ...proxy, server };
  });
}

/**
 * 剥离 DNS 地址的 # 策略组后缀；
 * 参数包含 direct 或 直连 时，强制改为 #DIRECT
 */
function stripDnsSuffix(dns) {
  const str = String(dns);
  const hashIndex = str.indexOf('#');
  if (hashIndex === -1) return str;

  const prefix = str.slice(0, hashIndex).trim();

  const suffix = str
    .slice(hashIndex + 1)
    .toLowerCase()
    .trim();

  if (suffix.includes('direct') || suffix.includes('直连')) return prefix + '#DIRECT';

  return prefix;
}

/**
 * 判断节点 server 是否为 IP 地址（IPv4 / IPv6），用于从节点域名集合中排除 IP 类型的 server
 */
function isIpAddress(server) {
  return /^\d{1,3}(\.\d{1,3}){3}$/.test(server) || server.includes(':');
}

/**
 * 简化节点域名策略：将相同 DNS 的节点域名按后缀归类，至少三段的域名可合并为 +. 后缀形式
 */
function simplifyDomainPolicy(policy) {
  const groups = new Map();

  for (const [domain, dns] of Object.entries(policy)) {
    const dnsKey = JSON.stringify(Array.isArray(dns) ? [...dns].sort() : dns);

    if (domain.startsWith('+.') || domain.startsWith('.') || domain.includes('*')) {
      groups.set(`keep:${domain}`, [{ domain, dns, dnsKey }]);
      continue;
    }

    const parts = domain.split('.');

    if (parts.length < 3) {
      groups.set(`keep:${domain}`, [{ domain, dns, dnsKey }]);
      continue;
    }

    const suffix = parts.slice(-2).join('.');

    if (!groups.has(suffix)) {
      groups.set(suffix, []);
    }

    groups.get(suffix).push({ domain, dns, dnsKey });
  }

  const result = {};

  for (const [suffix, domains] of groups) {
    const firstDnsKey = domains[0].dnsKey;
    const sameDns = domains.every(({ dnsKey }) => dnsKey === firstDnsKey);

    if (domains.length >= 2 && sameDns) {
      result[`+.${suffix}`] = domains[0].dns;
    } else {
      for (const { domain, dns } of domains) {
        result[domain] = dns;
      }
    }
  }

  return result;
}

/**
 * 构建 DNS 与 hosts：保留私有 DNS、节点域名 policy/fake-ip-filter，并按 hosts 改写节点 server
 * hosts改写条件（满足任意一个条件即可）：
 * 1. proxy-server-nameserver 有且仅有一个 DNS 并且该 DNS 包含非空的 listen 值
 * 2. proxy-server-nameserver 有且仅有一个 DNS 并且该 DNS 包含 127.0.0.1 并且 listen 包含 0.0.0.0
 */
function buildDnsAndHostsConfig(config, filteredProxies) {
  const minimalModeEnabled = ruleOptionsEnable.极简模式;

  const originalDnsConfig = config.dns || {};

  const proxyServerNameservers = originalDnsConfig['proxy-server-nameserver'] || [];
  const listenValue = originalDnsConfig['listen'];

  const shouldRewriteByHosts =
    proxyServerNameservers.length === 1 &&
    typeof listenValue === 'string' &&
    listenValue.length > 0 &&
    (proxyServerNameservers.some((dns) => String(dns).toLowerCase().includes(listenValue.toLowerCase())) ||
      (listenValue.includes('0.0.0.0') &&
        proxyServerNameservers.some((dns) => String(dns).toLowerCase().includes('127.0.0.1'))));

  const mappedProxies = shouldRewriteByHosts ? applyHostsToProxies(filteredProxies, config.hosts) : filteredProxies;

  const proxyDomains = new Set(
    mappedProxies
      .filter((proxy) => typeof proxy.server === 'string')
      .map((proxy) => proxy.server.toLowerCase())
      .filter((server) => !isIpAddress(server)),
  );

  const privateProxyServerNameservers = shouldRewriteByHosts ? [] : proxyServerNameservers;

  const isCommonDns = (dns) => {
    const value = String(dns).trim().toLowerCase();
    if (value === 'system' || value === 'system://') return true;

    return commonDnsRegex.test(value);
  };

  const privateDNS = [
    ...new Set(
      [...(originalDnsConfig['nameserver'] || []), ...privateProxyServerNameservers]
        .map(stripDnsSuffix)
        .filter((dns) => dns.length > 0 && !isCommonDns(dns)),
    ),
  ];

  const matchedProxyPolicy = {};
  for (const [domain, dns] of Object.entries({
    ...originalDnsConfig['nameserver-policy'],
    ...originalDnsConfig['proxy-server-nameserver-policy'],
  })) {
    if (!matchDomainPattern(domain, proxyDomains)) continue;

    const stripedDns = Array.isArray(dns) ? dns.map(stripDnsSuffix).filter((d) => d.length > 0) : stripDnsSuffix(dns);
    if (Array.isArray(stripedDns) && stripedDns.length === 0) continue;

    matchedProxyPolicy[domain] = stripedDns;
  }

  if (privateDNS.length > 0 && Object.keys(matchedProxyPolicy).length === 0) {
    for (const domain of proxyDomains) {
      matchedProxyPolicy[domain] = privateDNS;
    }
  }

  const matchedPolicyDomains = Object.keys(matchedProxyPolicy);
  const proxyServerPolicy =
    proxyDomains.size === matchedPolicyDomains.length &&
    matchedPolicyDomains.every((domain) => proxyDomains.has(domain.toLowerCase()))
      ? simplifyDomainPolicy(matchedProxyPolicy)
      : matchedProxyPolicy;

  const originalFakeIpFilter = originalDnsConfig['fake-ip-filter'] || [];
  const proxyFakeIpFilter = originalFakeIpFilter.filter((pattern) => {
    const p = String(pattern);
    return matchDomainPattern(p, proxyDomains);
  });

  const dns = {
    enable: true,
    ipv6: true,
    'use-hosts': true,
    'cache-algorithm': 'arc',
    'use-system-hosts': false, // 2026-12-30 joey 电脑 hosts 把 music.163/qqmusic 等解析到 127.0.0.1 导致直连被拒绝，关掉系统 hosts
    'enhanced-mode': 'fake-ip',
    'fake-ip-range': '198.18.0.1/15',
    'fake-ip-range6': '2001:2::1/48',
    'fake-ip-filter': [
      'rule-set:private',
      'rule-set:fakeip_filter',
      'rule-set:geolocation-cn',
      ...(minimalModeEnabled ? [] : ruleOptionsEnable['FCM'] ? ['rule-set:googlefcm'] : []),
      ...proxyFakeIpFilter,
    ],
    'default-nameserver': defaultDNS,
    'proxy-server-nameserver': proxyServerDNS,
    ...(Object.keys(proxyServerPolicy).length > 0 && {
      'proxy-server-nameserver-policy': proxyServerPolicy,
    }),
    nameserver: foreignDNS,
    'nameserver-policy': {
      'rule-set:private': 'system',
      'rule-set:douyin': ['system', '180.184.1.1', '180.184.2.2'],
      'rule-set:cn': chinaDNS,
    },
    'direct-nameserver': chinaDNS,
    'direct-nameserver-follow-policy': true,
  };

  const hosts = {
    'doh.pub': ['1.12.12.12', '120.53.53.53'],
    'cloudflare-dns.com': ['1.1.1.1', '1.0.0.1'],
    'dns.google': ['8.8.8.8', '8.8.4.4'],

    // 解决谷歌商店无法下载的问题
    'services.googleapis.cn': 'services.googleapis.com',

    // 2026-12-30 joey 电脑 hosts 把这几个域名解析到 127.0.0.1，强制 CNAME 绕过
    'music.163.com': 'music.163.com.163jiasu.com',
    'interfacepc.music.163.com': 'music.163.com.163jiasu.com',
    'qqmusic.qq.com': 'common.y.qq.com',
    'aqqmusic.tc.qq.com': 'ovslmt.mid.apdcdn.com',
    'api.bilibili.com': 'a.w.bilicdn1.com',
    'ptlogin2.qq.com': 'ins-hegn31l3.ias.tencent-cloud.net',

  };

  return { dns, hosts, proxies: mappedProxies };
}

// --- 主入口 ---

/**
 * 主入口：覆写机场订阅配置，生成完整 mihomo 配置
 */
function main(config) {
  if (config['proxy-providers'] && Object.keys(config['proxy-providers']).length > 0) {
    throw new Error('配置文件中包含 proxy-providers，请使用机场提供的配置文件进行覆写');
  }

  const newConfig = {};

  const filteredProxies = filterAndNormalizeProxies(config);

  const { customProxies, customProxyNames, customGroup } = buildCustomizeGroups(filteredProxies);

  const generatedRegionGroups = ruleOptionsEnable.极简模式 ? [] : buildRegionGroups(filteredProxies, customProxies);

  const { globalGroup, functionalGroups, functionalRules, finalRuleProviders, directGroup } = buildFunctionalGroups(
    filteredProxies,
    generatedRegionGroups,
    { customProxyNames, customGroup },
  );

  const { dns, hosts, proxies: mappedProxies } = buildDnsAndHostsConfig(config, filteredProxies);

  newConfig['dns'] = dns;
  newConfig['hosts'] = hosts;
  newConfig['mixed-port'] = 7890;
  newConfig['allow-lan'] = true;
  newConfig['ipv6'] = true;
  newConfig['mode'] = 'rule';
  newConfig['log-level'] = 'info';
  newConfig['bind-address'] = '*';
  newConfig['unified-delay'] = true;
  newConfig['tcp-concurrent'] = true;
  newConfig['keep-alive-interval'] = 60;
  newConfig['find-process-mode'] = 'strict';

  newConfig['external-controller'] = '127.0.0.1:9090';
  newConfig['external-ui'] = 'ui';
  newConfig['external-ui-url'] = 'https://github.com/Zephyruso/zashboard/releases/latest/download/dist.zip';

  newConfig['profile'] = {
    'store-selected': true,
    'store-fake-ip': true,
  };

  newConfig['ntp'] = {
    enable: true,
    'write-to-system': false,
    server: 'ntp.aliyun.com',
    port: 123,
    interval: 60,
  };

  newConfig['tun'] = {
    enable: true,
    stack: 'mixed',
    'auto-route': true,
    'strict-route': false, // 2026-12-30 joey Windows FlClash 直连回环 reject loopback，关严格路由
    'auto-redirect': true,
    'auto-detect-interface': true,
    'dns-hijack': ['any:53', 'tcp://any:53'],
  };

  newConfig['proxies'] = [...mappedProxies, ...customProxies, ...directProxies];
  newConfig['proxy-groups'] = [
    globalGroup,
    ...functionalGroups,
    ...(customGroup ? [customGroup] : []),
    directGroup,
    ...generatedRegionGroups,
  ];
  newConfig['rule-providers'] = finalRuleProviders;

  // B站分流规则必须置于 geolocation-cn（国内直连）之前，否则会被国内直连规则提前命中
  const bilibiliPrefixRules = ruleOptionsEnable.Bilibili ? ['RULE-SET,bilibili,Bilibili'] : [];
  const geolocationCnIndex = prefixRules.findIndex((r) => r.startsWith('RULE-SET,geolocation-cn,'));
  const effectivePrefixRules =
    geolocationCnIndex === -1
      ? [...prefixRules, ...bilibiliPrefixRules]
      : [...prefixRules.slice(0, geolocationCnIndex), ...bilibiliPrefixRules, ...prefixRules.slice(geolocationCnIndex)];

  newConfig['rules'] = [
    ...effectivePrefixRules,
    ...(ruleOptionsEnable.屏蔽国外QUIC ? blockForeignQuic : []),
    ...functionalRules,

    // 兜底规则
    'RULE-SET,geolocation-!cn,默认代理',
    'RULE-SET,cn_ip,直连',
    'RULE-SET,private_ip,直连',
    `MATCH,${ruleOptionsEnable.极简模式 ? '默认代理' : '漏网之鱼'}`,
  ];

  return newConfig;
}
