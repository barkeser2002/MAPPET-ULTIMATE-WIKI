// =====================================================================
//  BARIŞ KESER — 20 YETENEK KASTERİ  (Mappet 1.12.2)
// =====================================================================
//  Gojo tarzı tıklanabilir menü, ama tamamen Barış Keser temalı.
//
//  KULLANIM:
//    • EĞİL + SAĞ TIK  -> "BARIŞ KESER" menüsü açılır (20 buton + avatar önizleme)
//    • Menüde bir yeteneğe TIKLA -> o yetenek SEÇİLİR (vurgulanır, menü açık kalır)
//    • DÜZ SAĞ TIK (eğilmeden) -> SEÇİLİ yeteneği kullanır
//
//  Görseller (kullanıcının verdiği NBT'ler):
//    1) Kafa görseli (billboard)  -> mermi / partikül / kabuk görseli
//       {RemoveParentSpace:1b,FacingMode:"lookat_xyz",Pose:{S:[4f,4f,4f]},
//        Billboard:1b,Texture:".../bariskafa.png",Name:"blockbuster.image",ForcedSettings:0b}
//    2) Avatar (blockbuster.eyes/fred) -> Barış Keser'in asıl karakteri
//       Klonlar, koruyucular ve Alan Hakimiyeti'nde GERÇEK avatarı belirir.
//
//  KURULUM (Mappet GUI):
//    • Bu dosyayı  "bariskeser_skills"  adıyla kaydet.
//    • Custom Item oluştur -> "On Right Click" -> Script: bariskeser_skills, Entry: main
//
//  Maliyet: sadece cooldown. cheats / run_command GEREKMEZ (menü Mappet UI).
// =====================================================================

var FACE_URL = "https://share.bariskeser.com/bariskafa.png";

// Avatar (asıl karakter) — kullanıcının verdiği NBT, birebir.
var AVATAR_NBT =
    '{Animation:{Animates:1b},Skin:"https://share.bariskeser.com/e696e267736bd413.png",'
  + 'CustomPose:{Size:[0.6f,1.8f,0.6f],Poses:{right_arm:{P:[-6.0f,-2.0f,0.0f],C:16777215},'
  + 'left_leg:{P:[2.0f,-12.0f,0.0f],C:16777215},right_armwear:{P:[0.0f,-4.0f,0.0f]},'
  + 'outer:{P:[0.0f,4.0f,0.0f]},left_legwear:{P:[0.0f,-6.0f,0.0f],C:16777215},'
  + 'body:{P:[0.0f,8.0f,0.0f],C:16777215},bodywear:{P:[0.0f,-6.0f,0.0f]},'
  + 'head:{P:[0.0f,-3.125f,0.0f],S:[2.0f,2.0f,2.0f]},left_arm:{P:[6.0f,-2.0f,0.0f],C:16777215},'
  + 'right_leg:{P:[-2.0f,-12.0f,0.0f],S:[0.0f,0.0f,0.0f],C:16777215},'
  + 'right_legwear:{P:[0.0f,-6.0f,0.0f],S:[0.0f,0.0f,0.0f]},'
  + 'anchor:{P:[0.0f,3.21875f,0.0f],C:16777215},left_armwear:{P:[0.0f,-4.0f,0.0f]}}},'
  + 'Settings:{Hands:0b,Speed:0.1f,Action:"null",ShadowOption:0,'
  + 'Abilities:["hungerless","night_vision","fly"],Updates:1b,HP:1000,Attack:"null",Hostile:1b},'
  + 'Name:"blockbuster.eyes/fred",ForcedSettings:1b}';

// ---------------------------------------------------------------------
//  YETENEK TABLOSU (index = 1..20). Sadece görsel/metin verisi + cooldown.
//  Kast fonksiyonları aşağıda; dispatch castSelected() içinde switch ile.
// ---------------------------------------------------------------------
var SKILLS = [
    { k:"headcannon", s:"Kafa Topu",  f:"KAFA TOPU",        col:"§b", bg:0x10243a, d:"Hızlı kafa mermisi fırlatır; çarpınca patlar.",        cd:4000  },
    { k:"apocalypse", s:"Kıyamet",    f:"KIYAMET IŞINI",    col:"§5", bg:0x2a1140, d:"Dev kafa ışını; yol boyunca patlayarak ilerler.",      cd:45000 },
    { k:"lightning",  s:"Yıldırım",   f:"YILDIRIM",         col:"§e", bg:0x3a3410, d:"Baktığın noktaya gökten yıldırım indirir.",            cd:6000  },
    { k:"detonation", s:"Patlama",    f:"PATLAMA",          col:"§6", bg:0x3a2210, d:"Baktığın noktada büyük patlama yaratır.",              cd:5000  },
    { k:"meteor",     s:"Meteor",     f:"KAFA YAĞMURU",     col:"§c", bg:0x3a1414, d:"Gökten kafa meteorları yağdırır.",                     cd:18000 },
    { k:"blackhole",  s:"Kara Delik", f:"KARA DELİK",       col:"§8", bg:0x101018, d:"Düşmanları içine çeken kara delik açar.",              cd:16000 },
    { k:"repulse",    s:"İtiş",       f:"İTİŞ",             col:"§f", bg:0x24242a, d:"Çevredeki herkesi geriye savurur.",                    cd:4000  },
    { k:"tornado",    s:"Kasırga",    f:"KASIRGA",          col:"§7", bg:0x1a2430, d:"Düşmanları havaya kaldıran kasırga.",                  cd:10000 },
    { k:"freeze",     s:"Donma",      f:"DONMA",            col:"§b", bg:0x10303a, d:"Yakındaki düşmanları yerinde dondurur.",               cd:12000 },
    { k:"slam",       s:"Tokat",      f:"ÇEKİM TOKADI",     col:"§9", bg:0x101a3a, d:"Düşmanları çekip yere çakar.",                         cd:9000  },
    { k:"infinity",   s:"Sonsuzluk",  f:"SONSUZLUK",        col:"§b", bg:0x103a2a, d:"Tüm hasarı reddeden sınırı aç/kapat.",                 cd:600   },
    { k:"heal",       s:"Şifa",       f:"ŞİFA",             col:"§a", bg:0x103a14, d:"Canını yeniler, kısa süre yenilenme + emilim verir.",  cd:12000 },
    { k:"drain",      s:"Can Emme",   f:"CAN EMME",         col:"§4", bg:0x3a1018, d:"Düşmanlardan can çalar, kendini iyileştirir.",         cd:8000  },
    { k:"haste",      s:"Hız",        f:"HIZ",              col:"§e", bg:0x3a3410, d:"Hız, zıplama ve hızlı kazma verir (12 sn).",          cd:14000 },
    { k:"blink",      s:"Işınlan",    f:"IŞINLANMA",        col:"§d", bg:0x2a103a, d:"Baktığın yere anında ışınlanır.",                      cd:3000  },
    { k:"rocket",     s:"Roket",      f:"ROKET",            col:"§6", bg:0x3a2210, d:"Seni havaya fırlatır, düşme hasarı yok.",              cd:5000  },
    { k:"guardians",  s:"Avatarlar",  f:"KORUYUCU AVATARLAR",col:"§b",bg:0x10243a, d:"Etrafında dönen Barış Keser avatarları seni korur.",   cd:14000 },
    { k:"clones",     s:"Klon Ordusu",f:"KLON ORDUSU",      col:"§5", bg:0x2a1140, d:"Düşmanlara saldıran Barış Keser klonları.",            cd:16000 },
    { k:"wall",       s:"Duvar",      f:"KAFA DUVARI",      col:"§7", bg:0x24242a, d:"Önüne geçici bir kafa duvarı örer.",                   cd:12000 },
    { k:"domain",     s:"ALAN",       f:"ALAN HAKİMİYETİ",  col:"§5", bg:0x1a0a2a, d:"Barış Keser'in alanı: içeri gireni ezer; sen güvendesin.",cd:50000 },
    { k:"shield",     s:"Kalkan",     f:"KAFA KALKANI",     col:"§b", bg:0x10243a, d:"Etrafında yüz küresi: hasar azaltır + iter (12 sn).",     cd:15000 },
    { k:"mine",       s:"Mayın",      f:"YÜZ MAYINI",       col:"§c", bg:0x3a1414, d:"Yere yüz mayını koyar; düşman yaklaşınca patlar.",        cd:9000  },
    { k:"lasereyes",  s:"Lazer Göz",  f:"LAZER GÖZLER",     col:"§e", bg:0x3a3410, d:"Gözlerinden sürekli lazer; baktığını yakar.",            cd:10000 },
    { k:"titan",      s:"Titan",      f:"DEV TİTAN",        col:"§5", bg:0x2a1140, d:"Dev Barış belirir ve yere çakar.",                       cd:22000 },
    { k:"supernova",  s:"Süpernova",  f:"SÜPERNOVA",        col:"§e", bg:0x3a2a10, d:"Her yöne yayılan dev yüz patlaması.",                    cd:30000 },
    { k:"pillar",     s:"Sütun",      f:"YÜZ SÜTUNU",       col:"§9", bg:0x101a3a, d:"Baktığın yerde yüz sütunu fışkırır, fırlatır.",         cd:8000  },
    { k:"decoy",      s:"Hayalet",    f:"HAYALET TUZAK",    col:"§5", bg:0x2a1140, d:"Sabit bir Barış sureti bırakır; yakını hırpalar.",       cd:16000 },
    { k:"saturn",     s:"Satürn",     f:"SATÜRN HALKALARI", col:"§b", bg:0x10303a, d:"Çok eksenli yüz halkaları seni sarar, çevreni biçer.",   cd:14000 },
    { k:"tsunami",    s:"Tsunami",    f:"KAFA TSUNAMİSİ",   col:"§9", bg:0x101a3a, d:"Önüne yüz dalgası: hattaki herkesi süpürür.",           cd:12000 },
    { k:"swarm",      s:"Sürü",       f:"YÜZ SÜRÜSÜ",       col:"§5", bg:0x2a1140, d:"12 küçük yüz düşmanları kovalar.",                       cd:13000 },
    { k:"boomerang",  s:"Bumerang",   f:"YÜZ BUMERANGI",    col:"§b", bg:0x10243a, d:"Yüz fırlatır; gidip gelir, iki yönde biçer.",            cd:7000  },
    { k:"mark",       s:"Damga",      f:"KAFA DAMGASI",     col:"§c", bg:0x3a1414, d:"Baktığın düşmanı mühürler; biraz sonra patlar.",        cd:9000  },
    { k:"disc",       s:"Disk",       f:"YÜZ DİSKİ",        col:"§e", bg:0x3a3410, d:"Düşmanlar arasında sekip duran yüz diski.",             cd:9000  },
    { k:"avatarrain", s:"Avatar",     f:"AVATAR YAĞMURU",   col:"§5", bg:0x2a1140, d:"Gökten düşen Barış avatarları yere çakılır.",          cd:20000 },
    { k:"cage",       s:"Hapis",      f:"KAFA HAPSİ",       col:"§7", bg:0x24242a, d:"Baktığın düşmanı yüz kafesinde hapseder.",             cd:13000 },
    { k:"gravity",    s:"Y.Çekim",    f:"YERÇEKİMİ",        col:"§9", bg:0x101a3a, d:"Yakındaki düşmanları havada asılı bırakır.",           cd:12000 },
    { k:"minefield",  s:"M.Tarla",    f:"MAYIN TARLASI",    col:"§c", bg:0x3a1414, d:"Etrafına halka halka yüz mayını döşer.",               cd:16000 },
    { k:"comet",      s:"Komet",      f:"KOMET",            col:"§6", bg:0x3a2210, d:"Kafa kuyruklu yıldız gibi öne dalar, ezer.",           cd:8000  },
    { k:"totem",      s:"Totem",      f:"ŞİFA TOTEMİ",      col:"§a", bg:0x103a14, d:"Yüz totemi diker; yanında durdukça iyileşirsin.",       cd:18000 },
    { k:"judgement",  s:"KIYAMET",    f:"KIYAMET GÜNÜ",     col:"§e", bg:0x3a2a10, d:"Dev yüz güneşi alandaki tüm düşmanları ışınla yargılar.",cd:55000 },

    // ---- 41-100: veri-tabanlı motor skilleri (her biri Barış'ın yüzü/avatarı ile) ----
    { k:"p_fire",   s:"Ateş Topu",  f:"ATEŞ TOPU",     col:"§6", bg:0x3a2210, d:"Patlayan ateş mermisi.",            cd:4000,  eng:"proj",   cfg:{speed:1.7,range:42,dmg:18,explodeR:3,p1:"flame",p2:"largesmoke",snd:"minecraft:entity.blaze.shoot"} },
    { k:"p_ice",    s:"Buz Mızrağı",f:"BUZ MIZRAĞI",   col:"§b", bg:0x10303a, d:"Soğuk yüz mızrağı fırlatır.",       cd:4000,  eng:"proj",   cfg:{speed:1.5,range:40,dmg:16,explodeR:2.5,p1:"endRod",p2:"cloud",snd:"minecraft:entity.snowball.throw",pitch:0.7} },
    { k:"p_void",   s:"Boşluk Oku", f:"BOŞLUK OKU",    col:"§5", bg:0x2a1140, d:"Delip geçen boşluk oku.",           cd:5000,  eng:"proj",   cfg:{speed:2.0,range:52,dmg:14,pierce:true,p1:"portal",p2:"dragonbreath",snd:"minecraft:entity.endermen.teleport"} },
    { k:"p_homing", s:"Güdümlü",    f:"GÜDÜMLÜ KAFA",  col:"§d", bg:0x2a103a, d:"Düşmanı takip eden yüz.",           cd:6000,  eng:"proj",   cfg:{speed:1.4,range:46,dmg:16,homing:true,homStr:0.3,explodeR:2.5,p1:"witchMagic",snd:"minecraft:entity.bat.takeoff"} },
    { k:"p_bomb",   s:"Alev Bomba", f:"ALEV BOMBA",    col:"§c", bg:0x3a1414, d:"Büyük patlamalı bomba.",            cd:8000,  eng:"proj",   cfg:{speed:1.3,range:36,dmg:22,explodeR:5,p1:"flame",p2:"lava",snd:"minecraft:entity.ghast.shoot"} },
    { k:"p_bolt",   s:"Şimşek Oku", f:"ŞİMŞEK OKU",    col:"§e", bg:0x3a3410, d:"Çok hızlı şimşek oku.",             cd:4000,  eng:"proj",   cfg:{speed:2.6,range:55,dmg:14,p1:"reddust",p2:"fireworksSpark",snd:"minecraft:entity.arrow.shoot",pitch:1.5} },
    { k:"p_poison", s:"Zehir Küre", f:"ZEHİR KÜRE",    col:"§2", bg:0x143a14, d:"Zehirli yüz küresi.",               cd:5000,  eng:"proj",   cfg:{speed:1.4,range:36,dmg:12,explodeR:3,p1:"witchMagic",p2:"happyVillager",snd:"minecraft:entity.blaze.shoot",pitch:1.3} },
    { k:"p_blood",  s:"Kan Küre",   f:"KAN KÜRESİ",    col:"§4", bg:0x3a1018, d:"Kanlı yüz küresi.",                 cd:5000,  eng:"proj",   cfg:{speed:1.6,range:40,dmg:18,explodeR:3,p1:"reddust",p2:"largesmoke",snd:"minecraft:entity.wither.shoot"} },
    { k:"p_star",   s:"Yıldız Oku", f:"YILDIZ OKU",    col:"§f", bg:0x24242a, d:"Parlak yıldız oku.",                cd:4000,  eng:"proj",   cfg:{speed:2.2,range:50,dmg:16,p1:"endRod",p2:"fireworksSpark",snd:"minecraft:entity.firework.launch"} },
    { k:"p_shadow", s:"Gölge Mermi",f:"GÖLGE MERMİ",   col:"§8", bg:0x101018, d:"Delip geçen gölge mermisi.",        cd:5000,  eng:"proj",   cfg:{speed:1.8,range:44,dmg:17,pierce:true,p1:"largesmoke",p2:"portal",snd:"minecraft:entity.wither.ambient"} },

    { k:"b_volcano",s:"Volkan",     f:"VOLKAN",        col:"§6", bg:0x3a2210, d:"Baktığın yerde volkanik patlama.",  cd:6000,  eng:"burst",  cfg:{range:50,radius:6,dmg:24,boomR:5,p1:"flame",snd:"minecraft:entity.generic.explode"} },
    { k:"b_ice",    s:"Buz Patlama",f:"BUZ PATLAMASI", col:"§b", bg:0x10303a, d:"Baktığın yerde buz patlaması.",     cd:6000,  eng:"burst",  cfg:{range:50,radius:6,dmg:20,boomR:4,p1:"cloud",snd:"minecraft:block.glass.break"} },
    { k:"b_holy",   s:"Kutsal Darbe",f:"KUTSAL DARBE", col:"§e", bg:0x3a3410, d:"Düşmanları havaya savuran kutsal darbe.",cd:6000,eng:"burst",cfg:{range:45,radius:5,dmg:22,boomR:4,up:0.8,p1:"endRod",snd:"minecraft:entity.player.levelup"} },
    { k:"b_shadow", s:"Gölge Patla",f:"GÖLGE PATLAMASI",col:"§5",bg:0x2a1140, d:"Baktığın yerde gölge patlaması.",    cd:7000,  eng:"burst",  cfg:{range:50,radius:7,dmg:20,boomR:5,p1:"dragonbreath",snd:"minecraft:entity.wither.spawn"} },
    { k:"b_quake",  s:"Sarsıntı",   f:"SARSINTI",      col:"§6", bg:0x24242a, d:"Çevrende yer sarsıntısı.",          cd:6000,  eng:"burst",  cfg:{range:0,radius:7,dmg:18,boomR:5,up:0.2,p1:"largesmoke",snd:"minecraft:entity.generic.explode"} },
    { k:"b_toxic",  s:"Zehir Bulut",f:"ZEHİR BULUTU",  col:"§2", bg:0x143a14, d:"Zehirli patlama bulutu.",           cd:6000,  eng:"burst",  cfg:{range:45,radius:6,dmg:16,boomR:3,p1:"witchMagic",snd:"minecraft:entity.blaze.burn"} },

    { k:"r_laser",  s:"Lazer Işını",f:"LAZER IŞINI",   col:"§c", bg:0x3a1414, d:"Baktığını yakan lazer (sürekli).",   cd:9000,  eng:"beam",   cfg:{range:26,dmg:4,channel:30,burn:1,p1:"reddust",snd:"minecraft:entity.blaze.burn"} },
    { k:"r_holy",   s:"Kutsal Işın",f:"KUTSAL IŞIN",   col:"§e", bg:0x3a3410, d:"Kutsal yakıcı ışın.",                cd:9000,  eng:"beam",   cfg:{range:30,dmg:5,channel:24,p1:"endRod",snd:"minecraft:block.beacon.ambient"} },
    { k:"r_frost",  s:"Buz Işını",  f:"DONDURUCU IŞIN",col:"§b", bg:0x10303a, d:"Dondurucu sürekli ışın.",           cd:9000,  eng:"beam",   cfg:{range:24,dmg:4,channel:30,p1:"cloud",snd:"minecraft:block.glass.break"} },
    { k:"r_volt",   s:"Yıldırım Hat",f:"YILDIRIM HATTI",col:"§e",bg:0x3a3410, d:"Yıldırım ışın hattı.",               cd:9000,  eng:"beam",   cfg:{range:30,dmg:6,channel:16,p1:"fireworksSpark",snd:"minecraft:entity.lightning.impact"} },

    { k:"n_shock",  s:"Şok Dalgası",f:"ŞOK DALGASI",   col:"§f", bg:0x24242a, d:"Genişleyen yüz şok dalgası.",        cd:8000,  eng:"nova",   cfg:{maxR:12,dmg:12,knock:1.6,ticks:10,p1:"cloud",snd:"minecraft:entity.generic.explode"} },
    { k:"n_fire",   s:"Alev Nova",  f:"ALEV NOVASI",   col:"§6", bg:0x3a2210, d:"Genişleyen alev novası.",           cd:9000,  eng:"nova",   cfg:{maxR:14,dmg:14,knock:1.4,ticks:10,p1:"flame",snd:"minecraft:entity.blaze.shoot"} },
    { k:"n_ice",    s:"Buz Nova",   f:"BUZ NOVASI",    col:"§b", bg:0x10303a, d:"Genişleyen buz novası.",            cd:9000,  eng:"nova",   cfg:{maxR:12,dmg:12,knock:1.2,ticks:10,p1:"endRod",snd:"minecraft:block.glass.break"} },

    { k:"a_orbit",  s:"Yüz Yörünge",f:"YÜZ YÖRÜNGESİ", col:"§b", bg:0x10243a, d:"Etrafında dönen koruyucu yüzler.",  cd:12000, eng:"aura",   cfg:{count:6,radius:2.4,dur:100,dmg:4,axes:1,snd:"minecraft:block.beacon.activate"} },
    { k:"a_rings",  s:"Çok Halka",  f:"ÇOK EKSENLİ HALKA",col:"§d",bg:0x2a103a,d:"3 eksenli yüz halkaları.",          cd:13000, eng:"aura",   cfg:{count:8,radius:2.6,dur:80,dmg:4,axes:3,snd:"minecraft:block.beacon.activate"} },
    { k:"a_avatar", s:"Avatar Kor.",f:"AVATAR KORUMA", col:"§5", bg:0x2a1140, d:"Etrafında dönen avatar koruması.",   cd:14000, eng:"aura",   cfg:{count:4,radius:2.4,dur:120,dmg:5,axes:1,useAvatar:true,snd:"minecraft:block.beacon.activate"} },

    { k:"m_head",   s:"Kafa Meteoru",f:"KAFA METEORU", col:"§c", bg:0x3a1414, d:"Gökten yüz meteorları.",            cd:16000, eng:"rain",   cfg:{count:8,dmg:14,perR:3.5,boomR:3,snd:"minecraft:entity.wither.spawn"} },
    { k:"m_avatar", s:"Avatar Yağ2",f:"AVATAR YAĞIŞI", col:"§5", bg:0x2a1140, d:"Gökten avatar meteorları.",          cd:20000, eng:"rain",   cfg:{count:6,dmg:16,perR:4,boomR:3.5,useAvatar:true,snd:"minecraft:entity.wither.spawn"} },

    { k:"v_whirl",  s:"Girdap",     f:"GİRDAP",        col:"§8", bg:0x101018, d:"Düşmanları çeken girdap.",          cd:15000, eng:"vacuum", cfg:{range:40,radius:10,pull:0.55,dmg:20,dmg2:8,dur:70,boomR:5,snd:"minecraft:entity.wither.ambient"} },
    { k:"v_singul", s:"Tekillik",   f:"TEKİLLİK",      col:"§5", bg:0x2a1140, d:"Her şeyi çeken tekillik.",          cd:18000, eng:"vacuum", cfg:{range:36,radius:9,pull:0.6,dmg:24,dmg2:10,dur:60,boomR:5,snd:"minecraft:block.portal.trigger"} },

    { k:"x_push",   s:"Geri İt",    f:"GERİ İTİŞ",     col:"§f", bg:0x24242a, d:"Çevredekileri savurur.",            cd:4000,  eng:"repel",  cfg:{radius:8,force:2.2,up:0.6,dmg:8,snd:"minecraft:entity.generic.explode"} },
    { k:"x_smash",  s:"Sarsma",     f:"SARSMA İTİŞİ",  col:"§6", bg:0x3a2210, d:"Güçlü itme dalgası.",                cd:6000,  eng:"repel",  cfg:{radius:9,force:2.6,up:0.8,dmg:10,snd:"minecraft:entity.generic.explode"} },

    { k:"c_freeze", s:"Buz Hapsi",  f:"BUZ HAPSİ",     col:"§b", bg:0x10303a, d:"Yakındakileri yerinde dondurur.",   cd:12000, eng:"cc",     cfg:{type:"freeze",radius:8,dur:70,tick:3,potions:["slowness","mining_fatigue"],p1:"endRod",snd:"minecraft:block.glass.break"} },
    { k:"c_float",  s:"Asılı Kal",  f:"YERÇEKİMSİZLİK",col:"§9", bg:0x101a3a, d:"Düşmanları havada asar.",            cd:12000, eng:"cc",     cfg:{type:"float",radius:8,dur:60,tick:3,p1:"endRod",snd:"minecraft:block.portal.trigger"} },
    { k:"c_launch", s:"Fırlat",     f:"YUKARI FIRLAT", col:"§e", bg:0x3a3410, d:"Düşmanları yukarı fırlatır.",       cd:7000,  eng:"cc",     cfg:{type:"launch",radius:7,power:1.4,dmg:8,snd:"minecraft:entity.generic.explode"} },
    { k:"c_slam",   s:"Yere Çak",   f:"YERE ÇAKMA",    col:"§9", bg:0x101a3a, d:"Düşmanları yere çakar.",            cd:8000,  eng:"cc",     cfg:{type:"slam",radius:8,dmg:16,snd:"minecraft:entity.generic.explode"} },
    { k:"c_palsy",  s:"Felç",       f:"FELÇ",          col:"§2", bg:0x143a14, d:"Düşmanları felç eder.",             cd:11000, eng:"cc",     cfg:{type:"freeze",radius:7,dur:60,tick:2,potions:["slowness","weakness","nausea"],p1:"witchMagic",snd:"minecraft:entity.elder_guardian.curse"} },

    { k:"u_swift",  s:"Çeviklik",   f:"ÇEVİKLİK",      col:"§e", bg:0x3a3410, d:"Hız ve zıplama verir.",             cd:12000, eng:"buff",   cfg:{potions:[{n:"speed",amp:2,dur:240},{n:"jump_boost",amp:2,dur:240}],p1:"crit",snd:"minecraft:entity.bat.takeoff",msg:"§eHızlandın!"} },
    { k:"u_power",  s:"Güç",        f:"GÜÇ",           col:"§4", bg:0x3a1018, d:"Saldırı gücü + dayanıklılık.",      cd:14000, eng:"buff",   cfg:{potions:[{n:"strength",amp:2,dur:240},{n:"resistance",amp:1,dur:240}],p1:"flame",snd:"minecraft:entity.wither.ambient",msg:"§cGüçlendin!"} },
    { k:"u_heal",   s:"Tam Şifa",   f:"TAM ŞİFA",      col:"§a", bg:0x103a14, d:"Canı full + yenilenme + emilim.",   cd:12000, eng:"buff",   cfg:{healFull:true,potions:[{n:"regeneration",amp:1,dur:120},{n:"absorption",amp:1,dur:300}],p1:"heart",snd:"minecraft:entity.player.levelup",msg:"§aİyileştin!"} },
    { k:"u_armor",  s:"Zırh",       f:"ZIRH",          col:"§7", bg:0x24242a, d:"Dayanıklılık + ateş direnci.",      cd:14000, eng:"buff",   cfg:{potions:[{n:"resistance",amp:2,dur:240},{n:"fire_resistance",amp:0,dur:400}],p1:"endRod",snd:"minecraft:block.beacon.activate",msg:"§7Zırhlandın!"} },
    { k:"u_berserk",s:"Berserk",    f:"BERSERK",       col:"§4", bg:0x3a1018, d:"Güç + hız + hızlı kazma patlaması.",cd:20000, eng:"buff",   cfg:{potions:[{n:"strength",amp:3,dur:200},{n:"speed",amp:2,dur:200},{n:"haste",amp:2,dur:200}],p1:"flame",snd:"minecraft:entity.wither.spawn",msg:"§4BERSERK!"} },

    { k:"d_blink",  s:"Sıçra",      f:"SIÇRAMA",       col:"§d", bg:0x2a103a, d:"Baktığın yere ışınlanır.",          cd:3000,  eng:"dash",   cfg:{type:"blink",range:30} },
    { k:"d_comet",  s:"Komet Dalış",f:"KOMET DALIŞI",  col:"§6", bg:0x3a2210, d:"Komet gibi öne dalar.",             cd:8000,  eng:"dash",   cfg:{type:"comet",dmg:18,dur:14,snd:"minecraft:entity.blaze.shoot"} },
    { k:"d_step",   s:"Gölge Adım", f:"GÖLGE ADIMI",   col:"§5", bg:0x2a1140, d:"Kısa menzil gölge ışınlanma.",      cd:3000,  eng:"dash",   cfg:{type:"blink",range:24} },

    { k:"s_swarm",  s:"Yüz Sürüsü", f:"YÜZ SÜRÜSÜ",    col:"§5", bg:0x2a1140, d:"12 küçük yüz düşmanı kovalar.",     cd:13000, eng:"summon", cfg:{count:12,dmg:8,life:40,snd:"minecraft:entity.bat.takeoff"} },
    { k:"s_clone",  s:"Klon Akını", f:"KLON AKINI",    col:"§5", bg:0x2a1140, d:"5 avatar klonu saldırır.",          cd:16000, eng:"summon", cfg:{count:5,dmg:14,life:45,useAvatar:true,snd:"minecraft:entity.evocation_illager.prepare_summon"} },
    { k:"s_guard",  s:"Avatar Bekçi",f:"AVATAR BEKÇİ", col:"§b", bg:0x10243a, d:"6 avatar bekçi düşmanı avlar.",     cd:16000, eng:"summon", cfg:{count:6,dmg:10,life:50,useAvatar:true,snd:"minecraft:block.beacon.activate"} },

    { k:"t_mine",   s:"Yüz Mayını", f:"YÜZ MAYINI",    col:"§c", bg:0x3a1414, d:"Yaklaşınca patlayan mayın.",        cd:9000,  eng:"trap",   cfg:{count:1,dmg:22,boomR:4,trigR:2.5,snd:"minecraft:block.note.bass"} },
    { k:"t_field",  s:"Mayın Tarla",f:"MAYIN TARLASI", col:"§c", bg:0x3a1414, d:"Etrafına mayın halkası döşer.",     cd:16000, eng:"trap",   cfg:{count:6,ringR:4,dmg:16,boomR:3.5,trigR:2.2,snd:"minecraft:block.note.bass"} },

    { k:"l_pillar", s:"Yüz Sütunu", f:"YÜZ SÜTUNU",    col:"§9", bg:0x101a3a, d:"Baktığın yerde yüz sütunu fışkırır.",cd:8000, eng:"pillar", cfg:{range:30,height:12,dmg:6,up:1.4,snd:"minecraft:entity.generic.explode"} },
    { k:"l_geyser", s:"Gayzer",     f:"GAYZER",        col:"§3", bg:0x101a3a, d:"Yüksek yüz gayzeri.",               cd:9000,  eng:"pillar", cfg:{range:35,height:14,dmg:8,up:1.6,snd:"minecraft:entity.generic.explode"} },

    { k:"w_wall",   s:"Kafa Duvarı",f:"KAFA DUVARI",   col:"§7", bg:0x24242a, d:"Önüne geçici cam duvar örer.",      cd:12000, eng:"wall",   cfg:{width:2,height:4,meta:11,dur:200} },
    { k:"w_fort",   s:"Kafa Kalesi",f:"KAFA KALESİ",   col:"§7", bg:0x24242a, d:"Büyük geçici kale duvarı.",         cd:16000, eng:"wall",   cfg:{width:3,height:5,meta:14,dur:240} },

    { k:"g_inf",    s:"Sonsuzluk",  f:"SONSUZLUK",     col:"§b", bg:0x103a2a, d:"Hasar reddi (aç/kapat).",           cd:1000,  eng:"toggle", cfg:{effect:"resistance",amp:5} },
    { k:"g_invis",  s:"Görünmezlik",f:"GÖRÜNMEZLİK",   col:"§7", bg:0x24242a, d:"Görünmez ol (aç/kapat).",           cd:1000,  eng:"toggle", cfg:{effect:"invisibility",amp:0} },
    { k:"g_glory",  s:"İhtişam",    f:"İHTİŞAM",       col:"§e", bg:0x3a3410, d:"Sürekli güç (aç/kapat).",           cd:1000,  eng:"toggle", cfg:{effect:"strength",amp:2} },

    { k:"z_domain", s:"Kara Alan",  f:"KARA ALAN",     col:"§5", bg:0x1a0a2a, d:"İçeri gireni ezen kara alan.",      cd:50000, eng:"domain", cfg:{radius:9,dur:120,dmg:4,avatar:true,potions:["slowness","blindness","weakness"]} },
    { k:"z_sun",    s:"Mahşer",     f:"MAHŞER GÜNEŞİ", col:"§e", bg:0x3a2a10, d:"Dev güneş alandaki herkesi ışınlar.",cd:55000,eng:"sun",    cfg:{radius:16,dur:80,dmg:14,height:18} },
    { k:"z_chakra", s:"Yüz Çarkı",  f:"YÜZ ÇARKI",     col:"§b", bg:0x10243a, d:"Gidip gelen yüz çarkı.",            cd:7000,  eng:"boomerang",cfg:{range:24,dmg:12} }
];

