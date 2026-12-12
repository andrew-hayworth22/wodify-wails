<script lang="ts">
    import { ListClients } from "../../../wailsjs/go/app/App";
    import type { clients } from "../../../wailsjs/go/models";
    import Button from "../../components/Button.svelte";

    const PAGE_SIZES = [10, 25, 50, 100];

    let page = $state(1)
    let pageSize = $state(25)

    let items = $state<clients.ClientListItem[]>([]);
    let hasMore = $state(false)
    let loading = $state(false)
    let error = $state('')

    // Index of the first row on this page, for the "Showing x–y" label.
    let firstRow = $derived((page - 1) * pageSize + 1);

    $effect(() => {
        const p = page;
        const size = pageSize;

        let stale = false;
        loading = true;
        error = '';

        ListClients(p, size)
            .then((resp) => {
                if (stale) return;
                items = resp.clients ?? [];
                hasMore = resp.pagination.has_more;
            })
            .catch((err) => {
                if (!stale) error = String(err);
            })
            .finally(() => {
                if (!stale) loading = false;
            })

        return () => { stale = true; };
    });

    function changePageSize(event: Event) {
        pageSize = Number((event.currentTarget as HTMLSelectElement).value);
        page = 1;
    }

    function initials(c: clients.ClientListItem) {
        return `${c.first_name?.[0] ?? ''}${c.last_name?.[0] ?? ''}`.toUpperCase() || '?';
    }

    function statusClass(status: string) {
        const s = status?.toLowerCase() ?? '';
        if (s.includes('inactive') || s.includes('deactivat')) {
            return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300';
        }
        if (s.includes('suspend')) {
            return 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300';
        }
        if (s.includes('active')) {
            return 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300';
        }
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300';
    }

    const th = 'px-4 py-3 text-left text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400';
    const td = 'px-4 py-3 text-sm';
</script>

<div class="flex h-full flex-col gap-4">
    <div class="flex items-baseline justify-between">
        <h1 class="text-2xl font-semibold text-gray-900 dark:text-white">Clients</h1>
        {#if loading && items.length > 0}
            <span class="text-sm text-gray-500 dark:text-gray-400">Loading…</span>
        {/if}
    </div>

    {#if error}
        <div
            role="alert"
            class="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700
                   dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
        >
            {error}
        </div>
    {/if}

    <div class="min-h-0 flex-1 overflow-auto rounded-lg border border-gray-200 dark:border-gray-800">
        <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-800">
            <thead class="sticky top-0 bg-gray-50 dark:bg-gray-900">
                <tr>
                    <th class={th}>Name</th>
                    <th class={th}>Email</th>
                    <th class={th}>Phone</th>
                    <th class={th}>Status</th>
                    <th class={th}>Location</th>
                </tr>
            </thead>
            <tbody
                class="divide-y divide-gray-100 bg-white transition-opacity dark:divide-gray-800 dark:bg-gray-950
                       {loading && items.length > 0 ? 'opacity-50' : ''}"
            >
                {#if loading && items.length === 0}
                    {#each { length: 8 } as _}
                        <tr>
                            {#each { length: 5 } as _}
                                <td class={td}>
                                    <div class="h-4 w-3/4 animate-pulse rounded bg-gray-200 dark:bg-gray-800"></div>
                                </td>
                            {/each}
                        </tr>
                    {/each}
                {:else if items.length === 0 && !error}
                    <tr>
                        <td colspan="5" class="px-4 py-12 text-center text-sm text-gray-500 dark:text-gray-400">
                            No clients found.
                        </td>
                    </tr>
                {:else}
                    {#each items as c (c.id)}
                        <tr class="hover:bg-gray-50 dark:hover:bg-gray-900">
                            <td class={td}>
                                <div class="flex items-center gap-3">
                                    <span
                                        class="flex size-8 shrink-0 items-center justify-center rounded-full bg-blue-100
                                               text-xs font-semibold text-blue-700 dark:bg-blue-900/50 dark:text-blue-300"
                                    >
                                        {initials(c)}
                                    </span>
                                    <span class="font-medium text-gray-900 dark:text-white">
                                        {c.first_name} {c.last_name}
                                    </span>
                                </div>
                            </td>
                            <td class="{td} text-gray-600 dark:text-gray-300">{c.email || '—'}</td>
                            <td class="{td} text-gray-600 dark:text-gray-300">{c.phone_number || '—'}</td>
                            <td class={td}>
                                {#if c.client_status}
                                    <span class="rounded-full px-2 py-0.5 text-xs font-medium {statusClass(c.client_status)}">
                                        {c.client_status}
                                    </span>
                                {:else}
                                    <span class="text-gray-400">—</span>
                                {/if}
                            </td>
                            <td class="{td} text-gray-600 dark:text-gray-300">{c.location || '—'}</td>
                        </tr>
                    {/each}
                {/if}
            </tbody>
        </table>
    </div>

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
                {#each PAGE_SIZES as size}
                    <option value={size}>{size}</option>
                {/each}
            </select>
        </label>

        <div class="flex items-center gap-3">
            {#if items.length > 0}
                <span>Showing {firstRow}–{firstRow + items.length - 1}</span>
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
</div>
