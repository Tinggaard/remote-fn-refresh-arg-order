<script lang="ts">
  import "./layout.css";
  import favicon from "$lib/assets/favicon.svg";

  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<div class="m-2">
  <svelte:boundary>
    {@render children()}

    {#snippet pending()}
      Loading...
    {/snippet}
  </svelte:boundary>
</div>
