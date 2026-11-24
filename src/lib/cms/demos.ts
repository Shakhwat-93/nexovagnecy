export interface DemoVideo {
  id: string;
  driveId: string;
  title: string;
  fileName: string;
  aspect: '16:9' | '9:16' | '1:1';
  sizeMb: string;
}

export interface DemoSection {
  id: string;
  shortLabel: string;
  folderName: string;
  title: string;
  subtitle: string;
  badge: string;
  driveFolderId: string;
  videos: DemoVideo[];
}

export function getDrivePreviewUrl(driveId: string): string {
  return `https://drive.google.com/file/d/${driveId}/preview`;
}

export function getDriveViewUrl(driveId: string): string {
  return `https://drive.google.com/file/d/${driveId}/view`;
}

export function getDriveThumbnailUrl(driveId: string): string {
  return `https://drive.google.com/thumbnail?id=${driveId}&sz=w800`;
}

export const DEMO_SECTIONS: DemoSection[] = [
  {
    id: 'featured-showreels',
    shortLabel: 'Featured',
    folderName: 'demo (Featured)',
    title: 'Featured Showreels & Flagship Promos',
    subtitle: 'Studio showreels, commercial ads, OTT promos, web/SMM promos, and multi-industry highlights.',
    badge: '01 · FEATURED',
    driveFolderId: '1wSJG0YIvW9NVaNYN8li9c0CXbcJJEhom',
    videos: [
      { id: 'feat-1', driveId: '1ohSqoBVOcf3lX6q3r-DPg-zwxjk0DK79', title: 'Nexova Official Showreel', fileName: 'Nexova_Showreel_1x1.mp4', aspect: '1:1', sizeMb: '35 MB' },
      { id: 'feat-2', driveId: '1aR0_TjB1-txKFmhcs_zGiXuiMn4bDH-p', title: 'Nexova Brand Ad', fileName: 'Nexova_Ad_1x1.mp4', aspect: '1:1', sizeMb: '18 MB' },
      { id: 'feat-3', driveId: '1-C5Zv_mOsQjmtcEM1fE8_xySug2Yl3GF', title: 'Aroviax Fragrance Commercial', fileName: 'aroviax-fragrance-1x1-v3.mp4', aspect: '1:1', sizeMb: '19 MB' },
      { id: 'feat-4', driveId: '1sh8occVL1hrO-pj6rM9w84bqyHEubTd5', title: 'PosaarFlix OTT Promo', fileName: 'PosaarFlix_OTT_Promo.mp4', aspect: '16:9', sizeMb: '28 MB' },
      { id: 'feat-5', driveId: '1W1vGenI64w_6X-XC2nb-Hoxeo4tzgIMQ', title: 'PosaarFlix Reel Promo v5', fileName: 'Posaarflix_Promo_9x16_v5.mp4', aspect: '9:16', sizeMb: '21 MB' },
      { id: 'feat-6', driveId: '1NCaN7zvB1IMFrozXuW7W1rNXoRBXL6Xx', title: 'PosaarFlix Reel Promo v3', fileName: 'Posaarflix_Promo_9x16_v3_Nexova.mp4', aspect: '9:16', sizeMb: '18 MB' },
      { id: 'feat-7', driveId: '1oB8_x92T6ha6AWyrEzwSGZsgYty16bN1', title: 'E-Taati Fashion Promo Reel', fileName: 'E-Taati_Promo_9x16.mp4', aspect: '9:16', sizeMb: '94 MB' },
      { id: 'feat-8', driveId: '1BLYLpCl6g_PeMPVzQqSzQ_UvpwZcqrv4', title: 'FutureNestTrip Malaysia 2026', fileName: 'FutureNestTrip_Malaysia_2026.mp4', aspect: '16:9', sizeMb: '27 MB' },
      { id: 'feat-9', driveId: '1JgLPLrTmba7Rmj_9GJwJmyU6rwiWISOG', title: 'E-Commerce Promo Showcase', fileName: 'e-commerce.mp4', aspect: '16:9', sizeMb: '37 MB' },
      { id: 'feat-10', driveId: '1Lqbb7Zsem1ZE4u60b-R-Hg-Yb8cfx12t', title: 'Iconic Spaces Promo v2', fileName: 'Iconic_Spaces_Promo_v2.mp4', aspect: '16:9', sizeMb: '34 MB' },
      { id: 'feat-11', driveId: '1WTsAzAcS3opBsXhOITU_tXUFZNlXMkyA', title: 'Product Motion Highlight', fileName: 'product.mp4', aspect: '16:9', sizeMb: '26 MB' },
      { id: 'feat-12', driveId: '1tDJ4-kE8W9b5mTdNeS-UQ-DvcXQsMgom', title: 'Interior Design Highlight', fileName: 'interiro.mp4', aspect: '16:9', sizeMb: '34 MB' },
      { id: 'feat-13', driveId: '1_iFofHW0MYh793Rdo6S4yRm5-V7rZemA', title: 'Social Growth Service Promo', fileName: 'follower service.mp4', aspect: '16:9', sizeMb: '38 MB' },
      { id: 'feat-14', driveId: '1GeL85OAw94jeiwHScXm_bki7D9Rz8WcJ', title: 'Charpata Offer Preview', fileName: 'Charpata_Offer_PREVIEW_watermarked.mp4', aspect: '16:9', sizeMb: '4.5 MB' },
      { id: 'feat-15', driveId: '1Ghoj16-xssI3_HB6a04W5UCBEOtB8Xpc', title: 'SMM Dynamic Promo v2', fileName: 'SMM_Dynamic_Promo_v2.mp4', aspect: '16:9', sizeMb: '82 MB' },
      { id: 'feat-16', driveId: '1BRs_-eLsczVPrCzk5Ru7u0LjFCGs-N-T', title: 'SMMFastServer Promo', fileName: 'SMMFastServer_Promo.mp4', aspect: '16:9', sizeMb: '17 MB' },
      { id: 'feat-17', driveId: '1N0gIYHoBkNmxUytl8oVvKhnubuIW30H-', title: 'SpiroHost Hosting Promo', fileName: 'SpiroHost_Promo_1080p.mp4', aspect: '16:9', sizeMb: '43 MB' },
      { id: 'feat-18', driveId: '1rdWO4Oic2uE6HLY2gEGyO46J8lUfa982', title: 'SS Trading AC Promo v4', fileName: 'SS_Trading_AC_Promo_v4.mp4', aspect: '16:9', sizeMb: '57 MB' },
      { id: 'feat-19', driveId: '1SirT9DcAEYlWNHumMc0UKl_HB_kVDWmU', title: 'SS Trading AC Voice Promo', fileName: 'ss-trading-ac-promo-with-voice-watermark.mp4', aspect: '16:9', sizeMb: '25 MB' },
      { id: 'feat-20', driveId: '13HhaEBJ6QJPMsc2_XPJIhpv5Ybrp6ilQ', title: 'StarResearch Hybrid Generator', fileName: 'StarResearch_Hybrid_Generator_Premium.mp4', aspect: '16:9', sizeMb: '57 MB' },
      { id: 'feat-21', driveId: '1jcKuQrX_NsNMOzBHVsgfAmsPI6r05kyL', title: 'TimeSmart Banking Diploma Reel', fileName: 'TimeSmart_Banking_Diploma_Reel_NoWatermark.mp4', aspect: '9:16', sizeMb: '45 MB' },
      { id: 'feat-22', driveId: '1s4RGqi2_i7yPtO61aFdRLT9YmD9pLA3O', title: 'TradingSchool 1x1 Ad', fileName: 'TradingSchool_1x1_Nexova.mp4', aspect: '1:1', sizeMb: '19 MB' },
      { id: 'feat-23', driveId: '1q6dp1sky2yQzw9y_9NG8E1ZVE0Bdq1-x', title: 'Trading Promo Cut 1', fileName: 'trading.mp4', aspect: '16:9', sizeMb: '25 MB' },
      { id: 'feat-24', driveId: '1JY6UxaeFzlHHq_fEOssUKCYtamUFOFhO', title: 'Trading Promo Cut 2', fileName: 'trading.mp4', aspect: '16:9', sizeMb: '22 MB' },
      { id: 'feat-25', driveId: '157oGpcSJhzqxnvUKDl25p5P1SKyUSRK2', title: 'UFeel FaceCare BD Reel', fileName: 'UFeel_FaceCareBD_Reel_v2 (1).mp4', aspect: '9:16', sizeMb: '25 MB' },
      { id: 'feat-26', driveId: '1i6WbLcuSOWoAGMAz5uMfPpzfBISheQQ1', title: 'Visa Agency Promo', fileName: 'visa agency.mp4', aspect: '16:9', sizeMb: '28 MB' },
      { id: 'feat-27', driveId: '1_SdbvClqUbHAFnx5oHH8wFYU109jVHzC', title: 'Website Service Promo 1', fileName: 'website service.mp4', aspect: '16:9', sizeMb: '40 MB' },
      { id: 'feat-28', driveId: '1Tw0FxPBQ0Ui80KNXbLCqPwOdAkhUjXq3', title: 'Website Service Promo 2', fileName: 'website servicee.mp4', aspect: '16:9', sizeMb: '44 MB' },
      { id: 'feat-29', driveId: '1N3tzn6S2oy-Fexx0PV3F2WnLy55DTxTA', title: 'Studio Motion Project 10', fileName: 'Video Project 10.mp4', aspect: '16:9', sizeMb: '47 MB' },
    ],
  },
  {
    id: 'saas',
    shortLabel: 'SaaS',
    folderName: 'SAAS',
    title: 'SaaS, Web Apps & Software Promos',
    subtitle: 'Product explainers, UI showcase reels, ERP launches, and conversion ads for software platforms.',
    badge: '02 · SAAS',
    driveFolderId: '1oHAwFuFn0pjCJlsGRJouApou7WEw93R5',
    videos: [
      { id: 'saas-1', driveId: '1vir_7EO8Tjw5sLxqWeeCvXtESiBMwh_T', title: 'Nexova ERP Promo Video', fileName: 'Nexova ERP - Pr11111omo Video.mp4', aspect: '16:9', sizeMb: '63 MB' },
      { id: 'saas-2', driveId: '1MvWQY54POZLQynMv_0pW-g0KxWApeZv9', title: 'Nexova Showreel 1x1 v2', fileName: 'Nexova_Showreel_1x1_2.mp4', aspect: '1:1', sizeMb: '36 MB' },
      { id: 'saas-3', driveId: '16mI3JrV2Iua56bpdc5JEToO4g3aqkVIu', title: 'AR Sahak Promo v6', fileName: 'AR-Sahak-Promo-v6-1080p.mp4', aspect: '16:9', sizeMb: '101 MB' },
      { id: 'saas-4', driveId: '1xfLnnONgzHl7Y0BYPAGPvalr63enPtcA', title: 'Bikivo Promo 1x1', fileName: 'bikivo-promo-1x1-final.mp4', aspect: '1:1', sizeMb: '26 MB' },
      { id: 'saas-5', driveId: '1AQwZRlwBFB3MgV36x75QtG1ZXR-8TyjG', title: 'Bikivo Promo Final', fileName: 'bikivo-promo-fnal.mp4', aspect: '16:9', sizeMb: '26 MB' },
      { id: 'saas-6', driveId: '1it3v_YLQoXsD9CY6oum8j3bdVUzJdhS3', title: 'Bikivo Promo Reel 9x16', fileName: 'bikivo-promo-reel-9x16.mp4', aspect: '9:16', sizeMb: '26 MB' },
      { id: 'saas-7', driveId: '1e4Gcq59eZwm6nJRQdJZ526wh1-TFW7EZ', title: 'DesignHobe Square Ad', fileName: 'DesignHobe_Square_Final.mp4', aspect: '1:1', sizeMb: '28 MB' },
      { id: 'saas-8', driveId: '1ziVrKN9F4bN7bXSrKZiNmcaqeRlHhd7M', title: 'Digital Access Reel', fileName: 'digital access,,,reels sizel.mp4', aspect: '9:16', sizeMb: '38 MB' },
      { id: 'saas-9', driveId: '1pnPiky5F7FWAp1ZP6VdRQValvNZRNo1A', title: 'Dokkho Landscape Ad', fileName: 'Dokkho_Ad_16x9_landscape.mp4', aspect: '16:9', sizeMb: '7.7 MB' },
      { id: 'saas-10', driveId: '18mfHNP0aHWQJSwpxbx3Zagcelp6cJ6CH', title: 'DropBazarBD Preview', fileName: 'DropBazarBD_Preview_Nexova.mp4', aspect: '16:9', sizeMb: '11 MB' },
      { id: 'saas-11', driveId: '13vPEqk7O4Ae7-IqYzR2V2g-JN6wnTWVp', title: 'DropBazarBD Tutorial Reel', fileName: 'DropBazarBD_Tutorial_Reel.mp4', aspect: '9:16', sizeMb: '83 MB' },
      { id: 'saas-12', driveId: '1XPZD9vEkzFs7KUWUuUCO1bxRwMZMDSdS', title: 'Earnid Google Ads Reel', fileName: 'Earnid_Promo_9x16_GoogleAds.mp4', aspect: '9:16', sizeMb: '33 MB' },
      { id: 'saas-13', driveId: '16k35WnGoA0AsldMKPutrSyTLbwpTSxTN', title: 'Earnid Hook Promo Reel', fileName: 'Earnid_Promo_9x16_with_Hook.mp4', aspect: '9:16', sizeMb: '35 MB' },
      { id: 'saas-14', driveId: '1a0-OsbnVIEwhJSOm1Tf3GSbmdTDlmNAR', title: 'EduXpart Promo Reel', fileName: 'EduXpart_Reel_1080x1920_NoSubtitle.mp4', aspect: '9:16', sizeMb: '19 MB' },
      { id: 'saas-15', driveId: '1p6_VaR3-CnSEHs_rgisapzDJGR7xC-mz', title: 'FIA Bazar Commercial', fileName: 'FIA_Bazar_Ad_final.mp4', aspect: '16:9', sizeMb: '52 MB' },
      { id: 'saas-16', driveId: '1PfKw2prc0RrE3hYFegUv4hRY1tLqptjn', title: 'FNM eMART Coming Soon', fileName: 'FNM-eMART-Coming-Soon-20s-v3.mp4', aspect: '16:9', sizeMb: '19 MB' },
      { id: 'saas-17', driveId: '1LrrAykUJtnP4NuSUeFrpY0wxKFU4HNoB', title: 'Ghore Bose Survey Square Ad', fileName: 'ghore_bose_survey_sq.mp4', aspect: '1:1', sizeMb: '32 MB' },
      { id: 'saas-18', driveId: '1FxVxV5tOClePDDU_iNFDqksG37CF-hUs', title: 'GradScholars Platform v2', fileName: 'gradscholars-video-nexova-v2.mp4', aspect: '16:9', sizeMb: '85 MB' },
      { id: 'saas-19', driveId: '1xVnobWD8g10yuQphIb8MIoWaB3G8Ccpy', title: 'GradScholars Platform v1', fileName: 'gradscholars-video-nexova.mp4', aspect: '16:9', sizeMb: '75 MB' },
      { id: 'saas-20', driveId: '1ky1W_27es1RSpDvEIXXtGlG85Lsr8u6P', title: 'HealthLit BD Final', fileName: 'HealthLit_BD_Final.mp4', aspect: '16:9', sizeMb: '24 MB' },
      { id: 'saas-21', driveId: '1GAvdkiqyxxzTT7I8pA13Q59MFqJO5-m6', title: 'HealthLit BD Compact Cut', fileName: 'HealthLit_BD_nexova_small.mp4', aspect: '16:9', sizeMb: '24 MB' },
      { id: 'saas-22', driveId: '1_5iHZ7ExwDywvkZ3B1YKShiii9tc4Ebp', title: 'MediCloud Healthcare Reel', fileName: 'MediCloud_Reel_Nexova_720p.mp4', aspect: '9:16', sizeMb: '14 MB' },
      { id: 'saas-23', driveId: '1aIAvoLeLaKlpYQuRQ-eDFfFBZCBtCQj9', title: 'Moumasi Web Ad', fileName: 'moumasi-web-ad-light-final-whatsapp.mp4', aspect: '16:9', sizeMb: '22 MB' },
      { id: 'saas-24', driveId: '1TH90pKTxBkXsAOPkkGwYVgkpFofMW4bF', title: 'Niswas Clean Promo', fileName: 'niswas no watermark.mp4', aspect: '16:9', sizeMb: '43 MB' },
      { id: 'saas-25', driveId: '1S7tfKDppPVDFGUUXMSlL5kdCimINK0aa', title: 'OfficeMate DMS Promo', fileName: 'OfficeMate_DMS_Promo.mp4', aspect: '16:9', sizeMb: '9.7 MB' },
      { id: 'saas-26', driveId: '1Sj4jarPW4iThEoRzBFp8xkNkfv36765H', title: 'OfficeMate DMS Promo v3', fileName: 'OfficeMate_DMS_Promo_v3.mp4', aspect: '16:9', sizeMb: '9.5 MB' },
      { id: 'saas-27', driveId: '1ik5vraPJGbBRk2RIFA2Jxa5wqNc9Zh-Q', title: 'Rangu Promo Reel 9x16', fileName: 'rangu-promo-reels-9x16.mp4', aspect: '9:16', sizeMb: '34 MB' },
      { id: 'saas-28', driveId: '1_Upm71KFiwaFcfA4lEz9-NVPNIReCN-q', title: 'SaaS Motion Showcase', fileName: 'stredandd.mp4', aspect: '16:9', sizeMb: '37 MB' },
      { id: 'saas-29', driveId: '1WkVsdDRD2tRn5ktLEf_IzCM_P0FDFQ3f', title: 'SaaS Product Demo 3', fileName: 'video (3).mp4', aspect: '16:9', sizeMb: '22 MB' },
      { id: 'saas-30', driveId: '1tdK3pBJ4VP0RvyCGorRiHS-ikJ3glnQ-', title: 'SaaS Voiceover Demo', fileName: 'video_voice (1).mp4', aspect: '16:9', sizeMb: '21 MB' },
      { id: 'saas-31', driveId: '1gvmC0szvupt_fg5NivxOGlu3qLqiRqM5', title: 'VirtualWorld E-Commerce Ad', fileName: 'VirtualWorld_Ecommerce_Ad03.mp4', aspect: '16:9', sizeMb: '28 MB' },
      { id: 'saas-32', driveId: '1xDlPpcWrUAHo3iDM7aJz4CkfJjMHCe30', title: 'ZYMOTIX Bangla Promo', fileName: 'ZYMOTIX_Promo_Bangla_PREVIEW_Nexova.mp4', aspect: '16:9', sizeMb: '23 MB' },
    ],
  },
  {
    id: 'travel-agency',
    shortLabel: 'Travel Agency',
    folderName: 'travel agency work',
    title: 'Travel Agency & Study Abroad',
    subtitle: 'Tour packages, Saint Martin & beach reels, study-abroad campaigns, and property promos.',
    badge: '03 · TRAVEL AGENCY',
    driveFolderId: '1P9PdELGad5m2m6akzDWG34IQz3vTvB4U',
    videos: [
      { id: 'trav-1', driveId: '1gfWwiUONpjgQhx8hA3CL1OB53jyHgbqv', title: 'Aronnok Saint Martin Promo', fileName: 'Aronnok_SaintMartin_Promo_1x1.mp4', aspect: '1:1', sizeMb: '28 MB' },
      { id: 'trav-2', driveId: '1D_zhnYMxoZlT7vPUfRrk4LKu3PqMWD41', title: 'Bereinnya Saint Martin Reel v5', fileName: 'Bereinnya_SaintMartin_Reel_v5.mp4', aspect: '9:16', sizeMb: '26 MB' },
      { id: 'trav-3', driveId: '1nKad-FXGg_nJkMos764Ym5-rBDECSBW2', title: 'Davine Properties 1080x1080', fileName: 'davine-properties-1080x1080-v2.mp4', aspect: '1:1', sizeMb: '49 MB' },
      { id: 'trav-4', driveId: '15t10SrkJYKyLaNYdb7KtuMzIGToij6BL', title: 'Sonadia Beach Camp Reel', fileName: 'sonadia-beach-camp-reel.mp4', aspect: '9:16', sizeMb: '28 MB' },
      { id: 'trav-5', driveId: '1C9GZEL63anJ3M2hq2L1ywPB1_B8LsHTo', title: 'StudyNihon Diploma N5/N4', fileName: 'StudyNihon_Diploma_N5N4.mp4', aspect: '16:9', sizeMb: '41 MB' },
      { id: 'trav-6', driveId: '1Yjq2zNye9piA-Lbcs5kR2XJbKpoZ3hP5', title: 'StudyNihon Diploma Nexova Cut', fileName: 'StudyNihon_Diploma_N5N4_Nexova.mp4', aspect: '16:9', sizeMb: '40 MB' },
      { id: 'trav-7', driveId: '1cPvDbc5RwFNZvm5O8AYauKutaVlkjO9l', title: 'StudyNihon HSC N5/N4 Voice', fileName: 'StudyNihon_HSC_N5N4_with_voice.mp4', aspect: '16:9', sizeMb: '10 MB' },
      { id: 'trav-8', driveId: '1IHuMcGEwed21XgZebrVS0mpQdinsPF5q', title: 'Travel Agency Highlight', fileName: 'ththhththt.mp4', aspect: '16:9', sizeMb: '25 MB' },
    ],
  },
  {
    id: 'product',
    shortLabel: 'Product',
    folderName: 'Product',
    title: 'Product & E-Commerce Ads',
    subtitle: 'Conversion-focused product commercials, unboxing reels, logo intros, and brand promos.',
    badge: '04 · PRODUCT',
    driveFolderId: '1ScGRvXvJ7Vd9hqHIFfBbBoIRpu_k1W5O',
    videos: [
      { id: 'prod-1', driveId: '1Skllm_WkHj3-0Ud3K7dtz0Kmc0hXddNe', title: 'AMIL Store Commercial', fileName: 'AMIL_Store_Final_v2.mp4', aspect: '16:9', sizeMb: '32 MB' },
      { id: 'prod-2', driveId: '1oVfKsLbOY1JTC2T6SlRSXoFZwLlCjRS5', title: 'HairRoot Minoxidil Combo Ad', fileName: 'HairRoot_Minoxidil_Combo_1080x1080.mp4', aspect: '1:1', sizeMb: '29 MB' },
      { id: 'prod-3', driveId: '1uQaErh5kHenTTIDyXAWAMBVIIWZkpMUa', title: 'Khan Motors Promo Reel', fileName: 'KhanMotors_Reel_Final.mp4', aspect: '9:16', sizeMb: '57 MB' },
      { id: 'prod-4', driveId: '1wOqvwQP8xMMxms3i7TA5FAL3_OnkbJlk', title: 'GlowBeauty Product Commercial', fileName: 'glowbeauty-final.mp4', aspect: '16:9', sizeMb: '16 MB' },
      { id: 'prod-5', driveId: '1Tz5CtlHMitqcsnzIKaUYh0F-quU5tsGo', title: 'DPS Number Plate Promo', fileName: 'DPS_NumberPlate_Promo_Clean.mp4', aspect: '16:9', sizeMb: '35 MB' },
      { id: 'prod-6', driveId: '1z8r26viytWa_HjBU3zwVUyt6K7YYLVwX', title: 'DPS Logo Intro Animation', fileName: 'DPS_Logo_Intro.mp4', aspect: '16:9', sizeMb: '1.6 MB' },
      { id: 'prod-7', driveId: '1JV47HwZtAoCfukczeU_-vmSvrAXeZzO6', title: 'MetroMen Campaign Reel', fileName: 'metromen-abbu-reel.mp4', aspect: '9:16', sizeMb: '38 MB' },
      { id: 'prod-8', driveId: '1MH8EOps7Wim5f708PDF14DoHB_By2MG1', title: 'Riopen Product Reel', fileName: 'riopen-reel.mp4', aspect: '9:16', sizeMb: '23 MB' },
      { id: 'prod-9', driveId: '1Cp6jR0Q-hUKHOz1ADx3sA4BAq7w9WkQJ', title: 'YN Agro Brand Promo', fileName: 'yn agro final.mp4', aspect: '16:9', sizeMb: '39 MB' },
      { id: 'prod-10', driveId: '1m8OnFtvoklOo5yAdlPsVy8Q7KoGkNKwO', title: 'Cocopeat Product Showcase', fileName: 'cocopeat.mp4', aspect: '16:9', sizeMb: '33 MB' },
      { id: 'prod-11', driveId: '1nGFSp3nm8YMoFF5ulwPx6uRd5Xb2HuFP', title: 'Khatir Somahar Commercial', fileName: 'khatir somahar.mp4', aspect: '16:9', sizeMb: '64 MB' },
    ],
  },
  {
    id: 'academy',
    shortLabel: 'Academy',
    folderName: 'Academy',
    title: 'Academy, EdTech & Course Promos',
    subtitle: 'High-retention admission campaigns, IT course launches, and educational reels.',
    badge: '05 · ACADEMY',
    driveFolderId: '1MfX7rHKmx_iBWI70nUMw3ClAOOGqRryY',
    videos: [
      { id: 'acad-1', driveId: '1KzKERS13DkN7ObT5vmMIcKKF5De-Nwcj', title: 'GradScholars Campaign Film', fileName: 'gradscholars-video-nexova.mp4', aspect: '16:9', sizeMb: '75 MB' },
      { id: 'acad-2', driveId: '1kAepQql3EHeRtd7h7zVCWh4qdQ7ITpMZ', title: 'Rafi Academy SSC 2027 Promo', fileName: 'Rafi-Academy-SSC-2027-PREVIEW-Nexova.mp4', aspect: '16:9', sizeMb: '188 MB' },
      { id: 'acad-3', driveId: '1Lcz38ZervvcYXHYL84EcWHoxaD2DGU6w', title: 'Dokkho Graphic Design 60s', fileName: 'dokkho-graphic-design-60s-v2.mp4', aspect: '16:9', sizeMb: '14 MB' },
      { id: 'acad-4', driveId: '1KWOmlUilfTFpb-xdlqgzJBD_HHPVH8eR', title: 'SmartFreelancing IT Course Offer', fileName: 'SmartFreelancingIT_Course_Offer_v2.mp4', aspect: '16:9', sizeMb: '18 MB' },
      { id: 'acad-5', driveId: '1gC_VB9LivPaGuamTIb14-YlBzvcb6Wko', title: 'Gyanbitan Promo Reel', fileName: 'gyanbitan-promo-9x16-reel.mp4', aspect: '9:16', sizeMb: '61 MB' },
      { id: 'acad-6', driveId: '17PBKR4-EvsCPoR8niUDJgNMsrnkUfHmC', title: 'Admission Math & IQ Ad', fileName: 'admission-math-iq-1x1-final.mp4', aspect: '1:1', sizeMb: '19 MB' },
      { id: 'acad-7', driveId: '1WRo8CgggUUOYc8t-OUIgnBsgvRcUFO4e', title: 'Cadet Peace Reel', fileName: 'cadet-peace-reel-v5.mp4', aspect: '9:16', sizeMb: '13 MB' },
      { id: 'acad-8', driveId: '1KQwE5M15GDb3J65Yx1WqC15sLoV29RTh', title: 'Education Hacks Reel', fileName: 'education-hacks-v2-reel.mp4', aspect: '9:16', sizeMb: '31 MB' },
      { id: 'acad-9', driveId: '1bRf8ol4nkvb10C1TPUw5iGtM6VACRo5S', title: 'Foundation Grammar Course Promo', fileName: 'foundartion grammmer.mp4', aspect: '16:9', sizeMb: '29 MB' },
      { id: 'acad-10', driveId: '1RisTiWkxb7DA7AsFrN90-9TNTeb2Zxy2', title: 'Daylight Academy Promo', fileName: 'daylight-final.mp4', aspect: '16:9', sizeMb: '12 MB' },
      { id: 'acad-11', driveId: '1256npm2tzeMtn9eLxZ-Li4AnvrtFKJ6Z', title: 'Monowar Academy Promo', fileName: 'monowqr.mp4', aspect: '16:9', sizeMb: '44 MB' },
      { id: 'acad-12', driveId: '1FIApEsTHgva_I8a4x_s8dz9DcHD1TJfN', title: 'Academy Promo Cut', fileName: 'ththhththt.mp4', aspect: '16:9', sizeMb: '25 MB' },
      { id: 'acad-13', driveId: '15DyGlwLYq0D_--DCg0usTLwfbttitO3d', title: 'Course Launch Highlight v3', fileName: 'video_final_v3.mp4', aspect: '16:9', sizeMb: '12 MB' },
    ],
  },
  {
    id: 'beach',
    shortLabel: 'Beach',
    folderName: 'beach',
    title: 'Beach & Resort Reels',
    subtitle: 'Atmospheric beach reels and island destination promos crafted for resorts and camps.',
    badge: '06 · BEACH',
    driveFolderId: '1wMIhMsu6hFxHfo93NMs93BThzU4J_RNn',
    videos: [
      { id: 'beach-1', driveId: '1wdBQQFikOzkrWMMycv18TH7LzrxtVZML', title: 'Bereinnya Saint Martin Reel v5', fileName: 'Bereinnya_SaintMartin_Reel_v5.mp4', aspect: '9:16', sizeMb: '26 MB' },
      { id: 'beach-2', driveId: '1uc4fFBa-mhlDWsH1JBmElgHkMVtW7da9', title: 'Bereinnya Saint Martin Reel', fileName: 'Bereinnya_SaintMartin_Reel.mp4', aspect: '9:16', sizeMb: '24 MB' },
      { id: 'beach-3', driveId: '1nq5dSX0ZyJo_69sGr4Ok0V6KALnZRVPS', title: 'Sonadia Beach Camp Reel', fileName: 'sonadia-beach-camp-reel (1).mp4', aspect: '9:16', sizeMb: '28 MB' },
    ],
  },
  {
    id: 'interior-design',
    shortLabel: 'Interior',
    folderName: 'interior design',
    title: 'Interior Design & Architecture',
    subtitle: 'Luxury spatial promos showcasing architectural aesthetics and modern interiors.',
    badge: '07 · INTERIOR DESIGN',
    driveFolderId: '1-RCn9pNL2prMcmOsB_SdACJIbjyKfIFr',
    videos: [
      { id: 'int-1', driveId: '1uqf-N8m_QZgl1PKjwvainuS9vp4Yr5o8', title: 'Iconic Spaces Promo — Nexova Cut', fileName: 'Iconic_Spaces_Promo_Nexova.mp4', aspect: '16:9', sizeMb: '22 MB' },
      { id: 'int-2', driveId: '1G4nom4p0UjBqUmAdmhgL0CafJuzQXQ6a', title: 'Iconic Spaces Promo v2', fileName: 'Iconic_Spaces_Promo_v2.mp4', aspect: '16:9', sizeMb: '34 MB' },
    ],
  },
  {
    id: 'person',
    shortLabel: 'Personal',
    folderName: 'person',
    title: 'Personal Brand & Corporate',
    subtitle: 'Executive spotlights, tech hubs, and founder-led brand stories.',
    badge: '08 · PERSON & CORPORATE',
    driveFolderId: '1NwuDpX3B-D9biDJY2Qmo0EKOSDweeZg5',
    videos: [
      { id: 'per-1', driveId: '1Dtpoljq0RYyE287oxEt0Aoc4AbalWFmC', title: 'MicroITPark Brand Spotlight', fileName: 'MicroITPark_Nexova.mp4', aspect: '16:9', sizeMb: '26 MB' },
    ],
  },
];