// =====================================================================
//  ENTRY
// =====================================================================
function main(c) {
    var p = c.getPlayer();
    if (!p) return;

    if (p.isSneaking()) {
        openMenu(c);          // EĞİL + SAĞ TIK -> seçim menüsü
    } else {
        castSelected(c);      // DÜZ SAĞ TIK   -> seçili yeteneği kullan
    }
}

function castSelected(c) {
    var p = c.getPlayer();
    if (!p) return;

    var idx = p.getStates().getNumber("bk_skill");
    if (idx < 1 || idx > SKILLS.length) { idx = 1; p.getStates().setNumber("bk_skill", 1); }

    var sk = SKILLS[idx - 1];
    if (sk && sk.eng) { runEngine(c, sk); return; }   // 41-100: motor tabanlı

    switch (idx) {                                     // 1-40: özel fonksiyonlar
        case 1:  cast_headcannon(c); break;
        case 2:  cast_apocalypse(c); break;
        case 3:  cast_lightning(c);  break;
        case 4:  cast_detonation(c); break;
        case 5:  cast_meteor(c);     break;
        case 6:  cast_blackhole(c);  break;
        case 7:  cast_repulse(c);    break;
        case 8:  cast_tornado(c);    break;
        case 9:  cast_freeze(c);     break;
        case 10: cast_slam(c);       break;
        case 11: toggle_infinity(c); break;
        case 12: cast_heal(c);       break;
        case 13: cast_drain(c);      break;
        case 14: cast_haste(c);      break;
        case 15: cast_blink(c);      break;
        case 16: cast_rocket(c);     break;
        case 17: cast_guardians(c);  break;
        case 18: cast_clones(c);     break;
        case 19: cast_wall(c);       break;
        case 20: cast_domain(c);     break;
        case 21: cast_shield(c);     break;
        case 22: cast_mine(c);       break;
        case 23: cast_lasereyes(c);  break;
        case 24: cast_titan(c);      break;
        case 25: cast_supernova(c);  break;
        case 26: cast_pillar(c);     break;
        case 27: cast_decoy(c);      break;
        case 28: cast_saturn(c);     break;
        case 29: cast_tsunami(c);    break;
        case 30: cast_swarm(c);      break;
        case 31: cast_boomerang(c);  break;
        case 32: cast_mark(c);       break;
        case 33: cast_disc(c);       break;
        case 34: cast_avatarrain(c); break;
        case 35: cast_cage(c);       break;
        case 36: cast_gravity(c);    break;
        case 37: cast_minefield(c);  break;
        case 38: cast_comet(c);      break;
        case 39: cast_totem(c);      break;
        case 40: cast_judgement(c);  break;
    }
}

// =====================================================================
//  MENÜ  (Gojo tarzı, ad: BARIŞ KESER)
// =====================================================================
function openMenu(c) {
    var p = c.getPlayer();
    if (!p) return;

    var N = SKILLS.length, PER = 30, pages = Math.ceil(N / PER);
    var page = p.getStates().getNumber("bk_page");
    if (page < 0) page = 0;
    if (page >= pages) page = pages - 1;
    if (page < 0) page = 0;
    p.getStates().setNumber("bk_page", page);

    var cur = p.getStates().getNumber("bk_skill");
    if (cur < 1 || cur > N) cur = 1;

    var ui = mappet.createUI(c, "menuHandler").background();

    // --- Başlık + sayfa göstergesi ---
    ui.label("§e§l⚡ §6§lB A R I Ş   K E S E R §e§l⚡")
        .rx(0.5).y(12).w(700).anchorX(0.5).labelAnchor(0.5, 0.5).color(0xffd54a);
    ui.label("§7Sayfa §f" + (page + 1) + "§7/§f" + pages + "   §8•   §7Eğil+Sağ: §fSeç §8| §7Sağ: §fKullan   §8•   §f" + N + " yetenek")
        .rx(0.5).y(30).w(700).anchorX(0.5).labelAnchor(0.5, 0.5).color(0x99aabb);

    // --- 6 sütunlu ızgara, bu sayfanın dilimi (30 buton) ---
    var cols = 6, bw = 74, bh = 20, gx = 6, gy = 4, top = 48;
    var left = -((cols * bw + (cols - 1) * gx) / 2);

    var startI = page * PER + 1, endI = Math.min(N, (page + 1) * PER);
    for (var i = startI; i <= endI; i++) {
        var slot = i - startI;
        var r = Math.floor(slot / cols), col = slot % cols;
        var btn = ui.button("").id("s" + i)
            .rx(0.5, left + col * (bw + gx)).y(top + r * (bh + gy))
            .wh(bw, bh).anchorX(0);
        styleButton(btn, i, (i === cur), p);
        var m = SKILLS[i - 1];
        btn.tooltip(m.col + "§l" + i + ". " + m.f + "\n§7" + m.d + "\n§8Bekleme: " + (m.cd / 1000) + " sn");
    }

    var gb = top + 5 * (bh + gy);   // 5 satırlık sabit alt hiza

    // --- Sayfa gezinme ---
    ui.button("§e◀ Önceki").id("prev")
        .rx(0.5, left).y(gb + 6).wh(110, 22).anchorX(0).background(0x222a3a)
        .tooltip("§7Önceki sayfa");
    ui.button("§eSonraki ▶").id("next")
        .rx(0.5, left + cols * (bw + gx) - 110).y(gb + 6).wh(110, 22).anchorX(0).background(0x222a3a)
        .tooltip("§7Sonraki sayfa");

    // --- Seçili göstergesi ---
    ui.label(selLabel(cur)).id("sel")
        .rx(0.5).y(gb + 34).w(700).anchorX(0.5).labelAnchor(0.5, 0.5).color(0xffffff);

    // --- Avatar önizleme (ızgaranın sağında) ---
    try {
        var mc = ui.morph(mappet.createMorph(AVATAR_NBT))
            .rx(0.5, left + cols * (bw + gx) + 12).y(top - 2).wh(80, 150);
        try { mc.rotation(-4, 0); } catch (e2) {}
        try { mc.distance(40); } catch (e3) {}
    } catch (e) {}

    // --- Kapat ---
    ui.icon("close").id("close").rx(1, -30).y(8).wh(20, 20);

    p.openUI(ui);
}

function menuHandler(c) {
    var p = c.getPlayer();
    if (!p) return;
    var ctx = p.getUIContext();
    if (!ctx) return;

    var last = ctx.getLast();
    if (last === "close") { p.closeUI(); return; }

    var N = SKILLS.length, PER = 30, pages = Math.ceil(N / PER);

    // Sayfa değiştir -> menüyü yeniden çiz
    if (last === "prev" || last === "next") {
        var pg = p.getStates().getNumber("bk_page");
        pg += (last === "next" ? 1 : -1);
        if (pg < 0) pg = 0;
        if (pg >= pages) pg = pages - 1;
        p.getStates().setNumber("bk_page", pg);
        openMenu(c);
        return;
    }

    // Yetenek seç
    if (last && last.charAt(0) === "s" && last.length > 1) {
        var n = parseInt(last.substring(1), 10);
        if (n >= 1 && n <= N) {
            p.getStates().setNumber("bk_skill", n);
            var page = p.getStates().getNumber("bk_page");
            var startI = page * PER + 1, endI = Math.min(N, (page + 1) * PER);
            for (var i = startI; i <= endI; i++) {
                var b = ctx.get("s" + i);
                if (b) styleButton(b, i, (i === n), p);
            }
            var sel = ctx.get("sel");
            if (sel) sel.label(selLabel(n));
            p.playStaticSound("minecraft:block.note.harp", 0.7, 1.6);
        }
    }
}

function styleButton(btn, i, selected, p) {
    var m = SKILLS[i - 1];
    // Sonsuzluk açık mı? (11) -> yeşil "AÇIK"
    if (i === 11 && p && p.getStates().getNumber("bk_inf") > 0) {
        btn.label("§a§l11 Sonsuzluk✔");
        btn.background(selected ? 0x1f8a4a : 0x0f5a2a);
        return;
    }
    if (selected) {
        btn.label("§a§l" + i + " " + m.s + " ✔");
        btn.background(0x1f6e3a);
    } else {
        btn.label(m.col + "§l" + i + " §r" + m.col + m.s);
        btn.background(m.bg);
    }
}

function selLabel(n) {
    var m = SKILLS[n - 1];
    return "§fSeçili Yetenek:  " + m.col + "§l" + n + " — " + m.f;
}

// =====================================================================
//  ORTAK YARDIMCILAR
// =====================================================================
function nowMs() { return Date.now(); }

function metaOf(key) {
    for (var i = 0; i < SKILLS.length; i++) if (SKILLS[i].k === key) return SKILLS[i];
    return { f: key, cd: 1000 };
}

// Cooldown + çift tetik (iki el) koruması tek kapıda
function guard(p, key) {
    var meta = metaOf(key);
    var now = nowMs();
    var until = p.getStates().getNumber("bk_cd_" + key);
    if (until - now > 0) {
        var s = ((until - now) / 1000).toFixed(1);
        p.sendActionBar("§7[Barış Keser] §c" + meta.f + " §7bekleme §8(" + s + " sn)");
        return true;
    }
    p.getStates().setNumber("bk_cd_" + key, now + meta.cd);
    return false;
}

function title(p, t, sub) {
    p.sendTitleDurations(2, 24, 8);
    p.sendTitle(t);
    if (sub) p.sendSubtitle(sub);
}

function fx(w, name, x, y, z, n, dx, dy, dz, sp) {
    var t = mappet.getParticleType(name);
    if (t) w.spawnParticles(t, true, x, y, z, n, dx, dy, dz, sp);
}

// --- Kafa görseli morph (bariskafa.png), ölçeğe göre, önbellekli ---
var _heads = {};
function head(scale) {
    var k = Math.round(scale * 10) / 10;
    if (k < 0.1) k = 0.1;
    var key = "" + k;
    if (!_heads[key]) {
        var s = k.toFixed(2);
        _heads[key] = mappet.createMorph(
            '{RemoveParentSpace:1b,FacingMode:"lookat_xyz",Pose:{S:[' + s + 'f,' + s + 'f,' + s + 'f]},'
            + 'Billboard:1b,Texture:"' + FACE_URL + '",Name:"blockbuster.image",ForcedSettings:0b}'
        );
    }
    return _heads[key];
}
function showHead(w, x, y, z, scale, exp) {
    w.displayMorph(head(scale), exp, x, y, z, 0, 0, 96, null);
}

// --- Avatar morph (blockbuster.eyes/fred), önbellekli ---
var _ava = null;
function avatar() {
    if (!_ava) _ava = mappet.createMorph(AVATAR_NBT);
    return _ava;
}
function showAvatar(w, x, y, z, yaw, exp) {
    w.displayMorph(avatar(), exp, x, y, z, yaw, 0, 96, null);
}
function yawTo(dx, dz) { return (Math.atan2(-dx, dz) * 180 / Math.PI); }

