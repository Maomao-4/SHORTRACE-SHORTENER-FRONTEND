<script lang="ts">
  import { onMount } from 'svelte';
  import ShortenerPage from '@lib/pages/ShortenerPage.svelte';
  import RedirectPage from '@lib/pages/RedirectPage.svelte';
  import { readCodeFromPath } from '@core/utils/url';

  type Route =
    | {
        name: 'shortener';
      }
    | {
        name: 'redirect';
        code: string;
      };

  const resolveRoute = (): Route => {
    const code = readCodeFromPath(window.location.pathname);

    if (code) {
      return {
        name: 'redirect',
        code
      };
    }

    return {
      name: 'shortener'
    };
  };

  let route: Route = resolveRoute();

  const goHome = () => {
    window.history.pushState({}, '', '/');
    route = resolveRoute();
  };

  onMount(() => {
    const handlePopState = () => {
      route = resolveRoute();
    };

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  });
</script>

{#if route.name === 'redirect'}
  <RedirectPage code={route.code} onBackHome={goHome} />
{:else}
  <ShortenerPage />
{/if}

