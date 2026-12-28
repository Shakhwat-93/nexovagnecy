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
    "id": "saas",
    "shortLabel": "সাস ও সফটওয়্যার",
    "folderName": "SAAS",
    "title": "সাস, ওয়েব অ্যাপ ও সফটওয়্যার প্রোমো",
    "subtitle": "সফটওয়্যার প্ল্যাটফর্ম, ইআরপি, ওয়েব অ্যাপ ও ডিজিটাল সার্ভিসের হাই-কনভার্টিং প্রোমো ভিডিও।",
    "badge": "০১ · সাস ও সফটওয়্যার",
    "driveFolderId": "1oHAwFuFn0pjCJlsGRJouApou7WEw93R5",
    "videos": [
      {
        "id": "saas-1",
        "driveId": "16mI3JrV2Iua56bpdc5JEToO4g3aqkVIu",
        "title": "AR Sahak Promo V6 1080P",
        "fileName": "AR-Sahak-Promo-v6-1080p.mp4",
        "aspect": "16:9",
        "sizeMb": "101 MB"
      },
      {
        "id": "saas-2",
        "driveId": "1xfLnnONgzHl7Y0BYPAGPvalr63enPtcA",
        "title": "Bikivo Promo 1X1 Final",
        "fileName": "bikivo-promo-1x1-final.mp4",
        "aspect": "1:1",
        "sizeMb": "26 MB"
      },
      {
        "id": "saas-3",
        "driveId": "1AQwZRlwBFB3MgV36x75QtG1ZXR-8TyjG",
        "title": "Bikivo Promo Fnal",
        "fileName": "bikivo-promo-fnal.mp4",
        "aspect": "16:9",
        "sizeMb": "26 MB"
      },
      {
        "id": "saas-4",
        "driveId": "1it3v_YLQoXsD9CY6oum8j3bdVUzJdhS3",
        "title": "Bikivo Promo Reel 9X16",
        "fileName": "bikivo-promo-reel-9x16.mp4",
        "aspect": "9:16",
        "sizeMb": "26 MB"
      },
      {
        "id": "saas-5",
        "driveId": "1GeL85OAw94jeiwHScXm_bki7D9Rz8WcJ",
        "title": "Charpata Offer PREVIEW Watermarked",
        "fileName": "Charpata_Offer_PREVIEW_watermarked.mp4",
        "aspect": "16:9",
        "sizeMb": "4.5 MB"
      },
      {
        "id": "saas-6",
        "driveId": "1e4Gcq59eZwm6nJRQdJZ526wh1-TFW7EZ",
        "title": "DesignHobe Square Final",
        "fileName": "DesignHobe_Square_Final.mp4",
        "aspect": "1:1",
        "sizeMb": "28 MB"
      },
      {
        "id": "saas-7",
        "driveId": "1ziVrKN9F4bN7bXSrKZiNmcaqeRlHhd7M",
        "title": "Digital Access Reels Sizel",
        "fileName": "digital access,,,reels sizel.mp4",
        "aspect": "9:16",
        "sizeMb": "38 MB"
      },
      {
        "id": "saas-8",
        "driveId": "1pnPiky5F7FWAp1ZP6VdRQValvNZRNo1A",
        "title": "Dokkho Ad 16X9 Landscape",
        "fileName": "Dokkho_Ad_16x9_landscape.mp4",
        "aspect": "16:9",
        "sizeMb": "7.7 MB"
      },
      {
        "id": "saas-9",
        "driveId": "18mfHNP0aHWQJSwpxbx3Zagcelp6cJ6CH",
        "title": "DropBazarBD Preview Nexova",
        "fileName": "DropBazarBD_Preview_Nexova.mp4",
        "aspect": "16:9",
        "sizeMb": "11 MB"
      },
      {
        "id": "saas-10",
        "driveId": "13vPEqk7O4Ae7-IqYzR2V2g-JN6wnTWVp",
        "title": "DropBazarBD Tutorial Reel",
        "fileName": "DropBazarBD_Tutorial_Reel.mp4",
        "aspect": "9:16",
        "sizeMb": "83 MB"
      },
      {
        "id": "saas-11",
        "driveId": "1JgLPLrTmba7Rmj_9GJwJmyU6rwiWISOG",
        "title": "E Commerce",
        "fileName": "e-commerce.mp4",
        "aspect": "16:9",
        "sizeMb": "37 MB"
      },
      {
        "id": "saas-12",
        "driveId": "1XPZD9vEkzFs7KUWUuUCO1bxRwMZMDSdS",
        "title": "Earnid Promo 9X16 GoogleAds",
        "fileName": "Earnid_Promo_9x16_GoogleAds.mp4",
        "aspect": "9:16",
        "sizeMb": "33 MB"
      },
      {
        "id": "saas-13",
        "driveId": "16k35WnGoA0AsldMKPutrSyTLbwpTSxTN",
        "title": "Earnid Promo 9X16 With Hook",
        "fileName": "Earnid_Promo_9x16_with_Hook.mp4",
        "aspect": "9:16",
        "sizeMb": "35 MB"
      },
      {
        "id": "saas-14",
        "driveId": "1a0-OsbnVIEwhJSOm1Tf3GSbmdTDlmNAR",
        "title": "EduXpart Reel 1080x1920 NoSubtitle",
        "fileName": "EduXpart_Reel_1080x1920_NoSubtitle.mp4",
        "aspect": "9:16",
        "sizeMb": "19 MB"
      },
      {
        "id": "saas-15",
        "driveId": "1p6_VaR3-CnSEHs_rgisapzDJGR7xC-mz",
        "title": "FIA Bazar Ad Final",
        "fileName": "FIA_Bazar_Ad_final.mp4",
        "aspect": "16:9",
        "sizeMb": "52 MB"
      },
      {
        "id": "saas-16",
        "driveId": "1PfKw2prc0RrE3hYFegUv4hRY1tLqptjn",
        "title": "FNM EMART Coming Soon 20s V3",
        "fileName": "FNM-eMART-Coming-Soon-20s-v3.mp4",
        "aspect": "16:9",
        "sizeMb": "19 MB"
      },
      {
        "id": "saas-17",
        "driveId": "1_iFofHW0MYh793Rdo6S4yRm5-V7rZemA",
        "title": "Follower Service",
        "fileName": "follower service.mp4",
        "aspect": "16:9",
        "sizeMb": "38 MB"
      },
      {
        "id": "saas-18",
        "driveId": "1LrrAykUJtnP4NuSUeFrpY0wxKFU4HNoB",
        "title": "Ghore Bose Survey Sq",
        "fileName": "ghore_bose_survey_sq.mp4",
        "aspect": "1:1",
        "sizeMb": "32 MB"
      },
      {
        "id": "saas-19",
        "driveId": "1FxVxV5tOClePDDU_iNFDqksG37CF-hUs",
        "title": "Gradscholars Video Nexova V2",
        "fileName": "gradscholars-video-nexova-v2.mp4",
        "aspect": "16:9",
        "sizeMb": "85 MB"
      },
      {
        "id": "saas-20",
        "driveId": "1xVnobWD8g10yuQphIb8MIoWaB3G8Ccpy",
        "title": "Gradscholars Video Nexova",
        "fileName": "gradscholars-video-nexova.mp4",
        "aspect": "16:9",
        "sizeMb": "75 MB"
      },
      {
        "id": "saas-21",
        "driveId": "1ky1W_27es1RSpDvEIXXtGlG85Lsr8u6P",
        "title": "HealthLit BD Final",
        "fileName": "HealthLit_BD_Final.mp4",
        "aspect": "16:9",
        "sizeMb": "24 MB"
      },
      {
        "id": "saas-22",
        "driveId": "1GAvdkiqyxxzTT7I8pA13Q59MFqJO5-m6",
        "title": "HealthLit BD Nexova Small",
        "fileName": "HealthLit_BD_nexova_small.mp4",
        "aspect": "16:9",
        "sizeMb": "24 MB"
      },
      {
        "id": "saas-23",
        "driveId": "1_5iHZ7ExwDywvkZ3B1YKShiii9tc4Ebp",
        "title": "MediCloud Reel Nexova 720P",
        "fileName": "MediCloud_Reel_Nexova_720p.mp4",
        "aspect": "9:16",
        "sizeMb": "14 MB"
      },
      {
        "id": "saas-24",
        "driveId": "1aIAvoLeLaKlpYQuRQ-eDFfFBZCBtCQj9",
        "title": "Moumasi Web Ad Light Final Whatsapp",
        "fileName": "moumasi-web-ad-light-final-whatsapp.mp4",
        "aspect": "16:9",
        "sizeMb": "22 MB"
      },
      {
        "id": "saas-25",
        "driveId": "1g1R6PmafF-I39z65QWstsr00igETx5Nd",
        "title": "Moumasi Web Ad1 Profile Final HD 2160x2700",
        "fileName": "Moumasi_Web_Ad1_Profile_Final_HD_2160x2700.mp4",
        "aspect": "16:9",
        "sizeMb": "193 MB"
      },
      {
        "id": "saas-26",
        "driveId": "1vir_7EO8Tjw5sLxqWeeCvXtESiBMwh_T",
        "title": "Nexova ERP Pr11111omo Video",
        "fileName": "Nexova ERP - Pr11111omo Video.mp4",
        "aspect": "16:9",
        "sizeMb": "63 MB"
      },
      {
        "id": "saas-27",
        "driveId": "1Y9qa4whSco15EyglNKw_Wg-MrjMRTt_T",
        "title": "Nexova Offer 999 4x5",
        "fileName": "Nexova-Offer-999-4x5.mp4",
        "aspect": "16:9",
        "sizeMb": "21 MB"
      },
      {
        "id": "saas-28",
        "driveId": "1aR0_TjB1-txKFmhcs_zGiXuiMn4bDH-p",
        "title": "Nexova Ad 1X1",
        "fileName": "Nexova_Ad_1x1.mp4",
        "aspect": "1:1",
        "sizeMb": "18 MB"
      },
      {
        "id": "saas-29",
        "driveId": "1ohSqoBVOcf3lX6q3r-DPg-zwxjk0DK79",
        "title": "Nexova Showreel 1X1",
        "fileName": "Nexova_Showreel_1x1.mp4",
        "aspect": "9:16",
        "sizeMb": "35 MB"
      },
      {
        "id": "saas-30",
        "driveId": "1MvWQY54POZLQynMv_0pW-g0KxWApeZv9",
        "title": "Nexova Showreel 1X1 2",
        "fileName": "Nexova_Showreel_1x1_2.mp4",
        "aspect": "9:16",
        "sizeMb": "36 MB"
      },
      {
        "id": "saas-31",
        "driveId": "1TH90pKTxBkXsAOPkkGwYVgkpFofMW4bF",
        "title": "Niswas No Watermark",
        "fileName": "niswas no watermark.mp4",
        "aspect": "16:9",
        "sizeMb": "43 MB"
      },
      {
        "id": "saas-32",
        "driveId": "1S7tfKDppPVDFGUUXMSlL5kdCimINK0aa",
        "title": "OfficeMate DMS Promo",
        "fileName": "OfficeMate_DMS_Promo.mp4",
        "aspect": "16:9",
        "sizeMb": "9.7 MB"
      },
      {
        "id": "saas-33",
        "driveId": "1Sj4jarPW4iThEoRzBFp8xkNkfv36765H",
        "title": "OfficeMate DMS Promo V3",
        "fileName": "OfficeMate_DMS_Promo_v3.mp4",
        "aspect": "16:9",
        "sizeMb": "9.5 MB"
      },
      {
        "id": "saas-34",
        "driveId": "1sh8occVL1hrO-pj6rM9w84bqyHEubTd5",
        "title": "PosaarFlix OTT Promo",
        "fileName": "PosaarFlix_OTT_Promo.mp4",
        "aspect": "16:9",
        "sizeMb": "28 MB"
      },
      {
        "id": "saas-35",
        "driveId": "1NCaN7zvB1IMFrozXuW7W1rNXoRBXL6Xx",
        "title": "Posaarflix Promo 9X16 V3 Nexova",
        "fileName": "Posaarflix_Promo_9x16_v3_Nexova.mp4",
        "aspect": "9:16",
        "sizeMb": "18 MB"
      },
      {
        "id": "saas-36",
        "driveId": "1W1vGenI64w_6X-XC2nb-Hoxeo4tzgIMQ",
        "title": "Posaarflix Promo 9X16 V5",
        "fileName": "Posaarflix_Promo_9x16_v5.mp4",
        "aspect": "9:16",
        "sizeMb": "21 MB"
      },
      {
        "id": "saas-37",
        "driveId": "1ik5vraPJGbBRk2RIFA2Jxa5wqNc9Zh-Q",
        "title": "Rangu Promo Reels 9X16",
        "fileName": "rangu-promo-reels-9x16.mp4",
        "aspect": "9:16",
        "sizeMb": "34 MB"
      },
      {
        "id": "saas-38",
        "driveId": "1Ghoj16-xssI3_HB6a04W5UCBEOtB8Xpc",
        "title": "SMM Dynamic Promo V2",
        "fileName": "SMM_Dynamic_Promo_v2.mp4",
        "aspect": "16:9",
        "sizeMb": "82 MB"
      },
      {
        "id": "saas-39",
        "driveId": "1BRs_-eLsczVPrCzk5Ru7u0LjFCGs-N-T",
        "title": "SMMFastServer Promo",
        "fileName": "SMMFastServer_Promo.mp4",
        "aspect": "16:9",
        "sizeMb": "17 MB"
      },
      {
        "id": "saas-40",
        "driveId": "1N0gIYHoBkNmxUytl8oVvKhnubuIW30H-",
        "title": "SpiroHost Promo 1080P",
        "fileName": "SpiroHost_Promo_1080p.mp4",
        "aspect": "16:9",
        "sizeMb": "43 MB"
      },
      {
        "id": "saas-41",
        "driveId": "1_Upm71KFiwaFcfA4lEz9-NVPNIReCN-q",
        "title": "Stredandd",
        "fileName": "stredandd.mp4",
        "aspect": "16:9",
        "sizeMb": "37 MB"
      },
      {
        "id": "saas-42",
        "driveId": "1jcKuQrX_NsNMOzBHVsgfAmsPI6r05kyL",
        "title": "TimeSmart Banking Diploma Reel NoWatermark",
        "fileName": "TimeSmart_Banking_Diploma_Reel_NoWatermark.mp4",
        "aspect": "9:16",
        "sizeMb": "45 MB"
      },
      {
        "id": "saas-43",
        "driveId": "1q6dp1sky2yQzw9y_9NG8E1ZVE0Bdq1-x",
        "title": "Trading",
        "fileName": "trading.mp4",
        "aspect": "16:9",
        "sizeMb": "25 MB"
      },
      {
        "id": "saas-44",
        "driveId": "1JY6UxaeFzlHHq_fEOssUKCYtamUFOFhO",
        "title": "Trading",
        "fileName": "trading.mp4",
        "aspect": "16:9",
        "sizeMb": "22 MB"
      },
      {
        "id": "saas-45",
        "driveId": "1s4RGqi2_i7yPtO61aFdRLT9YmD9pLA3O",
        "title": "TradingSchool 1X1 Nexova",
        "fileName": "TradingSchool_1x1_Nexova.mp4",
        "aspect": "1:1",
        "sizeMb": "19 MB"
      },
      {
        "id": "saas-46",
        "driveId": "1XXrnuZydCON-PHZzRX5NOT1x1Z-aaGBJ",
        "title": "Video",
        "fileName": "video (22).mp4",
        "aspect": "16:9",
        "sizeMb": "53 MB"
      },
      {
        "id": "saas-47",
        "driveId": "1WkVsdDRD2tRn5ktLEf_IzCM_P0FDFQ3f",
        "title": "Video",
        "fileName": "video (3).mp4",
        "aspect": "16:9",
        "sizeMb": "22 MB"
      },
      {
        "id": "saas-48",
        "driveId": "1N3tzn6S2oy-Fexx0PV3F2WnLy55DTxTA",
        "title": "Video Project 10",
        "fileName": "Video Project 10.mp4",
        "aspect": "16:9",
        "sizeMb": "47 MB"
      },
      {
        "id": "saas-49",
        "driveId": "1AbMPZpO5Zwzqv--2S3ZDbRe7yI9ucaZK",
        "title": "Video V2epss Watermark",
        "fileName": "video-v2epss-watermark.mp4",
        "aspect": "16:9",
        "sizeMb": "41 MB"
      },
      {
        "id": "saas-50",
        "driveId": "1tdK3pBJ4VP0RvyCGorRiHS-ikJ3glnQ-",
        "title": "Video Voice",
        "fileName": "video_voice (1).mp4",
        "aspect": "16:9",
        "sizeMb": "21 MB"
      },
      {
        "id": "saas-51",
        "driveId": "1gvmC0szvupt_fg5NivxOGlu3qLqiRqM5",
        "title": "VirtualWorld Ecommerce Ad03",
        "fileName": "VirtualWorld_Ecommerce_Ad03.mp4",
        "aspect": "16:9",
        "sizeMb": "28 MB"
      },
      {
        "id": "saas-52",
        "driveId": "12fYnSWDAL-VgfKAPysiI-Mnxh10mjRBK",
        "title": "Webffxx",
        "fileName": "webffxx.mp4",
        "aspect": "16:9",
        "sizeMb": "41 MB"
      },
      {
        "id": "saas-53",
        "driveId": "1_SdbvClqUbHAFnx5oHH8wFYU109jVHzC",
        "title": "Website Service",
        "fileName": "website service.mp4",
        "aspect": "16:9",
        "sizeMb": "40 MB"
      },
      {
        "id": "saas-54",
        "driveId": "1Tw0FxPBQ0Ui80KNXbLCqPwOdAkhUjXq3",
        "title": "Website Servicee",
        "fileName": "website servicee.mp4",
        "aspect": "16:9",
        "sizeMb": "44 MB"
      },
      {
        "id": "saas-55",
        "driveId": "1anBS8hmsdIBvocYGG3sPfmAsd_znRon6",
        "title": "Webxbd",
        "fileName": "webxbd.mp4",
        "aspect": "16:9",
        "sizeMb": "63 MB"
      },
      {
        "id": "saas-56",
        "driveId": "1xDlPpcWrUAHo3iDM7aJz4CkfJjMHCe30",
        "title": "ZYMOTIX Promo Bangla PREVIEW Nexova",
        "fileName": "ZYMOTIX_Promo_Bangla_PREVIEW_Nexova.mp4",
        "aspect": "16:9",
        "sizeMb": "23 MB"
      }
    ]
  },
  {
    "id": "product",
    "shortLabel": "প্রোডাক্ট অ্যাড",
    "folderName": "Product",
    "title": "প্রোডাক্ট ও ই-কমার্স কমার্শিয়াল",
    "subtitle": "সেলস-ফোকাসড প্রোডাক্ট বিজ্ঞাপন, রিলস, আনবক্সিং ও ই-কমার্স ব্র্যান্ড প্রোমো।",
    "badge": "০২ · প্রোডাক্ট অ্যাড",
    "driveFolderId": "1ScGRvXvJ7Vd9hqHIFfBbBoIRpu_k1W5O",
    "videos": [
      {
        "id": "product-1",
        "driveId": "1pUHzjPjsTgf2bk46FtfL0rXTwMqIIX39",
        "title": "3D Bag Ad Final V2",
        "fileName": "3D Bag Ad Final v2.mp4",
        "aspect": "16:9",
        "sizeMb": "23 MB"
      },
      {
        "id": "product-2",
        "driveId": "1Skllm_WkHj3-0Ud3K7dtz0Kmc0hXddNe",
        "title": "AMIL Store Final V2",
        "fileName": "AMIL_Store_Final_v2.mp4",
        "aspect": "16:9",
        "sizeMb": "32 MB"
      },
      {
        "id": "product-3",
        "driveId": "1_x8FKpJo4Aut76doxsmxZu7FfvSF-Nnp",
        "title": "Anaya Gawa Ghee Reel Final V3",
        "fileName": "anaya_gawa_ghee_reel_final_v3.mp4",
        "aspect": "9:16",
        "sizeMb": "68 MB"
      },
      {
        "id": "product-4",
        "driveId": "1-C5Zv_mOsQjmtcEM1fE8_xySug2Yl3GF",
        "title": "Aroviax Fragrance 1X1 V3",
        "fileName": "aroviax-fragrance-1x1-v3.mp4",
        "aspect": "1:1",
        "sizeMb": "19 MB"
      },
      {
        "id": "product-5",
        "driveId": "1hCUKwAwoGqmVH_wMce_7Hx-cvcP2HCu_",
        "title": "Bag Finall",
        "fileName": "bag finall.mp4",
        "aspect": "16:9",
        "sizeMb": "97 MB"
      },
      {
        "id": "product-6",
        "driveId": "1f4AmgQXviVR43TLD8pCEBMUAKin7xoh2",
        "title": "Biswas",
        "fileName": "biswas.mp4",
        "aspect": "16:9",
        "sizeMb": "44 MB"
      },
      {
        "id": "product-7",
        "driveId": "1qEJb-Mx3A1FAIzajxJW_kxA-O_rfljKI",
        "title": "Canvas Shokherbazar Watermark",
        "fileName": "canvas-shokherbazar-watermark.mp4",
        "aspect": "16:9",
        "sizeMb": "13 MB"
      },
      {
        "id": "product-8",
        "driveId": "1m8OnFtvoklOo5yAdlPsVy8Q7KoGkNKwO",
        "title": "Cocopeat",
        "fileName": "cocopeat.mp4",
        "aspect": "16:9",
        "sizeMb": "33 MB"
      },
      {
        "id": "product-9",
        "driveId": "1z8r26viytWa_HjBU3zwVUyt6K7YYLVwX",
        "title": "DPS Logo Intro",
        "fileName": "DPS_Logo_Intro.mp4",
        "aspect": "16:9",
        "sizeMb": "1.6 MB"
      },
      {
        "id": "product-10",
        "driveId": "1Tz5CtlHMitqcsnzIKaUYh0F-quU5tsGo",
        "title": "DPS NumberPlate Promo Clean",
        "fileName": "DPS_NumberPlate_Promo_Clean.mp4",
        "aspect": "16:9",
        "sizeMb": "35 MB"
      },
      {
        "id": "product-11",
        "driveId": "1aNUdxfd9bZtpzGp4B9JqQYPM_sQqMmD5",
        "title": "Dresss",
        "fileName": "dresss.mp4",
        "aspect": "16:9",
        "sizeMb": "61 MB"
      },
      {
        "id": "product-12",
        "driveId": "1oB8_x92T6ha6AWyrEzwSGZsgYty16bN1",
        "title": "E Taati Promo 9X16",
        "fileName": "E-Taati_Promo_9x16.mp4",
        "aspect": "9:16",
        "sizeMb": "94 MB"
      },
      {
        "id": "product-13",
        "driveId": "1KihUqMpbONFa22bpat0TVMw-zMomiJJh",
        "title": "Elani Auto Smiley Bulb FB 4x5 V3",
        "fileName": "Elani-Auto-Smiley-Bulb-FB-4x5-v3.mp4",
        "aspect": "16:9",
        "sizeMb": "32 MB"
      },
      {
        "id": "product-14",
        "driveId": "1ncEvjRgnw4kzKjeRWCLbxwYaw4mbk3Qk",
        "title": "Finalk Sneaker",
        "fileName": "finalk sneaker.mp4",
        "aspect": "16:9",
        "sizeMb": "149 MB"
      },
      {
        "id": "product-15",
        "driveId": "1wOqvwQP8xMMxms3i7TA5FAL3_OnkbJlk",
        "title": "Glowbeauty Final",
        "fileName": "glowbeauty-final.mp4",
        "aspect": "16:9",
        "sizeMb": "16 MB"
      },
      {
        "id": "product-16",
        "driveId": "1oVfKsLbOY1JTC2T6SlRSXoFZwLlCjRS5",
        "title": "HairRoot Minoxidil Combo 1080x1080",
        "fileName": "HairRoot_Minoxidil_Combo_1080x1080.mp4",
        "aspect": "1:1",
        "sizeMb": "29 MB"
      },
      {
        "id": "product-17",
        "driveId": "1KefJMvY22zRlfjX-mosnDMfYK4QhgJq2",
        "title": "Hoodie Souqluxe Final",
        "fileName": "hoodie-souqluxe-final.mp4",
        "aspect": "16:9",
        "sizeMb": "55 MB"
      },
      {
        "id": "product-18",
        "driveId": "1xKxqWmsNsPmHN4CYmNMBYlG_CmcFyjEh",
        "title": "Inaya Mart Juicer",
        "fileName": "inaya-mart-juicer.mp4",
        "aspect": "16:9",
        "sizeMb": "47 MB"
      },
      {
        "id": "product-19",
        "driveId": "18nVfHPzY68LC_3MqGMQIUE0mxGiIGXif",
        "title": "Jersey Sportsxbd Final",
        "fileName": "jersey-sportsxbd-final.mp4",
        "aspect": "16:9",
        "sizeMb": "46 MB"
      },
      {
        "id": "product-20",
        "driveId": "1uQaErh5kHenTTIDyXAWAMBVIIWZkpMUa",
        "title": "KhanMotors Reel Final",
        "fileName": "KhanMotors_Reel_Final.mp4",
        "aspect": "9:16",
        "sizeMb": "57 MB"
      },
      {
        "id": "product-21",
        "driveId": "1nGFSp3nm8YMoFF5ulwPx6uRd5Xb2HuFP",
        "title": "Khatir Somahar",
        "fileName": "khatir somahar.mp4",
        "aspect": "16:9",
        "sizeMb": "64 MB"
      },
      {
        "id": "product-22",
        "driveId": "18GdK64m0TzJmgwG6wZzroiZD_J_ATsh_",
        "title": "LumixMart Sensor LED Square",
        "fileName": "LumixMart-Sensor-LED-Square (1).mp4",
        "aspect": "1:1",
        "sizeMb": "46 MB"
      },
      {
        "id": "product-23",
        "driveId": "1GnZ5kyjzEiPP6PTdrDSIcXXvEx2xPO4D",
        "title": "Matress",
        "fileName": "matress.mp4",
        "aspect": "16:9",
        "sizeMb": "75 MB"
      },
      {
        "id": "product-24",
        "driveId": "1JV47HwZtAoCfukczeU_-vmSvrAXeZzO6",
        "title": "Metromen Abbu Reel",
        "fileName": "metromen-abbu-reel.mp4",
        "aspect": "9:16",
        "sizeMb": "38 MB"
      },
      {
        "id": "product-25",
        "driveId": "1AGU9fiNcHNQnrpUCYSgWwNCN6D69tE2r",
        "title": "Neamat Reel Final",
        "fileName": "neamat-reel-final.mp4",
        "aspect": "9:16",
        "sizeMb": "31 MB"
      },
      {
        "id": "product-26",
        "driveId": "1zqnxkzuUfqE66l_h_yijHVsQ6usV4dGa",
        "title": "Nectar Beard Ad 1X1",
        "fileName": "nectar-beard-ad-1x1.mp4",
        "aspect": "1:1",
        "sizeMb": "22 MB"
      },
      {
        "id": "product-27",
        "driveId": "1SHGDof1cuH-5X6P5iN89iqlNSfeNn_Vy",
        "title": "Nongor Video",
        "fileName": "nongor-video (1).mp4",
        "aspect": "16:9",
        "sizeMb": "19 MB"
      },
      {
        "id": "product-28",
        "driveId": "1oVA108_5bJjYlQ21eHd_swc2jM5Ja61L",
        "title": "Noor Craft Art Reel",
        "fileName": "noor-craft-art-reel.mp4",
        "aspect": "9:16",
        "sizeMb": "55 MB"
      },
      {
        "id": "product-29",
        "driveId": "1eGfHa0FHta29FmEu_DWZXoJBfYE7BS_u",
        "title": "Olive Shop Dab Ad",
        "fileName": "Olive Shop Dab Ad.mp4",
        "aspect": "16:9",
        "sizeMb": "21 MB"
      },
      {
        "id": "product-30",
        "driveId": "1NOl1D0VWAd_q5sPnA3oy0Du_is_e4-yG",
        "title": "Primeseeds Strawberry Reel Final Watermark",
        "fileName": "primeseeds-strawberry-reel-final-watermark.mp4",
        "aspect": "9:16",
        "sizeMb": "42 MB"
      },
      {
        "id": "product-31",
        "driveId": "1WTsAzAcS3opBsXhOITU_tXUFZNlXMkyA",
        "title": "Product",
        "fileName": "product.mp4",
        "aspect": "16:9",
        "sizeMb": "26 MB"
      },
      {
        "id": "product-32",
        "driveId": "1MH8EOps7Wim5f708PDF14DoHB_By2MG1",
        "title": "Riopen Reel",
        "fileName": "riopen-reel.mp4",
        "aspect": "9:16",
        "sizeMb": "23 MB"
      },
      {
        "id": "product-33",
        "driveId": "16eCv7VZnXjGlYR6dZE9-IatPOX-gJYMp",
        "title": "Rodent Repellent Bushra Online Mart",
        "fileName": "Rodent Repellent - Bushra Online Mart (1).mp4",
        "aspect": "16:9",
        "sizeMb": "31 MB"
      },
      {
        "id": "product-34",
        "driveId": "14wTsSxwJALKuWCCR2yNpper3G4CBJwFt",
        "title": "Rodent Repellent Bushra Online Mart Ad 2",
        "fileName": "Rodent Repellent - Bushra Online Mart Ad 2.mp4",
        "aspect": "16:9",
        "sizeMb": "31 MB"
      },
      {
        "id": "product-35",
        "driveId": "1I6FujQa4QRFmVxYQcL5g9a3mY5m6EgLX",
        "title": "Rodent Repellent Bushra Online Mart V2",
        "fileName": "Rodent Repellent - Bushra Online Mart v2.mp4",
        "aspect": "16:9",
        "sizeMb": "45 MB"
      },
      {
        "id": "product-36",
        "driveId": "1_H8FqhLEPy3z68TuwROMmo60Js7CGnVc",
        "title": "RP Food Combo Final V2",
        "fileName": "RP Food Combo final v2.mp4",
        "aspect": "16:9",
        "sizeMb": "49 MB"
      },
      {
        "id": "product-37",
        "driveId": "1TLhnb26frLWCfLqUNa3n7FrYFQgt_pnX",
        "title": "SKK Leather Ad Nexova",
        "fileName": "SKK-Leather-Ad-nexova.mp4",
        "aspect": "16:9",
        "sizeMb": "22 MB"
      },
      {
        "id": "product-38",
        "driveId": "1jez-NAhQwdldC4CprB_EkujJRcX3Pks1",
        "title": "Smart Fitness BD Video",
        "fileName": "Smart-Fitness-BD-video.mp4",
        "aspect": "16:9",
        "sizeMb": "31 MB"
      },
      {
        "id": "product-39",
        "driveId": "1HVb6KQrNLVQFmyatEyylrCKmdq42k4E8",
        "title": "Sneakers",
        "fileName": "sneakers.mp4",
        "aspect": "16:9",
        "sizeMb": "75 MB"
      },
      {
        "id": "product-40",
        "driveId": "1_DDTgjSF5NCiBy_Aogl8gp9k744mOK0a",
        "title": "Soxie Video Watermark",
        "fileName": "soxie-video-watermark (1).mp4",
        "aspect": "16:9",
        "sizeMb": "41 MB"
      },
      {
        "id": "product-41",
        "driveId": "13cy9zJjpXEH1uFXtnaPlwYv8RCdrgLMM",
        "title": "Sportswear Sportsxbd Final",
        "fileName": "sportswear-sportsxbd-final.mp4",
        "aspect": "16:9",
        "sizeMb": "48 MB"
      },
      {
        "id": "product-42",
        "driveId": "1SirT9DcAEYlWNHumMc0UKl_HB_kVDWmU",
        "title": "Ss Trading Ac Promo With Voice Watermark",
        "fileName": "ss-trading-ac-promo-with-voice-watermark.mp4",
        "aspect": "16:9",
        "sizeMb": "25 MB"
      },
      {
        "id": "product-43",
        "driveId": "1rdWO4Oic2uE6HLY2gEGyO46J8lUfa982",
        "title": "SS Trading AC Promo V4",
        "fileName": "SS_Trading_AC_Promo_v4.mp4",
        "aspect": "16:9",
        "sizeMb": "57 MB"
      },
      {
        "id": "product-44",
        "driveId": "13HhaEBJ6QJPMsc2_XPJIhpv5Ybrp6ilQ",
        "title": "StarResearch Hybrid Generator Premium",
        "fileName": "StarResearch_Hybrid_Generator_Premium.mp4",
        "aspect": "16:9",
        "sizeMb": "57 MB"
      },
      {
        "id": "product-45",
        "driveId": "157oGpcSJhzqxnvUKDl25p5P1SKyUSRK2",
        "title": "UFeel FaceCareBD Reel V2",
        "fileName": "UFeel_FaceCareBD_Reel_v2 (1).mp4",
        "aspect": "9:16",
        "sizeMb": "25 MB"
      },
      {
        "id": "product-46",
        "driveId": "12GTfqsvkDEhQa69WTteCXWS_sw0TRCz6",
        "title": "Video",
        "fileName": "video (1).mp4",
        "aspect": "16:9",
        "sizeMb": "78 MB"
      },
      {
        "id": "product-47",
        "driveId": "1Ym7MLSL0Qalorc9FKXxZDHSCVsw1ZreY",
        "title": "Video",
        "fileName": "video (13).mp4",
        "aspect": "16:9",
        "sizeMb": "50 MB"
      },
      {
        "id": "product-48",
        "driveId": "1f8Xzt7Z1ON4V3Vb0r7e0oV5Ad70ffwjr",
        "title": "Video V4 No Watermark",
        "fileName": "video-v4-no-watermark.mp4",
        "aspect": "16:9",
        "sizeMb": "51 MB"
      },
      {
        "id": "product-49",
        "driveId": "1flFAq-sODIc-WKz2tPdqN8riq4ZugweI",
        "title": "Video Music",
        "fileName": "video_music.mp4",
        "aspect": "16:9",
        "sizeMb": "29 MB"
      },
      {
        "id": "product-50",
        "driveId": "1bHoPE_G2FuKmeWewAjP4IEDMVxDI9P8k",
        "title": "Videobbdbdbdbs Final",
        "fileName": "videobbdbdbdbs-final.mp4",
        "aspect": "16:9",
        "sizeMb": "40 MB"
      },
      {
        "id": "product-51",
        "driveId": "1yw8TnIgxNvsrxrElGz4gKgeaWyEl-4Nv",
        "title": "Videprefumeo New Final",
        "fileName": "videprefumeo-new-final.mp4",
        "aspect": "16:9",
        "sizeMb": "43 MB"
      },
      {
        "id": "product-52",
        "driveId": "1BNora_JEJutzEpM0c8weeSNqr_TBrHLw",
        "title": "Water Dispenser 4 (Final)",
        "fileName": "Water Dispenser 4 (Final).mp4",
        "aspect": "16:9",
        "sizeMb": "28 MB"
      },
      {
        "id": "product-53",
        "driveId": "18bVV0AZPYx387yQQy5gPtsKEMSMHaA73",
        "title": "Winter Ketttlee",
        "fileName": "winter ketttlee.mp4",
        "aspect": "16:9",
        "sizeMb": "55 MB"
      },
      {
        "id": "product-54",
        "driveId": "1Cp6jR0Q-hUKHOz1ADx3sA4BAq7w9WkQJ",
        "title": "Yn Agro Final",
        "fileName": "yn agro final.mp4",
        "aspect": "16:9",
        "sizeMb": "39 MB"
      },
      {
        "id": "product-55",
        "driveId": "1W6zTV9VUD9yxkHGzUNfkJpDwg7Jt6o_6",
        "title": "Zakir Bhaiya",
        "fileName": "zakir bhaiya.mp4",
        "aspect": "16:9",
        "sizeMb": "102 MB"
      }
    ]
  },
  {
    "id": "academy",
    "shortLabel": "একাডেমি ও কোর্স",
    "folderName": "Academy",
    "title": "একাডেমি, এডটেক ও কোর্স প্রোমো",
    "subtitle": "অ্যাডমিশন ক্যাম্পেইন, আইটি কোর্স লঞ্চ এবং হাই-রিটেনশন এডুকেশনাল রিলস।",
    "badge": "০৩ · একাডেমি ও কোর্স",
    "driveFolderId": "1MfX7rHKmx_iBWI70nUMw3ClAOOGqRryY",
    "videos": [
      {
        "id": "academy-1",
        "driveId": "1rBaYPHylSh7yHPFxTDJydn0c1zK5L_Rb",
        "title": "Admission Bus Bd 1X1",
        "fileName": "admission-bus-bd-1x1.mp4",
        "aspect": "1:1",
        "sizeMb": "12 MB"
      },
      {
        "id": "academy-2",
        "driveId": "17PBKR4-EvsCPoR8niUDJgNMsrnkUfHmC",
        "title": "Admission Math Iq 1X1 Final",
        "fileName": "admission-math-iq-1x1-final.mp4",
        "aspect": "1:1",
        "sizeMb": "19 MB"
      },
      {
        "id": "academy-3",
        "driveId": "1XHawflDL5lSO822wh7bPfXrlA_E324Zw",
        "title": "Bonhdon",
        "fileName": "bonhdon.mp4",
        "aspect": "16:9",
        "sizeMb": "53 MB"
      },
      {
        "id": "academy-4",
        "driveId": "16MMxwL5A8Np2TpYOxNIZCPy0lgvmHvoI",
        "title": "Cadet Peace Reel Nexova",
        "fileName": "cadet-peace-reel-nexova.mp4",
        "aspect": "9:16",
        "sizeMb": "12 MB"
      },
      {
        "id": "academy-5",
        "driveId": "1ylDaqvknarprO7rmE75lVxhGekZk5Ft6",
        "title": "Cadet Peace Reel Niqab Nexova",
        "fileName": "cadet-peace-reel-niqab-nexova.mp4",
        "aspect": "9:16",
        "sizeMb": "12 MB"
      },
      {
        "id": "academy-6",
        "driveId": "1vVrmNSQHbfQZ7lH5PuR2HvV86nXV7eif",
        "title": "Cadet Peace Reel V5 Nexova",
        "fileName": "cadet-peace-reel-v5-nexova (1).mp4",
        "aspect": "9:16",
        "sizeMb": "13 MB"
      },
      {
        "id": "academy-7",
        "driveId": "1s6_xP5btbL2EDRnfwZrb76VX-zecMnT9",
        "title": "Cadet Peace Reel V5 Nexova",
        "fileName": "cadet-peace-reel-v5-nexova.mp4",
        "aspect": "9:16",
        "sizeMb": "13 MB"
      },
      {
        "id": "academy-8",
        "driveId": "1WRo8CgggUUOYc8t-OUIgnBsgvRcUFO4e",
        "title": "Cadet Peace Reel V5",
        "fileName": "cadet-peace-reel-v5.mp4",
        "aspect": "9:16",
        "sizeMb": "13 MB"
      },
      {
        "id": "academy-9",
        "driveId": "1RisTiWkxb7DA7AsFrN90-9TNTeb2Zxy2",
        "title": "Daylight Final",
        "fileName": "daylight-final.mp4",
        "aspect": "16:9",
        "sizeMb": "12 MB"
      },
      {
        "id": "academy-10",
        "driveId": "1pTZfF5pAtj3M9pMZRRXTjvVkZ1mlqoJA",
        "title": "Daylight Nexova V3",
        "fileName": "daylight-nexova-v3.mp4",
        "aspect": "16:9",
        "sizeMb": "12 MB"
      },
      {
        "id": "academy-11",
        "driveId": "1EXTLGyxKEJRYgOQ1zY9VRBOZxZGyzdGy",
        "title": "Dhruba Final",
        "fileName": "dhruba final.mp4",
        "aspect": "16:9",
        "sizeMb": "74 MB"
      },
      {
        "id": "academy-12",
        "driveId": "1eUlJk-xkk0HTdAD-zqJYzQSmGfTuxfvq",
        "title": "Dhruba Pathshala Facebook Ad 4x5",
        "fileName": "Dhruba Pathshala Facebook Ad 4x5.mp4",
        "aspect": "16:9",
        "sizeMb": "38 MB"
      },
      {
        "id": "academy-13",
        "driveId": "1AnejyhKpdWrhn0lAMn7GqET8pWsHdLEc",
        "title": "Digital Boost Bangladesh Ad",
        "fileName": "digital-boost-bangladesh-ad (2).mp4",
        "aspect": "16:9",
        "sizeMb": "27 MB"
      },
      {
        "id": "academy-14",
        "driveId": "1Lcz38ZervvcYXHYL84EcWHoxaD2DGU6w",
        "title": "Dokkho Graphic Design 60s V2",
        "fileName": "dokkho-graphic-design-60s-v2.mp4",
        "aspect": "16:9",
        "sizeMb": "14 MB"
      },
      {
        "id": "academy-15",
        "driveId": "1KQwE5M15GDb3J65Yx1WqC15sLoV29RTh",
        "title": "Education Hacks V2 Reel",
        "fileName": "education-hacks-v2-reel.mp4",
        "aspect": "9:16",
        "sizeMb": "31 MB"
      },
      {
        "id": "academy-16",
        "driveId": "1CIIZ3Bex0HA2zuhWHfwv28riTlt6aqLP",
        "title": "Education Hacks Video",
        "fileName": "education-hacks-video.mp4",
        "aspect": "16:9",
        "sizeMb": "21 MB"
      },
      {
        "id": "academy-17",
        "driveId": "1bRf8ol4nkvb10C1TPUw5iGtM6VACRo5S",
        "title": "Foundartion Grammmer",
        "fileName": "foundartion grammmer.mp4",
        "aspect": "16:9",
        "sizeMb": "29 MB"
      },
      {
        "id": "academy-18",
        "driveId": "1BLYLpCl6g_PeMPVzQqSzQ_UvpwZcqrv4",
        "title": "FutureNestTrip Malaysia 2026",
        "fileName": "FutureNestTrip_Malaysia_2026.mp4",
        "aspect": "16:9",
        "sizeMb": "27 MB"
      },
      {
        "id": "academy-19",
        "driveId": "1KzKERS13DkN7ObT5vmMIcKKF5De-Nwcj",
        "title": "Gradscholars Video Nexova",
        "fileName": "gradscholars-video-nexova.mp4",
        "aspect": "16:9",
        "sizeMb": "75 MB"
      },
      {
        "id": "academy-20",
        "driveId": "1gC_VB9LivPaGuamTIb14-YlBzvcb6Wko",
        "title": "Gyanbitan Promo 9X16 Reel",
        "fileName": "gyanbitan-promo-9x16-reel.mp4",
        "aspect": "9:16",
        "sizeMb": "61 MB"
      },
      {
        "id": "academy-21",
        "driveId": "1tCHxL6_T82Ac1uJjoqCMIyKG_NL0SchL",
        "title": "Hikmah Education Promo Nexova",
        "fileName": "hikmah-education-promo-nexova.mp4",
        "aspect": "16:9",
        "sizeMb": "63 MB"
      },
      {
        "id": "academy-22",
        "driveId": "1oQh9Qp-WPkUR-aAOgWHbNBwuAeWgsA_j",
        "title": "Masjidfdd Final",
        "fileName": "masjidfdd final.mp4",
        "aspect": "16:9",
        "sizeMb": "72 MB"
      },
      {
        "id": "academy-23",
        "driveId": "1moiwuTGUKPuY-zcfzc8po2tRszWIXV8H",
        "title": "Mcq Admission Video V2",
        "fileName": "mcq-admission-video-v2.mp4",
        "aspect": "16:9",
        "sizeMb": "21 MB"
      },
      {
        "id": "academy-24",
        "driveId": "1vY8yWChivUEfxtKXaxa3xNipl4ueuOiq",
        "title": "Medhakunjo Final",
        "fileName": "medhakunjo-final.mp4",
        "aspect": "16:9",
        "sizeMb": "57 MB"
      },
      {
        "id": "academy-25",
        "driveId": "11Ta1C8CFy02R7HrcjiYfHGARQggDqpZL",
        "title": "Medhakunjo",
        "fileName": "medhakunjo.mp4",
        "aspect": "16:9",
        "sizeMb": "54 MB"
      },
      {
        "id": "academy-26",
        "driveId": "1256npm2tzeMtn9eLxZ-Li4AnvrtFKJ6Z",
        "title": "Monowqr",
        "fileName": "monowqr.mp4",
        "aspect": "16:9",
        "sizeMb": "44 MB"
      },
      {
        "id": "academy-27",
        "driveId": "1HFJCiMh5BHZKnDkf3J9vfmXXv_OYEqB2",
        "title": "PMA Promo 1080P",
        "fileName": "PMA_Promo_1080p.mp4",
        "aspect": "16:9",
        "sizeMb": "68 MB"
      },
      {
        "id": "academy-28",
        "driveId": "1VTlf6d3b0V6DM0HTqECBpvLpkWpWk2T3",
        "title": "Rafi Academy 2027",
        "fileName": "rafi-academy-2027 (1).mp4",
        "aspect": "16:9",
        "sizeMb": "39 MB"
      },
      {
        "id": "academy-29",
        "driveId": "1kAepQql3EHeRtd7h7zVCWh4qdQ7ITpMZ",
        "title": "Rafi Academy SSC 2027 PREVIEW Nexova",
        "fileName": "Rafi-Academy-SSC-2027-PREVIEW-Nexova.mp4",
        "aspect": "16:9",
        "sizeMb": "189 MB"
      },
      {
        "id": "academy-30",
        "driveId": "1rLiS4fvQxZVyOeJltxVu5qC1m10J42Zk",
        "title": "Rafi Medha Ovijan2 Reel",
        "fileName": "rafi_medha_ovijan2_reel.mp4",
        "aspect": "9:16",
        "sizeMb": "32 MB"
      },
      {
        "id": "academy-31",
        "driveId": "1fOfV6yVay0lPugM1PkqTlOTnkX6w23JD",
        "title": "Retina Rangpur",
        "fileName": "retina rangpur.mp4",
        "aspect": "16:9",
        "sizeMb": "60 MB"
      },
      {
        "id": "academy-32",
        "driveId": "19owq_8Tgn0IBZzyJuk8uAbEHHYgcF_Xx",
        "title": "Retina Rangpurrr",
        "fileName": "retina rangpurrr.mp4",
        "aspect": "16:9",
        "sizeMb": "17 MB"
      },
      {
        "id": "academy-33",
        "driveId": "1kzNcymOZhujuKpsDu1r2qgcF7qWmna3p",
        "title": "Sage Academy Promo",
        "fileName": "sage_academy_promo.mp4",
        "aspect": "16:9",
        "sizeMb": "34 MB"
      },
      {
        "id": "academy-34",
        "driveId": "1KWOmlUilfTFpb-xdlqgzJBD_HHPVH8eR",
        "title": "SmartFreelancingIT Course Offer V2",
        "fileName": "SmartFreelancingIT_Course_Offer_v2.mp4",
        "aspect": "9:16",
        "sizeMb": "18 MB"
      },
      {
        "id": "academy-35",
        "driveId": "10kKG812LdflphKdP7YjZsE2hYHrbP98H",
        "title": "Sujons Math",
        "fileName": "sujons math.mp4",
        "aspect": "16:9",
        "sizeMb": "46 MB"
      },
      {
        "id": "academy-36",
        "driveId": "1LhkUdrtCuV8wNcMCeSMVafXpTfibJNsE",
        "title": "Sujons Physics ICT Care HSC27 Final",
        "fileName": "Sujons-Physics-ICT-Care-HSC27-Final.mp4",
        "aspect": "16:9",
        "sizeMb": "56 MB"
      },
      {
        "id": "academy-37",
        "driveId": "1yYeNZGIeJ1msrK4ErKgoNE4iirl2JINe",
        "title": "Sujonss Math",
        "fileName": "sujonss math.mp4",
        "aspect": "16:9",
        "sizeMb": "56 MB"
      },
      {
        "id": "academy-38",
        "driveId": "1kSS4J45gUpiNpvI3uagn_Anyoj8zhIBT",
        "title": "Tanvir Tech Lab Final No Music",
        "fileName": "Tanvir-Tech-Lab-Final-No-Music.mp4",
        "aspect": "16:9",
        "sizeMb": "36 MB"
      },
      {
        "id": "academy-39",
        "driveId": "1b0PlAP9jprDYvN30VumpV7JlRrWj9TTl",
        "title": "Tanzimul Quran Promo 1X1 No Watermark",
        "fileName": "tanzimul-quran-promo-1x1-no-watermark.mp4",
        "aspect": "1:1",
        "sizeMb": "39 MB"
      },
      {
        "id": "academy-40",
        "driveId": "1FIApEsTHgva_I8a4x_s8dz9DcHD1TJfN",
        "title": "Ththhththt",
        "fileName": "ththhththt.mp4",
        "aspect": "16:9",
        "sizeMb": "25 MB"
      },
      {
        "id": "academy-41",
        "driveId": "15DyGlwLYq0D_--DCg0usTLwfbttitO3d",
        "title": "Video Final V3",
        "fileName": "video_final_v3.mp4",
        "aspect": "16:9",
        "sizeMb": "12 MB"
      }
    ]
  },
  {
    "id": "digital-product",
    "shortLabel": "ডিজিটাল প্রোডাক্ট",
    "folderName": "digital product",
    "title": "ডিজিটাল প্রোডাক্ট ও সাবস্ক্রিপশন অ্যাড",
    "subtitle": "ডিজিটাল অ্যাক্সেস, ওটিটি, সাবস্ক্রিপশন ও অনলাইন সার্ভিসের প্রোমোশনাল ভিডিও।",
    "badge": "০৫ · ডিজিটাল প্রোডাক্ট",
    "driveFolderId": "1kAQmjK4K9q-GVb7pOj5-DWK3AaU2Wvhj",
    "videos": [
      {
        "id": "digital-product-1",
        "driveId": "1WyNIb5AJz5-MzQw1i54vYuTkbV9ApGlo",
        "title": "BirthdaySmile Facebook Ad No Watermark",
        "fileName": "BirthdaySmile Facebook Ad no-watermark.mp4",
        "aspect": "16:9",
        "sizeMb": "26 MB"
      },
      {
        "id": "digital-product-2",
        "driveId": "1mIxBG9TsbBF3snQerA68UihEuSGXjMpg",
        "title": "Caocut",
        "fileName": "caocut.mp4",
        "aspect": "16:9",
        "sizeMb": "22 MB"
      },
      {
        "id": "digital-product-3",
        "driveId": "1ajTzStwv40iw3WlUNX6VxbHhBva5rB53",
        "title": "Digital Access Final",
        "fileName": "digital access final.mp4",
        "aspect": "16:9",
        "sizeMb": "51 MB"
      },
      {
        "id": "digital-product-4",
        "driveId": "1neMiXsbRvE_bkTX4wOS1KzwcU0W2fofT",
        "title": "Ffbrandmy Promo",
        "fileName": "ffbrandmy-promo (1).mp4",
        "aspect": "16:9",
        "sizeMb": "45 MB"
      },
      {
        "id": "digital-product-5",
        "driveId": "1MubgAgTiTV9T_0V6qVEc1HMV1RPGKU7R",
        "title": "Hridoy SEO Tools Privacy Ad V2 (4x5)",
        "fileName": "Hridoy SEO Tools Privacy Ad v2 (4x5) (1).mp4",
        "aspect": "16:9",
        "sizeMb": "41 MB"
      },
      {
        "id": "digital-product-6",
        "driveId": "1cmGhGqmezIsc7aoiv-fAkPH1dhDiB1U9",
        "title": "Hridoy SEO Tools Privacy Ad V2 (4x5)",
        "fileName": "Hridoy SEO Tools Privacy Ad v2 (4x5) (2).mp4",
        "aspect": "16:9",
        "sizeMb": "42 MB"
      },
      {
        "id": "digital-product-7",
        "driveId": "1TgZ45aFdmH-JUsXy6Iho_vF_4cDRqUgA",
        "title": "Hridoy SEO Tools Privacy Ad V2 (9x16)",
        "fileName": "Hridoy SEO Tools Privacy Ad v2 (9x16).mp4",
        "aspect": "9:16",
        "sizeMb": "53 MB"
      },
      {
        "id": "digital-product-8",
        "driveId": "1Fgp56_1ijWZXJk2OhpLN2lIP97tYrrxA",
        "title": "NEXARENA Promo Watermark",
        "fileName": "NEXARENA_Promo_Watermark.mp4",
        "aspect": "16:9",
        "sizeMb": "33 MB"
      },
      {
        "id": "digital-product-9",
        "driveId": "1b3vxekG2PBvYEWfKcqMFJuK8gUf7oyiN",
        "title": "Premium Zone Capcut Final",
        "fileName": "premium-zone-capcut-final.mp4",
        "aspect": "16:9",
        "sizeMb": "14 MB"
      },
      {
        "id": "digital-product-10",
        "driveId": "1xZgj_e1bkko_TeKhkg8STWKjbUShWcGm",
        "title": "Video",
        "fileName": "video (12).mp4",
        "aspect": "16:9",
        "sizeMb": "30 MB"
      },
      {
        "id": "digital-product-11",
        "driveId": "1Ehp-HvGi-TVl0wQfx6Mv5-RWMG8BQQM1",
        "title": "Video",
        "fileName": "video (15).mp4",
        "aspect": "16:9",
        "sizeMb": "16 MB"
      },
      {
        "id": "digital-product-12",
        "driveId": "1iPL-epedZ9n0AYA_WHeuoM-q2NdJ7hYb",
        "title": "Video No Wateddddrmark",
        "fileName": "video-no-wateddddrmark.mp4",
        "aspect": "16:9",
        "sizeMb": "24 MB"
      }
    ]
  },
  {
    "id": "travel-agency",
    "shortLabel": "ট্রাভেল এজেন্সি",
    "folderName": "travel agency work",
    "title": "ট্রাভেল এজেন্সি, ভিসা ও স্টাডি অ্যাব্রড",
    "subtitle": "ট্যুর প্যাকেজ, বিদেশে উচ্চশিক্ষা, ভিসা প্রসেসিং এবং ট্রাভেল ক্যাম্পেইন ভিডিও।",
    "badge": "০৪ · ট্রাভেল এজেন্সি",
    "driveFolderId": "1P9PdELGad5m2m6akzDWG34IQz3vTvB4U",
    "videos": [
      {
        "id": "travel-agency-1",
        "driveId": "1gfWwiUONpjgQhx8hA3CL1OB53jyHgbqv",
        "title": "Aronnok SaintMartin Promo 1X1",
        "fileName": "Aronnok_SaintMartin_Promo_1x1.mp4",
        "aspect": "1:1",
        "sizeMb": "28 MB"
      },
      {
        "id": "travel-agency-2",
        "driveId": "18WW4eCgy8j5UtvBC0DQM-XWg6ibDdf_8",
        "title": "Avail Overseas Agent Ad V2",
        "fileName": "Avail_Overseas_Agent_Ad_v2.mp4",
        "aspect": "16:9",
        "sizeMb": "39 MB"
      },
      {
        "id": "travel-agency-3",
        "driveId": "1fRIWXQJ1NnmbVgENCgg3NUXbZFMrN1Gn",
        "title": "Avail Overseas Saudi Visa Ad",
        "fileName": "Avail_Overseas_Saudi_Visa_Ad.mp4",
        "aspect": "16:9",
        "sizeMb": "62 MB"
      },
      {
        "id": "travel-agency-4",
        "driveId": "1x2P3-j_BMOXyEpKgvg52pZ-8OCT6eMhq",
        "title": "Bereinnya Visa Ad",
        "fileName": "Bereinnya-Visa-Ad.mp4",
        "aspect": "16:9",
        "sizeMb": "63 MB"
      },
      {
        "id": "travel-agency-5",
        "driveId": "1D_zhnYMxoZlT7vPUfRrk4LKu3PqMWD41",
        "title": "Bereinnya SaintMartin Reel V5",
        "fileName": "Bereinnya_SaintMartin_Reel_v5.mp4",
        "aspect": "9:16",
        "sizeMb": "26 MB"
      },
      {
        "id": "travel-agency-6",
        "driveId": "12SQIiphnCkAKAOXoDrFEtwTKRyBzhHnh",
        "title": "Bondhonvideo V3 No Watermark",
        "fileName": "bondhonvideo-v3-no-watermark.mp4",
        "aspect": "16:9",
        "sizeMb": "53 MB"
      },
      {
        "id": "travel-agency-7",
        "driveId": "17M64UyR6FERy3etwwBvqjWP_3IJVKQ-0",
        "title": "Cyprus Video No Watermark",
        "fileName": "Cyprus-video-no-watermark.mp4",
        "aspect": "16:9",
        "sizeMb": "54 MB"
      },
      {
        "id": "travel-agency-8",
        "driveId": "1nKad-FXGg_nJkMos764Ym5-rBDECSBW2",
        "title": "Davine Properties 1080x1080 V2",
        "fileName": "davine-properties-1080x1080-v2.mp4",
        "aspect": "1:1",
        "sizeMb": "49 MB"
      },
      {
        "id": "travel-agency-9",
        "driveId": "1ziy5CFlAlkDswIyqMN8bzYzQSLQ2uBwF",
        "title": "Eduopioner",
        "fileName": "eduopioner.mp4",
        "aspect": "16:9",
        "sizeMb": "59 MB"
      },
      {
        "id": "travel-agency-10",
        "driveId": "1urUhhuBUo9mj-XimgyqpbM_hMesW90Uv",
        "title": "Heritage Explore Learn Malaysia Study V3",
        "fileName": "Heritage Explore Learn - Malaysia Study v3.mp4",
        "aspect": "16:9",
        "sizeMb": "62 MB"
      },
      {
        "id": "travel-agency-11",
        "driveId": "1diEcUqwSTWc0KJVRuhE2Ntzz-qN3zlEk",
        "title": "Heritage Explore Learn Malaysia Study V5",
        "fileName": "Heritage Explore Learn - Malaysia Study v5.mp4",
        "aspect": "16:9",
        "sizeMb": "62 MB"
      },
      {
        "id": "travel-agency-12",
        "driveId": "1-fieU0DaSyDCMO2BVP9foal_cSrMGm-_",
        "title": "Innovetyrr",
        "fileName": "innovetyrr.mp4",
        "aspect": "16:9",
        "sizeMb": "55 MB"
      },
      {
        "id": "travel-agency-13",
        "driveId": "166WwKKW_ckE4Dgu59IxTcpb5c2Eik8DQ",
        "title": "Japanstudy",
        "fileName": "japanstudy.mp4",
        "aspect": "16:9",
        "sizeMb": "81 MB"
      },
      {
        "id": "travel-agency-14",
        "driveId": "1L9t0LDIs3N0YTmC5uti23NolxOsOuRsa",
        "title": "Keeta Company",
        "fileName": "keeta company.mp4",
        "aspect": "16:9",
        "sizeMb": "29 MB"
      },
      {
        "id": "travel-agency-15",
        "driveId": "1Y17nx0Jq9YG7EBqehTerTkM4B3js2XsE",
        "title": "Lithunia",
        "fileName": "lithunia.mp4",
        "aspect": "16:9",
        "sizeMb": "81 MB"
      },
      {
        "id": "travel-agency-16",
        "driveId": "1NloXpAmGLJXrt4LCRa69gGmg9ejMjBIc",
        "title": "London Tourism Final",
        "fileName": "London-Tourism-final.mp4",
        "aspect": "16:9",
        "sizeMb": "77 MB"
      },
      {
        "id": "travel-agency-17",
        "driveId": "1NeNe8IbUfRWtlw3klqs6PYdnVQnVYJhG",
        "title": "Malaysia Video No Watermark",
        "fileName": "Malaysia-video-no-watermark.mp4",
        "aspect": "16:9",
        "sizeMb": "65 MB"
      },
      {
        "id": "travel-agency-18",
        "driveId": "1BuSlfcyafviDGsXczZH_3r4d88Oe_hRb",
        "title": "Malaysia Video No Watermark",
        "fileName": "Malaysia-video-no-watermark.mp4",
        "aspect": "16:9",
        "sizeMb": "65 MB"
      },
      {
        "id": "travel-agency-19",
        "driveId": "1Bv42YVwQZFu1nPUBX8w2bKej2CJ-KPEA",
        "title": "Munshii",
        "fileName": "munshii.mp4",
        "aspect": "16:9",
        "sizeMb": "41 MB"
      },
      {
        "id": "travel-agency-20",
        "driveId": "1fVrI0cWbHICpjH3iYoXBQRiwtxXBXKBA",
        "title": "Oversias Russia",
        "fileName": "oversias russia.mp4",
        "aspect": "16:9",
        "sizeMb": "48 MB"
      },
      {
        "id": "travel-agency-21",
        "driveId": "1JieKF32WJ1oDOH7qgyVI3EX5a3zl8Ka9",
        "title": "Rafi Academy 2027",
        "fileName": "rafi-academy-2027.mp4",
        "aspect": "16:9",
        "sizeMb": "39 MB"
      },
      {
        "id": "travel-agency-22",
        "driveId": "1yvStHou9eJEOLoWVRtgkrkJBUVAzU74G",
        "title": "Rjhddhhdvideo No Watermark",
        "fileName": "rjhddhhdvideo-no-watermark.mp4",
        "aspect": "16:9",
        "sizeMb": "81 MB"
      },
      {
        "id": "travel-agency-23",
        "driveId": "1VsvBpSoOUolsv9d86wIBN57ye7SpOkEC",
        "title": "Shinko EduVista Facebook Ad",
        "fileName": "Shinko_EduVista_Facebook_Ad (2).mp4",
        "aspect": "16:9",
        "sizeMb": "37 MB"
      },
      {
        "id": "travel-agency-24",
        "driveId": "1Ryu591xcxtPWjoE6bS_cqSetLs9Rd78o",
        "title": "Sonadia Beach Camp Fb 4x5",
        "fileName": "sonadia-beach-camp-fb-4x5 (1).mp4",
        "aspect": "16:9",
        "sizeMb": "35 MB"
      },
      {
        "id": "travel-agency-25",
        "driveId": "15t10SrkJYKyLaNYdb7KtuMzIGToij6BL",
        "title": "Sonadia Beach Camp Reel",
        "fileName": "sonadia-beach-camp-reel.mp4",
        "aspect": "9:16",
        "sizeMb": "28 MB"
      },
      {
        "id": "travel-agency-26",
        "driveId": "1C9GZEL63anJ3M2hq2L1ywPB1_B8LsHTo",
        "title": "StudyNihon Diploma N5N4",
        "fileName": "StudyNihon_Diploma_N5N4.mp4",
        "aspect": "16:9",
        "sizeMb": "41 MB"
      },
      {
        "id": "travel-agency-27",
        "driveId": "1Yjq2zNye9piA-Lbcs5kR2XJbKpoZ3hP5",
        "title": "StudyNihon Diploma N5N4 Nexova",
        "fileName": "StudyNihon_Diploma_N5N4_Nexova.mp4",
        "aspect": "16:9",
        "sizeMb": "40 MB"
      },
      {
        "id": "travel-agency-28",
        "driveId": "1cPvDbc5RwFNZvm5O8AYauKutaVlkjO9l",
        "title": "StudyNihon HSC N5N4 With Voice",
        "fileName": "StudyNihon_HSC_N5N4_with_voice.mp4",
        "aspect": "16:9",
        "sizeMb": "10 MB"
      },
      {
        "id": "travel-agency-29",
        "driveId": "1yQO2lsF52LAHi3DPJ_WgAVvgAWVkzUgW",
        "title": "Suadia Worker",
        "fileName": "suadia worker.mp4",
        "aspect": "16:9",
        "sizeMb": "24 MB"
      },
      {
        "id": "travel-agency-30",
        "driveId": "1lKS8Z5CbkuL1enIfHDSDxtwZpEifWxiV",
        "title": "Thaiideo No Watermark",
        "fileName": "thaiideo-no-watermark.mp4",
        "aspect": "16:9",
        "sizeMb": "60 MB"
      },
      {
        "id": "travel-agency-31",
        "driveId": "1ok4VDDin548UF7oeIgEsEjSIb8WsyRxn",
        "title": "The Global Career Europe Visa",
        "fileName": "The Global Career - Europe Visa.mp4",
        "aspect": "16:9",
        "sizeMb": "48 MB"
      },
      {
        "id": "travel-agency-32",
        "driveId": "1IHuMcGEwed21XgZebrVS0mpQdinsPF5q",
        "title": "Ththhththt",
        "fileName": "ththhththt.mp4",
        "aspect": "16:9",
        "sizeMb": "25 MB"
      },
      {
        "id": "travel-agency-33",
        "driveId": "1r7GWkT9pNNEIotNlx2zAI9jmboq_z8Ru",
        "title": "Video",
        "fileName": "video (16).mp4",
        "aspect": "16:9",
        "sizeMb": "50 MB"
      },
      {
        "id": "travel-agency-34",
        "driveId": "1SYZ6Z6kLXR98EyN5i00v9QcYIBGMqoMi",
        "title": "Video No Watermark",
        "fileName": "video-no-watermark (7).mp4",
        "aspect": "16:9",
        "sizeMb": "36 MB"
      },
      {
        "id": "travel-agency-35",
        "driveId": "1-vl5JOxYR8jk0xLKcDbbGCKBJqhemDfY",
        "title": "Video V4 No 000watermark",
        "fileName": "video-v4-no-000watermark.mp4",
        "aspect": "16:9",
        "sizeMb": "55 MB"
      },
      {
        "id": "travel-agency-36",
        "driveId": "1TjRC1UT-rjPyJOwt8IAHZuuPtB1DKbkv",
        "title": "Video Watermark",
        "fileName": "video-watermark (2).mp4",
        "aspect": "16:9",
        "sizeMb": "40 MB"
      },
      {
        "id": "travel-agency-37",
        "driveId": "1i6WbLcuSOWoAGMAz5uMfPpzfBISheQQ1",
        "title": "Visa Agency",
        "fileName": "visa agency.mp4",
        "aspect": "16:9",
        "sizeMb": "28 MB"
      },
      {
        "id": "travel-agency-38",
        "driveId": "1nnSQK49fQbCmBhkWprKvN6hTShMeFuko",
        "title": "WhatsApp Video 2026 12 08 At 1.04.47 AM",
        "fileName": "WhatsApp Video 2026-12-08 at 1.04.47 AM.mp4",
        "aspect": "16:9",
        "sizeMb": "27 MB"
      },
      {
        "id": "travel-agency-39",
        "driveId": "1_6kNa1FZTG8serIr_TsZMxV8b6eacusY",
        "title": "WhatsApp Video 2026 12 14 At 7.03.09 PM",
        "fileName": "WhatsApp Video 2026-12-14 at 7.03.09 PM.mp4",
        "aspect": "16:9",
        "sizeMb": "60 MB"
      }
    ]
  },
  {
    "id": "doctor-work",
    "shortLabel": "ডাক্তার ও হেলথকেয়ার",
    "folderName": "doctor work",
    "title": "ডাক্তার, ক্লিনিক ও হেলথকেয়ার প্রোমো",
    "subtitle": "মেডিকেল চেম্বার, ক্লিনিক, ডায়াগনস্টিক ও হেলথকেয়ার সার্ভিসের প্রফেশনাল ভিডিও।",
    "badge": "০৮ · হেলথকেয়ার",
    "driveFolderId": "1mhhYfmbGcnfvlzeO9lFYYaeCnJ81kYNP",
    "videos": [
      {
        "id": "doctor-work-1",
        "driveId": "1JXEEtGYh7FS6dd2B9s0OnOyrBJj7zlM7",
        "title": "Doctor Monilal",
        "fileName": "doctor monilal.mp4",
        "aspect": "16:9",
        "sizeMb": "59 MB"
      },
      {
        "id": "doctor-work-2",
        "driveId": "1LG4SGdK5_dfHSaAL-Mb23xemn4Jbijj9",
        "title": "Pharmacology Made Easy FB Ad V2",
        "fileName": "Pharmacology Made Easy - FB Ad v2.mp4",
        "aspect": "16:9",
        "sizeMb": "90 MB"
      },
      {
        "id": "doctor-work-3",
        "driveId": "1y3gjQThdXbt2wqdyLr3cwjNwjL5B956f",
        "title": "Pharmacology Made Easy FB Ad",
        "fileName": "Pharmacology Made Easy - FB Ad.mp4",
        "aspect": "16:9",
        "sizeMb": "87 MB"
      },
      {
        "id": "doctor-work-4",
        "driveId": "1NUMZgoBi0CZhZeS_xc9tApxXOrdzESdn",
        "title": "Sheba Dr Munna Reel",
        "fileName": "sheba-dr-munna-reel.mp4",
        "aspect": "9:16",
        "sizeMb": "42 MB"
      },
      {
        "id": "doctor-work-5",
        "driveId": "1PCclYm_aM5dZ82S_Nw3a79MV76VA5oOO",
        "title": "Sheba Dr Nazib Fb Ad",
        "fileName": "sheba-dr-nazib-fb-ad.mp4",
        "aspect": "16:9",
        "sizeMb": "29 MB"
      },
      {
        "id": "doctor-work-6",
        "driveId": "1YmTDOJNzw7UIRQXUx-pD7cJDJEVWHThb",
        "title": "Video V6 No Watermark",
        "fileName": "video-v6-no-watermark.mp4",
        "aspect": "16:9",
        "sizeMb": "70 MB"
      },
      {
        "id": "doctor-work-7",
        "driveId": "19HlKyw_VdGe_OyKZ-hgvCZGxL3SKt0Ud",
        "title": "Videoplayback",
        "fileName": "videoplayback.mp4",
        "aspect": "16:9",
        "sizeMb": "75 MB"
      }
    ]
  },
  {
    "id": "beach",
    "shortLabel": "বিচ ও রিসোর্ট",
    "folderName": "beach",
    "title": "বিচ, আইল্যান্ড ও রিসোর্ট রিলস",
    "subtitle": "সেন্ট মার্টিন, সোনাদিয়া ও রিসোর্ট ট্যুরের জন্য দৃষ্টিনন্দন ভিজ্যুয়াল রিলস।",
    "badge": "০৯ · বিচ ও রিসোর্ট",
    "driveFolderId": "1wMIhMsu6hFxHfo93NMs93BThzU4J_RNn",
    "videos": [
      {
        "id": "beach-1",
        "driveId": "1uc4fFBa-mhlDWsH1JBmElgHkMVtW7da9",
        "title": "Bereinnya SaintMartin Reel",
        "fileName": "Bereinnya_SaintMartin_Reel.mp4",
        "aspect": "9:16",
        "sizeMb": "24 MB"
      },
      {
        "id": "beach-2",
        "driveId": "1wdBQQFikOzkrWMMycv18TH7LzrxtVZML",
        "title": "Bereinnya SaintMartin Reel V5",
        "fileName": "Bereinnya_SaintMartin_Reel_v5.mp4",
        "aspect": "9:16",
        "sizeMb": "26 MB"
      },
      {
        "id": "beach-3",
        "driveId": "1nq5dSX0ZyJo_69sGr4Ok0V6KALnZRVPS",
        "title": "Sonadia Beach Camp Reel",
        "fileName": "sonadia-beach-camp-reel (1).mp4",
        "aspect": "9:16",
        "sizeMb": "28 MB"
      }
    ]
  },
  {
    "id": "interior-design",
    "shortLabel": "ইন্টেরিয়র ডিজাইন",
    "folderName": "interior design",
    "title": "ইন্টেরিয়র ডিজাইন ও আর্কিটেকচার",
    "subtitle": "আধুনিক ইন্টেরিয়র, রিয়েল এস্টেট ও লাক্সারি আর্কিটেকচার প্রজেক্টের প্রিমিয়াম প্রোমো।",
    "badge": "০৬ · ইন্টেরিয়র",
    "driveFolderId": "1-RCn9pNL2prMcmOsB_SdACJIbjyKfIFr",
    "videos": [
      {
        "id": "interior-design-1",
        "driveId": "1hxXokDqvhxYvOe8fFqTFNd6zhgJ59PSy",
        "title": "Evermont Signature Final No Watermark",
        "fileName": "Evermont Signature Final - No Watermark.mp4",
        "aspect": "16:9",
        "sizeMb": "71 MB"
      },
      {
        "id": "interior-design-2",
        "driveId": "1K8z2_xLzbqBJ14l04mgaajE4EMzjJotV",
        "title": "Iconic Spaces Commercial Fb 1080x1350",
        "fileName": "iconic_spaces_commercial_fb_1080x1350.mp4",
        "aspect": "16:9",
        "sizeMb": "26 MB"
      },
      {
        "id": "interior-design-3",
        "driveId": "1Z-80-ocftQVYMgWon_Mh6kMbbY3uSyBh",
        "title": "Iconic Spaces End Of Year 2026 Fb 1080x1350",
        "fileName": "iconic_spaces_end_of_year_2026_fb_1080x1350.mp4",
        "aspect": "16:9",
        "sizeMb": "36 MB"
      },
      {
        "id": "interior-design-4",
        "driveId": "1DGJ4nw7my1tAk1FJMhi02smSaDpHfFrI",
        "title": "Iconic Spaces Interior Cost Fb 1080x1350",
        "fileName": "iconic_spaces_interior_cost_fb_1080x1350.mp4",
        "aspect": "16:9",
        "sizeMb": "44 MB"
      },
      {
        "id": "interior-design-5",
        "driveId": "192Qnk7Ay1hkSddZbq1lVkYN2r8lV38PJ",
        "title": "Iconic Spaces Interior Planning 1080x1080 V2",
        "fileName": "iconic_spaces_interior_planning_1080x1080_v2.mp4",
        "aspect": "1:1",
        "sizeMb": "36 MB"
      },
      {
        "id": "interior-design-6",
        "driveId": "19JlXZRnCgLLMZbR5lKEP-RaIU69sRPCu",
        "title": "Iconic Spaces Office Fb 1080x1350",
        "fileName": "iconic_spaces_office_fb_1080x1350.mp4",
        "aspect": "16:9",
        "sizeMb": "21 MB"
      },
      {
        "id": "interior-design-7",
        "driveId": "1uqf-N8m_QZgl1PKjwvainuS9vp4Yr5o8",
        "title": "Iconic Spaces Promo Nexova",
        "fileName": "Iconic_Spaces_Promo_Nexova.mp4",
        "aspect": "16:9",
        "sizeMb": "22 MB"
      },
      {
        "id": "interior-design-8",
        "driveId": "1G4nom4p0UjBqUmAdmhgL0CafJuzQXQ6a",
        "title": "Iconic Spaces Promo V2",
        "fileName": "Iconic_Spaces_Promo_v2.mp4",
        "aspect": "16:9",
        "sizeMb": "34 MB"
      },
      {
        "id": "interior-design-9",
        "driveId": "1Lqbb7Zsem1ZE4u60b-R-Hg-Yb8cfx12t",
        "title": "Iconic Spaces Promo V2",
        "fileName": "Iconic_Spaces_Promo_v2.mp4",
        "aspect": "16:9",
        "sizeMb": "34 MB"
      },
      {
        "id": "interior-design-10",
        "driveId": "1tDJ4-kE8W9b5mTdNeS-UQ-DvcXQsMgom",
        "title": "Interiro",
        "fileName": "interiro.mp4",
        "aspect": "16:9",
        "sizeMb": "34 MB"
      },
      {
        "id": "interior-design-11",
        "driveId": "1N_VvmmGKHUBuCHFyWBsLyfCAQFL5XAZY",
        "title": "Southhbridge",
        "fileName": "southhbridge.mp4",
        "aspect": "16:9",
        "sizeMb": "60 MB"
      },
      {
        "id": "interior-design-12",
        "driveId": "1tU0PFKUm5li5TxqnWZ-ql9OivvZm38IR",
        "title": "Video V5 No Watermark",
        "fileName": "video-v5-no-watermark.mp4",
        "aspect": "16:9",
        "sizeMb": "80 MB"
      }
    ]
  },
  {
    "id": "person",
    "shortLabel": "পার্সোনাল ব্র্যান্ড",
    "folderName": "person",
    "title": "পার্সোনাল ব্র্যান্ড ও কর্পোরেট",
    "subtitle": "এক্সিকিউটিভ স্পটলাইট, টেক হাব, ফাউন্ডার স্টোরি এবং কর্পোরেট ব্র্যান্ড প্রোমো।",
    "badge": "০৭ · পার্সোনাল ও কর্পোরেট",
    "driveFolderId": "1NwuDpX3B-D9biDJY2Qmo0EKOSDweeZg5",
    "videos": [
      {
        "id": "person-1",
        "driveId": "1wuslBgjzw-g0TolElmyatZhKxjUxdbGX",
        "title": "Hospital",
        "fileName": "hospital.mp4",
        "aspect": "16:9",
        "sizeMb": "61 MB"
      },
      {
        "id": "person-2",
        "driveId": "1Dtpoljq0RYyE287oxEt0Aoc4AbalWFmC",
        "title": "MicroITPark Nexova",
        "fileName": "MicroITPark_Nexova.mp4",
        "aspect": "16:9",
        "sizeMb": "26 MB"
      },
      {
        "id": "person-3",
        "driveId": "1yIV-ixP3oVYvO-b_iQ7AveCxg7PQryp9",
        "title": "Rajshaiiiii",
        "fileName": "rajshaiiiii.mp4",
        "aspect": "16:9",
        "sizeMb": "75 MB"
      },
      {
        "id": "person-4",
        "driveId": "1ywArlniUnturGUN0h9N-ecKXOromBZry",
        "title": "RP Promo Ad",
        "fileName": "RP Promo Ad.mp4",
        "aspect": "16:9",
        "sizeMb": "34 MB"
      },
      {
        "id": "person-5",
        "driveId": "1xPnR5Q5wxPSQk9Kvy5FnPhZvhhKyNC8i",
        "title": "Tahmid EWE Part1 Of3",
        "fileName": "Tahmid_EWE_Part1_of3 (1).mp4",
        "aspect": "16:9",
        "sizeMb": "112 MB"
      },
      {
        "id": "person-6",
        "driveId": "1ox-vKefyK1S124X9iRPlaLYqtfvg2xiv",
        "title": "Tahmid EWE Part2 Of3",
        "fileName": "Tahmid_EWE_Part2_of3 (1).mp4",
        "aspect": "16:9",
        "sizeMb": "101 MB"
      },
      {
        "id": "person-7",
        "driveId": "1zjpkrpG6WfecwmItmNoLBSYz04gs6Dc0",
        "title": "Tahmid EWE Part3 Of3",
        "fileName": "Tahmid_EWE_Part3_of3 (1).mp4",
        "aspect": "16:9",
        "sizeMb": "92 MB"
      },
      {
        "id": "person-8",
        "driveId": "1PlX6ozYhdP-ARXcCn1aRfp4zg9D4smij",
        "title": "Video",
        "fileName": "video (17).mp4",
        "aspect": "16:9",
        "sizeMb": "177 MB"
      },
      {
        "id": "person-9",
        "driveId": "1IFl2SnViRmca7sKrQW9K0c5ig5v9nvY3",
        "title": "Webxbd",
        "fileName": "webxbd.mp4",
        "aspect": "16:9",
        "sizeMb": "63 MB"
      },
      {
        "id": "person-10",
        "driveId": "1luvWr_IYgVC5z9l6oBMlr4PyOGCJSF_W",
        "title": "WebXBD Final Edit",
        "fileName": "WebXBD_Final_Edit.mp4",
        "aspect": "16:9",
        "sizeMb": "122 MB"
      }
    ]
  }
];
