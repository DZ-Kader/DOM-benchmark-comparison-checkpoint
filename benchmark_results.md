# DOM Benchmark Comparison Results

| Framework | Initial Render (ms) | Update 50 (ms) | Delete 50 (ms) |
|-----------|---------------------|---------------|---------------|
| React     | 158.4               | 47.0          | 27.3          |
| Vue       | 4.5                 | 5.6           | 6.2           |
| Svelte    | 13.6                | 4.8           | 5.4           |
| Angular   | 1.9                 | 34.4          | 9.8           |

---

## Reflection Report

During this benchmarking exercise, I implemented and measured the performance of four popular front-end frameworks—React, Angular, Vue, and Svelte—focusing on DOM operations for a to-do list app. Each framework was tested for initial render, batch update, and batch delete performance.

The main challenge was ensuring each framework’s idiomatic approach to state and DOM updates was used, as each has unique reactivity and rendering models. React’s virtual DOM and state batching made updates straightforward, but its initial render was significantly slower than the others, likely due to reconciliation overhead. Angular’s standalone component setup required careful import management for template features, but its initial render was the fastest, possibly due to aggressive change detection optimizations. However, Angular’s update performance lagged behind Vue and Svelte.

Vue and Svelte both demonstrated excellent performance in all scenarios, with Svelte slightly outperforming Vue in updates and deletes, thanks to its compile-time reactivity. Vue’s reactivity system and template optimizations also delivered consistently low times.

In summary, Svelte and Vue provided the best overall DOM performance, especially for updates and deletes. Angular excelled in initial render, while React, despite its popularity, was the slowest in this benchmark, highlighting the cost of its virtual DOM abstraction for large initial renders.
