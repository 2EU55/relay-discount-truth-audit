#!/usr/bin/env node
/**
 * relay-discount-truth CLI (zero-dependency, 100% local, never uploads API keys)
 * Usage: node scripts/discount-truth.mjs --pay 100 --credit 200 --base-rate 7.25 --model-mult 2.0 --group-mult 1.0 --vat 0
 */
const args = process.argv.slice(2);
const getArg = (name, def) => {
  const i = args.indexOf('--' + name);
  return i >= 0 && args[i + 1] ? Number(args[i + 1]) : def;
};

const payRmb = getArg('pay', 100);
const creditedRmbEquiv = getArg('credit', 200); // e.g., 充100送100 => 200 站内面额
const rechargeRate = getArg('recharge-rate', 7.25); // 站内标称 1 USD = ? RMB
const officialUsdCny = getArg('usd-cny', 7.25);
const modelMult = getArg('model-mult', 2.0); // 站内模型倍率 / 官方基准倍率
const groupMult = getArg('group-mult', 1.0); // 分组倍率
const vatPct = getArg('vat', 0); // EU VAT % (e.g., 21 for ES/CZ, 23 for PL, 25.5 for FI)

const creditedUsd = creditedRmbEquiv / rechargeRate;
const effectiveRmbPerOfficialUsd = (payRmb / creditedUsd) * modelMult * groupMult * (1 + vatPct / 100);
const discountPct = (effectiveRmbPerOfficialUsd / officialUsdCny) * 100;

let verdict = '透明合理区间 (Transparent)';
if (discountPct < 35) verdict = '高危极低价预警：疑似逆向/共享号池，封号与跑路风险极高';
else if (discountPct > 95) verdict = '虚高/假折扣预警：促销赠送已被倍率或税费完全吃掉，实付接近或高于官方直连';

console.log(JSON.stringify({
  auditDate: '2026-12-11',
  input: { payRmb, creditedRmbEquiv, rechargeRate, officialUsdCny, modelMult, groupMult, vatPct },
  result: {
    creditedUsd: Number(creditedUsd.toFixed(2)),
    effectiveRmbPerOfficialUsd: Number(effectiveRmbPerOfficialUsd.toFixed(2)),
    effectiveDiscountPercent: Number(discountPct.toFixed(1)),
    verdict
  },
  liveCheck: 'https://jvlangai.com/alive?utm_source=discount_truth_cli'
}, null, 2));
