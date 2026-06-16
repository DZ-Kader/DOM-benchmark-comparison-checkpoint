# Reflection Report

During this benchmarking project, I implemented and optimized DOM operations for React, Angular, Vue, and Svelte. Each framework presented unique challenges and required a tailored approach to achieve efficient DOM updates.

For React, the main challenge was managing state updates efficiently, as React’s virtual DOM and reconciliation process can introduce overhead, especially during large initial renders. Batching updates and minimizing unnecessary re-renders were crucial, but the initial render time remained higher than other frameworks.

Angular’s challenge was ensuring all template features (like ngModel, ngFor, ngClass) were properly imported and configured, especially with standalone components. Angular’s change detection is powerful but can be less performant for batch updates unless optimized with OnPush strategies or manual change detection control. However, Angular excelled in initial render speed, likely due to its optimized bootstrapping and template compilation.

Vue and Svelte both offered straightforward reactivity models. Vue’s ref and reactive systems made state management intuitive, and its template optimizations resulted in consistently fast updates and deletes. Svelte, with its compile-time reactivity, produced the most efficient update and delete times, as it generates minimal, direct DOM operations without a virtual DOM layer.

Performance results showed Svelte and Vue as the top performers for update and delete operations, with Svelte slightly ahead due to its compiler-driven approach. Angular was fastest for initial render but lagged in updates. React, while popular and flexible, was the slowest in this benchmark, mainly due to its virtual DOM abstraction.

In summary, the framework’s approach to DOM updates—virtual DOM (React), change detection (Angular), reactive proxies (Vue), and compiled reactivity (Svelte)—directly impacted performance. Svelte and Vue provided the best overall experience for dynamic DOM operations, while Angular was best for initial load.
