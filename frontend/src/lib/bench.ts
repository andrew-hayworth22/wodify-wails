import { BenchMark } from '../../wailsjs/go/app/App';

// Marks read by the wodify-benchmark harness. Go only writes them when WODIFY_BENCH_OUT is set.
export type BenchMarkName = 'nav_start' | 'app_mounted' | 'api_start' | 'api_end' | 'first_render';

const sent = new Set<BenchMarkName>();

// Records a mark once per launch. The time is taken here, in the webview, as Unix epoch
// milliseconds, so the call into Go doesn't add to it.
export function mark(name: BenchMarkName, t = performance.timeOrigin + performance.now()): void {
    if (sent.has(name)) return;
    sent.add(name);
    BenchMark(name, t).catch(() => undefined);
}
