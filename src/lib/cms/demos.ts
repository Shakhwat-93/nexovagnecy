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
    folderName: 'demo (Featured)',
    title: 'Featured Showreels & Flagship Promos',
    subtitle: 'Studio showreels, commercial launch ads, OTT promos, and multi-industry highlights.',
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
    ],
  },
  {
    id: 'product',
    folderName: 'Product',
    title: 'Product & E-Commerce Ads',
    subtitle: 'Conversion-focused product commercials, unboxing reels, logo intros, and brand promos.',
    badge: '02 · PRODUCT',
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
    folderName: 'Academy',
    title: 'Academy, EdTech & Course Promos',
    subtitle: 'High-retention admission campaigns, IT course launches, and educational reels.',
    badge: '03 · ACADEMY',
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
    folderName: 'beach',
    title: 'Beach, Resort & Travel Reels',
    subtitle: 'Atmospheric travel reels and destination promos crafted for resorts and tour brands.',
    badge: '04 · BEACH & TRAVEL',
    driveFolderId: '1wMIhMsu6hFxHfo93NMs93BThzU4J_RNn',
    videos: [
      { id: 'beach-1', driveId: '1wdBQQFikOzkrWMMycv18TH7LzrxtVZML', title: 'Bereinnya Saint Martin Reel v5', fileName: 'Bereinnya_SaintMartin_Reel_v5.mp4', aspect: '9:16', sizeMb: '26 MB' },
      { id: 'beach-2', driveId: '1uc4fFBa-mhlDWsH1JBmElgHkMVtW7da9', title: 'Bereinnya Saint Martin Reel', fileName: 'Bereinnya_SaintMartin_Reel.mp4', aspect: '9:16', sizeMb: '24 MB' },
      { id: 'beach-3', driveId: '1nq5dSX0ZyJo_69sGr4Ok0V6KALnZRVPS', title: 'Sonadia Beach Camp Reel', fileName: 'sonadia-beach-camp-reel (1).mp4', aspect: '9:16', sizeMb: '28 MB' },
    ],
  },
  {
    id: 'interior-design',
    folderName: 'interior design',
    title: 'Interior Design & Architecture',
    subtitle: 'Luxury spatial promos showcasing architectural aesthetics and modern interiors.',
    badge: '05 · INTERIOR DESIGN',
    driveFolderId: '1-RCn9pNL2prMcmOsB_SdACJIbjyKfIFr',
    videos: [
      { id: 'int-1', driveId: '1uqf-N8m_QZgl1PKjwvainuS9vp4Yr5o8', title: 'Iconic Spaces Promo — Nexova Cut', fileName: 'Iconic_Spaces_Promo_Nexova.mp4', aspect: '16:9', sizeMb: '22 MB' },
      { id: 'int-2', driveId: '1G4nom4p0UjBqUmAdmhgL0CafJuzQXQ6a', title: 'Iconic Spaces Promo v2', fileName: 'Iconic_Spaces_Promo_v2.mp4', aspect: '16:9', sizeMb: '34 MB' },
    ],
  },
  {
    id: 'person',
    folderName: 'person',
    title: 'Personal Brand & Corporate',
    subtitle: 'Executive spotlights, tech hubs, and founder-led brand stories.',
    badge: '06 · PERSON & CORPORATE',
    driveFolderId: '1NwuDpX3B-D9biDJY2Qmo0EKOSDweeZg5',
    videos: [
      { id: 'per-1', driveId: '1Dtpoljq0RYyE287oxEt0Aoc4AbalWFmC', title: 'MicroITPark Brand Spotlight', fileName: 'MicroITPark_Nexova.mp4', aspect: '16:9', sizeMb: '26 MB' },
    ],
  },
];
