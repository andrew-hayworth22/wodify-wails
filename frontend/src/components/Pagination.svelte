<script lang="ts">
    import Button from './Button.svelte';

    type Props = {
        /** Current page (1-indexed). Bindable. */
        page: number;
        /** Rows per page. Bindable; changing it resets page to 1. */
        pageSize: number;
        /** From the API's pagination.has_more: enables Next. */
        hasMore: boolean;
        /** Rows on the current page, for the "Showing x–y" label. */
        count: number;
        /** Disables the controls while a page is being fetched. */
        loading?: boolean;
        pageSizes?: number[];
    };

    let {
        page = $bindable(),
        pageSize = $bindable(),
        hasMore,
        count,
        loading = false,
        pageSizes = [10, 25, 50, 100],
    }: Props = $props();

    // Index of the first row on this page.
    let firstRow = $derived((page - 1) * pageSize + 1);

    function changePageSize(event: Event) {
        pageSize = Number((event.currentTarget as HTMLSelectElement).value);
        page = 1;
    }
</script>

<div class="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
    <label class="flex items-center gap-2">
        Rows per page
        <select
            value={pageSize}
            onchange={changePageSize}
            disabled={loading}
            class="rounded-md border border-gray-300 bg-white px-2 py-1 text-gray-900
                   dark:border-gray-700 dark:bg-gray-800 dark:text-white"
        >
            {#each pageSizes as size}
                <option value={size}>{size}</option>
            {/each}
        </select>
    </label>

    <div class="flex items-center gap-3">
        {#if count > 0}
            <span>Showing {firstRow}–{firstRow + count - 1}</span>
        {/if}
        <Button variant="secondary" onclick={() => page--} disabled={page === 1 || loading}>
            Prev
        </Button>
        <span class="min-w-16 text-center">Page {page}</span>
        <Button variant="secondary" onclick={() => page++} disabled={!hasMore || loading}>
            Next
        </Button>
    </div>
</div>
