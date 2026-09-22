/**
 * THE BLOCK LIBRARY — the only registry.
 * Add a block here (config + component) and it appears in the admin picker.
 */
import type { Block } from 'payload'
import type { ComponentType } from 'react'
import type { Page } from '@/payload-types'

import { HeroNeon } from './HeroNeon/config'
import { PageHeader } from './PageHeader/config'
import { MarqueeTicker } from './MarqueeTicker/config'
import { TextWithMedia } from './TextWithMedia/config'
import { ActivityGrid } from './ActivityGrid/config'
import { PricingGrid } from './PricingGrid/config'
import { StatsBar } from './StatsBar/config'
import { GameList } from './GameList/config'
import { CtaBanner } from './CtaBanner/config'
import { MapEmbed } from './MapEmbed/config'
import { RichTextSection } from './RichTextSection/config'
import { FaqAccordion } from './FaqAccordion/config'

import { HeroNeonBlock } from './HeroNeon/Component'
import { PageHeaderBlock } from './PageHeader/Component'
import { MarqueeTickerBlock } from './MarqueeTicker/Component'
import { TextWithMediaBlock } from './TextWithMedia/Component'
import { ActivityGridBlock } from './ActivityGrid/Component'
import { PricingGridBlock } from './PricingGrid/Component'
import { StatsBarBlock } from './StatsBar/Component'
import { GameListBlock } from './GameList/Component'
import { CtaBannerBlock } from './CtaBanner/Component'
import { MapEmbedBlock } from './MapEmbed/Component'
import { RichTextSectionBlock } from './RichTextSection/Component'
import { FaqAccordionBlock } from './FaqAccordion/Component'

export const blockConfigs: Block[] = [
  HeroNeon,
  PageHeader,
  MarqueeTicker,
  TextWithMedia,
  ActivityGrid,
  PricingGrid,
  StatsBar,
  GameList,
  CtaBanner,
  MapEmbed,
  RichTextSection,
  FaqAccordion,
]

export type LayoutBlock = NonNullable<Page['layout']>[number]
export type BlockSlug = LayoutBlock['blockType']

/* eslint-disable @typescript-eslint/no-explicit-any -- each entry is typed by its own generated interface */
export const blockComponents: Record<BlockSlug, ComponentType<any>> = {
  heroNeon: HeroNeonBlock,
  pageHeader: PageHeaderBlock,
  marqueeTicker: MarqueeTickerBlock,
  textWithMedia: TextWithMediaBlock,
  activityGrid: ActivityGridBlock,
  pricingGrid: PricingGridBlock,
  statsBar: StatsBarBlock,
  gameList: GameListBlock,
  ctaBanner: CtaBannerBlock,
  mapEmbed: MapEmbedBlock,
  richTextSection: RichTextSectionBlock,
  faqAccordion: FaqAccordionBlock,
}
/* eslint-enable @typescript-eslint/no-explicit-any */

/** Slugs also allowed inside the Lexical rich-text editor. */
export const inlineBlockSlugs: BlockSlug[] = ['ctaBanner', 'statsBar', 'faqAccordion']
