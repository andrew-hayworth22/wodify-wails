<script lang="ts">
    import { goto } from '$app/navigation';
    import { SignOut } from '../../wailsjs/go/app/App';

    let { businessName }: { businessName: string } = $props();

    let menu: HTMLElement;
    let signingOut = $state(false);
    let error = $state('');

    // Navigating doesn't close a native popover, so close it explicitly.
    const close = () => menu.hidePopover();

    async function signOut() {
        error = '';
        signingOut = true;
        try {
            await SignOut();
            close();
            await goto('/welcome');
        } catch (err) {
            error = String(err);
        } finally {
            signingOut = false;
        }
    }

    const item =
        'block w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 ' +
        'disabled:opacity-50 dark:text-gray-200 dark:hover:bg-gray-700';
</script>

<button
    type="button"
    popovertarget="profile-menu"
    aria-label="Account menu"
    class="rounded-full p-1 text-gray-600 hover:bg-gray-100 hover:text-gray-900
           dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
>
    <svg class="size-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
        <circle cx="12" cy="12" r="9.25" />
        <circle cx="12" cy="10" r="3" />
        <path d="M6.17 18.2a6.5 6.5 0 0 1 11.66 0" />
    </svg>
</button>

<div
    id="profile-menu"
    popover
    bind:this={menu}
    class="fixed inset-auto top-14 right-4 m-0 w-60 rounded-md border border-gray-200 bg-white p-0 shadow-lg
           dark:border-gray-700 dark:bg-gray-800"
>
    <div class="border-b border-gray-200 px-4 py-3 dark:border-gray-700">
        <p class="truncate text-sm font-medium text-gray-900 dark:text-white">{businessName}</p>
    </div>
    <div class="py-1">
        <a href="/settings" onclick={close} class={item}>Settings</a>
        <button type="button" onclick={signOut} disabled={signingOut} class={item}>
            {signingOut ? 'Signing out…' : 'Sign out'}
        </button>
    </div>
    {#if error}
        <p class="px-4 pb-3 text-xs text-red-600 dark:text-red-400" role="alert">{error}</p>
    {/if}
</div>