function dist3(ax, ay, az, bx, by, bz) {
    var dx = ax - bx, dy = ay - by, dz = az - bz;
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

// Bakışa dik eksenler (right + up)
function lookBasis(look) {
    var lx = look.x, ly = look.y, lz = look.z;
    var hor = Math.sqrt(lx * lx + lz * lz);
    var rx, rz;
    if (hor < 0.001) { rx = 1; rz = 0; }
    else { rx = lz / hor; rz = -lx / hor; }
    var ux = ly * rz;
    var uy = lz * rx - lx * rz;
    var uz = -ly * rx;
    return { lx: lx, ly: ly, lz: lz, rx: rx, rz: rz, ux: ux, uy: uy, uz: uz };
}

// Nişan noktası — baktığın yer (rayTrace), olmazsa bakış vektörü izdüşümü
function aimPoint(p, dist) {
    var pos = p.getPosition(), look = p.getLook(), eh = p.getEyeHeight();
    var fb = { x: pos.x + look.x * dist, y: pos.y + eh + look.y * dist, z: pos.z + look.z * dist, hit: false };
    try {
        var r = p.rayTrace(dist);
        if (r) {
            var h = r.getHitPosition();
            if (h) return { x: h.x, y: h.y, z: h.z, hit: (r.isBlock && r.isBlock()) ? true : false };
        }
    } catch (e) {}
    return fb;
}

// Yakındaki canlı düşmanlar (caster hariç) -> JS dizisi
function enemies(w, x, y, z, r, caster) {
    var out = [];
    var list = w.getEntities(x, y, z, r);
    for (var i = 0; i < list.size(); i++) {
        var e = list.get(i);
        if (e.isSame(caster)) continue;
        if (!e.isLivingBase()) continue;
        out.push(e);
    }
    return out;
}

// Hasar — mümkünse oyuncuya atfederek (kill credit)
function hurt(e, amount, caster) {
    try { if (typeof e.damageAs === "function") { e.damageAs(caster, amount); return; } } catch (err) {}
    try { e.damage(amount); } catch (err) {}
}

// Görsel patlama (kendine zarar VERMEZ — gerçek explode kullanmaz)
function boom(w, x, y, z, r, rgb) {
    if (!rgb) rgb = [1.0, 0.55, 0.15];                 // varsayılan: sıcak patlama rengi
    showHead(w, x, y, z, Math.max(2.5, r * 0.8), 4);   // her patlamada Barış'ın yüzü belirir
    fx(w, "hugeexplosion", x, y, z, Math.max(1, Math.round(r / 3)), 0.1 * r, 0.1 * r, 0.1 * r, 0.04);
    fx(w, "largeexplode",  x, y, z, Math.round(r * 2), 0.4 * r, 0.4 * r, 0.4 * r, 0.05);
    fx(w, "largesmoke",    x, y, z, Math.round(r * 12), 0.4 * r, 0.4 * r, 0.4 * r, 0.04);
    fx(w, "flame",         x, y, z, Math.round(r * 6), 0.3 * r, 0.3 * r, 0.3 * r, 0.05);
    dust(w, x, y, z, rgb, Math.round(r * 6), r * 0.5);                     // temalı renkli toz
    ringDust(w, x, y, z, r * 0.9, rgb, Math.max(12, Math.round(r * 4)));   // temiz renkli şok halkası
    w.playSound("minecraft:entity.generic.explode", x, y, z, Math.min(4, 1 + r * 0.3), 0.9);
}

// =====================================================================
//  1) KAFA TOPU — hızlı kafa mermisi
// =====================================================================
function cast_headcannon(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "headcannon")) return;
    var w = c.getWorld(), look = p.getLook(), pos = p.getPosition(), eh = p.getEyeHeight();
    var sx = pos.x + look.x * 1.5, sy = pos.y + eh + look.y * 1.5, sz = pos.z + look.z * 1.5;

    title(p, "§b§lKAFA TOPU", "§7fırlat!");
    w.playSound("minecraft:entity.blaze.shoot", sx, sy, sz, 1.4, 1.2);
    w.playSound("minecraft:entity.firework.launch", sx, sy, sz, 1.0, 1.0);

    var sp = 1.7, maxd = 46, t = 0;
    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer();
        var d = t * sp;
        var x = sx + look.x * d, y = sy + look.y * d, z = sz + look.z * d;
        if (d >= maxd) { boom(ww, x, y, z, 2.5); return; }

        showHead(ww, x, y, z, 2.6, 3);
        fx(ww, "flame",  x, y, z, 8, 0.2, 0.2, 0.2, 0.02);
        fx(ww, "endRod", x, y, z, 6, 0.15, 0.15, 0.15, 0.02);
        fx(ww, "portal", x, y, z, 6, 0.2, 0.2, 0.2, 0.04);

        var es = enemies(ww, x, y, z, 3.0, caster);
        if (es.length > 0) {
            for (var i = 0; i < es.length; i++) {
                hurt(es[i], 20, caster);
                es[i].addMotion(look.x * 1.4, look.y * 1.0 + 0.3, look.z * 1.4);
                es[i].setFallDistance(0);
            }
            boom(ww, x, y, z, 3.0);
            return;
        }
        if (t % 2 === 0) ww.playSound("minecraft:entity.blaze.burn", x, y, z, 0.6, 0.8);
        t++; ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}

// =====================================================================
//  2) KIYAMET IŞINI — dev kafa ışını (ultimate)
// =====================================================================
function cast_apocalypse(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "apocalypse")) return;
    var w = c.getWorld(), look = p.getLook(), pos = p.getPosition(), eh = p.getEyeHeight();
    var bx = lookBasis(look);
    var cx = pos.x + look.x * 3, cy = pos.y + eh + look.y * 3, cz = pos.z + look.z * 3;

    title(p, "§5§lKIYAMET", "§dIŞINI");
    w.playSound("minecraft:entity.elder_guardian.curse", cx, cy, cz, 3, 0.5);
    w.playSound("minecraft:block.portal.trigger", cx, cy, cz, 3, 0.7);
    try { atmosphere(c, p, 40, BK_SKY_URL, [0.40, 0.10, 0.55]); } catch (eA) {}

    var CH = 25, t = 0;
    function charge(ctx) {
        var ww = ctx.getWorld();
        if (t >= CH) {
            ww.playSound("minecraft:entity.lightning.thunder", cx, cy, cz, 6, 0.7);
            ww.playSound("minecraft:entity.wither.spawn", cx, cy, cz, 5, 0.6);
            fx(ww, "hugeexplosion", cx, cy, cz, 4, 0.2, 0.2, 0.2, 0.1);
            ctx.scheduleScript(1, beam);
            return;
        }
        var ang = t * 0.6, prog = t / CH, rad = 6 * (1 - prog * 0.6);
        for (var sgi = 0; sgi < 3; sgi++) {
            var o = sgi * (Math.PI * 2 / 3);
            showHead(ww, cx + Math.cos(ang + o) * rad, cy + Math.sin(t * 0.3 + o) * (rad * 0.4), cz + Math.sin(ang + o) * rad, 1.6, 3);
            fx(ww, "portal", cx + Math.cos(ang + o) * rad, cy, cz + Math.sin(ang + o) * rad, 4, 0.1, 0.1, 0.1, 0.02);
            var o2 = o + Math.PI / 3;
            showHead(ww, cx + Math.cos(ang + o2) * rad, cy - Math.sin(t * 0.3 + o2) * (rad * 0.4), cz + Math.sin(ang + o2) * rad, 1.6, 3);
            fx(ww, "reddust", cx + Math.cos(ang + o2) * rad, cy, cz + Math.sin(ang + o2) * rad, 5, 0.1, 0.1, 0.1, 0);
        }
        if (t > CH * 0.6) {
            showHead(ww, cx, cy, cz, 1 + (prog - 0.6) * 8, 2);
            fx(ww, "dragonbreath", cx, cy, cz, 30, 0.4, 0.4, 0.4, 0.02);
        }
        if (t % 6 === 0) ww.playSound("minecraft:block.portal.ambient", cx, cy, cz, 2, 0.5 + prog * 1.5);
        t++; ctx.scheduleScript(1, charge);
    }

    var pt = 0, px = cx, py = cy, pz = cz, fsp = 2.6, MAX = 84, nextEx = 16;
    function beam(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer();
        px += look.x * fsp; py += look.y * fsp; pz += look.z * fsp;
        var dist = pt * fsp;

        showHead(ww, px, py, pz, 7.0, 3);
        fx(ww, "dragonbreath", px, py, pz, 120, 2.5, 2.5, 2.5, 0.05);
        fx(ww, "portal",       px, py, pz, 90, 2.5, 2.5, 2.5, 0.4);
        fx(ww, "witchMagic",   px, py, pz, 60, 3, 3, 3, 0.06);

        for (var i = 0; i < 8; i++) {
            var a = (i / 8) * Math.PI * 2 + pt * 0.3;
            showHead(ww,
                px + (bx.rx * Math.cos(a) + bx.ux * Math.sin(a)) * 4.5,
                py + (bx.uy * Math.sin(a)) * 4.5,
                pz + (bx.rz * Math.cos(a) + bx.uz * Math.sin(a)) * 4.5, 1.4, 2);
        }

        var es = enemies(ww, px, py, pz, 14, caster);
        for (var k = 0; k < es.length; k++) {
            var ep = es[k].getPosition();
            if (dist3(px, py, pz, ep.x, ep.y + 0.9, ep.z) < 8) es[k].kill();
            else hurt(es[k], 200, caster);
            es[k].setFallDistance(0);
        }

        if (dist >= nextEx) {
            boom(ww, px, py, pz, 8.0);
            fx(ww, "hugeexplosion", px, py, pz, 6, 1, 1, 1, 0.1);
            fx(ww, "largesmoke", px, py, pz, 200, 5, 5, 5, 0.08);
            ww.playSound("minecraft:entity.lightning.thunder", px, py, pz, 6, 0.5);
            nextEx += 16;
        }
        if (pt % 2 === 0) ww.playSound("minecraft:entity.wither.shoot", px, py, pz, 3, 0.4);
        if (dist >= MAX) { boom(ww, px, py, pz, 9.0, [0.55, 0.20, 0.70]); try { clearAtmosphere(ctx, caster, 60); } catch (eA) {} return; }
        pt++; ctx.scheduleScript(1, beam);
    }
    c.scheduleScript(1, charge);
}

// =====================================================================
//  3) YILDIRIM — baktığın noktaya
// =====================================================================
function cast_lightning(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "lightning")) return;
    var a = aimPoint(p, 60);
    title(p, "§e§lYILDIRIM", "§6çarpış!");

    var topY = a.y + 26, steps = 10;
    for (var sgi = 0; sgi <= steps; sgi++) {
        (function (st) {
            c.scheduleScript(st, function (cc) {
                var ww = cc.getWorld();
                var yy = topY - (topY - a.y) * (st / steps);
                showHead(ww, a.x, yy, a.z, 2.0, 2);
                fx(ww, "endRod",        a.x, yy, a.z, 14, 0.15, 0.15, 0.15, 0.02);
                fx(ww, "reddust",       a.x, yy, a.z, 10, 0.2, 0.5, 0.2, 0);
                fx(ww, "fireworksSpark", a.x, yy, a.z, 10, 0.2, 0.4, 0.2, 0.05);
            });
        })(sgi);
    }
    c.scheduleScript(steps + 1, function (cc) {
        var ww = cc.getWorld(), caster = cc.getPlayer();
        ww.playSound("minecraft:entity.lightning.thunder", a.x, a.y, a.z, 6, 0.8);
        ww.playSound("minecraft:entity.lightning.impact", a.x, a.y, a.z, 4, 1.0);
        boom(ww, a.x, a.y, a.z, 2.5);
        fx(ww, "hugeexplosion", a.x, a.y, a.z, 2, 0, 0, 0, 0);
        var es = enemies(ww, a.x, a.y, a.z, 4.5, caster);
        for (var i = 0; i < es.length; i++) { hurt(es[i], 18, caster); es[i].setBurning(2); }
    });
}

// =====================================================================
//  4) PATLAMA — baktığın noktada
// =====================================================================
function cast_detonation(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "detonation")) return;
    var w = c.getWorld(), a = aimPoint(p, 50);
    title(p, "§6§lPATLAMA", "§eBOOM!");

    showHead(w, a.x, a.y, a.z, 3.0, 4);
    boom(w, a.x, a.y, a.z, 4.0);
    fx(w, "hugeexplosion", a.x, a.y, a.z, 3, 0.3, 0.3, 0.3, 0.1);
    fx(w, "largeexplode",  a.x, a.y, a.z, 12, 1.5, 1.5, 1.5, 0.05);
    fx(w, "flame",         a.x, a.y, a.z, 40, 1.5, 1.5, 1.5, 0.1);

    var es = enemies(w, a.x, a.y, a.z, 6, p);
    for (var i = 0; i < es.length; i++) {
        var ep = es[i].getPosition();
        var dx = ep.x - a.x, dy = (ep.y + 0.9) - a.y, dz = ep.z - a.z;
        var d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.01;
        hurt(es[i], 25, p);
        es[i].addMotion((dx / d) * 1.6, (dy / d) * 1.0 + 0.5, (dz / d) * 1.6);
        es[i].setFallDistance(0);
    }
}

// =====================================================================
//  5) KAFA YAĞMURU — gökten meteorlar
// =====================================================================
function cast_meteor(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "meteor")) return;
    var w = c.getWorld(), a = aimPoint(p, 50);
    title(p, "§c§lKAFA YAĞMURU", "§4gökten!");
    w.playSound("minecraft:entity.wither.spawn", a.x, a.y, a.z, 2, 0.6);

    var N = 8, steps = 12;
    for (var m = 0; m < N; m++) {
        (function (idx) {
            var ox = a.x + (Math.random() - 0.5) * 10;
            var oz = a.z + (Math.random() - 0.5) * 10;
            var topY = a.y + 22 + Math.random() * 4;
            var delay = idx * 4;
            for (var sgi = 0; sgi <= steps; sgi++) {
                (function (st) {
                    c.scheduleScript(delay + st, function (cc) {
                        var ww = cc.getWorld();
                        var yy = topY - (topY - a.y) * (st / steps);
                        showHead(ww, ox, yy, oz, 2.2, 2);
                        fx(ww, "flame",     ox, yy, oz, 8, 0.2, 0.2, 0.2, 0.02);
                        fx(ww, "largesmoke", ox, yy, oz, 6, 0.2, 0.2, 0.2, 0.02);
                    });
                })(sgi);
            }
            c.scheduleScript(delay + steps + 1, function (cc) {
                var ww = cc.getWorld(), caster = cc.getPlayer();
                boom(ww, ox, a.y, oz, 3.0);
                var es = enemies(ww, ox, a.y, oz, 3.5, caster);
                for (var i = 0; i < es.length; i++) { hurt(es[i], 14, caster); es[i].setFallDistance(0); }
            });
        })(m);
    }
}

// =====================================================================
//  6) KARA DELİK — vakum + ezme
// =====================================================================
function cast_blackhole(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "blackhole")) return;
    var w = c.getWorld(), a = aimPoint(p, 40);
    title(p, "§8§lKARA DELİK", "§7her şeyi yutar");
    w.playSound("minecraft:entity.wither.ambient", a.x, a.y, a.z, 3, 0.3);

    var t = 0, DUR = 70;
    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer();
        if (t >= DUR) {
            boom(ww, a.x, a.y, a.z, 5.0);
            fx(ww, "hugeexplosion", a.x, a.y, a.z, 3, 0, 0, 0, 0);
            var fes = enemies(ww, a.x, a.y, a.z, 6, caster);
            for (var i = 0; i < fes.length; i++) hurt(fes[i], 20, caster);
            return;
        }
        var pulse = 1.5 + Math.sin(t * 0.4) * 0.5;
        showHead(ww, a.x, a.y, a.z, pulse * 2.0, 2);
        for (var sgi = 0; sgi < 3; sgi++) {
            var aa = t * 0.5 + sgi * 2.1, rr = 4 * (1 - (t % 20) / 20);
            fx(ww, "portal", a.x + Math.cos(aa) * rr, a.y + Math.sin(t * 0.3 + sgi) * 1.5, a.z + Math.sin(aa) * rr, 6, 0.05, 0.05, 0.05, 0.02);
        }
        fx(ww, "dragonbreath", a.x, a.y, a.z, 30, 1.2, 1.2, 1.2, 0.04);
        fx(ww, "witchMagic",   a.x, a.y, a.z, 20, 1, 1, 1, 0.05);

        var es = enemies(ww, a.x, a.y, a.z, 10, caster);
        for (var k = 0; k < es.length; k++) {
            var ep = es[k].getPosition();
            var dx = a.x - ep.x, dy = a.y - (ep.y + 0.9), dz = a.z - ep.z;
            var d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.01;
            if (d < 1.6) hurt(es[k], 8, caster);
            else {
                var f = 0.55 * (1 - d / 10);
                es[k].addMotion((dx / d) * f, (dy / d) * f + 0.04, (dz / d) * f);
                es[k].setFallDistance(0);
            }
        }
        if (t % 8 === 0) ww.playSound("minecraft:block.portal.ambient", a.x, a.y, a.z, 1.5, 0.4);
        t++; ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}

// =====================================================================
//  7) İTİŞ — radyal savurma
// =====================================================================
function cast_repulse(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "repulse")) return;
    var w = c.getWorld(), pos = p.getPosition();
    var cx = pos.x, cy = pos.y + 1, cz = pos.z;
    title(p, "§f§lİTİŞ", "§7geri!");
    w.playSound("minecraft:entity.generic.explode", cx, cy, cz, 2, 1.4);
    w.playSound("minecraft:entity.player.attack.sweep", cx, cy, cz, 2, 0.8);

    var es = enemies(w, cx, cy, cz, 8, p);
    for (var i = 0; i < es.length; i++) {
        var ep = es[i].getPosition();
        var dx = ep.x - cx, dy = (ep.y + 0.5) - cy, dz = ep.z - cz;
        var d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.01;
        es[i].addMotion((dx / d) * 2.2, (dy / d) * 0.4 + 0.6, (dz / d) * 2.2);
        es[i].setFallDistance(0);
        hurt(es[i], 8, p);
    }
    for (var sgi = 0; sgi < 6; sgi++) {
        (function (st) {
            c.scheduleScript(st, function (cc) {
                var ww = cc.getWorld(), r = 1 + st * 1.3;
                for (var j = 0; j < 10; j++) {
                    var aa = (j / 10) * Math.PI * 2;
                    showHead(ww, cx + Math.cos(aa) * r, cy, cz + Math.sin(aa) * r, 1.4, 2);
                    fx(ww, "cloud", cx + Math.cos(aa) * r, cy, cz + Math.sin(aa) * r, 3, 0.1, 0.1, 0.1, 0.02);
                }
            });
        })(sgi);
    }
}

// =====================================================================
//  8) KASIRGA — havaya kaldırır
// =====================================================================
function cast_tornado(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "tornado")) return;
    var pos = p.getPosition();
    title(p, "§7§lKASIRGA", "§ffırtına!");
    var cx = pos.x, cz = pos.z, baseY = pos.y, t = 0, DUR = 60;

    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer();
        if (t >= DUR) return;
        for (var h = 0; h < 6; h++) {
            var yy = baseY + h * 1.1, rr = 1.0 + h * 0.4, aa = t * 0.6 + h * 1.0;
            showHead(ww, cx + Math.cos(aa) * rr, yy, cz + Math.sin(aa) * rr, 1.3, 2);
            fx(ww, "cloud", cx + Math.cos(aa) * rr, yy, cz + Math.sin(aa) * rr, 4, 0.1, 0.1, 0.1, 0.02);
            fx(ww, "smoke", cx + Math.cos(aa) * rr, yy, cz + Math.sin(aa) * rr, 3, 0.1, 0.1, 0.1, 0.02);
        }
        var es = enemies(ww, cx, baseY + 3, cz, 6, caster);
        for (var k = 0; k < es.length; k++) {
            var ep = es[k].getPosition();
            var dx = ep.x - cx, dz = ep.z - cz;
            var d = Math.sqrt(dx * dx + dz * dz) || 0.01;
            var tx = -dz / d, tz = dx / d;
            es[k].addMotion(tx * 0.4 - (dx / d) * 0.1, 0.35, tz * 0.4 - (dz / d) * 0.1);
            es[k].setFallDistance(0);
            if (t % 10 === 0) hurt(es[k], 4, caster);
        }
        if (t % 6 === 0) ww.playSound("minecraft:entity.ghast.shoot", cx, baseY + 2, cz, 0.6, 0.5);
        t++; ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}

// =====================================================================
//  9) DONMA — yerinde dondurur (lockPosition)
// =====================================================================
function cast_freeze(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "freeze")) return;
    var w = c.getWorld(), pos = p.getPosition();
    title(p, "§b§lDONMA", "§fbuz!");
    w.playSound("minecraft:block.glass.break", pos.x, pos.y, pos.z, 2, 0.6);
    w.playSound("minecraft:entity.elder_guardian.curse", pos.x, pos.y, pos.z, 1, 1.8);

    var slow = mappet.getPotion("slowness"), weak = mappet.getPotion("weakness"), fatg = mappet.getPotion("mining_fatigue");
    var es = enemies(w, pos.x, pos.y + 1, pos.z, 8, p);
    var frozen = [];
    for (var i = 0; i < es.length; i++) {
        var e = es[i], ep = e.getPosition();
        try { e.lockPosition(ep.x, ep.y, ep.z); var frot = e.getRotations(); e.lockRotation(frot.y, frot.x, frot.z); } catch (err) {}
        e.setMotion(0, 0, 0);
        if (slow) e.applyPotion(slow, 80, 250, false);
        if (weak) e.applyPotion(weak, 80, 5, false);
        if (fatg) e.applyPotion(fatg, 80, 5, false);
        frozen.push(e);
    }

    var t = 0, DUR = 70;
    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer();
        for (var i = 0; i < frozen.length; i++) {
            var e = frozen[i]; if (!e) continue;
            var ep; try { ep = e.getPosition(); } catch (er) { continue; }
            showHead(ww, ep.x, ep.y + e.getHeight() + 0.3, ep.z, 1.2, 2);
            fx(ww, "endRod", ep.x, ep.y + 1, ep.z, 8, 0.4, 0.6, 0.4, 0.01);
            fx(ww, "cloud",  ep.x, ep.y + 1, ep.z, 5, 0.3, 0.5, 0.3, 0.01);
            e.setMotion(0, -0.02, 0);
            if (t % 12 === 0) hurt(e, 3, caster);
        }
        t++;
        if (t >= DUR) {
            for (var j = 0; j < frozen.length; j++) { try { frozen[j].unlockPosition(); frozen[j].unlockRotation(); } catch (er) {} }
            ww.playSound("minecraft:block.glass.break", pos.x, pos.y, pos.z, 2, 1.2);
            return;
        }
        ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}

