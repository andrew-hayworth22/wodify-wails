// Package bench writes timing marks for the wodify-benchmark harness.
//
// The harness launches the app with WODIFY_BENCH_OUT set to a file path and reads one JSON
// line per mark: {"name": "...", "t": <Unix epoch milliseconds>}. When the variable is unset,
// every function here is a no-op.
package bench

import (
	"encoding/json"
	"fmt"
	"os"
	"sync"
)

// EnvOut names the environment variable holding the path marks are appended to.
const EnvOut = "WODIFY_BENCH_OUT"

type line struct {
	Name string  `json:"name"`
	T    float64 `json:"t"`
}

var (
	once sync.Once
	mu   sync.Mutex
	out  *os.File
)

// file opens the output file on first use; nil when benchmarking is off or the file can't be opened.
func file() *os.File {
	once.Do(func() {
		p := os.Getenv(EnvOut)
		if p == "" {
			return
		}
		f, err := os.OpenFile(p, os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o644)
		if err != nil {
			fmt.Printf("opening bench output: %v\n", err)
			return
		}
		out = f
	})
	return out
}

// MarkAt records the mark name at t, in Unix epoch milliseconds.
func MarkAt(name string, t float64) {
	f := file()
	if f == nil {
		return
	}
	b, err := json.Marshal(line{Name: name, T: t})
	if err != nil {
		return
	}
	mu.Lock()
	defer mu.Unlock()
	// One write per line so the harness never reads half a mark.
	_, _ = f.Write(append(b, '\n'))
}
