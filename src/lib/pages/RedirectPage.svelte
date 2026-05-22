<script lang="ts">
  import { onMount } from 'svelte';
  import { AlertCircle, ArrowLeft, ExternalLink, LoaderCircle } from '@lucide/svelte';
  import { redirectService } from '@core/services/redirect.service';

  export let code: string;
  export let onBackHome: () => void;

  let secondsLeft = 5;
  let status: 'waiting' | 'checking' | 'missing' | 'error' = 'waiting';
  let message = '';

  const validateAndRedirect = async () => {
    status = 'checking';

    try {
      const exists = await redirectService.codeExists(code);

      if (!exists) {
        status = 'missing';
        message = 'La pagina no existe o el codigo ya no esta disponible.';
        return;
      }

      window.location.assign(redirectService.buildRedirectUrl(code));
    } catch (error) {
      status = 'error';
      message = error instanceof Error ? error.message : 'No se pudo validar este enlace.';
    }
  };

  onMount(() => {
    const intervalId = window.setInterval(() => {
      secondsLeft = Math.max(0, secondsLeft - 1);
    }, 1000);

    const timeoutId = window.setTimeout(() => {
      window.clearInterval(intervalId);
      secondsLeft = 0;
      void validateAndRedirect();
    }, 5000);

    return () => {
      window.clearInterval(intervalId);
      window.clearTimeout(timeoutId);
    };
  });
</script>

<main class="redirect-shell">
  <section class="redirect-card" aria-live="polite">
    <div class="brand-mark">
      <span class="brand-mark__icon"><ExternalLink size={20} /></span>
      <span>ShortRace</span>
    </div>

    {#if status === 'missing' || status === 'error'}
      <div class="countdown">
        <AlertCircle size={42} />
      </div>
      <h1>No encontramos este enlace</h1>
      <p>{message}</p>
      <div class="redirect-actions">
        <button class="button button--secondary" type="button" onclick={onBackHome}>
          <ArrowLeft size={18} />
          Crear otro link
        </button>
      </div>
    {:else}
      <div class="countdown">{secondsLeft}</div>
      <h1>Preparando redireccion</h1>
      <p>
        Estamos verificando el codigo <strong>{code}</strong>. Te enviaremos al destino en unos
        segundos.
      </p>
      <div class="redirect-actions">
        <button class="button button--plain" type="button" onclick={onBackHome}>
          <ArrowLeft size={18} />
          Volver
        </button>
        {#if status === 'checking'}
          <span class="button button--secondary" aria-label="Validando enlace">
            <LoaderCircle class="spin" size={18} />
            Validando
          </span>
        {/if}
      </div>
    {/if}
  </section>
</main>