// =====================================================================
//  10) ÇEKİM TOKADI — çek, sonra yere çak
// =====================================================================
function cast_slam(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "slam")) return;
    var w = c.getWorld(), pos = p.getPosition();
    title(p, "§9§lÇEKİM TOKADI", "§bçekiliyor...");
    w.playSound("minecraft:block.beacon.activate", pos.x, pos.y, pos.z, 2, 0.6);

    var es = enemies(w, pos.x, pos.y + 1, pos.z, 9, p), t = 0;
    function pull(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer(), cp = caster.getPosition();
        if (t >= 12) {
            ww.playSound("minecraft:entity.generic.explode", cp.x, cp.y, cp.z, 3, 0.6);
            for (var i = 0; i < es.length; i++) {
                var e = es[i]; if (!e) continue;
                var ep; try { ep = e.getPosition(); } catch (er) { continue; }
                e.setMotion(0, -3.0, 0); e.setFallDistance(0);
                hurt(e, 16, caster);
                boom(ww, ep.x, ep.y, ep.z, 2.0);
            }
            return;
        }
        for (var k = 0; k < es.length; k++) {
            var e2 = es[k]; if (!e2) continue;
            var ep2; try { ep2 = e2.getPosition(); } catch (er) { continue; }
            var dx = cp.x - ep2.x, dy = (cp.y + 1) - ep2.y, dz = cp.z - ep2.z;
            var d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.01;
            e2.addMotion((dx / d) * 0.5, (dy / d) * 0.5 + 0.1, (dz / d) * 0.5);
            e2.setFallDistance(0);
            showHead(ww, ep2.x, ep2.y + e2.getHeight() + 0.3, ep2.z, 1.1, 2);
            fx(ww, "portal", ep2.x, ep2.y + 1, ep2.z, 5, 0.2, 0.2, 0.2, 0.05);
        }
        t++; ctx.scheduleScript(1, pull);
    }
    c.scheduleScript(1, pull);
}

// =====================================================================
//  11) SONSUZLUK — hasar reddi (toggle)
// =====================================================================
function toggle_infinity(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "infinity")) return;
    var st = p.getStates(), on = st.getNumber("bk_inf") > 0;
    var w = c.getWorld(), pp = p.getPosition();

    if (on) {
        st.setNumber("bk_inf", 0);
        st.setNumber("bk_inf_id", st.getNumber("bk_inf_id") + 1);
        try { p.executeCommand("effect @s resistance 0"); } catch (e) {}
        p.sendTitleDurations(1, 18, 6); p.sendTitle("§7§lSONSUZLUK"); p.sendSubtitle("§c§lKAPALI");
        w.playSound("minecraft:block.beacon.deactivate", pp.x, pp.y, pp.z, 1.2, 1);
        return;
    }
    var nid = st.getNumber("bk_inf_id") + 1;
    st.setNumber("bk_inf", 1); st.setNumber("bk_inf_id", nid);
    p.sendTitleDurations(1, 22, 8); p.sendTitle("§b§lSONSUZLUK"); p.sendSubtitle("§a§lAÇIK");
    w.playSound("minecraft:block.beacon.activate", pp.x, pp.y, pp.z, 1.5, 1.3);

    var infId = nid;
    function loop(ctx) {
        var pl = ctx.getPlayer(); if (!pl) return;
        var s = pl.getStates();
        if (s.getNumber("bk_inf") <= 0) return;
        if (s.getNumber("bk_inf_id") !== infId) return;
        try { pl.executeCommand("effect @s resistance 3 5 true"); } catch (e) {}
        var po = pl.getPosition(), ww = ctx.getWorld();
        showHead(ww, po.x, po.y + 1.3, po.z, 1.0, 6);
        fx(ww, "endRod", po.x, po.y + 1, po.z, 4, 0.5, 0.9, 0.5, 0.01);
        fx(ww, "enchantmenttable", po.x, po.y + 1, po.z, 6, 0.5, 0.9, 0.5, 0.6);
        ctx.scheduleScript(20, loop);
    }
    c.scheduleScript(1, loop);
}

// =====================================================================
//  12) ŞİFA — canı yenile
// =====================================================================
function cast_heal(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "heal")) return;
    var w = c.getWorld(), pos = p.getPosition();
    title(p, "§a§lŞİFA", "§2yenilen");
    w.playSound("minecraft:entity.player.levelup", pos.x, pos.y, pos.z, 1, 1.4);

    try { p.setHp(p.getMaxHp()); } catch (e) {}
    var reg = mappet.getPotion("regeneration"), abs = mappet.getPotion("absorption");
    if (reg) p.applyPotion(reg, 120, 1, false);
    if (abs) p.applyPotion(abs, 300, 1, false);

    var t = 0;
    function loop(ctx) {
        var ww = ctx.getWorld(), pl = ctx.getPlayer(); if (!pl) return;
        if (t >= 20) return;
        var po = pl.getPosition(), aa = t * 0.6;
        showHead(ww, po.x + Math.cos(aa) * 1.2, po.y + 1 + Math.sin(t * 0.4) * 0.3, po.z + Math.sin(aa) * 1.2, 1.0, 2);
        fx(ww, "heart",         po.x, po.y + 1.2, po.z, 3, 0.5, 0.6, 0.5, 0.0);
        fx(ww, "happyVillager", po.x, po.y + 1.0, po.z, 6, 0.5, 0.6, 0.5, 0.1);
        fx(ww, "endRod",        po.x, po.y + 0.2, po.z, 6, 0.5, 0.2, 0.5, 0.05);
        t++; ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}

// =====================================================================
//  13) CAN EMME — düşmandan can çal
// =====================================================================
function cast_drain(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "drain")) return;
    var w = c.getWorld(), pos = p.getPosition();
    title(p, "§4§lCAN EMME", "§cçek!");
    w.playSound("minecraft:entity.wither.hurt", pos.x, pos.y, pos.z, 1.5, 0.6);

    var es = enemies(w, pos.x, pos.y + 1, pos.z, 8, p), healed = 0;
    for (var i = 0; i < es.length; i++) {
        var e = es[i], ep = e.getPosition();
        hurt(e, 6, p); healed += 2;
        for (var s = 0; s <= 6; s++) {
            var f = s / 6;
            fx(w, "reddust",
                ep.x + (pos.x - ep.x) * f,
                (ep.y + 1) + ((pos.y + 1) - (ep.y + 1)) * f,
                ep.z + (pos.z - ep.z) * f, 2, 0.05, 0.05, 0.05, 0);
        }
        showHead(w, ep.x, ep.y + e.getHeight() + 0.3, ep.z, 1.0, 2);
    }
    if (healed > 0) {
        try { p.setHp(Math.min(p.getMaxHp(), p.getHp() + healed)); } catch (e) {}
        fx(w, "heart", pos.x, pos.y + 1.2, pos.z, 6, 0.5, 0.6, 0.5, 0);
        p.sendActionBar("§a+ " + healed + " §7can emildi");
    } else {
        p.sendActionBar("§7Yakında düşman yok");
    }
}

// =====================================================================
//  14) HIZ — hız / zıplama / hızlı kazma
// =====================================================================
function cast_haste(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "haste")) return;
    var w = c.getWorld(), pos = p.getPosition();
    title(p, "§e§lHIZ", "§6şimşek gibi");
    w.playSound("minecraft:entity.bat.takeoff", pos.x, pos.y, pos.z, 1, 1.6);

    var sp = mappet.getPotion("speed"), jb = mappet.getPotion("jump_boost"), ha = mappet.getPotion("haste");
    var dur = 240;
    if (sp) p.applyPotion(sp, dur, 2, false);
    if (jb) p.applyPotion(jb, dur, 2, false);
    if (ha) p.applyPotion(ha, dur, 2, false);

    for (var s = 0; s < 10; s++) {
        var aa = (s / 10) * Math.PI * 2;
        showHead(w, pos.x + Math.cos(aa) * 1.2, pos.y + 1, pos.z + Math.sin(aa) * 1.2, 1.1, 6);
    }
    fx(w, "crit", pos.x, pos.y + 1, pos.z, 30, 0.6, 0.8, 0.6, 0.1);
    p.sendActionBar("§e12 saniye boyunca hızlandın!");
}

// =====================================================================
//  15) IŞINLANMA — baktığın yere
// =====================================================================
function cast_blink(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "blink")) return;
    var w = c.getWorld(), pos = p.getPosition(), eh = p.getEyeHeight(), look = p.getLook();
    var a = aimPoint(p, 30);

    var dx = a.x, dy = a.y - eh, dz = a.z;
    if (a.hit) {
        // Bloğa çarptıysa: yüzeyden geri çekil; yere bakıyorsak üstüne in,
        // duvara bakıyorsak göz hizasından ayak hizasına in (zemine gömülme yok).
        dx = a.x - look.x * 0.9;
        dz = a.z - look.z * 0.9;
        dy = (look.y < -0.2) ? a.y + 0.1 : a.y - eh + 0.2;
    }

    var sxx = pos.x, syy = pos.y + eh, szz = pos.z;
    for (var s = 0; s <= 8; s++) {
        var f = s / 8;
        var tx = sxx + (a.x - sxx) * f, ty = syy + (a.y - syy) * f, tz = szz + (a.z - szz) * f;
        showHead(w, tx, ty, tz, 1.2, 4);
        fx(w, "portal", tx, ty, tz, 8, 0.2, 0.2, 0.2, 0.05);
    }
    w.playSound("minecraft:entity.endermen.teleport", pos.x, pos.y, pos.z, 1.2, 1.0);
    try { p.setPosition(dx, dy, dz); p.setFallDistance(0); } catch (e) {}
    var np = p.getPosition();
    w.playSound("minecraft:entity.endermen.teleport", np.x, np.y, np.z, 1.2, 1.0);
    fx(w, "portal", np.x, np.y + 1, np.z, 30, 0.4, 0.8, 0.4, 0.1);
    title(p, "§d§lIŞINLANMA", "");
}

// =====================================================================
//  16) ROKET — kendini havaya fırlat (düşme hasarı yok)
// =====================================================================
function cast_rocket(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "rocket")) return;
    var w = c.getWorld(), pos = p.getPosition();
    title(p, "§6§lROKET", "§euç!");
    boom(w, pos.x, pos.y, pos.z, 2.5);
    fx(w, "flame",     pos.x, pos.y, pos.z, 40, 0.5, 0.2, 0.5, 0.1);
    fx(w, "largesmoke", pos.x, pos.y, pos.z, 40, 0.6, 0.2, 0.6, 0.05);

    try { p.setMotion(0, 1.9, 0); p.setFallDistance(0); } catch (e) {}
    var es = enemies(w, pos.x, pos.y + 1, pos.z, 5, p);
    for (var i = 0; i < es.length; i++) { es[i].addMotion(0, 1.0, 0); hurt(es[i], 6, p); es[i].setFallDistance(0); }
    var res = mappet.getPotion("resistance"); if (res) p.applyPotion(res, 100, 4, false);

    var t = 0;
    function nofall(ctx) {
        var pl = ctx.getPlayer(); if (!pl) return;
        pl.setFallDistance(0);
        var po = pl.getPosition(), ww = ctx.getWorld();
        showHead(ww, po.x, po.y + 1.0, po.z, 1.4, 2);
        fx(ww, "flame", po.x, po.y, po.z, 6, 0.2, 0.2, 0.2, 0.02);
        t++;
        if (t < 90 && !pl.isOnGround()) ctx.scheduleScript(1, nofall);
        else pl.setFallDistance(0);
    }
    c.scheduleScript(3, nofall);
}

// =====================================================================
//  17) KORUYUCU AVATARLAR — etrafında dönen Barış Keser avatarları
// =====================================================================
function cast_guardians(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "guardians")) return;
    var st = p.getStates(), nid = st.getNumber("bk_guard_id") + 1;
    st.setNumber("bk_guard_id", nid);
    var pos = p.getPosition();
    title(p, "§b§lKORUYUCU AVATARLAR", "§3savunma");
    c.getWorld().playSound("minecraft:block.beacon.activate", pos.x, pos.y, pos.z, 1.5, 1.5);

    var t = 0, DUR = 140, gid = nid, COUNT = 4, gen0 = bkGen(p);
    function loop(ctx) {
        var pl = ctx.getPlayer(); if (!pl) return;
        if (pl.getStates().getNumber("bk_guard_id") !== gid) return;
        if (pl.getStates().getNumber("bk_gen") !== gen0) return;
        if (t >= DUR) return;
        var po = pl.getPosition(), ww = ctx.getWorld();
        var cy = po.y + 0.2, rr = 2.2, aa = t * 0.18;
        for (var g = 0; g < COUNT; g++) {
            var ga = aa + (g / COUNT) * Math.PI * 2;
            var gx = po.x + Math.cos(ga) * rr, gz = po.z + Math.sin(ga) * rr;
            showAvatar(ww, gx, cy, gz, yawTo(po.x - gx, po.z - gz) + 180, 2);
            fx(ww, "endRod", gx, cy + 1, gz, 2, 0.05, 0.05, 0.05, 0.01);
            var es = enemies(ww, gx, cy + 1, gz, 2.2, pl);
            for (var i = 0; i < es.length; i++) {
                hurt(es[i], 5, pl);
                var ep = es[i].getPosition();
                es[i].addMotion((ep.x - po.x) * 0.12, 0.15, (ep.z - po.z) * 0.12);
            }
        }
        if (t % 20 === 0) ww.playSound("minecraft:block.beacon.ambient", po.x, po.y, po.z, 0.5, 1.6);
        t++; ctx.scheduleScript(2, loop);
    }
    c.scheduleScript(1, loop);
}

// =====================================================================
//  18) KLON ORDUSU — düşmana saldıran Barış Keser klonları
// =====================================================================
function cast_clones(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "clones")) return;
    var w = c.getWorld(), pos = p.getPosition();
    title(p, "§5§lKLON ORDUSU", "§dsaldır!");
    w.playSound("minecraft:entity.evocation_illager.prepare_summon", pos.x, pos.y, pos.z, 2, 1.0);

    var N = 5;
    for (var m = 0; m < N; m++) {
        (function (idx) {
            var ang = (idx / N) * Math.PI * 2;
            var hx = pos.x + Math.cos(ang) * 1.5, hy = pos.y + 0.2, hz = pos.z + Math.sin(ang) * 1.5;
            var t = 0;
            function fly(ctx) {
                var ww = ctx.getWorld(), caster = ctx.getPlayer();
                if (t >= 45) { boom(ww, hx, hy + 1, hz, 2.0); return; }
                var list = ww.getEntities(hx, hy, hz, 18), best = null, bd = 999;
                for (var i = 0; i < list.size(); i++) {
                    var e = list.get(i);
                    if (e.isSame(caster) || !e.isLivingBase()) continue;
                    var ep = e.getPosition();
                    var d = dist3(hx, hy + 1, hz, ep.x, ep.y + 0.9, ep.z);
                    if (d < bd) { bd = d; best = e; }
                }
                var yaw = 0;
                if (best) {
                    var ep2 = best.getPosition();
                    var dx = ep2.x - hx, dy = (ep2.y) - hy, dz = ep2.z - hz;
                    var d2 = Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.01;
                    var spd = 0.85;
                    hx += (dx / d2) * spd; hy += (dy / d2) * spd; hz += (dz / d2) * spd;
                    yaw = yawTo(dx, dz);
                    if (d2 < 1.8) { hurt(best, 14, caster); boom(ww, hx, hy + 1, hz, 2.0); return; }
                }
                showAvatar(ww, hx, hy, hz, yaw, 2);
                fx(ww, "portal", hx, hy + 1, hz, 5, 0.1, 0.1, 0.1, 0.03);
                t++; ctx.scheduleScript(1, fly);
            }
            c.scheduleScript(idx * 2 + 1, fly);
        })(m);
    }
}

// =====================================================================
//  19) KAFA DUVARI — geçici siper (otomatik geri alınır)
// =====================================================================
function cast_wall(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "wall")) return;
    var w = c.getWorld(), pos = p.getPosition(), look = p.getLook();
    title(p, "§7§lKAFA DUVARI", "§fsiper");
    var bx = lookBasis(look);

    var glass = mappet.createBlockState("minecraft:stained_glass", 11); // mavi cam
    var saved = [];
    for (var wdt = -2; wdt <= 2; wdt++) {
        for (var hgt = 0; hgt < 4; hgt++) {
            var bxi = Math.round(pos.x + look.x * 2 + bx.rx * wdt);
            var byi = Math.floor(pos.y) + hgt;
            var bzi = Math.round(pos.z + look.z * 2 + bx.rz * wdt);
            try {
                var cur = w.getBlock(bxi, byi, bzi);
                var id = cur.getBlockId();
                if (id === "minecraft:air" || id === "minecraft:tallgrass" || id === "minecraft:snow_layer") {
                    saved.push({ x: bxi, y: byi, z: bzi, s: cur });
                    w.setBlock(glass, bxi, byi, bzi);
                    showHead(w, bxi + 0.5, byi + 0.5, bzi + 0.5, 1.0, 200);
                }
            } catch (e) {}
        }
    }
    w.playSound("minecraft:block.glass.place", pos.x, pos.y, pos.z, 2, 0.8);

    c.scheduleScript(200, function (cc) {
        var ww = cc.getWorld();
        for (var i = 0; i < saved.length; i++) {
            var b = saved[i];
            try {
                if (ww.getBlock(b.x, b.y, b.z).getBlockId() === "minecraft:stained_glass")
                    ww.setBlock(b.s, b.x, b.y, b.z);
            } catch (e) {}
            fx(ww, "cloud", b.x + 0.5, b.y + 0.5, b.z + 0.5, 4, 0.2, 0.2, 0.2, 0.02);
        }
        ww.playSound("minecraft:block.glass.break", pos.x, pos.y, pos.z, 2, 1.0);
    });
}

// =====================================================================
//  20) ALAN HAKİMİYETİ — Barış Keser'in alanı (ultimate)
// =====================================================================
function cast_domain(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "domain")) return;
    var w = c.getWorld(), pos = p.getPosition();
    var cx = pos.x, cz = pos.z, cy = pos.y + 1.2, R = 9;

    p.sendTitleDurations(8, 40, 20);
    p.sendTitle("§5§lALAN HAKİMİYETİ");
    p.sendSubtitle("§d§lBARIŞ KESER");
    w.playSound("minecraft:entity.wither.spawn", cx, cy, cz, 4, 0.4);
    w.playSound("minecraft:block.portal.trigger", cx, cy, cz, 3, 0.5);
    try { atmosphere(c, p, R + 14, BK_SKY_URL, [0.45, 0.12, 0.60]); } catch (eA) {}

    var slow = mappet.getPotion("slowness"), blind = mappet.getPotion("blindness"),
        naus = mappet.getPotion("nausea"), weak = mappet.getPotion("weakness");
    var t = 0, EXP = 18, SUS = 120;

    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer();
        // Merkezde Barış Keser avatarı (alanın sahibi)
        showAvatar(ww, cx, pos.y, cz, (t * 6) % 360, 2);

        if (t < EXP) {
            domeHeadShell(ww, cx, cy, cz, R * (t / EXP), t * 0.2);
            if (t % 3 === 0) ww.playSound("minecraft:block.portal.ambient", cx, cy, cz, 2, 0.4 + (t / EXP));
            t++; ctx.scheduleScript(1, loop); return;
        }
        var stp = t - EXP;
        if (stp >= SUS) {
            ww.playSound("minecraft:entity.enderdragon.growl", cx, cy, cz, 4, 0.6);
            boom(ww, cx, cy, cz, 6, [0.45, 0.12, 0.60]);
            fx(ww, "largesmoke", cx, cy, cz, 160, 3, 3, 3, 0.1);
            try { clearAtmosphere(ctx, caster, R + 14); } catch (eA) {}
            return;
        }
        domeHeadShell(ww, cx, cy, cz, R, stp * 0.12);
        fx(ww, "endRod",     cx, cy, cz, 6, R * 0.6, R * 0.5, R * 0.6, 0);
        fx(ww, "witchMagic", cx, cy, cz, 8, R * 0.5, R * 0.5, R * 0.5, 0);
        if (stp % 20 === 0) ww.playSound("minecraft:block.portal.ambient", cx, cy, cz, 1.6, 0.4);

        var es = enemies(ww, cx, cy, cz, R, caster);
        for (var i = 0; i < es.length; i++) {
            var e = es[i], ep = e.getPosition();
            e.setMotion(0, -0.04, 0); e.setFallDistance(0);
            if (slow)  e.applyPotion(slow, 30, 250, false);
            if (blind) e.applyPotion(blind, 30, 1, false);
            if (naus)  e.applyPotion(naus, 30, 1, true);
            if (weak)  e.applyPotion(weak, 30, 250, false);
            showHead(ww, ep.x, ep.y + e.getHeight() + 0.4, ep.z, 1.2, 2);
            fx(ww, "enchantmenttable", ep.x, ep.y + 1, ep.z, 12, 0.6, 0.9, 0.6, 1.0);
            if (stp % 10 === 0) hurt(e, 4, caster);
        }
        t++; ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}

// Kafa kabuğu (küre yüzeyine kafa + portal partikülü)
function domeHeadShell(w, cx, cy, cz, R, twist) {
    var bands = 4;
    for (var b = 1; b < bands; b++) {
        var phi = (b / bands) * Math.PI - Math.PI / 2;
        var rr = R * Math.cos(phi), yy = cy + R * Math.sin(phi);
        var per = Math.max(4, Math.floor(rr * 1.2));
        for (var j = 0; j < per; j++) {
            var a = (j / per) * Math.PI * 2 + twist + b * 0.4;
            var x = cx + Math.cos(a) * rr, z = cz + Math.sin(a) * rr;
            if ((b + j) % 2 === 0) showHead(w, x, yy, z, 1.0, 2);
            fx(w, "portal", x, yy, z, 1, 0, 0, 0, 0);
        }
    }
}

