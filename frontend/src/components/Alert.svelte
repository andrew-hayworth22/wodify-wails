<script lang="ts">
    import type { Snippet } from 'svelte';

    type Props = {
        variant?: 'error' | 'success' | 'info';
        class?: string;
        children: Snippet;
    };

    let { variant = 'error', class: className = '', children }: Props = $props();

    const variants = {
        error:
            'border-red-200 bg-red-50 text-red-700 ' +
            'dark:border-red-900 dark:bg-red-950/40 dark:text-red-300',
        success:
            'border-green-200 bg-green-50 text-green-700 ' +
            'dark:border-green-900 dark:bg-green-950/40 dark:text-green-300',
        info:
            'border-blue-200 bg-blue-50 text-blue-700 ' +
            'dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-300',
    };
</script>

<!-- Errors interrupt screen readers (alert); other variants are announced politely (status). -->
<div
    role={variant === 'error' ? 'alert' : 'status'}
    class="rounded-md border px-4 py-3 text-sm {variants[variant]} {className}"
>
    {@render children()}
</div>
