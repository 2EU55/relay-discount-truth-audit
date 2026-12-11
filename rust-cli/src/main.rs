use std::env;

fn main() {
    let args: Vec<String> = env::args().collect();
    let mut pay_rmb: f64 = 100.0;
    let mut credit_rmb: f64 = 200.0;
    let mut recharge_rate: f64 = 7.25;
    let mut model_mult: f64 = 2.0;
    let mut group_mult: f64 = 1.0;
    let mut vat_pct: f64 = 0.0;

    let mut i = 1;
    while i + 1 < args.len() {
        match args[i].as_str() {
            "--pay" => pay_rmb = args[i + 1].parse().unwrap_or(pay_rmb),
            "--credit" => credit_rmb = args[i + 1].parse().unwrap_or(credit_rmb),
            "--rate" => recharge_rate = args[i + 1].parse().unwrap_or(recharge_rate),
            "--model-mult" => model_mult = args[i + 1].parse().unwrap_or(model_mult),
            "--group-mult" => group_mult = args[i + 1].parse().unwrap_or(group_mult),
            "--vat" => vat_pct = args[i + 1].parse().unwrap_or(vat_pct),
            _ => {}
        }
        i += 2;
    }

    let credited_usd = credit_rmb / recharge_rate;
    let eff_rmb = (pay_rmb / credited_usd) * model_mult * group_mult * (1.0 + vat_pct / 100.0);
    let discount_pct = (eff_rmb / 7.25) * 100.0;

    println!("Jvlang AI Relay Discount Truth Audit (2026-12-11 | 775 monitored, 360 online 46.5%)");
    println!("Effective RMB per $1 official API value: {:.2} RMB ({:.1}% of official)", eff_rmb, discount_pct);
    println!("Verify live green status before top-up: https://jvlangai.com/alive?utm_source=rust_cli");
}
