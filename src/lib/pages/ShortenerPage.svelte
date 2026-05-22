<script lang="ts">
  import { AlertCircle, Check, Clipboard, Link, LoaderCircle, Send } from '@lucide/svelte';
  import { copyToClipboard } from '@core/utils/clipboard';
  import { shortenerService, type ShortenResponse } from '@core/services/shortener.service';

  let url = '';
  let result: ShortenResponse | null = null;
  let errorMessage = '';
  let isSubmitting = false;
  let wasCopied = false;

  const shorten = async () => {
    errorMessage = '';
    wasCopied = false;
    result = null;
    isSubmitting = true;

    try {
      result = await shortenerService.shorten(url);
    } catch (error) {
      errorMessage = error instanceof Error ? error.message : 'No se pudo crear el enlace.';
    } finally {
      isSubmitting = false;
    }
  };

  const copyResult = async () => {
    if (!result) return;

    await copyToClipboard(result.shortUrl);
    wasCopied = true;
  };
</script>

<main class="app-shell">
  <div class="workspace">
    <section class="main-panel">
      <div class="brand-mark">
        <span class="brand-mark__icon"><Link size={20} /></span>
        <span>ShortRace</span>
      </div>

      <h1 class="title">Acorta URLs y comparte enlaces limpios.</h1>
      <p class="lead">
        Pega una URL larga, genera un enlace corto y usalo con la ruta de redireccion del frontend.
      </p>

      <form class="form" onsubmit={(event) => event.preventDefault()}>
        <label class="label" for="url">URL original</label>
        <div class="input-row">
          <input
            id="url"
            class="input"
            type="url"
            bind:value={url}
            placeholder="https://example.com/recurso"
            autocomplete="url"
          />
          <button class="button" type="button" disabled={isSubmitting} onclick={shorten}>
            {#if isSubmitting}
              <LoaderCircle class="spin" size={18} />
              Creando
            {:else}
              <Send size={18} />
              Acortar
            {/if}
          </button>
        </div>
      </form>

      {#if errorMessage}
        <div class="alert alert--error" role="alert">
          <AlertCircle size={20} />
          <span>{errorMessage}</span>
        </div>
      {/if}

      {#if result}
        <section class="result" aria-label="Enlace corto generado">
          <span class="result__label">Enlace listo</span>
          <div class="result__link-row">
            <a class="result__link" href={result.shortUrl}>{result.shortUrl}</a>
            <button class="button button--secondary" type="button" onclick={copyResult}>
              {#if wasCopied}
                <Check size={18} />
                Copiado
              {:else}
                <Clipboard size={18} />
                Copiar
              {/if}
            </button>
          </div>
        </section>
      {/if}
    </section>

    <aside class="side-panel" aria-label="Flujo de uso">
      <h2>Flujo del enlace</h2>
      <ul class="guide-list">
        <li>
          <span class="step-number">1</span>
          <p>El formulario envia la URL al servicio de acortamiento.</p>
        </li>
        <li>
          <span class="step-number">2</span>
          <p>El enlace generado usa la ruta publica /short/{'{codigo}'}.</p>
        </li>
        <li>
          <span class="step-number">3</span>
          <p>La pantalla de carga valida el codigo y redirige al destino real.</p>
        </li>
      </ul>
    </aside>
  </div>
</main>