// =====================================================================
//  21) KAFA KALKANI — yüz küresi savunma + iter
// =====================================================================
function cast_shield(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "shield")) return;
    var st = p.getStates(), nid = st.getNumber("bk_shield_id") + 1;
    st.setNumber("bk_shield_id", nid);
    var pos = p.getPosition();
    title(p, "§b§lKAFA KALKANI", "§3savunma");
    c.getWorld().playSound("minecraft:block.beacon.activate", pos.x, pos.y, pos.z, 1.5, 1.2);

    var res = mappet.getPotion("resistance"), t = 0, DUR = 120, sid = nid, gen0 = bkGen(p);
    function loop(ctx) {
        var pl = ctx.getPlayer(); if (!pl) return;
        if (pl.getStates().getNumber("bk_shield_id") !== sid) return;
        if (pl.getStates().getNumber("bk_gen") !== gen0) return;
        if (t >= DUR) return;
        var po = pl.getPosition(), ww = ctx.getWorld(), cy = po.y + 1.0;
        if (res) pl.applyPotion(res, 15, 2, false);
        for (var k = 0; k < 8; k++) {
            var a = t * 0.2 + (k / 8) * Math.PI * 2;
            showHead(ww, po.x + Math.cos(a) * 1.8, cy + Math.sin(t * 0.15 + k) * 0.8, po.z + Math.sin(a) * 1.8, 1.1, 2);
        }
        fx(ww, "endRod", po.x, cy, po.z, 4, 0.8, 0.8, 0.8, 0.01);
        var es = enemies(ww, po.x, cy, po.z, 2.4, pl);
        for (var i = 0; i < es.length; i++) {
            var ep = es[i].getPosition();
            var dx = ep.x - po.x, dz = ep.z - po.z, d = Math.sqrt(dx * dx + dz * dz) || 0.01;
            es[i].addMotion((dx / d) * 1.2, 0.3, (dz / d) * 1.2);
            hurt(es[i], 4, pl);
        }
        if (t % 20 === 0) ww.playSound("minecraft:block.beacon.ambient", po.x, po.y, po.z, 0.5, 1.4);
        t++; ctx.scheduleScript(2, loop);
    }
    c.scheduleScript(1, loop);
}

// =====================================================================
//  22) YÜZ MAYINI — yaklaşınca patlayan tuzak
// =====================================================================
function cast_mine(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "mine")) return;
    var w = c.getWorld(), pos = p.getPosition();
    var mx = pos.x, my = pos.y + 0.5, mz = pos.z;
    title(p, "§c§lYÜZ MAYINI", "§4tuzak kuruldu");
    w.playSound("minecraft:block.note.bass", mx, my, mz, 1, 0.6);

    var t = 0, LIFE = 200;
    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer();
        showHead(ww, mx, my, mz, 1.6 + Math.sin(t * 0.3) * 0.2, 2);
        fx(ww, "reddust", mx, my, mz, 3, 0.2, 0.05, 0.2, 0);
        if (t % 10 === 0) fx(ww, "flame", mx, my, mz, 2, 0.1, 0.1, 0.1, 0.01);
        if (enemies(ww, mx, my, mz, 2.5, caster).length > 0) {
            boom(ww, mx, my + 0.5, mz, 4.5);
            var hes = enemies(ww, mx, my, mz, 5, caster);
            for (var i = 0; i < hes.length; i++) {
                var ep = hes[i].getPosition();
                var dx = ep.x - mx, dy = ep.y - my, dz = ep.z - mz, d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.01;
                hurt(hes[i], 22, caster);
                hes[i].addMotion((dx / d) * 1.2, 0.7, (dz / d) * 1.2);
                hes[i].setFallDistance(0);
            }
            return;
        }
        t++;
        if (t < LIFE) ctx.scheduleScript(2, loop);
        else fx(ww, "smoke", mx, my, mz, 10, 0.2, 0.2, 0.2, 0.02);
    }
    c.scheduleScript(1, loop);
}

// =====================================================================
//  23) LAZER GÖZLER — baktığını yakan sürekli ışın
// =====================================================================
function cast_lasereyes(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "lasereyes")) return;
    title(p, "§e§lLAZER GÖZLER", "§6yak!");
    var t = 0, DUR = 40;
    function loop(ctx) {
        var pl = ctx.getPlayer(); if (!pl) return;
        if (t >= DUR) return;
        var ww = ctx.getWorld(), pos = pl.getPosition(), eh = pl.getEyeHeight(), look = pl.getLook();
        var ox = pos.x + look.x * 0.6, oy = pos.y + eh, oz = pos.z + look.z * 0.6;
        showHead(ww, ox, oy, oz, 1.2, 2);
        for (var s = 1; s <= 24; s++) {
            var bxp = ox + look.x * s, byp = oy + look.y * s, bzp = oz + look.z * s;
            fx(ww, "reddust", bxp, byp, bzp, 2, 0.05, 0.05, 0.05, 0);
            if (s % 3 === 0) showHead(ww, bxp, byp, bzp, 0.8, 2);
            var es = enemies(ww, bxp, byp, bzp, 1.6, pl);
            for (var i = 0; i < es.length; i++) {
                hurt(es[i], 3, pl); es[i].setBurning(1);
                var ep = es[i].getPosition();
                fx(ww, "flame", ep.x, ep.y + 1, ep.z, 6, 0.2, 0.2, 0.2, 0.05);
            }
        }
        if (t % 4 === 0) ww.playSound("minecraft:entity.blaze.burn", pos.x, oy, pos.z, 0.7, 0.8);
        t++; ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}

// =====================================================================
//  24) DEV TİTAN — dev Barış belirir, yere çakar
// =====================================================================
function cast_titan(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "titan")) return;
    var w = c.getWorld(), a = aimPoint(p, 30);
    title(p, "§5§lDEV TİTAN", "§dçağrıldı!");
    w.playSound("minecraft:entity.elder_guardian.curse", a.x, a.y, a.z, 3, 0.4);

    var t = 0, RISE = 16;
    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer();
        if (t < RISE) {
            var prog = t / RISE;
            showAvatar(ww, a.x, a.y, a.z, (t * 12) % 360, 2);                  // gövde (avatar)
            showHead(ww, a.x, a.y + 2.4 + prog * 3.0, a.z, 2 + prog * 8, 2);   // dev kafa yükselir
            fx(ww, "largesmoke", a.x, a.y, a.z, 20, 1.5, 0.4, 1.5, 0.03);
            if (t % 4 === 0) ww.playSound("minecraft:block.anvil.land", a.x, a.y, a.z, 1.5, 0.5);
            t++; ctx.scheduleScript(2, loop); return;
        }
        ww.playSound("minecraft:entity.generic.explode", a.x, a.y, a.z, 4, 0.4);
        ww.playSound("minecraft:block.anvil.land", a.x, a.y, a.z, 3, 0.4);
        showHead(ww, a.x, a.y + 5, a.z, 10, 4);
        boom(ww, a.x, a.y, a.z, 7);
        for (var ring = 0; ring < 8; ring++) {
            (function (start) {
                ctx.scheduleScript(start, function (cc) {
                    var w2 = cc.getWorld(), rr = 2 + start * 1.5;
                    for (var j = 0; j < 14; j++) {
                        var aa = (j / 14) * Math.PI * 2;
                        showHead(w2, a.x + Math.cos(aa) * rr, a.y + 0.5, a.z + Math.sin(aa) * rr, 1.3, 2);
                    }
                });
            })(ring);
        }
        var es = enemies(ww, a.x, a.y, a.z, 9, caster);
        for (var i = 0; i < es.length; i++) {
            var ep = es[i].getPosition();
            var dx = ep.x - a.x, dz = ep.z - a.z, d = Math.sqrt(dx * dx + dz * dz) || 0.01;
            hurt(es[i], 30, caster);
            es[i].addMotion((dx / d) * 1.5, 0.8, (dz / d) * 1.5);
            es[i].setFallDistance(0);
        }
    }
    c.scheduleScript(1, loop);
}

// =====================================================================
//  25) SÜPERNOVA — her yöne yayılan yüz patlaması
// =====================================================================
function cast_supernova(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "supernova")) return;
    var pos = p.getPosition();
    var cx = pos.x, cy = pos.y + 1, cz = pos.z;
    title(p, "§e§lSÜPERNOVA", "§6patla!");

    var t = 0, CH = 16;
    function charge(ctx) {
        var ww = ctx.getWorld();
        if (t >= CH) {
            ww.playSound("minecraft:entity.generic.explode", cx, cy, cz, 5, 0.6);
            ww.playSound("minecraft:entity.lightning.thunder", cx, cy, cz, 5, 0.9);
            for (var ring = 0; ring < 10; ring++) {
                (function (start) {
                    ctx.scheduleScript(start, function (cc) {
                        var w2 = cc.getWorld(), R = 1 + start * 1.6;
                        for (var b = 1; b < 4; b++) {
                            var phi = (b / 4) * Math.PI - Math.PI / 2;
                            var rr = R * Math.cos(phi), yy = cy + R * Math.sin(phi);
                            var per = Math.max(4, Math.min(12, Math.floor(rr)));
                            for (var j = 0; j < per; j++) {
                                var aa = (j / per) * Math.PI * 2 + start * 0.3;
                                showHead(w2, cx + Math.cos(aa) * rr, yy, cz + Math.sin(aa) * rr, 1.1, 2);
                            }
                        }
                        fx(w2, "largeexplode", cx, cy, cz, 6, R * 0.3, R * 0.3, R * 0.3, 0.02);
                        var es = enemies(w2, cx, cy, cz, R + 1, p);
                        for (var i = 0; i < es.length; i++) {
                            var ep = es[i].getPosition();
                            var d = dist3(cx, cy, cz, ep.x, ep.y + 0.9, ep.z);
                            if (Math.abs(d - R) < 2.0) {
                                hurt(es[i], 9, p);
                                var dx = ep.x - cx, dz = ep.z - cz, dd = Math.sqrt(dx * dx + dz * dz) || 0.01;
                                es[i].addMotion((dx / dd) * 1.4, 0.5, (dz / dd) * 1.4);
                                es[i].setFallDistance(0);
                            }
                        }
                    });
                })(ring);
            }
            return;
        }
        var prog = t / CH, rad = 6 * (1 - prog);
        for (var k = 0; k < 10; k++) {
            var aa = t * 0.4 + (k / 10) * Math.PI * 2;
            showHead(ww, cx + Math.cos(aa) * rad, cy + Math.sin(t * 0.2 + k) * rad * 0.5, cz + Math.sin(aa) * rad, 1.0, 2);
        }
        showHead(ww, cx, cy, cz, 1 + prog * 4, 2);
        fx(ww, "endRod", cx, cy, cz, 10, 0.5, 0.5, 0.5, 0.02);
        if (t % 4 === 0) ww.playSound("minecraft:block.portal.ambient", cx, cy, cz, 1.5, 0.5 + prog * 1.5);
        t++; ctx.scheduleScript(1, charge);
    }
    c.scheduleScript(1, charge);
}

// =====================================================================
//  26) YÜZ SÜTUNU — baktığın yerde fışkırır, fırlatır
// =====================================================================
function cast_pillar(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "pillar")) return;
    var w = c.getWorld(), a = aimPoint(p, 30);
    title(p, "§9§lYÜZ SÜTUNU", "§bfışkır!");
    w.playSound("minecraft:entity.generic.explode", a.x, a.y, a.z, 2, 0.7);

    var t = 0, H = 12;
    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer();
        if (t >= H) return;
        var yy = a.y + t * 1.2;
        showHead(ww, a.x, yy, a.z, 2.2, 2);
        fx(ww, "cloud", a.x, yy, a.z, 8, 0.3, 0.1, 0.3, 0.02);
        fx(ww, "endRod", a.x, yy, a.z, 6, 0.2, 0.1, 0.2, 0.05);
        var es = enemies(ww, a.x, a.y + 1.5, a.z, 2.5, caster);
        for (var i = 0; i < es.length; i++) {
            es[i].setMotion(0, 1.4, 0); es[i].setFallDistance(0);
            hurt(es[i], 6, caster);
        }
        if (t % 3 === 0) ww.playSound("minecraft:block.note.bass", a.x, yy, a.z, 1, 0.6);
        t++; ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}

// =====================================================================
//  27) HAYALET TUZAK — sabit Barış sureti, yakını hırpalar
// =====================================================================
function cast_decoy(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "decoy")) return;
    var w = c.getWorld(), pos = p.getPosition(), look = p.getLook();
    var dx0 = pos.x + look.x * 2, dy0 = pos.y, dz0 = pos.z + look.z * 2;
    var yaw = yawTo(look.x, look.z);
    title(p, "§5§lHAYALET TUZAK", "§dsuret bırakıldı");
    w.playSound("minecraft:entity.endermen.teleport", dx0, dy0, dz0, 1, 0.8);

    var t = 0, LIFE = 120, gen0 = bkGen(p);
    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer();
        if (caster && caster.getStates().getNumber("bk_gen") !== gen0) return;
        if (t >= LIFE) {
            fx(ww, "largesmoke", dx0, dy0 + 1, dz0, 20, 0.4, 0.6, 0.4, 0.05);
            ww.playSound("minecraft:entity.endermen.teleport", dx0, dy0, dz0, 1, 1.2);
            return;
        }
        showAvatar(ww, dx0, dy0, dz0, yaw, 2);
        fx(ww, "witchMagic", dx0, dy0 + 1, dz0, 4, 0.4, 0.6, 0.4, 0.02);
        var es = enemies(ww, dx0, dy0 + 1, dz0, 5, caster);
        for (var i = 0; i < es.length; i++) {
            var ep = es[i].getPosition();
            if (t % 6 === 0) {
                hurt(es[i], 4, caster);
                for (var s = 0; s <= 5; s++) {
                    var f = s / 5;
                    fx(ww, "reddust", dx0 + (ep.x - dx0) * f, dy0 + 1 + ((ep.y + 1) - (dy0 + 1)) * f, dz0 + (ep.z - dz0) * f, 2, 0.03, 0.03, 0.03, 0);
                }
            }
        }
        if (t % 20 === 0) ww.playSound("minecraft:entity.elder_guardian.curse", dx0, dy0, dz0, 0.6, 1.4);
        t++; ctx.scheduleScript(2, loop);
    }
    c.scheduleScript(1, loop);
}

// =====================================================================
//  28) SATÜRN HALKALARI — çok eksenli yüz halkaları (aura)
// =====================================================================
function cast_saturn(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "saturn")) return;
    var pos = p.getPosition();
    title(p, "§b§lSATÜRN HALKALARI", "§3yörünge");
    c.getWorld().playSound("minecraft:block.beacon.activate", pos.x, pos.y, pos.z, 1.2, 1.6);

    var st = p.getStates(), nid = st.getNumber("bk_sat_id") + 1;
    st.setNumber("bk_sat_id", nid);
    var t = 0, DUR = 80, sid = nid, gen0 = bkGen(p);
    function loop(ctx) {
        var pl = ctx.getPlayer(); if (!pl) return;
        if (pl.getStates().getNumber("bk_sat_id") !== sid) return;
        if (pl.getStates().getNumber("bk_gen") !== gen0) return;
        if (t >= DUR) return;
        var po = pl.getPosition(), ww = ctx.getWorld(), cy = po.y + 1.1, R = 2.4;
        for (var ax = 0; ax < 3; ax++) {
            for (var k = 0; k < 8; k++) {
                var a = t * 0.3 + (k / 8) * Math.PI * 2, x, y, z;
                if (ax === 0)      { x = po.x + Math.cos(a) * R; y = cy;                  z = po.z + Math.sin(a) * R; }
                else if (ax === 1) { x = po.x + Math.cos(a) * R; y = cy + Math.sin(a) * R; z = po.z; }
                else               { x = po.x;                  y = cy + Math.sin(a) * R; z = po.z + Math.cos(a) * R; }
                showHead(ww, x, y, z, 1.0, 2);
            }
        }
        var es = enemies(ww, po.x, cy, po.z, 3.0, pl);
        for (var i = 0; i < es.length; i++) {
            hurt(es[i], 4, pl);
            var ep = es[i].getPosition();
            es[i].addMotion((ep.x - po.x) * 0.08, 0.1, (ep.z - po.z) * 0.08);
        }
        t++; ctx.scheduleScript(2, loop);
    }
    c.scheduleScript(1, loop);
}

// =====================================================================
//  29) KAFA TSUNAMİSİ — önüne yüz dalgası
// =====================================================================
function cast_tsunami(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "tsunami")) return;
    var w = c.getWorld(), pos = p.getPosition(), look = p.getLook(), bx = lookBasis(look);
    title(p, "§9§lKAFA TSUNAMİSİ", "§bsil süpür!");
    w.playSound("minecraft:entity.generic.explode", pos.x, pos.y, pos.z, 2, 0.5);

    var t = 0, MAX = 24, sp = 1.5, hitset = {};
    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer();
        var d = t * sp;
        if (d >= MAX) return;
        var ccx = pos.x + look.x * d, ccy = pos.y + 1 + look.y * d, ccz = pos.z + look.z * d;
        for (var wseg = -3; wseg <= 3; wseg++) {
            for (var h = 0; h < 3; h++) {
                showHead(ww, ccx + bx.rx * wseg, ccy + h * 1.2, ccz + bx.rz * wseg, 1.4, 2);
            }
        }
        fx(ww, "cloud", ccx, ccy, ccz, 20, 2, 1.5, 2, 0.05);
        var es = enemies(ww, ccx, ccy, ccz, 4.5, caster);
        for (var i = 0; i < es.length; i++) {
            var e = es[i];
            var id; try { id = e.getUniqueId(); } catch (er) { id = "e" + i; }
            if (hitset[id]) continue;
            hitset[id] = true;
            hurt(e, 16, caster);
            e.addMotion(look.x * 1.8, 0.5, look.z * 1.8);
            e.setFallDistance(0);
        }
        if (t % 2 === 0) ww.playSound("minecraft:entity.player.attack.sweep", ccx, ccy, ccz, 1, 0.7);
        t++; ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}

// =====================================================================
//  30) YÜZ SÜRÜSÜ — düşmanları kovalayan küçük yüzler
// =====================================================================
function cast_swarm(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "swarm")) return;
    var w = c.getWorld(), pos = p.getPosition(), eh = p.getEyeHeight();
    title(p, "§5§lYÜZ SÜRÜSÜ", "§dsaldır!");
    w.playSound("minecraft:entity.bat.takeoff", pos.x, pos.y, pos.z, 1.5, 1.2);

    var N = 12;
    for (var m = 0; m < N; m++) {
        (function (idx) {
            var ang = (idx / N) * Math.PI * 2;
            var hx = pos.x + Math.cos(ang) * 1.2, hy = pos.y + eh + 0.5, hz = pos.z + Math.sin(ang) * 1.2;
            var t = 0;
            function fly(ctx) {
                var ww = ctx.getWorld(), caster = ctx.getPlayer();
                if (t >= 40) { fx(ww, "largeexplode", hx, hy, hz, 1, 0, 0, 0, 0.05); return; }
                var list = ww.getEntities(hx, hy, hz, 16), best = null, bd = 999;
                for (var i = 0; i < list.size(); i++) {
                    var e = list.get(i);
                    if (e.isSame(caster) || !e.isLivingBase()) continue;
                    var ep = e.getPosition();
                    var dd = dist3(hx, hy, hz, ep.x, ep.y + 0.9, ep.z);
                    if (dd < bd) { bd = dd; best = e; }
                }
                if (best) {
                    var ep2 = best.getPosition();
                    var dx = ep2.x - hx, dy = (ep2.y + 0.9) - hy, dz = ep2.z - hz;
                    var d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.01, spd = 0.9;
                    hx += (dx / d) * spd; hy += (dy / d) * spd; hz += (dz / d) * spd;
                    if (d < 1.5) { hurt(best, 8, caster); boom(ww, hx, hy, hz, 1.5); return; }
                }
                showHead(ww, hx, hy, hz, 1.1, 2);
                fx(ww, "reddust", hx, hy, hz, 2, 0.05, 0.05, 0.05, 0);
                t++; ctx.scheduleScript(1, fly);
            }
            c.scheduleScript(idx + 1, fly);
        })(m);
    }
}

// =====================================================================
//  31) YÜZ BUMERANGI — gidip gelen yüz
// =====================================================================
function cast_boomerang(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "boomerang")) return;
    var w = c.getWorld(), pos = p.getPosition(), eh = p.getEyeHeight(), look = p.getLook();
    var sx = pos.x + look.x * 1.5, sy = pos.y + eh, sz = pos.z + look.z * 1.5;
    title(p, "§b§lYÜZ BUMERANGI", "§3fırlat!");
    w.playSound("minecraft:entity.snowball.throw", sx, sy, sz, 1.2, 0.9);

    var sp = 1.4, maxd = 22, t = 0, phase = 0, hx = sx, hy = sy, hz = sz;
    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer();
        if (phase === 0) {
            var d = t * sp;
            if (d >= maxd) { phase = 1; }
            else { hx = sx + look.x * d; hy = sy + look.y * d; hz = sz + look.z * d; }
        }
        if (phase === 1) {
            var cp = caster.getPosition(), tx = cp.x, ty = cp.y + eh, tz = cp.z;
            var dx = tx - hx, dy = ty - hy, dz = tz - hz, dd = Math.sqrt(dx * dx + dy * dy + dz * dz);
            if (dd < 1.6) { ww.playSound("minecraft:entity.item.pickup", tx, ty, tz, 1, 1.2); return; }
            var s2 = Math.min(sp * 1.3, dd);
            hx += (dx / dd) * s2; hy += (dy / dd) * s2; hz += (dz / dd) * s2;
        }
        showHead(ww, hx, hy, hz, 2.0, 3);
        fx(ww, "endRod", hx, hy, hz, 5, 0.1, 0.1, 0.1, 0.02);
        fx(ww, "portal", hx, hy, hz, 4, 0.15, 0.15, 0.15, 0.03);
        var es = enemies(ww, hx, hy, hz, 2.2, caster);
        for (var i = 0; i < es.length; i++) { hurt(es[i], 10, caster); es[i].setFallDistance(0); }
        t++;
        if (t > 200) return;
        ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}

