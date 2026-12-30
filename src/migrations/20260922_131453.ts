import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_hero_neon_ctas_type" AS ENUM('booking', 'reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_hero_neon_ctas_variant" AS ENUM('lime', 'cyan', 'outline');
  CREATE TYPE "public"."enum_appearance_padding" AS ENUM('none', 'small', 'default', 'large');
  CREATE TYPE "public"."enum_appearance_background" AS ENUM('none', 'purpleWash', 'cyanWash');
  CREATE TYPE "public"."enum_pages_blocks_page_header_accent" AS ENUM('purple', 'cyan', 'lime');
  CREATE TYPE "public"."enum_pages_blocks_marquee_ticker_accent" AS ENUM('purple', 'cyan', 'lime');
  CREATE TYPE "public"."enum_pages_blocks_text_with_media_ctas_type" AS ENUM('booking', 'reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_text_with_media_ctas_variant" AS ENUM('lime', 'cyan', 'outline');
  CREATE TYPE "public"."enum_pages_blocks_text_with_media_accent" AS ENUM('purple', 'cyan', 'lime');
  CREATE TYPE "public"."enum_pages_blocks_text_with_media_media_position" AS ENUM('right', 'left');
  CREATE TYPE "public"."enum_pages_blocks_text_with_media_aspect" AS ENUM('4/3', '1/1', '3/4');
  CREATE TYPE "public"."enum_pages_blocks_activity_grid_items_accent" AS ENUM('purple', 'cyan', 'lime');
  CREATE TYPE "public"."enum_pages_blocks_activity_grid_accent" AS ENUM('purple', 'cyan', 'lime');
  CREATE TYPE "public"."enum_pages_blocks_pricing_grid_items_accent" AS ENUM('purple', 'cyan', 'lime');
  CREATE TYPE "public"."enum_pages_blocks_pricing_grid_accent" AS ENUM('purple', 'cyan', 'lime');
  CREATE TYPE "public"."enum_pages_blocks_stats_bar_items_accent" AS ENUM('purple', 'cyan', 'lime');
  CREATE TYPE "public"."enum_pages_blocks_game_list_groups_accent" AS ENUM('purple', 'cyan', 'lime');
  CREATE TYPE "public"."enum_pages_blocks_game_list_accent" AS ENUM('purple', 'cyan', 'lime');
  CREATE TYPE "public"."enum_pages_blocks_cta_banner_ctas_type" AS ENUM('booking', 'reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_cta_banner_ctas_variant" AS ENUM('lime', 'cyan', 'outline');
  CREATE TYPE "public"."enum_pages_blocks_cta_banner_accent" AS ENUM('purple', 'cyan', 'lime');
  CREATE TYPE "public"."enum_pages_blocks_cta_banner_layout" AS ENUM('split', 'center');
  CREATE TYPE "public"."enum_pages_blocks_map_embed_ctas_type" AS ENUM('booking', 'reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_map_embed_ctas_variant" AS ENUM('lime', 'cyan', 'outline');
  CREATE TYPE "public"."enum_pages_blocks_map_embed_accent" AS ENUM('purple', 'cyan', 'lime');
  CREATE TYPE "public"."enum_pages_blocks_map_embed_map_position" AS ENUM('right', 'left');
  CREATE TYPE "public"."enum_pages_blocks_rich_text_section_width" AS ENUM('narrow', 'full');
  CREATE TYPE "public"."enum_pages_blocks_faq_accordion_accent" AS ENUM('purple', 'cyan', 'lime');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_neon_ctas_type" AS ENUM('booking', 'reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_neon_ctas_variant" AS ENUM('lime', 'cyan', 'outline');
  CREATE TYPE "public"."enum__pages_v_blocks_page_header_accent" AS ENUM('purple', 'cyan', 'lime');
  CREATE TYPE "public"."enum__pages_v_blocks_marquee_ticker_accent" AS ENUM('purple', 'cyan', 'lime');
  CREATE TYPE "public"."enum__pages_v_blocks_text_with_media_ctas_type" AS ENUM('booking', 'reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_text_with_media_ctas_variant" AS ENUM('lime', 'cyan', 'outline');
  CREATE TYPE "public"."enum__pages_v_blocks_text_with_media_accent" AS ENUM('purple', 'cyan', 'lime');
  CREATE TYPE "public"."enum__pages_v_blocks_text_with_media_media_position" AS ENUM('right', 'left');
  CREATE TYPE "public"."enum__pages_v_blocks_text_with_media_aspect" AS ENUM('4/3', '1/1', '3/4');
  CREATE TYPE "public"."enum__pages_v_blocks_activity_grid_items_accent" AS ENUM('purple', 'cyan', 'lime');
  CREATE TYPE "public"."enum__pages_v_blocks_activity_grid_accent" AS ENUM('purple', 'cyan', 'lime');
  CREATE TYPE "public"."enum__pages_v_blocks_pricing_grid_items_accent" AS ENUM('purple', 'cyan', 'lime');
  CREATE TYPE "public"."enum__pages_v_blocks_pricing_grid_accent" AS ENUM('purple', 'cyan', 'lime');
  CREATE TYPE "public"."enum__pages_v_blocks_stats_bar_items_accent" AS ENUM('purple', 'cyan', 'lime');
  CREATE TYPE "public"."enum__pages_v_blocks_game_list_groups_accent" AS ENUM('purple', 'cyan', 'lime');
  CREATE TYPE "public"."enum__pages_v_blocks_game_list_accent" AS ENUM('purple', 'cyan', 'lime');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_banner_ctas_type" AS ENUM('booking', 'reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_banner_ctas_variant" AS ENUM('lime', 'cyan', 'outline');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_banner_accent" AS ENUM('purple', 'cyan', 'lime');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_banner_layout" AS ENUM('split', 'center');
  CREATE TYPE "public"."enum__pages_v_blocks_map_embed_ctas_type" AS ENUM('booking', 'reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_map_embed_ctas_variant" AS ENUM('lime', 'cyan', 'outline');
  CREATE TYPE "public"."enum__pages_v_blocks_map_embed_accent" AS ENUM('purple', 'cyan', 'lime');
  CREATE TYPE "public"."enum__pages_v_blocks_map_embed_map_position" AS ENUM('right', 'left');
  CREATE TYPE "public"."enum__pages_v_blocks_rich_text_section_width" AS ENUM('narrow', 'full');
  CREATE TYPE "public"."enum__pages_v_blocks_faq_accordion_accent" AS ENUM('purple', 'cyan', 'lime');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_redirects_to_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_payload_jobs_log_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TYPE "public"."enum_payload_jobs_log_state" AS ENUM('failed', 'succeeded');
  CREATE TYPE "public"."enum_payload_jobs_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TYPE "public"."enum_payload_folders_folder_type" AS ENUM('media');
  CREATE TABLE "pages_blocks_hero_neon_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"type" "enum_pages_blocks_hero_neon_ctas_type" DEFAULT 'booking',
  	"reference_id" integer,
  	"url" varchar,
  	"variant" "enum_pages_blocks_hero_neon_ctas_variant" DEFAULT 'lime'
  );
  
  CREATE TABLE "pages_blocks_hero_neon" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"badge" varchar DEFAULT 'LOKAL BYOB · KRAKÓW',
  	"line_one" varchar,
  	"line_two" varchar,
  	"subheading" varchar,
  	"effects_show_grid" boolean DEFAULT true,
  	"effects_show_orbs" boolean DEFAULT true,
  	"effects_full_height" boolean DEFAULT true,
  	"appearance_padding_top" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_padding_bottom" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_background" "enum_appearance_background" DEFAULT 'none',
  	"appearance_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_page_header" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"accent" "enum_pages_blocks_page_header_accent" DEFAULT 'purple',
  	"heading" varchar,
  	"intro" varchar,
  	"appearance_padding_top" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_padding_bottom" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_background" "enum_appearance_background" DEFAULT 'none',
  	"appearance_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_marquee_ticker_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_marquee_ticker" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"separator" varchar DEFAULT '✦',
  	"speed" numeric DEFAULT 22,
  	"accent" "enum_pages_blocks_marquee_ticker_accent" DEFAULT 'purple',
  	"appearance_padding_top" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_padding_bottom" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_background" "enum_appearance_background" DEFAULT 'none',
  	"appearance_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_text_with_media_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"type" "enum_pages_blocks_text_with_media_ctas_type" DEFAULT 'booking',
  	"reference_id" integer,
  	"url" varchar,
  	"variant" "enum_pages_blocks_text_with_media_ctas_variant" DEFAULT 'lime'
  );
  
  CREATE TABLE "pages_blocks_text_with_media" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"accent" "enum_pages_blocks_text_with_media_accent" DEFAULT 'cyan',
  	"heading" varchar,
  	"body" jsonb,
  	"media_position" "enum_pages_blocks_text_with_media_media_position" DEFAULT 'right',
  	"aspect" "enum_pages_blocks_text_with_media_aspect" DEFAULT '4/3',
  	"image_id" integer,
  	"placeholder_label" varchar DEFAULT 'ZDJĘCIE WNĘTRZA LOKALU',
  	"appearance_padding_top" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_padding_bottom" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_background" "enum_appearance_background" DEFAULT 'none',
  	"appearance_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_activity_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"accent" "enum_pages_blocks_activity_grid_items_accent" DEFAULT 'purple',
  	"desc" varchar,
  	"badge" varchar
  );
  
  CREATE TABLE "pages_blocks_activity_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"accent" "enum_pages_blocks_activity_grid_accent" DEFAULT 'lime',
  	"heading" varchar,
  	"auto_number" boolean DEFAULT true,
  	"min_card_width" numeric DEFAULT 280,
  	"appearance_padding_top" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_padding_bottom" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_background" "enum_appearance_background" DEFAULT 'none',
  	"appearance_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_pricing_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"accent" "enum_pages_blocks_pricing_grid_items_accent" DEFAULT 'purple',
  	"price" varchar,
  	"unit" varchar,
  	"note" varchar,
  	"highlight" boolean DEFAULT false
  );
  
  CREATE TABLE "pages_blocks_pricing_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"accent" "enum_pages_blocks_pricing_grid_accent" DEFAULT 'lime',
  	"heading" varchar,
  	"intro" varchar,
  	"footnote" varchar DEFAULT '* CENY ORIENTACYJNE — POTWIERDŹ AKTUALNĄ OFERTĘ PRZY REZERWACJI.',
  	"appearance_padding_top" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_padding_bottom" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_background" "enum_appearance_background" DEFAULT 'none',
  	"appearance_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_stats_bar_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"accent" "enum_pages_blocks_stats_bar_items_accent" DEFAULT 'purple'
  );
  
  CREATE TABLE "pages_blocks_stats_bar" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"appearance_padding_top" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_padding_bottom" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_background" "enum_appearance_background" DEFAULT 'none',
  	"appearance_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_game_list_groups_games" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"tag" varchar
  );
  
  CREATE TABLE "pages_blocks_game_list_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"accent" "enum_pages_blocks_game_list_groups_accent" DEFAULT 'purple',
  	"numbered" boolean DEFAULT true
  );
  
  CREATE TABLE "pages_blocks_game_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"accent" "enum_pages_blocks_game_list_accent" DEFAULT 'purple',
  	"heading" varchar,
  	"intro" varchar,
  	"appearance_padding_top" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_padding_bottom" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_background" "enum_appearance_background" DEFAULT 'none',
  	"appearance_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_cta_banner_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"type" "enum_pages_blocks_cta_banner_ctas_type" DEFAULT 'booking',
  	"reference_id" integer,
  	"url" varchar,
  	"variant" "enum_pages_blocks_cta_banner_ctas_variant" DEFAULT 'lime'
  );
  
  CREATE TABLE "pages_blocks_cta_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"accent" "enum_pages_blocks_cta_banner_accent" DEFAULT 'lime',
  	"layout" "enum_pages_blocks_cta_banner_layout" DEFAULT 'split',
  	"appearance_padding_top" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_padding_bottom" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_background" "enum_appearance_background" DEFAULT 'none',
  	"appearance_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_map_embed_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"type" "enum_pages_blocks_map_embed_ctas_type" DEFAULT 'booking',
  	"reference_id" integer,
  	"url" varchar,
  	"variant" "enum_pages_blocks_map_embed_ctas_variant" DEFAULT 'lime'
  );
  
  CREATE TABLE "pages_blocks_map_embed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"accent" "enum_pages_blocks_map_embed_accent" DEFAULT 'cyan',
  	"heading" varchar,
  	"address_line" varchar,
  	"address_note" varchar,
  	"embed_url" varchar,
  	"dark_filter" boolean DEFAULT true,
  	"map_position" "enum_pages_blocks_map_embed_map_position" DEFAULT 'right',
  	"appearance_padding_top" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_padding_bottom" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_background" "enum_appearance_background" DEFAULT 'none',
  	"appearance_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_rich_text_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"width" "enum_pages_blocks_rich_text_section_width" DEFAULT 'narrow',
  	"appearance_padding_top" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_padding_bottom" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_background" "enum_appearance_background" DEFAULT 'none',
  	"appearance_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_faq_accordion_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "pages_blocks_faq_accordion" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Częste pytania',
  	"accent" "enum_pages_blocks_faq_accordion_accent" DEFAULT 'cyan',
  	"appearance_padding_top" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_padding_bottom" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_background" "enum_appearance_background" DEFAULT 'none',
  	"appearance_anchor_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"published_at" timestamp(3) with time zone,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_pages_v_blocks_hero_neon_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"type" "enum__pages_v_blocks_hero_neon_ctas_type" DEFAULT 'booking',
  	"reference_id" integer,
  	"url" varchar,
  	"variant" "enum__pages_v_blocks_hero_neon_ctas_variant" DEFAULT 'lime',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_hero_neon" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"badge" varchar DEFAULT 'LOKAL BYOB · KRAKÓW',
  	"line_one" varchar,
  	"line_two" varchar,
  	"subheading" varchar,
  	"effects_show_grid" boolean DEFAULT true,
  	"effects_show_orbs" boolean DEFAULT true,
  	"effects_full_height" boolean DEFAULT true,
  	"appearance_padding_top" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_padding_bottom" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_background" "enum_appearance_background" DEFAULT 'none',
  	"appearance_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_page_header" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"accent" "enum__pages_v_blocks_page_header_accent" DEFAULT 'purple',
  	"heading" varchar,
  	"intro" varchar,
  	"appearance_padding_top" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_padding_bottom" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_background" "enum_appearance_background" DEFAULT 'none',
  	"appearance_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_marquee_ticker_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_marquee_ticker" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"separator" varchar DEFAULT '✦',
  	"speed" numeric DEFAULT 22,
  	"accent" "enum__pages_v_blocks_marquee_ticker_accent" DEFAULT 'purple',
  	"appearance_padding_top" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_padding_bottom" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_background" "enum_appearance_background" DEFAULT 'none',
  	"appearance_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_text_with_media_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"type" "enum__pages_v_blocks_text_with_media_ctas_type" DEFAULT 'booking',
  	"reference_id" integer,
  	"url" varchar,
  	"variant" "enum__pages_v_blocks_text_with_media_ctas_variant" DEFAULT 'lime',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_text_with_media" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"accent" "enum__pages_v_blocks_text_with_media_accent" DEFAULT 'cyan',
  	"heading" varchar,
  	"body" jsonb,
  	"media_position" "enum__pages_v_blocks_text_with_media_media_position" DEFAULT 'right',
  	"aspect" "enum__pages_v_blocks_text_with_media_aspect" DEFAULT '4/3',
  	"image_id" integer,
  	"placeholder_label" varchar DEFAULT 'ZDJĘCIE WNĘTRZA LOKALU',
  	"appearance_padding_top" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_padding_bottom" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_background" "enum_appearance_background" DEFAULT 'none',
  	"appearance_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_activity_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"accent" "enum__pages_v_blocks_activity_grid_items_accent" DEFAULT 'purple',
  	"desc" varchar,
  	"badge" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_activity_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"accent" "enum__pages_v_blocks_activity_grid_accent" DEFAULT 'lime',
  	"heading" varchar,
  	"auto_number" boolean DEFAULT true,
  	"min_card_width" numeric DEFAULT 280,
  	"appearance_padding_top" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_padding_bottom" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_background" "enum_appearance_background" DEFAULT 'none',
  	"appearance_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pricing_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"accent" "enum__pages_v_blocks_pricing_grid_items_accent" DEFAULT 'purple',
  	"price" varchar,
  	"unit" varchar,
  	"note" varchar,
  	"highlight" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pricing_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"accent" "enum__pages_v_blocks_pricing_grid_accent" DEFAULT 'lime',
  	"heading" varchar,
  	"intro" varchar,
  	"footnote" varchar DEFAULT '* CENY ORIENTACYJNE — POTWIERDŹ AKTUALNĄ OFERTĘ PRZY REZERWACJI.',
  	"appearance_padding_top" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_padding_bottom" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_background" "enum_appearance_background" DEFAULT 'none',
  	"appearance_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_stats_bar_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"accent" "enum__pages_v_blocks_stats_bar_items_accent" DEFAULT 'purple',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_stats_bar" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"appearance_padding_top" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_padding_bottom" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_background" "enum_appearance_background" DEFAULT 'none',
  	"appearance_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_game_list_groups_games" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"tag" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_game_list_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"accent" "enum__pages_v_blocks_game_list_groups_accent" DEFAULT 'purple',
  	"numbered" boolean DEFAULT true,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_game_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"accent" "enum__pages_v_blocks_game_list_accent" DEFAULT 'purple',
  	"heading" varchar,
  	"intro" varchar,
  	"appearance_padding_top" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_padding_bottom" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_background" "enum_appearance_background" DEFAULT 'none',
  	"appearance_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cta_banner_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"type" "enum__pages_v_blocks_cta_banner_ctas_type" DEFAULT 'booking',
  	"reference_id" integer,
  	"url" varchar,
  	"variant" "enum__pages_v_blocks_cta_banner_ctas_variant" DEFAULT 'lime',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cta_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"accent" "enum__pages_v_blocks_cta_banner_accent" DEFAULT 'lime',
  	"layout" "enum__pages_v_blocks_cta_banner_layout" DEFAULT 'split',
  	"appearance_padding_top" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_padding_bottom" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_background" "enum_appearance_background" DEFAULT 'none',
  	"appearance_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_map_embed_ctas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"type" "enum__pages_v_blocks_map_embed_ctas_type" DEFAULT 'booking',
  	"reference_id" integer,
  	"url" varchar,
  	"variant" "enum__pages_v_blocks_map_embed_ctas_variant" DEFAULT 'lime',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_map_embed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"accent" "enum__pages_v_blocks_map_embed_accent" DEFAULT 'cyan',
  	"heading" varchar,
  	"address_line" varchar,
  	"address_note" varchar,
  	"embed_url" varchar,
  	"dark_filter" boolean DEFAULT true,
  	"map_position" "enum__pages_v_blocks_map_embed_map_position" DEFAULT 'right',
  	"appearance_padding_top" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_padding_bottom" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_background" "enum_appearance_background" DEFAULT 'none',
  	"appearance_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_rich_text_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"width" "enum__pages_v_blocks_rich_text_section_width" DEFAULT 'narrow',
  	"appearance_padding_top" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_padding_bottom" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_background" "enum_appearance_background" DEFAULT 'none',
  	"appearance_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_faq_accordion_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_faq_accordion" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Częste pytania',
  	"accent" "enum__pages_v_blocks_faq_accordion_accent" DEFAULT 'cyan',
  	"appearance_padding_top" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_padding_bottom" "enum_appearance_padding" DEFAULT 'default',
  	"appearance_background" "enum_appearance_background" DEFAULT 'none',
  	"appearance_anchor_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_meta_title" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_description" varchar,
  	"version_published_at" timestamp(3) with time zone,
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"caption" jsonb,
  	"folder_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumbnail_url" varchar,
  	"sizes_thumbnail_width" numeric,
  	"sizes_thumbnail_height" numeric,
  	"sizes_thumbnail_mime_type" varchar,
  	"sizes_thumbnail_filesize" numeric,
  	"sizes_thumbnail_filename" varchar,
  	"sizes_square_url" varchar,
  	"sizes_square_width" numeric,
  	"sizes_square_height" numeric,
  	"sizes_square_mime_type" varchar,
  	"sizes_square_filesize" numeric,
  	"sizes_square_filename" varchar,
  	"sizes_small_url" varchar,
  	"sizes_small_width" numeric,
  	"sizes_small_height" numeric,
  	"sizes_small_mime_type" varchar,
  	"sizes_small_filesize" numeric,
  	"sizes_small_filename" varchar,
  	"sizes_medium_url" varchar,
  	"sizes_medium_width" numeric,
  	"sizes_medium_height" numeric,
  	"sizes_medium_mime_type" varchar,
  	"sizes_medium_filesize" numeric,
  	"sizes_medium_filename" varchar,
  	"sizes_large_url" varchar,
  	"sizes_large_width" numeric,
  	"sizes_large_height" numeric,
  	"sizes_large_mime_type" varchar,
  	"sizes_large_filesize" numeric,
  	"sizes_large_filename" varchar,
  	"sizes_xlarge_url" varchar,
  	"sizes_xlarge_width" numeric,
  	"sizes_xlarge_height" numeric,
  	"sizes_xlarge_mime_type" varchar,
  	"sizes_xlarge_filesize" numeric,
  	"sizes_xlarge_filename" varchar,
  	"sizes_og_url" varchar,
  	"sizes_og_width" numeric,
  	"sizes_og_height" numeric,
  	"sizes_og_mime_type" varchar,
  	"sizes_og_filesize" numeric,
  	"sizes_og_filename" varchar
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "redirects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"from" varchar NOT NULL,
  	"to_type" "enum_redirects_to_type" DEFAULT 'reference',
  	"to_url" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "redirects_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_jobs_log" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"executed_at" timestamp(3) with time zone NOT NULL,
  	"completed_at" timestamp(3) with time zone NOT NULL,
  	"task_slug" "enum_payload_jobs_log_task_slug" NOT NULL,
  	"task_i_d" varchar NOT NULL,
  	"input" jsonb,
  	"output" jsonb,
  	"state" "enum_payload_jobs_log_state" NOT NULL,
  	"error" jsonb
  );
  
  CREATE TABLE "payload_jobs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"input" jsonb,
  	"completed_at" timestamp(3) with time zone,
  	"total_tried" numeric DEFAULT 0,
  	"has_error" boolean DEFAULT false,
  	"error" jsonb,
  	"task_slug" "enum_payload_jobs_task_slug",
  	"queue" varchar DEFAULT 'default',
  	"wait_until" timestamp(3) with time zone,
  	"processing" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_folders_folder_type" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_payload_folders_folder_type",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "payload_folders" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"folder_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"media_id" integer,
  	"users_id" integer,
  	"redirects_id" integer,
  	"payload_folders_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "navigation_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"page_id" integer NOT NULL
  );
  
  CREATE TABLE "navigation" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"cta_label" varchar DEFAULT 'ZAREZERWUJ',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "footer_hours" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"days" varchar NOT NULL,
  	"hours" varchar NOT NULL
  );
  
  CREATE TABLE "footer_socials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "footer" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"blurb" varchar,
  	"legal" varchar,
  	"footnote" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "site_settings_booking_activities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"brand_name" varchar DEFAULT 'BIFOR HOUSE',
  	"address_line" varchar,
  	"city" varchar,
  	"entrance" varchar,
  	"phone" varchar,
  	"email" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "pages_blocks_hero_neon_ctas" ADD CONSTRAINT "pages_blocks_hero_neon_ctas_reference_id_pages_id_fk" FOREIGN KEY ("reference_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_neon_ctas" ADD CONSTRAINT "pages_blocks_hero_neon_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero_neon"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_neon" ADD CONSTRAINT "pages_blocks_hero_neon_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_page_header" ADD CONSTRAINT "pages_blocks_page_header_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_marquee_ticker_items" ADD CONSTRAINT "pages_blocks_marquee_ticker_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_marquee_ticker"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_marquee_ticker" ADD CONSTRAINT "pages_blocks_marquee_ticker_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_text_with_media_ctas" ADD CONSTRAINT "pages_blocks_text_with_media_ctas_reference_id_pages_id_fk" FOREIGN KEY ("reference_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_text_with_media_ctas" ADD CONSTRAINT "pages_blocks_text_with_media_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_text_with_media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_text_with_media" ADD CONSTRAINT "pages_blocks_text_with_media_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_text_with_media" ADD CONSTRAINT "pages_blocks_text_with_media_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_activity_grid_items" ADD CONSTRAINT "pages_blocks_activity_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_activity_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_activity_grid" ADD CONSTRAINT "pages_blocks_activity_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pricing_grid_items" ADD CONSTRAINT "pages_blocks_pricing_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_pricing_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pricing_grid" ADD CONSTRAINT "pages_blocks_pricing_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats_bar_items" ADD CONSTRAINT "pages_blocks_stats_bar_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_stats_bar"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats_bar" ADD CONSTRAINT "pages_blocks_stats_bar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_game_list_groups_games" ADD CONSTRAINT "pages_blocks_game_list_groups_games_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_game_list_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_game_list_groups" ADD CONSTRAINT "pages_blocks_game_list_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_game_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_game_list" ADD CONSTRAINT "pages_blocks_game_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_banner_ctas" ADD CONSTRAINT "pages_blocks_cta_banner_ctas_reference_id_pages_id_fk" FOREIGN KEY ("reference_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_banner_ctas" ADD CONSTRAINT "pages_blocks_cta_banner_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cta_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_banner" ADD CONSTRAINT "pages_blocks_cta_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_map_embed_ctas" ADD CONSTRAINT "pages_blocks_map_embed_ctas_reference_id_pages_id_fk" FOREIGN KEY ("reference_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_map_embed_ctas" ADD CONSTRAINT "pages_blocks_map_embed_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_map_embed"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_map_embed" ADD CONSTRAINT "pages_blocks_map_embed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_rich_text_section" ADD CONSTRAINT "pages_blocks_rich_text_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq_accordion_items" ADD CONSTRAINT "pages_blocks_faq_accordion_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_faq_accordion"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq_accordion" ADD CONSTRAINT "pages_blocks_faq_accordion_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_neon_ctas" ADD CONSTRAINT "_pages_v_blocks_hero_neon_ctas_reference_id_pages_id_fk" FOREIGN KEY ("reference_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_neon_ctas" ADD CONSTRAINT "_pages_v_blocks_hero_neon_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero_neon"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_neon" ADD CONSTRAINT "_pages_v_blocks_hero_neon_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_page_header" ADD CONSTRAINT "_pages_v_blocks_page_header_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_marquee_ticker_items" ADD CONSTRAINT "_pages_v_blocks_marquee_ticker_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_marquee_ticker"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_marquee_ticker" ADD CONSTRAINT "_pages_v_blocks_marquee_ticker_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text_with_media_ctas" ADD CONSTRAINT "_pages_v_blocks_text_with_media_ctas_reference_id_pages_id_fk" FOREIGN KEY ("reference_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text_with_media_ctas" ADD CONSTRAINT "_pages_v_blocks_text_with_media_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_text_with_media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text_with_media" ADD CONSTRAINT "_pages_v_blocks_text_with_media_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text_with_media" ADD CONSTRAINT "_pages_v_blocks_text_with_media_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_activity_grid_items" ADD CONSTRAINT "_pages_v_blocks_activity_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_activity_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_activity_grid" ADD CONSTRAINT "_pages_v_blocks_activity_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pricing_grid_items" ADD CONSTRAINT "_pages_v_blocks_pricing_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_pricing_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pricing_grid" ADD CONSTRAINT "_pages_v_blocks_pricing_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stats_bar_items" ADD CONSTRAINT "_pages_v_blocks_stats_bar_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_stats_bar"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stats_bar" ADD CONSTRAINT "_pages_v_blocks_stats_bar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_game_list_groups_games" ADD CONSTRAINT "_pages_v_blocks_game_list_groups_games_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_game_list_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_game_list_groups" ADD CONSTRAINT "_pages_v_blocks_game_list_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_game_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_game_list" ADD CONSTRAINT "_pages_v_blocks_game_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_banner_ctas" ADD CONSTRAINT "_pages_v_blocks_cta_banner_ctas_reference_id_pages_id_fk" FOREIGN KEY ("reference_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_banner_ctas" ADD CONSTRAINT "_pages_v_blocks_cta_banner_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cta_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_banner" ADD CONSTRAINT "_pages_v_blocks_cta_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_map_embed_ctas" ADD CONSTRAINT "_pages_v_blocks_map_embed_ctas_reference_id_pages_id_fk" FOREIGN KEY ("reference_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_map_embed_ctas" ADD CONSTRAINT "_pages_v_blocks_map_embed_ctas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_map_embed"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_map_embed" ADD CONSTRAINT "_pages_v_blocks_map_embed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_rich_text_section" ADD CONSTRAINT "_pages_v_blocks_rich_text_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq_accordion_items" ADD CONSTRAINT "_pages_v_blocks_faq_accordion_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_faq_accordion"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq_accordion" ADD CONSTRAINT "_pages_v_blocks_faq_accordion_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "media" ADD CONSTRAINT "media_folder_id_payload_folders_id_fk" FOREIGN KEY ("folder_id") REFERENCES "public"."payload_folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_jobs_log" ADD CONSTRAINT "payload_jobs_log_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."payload_jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_folders_folder_type" ADD CONSTRAINT "payload_folders_folder_type_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_folders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_folders" ADD CONSTRAINT "payload_folders_folder_id_payload_folders_id_fk" FOREIGN KEY ("folder_id") REFERENCES "public"."payload_folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_redirects_fk" FOREIGN KEY ("redirects_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_payload_folders_fk" FOREIGN KEY ("payload_folders_id") REFERENCES "public"."payload_folders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_items" ADD CONSTRAINT "navigation_items_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "navigation_items" ADD CONSTRAINT "navigation_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_hours" ADD CONSTRAINT "footer_hours_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_socials" ADD CONSTRAINT "footer_socials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_booking_activities" ADD CONSTRAINT "site_settings_booking_activities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_hero_neon_ctas_order_idx" ON "pages_blocks_hero_neon_ctas" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_neon_ctas_parent_id_idx" ON "pages_blocks_hero_neon_ctas" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_neon_ctas_reference_idx" ON "pages_blocks_hero_neon_ctas" USING btree ("reference_id");
  CREATE INDEX "pages_blocks_hero_neon_order_idx" ON "pages_blocks_hero_neon" USING btree ("_order");
  CREATE INDEX "pages_blocks_hero_neon_parent_id_idx" ON "pages_blocks_hero_neon" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_hero_neon_path_idx" ON "pages_blocks_hero_neon" USING btree ("_path");
  CREATE INDEX "pages_blocks_page_header_order_idx" ON "pages_blocks_page_header" USING btree ("_order");
  CREATE INDEX "pages_blocks_page_header_parent_id_idx" ON "pages_blocks_page_header" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_page_header_path_idx" ON "pages_blocks_page_header" USING btree ("_path");
  CREATE INDEX "pages_blocks_marquee_ticker_items_order_idx" ON "pages_blocks_marquee_ticker_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_marquee_ticker_items_parent_id_idx" ON "pages_blocks_marquee_ticker_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_marquee_ticker_order_idx" ON "pages_blocks_marquee_ticker" USING btree ("_order");
  CREATE INDEX "pages_blocks_marquee_ticker_parent_id_idx" ON "pages_blocks_marquee_ticker" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_marquee_ticker_path_idx" ON "pages_blocks_marquee_ticker" USING btree ("_path");
  CREATE INDEX "pages_blocks_text_with_media_ctas_order_idx" ON "pages_blocks_text_with_media_ctas" USING btree ("_order");
  CREATE INDEX "pages_blocks_text_with_media_ctas_parent_id_idx" ON "pages_blocks_text_with_media_ctas" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_text_with_media_ctas_reference_idx" ON "pages_blocks_text_with_media_ctas" USING btree ("reference_id");
  CREATE INDEX "pages_blocks_text_with_media_order_idx" ON "pages_blocks_text_with_media" USING btree ("_order");
  CREATE INDEX "pages_blocks_text_with_media_parent_id_idx" ON "pages_blocks_text_with_media" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_text_with_media_path_idx" ON "pages_blocks_text_with_media" USING btree ("_path");
  CREATE INDEX "pages_blocks_text_with_media_image_idx" ON "pages_blocks_text_with_media" USING btree ("image_id");
  CREATE INDEX "pages_blocks_activity_grid_items_order_idx" ON "pages_blocks_activity_grid_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_activity_grid_items_parent_id_idx" ON "pages_blocks_activity_grid_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_activity_grid_order_idx" ON "pages_blocks_activity_grid" USING btree ("_order");
  CREATE INDEX "pages_blocks_activity_grid_parent_id_idx" ON "pages_blocks_activity_grid" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_activity_grid_path_idx" ON "pages_blocks_activity_grid" USING btree ("_path");
  CREATE INDEX "pages_blocks_pricing_grid_items_order_idx" ON "pages_blocks_pricing_grid_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_pricing_grid_items_parent_id_idx" ON "pages_blocks_pricing_grid_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pricing_grid_order_idx" ON "pages_blocks_pricing_grid" USING btree ("_order");
  CREATE INDEX "pages_blocks_pricing_grid_parent_id_idx" ON "pages_blocks_pricing_grid" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pricing_grid_path_idx" ON "pages_blocks_pricing_grid" USING btree ("_path");
  CREATE INDEX "pages_blocks_stats_bar_items_order_idx" ON "pages_blocks_stats_bar_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_stats_bar_items_parent_id_idx" ON "pages_blocks_stats_bar_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_stats_bar_order_idx" ON "pages_blocks_stats_bar" USING btree ("_order");
  CREATE INDEX "pages_blocks_stats_bar_parent_id_idx" ON "pages_blocks_stats_bar" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_stats_bar_path_idx" ON "pages_blocks_stats_bar" USING btree ("_path");
  CREATE INDEX "pages_blocks_game_list_groups_games_order_idx" ON "pages_blocks_game_list_groups_games" USING btree ("_order");
  CREATE INDEX "pages_blocks_game_list_groups_games_parent_id_idx" ON "pages_blocks_game_list_groups_games" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_game_list_groups_order_idx" ON "pages_blocks_game_list_groups" USING btree ("_order");
  CREATE INDEX "pages_blocks_game_list_groups_parent_id_idx" ON "pages_blocks_game_list_groups" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_game_list_order_idx" ON "pages_blocks_game_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_game_list_parent_id_idx" ON "pages_blocks_game_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_game_list_path_idx" ON "pages_blocks_game_list" USING btree ("_path");
  CREATE INDEX "pages_blocks_cta_banner_ctas_order_idx" ON "pages_blocks_cta_banner_ctas" USING btree ("_order");
  CREATE INDEX "pages_blocks_cta_banner_ctas_parent_id_idx" ON "pages_blocks_cta_banner_ctas" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_banner_ctas_reference_idx" ON "pages_blocks_cta_banner_ctas" USING btree ("reference_id");
  CREATE INDEX "pages_blocks_cta_banner_order_idx" ON "pages_blocks_cta_banner" USING btree ("_order");
  CREATE INDEX "pages_blocks_cta_banner_parent_id_idx" ON "pages_blocks_cta_banner" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_banner_path_idx" ON "pages_blocks_cta_banner" USING btree ("_path");
  CREATE INDEX "pages_blocks_map_embed_ctas_order_idx" ON "pages_blocks_map_embed_ctas" USING btree ("_order");
  CREATE INDEX "pages_blocks_map_embed_ctas_parent_id_idx" ON "pages_blocks_map_embed_ctas" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_map_embed_ctas_reference_idx" ON "pages_blocks_map_embed_ctas" USING btree ("reference_id");
  CREATE INDEX "pages_blocks_map_embed_order_idx" ON "pages_blocks_map_embed" USING btree ("_order");
  CREATE INDEX "pages_blocks_map_embed_parent_id_idx" ON "pages_blocks_map_embed" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_map_embed_path_idx" ON "pages_blocks_map_embed" USING btree ("_path");
  CREATE INDEX "pages_blocks_rich_text_section_order_idx" ON "pages_blocks_rich_text_section" USING btree ("_order");
  CREATE INDEX "pages_blocks_rich_text_section_parent_id_idx" ON "pages_blocks_rich_text_section" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_rich_text_section_path_idx" ON "pages_blocks_rich_text_section" USING btree ("_path");
  CREATE INDEX "pages_blocks_faq_accordion_items_order_idx" ON "pages_blocks_faq_accordion_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_accordion_items_parent_id_idx" ON "pages_blocks_faq_accordion_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_accordion_order_idx" ON "pages_blocks_faq_accordion" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_accordion_parent_id_idx" ON "pages_blocks_faq_accordion" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_accordion_path_idx" ON "pages_blocks_faq_accordion" USING btree ("_path");
  CREATE INDEX "pages_meta_meta_image_idx" ON "pages" USING btree ("meta_image_id");
  CREATE UNIQUE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "pages" USING btree ("_status");
  CREATE INDEX "_pages_v_blocks_hero_neon_ctas_order_idx" ON "_pages_v_blocks_hero_neon_ctas" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_neon_ctas_parent_id_idx" ON "_pages_v_blocks_hero_neon_ctas" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_neon_ctas_reference_idx" ON "_pages_v_blocks_hero_neon_ctas" USING btree ("reference_id");
  CREATE INDEX "_pages_v_blocks_hero_neon_order_idx" ON "_pages_v_blocks_hero_neon" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_hero_neon_parent_id_idx" ON "_pages_v_blocks_hero_neon" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_neon_path_idx" ON "_pages_v_blocks_hero_neon" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_page_header_order_idx" ON "_pages_v_blocks_page_header" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_page_header_parent_id_idx" ON "_pages_v_blocks_page_header" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_page_header_path_idx" ON "_pages_v_blocks_page_header" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_marquee_ticker_items_order_idx" ON "_pages_v_blocks_marquee_ticker_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_marquee_ticker_items_parent_id_idx" ON "_pages_v_blocks_marquee_ticker_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_marquee_ticker_order_idx" ON "_pages_v_blocks_marquee_ticker" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_marquee_ticker_parent_id_idx" ON "_pages_v_blocks_marquee_ticker" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_marquee_ticker_path_idx" ON "_pages_v_blocks_marquee_ticker" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_text_with_media_ctas_order_idx" ON "_pages_v_blocks_text_with_media_ctas" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_text_with_media_ctas_parent_id_idx" ON "_pages_v_blocks_text_with_media_ctas" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_text_with_media_ctas_reference_idx" ON "_pages_v_blocks_text_with_media_ctas" USING btree ("reference_id");
  CREATE INDEX "_pages_v_blocks_text_with_media_order_idx" ON "_pages_v_blocks_text_with_media" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_text_with_media_parent_id_idx" ON "_pages_v_blocks_text_with_media" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_text_with_media_path_idx" ON "_pages_v_blocks_text_with_media" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_text_with_media_image_idx" ON "_pages_v_blocks_text_with_media" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_activity_grid_items_order_idx" ON "_pages_v_blocks_activity_grid_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_activity_grid_items_parent_id_idx" ON "_pages_v_blocks_activity_grid_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_activity_grid_order_idx" ON "_pages_v_blocks_activity_grid" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_activity_grid_parent_id_idx" ON "_pages_v_blocks_activity_grid" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_activity_grid_path_idx" ON "_pages_v_blocks_activity_grid" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_pricing_grid_items_order_idx" ON "_pages_v_blocks_pricing_grid_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pricing_grid_items_parent_id_idx" ON "_pages_v_blocks_pricing_grid_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pricing_grid_order_idx" ON "_pages_v_blocks_pricing_grid" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pricing_grid_parent_id_idx" ON "_pages_v_blocks_pricing_grid" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pricing_grid_path_idx" ON "_pages_v_blocks_pricing_grid" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_stats_bar_items_order_idx" ON "_pages_v_blocks_stats_bar_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_stats_bar_items_parent_id_idx" ON "_pages_v_blocks_stats_bar_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_stats_bar_order_idx" ON "_pages_v_blocks_stats_bar" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_stats_bar_parent_id_idx" ON "_pages_v_blocks_stats_bar" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_stats_bar_path_idx" ON "_pages_v_blocks_stats_bar" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_game_list_groups_games_order_idx" ON "_pages_v_blocks_game_list_groups_games" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_game_list_groups_games_parent_id_idx" ON "_pages_v_blocks_game_list_groups_games" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_game_list_groups_order_idx" ON "_pages_v_blocks_game_list_groups" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_game_list_groups_parent_id_idx" ON "_pages_v_blocks_game_list_groups" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_game_list_order_idx" ON "_pages_v_blocks_game_list" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_game_list_parent_id_idx" ON "_pages_v_blocks_game_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_game_list_path_idx" ON "_pages_v_blocks_game_list" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_cta_banner_ctas_order_idx" ON "_pages_v_blocks_cta_banner_ctas" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cta_banner_ctas_parent_id_idx" ON "_pages_v_blocks_cta_banner_ctas" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_banner_ctas_reference_idx" ON "_pages_v_blocks_cta_banner_ctas" USING btree ("reference_id");
  CREATE INDEX "_pages_v_blocks_cta_banner_order_idx" ON "_pages_v_blocks_cta_banner" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cta_banner_parent_id_idx" ON "_pages_v_blocks_cta_banner" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_banner_path_idx" ON "_pages_v_blocks_cta_banner" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_map_embed_ctas_order_idx" ON "_pages_v_blocks_map_embed_ctas" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_map_embed_ctas_parent_id_idx" ON "_pages_v_blocks_map_embed_ctas" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_map_embed_ctas_reference_idx" ON "_pages_v_blocks_map_embed_ctas" USING btree ("reference_id");
  CREATE INDEX "_pages_v_blocks_map_embed_order_idx" ON "_pages_v_blocks_map_embed" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_map_embed_parent_id_idx" ON "_pages_v_blocks_map_embed" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_map_embed_path_idx" ON "_pages_v_blocks_map_embed" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_rich_text_section_order_idx" ON "_pages_v_blocks_rich_text_section" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_rich_text_section_parent_id_idx" ON "_pages_v_blocks_rich_text_section" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_rich_text_section_path_idx" ON "_pages_v_blocks_rich_text_section" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_faq_accordion_items_order_idx" ON "_pages_v_blocks_faq_accordion_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_accordion_items_parent_id_idx" ON "_pages_v_blocks_faq_accordion_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_accordion_order_idx" ON "_pages_v_blocks_faq_accordion" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_accordion_parent_id_idx" ON "_pages_v_blocks_faq_accordion" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_accordion_path_idx" ON "_pages_v_blocks_faq_accordion" USING btree ("_path");
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_meta_version_meta_image_idx" ON "_pages_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "_pages_v" USING btree ("version_slug");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
  CREATE INDEX "_pages_v_autosave_idx" ON "_pages_v" USING btree ("autosave");
  CREATE INDEX "media_folder_idx" ON "media" USING btree ("folder_id");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "media" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "media_sizes_square_sizes_square_filename_idx" ON "media" USING btree ("sizes_square_filename");
  CREATE INDEX "media_sizes_small_sizes_small_filename_idx" ON "media" USING btree ("sizes_small_filename");
  CREATE INDEX "media_sizes_medium_sizes_medium_filename_idx" ON "media" USING btree ("sizes_medium_filename");
  CREATE INDEX "media_sizes_large_sizes_large_filename_idx" ON "media" USING btree ("sizes_large_filename");
  CREATE INDEX "media_sizes_xlarge_sizes_xlarge_filename_idx" ON "media" USING btree ("sizes_xlarge_filename");
  CREATE INDEX "media_sizes_og_sizes_og_filename_idx" ON "media" USING btree ("sizes_og_filename");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "redirects_from_idx" ON "redirects" USING btree ("from");
  CREATE INDEX "redirects_updated_at_idx" ON "redirects" USING btree ("updated_at");
  CREATE INDEX "redirects_created_at_idx" ON "redirects" USING btree ("created_at");
  CREATE INDEX "redirects_rels_order_idx" ON "redirects_rels" USING btree ("order");
  CREATE INDEX "redirects_rels_parent_idx" ON "redirects_rels" USING btree ("parent_id");
  CREATE INDEX "redirects_rels_path_idx" ON "redirects_rels" USING btree ("path");
  CREATE INDEX "redirects_rels_pages_id_idx" ON "redirects_rels" USING btree ("pages_id");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_jobs_log_order_idx" ON "payload_jobs_log" USING btree ("_order");
  CREATE INDEX "payload_jobs_log_parent_id_idx" ON "payload_jobs_log" USING btree ("_parent_id");
  CREATE INDEX "payload_jobs_completed_at_idx" ON "payload_jobs" USING btree ("completed_at");
  CREATE INDEX "payload_jobs_total_tried_idx" ON "payload_jobs" USING btree ("total_tried");
  CREATE INDEX "payload_jobs_has_error_idx" ON "payload_jobs" USING btree ("has_error");
  CREATE INDEX "payload_jobs_task_slug_idx" ON "payload_jobs" USING btree ("task_slug");
  CREATE INDEX "payload_jobs_queue_idx" ON "payload_jobs" USING btree ("queue");
  CREATE INDEX "payload_jobs_wait_until_idx" ON "payload_jobs" USING btree ("wait_until");
  CREATE INDEX "payload_jobs_processing_idx" ON "payload_jobs" USING btree ("processing");
  CREATE INDEX "payload_jobs_updated_at_idx" ON "payload_jobs" USING btree ("updated_at");
  CREATE INDEX "payload_jobs_created_at_idx" ON "payload_jobs" USING btree ("created_at");
  CREATE INDEX "payload_folders_folder_type_order_idx" ON "payload_folders_folder_type" USING btree ("order");
  CREATE INDEX "payload_folders_folder_type_parent_idx" ON "payload_folders_folder_type" USING btree ("parent_id");
  CREATE INDEX "payload_folders_name_idx" ON "payload_folders" USING btree ("name");
  CREATE INDEX "payload_folders_folder_idx" ON "payload_folders" USING btree ("folder_id");
  CREATE INDEX "payload_folders_updated_at_idx" ON "payload_folders" USING btree ("updated_at");
  CREATE INDEX "payload_folders_created_at_idx" ON "payload_folders" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_redirects_id_idx" ON "payload_locked_documents_rels" USING btree ("redirects_id");
  CREATE INDEX "payload_locked_documents_rels_payload_folders_id_idx" ON "payload_locked_documents_rels" USING btree ("payload_folders_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "navigation_items_order_idx" ON "navigation_items" USING btree ("_order");
  CREATE INDEX "navigation_items_parent_id_idx" ON "navigation_items" USING btree ("_parent_id");
  CREATE INDEX "navigation_items_page_idx" ON "navigation_items" USING btree ("page_id");
  CREATE INDEX "footer_hours_order_idx" ON "footer_hours" USING btree ("_order");
  CREATE INDEX "footer_hours_parent_id_idx" ON "footer_hours" USING btree ("_parent_id");
  CREATE INDEX "footer_socials_order_idx" ON "footer_socials" USING btree ("_order");
  CREATE INDEX "footer_socials_parent_id_idx" ON "footer_socials" USING btree ("_parent_id");
  CREATE INDEX "site_settings_booking_activities_order_idx" ON "site_settings_booking_activities" USING btree ("_order");
  CREATE INDEX "site_settings_booking_activities_parent_id_idx" ON "site_settings_booking_activities" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_hero_neon_ctas" CASCADE;
  DROP TABLE "pages_blocks_hero_neon" CASCADE;
  DROP TABLE "pages_blocks_page_header" CASCADE;
  DROP TABLE "pages_blocks_marquee_ticker_items" CASCADE;
  DROP TABLE "pages_blocks_marquee_ticker" CASCADE;
  DROP TABLE "pages_blocks_text_with_media_ctas" CASCADE;
  DROP TABLE "pages_blocks_text_with_media" CASCADE;
  DROP TABLE "pages_blocks_activity_grid_items" CASCADE;
  DROP TABLE "pages_blocks_activity_grid" CASCADE;
  DROP TABLE "pages_blocks_pricing_grid_items" CASCADE;
  DROP TABLE "pages_blocks_pricing_grid" CASCADE;
  DROP TABLE "pages_blocks_stats_bar_items" CASCADE;
  DROP TABLE "pages_blocks_stats_bar" CASCADE;
  DROP TABLE "pages_blocks_game_list_groups_games" CASCADE;
  DROP TABLE "pages_blocks_game_list_groups" CASCADE;
  DROP TABLE "pages_blocks_game_list" CASCADE;
  DROP TABLE "pages_blocks_cta_banner_ctas" CASCADE;
  DROP TABLE "pages_blocks_cta_banner" CASCADE;
  DROP TABLE "pages_blocks_map_embed_ctas" CASCADE;
  DROP TABLE "pages_blocks_map_embed" CASCADE;
  DROP TABLE "pages_blocks_rich_text_section" CASCADE;
  DROP TABLE "pages_blocks_faq_accordion_items" CASCADE;
  DROP TABLE "pages_blocks_faq_accordion" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_neon_ctas" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_neon" CASCADE;
  DROP TABLE "_pages_v_blocks_page_header" CASCADE;
  DROP TABLE "_pages_v_blocks_marquee_ticker_items" CASCADE;
  DROP TABLE "_pages_v_blocks_marquee_ticker" CASCADE;
  DROP TABLE "_pages_v_blocks_text_with_media_ctas" CASCADE;
  DROP TABLE "_pages_v_blocks_text_with_media" CASCADE;
  DROP TABLE "_pages_v_blocks_activity_grid_items" CASCADE;
  DROP TABLE "_pages_v_blocks_activity_grid" CASCADE;
  DROP TABLE "_pages_v_blocks_pricing_grid_items" CASCADE;
  DROP TABLE "_pages_v_blocks_pricing_grid" CASCADE;
  DROP TABLE "_pages_v_blocks_stats_bar_items" CASCADE;
  DROP TABLE "_pages_v_blocks_stats_bar" CASCADE;
  DROP TABLE "_pages_v_blocks_game_list_groups_games" CASCADE;
  DROP TABLE "_pages_v_blocks_game_list_groups" CASCADE;
  DROP TABLE "_pages_v_blocks_game_list" CASCADE;
  DROP TABLE "_pages_v_blocks_cta_banner_ctas" CASCADE;
  DROP TABLE "_pages_v_blocks_cta_banner" CASCADE;
  DROP TABLE "_pages_v_blocks_map_embed_ctas" CASCADE;
  DROP TABLE "_pages_v_blocks_map_embed" CASCADE;
  DROP TABLE "_pages_v_blocks_rich_text_section" CASCADE;
  DROP TABLE "_pages_v_blocks_faq_accordion_items" CASCADE;
  DROP TABLE "_pages_v_blocks_faq_accordion" CASCADE;
  DROP TABLE "_pages_v" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "redirects" CASCADE;
  DROP TABLE "redirects_rels" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_jobs_log" CASCADE;
  DROP TABLE "payload_jobs" CASCADE;
  DROP TABLE "payload_folders_folder_type" CASCADE;
  DROP TABLE "payload_folders" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "navigation_items" CASCADE;
  DROP TABLE "navigation" CASCADE;
  DROP TABLE "footer_hours" CASCADE;
  DROP TABLE "footer_socials" CASCADE;
  DROP TABLE "footer" CASCADE;
  DROP TABLE "site_settings_booking_activities" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TYPE "public"."enum_pages_blocks_hero_neon_ctas_type";
  DROP TYPE "public"."enum_pages_blocks_hero_neon_ctas_variant";
  DROP TYPE "public"."enum_appearance_padding";
  DROP TYPE "public"."enum_appearance_background";
  DROP TYPE "public"."enum_pages_blocks_page_header_accent";
  DROP TYPE "public"."enum_pages_blocks_marquee_ticker_accent";
  DROP TYPE "public"."enum_pages_blocks_text_with_media_ctas_type";
  DROP TYPE "public"."enum_pages_blocks_text_with_media_ctas_variant";
  DROP TYPE "public"."enum_pages_blocks_text_with_media_accent";
  DROP TYPE "public"."enum_pages_blocks_text_with_media_media_position";
  DROP TYPE "public"."enum_pages_blocks_text_with_media_aspect";
  DROP TYPE "public"."enum_pages_blocks_activity_grid_items_accent";
  DROP TYPE "public"."enum_pages_blocks_activity_grid_accent";
  DROP TYPE "public"."enum_pages_blocks_pricing_grid_items_accent";
  DROP TYPE "public"."enum_pages_blocks_pricing_grid_accent";
  DROP TYPE "public"."enum_pages_blocks_stats_bar_items_accent";
  DROP TYPE "public"."enum_pages_blocks_game_list_groups_accent";
  DROP TYPE "public"."enum_pages_blocks_game_list_accent";
  DROP TYPE "public"."enum_pages_blocks_cta_banner_ctas_type";
  DROP TYPE "public"."enum_pages_blocks_cta_banner_ctas_variant";
  DROP TYPE "public"."enum_pages_blocks_cta_banner_accent";
  DROP TYPE "public"."enum_pages_blocks_cta_banner_layout";
  DROP TYPE "public"."enum_pages_blocks_map_embed_ctas_type";
  DROP TYPE "public"."enum_pages_blocks_map_embed_ctas_variant";
  DROP TYPE "public"."enum_pages_blocks_map_embed_accent";
  DROP TYPE "public"."enum_pages_blocks_map_embed_map_position";
  DROP TYPE "public"."enum_pages_blocks_rich_text_section_width";
  DROP TYPE "public"."enum_pages_blocks_faq_accordion_accent";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum__pages_v_blocks_hero_neon_ctas_type";
  DROP TYPE "public"."enum__pages_v_blocks_hero_neon_ctas_variant";
  DROP TYPE "public"."enum__pages_v_blocks_page_header_accent";
  DROP TYPE "public"."enum__pages_v_blocks_marquee_ticker_accent";
  DROP TYPE "public"."enum__pages_v_blocks_text_with_media_ctas_type";
  DROP TYPE "public"."enum__pages_v_blocks_text_with_media_ctas_variant";
  DROP TYPE "public"."enum__pages_v_blocks_text_with_media_accent";
  DROP TYPE "public"."enum__pages_v_blocks_text_with_media_media_position";
  DROP TYPE "public"."enum__pages_v_blocks_text_with_media_aspect";
  DROP TYPE "public"."enum__pages_v_blocks_activity_grid_items_accent";
  DROP TYPE "public"."enum__pages_v_blocks_activity_grid_accent";
  DROP TYPE "public"."enum__pages_v_blocks_pricing_grid_items_accent";
  DROP TYPE "public"."enum__pages_v_blocks_pricing_grid_accent";
  DROP TYPE "public"."enum__pages_v_blocks_stats_bar_items_accent";
  DROP TYPE "public"."enum__pages_v_blocks_game_list_groups_accent";
  DROP TYPE "public"."enum__pages_v_blocks_game_list_accent";
  DROP TYPE "public"."enum__pages_v_blocks_cta_banner_ctas_type";
  DROP TYPE "public"."enum__pages_v_blocks_cta_banner_ctas_variant";
  DROP TYPE "public"."enum__pages_v_blocks_cta_banner_accent";
  DROP TYPE "public"."enum__pages_v_blocks_cta_banner_layout";
  DROP TYPE "public"."enum__pages_v_blocks_map_embed_ctas_type";
  DROP TYPE "public"."enum__pages_v_blocks_map_embed_ctas_variant";
  DROP TYPE "public"."enum__pages_v_blocks_map_embed_accent";
  DROP TYPE "public"."enum__pages_v_blocks_map_embed_map_position";
  DROP TYPE "public"."enum__pages_v_blocks_rich_text_section_width";
  DROP TYPE "public"."enum__pages_v_blocks_faq_accordion_accent";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum_redirects_to_type";
  DROP TYPE "public"."enum_payload_jobs_log_task_slug";
  DROP TYPE "public"."enum_payload_jobs_log_state";
  DROP TYPE "public"."enum_payload_jobs_task_slug";
  DROP TYPE "public"."enum_payload_folders_folder_type";`)
}
