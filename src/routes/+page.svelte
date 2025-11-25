<script lang="ts">
  import { addDocument, delDocument, getDocuments } from "./cmd.remote";

  let { data } = $props();
  let { idOne, idTwo } = $derived(data);
</script>

<button
  class="bg-blue-500"
  onclick={async () => await addDocument({ idOne, idTwo })}>Add Document</button
>
<button class="bg-red-500" onclick={async () => delDocument({ idOne, idTwo })}
  >Remove document</button
>

<div class="border border-orange-500 w-40 mt-4">
  <!-- BUG: as the order of the args are reversed, the refresh will not work -->
  {#each await getDocuments({ idTwo, idOne }) as id (id)}
    Document: {id}
    <br />
  {/each}
</div>