// =====================================================================
//  32) KAFA DAMGASI — baktığını mühürle, gecikmeli patlat
// =====================================================================
function cast_mark(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "mark")) return;
    var w = c.getWorld();
    var target = pickTarget(p, 40);
    if (!target) { p.sendActionBar("§7Hedef yok — bir düşmana bak"); p.getStates().setNumber("bk_cd_mark", 0); return; }
    var pos = p.getPosition();
    title(p, "§c§lKAFA DAMGASI", "§4mühürlendi");
    w.playSound("minecraft:entity.elder_guardian.curse", pos.x, pos.y, pos.z, 1, 1.2);

    var t = 0, DELAY = 40;
    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer();
        var tp; try { tp = target.getPosition(); } catch (e) { return; }
        showHead(ww, tp.x, tp.y + target.getHeight() + 0.4, tp.z, 1.4 + Math.sin(t * 0.5) * 0.2, 2);
        fx(ww, "reddust", tp.x, tp.y + 1, tp.z, 6, 0.4, 0.6, 0.4, 0);
        if (t >= DELAY) {
            boom(ww, tp.x, tp.y + 1, tp.z, 4);
            var es = enemies(ww, tp.x, tp.y + 1, tp.z, 5, caster);
            for (var i = 0; i < es.length; i++) {
                var ep = es[i].getPosition();
                hurt(es[i], 26, caster);
                es[i].addMotion((ep.x - tp.x) * 0.3, 0.6, (ep.z - tp.z) * 0.3);
                es[i].setFallDistance(0);
            }
            return;
        }
        t++; ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}

// =====================================================================
//  33) YÜZ DİSKİ — düşmanlar arasında seker
// =====================================================================
function cast_disc(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "disc")) return;
    var w = c.getWorld(), pos = p.getPosition(), eh = p.getEyeHeight(), look = p.getLook();
    title(p, "§e§lYÜZ DİSKİ", "§6sektir!");
    w.playSound("minecraft:entity.arrow.shoot", pos.x, pos.y, pos.z, 1.2, 1.0);

    var hx = pos.x + look.x * 1.5, hy = pos.y + eh, hz = pos.z + look.z * 1.5;
    var dir = { x: look.x, y: look.y, z: look.z }, bounces = 6, hitids = {}, t = 0;
    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer(), sp = 1.6;
        hx += dir.x * sp; hy += dir.y * sp; hz += dir.z * sp;
        showHead(ww, hx, hy, hz, 1.8, 2);
        fx(ww, "crit", hx, hy, hz, 4, 0.1, 0.1, 0.1, 0.05);
        var es = enemies(ww, hx, hy, hz, 2.0, caster);
        for (var i = 0; i < es.length; i++) {
            var e = es[i], id; try { id = e.getUniqueId(); } catch (er) { id = "e" + i; }
            if (hitids[id]) continue;
            hitids[id] = true; hurt(e, 12, caster); bounces--;
            var list = ww.getEntities(hx, hy, hz, 12), best = null, bd = 999;
            for (var k = 0; k < list.size(); k++) {
                var e2 = list.get(k);
                if (e2.isSame(caster) || !e2.isLivingBase()) continue;
                var id2; try { id2 = e2.getUniqueId(); } catch (er2) { id2 = "x" + k; }
                if (hitids[id2]) continue;
                var ep = e2.getPosition(), dd = dist3(hx, hy, hz, ep.x, ep.y + 0.9, ep.z);
                if (dd < bd) { bd = dd; best = e2; }
            }
            if (best) {
                var bp = best.getPosition();
                var dx = bp.x - hx, dy = (bp.y + 0.9) - hy, dz = bp.z - hz, dn = Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.01;
                dir = { x: dx / dn, y: dy / dn, z: dz / dn };
            }
            break;
        }
        t++;
        if (bounces <= 0 || t > 60) { boom(ww, hx, hy, hz, 1.5); return; }
        ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}

// =====================================================================
//  34) AVATAR YAĞMURU — gökten avatar meteorları
// =====================================================================
function cast_avatarrain(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "avatarrain")) return;
    var w = c.getWorld(), a = aimPoint(p, 50);
    title(p, "§5§lAVATAR YAĞMURU", "§dgökten Barış!");
    w.playSound("minecraft:entity.wither.spawn", a.x, a.y, a.z, 2, 0.5);

    var N = 6, steps = 12;
    for (var m = 0; m < N; m++) {
        (function (idx) {
            var ox = a.x + (Math.random() - 0.5) * 10, oz = a.z + (Math.random() - 0.5) * 10;
            var topY = a.y + 24 + Math.random() * 4, delay = idx * 5, yaw = Math.random() * 360;
            for (var sgi = 0; sgi <= steps; sgi++) {
                (function (st) {
                    c.scheduleScript(delay + st, function (cc) {
                        var ww = cc.getWorld(), yy = topY - (topY - a.y) * (st / steps);
                        showAvatar(ww, ox, yy, oz, yaw, 2);
                        fx(ww, "largesmoke", ox, yy, oz, 6, 0.3, 0.3, 0.3, 0.02);
                        fx(ww, "flame", ox, yy, oz, 5, 0.2, 0.2, 0.2, 0.02);
                    });
                })(sgi);
            }
            c.scheduleScript(delay + steps + 1, function (cc) {
                var ww = cc.getWorld(), caster = cc.getPlayer();
                boom(ww, ox, a.y, oz, 3.5);
                var es = enemies(ww, ox, a.y, oz, 4, caster);
                for (var i = 0; i < es.length; i++) { hurt(es[i], 16, caster); es[i].setFallDistance(0); }
            });
        })(m);
    }
}

// =====================================================================
//  35) KAFA HAPSİ — baktığını yüz kafesinde kilitle
// =====================================================================
function cast_cage(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "cage")) return;
    var w = c.getWorld();
    var target = pickTarget(p, 40);
    if (!target) { p.sendActionBar("§7Hedef yok — bir düşmana bak"); p.getStates().setNumber("bk_cd_cage", 0); return; }
    var tp = target.getPosition(), cxp = tp.x, cyp = tp.y, czp = tp.z;
    title(p, "§7§lKAFA HAPSİ", "§fhapsedildi");
    try { target.lockPosition(cxp, cyp, czp); var crot = target.getRotations(); target.lockRotation(crot.y, crot.x, crot.z); } catch (e) {}
    w.playSound("minecraft:block.metal.place", cxp, cyp, czp, 1.5, 0.7);
    var slow = mappet.getPotion("slowness");
    if (slow) target.applyPotion(slow, 120, 250, false);

    var t = 0, DUR = 120;
    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer();
        for (var k = 0; k < 8; k++) {
            var a = t * 0.1 + (k / 8) * Math.PI * 2;
            showHead(ww, cxp + Math.cos(a) * 1.3, cyp + 0.5 + (k % 2) * 1.2, czp + Math.sin(a) * 1.3, 1.0, 2);
        }
        showHead(ww, cxp, cyp + 2.0, czp, 1.0, 2);
        showHead(ww, cxp, cyp, czp, 1.0, 2);
        fx(ww, "reddust", cxp, cyp + 1, czp, 6, 0.5, 0.7, 0.5, 0);
        try { target.setMotion(0, 0, 0); if (slow) target.applyPotion(slow, 20, 250, false); } catch (e) {}
        if (t % 15 === 0) hurt(target, 3, caster);
        t++;
        if (t >= DUR) { try { target.unlockPosition(); target.unlockRotation(); } catch (e) {} ww.playSound("minecraft:block.glass.break", cxp, cyp, czp, 1, 1); return; }
        ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}

// =====================================================================
//  36) YERÇEKİMİ — yakındaki düşmanları havada asılı bırak
// =====================================================================
function cast_gravity(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "gravity")) return;
    var w = c.getWorld(), pos = p.getPosition();
    title(p, "§9§lYERÇEKİMİ", "§btersine!");
    w.playSound("minecraft:block.portal.trigger", pos.x, pos.y, pos.z, 2, 1.4);

    var es = enemies(w, pos.x, pos.y + 1, pos.z, 8, p), t = 0, DUR = 60;
    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer();
        for (var i = 0; i < es.length; i++) {
            var e = es[i]; if (!e) continue;
            var ep; try { ep = e.getPosition(); } catch (er) { continue; }
            e.setMotion((Math.random() - 0.5) * 0.05, 0.12, (Math.random() - 0.5) * 0.05);
            e.setFallDistance(0);
            showHead(ww, ep.x, ep.y + e.getHeight() + 0.3, ep.z, 1.1, 2);
            fx(ww, "endRod", ep.x, ep.y + 1, ep.z, 4, 0.3, 0.5, 0.3, 0.02);
            if (t % 15 === 0) hurt(e, 3, caster);
        }
        t++;
        if (t >= DUR) {
            for (var j = 0; j < es.length; j++) { try { es[j].addMotion(0, -0.2, 0); } catch (er) {} }
            ww.playSound("minecraft:entity.generic.explode", pos.x, pos.y, pos.z, 1.5, 0.8);
            return;
        }
        ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}

// =====================================================================
//  37) MAYIN TARLASI — etrafına halka halka yüz mayını
// =====================================================================
function cast_minefield(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "minefield")) return;
    var w = c.getWorld(), pos = p.getPosition();
    title(p, "§c§lMAYIN TARLASI", "§4etrafın mayınlı");
    w.playSound("minecraft:block.note.bass", pos.x, pos.y, pos.z, 1, 0.5);

    var M = 6;
    for (var m = 0; m < M; m++) {
        (function (idx) {
            var a = (idx / M) * Math.PI * 2;
            var mx = pos.x + Math.cos(a) * 4, my = pos.y + 0.5, mz = pos.z + Math.sin(a) * 4;
            var t = 0, LIFE = 200;
            function loop(ctx) {
                var ww = ctx.getWorld(), caster = ctx.getPlayer();
                showHead(ww, mx, my, mz, 1.3 + Math.sin(t * 0.3) * 0.15, 2);
                fx(ww, "reddust", mx, my, mz, 2, 0.15, 0.05, 0.15, 0);
                if (enemies(ww, mx, my, mz, 2.2, caster).length > 0) {
                    boom(ww, mx, my + 0.5, mz, 3.5);
                    var hes = enemies(ww, mx, my, mz, 4, caster);
                    for (var i = 0; i < hes.length; i++) {
                        var ep = hes[i].getPosition();
                        var dx = ep.x - mx, dz = ep.z - mz, d = Math.sqrt(dx * dx + dz * dz) || 0.01;
                        hurt(hes[i], 16, caster);
                        hes[i].addMotion((dx / d) * 1.0, 0.6, (dz / d) * 1.0);
                        hes[i].setFallDistance(0);
                    }
                    return;
                }
                t++;
                if (t < LIFE) ctx.scheduleScript(2, loop);
            }
            c.scheduleScript(idx * 2 + 1, loop);
        })(m);
    }
}

// =====================================================================
//  38) KOMET — kafa kuyruklu yıldız gibi öne dal
// =====================================================================
function cast_comet(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "comet")) return;
    var pos0 = p.getPosition(), look = p.getLook();
    title(p, "§6§lKOMET", "§ehücum!");
    c.getWorld().playSound("minecraft:entity.blaze.shoot", pos0.x, pos0.y, pos0.z, 1.5, 0.8);

    var hitids = {}, t = 0, DUR = 14;
    function loop(ctx) {
        var pl = ctx.getPlayer(); if (!pl) return;
        var ww = ctx.getWorld();
        if (t >= DUR) return;
        pl.setMotion(look.x * 1.6, look.y * 0.8 + 0.1, look.z * 1.6);
        pl.setFallDistance(0);
        var po = pl.getPosition(), eh = pl.getEyeHeight();
        var cx = po.x, cy = po.y + eh * 0.6, cz = po.z;
        showHead(ww, cx, cy, cz, 2.4, 2);
        fx(ww, "flame", cx, cy, cz, 12, 0.4, 0.4, 0.4, 0.05);
        fx(ww, "largesmoke", cx, cy, cz, 8, 0.3, 0.3, 0.3, 0.03);
        var es = enemies(ww, cx, cy, cz, 2.5, pl);
        for (var i = 0; i < es.length; i++) {
            var e = es[i], id; try { id = e.getUniqueId(); } catch (er) { id = "e" + i; }
            if (hitids[id]) continue;
            hitids[id] = true; hurt(e, 18, pl);
            e.addMotion(look.x * 1.5, 0.5, look.z * 1.5); e.setFallDistance(0);
        }
        t++; ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}

// =====================================================================
//  39) ŞİFA TOTEMİ — yüz totemi yanında durdukça iyileşir
// =====================================================================
function cast_totem(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "totem")) return;
    var w = c.getWorld(), pos = p.getPosition();
    var tx = pos.x, ty = pos.y, tz = pos.z;
    title(p, "§a§lŞİFA TOTEMİ", "§2dikildi");
    w.playSound("minecraft:block.beacon.activate", tx, ty, tz, 1.5, 1.6);

    var t = 0, DUR = 120;
    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer();
        showHead(ww, tx, ty + 0.5, tz, 1.4, 2);
        showHead(ww, tx, ty + 1.7, tz, 1.2, 2);
        fx(ww, "happyVillager", tx, ty + 1, tz, 6, 0.5, 0.8, 0.5, 0.05);
        fx(ww, "heart", tx, ty + 1.5, tz, 2, 0.4, 0.5, 0.4, 0);
        var cp = caster.getPosition();
        if (dist3(cp.x, cp.y, cp.z, tx, ty, tz) < 6 && t % 10 === 0) {
            try { var mx = caster.getMaxHp(), hp = caster.getHp(); if (hp < mx) caster.setHp(Math.min(mx, hp + 2)); } catch (e) {}
            fx(ww, "heart", cp.x, cp.y + 1.2, cp.z, 2, 0.4, 0.5, 0.4, 0);
        }
        t++;
        if (t >= DUR) { fx(ww, "largesmoke", tx, ty + 1, tz, 15, 0.4, 0.6, 0.4, 0.05); return; }
        ctx.scheduleScript(2, loop);
    }
    c.scheduleScript(1, loop);
}

// =====================================================================
//  40) KIYAMET GÜNÜ — dev yüz güneşi alandaki herkesi ışınlar (ultimate)
// =====================================================================
function cast_judgement(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "judgement")) return;
    var w = c.getWorld(), pos = p.getPosition();
    p.sendTitleDurations(5, 40, 15);
    p.sendTitle("§e§lKIYAMET GÜNÜ");
    p.sendSubtitle("§6§lBARIŞ KESER");
    w.playSound("minecraft:entity.wither.spawn", pos.x, pos.y + 18, pos.z, 5, 0.5);
    w.playSound("minecraft:entity.elder_guardian.curse", pos.x, pos.y, pos.z, 2, 0.6);
    try { atmosphere(c, p, 26, BK_SKY_URL, [1.00, 0.50, 0.10]); } catch (eA) {}

    var t = 0, DUR = 80;
    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer(), cp = caster.getPosition();
        var sx = cp.x, sy = cp.y + 18, sz = cp.z;
        showHead(ww, sx, sy, sz, 9, 3);
        fx(ww, "flame", sx, sy, sz, 30, 2, 2, 2, 0.05);
        fx(ww, "largeexplode", sx, sy, sz, 4, 1.5, 1.5, 1.5, 0.02);
        if (t % 8 === 0) {
            var es = enemies(ww, cp.x, cp.y, cp.z, 16, caster);
            for (var i = 0; i < es.length; i++) {
                var e = es[i], ep = e.getPosition();
                for (var s = 0; s <= 10; s++) {
                    var f = s / 10;
                    var lx = sx + (ep.x - sx) * f, ly = sy + ((ep.y + 1) - sy) * f, lz = sz + (ep.z - sz) * f;
                    fx(ww, "reddust", lx, ly, lz, 2, 0.05, 0.05, 0.05, 0);
                    if (s % 3 === 0) showHead(ww, lx, ly, lz, 0.9, 2);
                }
                boom(ww, ep.x, ep.y + 1, ep.z, 2.5);
                hurt(e, 14, caster); e.setBurning(2);
                ww.playSound("minecraft:entity.lightning.thunder", ep.x, ep.y, ep.z, 3, 1.0);
            }
        }
        t++;
        if (t >= DUR) { try { clearAtmosphere(ctx, caster, 30); } catch (eA) {} return; }
        ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}

// Hedef seçici — baktığın canlı varlık (rayTrace), yoksa öndeki en yakın
function pickTarget(p, dist) {
    try {
        var r = p.rayTrace(dist);
        if (r && r.isEntity && r.isEntity()) {
            var e = r.getEntity();
            if (e && e.isLivingBase() && !e.isSame(p)) return e;
        }
    } catch (err) {}
    var pos = p.getPosition(), look = p.getLook(), eh = p.getEyeHeight();
    var best = null, bd = 999;
    for (var d = 2; d <= dist; d += 2) {
        var ax = pos.x + look.x * d, ay = pos.y + eh + look.y * d, az = pos.z + look.z * d;
        var es = enemies(p.getWorld(), ax, ay, az, 2.5, p);
        for (var i = 0; i < es.length; i++) {
            var ep = es[i].getPosition();
            var dd = dist3(pos.x, pos.y, pos.z, ep.x, ep.y, ep.z);
            if (dd < bd) { bd = dd; best = es[i]; }
        }
        if (best) break;
    }
    return best;
}

// =====================================================================
//  PROFESYONEL TEMEL (Mercan tarzı) — renkli toz, gök/sis atmosferi,
//  iksir fallback, nearbyPlayers, jenerasyon (stop) sistemi.
// =====================================================================

// Sohbet renk kodundan (§x) RGB (0..1) — renkli reddust teması için
var BK_GLOW = {
    "0": [0.06, 0.06, 0.06], "1": [0.10, 0.10, 0.70], "2": [0.13, 0.67, 0.13], "3": [0.18, 0.71, 0.71],
    "4": [0.78, 0.12, 0.12], "5": [0.62, 0.20, 0.78], "6": [1.00, 0.66, 0.10], "7": [0.67, 0.67, 0.67],
    "8": [0.33, 0.33, 0.33], "9": [0.30, 0.45, 1.00], "a": [0.40, 1.00, 0.40], "b": [0.36, 0.92, 1.00],
    "c": [1.00, 0.32, 0.32], "d": [1.00, 0.45, 0.95], "e": [1.00, 0.95, 0.35], "f": [1.00, 1.00, 1.00]
};
function glowOf(sk) {
    if (sk && sk.cfg && sk.cfg.glow != null) {
        var h = sk.cfg.glow;
        return [((h >> 16) & 255) / 255, ((h >> 8) & 255) / 255, (h & 255) / 255];
    }
    var col = (sk && sk.col) ? sk.col : "§f";
    return BK_GLOW[col.charAt(col.length - 1)] || [1, 1, 1];
}

// Renkli reddust (1.12.2 hilesi: count=0 + dx/dy/dz = R/G/B, speed=1)
function dust(w, x, y, z, rgb, n, spread) {
    var t = mappet.getParticleType("reddust");
    if (!t) return;
    if (!n) n = 1;
    if (spread == null) spread = 0.2;
    var r = rgb[0] <= 0 ? 0.001 : rgb[0];   // 0 = vanilla'da tam kırmızı olur, 0.001 ile engelle
    for (var i = 0; i < n; i++) {
        var ox = x + (Math.random() - 0.5) * 2 * spread;
        var oy = y + (Math.random() - 0.5) * 2 * spread;
        var oz = z + (Math.random() - 0.5) * 2 * spread;
        w.spawnParticles(t, true, ox, oy, oz, 0, r, rgb[1], rgb[2], 1);
    }
}
// Yatay renkli toz halkası
function ringDust(w, cx, cy, cz, R, rgb, pts) {
    if (!pts) pts = 16;
    var t = mappet.getParticleType("reddust");
    if (!t) return;
    var r = rgb[0] <= 0 ? 0.001 : rgb[0];
    for (var i = 0; i < pts; i++) {
        var a = (i / pts) * Math.PI * 2;
        w.spawnParticles(t, true, cx + Math.cos(a) * R, cy, cz + Math.sin(a) * R, 0, r, rgb[1], rgb[2], 1);
    }
}

// İksir fallback (Mercan: id listesi dene)
function applyPotionF(entity, ids, dur, amp) {
    if (entity == null || !entity.isLivingBase()) return;
    for (var i = 0; i < ids.length; i++) {
        var po = mappet.getPotion(ids[i]);
        if (po != null) { entity.applyPotion(po, dur, amp, false); return; }
    }
}

// Yakındaki oyuncular (atmosfer için)
function nearbyPlayers(c, center, range) {
    var out = [];
    try {
        var all = c.getServer().getAllPlayers();
        var cp = center.getPosition(), dim = center.getDimension();
        for (var i = 0; i < all.size(); i++) {
            var pl = all.get(i);
            if (pl.getDimension() !== dim) continue;
            var pp = pl.getPosition();
            var dx = pp.x - cp.x, dy = pp.y - cp.y, dz = pp.z - cp.z;
            if (dx * dx + dy * dy + dz * dz <= range * range) out.push(pl);
        }
    } catch (e) {}
    return out;
}

