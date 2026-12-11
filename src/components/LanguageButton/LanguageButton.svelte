<!--
  @component A toggle link that switches an article between two locales (English/Spanish by default), handling both embed and standalone URLs.

  [Read the docs.](https://reuters-graphics.github.io/graphics-components/?path=/docs/components-text-elements-languagebutton--docs)
-->
<script lang="ts">
  interface Props {
    /** The current locale of the article */
    locale: string | undefined;
    /** Whether the article is embedded */
    embedded?: boolean;
    /**
     * SvelteKit's `resolve` function from `$app/paths`, used to build locale links
     * against your project's base path. Defaults to an identity function.
     */
    resolve?(pathname: string): string;
    /** Options for the language toggle button */
    buttonOptions?: {
      locale: string;
      label: string;
    };
    /** Custom function for handling URL changes for locales and embed versions. */
    setUrl?: () => string;
  }

  let {
    locale = 'en',
    embedded = false,
    resolve = (pathname: string) => pathname,
    buttonOptions = {
      locale: 'es',
      label: 'Leer en español',
    },
    setUrl,
  }: Props = $props();

  let translationLocale = buttonOptions.locale;

  const handleLocale = () => {
    if (setUrl) {
      return setUrl();
    }

    if (embedded) {
      if (locale === translationLocale) {
        // If we're in the non-English article, link to the English article
        return resolve('/embeds/en/page/');
      } else {
        return resolve(`/embeds/${translationLocale}/page/`);
      }
    } else {
      if (locale === translationLocale) {
        // If we're in the non-English article, link to the English article
        return resolve('/');
      } else {
        return resolve(`/${translationLocale}/`);
      }
    }
  };
</script>

<div class="language-button">
  <a data-sveltekit-reload href={handleLocale()}
    ><button
      id="translate-button"
      class="text-sm"
      lang={locale === translationLocale ? 'en' : translationLocale}
      >{locale === translationLocale ? 'Read in English' : (
        buttonOptions.label
      )}</button
    ></a
  >
</div>

<style lang="scss">
  div {
    display: flex;
    justify-content: center;

    #translate-button {
      position: absolute;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.06rem;
      font-size: var(--theme-font-size-xs);
      background-color: #d3e1e1;
      color: rgb(91 101 101);
      padding: 2px 12px;
      border-radius: 4px;
      z-index: 10;
      cursor: pointer;
      position: relative;
      border: none;
      transition:
        background-color 0.25s ease,
        color 0.25s ease;
    }

    #translate-button:hover {
      background-color: #889d9b;
      color: #ebf7f7;
    }
  }
</style>
