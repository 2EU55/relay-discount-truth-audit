# AI 中转站倍率与汇率真实成本核对 · LLM Relay Rate & Monthly Cost Audit

> **解决什么问题？** 在 Claude Code / Codex CLI / Cursor 中纠结「按量中转 API」还是「官方包月订阅」时，如何先把中转站的充值汇率、模型倍率与分组倍率算清楚，再与订阅月费和限额独立比较。

## 两步独立核对法（2026-12-12 更新）

1. **第一步：核算按量调用的真实月实付（不含未核实折扣承诺）**
   - 公式：实际月实付 (CNY) = [(月输入M × 模型输入基准价 + 月输出M × 模型输出基准价) × 模型倍率 × 分组倍率] × 充值汇率 (CNY /  额度)
   - 假设样例：月输入 10M + 输出 2M tokens，选用标准价 $4//M 的模型（示例参考：gemini-4-carbon 厂商标准价 $4//M，2026-12-12 核验；请区分厂商直售价与聚合平台参考价），若某站充值汇率 ¥2.50 = 、模型倍率 1.0x、分组倍率 1.5x，则月实付为 ( + ) × 1.5 × ¥2.50 = ¥300。
   - 在线零上传换算入口：[**中转站真实汇率与倍率核算器**](https://jvlangai.com/tools/relay-rate-auditor?utm_source=github&utm_medium=readme&utm_campaign=g1030-03)
2. **第二步：单独对比订阅月费与限额边界**
   - 工具仅用于核对按量实际单价与费用，**不会自动判断按量与订阅谁更划算**；请将第一步算出的月实付，结合官方订阅的固定月费、5 小时/周限额及自身峰值波动独立判断。

## 充值前核查与近期已核实变价提醒（核验日期：2026-12-12）

- **充值前查站记录**：[**中转站每日存活榜 /alive**](https://jvlangai.com/alive?utm_source=github&utm_medium=readme&utm_campaign=g1030-03)（注意区分官网可达、报价更新与真实 API 可用，单点超时或暂无历史记录不代表确认跑路，建议小额试充验证）。
- **gemini-4-argon 退役窗口**：将于 2026-12-15 退役并自动路由至 gemini-4-carbon（厂商标准价 $4//M，开启思考模式会增加思考 token 拉高实付）。
- **gemini-3-8-flash 变价窗口**：厂商直售首发价 $0.75/.75/M 持续至 2026-12-31，2027-01-01 起翻倍至 $1.50/.50/M（聚合平台参考价与厂商直售价存在差异，请按实际通道核算）。

## 本地离线双 CLI（100% 零 Key 上传）

`ash
# Node.js 零依赖离线计算
node scripts/discount-truth.mjs --pay 100 --credit 200 --recharge-rate 7.25 --model-mult 2.0 --group-mult 1.0

# Rust 零依赖离线计算（rust-cli/）
cd rust-cli && cargo run -- --pay 100 --credit 200 --rate 7.25 --model-mult 2.0 --group-mult 1.0 --vat 23
`

## 在线辅助与只读 MCP

- 在线汇率与倍率核算器：https://jvlangai.com/tools/relay-rate-auditor?utm_source=github&utm_medium=readme&utm_campaign=g1030-03
- 充值前查站记录：https://jvlangai.com/alive?utm_source=github&utm_medium=readme&utm_campaign=g1030-03
- 只读远程 MCP：claude mcp add --transport http jvlang https://jvlangai.com/mcp
- 完整两步核对 Gist：https://gist.github.com/2EU55/9c1ab4dc43e37e735737cce35c2e0c6a