// --- skychanger_net Forge kanalı (Mercan) — yoksa sessizce no-op ---
var BK_SKY = null, BK_SKY_TRIED = false;
var BK_SKY_URL = "https://share.bariskeser.com/bariskafa.png";
function bkSky() {
    if (BK_SKY_TRIED) return BK_SKY;
    BK_SKY_TRIED = true;
    try {
        var NetworkRegistry = Java.type("net.minecraftforge.fml.common.network.NetworkRegistry");
        var Side = Java.type("net.minecraftforge.fml.relauncher.Side");
        var chan = NetworkRegistry.INSTANCE.getChannel("skychanger_net", Side.SERVER);
        if (chan == null) { BK_SKY = null; return null; }
        BK_SKY = {
            reg: NetworkRegistry,
            out: Java.type("net.minecraftforge.fml.common.network.FMLOutboundHandler"),
            tgt: Java.type("net.minecraftforge.fml.common.network.FMLOutboundHandler$OutboundTarget"),
            proxy: Java.type("net.minecraftforge.fml.common.network.internal.FMLProxyPacket"),
            side: Side,
            buf: Java.type("net.minecraft.network.PacketBuffer"),
            unpooled: Java.type("io.netty.buffer.Unpooled"),
            cs: Java.type("java.nio.charset.StandardCharsets"),
            str: Java.type("java.lang.String")
        };
    } catch (e) { BK_SKY = null; }
    return BK_SKY;
}
function bkSend(mcPlayer, buffer) {
    var s = bkSky();
    if (!s) return false;
    var chan = s.reg.INSTANCE.getChannel("skychanger_net", s.side.SERVER);
    if (chan == null) return false;
    chan.attr(s.out.FML_MESSAGETARGET).set(s.tgt.PLAYER);
    chan.attr(s.out.FML_MESSAGETARGETARGS).set(mcPlayer);
    chan.writeAndFlush(new s.proxy(buffer, "skychanger_net"));
    return true;
}
function skyTo(player, url) {
    var s = bkSky(); if (!s) return false;
    try {
        var buf = new s.buf(s.unpooled.buffer());
        var bytes = new s.str(String(url == null ? "" : url)).getBytes(s.cs.UTF_8);
        buf.writeByte(2); buf.writeInt(bytes.length); buf.writeBytes(bytes);
        return bkSend(player.getMinecraftPlayer(), buf);
    } catch (e) { return false; }
}
function fogTo(player, r, g, b, active) {
    var s = bkSky(); if (!s) return false;
    try {
        var buf = new s.buf(s.unpooled.buffer());
        buf.writeByte(0); buf.writeFloat(r); buf.writeFloat(g); buf.writeFloat(b); buf.writeBoolean(active);
        return bkSend(player.getMinecraftPlayer(), buf);
    } catch (e) { return false; }
}
// Ulti atmosferi: yakındaki oyunculara Barış gökyüzü + temalı sis
function atmosphere(c, center, range, skyUrl, rgb) {
    if (!bkSky()) return false;
    var pls = nearbyPlayers(c, center, range);
    for (var i = 0; i < pls.length; i++) {
        try { skyTo(pls[i], skyUrl || BK_SKY_URL); if (rgb) fogTo(pls[i], rgb[0], rgb[1], rgb[2], true); } catch (e) {}
    }
    return true;
}
function clearAtmosphere(c, center, range) {
    if (!bkSky()) return;
    var pls = nearbyPlayers(c, center, range + 12);
    for (var i = 0; i < pls.length; i++) {
        try { skyTo(pls[i], ""); fogTo(pls[i], 0, 0, 0, false); } catch (e) {}
    }
}

// --- Jenerasyon sistemi: stop(c) tüm uzun döngüleri sonlandırır ---
function bkGen(p) { return p.getStates().getNumber("bk_gen"); }
function stop(c) {
    var p = (c.getPlayer && c.getPlayer()) || (c.getSubject && c.getSubject());
    if (!p || !p.isPlayer()) return;
    var st = p.getStates();
    st.setNumber("bk_gen", st.getNumber("bk_gen") + 1);   // tüm gen-kontrollü döngüler çıkar
    st.setNumber("bk_inf", 0);
    var togs = ["g_inf", "g_invis", "g_glory"];
    for (var i = 0; i < togs.length; i++) {
        st.setNumber("bk_" + togs[i] + "_on", 0);
        st.setNumber("bk_" + togs[i] + "_id", st.getNumber("bk_" + togs[i] + "_id") + 1);
    }
    try { p.executeCommand("effect @s clear"); } catch (e) {}
    try { clearAtmosphere(c, p, 80); } catch (e2) {}
    p.sendTitleDurations(1, 16, 6); p.sendTitle("§7§lYETENEKLER"); p.sendSubtitle("§c§lDURDURULDU");
}

// =====================================================================
//  MOTOR SİSTEMİ (41-100) — veri (SKILLS[i].cfg) ile çalışan jenerik
//  yetenek motorları. Hepsi Barış'ın yüzünü/avatarını kullanır.
// =====================================================================
function runEngine(c, sk) {
    switch (sk.eng) {
        case "proj":      eng_proj(c, sk); break;
        case "burst":     eng_burst(c, sk); break;
        case "beam":      eng_beam(c, sk); break;
        case "nova":      eng_nova(c, sk); break;
        case "aura":      eng_aura(c, sk); break;
        case "rain":      eng_rain(c, sk); break;
        case "vacuum":    eng_vacuum(c, sk); break;
        case "repel":     eng_repel(c, sk); break;
        case "cc":        eng_cc(c, sk); break;
        case "buff":      eng_buff(c, sk); break;
        case "dash":      eng_dash(c, sk); break;
        case "summon":    eng_summon(c, sk); break;
        case "trap":      eng_trap(c, sk); break;
        case "pillar":    eng_pillar(c, sk); break;
        case "wall":      eng_wall(c, sk); break;
        case "toggle":    eng_toggle(c, sk); break;
        case "domain":    eng_domain(c, sk); break;
        case "sun":       eng_sun(c, sk); break;
        case "boomerang": eng_boomerang(c, sk); break;
    }
}

function etitle(p, sk) { title(p, sk.col + "§l" + sk.f, (sk.cfg && sk.cfg.sub) || ""); }

// --- Mermi ---
function eng_proj(c, sk) {
    var p = c.getPlayer(); if (!p) return; if (guard(p, sk.k)) return;
    var cf = sk.cfg, w = c.getWorld(), look = p.getLook(), pos = p.getPosition(), eh = p.getEyeHeight();
    var gw = glowOf(sk);
    etitle(p, sk);
    if (cf.snd) w.playSound(cf.snd, pos.x, pos.y, pos.z, 1.4, cf.pitch || 1.0);
    var sx = pos.x + look.x * 1.5, sy = pos.y + eh + look.y * 1.5, sz = pos.z + look.z * 1.5;
    var sp = cf.speed || 1.6, maxd = cf.range || 40, t = 0;
    var dx = look.x, dy = look.y, dz = look.z, hx = sx, hy = sy, hz = sz;
    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer();
        hx += dx * sp; hy += dy * sp; hz += dz * sp;
        var d = t * sp;
        showHead(ww, hx, hy, hz, cf.scale || 2.4, 3);
        dust(ww, hx, hy, hz, gw, 5, 0.28);
        if (cf.p1) fx(ww, cf.p1, hx, hy, hz, 8, 0.2, 0.2, 0.2, 0.02);
        if (cf.p2) fx(ww, cf.p2, hx, hy, hz, 6, 0.15, 0.15, 0.15, 0.02);
        if (cf.homing) {
            var list = ww.getEntities(hx, hy, hz, 8), best = null, bd = 99;
            for (var j = 0; j < list.size(); j++) { var e = list.get(j); if (e.isSame(caster) || !e.isLivingBase()) continue; var ep = e.getPosition(); var dd = dist3(hx, hy, hz, ep.x, ep.y + 0.9, ep.z); if (dd < bd) { bd = dd; best = e; } }
            if (best) { var bp = best.getPosition(); var tx = bp.x - hx, ty = (bp.y + 0.9) - hy, tz = bp.z - hz; var tn = Math.sqrt(tx * tx + ty * ty + tz * tz) || 1; var bl = cf.homStr || 0.25; dx += (tx / tn - dx) * bl; dy += (ty / tn - dy) * bl; dz += (tz / tn - dz) * bl; var dn = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1; dx /= dn; dy /= dn; dz /= dn; }
        }
        var es = enemies(ww, hx, hy, hz, cf.hitR || 2.2, caster);
        if (es.length > 0) {
            for (var i = 0; i < es.length; i++) { hurt(es[i], cf.dmg || 18, caster); es[i].addMotion(dx * (cf.knock || 1.2), (cf.up || 0.3), dz * (cf.knock || 1.2)); es[i].setFallDistance(0); }
            if (cf.explodeR) boom(ww, hx, hy, hz, cf.explodeR, gw);
            if (!cf.pierce) return;
        }
        if (d >= maxd) { if (cf.explodeR) boom(ww, hx, hy, hz, cf.explodeR, gw); return; }
        t++; ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}

// --- Patlama (nişan/öz) ---
function eng_burst(c, sk) {
    var p = c.getPlayer(); if (!p) return; if (guard(p, sk.k)) return;
    var cf = sk.cfg, w = c.getWorld(), gw = glowOf(sk);
    etitle(p, sk);
    var a;
    if (cf.range > 0) a = aimPoint(p, cf.range);
    else { var pp = p.getPosition(); a = { x: pp.x, y: pp.y + 1, z: pp.z }; }
    if (cf.snd) w.playSound(cf.snd, a.x, a.y, a.z, 2, cf.pitch || 1.0);
    showHead(w, a.x, a.y, a.z, cf.scale || 3, 4);
    boom(w, a.x, a.y, a.z, cf.boomR || 4, gw);
    dust(w, a.x, a.y, a.z, gw, 24, (cf.radius || 6) * 0.5);
    if (cf.p1) fx(w, cf.p1, a.x, a.y, a.z, 30, 1.2, 1.2, 1.2, 0.06);
    var es = enemies(w, a.x, a.y, a.z, cf.radius || 6, p);
    for (var i = 0; i < es.length; i++) {
        var ep = es[i].getPosition();
        var dx = ep.x - a.x, dy = (ep.y + 0.9) - a.y, dz = ep.z - a.z, d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.01;
        hurt(es[i], cf.dmg || 22, p);
        es[i].addMotion((dx / d) * (cf.knock || 1.4), (dy / d) * 0.6 + (cf.up || 0.4), (dz / d) * (cf.knock || 1.4));
        es[i].setFallDistance(0);
    }
}

// --- Işın / lazer (kanal) ---
function eng_beam(c, sk) {
    var p = c.getPlayer(); if (!p) return; if (guard(p, sk.k)) return;
    var cf = sk.cfg, gw = glowOf(sk);
    etitle(p, sk);
    var ch = cf.channel || 0, t = 0;
    function fire(ctx) {
        var pl = ctx.getPlayer(); if (!pl) return;
        var ww = ctx.getWorld(), pos = pl.getPosition(), eh = pl.getEyeHeight(), look = pl.getLook();
        var ox = pos.x + look.x * 0.6, oy = pos.y + eh, oz = pos.z + look.z * 0.6;
        showHead(ww, ox, oy, oz, 1.2, 2);
        var rng = cf.range || 24;
        for (var s = 1; s <= rng; s++) {
            var bx = ox + look.x * s, by = oy + look.y * s, bz = oz + look.z * s;
            if (cf.p1) fx(ww, cf.p1, bx, by, bz, 2, 0.05, 0.05, 0.05, 0);
            dust(ww, bx, by, bz, gw, 1, 0.08);
            if (s % 3 === 0) showHead(ww, bx, by, bz, 0.8, 2);
            var es = enemies(ww, bx, by, bz, cf.hitR || 1.6, pl);
            for (var i = 0; i < es.length; i++) { hurt(es[i], cf.dmg || 4, pl); if (cf.burn) es[i].setBurning(cf.burn); }
        }
        if (cf.snd && t % 4 === 0) ww.playSound(cf.snd, pos.x, oy, pos.z, 0.8, cf.pitch || 0.9);
        t++;
        if (t < ch) ctx.scheduleScript(1, fire);
    }
    if (ch <= 0) fire(c);
    else c.scheduleScript(1, fire);
}

// --- Nova (genişleyen kabuk) ---
function eng_nova(c, sk) {
    var p = c.getPlayer(); if (!p) return; if (guard(p, sk.k)) return;
    var cf = sk.cfg, pos = p.getPosition(), cx = pos.x, cy = pos.y + 1, cz = pos.z, gw = glowOf(sk);
    etitle(p, sk);
    if (cf.snd) c.getWorld().playSound(cf.snd, cx, cy, cz, 4, cf.pitch || 0.7);
    var ticks = cf.ticks || 10, maxR = cf.maxR || 14;
    for (var ring = 0; ring < ticks; ring++) {
        (function (st) {
            c.scheduleScript((cf.charge || 0) + st, function (cc) {
                var ww = cc.getWorld(), R = 1 + (st / ticks) * maxR;
                for (var b = 1; b < 4; b++) {
                    var phi = (b / 4) * Math.PI - Math.PI / 2, rr = R * Math.cos(phi), yy = cy + R * Math.sin(phi);
                    var per = Math.max(4, Math.min(12, Math.floor(rr)));
                    for (var j = 0; j < per; j++) { var aa = (j / per) * Math.PI * 2 + st * 0.3; showHead(ww, cx + Math.cos(aa) * rr, yy, cz + Math.sin(aa) * rr, 1.1, 2); }
                }
                if (cf.p1) fx(ww, cf.p1, cx, cy, cz, 6, R * 0.3, R * 0.3, R * 0.3, 0.02);
                ringDust(ww, cx, cy, cz, R, gw, Math.max(14, Math.round(R * 3)));
                var es = enemies(ww, cx, cy, cz, R + 1, p);
                for (var i = 0; i < es.length; i++) { var ep = es[i].getPosition(); var d = dist3(cx, cy, cz, ep.x, ep.y + 0.9, ep.z); if (Math.abs(d - R) < 2) { hurt(es[i], cf.dmg || 10, p); var dx = ep.x - cx, dz = ep.z - cz, dd = Math.sqrt(dx * dx + dz * dz) || 0.01; es[i].addMotion((dx / dd) * (cf.knock || 1.4), 0.5, (dz / dd) * (cf.knock || 1.4)); es[i].setFallDistance(0); } }
            });
        })(ring);
    }
}

// --- Aura (dönen yüz/avatar) ---
function eng_aura(c, sk) {
    var p = c.getPlayer(); if (!p) return; if (guard(p, sk.k)) return;
    var cf = sk.cfg, key = "bk_" + sk.k + "_id", nid = p.getStates().getNumber(key) + 1, gw = glowOf(sk), gen0 = bkGen(p);
    p.getStates().setNumber(key, nid);
    etitle(p, sk);
    if (cf.snd) c.getWorld().playSound(cf.snd, p.getPosition().x, p.getPosition().y, p.getPosition().z, 1.4, 1.4);
    var t = 0, DUR = cf.dur || 120, sid = nid, COUNT = cf.count || 4, R = cf.radius || 2.4, axes = cf.axes || 1;
    function loop(ctx) {
        var pl = ctx.getPlayer(); if (!pl) return;
        if (pl.getStates().getNumber(key) !== sid) return;
        if (pl.getStates().getNumber("bk_gen") !== gen0) return;
        if (t >= DUR) return;
        var po = pl.getPosition(), ww = ctx.getWorld(), cy = po.y + 1.0;
        for (var ax = 0; ax < axes; ax++) {
            for (var k = 0; k < COUNT; k++) {
                var a = t * 0.18 + (k / COUNT) * Math.PI * 2, x, y, z;
                if (ax === 0) { x = po.x + Math.cos(a) * R; y = cy; z = po.z + Math.sin(a) * R; }
                else if (ax === 1) { x = po.x + Math.cos(a) * R; y = cy + Math.sin(a) * R; z = po.z; }
                else { x = po.x; y = cy + Math.sin(a) * R; z = po.z + Math.cos(a) * R; }
                if (cf.useAvatar) showAvatar(ww, x, po.y, z, yawTo(po.x - x, po.z - z) + 180, 2);
                else showHead(ww, x, y, z, 1.1, 2);
                dust(ww, x, y, z, gw, 1, 0.12);
            }
        }
        var es = enemies(ww, po.x, cy, po.z, R + 0.8, pl);
        for (var i = 0; i < es.length; i++) { hurt(es[i], cf.dmg || 4, pl); var ep = es[i].getPosition(); es[i].addMotion((ep.x - po.x) * 0.1, 0.12, (ep.z - po.z) * 0.1); }
        t++; ctx.scheduleScript(cf.step || 2, loop);
    }
    c.scheduleScript(1, loop);
}

// --- Yağmur (yüz/avatar meteor) ---
function eng_rain(c, sk) {
    var p = c.getPlayer(); if (!p) return; if (guard(p, sk.k)) return;
    var cf = sk.cfg, w = c.getWorld(), a = aimPoint(p, cf.range || 50), gw = glowOf(sk);
    etitle(p, sk);
    if (cf.snd) w.playSound(cf.snd, a.x, a.y, a.z, 2, 0.6);
    var N = cf.count || 8, steps = 12, spread = cf.spread || 10;
    for (var m = 0; m < N; m++) {
        (function (idx) {
            var ox = a.x + (Math.random() - 0.5) * spread, oz = a.z + (Math.random() - 0.5) * spread;
            var topY = a.y + 22 + Math.random() * 4, delay = idx * 4, yaw = Math.random() * 360;
            for (var sgi = 0; sgi <= steps; sgi++) {
                (function (st) {
                    c.scheduleScript(delay + st, function (cc) {
                        var ww = cc.getWorld(), yy = topY - (topY - a.y) * (st / steps);
                        if (cf.useAvatar) showAvatar(ww, ox, yy, oz, yaw, 2); else showHead(ww, ox, yy, oz, 2.2, 2);
                        fx(ww, "flame", ox, yy, oz, 6, 0.2, 0.2, 0.2, 0.02);
                        fx(ww, "largesmoke", ox, yy, oz, 5, 0.2, 0.2, 0.2, 0.02);
                    });
                })(sgi);
            }
            c.scheduleScript(delay + steps + 1, function (cc) {
                var ww = cc.getWorld(), caster = cc.getPlayer();
                boom(ww, ox, a.y, oz, cf.boomR || 3, gw);
                var es = enemies(ww, ox, a.y, oz, cf.perR || 3.5, caster);
                for (var i = 0; i < es.length; i++) { hurt(es[i], cf.dmg || 14, caster); es[i].setFallDistance(0); }
            });
        })(m);
    }
}

// --- Girdap / kara delik ---
function eng_vacuum(c, sk) {
    var p = c.getPlayer(); if (!p) return; if (guard(p, sk.k)) return;
    var cf = sk.cfg, w = c.getWorld(), a = aimPoint(p, cf.range || 40), gw = glowOf(sk);
    etitle(p, sk);
    if (cf.snd) w.playSound(cf.snd, a.x, a.y, a.z, 3, 0.3);
    var t = 0, DUR = cf.dur || 70, R = cf.radius || 10;
    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer();
        if (t >= DUR) {
            boom(ww, a.x, a.y, a.z, cf.boomR || 5, gw);
            var fes = enemies(ww, a.x, a.y, a.z, 6, caster);
            for (var i = 0; i < fes.length; i++) hurt(fes[i], cf.dmg || 20, caster);
            return;
        }
        var pulse = 1.5 + Math.sin(t * 0.4) * 0.5;
        showHead(ww, a.x, a.y, a.z, pulse * 2.0, 2);
        fx(ww, "dragonbreath", a.x, a.y, a.z, 30, 1.2, 1.2, 1.2, 0.04);
        fx(ww, "portal", a.x, a.y, a.z, 12, 1, 1, 1, 0.05);
        dust(ww, a.x, a.y, a.z, gw, 12, 1.2);
        var es = enemies(ww, a.x, a.y, a.z, R, caster);
        for (var k = 0; k < es.length; k++) {
            var ep = es[k].getPosition();
            var dx = a.x - ep.x, dy = a.y - (ep.y + 0.9), dz = a.z - ep.z, d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.01;
            if (d < 1.6) hurt(es[k], cf.dmg2 || 8, caster);
            else { var f = (cf.pull || 0.55) * (1 - d / R); es[k].addMotion((dx / d) * f, (dy / d) * f + 0.04, (dz / d) * f); es[k].setFallDistance(0); }
        }
        t++; ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}

// --- İtiş (radyal) ---
function eng_repel(c, sk) {
    var p = c.getPlayer(); if (!p) return; if (guard(p, sk.k)) return;
    var cf = sk.cfg, w = c.getWorld(), pos = p.getPosition(), cx = pos.x, cy = pos.y + 1, cz = pos.z, gw = glowOf(sk);
    etitle(p, sk);
    if (cf.snd) w.playSound(cf.snd, cx, cy, cz, 2, 1.2);
    var es = enemies(w, cx, cy, cz, cf.radius || 8, p);
    for (var i = 0; i < es.length; i++) {
        var ep = es[i].getPosition();
        var dx = ep.x - cx, dy = (ep.y + 0.5) - cy, dz = ep.z - cz, d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.01;
        es[i].addMotion((dx / d) * (cf.force || 2.2), (dy / d) * 0.4 + (cf.up || 0.6), (dz / d) * (cf.force || 2.2));
        es[i].setFallDistance(0); hurt(es[i], cf.dmg || 8, p);
    }
    for (var s = 0; s < 6; s++) {
        (function (st) {
            c.scheduleScript(st, function (cc) {
                var ww = cc.getWorld(), r = 1 + st * 1.3;
                for (var j = 0; j < 10; j++) { var aa = (j / 10) * Math.PI * 2; showHead(ww, cx + Math.cos(aa) * r, cy, cz + Math.sin(aa) * r, 1.3, 2); }
                ringDust(ww, cx, cy, cz, r, gw, 18);
            });
        })(s);
    }
}

