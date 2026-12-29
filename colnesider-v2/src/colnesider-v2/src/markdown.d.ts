// Tell TypeScript that my mdsvex files are Svelte components
declare module '*.svx' {
    import type { Component } from 'svelte';

    const component: Component;
    export default component;
}