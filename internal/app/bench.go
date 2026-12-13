package app

import "github.com/andrew-hayworth22/wodify-wails/internal/bench"

// BenchMark records a timing mark for the benchmark harness. t is Unix epoch milliseconds taken
// in the webview, so the time spent crossing into Go isn't counted. No-op unless WODIFY_BENCH_OUT is set.
func (a *App) BenchMark(name string, t float64) {
	bench.MarkAt(name, t)
}