// --- Kalabalık kontrolü (freeze/float/launch/slam) ---
function eng_cc(c, sk) {
    var p = c.getPlayer(); if (!p) return; if (guard(p, sk.k)) return;
    var cf = sk.cfg, w = c.getWorld(), pos = p.getPosition();
    etitle(p, sk);
    if (cf.snd) w.playSound(cf.snd, pos.x, pos.y, pos.z, 2, 1.0);
    var es = enemies(w, pos.x, pos.y + 1, pos.z, cf.radius || 8, p);
    var pots = [];
    if (cf.potions) for (var pi = 0; pi < cf.potions.length; pi++) { var pp = mappet.getPotion(cf.potions[pi]); if (pp) pots.push(pp); }
    if (cf.type === "launch") {
        for (var i = 0; i < es.length; i++) { var ep = es[i].getPosition(); es[i].setMotion(0, cf.power || 1.3, 0); es[i].setFallDistance(0); hurt(es[i], cf.dmg || 6, p); showHead(w, ep.x, ep.y + 2, ep.z, 1.2, 3); }
        return;
    }
    if (cf.type === "slam") {
        for (var i2 = 0; i2 < es.length; i2++) { es[i2].setMotion(0, -3, 0); es[i2].setFallDistance(0); hurt(es[i2], cf.dmg || 16, p); }
        return;
    }
    var locked = [];
    for (var i3 = 0; i3 < es.length; i3++) {
        var e = es[i3], ep3 = e.getPosition();
        if (cf.type === "freeze") { try { e.lockPosition(ep3.x, ep3.y, ep3.z); var rot3 = e.getRotations(); e.lockRotation(rot3.y, rot3.x, rot3.z); } catch (er) {} }
        locked.push(e);
        for (var k = 0; k < pots.length; k++) e.applyPotion(pots[k], cf.dur || 80, 250, false);
    }
    var t = 0, DUR = cf.dur || 70;
    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer();
        for (var i = 0; i < locked.length; i++) {
            var e2 = locked[i]; if (!e2) continue;
            var ep; try { ep = e2.getPosition(); } catch (er) { continue; }
            if (cf.type === "freeze") e2.setMotion(0, -0.02, 0);
            else e2.setMotion((Math.random() - 0.5) * 0.05, 0.12, (Math.random() - 0.5) * 0.05);
            e2.setFallDistance(0);
            showHead(ww, ep.x, ep.y + e2.getHeight() + 0.3, ep.z, 1.1, 2);
            if (cf.p1) fx(ww, cf.p1, ep.x, ep.y + 1, ep.z, 6, 0.4, 0.6, 0.4, 0.02);
            if (t % 12 === 0) hurt(e2, cf.tick || 3, caster);
        }
        t++;
        if (t >= DUR) { if (cf.type === "freeze") for (var j = 0; j < locked.length; j++) { try { locked[j].unlockPosition(); locked[j].unlockRotation(); } catch (er) {} } return; }
        ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}

// --- Kişisel buff / şifa ---
function eng_buff(c, sk) {
    var p = c.getPlayer(); if (!p) return; if (guard(p, sk.k)) return;
    var cf = sk.cfg, w = c.getWorld(), pos = p.getPosition();
    etitle(p, sk);
    if (cf.snd) w.playSound(cf.snd, pos.x, pos.y, pos.z, 1, 1.4);
    if (cf.potions) for (var i = 0; i < cf.potions.length; i++) { var po = mappet.getPotion(cf.potions[i].n); if (po) p.applyPotion(po, cf.potions[i].dur || 240, cf.potions[i].amp || 1, false); }
    if (cf.healFull) { try { p.setHp(p.getMaxHp()); } catch (e) {} }
    for (var s = 0; s < 10; s++) { var aa = (s / 10) * Math.PI * 2; showHead(w, pos.x + Math.cos(aa) * 1.2, pos.y + 1, pos.z + Math.sin(aa) * 1.2, 1.1, 6); }
    if (cf.p1) fx(w, cf.p1, pos.x, pos.y + 1, pos.z, 30, 0.6, 0.8, 0.6, 0.1);
    if (cf.msg) p.sendActionBar(cf.msg);
}

// --- Dash (blink / komet) ---
function eng_dash(c, sk) {
    var p = c.getPlayer(); if (!p) return; if (guard(p, sk.k)) return;
    var cf = sk.cfg, w = c.getWorld(), look = p.getLook(), gw = glowOf(sk);
    etitle(p, sk);
    if (cf.type === "blink") {
        var pos = p.getPosition(), eh = p.getEyeHeight(), a = aimPoint(p, cf.range || 30);
        var dx = a.x, dy = a.y - eh, dz = a.z;
        if (a.hit) { dx = a.x - look.x * 0.9; dz = a.z - look.z * 0.9; dy = (look.y < -0.2) ? a.y + 0.1 : a.y - eh + 0.2; }
        var sxx = pos.x, syy = pos.y + eh, szz = pos.z;
        for (var s = 0; s <= 8; s++) { var f = s / 8; showHead(w, sxx + (a.x - sxx) * f, syy + (a.y - syy) * f, szz + (a.z - szz) * f, 1.2, 4); fx(w, "portal", sxx + (a.x - sxx) * f, syy + (a.y - syy) * f, szz + (a.z - szz) * f, 8, 0.2, 0.2, 0.2, 0.05); }
        w.playSound("minecraft:entity.endermen.teleport", pos.x, pos.y, pos.z, 1.2, 1);
        try { p.setPosition(dx, dy, dz); p.setFallDistance(0); } catch (e) {}
        var np = p.getPosition();
        fx(w, "portal", np.x, np.y + 1, np.z, 30, 0.4, 0.8, 0.4, 0.1);
        return;
    }
    if (cf.snd) w.playSound(cf.snd, p.getPosition().x, p.getPosition().y, p.getPosition().z, 1.5, 0.8);
    var hitids = {}, t = 0, DUR = cf.dur || 14;
    function loop(ctx) {
        var pl = ctx.getPlayer(); if (!pl) return;
        var ww = ctx.getWorld();
        if (t >= DUR) return;
        pl.setMotion(look.x * 1.6, look.y * 0.8 + 0.1, look.z * 1.6); pl.setFallDistance(0);
        var po = pl.getPosition(), eh2 = pl.getEyeHeight(), cx = po.x, cy = po.y + eh2 * 0.6, cz = po.z;
        showHead(ww, cx, cy, cz, 2.4, 2);
        dust(ww, cx, cy, cz, gw, 6, 0.4);
        fx(ww, "flame", cx, cy, cz, 12, 0.4, 0.4, 0.4, 0.05);
        var es = enemies(ww, cx, cy, cz, 2.5, pl);
        for (var i = 0; i < es.length; i++) { var e = es[i], id; try { id = e.getUniqueId(); } catch (er) { id = "e" + i; } if (hitids[id]) continue; hitids[id] = true; hurt(e, cf.dmg || 18, pl); e.addMotion(look.x * 1.5, 0.5, look.z * 1.5); e.setFallDistance(0); }
        t++; ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}

// --- Çağırma (homing yüz/avatar) ---
function eng_summon(c, sk) {
    var p = c.getPlayer(); if (!p) return; if (guard(p, sk.k)) return;
    var cf = sk.cfg, w = c.getWorld(), pos = p.getPosition(), eh = p.getEyeHeight(), gw = glowOf(sk);
    etitle(p, sk);
    if (cf.snd) w.playSound(cf.snd, pos.x, pos.y, pos.z, 1.5, 1.0);
    var N = cf.count || 5;
    for (var m = 0; m < N; m++) {
        (function (idx) {
            var ang = (idx / N) * Math.PI * 2;
            var hx = pos.x + Math.cos(ang) * 1.4, hy = pos.y + (cf.useAvatar ? 0.2 : eh + 0.5), hz = pos.z + Math.sin(ang) * 1.4;
            var t = 0, LIFE = cf.life || 45;
            function fly(ctx) {
                var ww = ctx.getWorld(), caster = ctx.getPlayer();
                if (t >= LIFE) { boom(ww, hx, hy + (cf.useAvatar ? 1 : 0), hz, 1.5); return; }
                var list = ww.getEntities(hx, hy, hz, 18), best = null, bd = 999;
                for (var i = 0; i < list.size(); i++) { var e = list.get(i); if (e.isSame(caster) || !e.isLivingBase()) continue; var ep = e.getPosition(); var dd = dist3(hx, hy, hz, ep.x, ep.y + 0.9, ep.z); if (dd < bd) { bd = dd; best = e; } }
                var yaw = 0;
                if (best) {
                    var ep2 = best.getPosition();
                    var dx = ep2.x - hx, dy = (ep2.y + (cf.useAvatar ? 0 : 0.9)) - hy, dz = ep2.z - hz, d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.01, spd = cf.speed || 0.85;
                    hx += (dx / d) * spd; hy += (dy / d) * spd; hz += (dz / d) * spd; yaw = yawTo(dx, dz);
                    if (d < 1.7) { hurt(best, cf.dmg || 14, caster); boom(ww, hx, hy, hz, 1.5); return; }
                }
                if (cf.useAvatar) showAvatar(ww, hx, hy, hz, yaw, 2); else showHead(ww, hx, hy, hz, cf.scale || 1.4, 2);
                dust(ww, hx, hy + (cf.useAvatar ? 1 : 0), hz, gw, 2, 0.15);
                fx(ww, "portal", hx, hy + (cf.useAvatar ? 1 : 0), hz, 4, 0.1, 0.1, 0.1, 0.03);
                t++; ctx.scheduleScript(1, fly);
            }
            c.scheduleScript(idx * 2 + 1, fly);
        })(m);
    }
}

// --- Tuzak / mayın(lar) ---
function eng_trap(c, sk) {
    var p = c.getPlayer(); if (!p) return; if (guard(p, sk.k)) return;
    var cf = sk.cfg, w = c.getWorld(), pos = p.getPosition();
    etitle(p, sk);
    if (cf.snd) w.playSound(cf.snd, pos.x, pos.y, pos.z, 1, 0.5);
    var M = cf.count || 1, ringR = cf.ringR || 0;
    for (var m = 0; m < M; m++) {
        (function (idx) {
            var ang = (M > 1) ? (idx / M) * Math.PI * 2 : 0;
            var mx = pos.x + Math.cos(ang) * ringR, my = pos.y + 0.5, mz = pos.z + Math.sin(ang) * ringR;
            var t = 0, LIFE = 200;
            function loop(ctx) {
                var ww = ctx.getWorld(), caster = ctx.getPlayer();
                showHead(ww, mx, my, mz, 1.3 + Math.sin(t * 0.3) * 0.15, 2);
                fx(ww, "reddust", mx, my, mz, 2, 0.15, 0.05, 0.15, 0);
                if (enemies(ww, mx, my, mz, cf.trigR || 2.2, caster).length > 0) {
                    boom(ww, mx, my + 0.5, mz, cf.boomR || 4);
                    var hes = enemies(ww, mx, my, mz, (cf.boomR || 4) + 1, caster);
                    for (var i = 0; i < hes.length; i++) { var ep = hes[i].getPosition(); var dx = ep.x - mx, dz = ep.z - mz, d = Math.sqrt(dx * dx + dz * dz) || 0.01; hurt(hes[i], cf.dmg || 20, caster); hes[i].addMotion((dx / d) * 1.1, 0.7, (dz / d) * 1.1); hes[i].setFallDistance(0); }
                    return;
                }
                t++;
                if (t < LIFE) ctx.scheduleScript(2, loop);
            }
            c.scheduleScript(idx * 2 + 1, loop);
        })(m);
    }
}

// --- Sütun (yukarı fırlatan) ---
function eng_pillar(c, sk) {
    var p = c.getPlayer(); if (!p) return; if (guard(p, sk.k)) return;
    var cf = sk.cfg, w = c.getWorld(), a = aimPoint(p, cf.range || 30), gw = glowOf(sk);
    etitle(p, sk);
    if (cf.snd) w.playSound(cf.snd, a.x, a.y, a.z, 2, 0.7);
    var t = 0, H = cf.height || 12;
    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer();
        if (t >= H) return;
        var yy = a.y + t * 1.2;
        showHead(ww, a.x, yy, a.z, 2.2, 2);
        dust(ww, a.x, yy, a.z, gw, 4, 0.5);
        fx(ww, "cloud", a.x, yy, a.z, 8, 0.3, 0.1, 0.3, 0.02);
        fx(ww, "endRod", a.x, yy, a.z, 6, 0.2, 0.1, 0.2, 0.05);
        var es = enemies(ww, a.x, a.y + 1.5, a.z, 2.5, caster);
        for (var i = 0; i < es.length; i++) { es[i].setMotion(0, cf.up || 1.4, 0); es[i].setFallDistance(0); hurt(es[i], cf.dmg || 6, caster); }
        t++; ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}

// --- Duvar (geçici cam + yüz) ---
function eng_wall(c, sk) {
    var p = c.getPlayer(); if (!p) return; if (guard(p, sk.k)) return;
    var cf = sk.cfg, w = c.getWorld(), pos = p.getPosition(), look = p.getLook(), bx = lookBasis(look);
    etitle(p, sk);
    var glass = mappet.createBlockState("minecraft:stained_glass", (cf.meta != null ? cf.meta : 11));
    var saved = [], W = cf.width || 2, H = cf.height || 4;
    for (var wd = -W; wd <= W; wd++) {
        for (var h = 0; h < H; h++) {
            var bxi = Math.round(pos.x + look.x * 2 + bx.rx * wd), byi = Math.floor(pos.y) + h, bzi = Math.round(pos.z + look.z * 2 + bx.rz * wd);
            try {
                var cur = w.getBlock(bxi, byi, bzi), id = cur.getBlockId();
                if (id === "minecraft:air" || id === "minecraft:tallgrass" || id === "minecraft:snow_layer") {
                    saved.push({ x: bxi, y: byi, z: bzi, s: cur });
                    w.setBlock(glass, bxi, byi, bzi);
                    showHead(w, bxi + 0.5, byi + 0.5, bzi + 0.5, 1.0, cf.dur || 200);
                }
            } catch (e) {}
        }
    }
    w.playSound("minecraft:block.glass.place", pos.x, pos.y, pos.z, 2, 0.8);
    c.scheduleScript(cf.dur || 200, function (cc) {
        var ww = cc.getWorld();
        for (var i = 0; i < saved.length; i++) {
            var b = saved[i];
            try { if (ww.getBlock(b.x, b.y, b.z).getBlockId() === "minecraft:stained_glass") ww.setBlock(b.s, b.x, b.y, b.z); } catch (e) {}
            fx(ww, "cloud", b.x + 0.5, b.y + 0.5, b.z + 0.5, 4, 0.2, 0.2, 0.2, 0.02);
        }
        ww.playSound("minecraft:block.glass.break", pos.x, pos.y, pos.z, 2, 1);
    });
}

// --- Toggle (sürekli effect aç/kapat) ---
function eng_toggle(c, sk) {
    var p = c.getPlayer(); if (!p) return; if (guard(p, sk.k)) return;
    var cf = sk.cfg, st = p.getStates(), flag = "bk_" + sk.k + "_on", idk = "bk_" + sk.k + "_id";
    var on = st.getNumber(flag) > 0, w = c.getWorld(), pp = p.getPosition();
    var eff = cf.effect || "resistance", amp = cf.amp || 5;
    if (on) {
        st.setNumber(flag, 0); st.setNumber(idk, st.getNumber(idk) + 1);
        try { p.executeCommand("effect @s " + eff + " 0"); } catch (e) {}
        p.sendTitleDurations(1, 18, 6); p.sendTitle("§7§l" + sk.f); p.sendSubtitle("§c§lKAPALI");
        w.playSound("minecraft:block.beacon.deactivate", pp.x, pp.y, pp.z, 1.2, 1);
        return;
    }
    var nid = st.getNumber(idk) + 1; st.setNumber(flag, 1); st.setNumber(idk, nid);
    p.sendTitleDurations(1, 22, 8); p.sendTitle(sk.col + "§l" + sk.f); p.sendSubtitle("§a§lAÇIK");
    w.playSound("minecraft:block.beacon.activate", pp.x, pp.y, pp.z, 1.5, 1.3);
    var myid = nid;
    function loop(ctx) {
        var pl = ctx.getPlayer(); if (!pl) return;
        var s = pl.getStates();
        if (s.getNumber(flag) <= 0) return;
        if (s.getNumber(idk) !== myid) return;
        try { pl.executeCommand("effect @s " + eff + " 3 " + amp + " true"); } catch (e) {}
        var po = pl.getPosition(), ww = ctx.getWorld();
        showHead(ww, po.x, po.y + 1.3, po.z, 1.0, 6);
        fx(ww, "endRod", po.x, po.y + 1, po.z, 4, 0.5, 0.9, 0.5, 0.01);
        ctx.scheduleScript(20, loop);
    }
    c.scheduleScript(1, loop);
}

// --- Alan (dome) ---
function eng_domain(c, sk) {
    var p = c.getPlayer(); if (!p) return; if (guard(p, sk.k)) return;
    var cf = sk.cfg, w = c.getWorld(), pos = p.getPosition(), cx = pos.x, cz = pos.z, cy = pos.y + 1.2, R = cf.radius || 9, gw = glowOf(sk);
    p.sendTitleDurations(8, 40, 20); p.sendTitle(sk.col + "§l" + sk.f); p.sendSubtitle("§d§lBARIŞ KESER");
    w.playSound("minecraft:entity.wither.spawn", cx, cy, cz, 4, 0.4);
    try { atmosphere(c, p, R + 14, BK_SKY_URL, gw); } catch (eA) {}
    var pots = [];
    if (cf.potions) for (var i = 0; i < cf.potions.length; i++) { var pp = mappet.getPotion(cf.potions[i]); if (pp) pots.push(pp); }
    var t = 0, EXP = 18, SUS = cf.dur || 120;
    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer();
        if (cf.avatar) showAvatar(ww, cx, pos.y, cz, (t * 6) % 360, 2);
        if (t < EXP) { domeHeadShell(ww, cx, cy, cz, R * (t / EXP), t * 0.2); t++; ctx.scheduleScript(1, loop); return; }
        var stp = t - EXP;
        if (stp >= SUS) { ww.playSound("minecraft:entity.enderdragon.growl", cx, cy, cz, 4, 0.6); boom(ww, cx, cy, cz, 6, gw); try { clearAtmosphere(ctx, caster, R + 14); } catch (eA) {} return; }
        domeHeadShell(ww, cx, cy, cz, R, stp * 0.12);
        fx(ww, "endRod", cx, cy, cz, 6, R * 0.6, R * 0.5, R * 0.6, 0);
        var es = enemies(ww, cx, cy, cz, R, caster);
        for (var k = 0; k < es.length; k++) {
            var e = es[k], ep = e.getPosition();
            e.setMotion(0, -0.04, 0); e.setFallDistance(0);
            for (var j = 0; j < pots.length; j++) e.applyPotion(pots[j], 30, (cf.amp != null ? cf.amp : 200), false);
            showHead(ww, ep.x, ep.y + e.getHeight() + 0.4, ep.z, 1.2, 2);
            fx(ww, "enchantmenttable", ep.x, ep.y + 1, ep.z, 10, 0.6, 0.9, 0.6, 1.0);
            if (stp % 10 === 0) hurt(e, cf.dmg || 4, caster);
        }
        t++; ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}

// --- Güneş (tepeden ışın yağdıran) ---
function eng_sun(c, sk) {
    var p = c.getPlayer(); if (!p) return; if (guard(p, sk.k)) return;
    var cf = sk.cfg, w = c.getWorld(), pos = p.getPosition();
    p.sendTitleDurations(5, 40, 15); p.sendTitle(sk.col + "§l" + sk.f); p.sendSubtitle("§6§lBARIŞ KESER");
    w.playSound("minecraft:entity.wither.spawn", pos.x, pos.y + 18, pos.z, 5, 0.5);
    var t = 0, DUR = cf.dur || 80, H = cf.height || 18, RAD = cf.radius || 16;
    try { atmosphere(c, p, RAD + 14, BK_SKY_URL, glowOf(sk)); } catch (eA) {}
    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer(), cp = caster.getPosition();
        var sx = cp.x, sy = cp.y + H, sz = cp.z;
        showHead(ww, sx, sy, sz, 9, 3);
        fx(ww, "flame", sx, sy, sz, 30, 2, 2, 2, 0.05);
        if (t % 8 === 0) {
            var es = enemies(ww, cp.x, cp.y, cp.z, RAD, caster);
            for (var i = 0; i < es.length; i++) {
                var e = es[i], ep = e.getPosition();
                for (var s = 0; s <= 10; s++) { var f = s / 10; var lx = sx + (ep.x - sx) * f, ly = sy + ((ep.y + 1) - sy) * f, lz = sz + (ep.z - sz) * f; fx(ww, "reddust", lx, ly, lz, 2, 0.05, 0.05, 0.05, 0); if (s % 3 === 0) showHead(ww, lx, ly, lz, 0.9, 2); }
                boom(ww, ep.x, ep.y + 1, ep.z, 2.5); hurt(e, cf.dmg || 14, caster); e.setBurning(2);
                ww.playSound("minecraft:entity.lightning.thunder", ep.x, ep.y, ep.z, 3, 1);
            }
        }
        t++; if (t >= DUR) { try { clearAtmosphere(ctx, caster, RAD + 14); } catch (eA) {} return; } ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}

// --- Bumerang (gidip gelen yüz) ---
function eng_boomerang(c, sk) {
    var p = c.getPlayer(); if (!p) return; if (guard(p, sk.k)) return;
    var cf = sk.cfg, w = c.getWorld(), pos = p.getPosition(), eh = p.getEyeHeight(), look = p.getLook();
    var sx = pos.x + look.x * 1.5, sy = pos.y + eh, sz = pos.z + look.z * 1.5, gw = glowOf(sk);
    etitle(p, sk);
    w.playSound("minecraft:entity.snowball.throw", sx, sy, sz, 1.2, 0.9);
    var sp = 1.4, maxd = cf.range || 22, t = 0, phase = 0, hx = sx, hy = sy, hz = sz;
    function loop(ctx) {
        var ww = ctx.getWorld(), caster = ctx.getPlayer();
        if (phase === 0) { var d = t * sp; if (d >= maxd) phase = 1; else { hx = sx + look.x * d; hy = sy + look.y * d; hz = sz + look.z * d; } }
        if (phase === 1) {
            var cp = caster.getPosition(), tx = cp.x, ty = cp.y + eh, tz = cp.z;
            var dx = tx - hx, dy = ty - hy, dz = tz - hz, dd = Math.sqrt(dx * dx + dy * dy + dz * dz);
            if (dd < 1.6) { ww.playSound("minecraft:entity.item.pickup", tx, ty, tz, 1, 1.2); return; }
            var s2 = Math.min(sp * 1.3, dd); hx += (dx / dd) * s2; hy += (dy / dd) * s2; hz += (dz / dd) * s2;
        }
        showHead(ww, hx, hy, hz, 2.0, 3);
        dust(ww, hx, hy, hz, gw, 3, 0.2);
        fx(ww, "endRod", hx, hy, hz, 5, 0.1, 0.1, 0.1, 0.02);
        var es = enemies(ww, hx, hy, hz, 2.2, caster);
        for (var i = 0; i < es.length; i++) { hurt(es[i], cf.dmg || 10, caster); es[i].setFallDistance(0); }
        t++; if (t > 200) return; ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}
