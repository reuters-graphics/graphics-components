// Actions
export { default as cssVariables } from './actions/cssVariables/index';
export { default as resizeObserver } from './actions/resizeObserver/index';

// Utils
export { prettifyDate, getAuthorPageUrl, formatTime } from './utils/index';

// Components
export {
  default as Analytics,
  registerPageview,
} from './components/Analytics/Analytics.svelte';
export { default as ArcCluster } from './components/ArcCluster/ArcCluster.svelte';
export { default as ArcDatawrapperColumns } from './components/ArcCluster/ArcDatawrapperColumns.svelte';
export { default as ArcHeader } from './components/ArcCluster/ArcHeader.svelte';
export { default as ArcKicker } from './components/ArcCluster/ArcKicker.svelte';
export { default as ArcFonts } from './components/ArcCluster/ArcFonts.svelte';
export { default as ArcRendering } from './components/ArcRendering/ArcRendering.svelte';
export { default as Article } from './components/Article/Article.svelte';
export { default as BlogPost } from './components/BlogPost/BlogPost.svelte';
export { default as BlogTOC } from './components/BlogTOC/BlogTOC.svelte';
export { default as AdScripts } from './components/AdSlot/AdScripts.svelte';
export { default as BeforeAfter } from './components/BeforeAfter/BeforeAfter.svelte';
export { default as Bio } from './components/BioBox/Bio.svelte';
export { default as BioBox } from './components/BioBox/BioBox.svelte';
export { default as SocialLinks } from './components/BioBox/SocialLinks.svelte';
export { default as Block } from './components/Block/Block.svelte';
export { default as ClockWall } from './components/ClockWall/ClockWall.svelte';
export { default as BodyText } from './components/BodyText/BodyText.svelte';
export { default as Byline } from './components/Byline/Byline.svelte';
export { default as DatawrapperChart } from './components/DatawrapperChart/DatawrapperChart.svelte';
export { default as DocumentCloud } from './components/DocumentCloud/DocumentCloud.svelte';
export { default as EmbedMetadata } from './components/EmbedMetadata/EmbedMetadata.svelte';
export { default as EmbedPreviewerLink } from './components/EmbedPreviewerLink/EmbedPreviewerLink.svelte';
export { default as ExpandCollapseButton } from './components/ExpandCollapseButton/ExpandCollapseButton.svelte';
export { default as FaqBox } from './components/FaqBox/FaqBox.svelte';
export type { FaqItem } from './components/FaqBox/types';
export { default as FeaturePhoto } from './components/FeaturePhoto/FeaturePhoto.svelte';
export { default as Framer } from './components/Framer/Framer.svelte';
export { default as Geocoder } from './components/Geocoder/Geocoder.svelte';
export { geocode, reverseGeocode } from './components/Geocoder/geocode';
export { default as GraphicBlock } from './components/GraphicBlock/GraphicBlock.svelte';
export { default as Headline } from './components/Headline/Headline.svelte';
export { default as Headpile } from './components/Headpile/Headpile.svelte';
export { default as HeroHeadline } from './components/HeroHeadline/HeroHeadline.svelte';
export { default as HorizontalScroller } from './components/HorizontalScroller/HorizontalScroller.svelte';
export { default as EndNotes } from './components/EndNotes/EndNotes.svelte';
export { default as InfoBox } from './components/InfoBox/InfoBox.svelte';
export { default as InlineAd } from './components/AdSlot/InlineAd.svelte';
export { default as KinesisLogo } from './components/KinesisLogo/KinesisLogo.svelte';
export { default as LoadingLogo } from './components/LoadingLogo/LoadingLogo.svelte';
export { default as LoadingDots } from './components/LoadingDots/LoadingDots.svelte';
export { default as MapStatusOverlay } from './components/MapStatusOverlay/MapStatusOverlay.svelte';
export { default as LanguageButton } from './components/LanguageButton/LanguageButton.svelte';
export { default as LeaderboardAd } from './components/AdSlot/LeaderboardAd.svelte';
export { default as Legend } from './components/Legend/Legend.svelte';
export { default as LocalDateTime } from './components/LocalDateTime/LocalDateTime.svelte';
export type { LocalDateTimeProps } from './components/LocalDateTime/LocalDateTime.svelte';
export { default as TileMapCallout } from './components/TileMapCallout/TileMapCallout.svelte';
export { default as TileMap } from './components/TileMap/TileMap.svelte';
export { default as TileMapLayer } from './components/TileMap/TileMapLayer.svelte';
export {
  getTileMapContext,
  setTileMapContext,
  type TileMapContext,
} from './components/TileMap/context';
export type { TileMapMapOptions } from './components/TileMap/options';
export { findFirstSymbolLayerId } from './components/TileMap/labels';
export { default as InsetMap } from './components/InsetMap/InsetMap.svelte';
export { default as InsetMapFeature } from './components/InsetMap/InsetMapFeature.svelte';
export {
  enableTerrain,
  disableTerrain,
  TERRAIN_SOURCE_ID,
  TERRAIN_RELIEF_LAYER_ID,
  DEFAULT_TERRAIN_EXAGGERATION,
} from './components/TileMap/terrain';
export { configureMaplibreWorker } from './components/TileMap/worker';
export { default as PaddingReset } from './components/PaddingReset/PaddingReset.svelte';
export { default as PhotoPack } from './components/PhotoPack/PhotoPack.svelte';
export { default as PymChild } from './components/PymChild/PymChild.svelte';
export { pym } from './components/PymChild/state.svelte';
export { default as PatternDefs } from './colours/PatternDefs.svelte';
export { default as ReferralBlock } from './components/ReferralBlock/ReferralBlock.svelte';
export { default as Referral } from './components/ReferralBlock/Referral.svelte';
export { default as ReutersGraphicsLogo } from './components/ReutersGraphicsLogo/ReutersGraphicsLogo.svelte';
export { default as ReutersLogo } from './components/ReutersLogo/ReutersLogo.svelte';
export { default as Scroller } from './components/Scroller/Scroller.svelte';
export { default as SearchInput } from './components/SearchInput/SearchInput.svelte';
export { default as SEO } from './components/SEO/SEO.svelte';
export { default as ShareBar } from './components/ShareBar/ShareBar.svelte';
export { default as SimpleTimeline } from './components/SimpleTimeline/SimpleTimeline.svelte';
export { default as SiteFooter } from './components/SiteFooter/SiteFooter.svelte';
export { default as SiteHeader } from './components/SiteHeader/SiteHeader.svelte';
export { default as SiteHeadline } from './components/SiteHeadline/SiteHeadline.svelte';
export { default as Spinner } from './components/Spinner/Spinner.svelte';
export { default as ScrollerBase } from './components/ScrollerBase/ScrollerBase.svelte';
export { default as ScrollerVideo } from './components/ScrollerVideo/ScrollerVideo.svelte';
export { default as ScrollerVideoForeground } from './components/ScrollerVideo/ScrollerVideoForeground.svelte';
export { default as Lottie } from './components/Lottie/Lottie.svelte';
export { default as LottieForeground } from './components/Lottie/LottieForeground.svelte';
export { default as SponsorshipAd } from './components/AdSlot/SponsorshipAd.svelte';
export { default as Table } from './components/Table/Table.svelte';
export { default as Temperature } from './components/Temperature/Temperature.svelte';
export { default as TemperatureToggle } from './components/Temperature/TemperatureToggle.svelte';
export { default as SegmentedToggle } from './components/SegmentedToggle/SegmentedToggle.svelte';
export { default as Theme, themes } from './components/Theme/Theme.svelte';
export { default as ToolsHeader } from './components/ToolsHeader/ToolsHeader.svelte';
export { default as Video } from './components/Video/Video.svelte';
export { default as Visible } from './components/Visible/Visible.svelte';

