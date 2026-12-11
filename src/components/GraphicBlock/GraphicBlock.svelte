<!--
  @component A wrapper that frames a chart or graphic with an optional title, description, notes and ARIA description.

  [Read the docs.](https://reuters-graphics.github.io/graphics-components/?path=/docs/components-graphics-graphicblock--docs)
-->
<script lang="ts">
  // Types
  import type { ContainerWidth } from '../@types/global';
  import type { Snippet } from 'svelte';

  // Components
  import AriaHidden from './components/AriaHidden.svelte';
  import TextBlock from './components/TextBlock.svelte';
  import Block from '../Block/Block.svelte';
  import PaddingReset from '../PaddingReset/PaddingReset.svelte';
  import { Markdown } from '@reuters-graphics/svelte-markdown';

  interface Props {
    /** Content to place inside `GraphicBlock` */
    children: Snippet;
    /**
     * Add an id to the block tag to target it with custom CSS.
     */
    id?: string;
    /**
     * Add classes to the block tag to target it with custom CSS.
     */
    class?: string;
    /** Snap block to column widths, rather than fluidly resizing them. */
    snap?: boolean;
    /**
     * ARIA [role](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles) for the block
     */
    role?: string;
    /**
     * Notes to the graphic, passed in as a markdown string OR as a custom snippet.
     */
    notes?: string | Snippet;
    /**
     * Width of the component within the text well.
     */
    width?: ContainerWidth;
    /**
     * Set a different width for the text within the text well, for example, "normal" to keep the title, description and notes inline with the rest of the text well. Can't ever be wider than `width`.
     */
    textWidth?: ContainerWidth;
    /**
     * Title of the graphic as a string or a custom snippet.
     */
    title?: string | Snippet;
    /**
     * Description of the graphic, passed in as a markdown string.
     */
    description?: string;
    /**
     * ARIA [label](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-label) for the graphic. Only needed when there's no `title`, which otherwise names the graphic.
     */
    ariaLabel?: string;
    /**
     * ARIA description, passed in as a markdown string OR as a custom snippet.
     */
    ariaDescription?: string | Snippet;
  }

  let {
    children,
    id = '',
    class: cls = '',
    snap = false,
    role,
    notes,
    width = 'normal',
    textWidth = 'normal',
    title,
    description,
    ariaLabel,
    ariaDescription,
  }: Props = $props();

  const titleId = $props.id();
</script>

<div class="container">
  <Block {id} {snap} {role} {width} class="graphic fmy-6 {cls}">
    <figure
      class="m-0"
      aria-labelledby={title ? titleId : undefined}
      aria-label={title ? undefined : ariaLabel}
    >
      <!-- Check if `title` is a snippet -->
      {#if typeof title === 'string'}
        <figcaption class="fmy-0">
          <PaddingReset containerIsFluid={width === 'fluid'}>
            <TextBlock width={textWidth}>
              <div class="graphic-title h3" id={titleId}>{title}</div>
              {#if description}
                <Markdown source={description} />
              {/if}
            </TextBlock>
          </PaddingReset>
        </figcaption>
      {:else if title}
        <figcaption class="fmy-0" id={titleId}>
          <PaddingReset containerIsFluid={width === 'fluid'}>
            <TextBlock width={textWidth}>
              <!-- Custom title snippet -->
              {@render title()}
            </TextBlock>
          </PaddingReset>
        </figcaption>
      {/if}
      <AriaHidden hidden={!!ariaDescription}>
        <!-- Graphic content -->
        {@render children()}
      </AriaHidden>
      {#if ariaDescription}
        <div class="visually-hidden">
          {#if typeof ariaDescription === 'string'}
            <Markdown source={ariaDescription} />
          {:else}
            <!-- Custom ARIA snippet -->
            {@render ariaDescription()}
          {/if}
        </div>
      {/if}
      {#if typeof notes === 'string'}
        <PaddingReset containerIsFluid={width === 'fluid'}>
          <TextBlock width={textWidth}>
            <div class="graphic-notes">
              <Markdown source={notes} />
            </div>
          </TextBlock>
        </PaddingReset>
      {:else if notes}
        <PaddingReset containerIsFluid={width === 'fluid'}>
          <TextBlock width={textWidth}>
            <!-- Custom notes content -->
            {@render notes()}
          </TextBlock>
        </PaddingReset>
      {/if}
    </figure>
  </Block>
</div>

<style lang="scss">
  @use '../../scss/mixins' as mixins;

  div.container {
    display: contents;

    // Dek
    :global(.article-block.graphic p) {
      @include mixins.body-note;
      @include mixins.font-light;
    }

    // Caption and Sources
    :global(.article-block.graphic .graphic-notes p) {
      @include mixins.body-caption;
      @include mixins.fmy-1;
    }
  }
</style>
