// Shared product data used across the app
export type Product = {
  id: number;
  category: string;
  name: string;
  price: number;
  image: string;
  tag?: string;
  originalPrice?: number;
}

export const products: Product[] = [
  { id: 1, category: "Bridal", name: "Ohune Grace Outfit", price: 450000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778511278/Salami_Salamat_Ohune___Channeling_Pure_Grace_Charm_Outfit__esbysal_MakeUp_vee_signatures_Asooke_Fabric_abikeroyale_Gele__ihunanya_gele__._my34bp.jpg" },
  { id: 2, category: "Bridal", name: "Black Finesse Trad", price: 380000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778511488/Rock_Black_With_Finesse_on_Your_Yoruba_Trad_With____nhyyzp.jpg" },
  { id: 3, category: "Bridal", name: "Royal Onyx Set", price: 420000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778511491/download_-_2026-05-11T004744.108_sofp9v.jpg" },
  { id: 4, category: "Bridal", name: "Stunning Naija Style", price: 395000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778511491/Stunning_Occasion_Styles_Every_Fashionable_Woman_Should_Try__-_Stylish_Naija_agflgp.jpg" },
  { id: 5, category: "Bridal", name: "Yoruba Heritage Gown", price: 510000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778511492/download_-_2026-05-11T004656.102_cyt1if.jpg" },
  { id: 6, category: "Bridal", name: "Pure Silk Aso-Oke", price: 440000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778511495/download_-_2026-05-11T004625.762_lkovu2.jpg" },
  { id: 7, category: "Bridal", name: "Regal Ivory Wrap", price: 480000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778511496/download_-_2026-05-11T004612.594_rvaogo.jpg" },
  { id: 8, category: "Bridal", name: "Divine Culture Set", price: 520000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778511497/download_-_2026-05-11T004605.808_opqnq9.jpg" },
  { id: 9, category: "Bridal", name: "Traditional Essence", price: 370000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778511498/download_-_2026-05-11T004442.102_xrcfot.jpg" },
  { id: 10, category: "Bridal", name: "Majestic Thread", price: 460000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778511500/download_-_2026-05-11T004431.756_heovos.jpg" },
  { id: 11, category: "Bridal", name: "Ancestral Glow", price: 490000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778511501/download_-_2026-05-11T004424.449_p5xd6v.jpg" },
  { id: 12, category: "Bridal", name: "Signature Bridal Style", price: 550000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778511502/Bridal_Style_u9kxwf.jpg" },
  { id: 13, category: "Bridal", name: "Bold Elegance Trad", price: 430000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778511504/Go_Bold_and_Elegant_for_Your_Yoruba_Trad_With_This____r0yqs6.jpg" },
  { id: 14, category: "Bridal", name: "Blue Aso-Oke Inspo", price: 470000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778511503/Blue_Asooke_Inspo_x_Bridal_Style_mehbuv.jpg" },
  { id: 15, category: "Bridal", name: "Red Vintage Aso-Oke", price: 580000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778511507/Red_Vintage_Asooke_uwthjd.jpg" },
  { id: 16, category: "Bridal", name: "Crimson Heritage", price: 410000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778511509/download_-_2026-05-11T003926.694_ekblct.jpg" },
  { id: 17, category: "Bridal", name: "Royal Ochre Set", price: 390000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778511510/download_-_2026-05-11T003913.886_b8ywfc.jpg" },
  { id: 18, category: "Bridal", name: "Elegance Flow", price: 450000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778511511/Elegance_b2plos.jpg" },
  { id: 19, category: "Bridal", name: "Luxury 3-Piece Woven", price: 620000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778511513/Luxury_African_2_Piece_Dress_African_Aso-oke_Three_Piece_Hand_Woven_Dress_African_Wedding_GUEST_DRESS_2025_Bridal_African_Dress_-_Etsy_q6pmec.jpg" },
  { id: 20, category: "Bridal", name: "Golden Hour Trad", price: 480000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778511515/download_-_2026-05-11T003834.449_nlrb6x.jpg" },

  { id: 21, category: "Groom", name: "Noble Aso-Oke Set", price: 320000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778511278/Aso-oke_ae2hx2.jpg" },
  { id: 22, category: "Groom", name: "Yoruba Groom Masterpiece", price: 350000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778510954/Yoruba_Groom_Outfit_Inspiration_oglrof.jpg" },
  { id: 23, category: "Groom", name: "Refined Heritage Fit", price: 380000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778510952/Crafted_for_the_moment__Rooted_in_culture._Delivered_with_excellence.__This_is_more_than_a_wedding_fit._Its_heritage_refined_tblrpf.jpg" },
  { id: 24, category: "Groom", name: "Joy & Laughter Agbada", price: 410000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778510952/You_re_my_joy_and_my_laughter___%CA%9C%E1%B4%87%CA%9F%CA%9F%E1%B4%80_%C9%A2%C9%AA%E1%B4%85%E1%B4%87%E1%B4%8F%C9%B4__Bride___hella_mav_Makeup___orhue__beauty_Styling___thestylingguardian__Brides_gg6hdt.jpg" },
  { id: 25, category: "Groom", name: "Peace & Banji Special", price: 395000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778510951/%E1%B4%98%E1%B4%87%E1%B4%80%E1%B4%84%E1%B4%87_%CA%99%E1%B4%80%C9%B4%E1%B4%8A%C9%AA__laidia___Makeup___orhue__beauty_Planner___dheee_events__Bride_s_Outfit___bibiclassy_Fan___onyix_craft_Gele___gelebygracious_Photography___osagu_photography___bellanaijaweddings_asoebi_osaguphot_vbtx4s.jpg" },
  { id: 26, category: "Groom", name: "Classic Forever Agbada", price: 440000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778510948/Classic_Is_Forever_Classy___Planning_company__accessionevents__Bride__temi_dee_Groom__mr_ifedayo_Stylist__thestyleinfidel_groomsoftheinfidel_Groom_s_Fit__hrhluxury_Gele__tagele__Cinematography__mcefilms_durro_dtzcec.jpg" },
  { id: 27, category: "Groom", name: "Stellar Groom Trad", price: 330000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778510946/download_-_2026-05-11T005048.161_gyxcng.jpg" },
  { id: 28, category: "Groom", name: "The Regalia Agbada", price: 500000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778510945/The_Regalia_Agbada__p3nhhx.jpg" },
  { id: 29, category: "Groom", name: "Modern Groom Aesthetic", price: 310000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778510943/download_-_2026-05-11T005210.826_hnsqr8.jpg" },
  { id: 30, category: "Groom", name: "Traditional Sovereign", price: 360000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778510942/download_-_2026-05-11T005246.661_lfbgac.jpg" },

  { id: 31, category: "Adire Female", name: "Deep Indigo Kaftan", price: 85000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778510913/download_-_2026-05-11T150030.042_wpekao.jpg" },
  { id: 32, category: "Adire Female", name: "Sunset Wax Adire", price: 92000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778510914/download_-_2026-05-11T150023.524_dut6yp.jpg" },
  { id: 33, category: "Adire Female", name: "Blue Bubu Maxi", price: 110000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778510915/Blue_Adire_Asooke_Bubu_Dress__African_Cotton_Maxi_Gown_obwpvy.jpg" },
  { id: 34, category: "Adire Female", name: "Modern Elu Shift", price: 78000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778510912/download_-_2026-05-11T150034.383_xeu7zg.jpg" },
  { id: 35, category: "Adire Female", name: "Patterned Grace Gown", price: 95000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778510910/download_-_2026-05-11T150103.129_ljqkmr.jpg" },
  { id: 36, category: "Adire Female", name: "Feminine Picnic Adire", price: 120000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778510911/God_christian_femininity_christianfemininity_realwomen_beauty_love_perfect_perfume_scentofawoman_fashion_femininity_friendship_aesthetic_picnic_natural_moodboard_love_delicate_girls_feminine_bea_tzvdpg.jpg" },
  { id: 37, category: "Adire Female", name: "Artisanal Dye Drape", price: 88000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778510908/download_-_2026-05-11T150137.671_zwvi83.jpg" },
  { id: 38, category: "Adire Female", name: "Sky Indigo Set", price: 105000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778510908/download_-_2026-05-11T150145.977_lxgtny.jpg" },
  { id: 39, category: "Adire Female", name: "Aso-Oke Fusion Adire", price: 135000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778510907/Aso-Oke_gown_style_%EF%B8%8F_igba7s.jpg" },
  { id: 40, category: "Adire Female", name: "Heritage Print Silk", price: 115000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778510907/download_-_2026-05-11T150150.009_tghzyt.jpg" },

  { id: 41, category: "Adire Male", name: "Signature Men's Adire", price: 95000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778521590/download_-_2026-05-11T155951.072_abf8ck.jpg" },
  { id: 42, category: "Adire Male", name: "Classic Indigo Button-up", price: 82000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778521588/download_-_2026-05-11T155954.862_txxng2.jpg" },
  { id: 43, category: "Adire Male", name: "Lookbook Coordinate", price: 125000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778521586/Lookbook_for_shopandrewtabitha___Photographed_by_tomiwaarije__Models_emmanuelolatunji__inaraziha__________fashion_lookbook_lagos_photography_fd2mio.jpg" },
  { id: 44, category: "Adire Male", name: "Parson Joe Special", price: 140000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778521582/INSTAGRAM___parsonjoe_ongidy.jpg" },
  { id: 45, category: "Adire Male", name: "Yato Collection Blue", price: 130000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778521580/YATO_COLLECTION__New_fashion_collection_for_yatobyjase_brand___Models__thetoki___oyeniranjames_____Team___adewola__suogkr.jpg" },
  { id: 46, category: "Adire Male", name: "Contemporary Adire Shirt", price: 75000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778521579/download_-_2026-05-11T160208.603_daubyn.jpg" },
  { id: 47, category: "Adire Male", name: "Unisex Aso-Oke Pants", price: 88000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778521577/Did_you_know_our_Asooke_pants_are_unisex___Same_pants__Different_energy._Styled_your_way_worn_your_way_omzrgv.jpg" },
  { id: 48, category: "Adire Male", name: "Ankara Inspired Adire", price: 92000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778521574/Ankara_style_inspirational_zqzl7h.jpg" },
  { id: 49, category: "Adire Male", name: "Heritage Workwear", price: 110000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778521573/download_-_2026-05-11T160320.567_kymtrv.jpg" },

  { id: 50, category: "Beads", name: "Yoruba Wedding Coral", price: 150000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778510940/Yoruba_wedding_beads_wh7vsu.jpg" },
  { id: 51, category: "Beads", name: "JW1079 Series Bead Set", price: 120000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778510938/Fashion_Nigerian_Wedding_African_Bead_Jewelry_Necklace_Set_in_JW1079_series_1_pswehm.jpg" },
  { id: 52, category: "Beads", name: "Red Coral Bridal Set", price: 185000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778510938/Red_Coral_Necklace_African_Beads_Jewelry_Set_Nigerian_Wedding_Coral_Set_Bridal_Jewelry_Sets_for_Women_2-04-C3_-_White_p8eake.jpg" },
  { id: 53, category: "Beads", name: "Traditional Neckpiece", price: 95000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778510936/download_-_2026-05-11T005348.671_r77uab.jpg" },
  { id: 54, category: "Beads", name: "Orange Artificial Coral", price: 75000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778510934/Orange_Nigerian_Artificial_Coral_Bead_Necklace_African_Jewelry_Sets_-_AliExpress_36_lbxvy9.jpg" },
  { id: 55, category: "Beads", name: "White 3R-D-G Coral", price: 140000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778510933/new_fashion_white_coral_jewelry_set_nigeria_wedding_coral_beads_african_jewerly_sets_for_women_-_3R-D-G-White_rrkvqc.jpg" },
  { id: 56, category: "Beads", name: "Dubai Orange Necklace", price: 165000, image: "https://res.cloudinary.com/daekf2xyt/image/upload/v1778510932/Latest_Coral_Jewelry_Sets_Nigerian_Dubai_Orange_Necklace_Sets_of_Beads_African_Bridal_Jewelry_Sets_npxmgq.jpg" },
];

export const categoryLabels = ["Bridal","Groom","Adire Female","Adire Male","Beads"];

export const categories = ["All","Bridal","Groom","Adire Female","Adire Male","Beads"];

export default products;