// Temperature toolkit (pure helpers, detection, storage, bootstrap + state)
export {
  type TemperatureUnit,
  type FormatOptions,
  TEMPERATURE_UNITS,
  isTemperatureUnit,
  otherUnit,
  convertTemperature,
  convertDelta,
  unitSuffix,
  formatTemperature,
  formatDelta,
} from './components/Temperature/units';
export {
  type DefaultUnitInput,
  FAHRENHEIT_REGIONS,
  resolveDefaultUnit,
  browserDefaultUnit,
} from './components/Temperature/detect';
export {
  type UnitConfig,
  DEFAULT_CONFIG,
  resolveConfig,
} from './components/Temperature/config';
export {
  readStoredUnit,
  writeStoredUnit,
} from './components/Temperature/storage';
export {
  readUnitAttribute,
  writeUnitAttribute,
} from './components/Temperature/attribute';
export {
  type BootstrapOptions,
  buildBootstrapScript,
  TEMPERATURE_UNIT_BOOTSTRAP,
} from './components/Temperature/bootstrap';
export { createUnitBootstrapHandle } from './components/Temperature/sveltekit';
export {
  type UnitStateOptions,
  TemperatureUnitState,
  setUnitContext,
  getUnitContext,
  defaultUnitState,
} from './components/Temperature/state.svelte';

// Datetime toolkit (AP-style formatting, zone labels, detection, comparison)
export {
  formatApTime,
  formatApDate,
  formatApDateTime,
  formatAccessibleTime,
  formatAccessibleDate,
  formatAccessibleDateTime,
  formatRelativeTime,
  resolveTimeZoneLabel,
  detectLocalTimeZone,
  isValidDate,
  isSameDay,
  zonedDateKey,
  isWithinRelativeWindow,
  DEFAULT_RELATIVE_WINDOW_HOURS,
  type DateTimeDisplay,
  type ShowYear,
  type FormatApTimeOptions,
  type FormatApDateOptions,
  type FormatApDateTimeOptions,
  type TimePrecision,
  type TimeZoneLabel,
} from './utils/datetime/index';

export type {
  ContainerWidth,
  HeadlineSize,
  ScrollerVideoInstance,
} from './components/@types/global';

export type { ReferralItem } from './components/ReferralBlock/types';
export type { LinkTarget } from './components/ReferralBlock/types';

export type {
  Author,
  SocialLink,
  SocialPlatform,
} from './components/BioBox/types';

export type {
  GeocodeOptions,
  ReverseGeocodeOptions,
  GeocodeFeature,
  GeocodeFeatureType,
  GeocodeResponseFeatureType,
  ForwardGeocodeFilterType,
  ReverseGeocodeFilterType,
} from './components/Geocoder/geocode';

export type {
  SegmentedToggleOption,
  ToggleOption,
} from './components/SegmentedToggle/SegmentedToggle.svelte';

export type { TemperatureToggleProps } from './components/Temperature/TemperatureToggle.svelte';

export type {
  TileMapCalloutCoordinates,
  TileMapCalloutPlacement,
  TileMapCalloutSurface,
} from './components/TileMapCallout/TileMapCallout.svelte';

export type {
  InsetMapCorner,
  InsetMapAnnotation,
  InsetMapAnnotationShape,
  InsetMapLabelPosition,
  InsetMapLabelOffset,
} from './components/InsetMap/InsetMap.svelte';

export type {
  LegendMode,
  LegendFormatter,
  LegendItem,
  LegendStop,
  LegendTick,
  LegendMidpoint,
  LegendSymbolItem,
  LegendNoData,
} from './components/Legend/Legend.svelte';
