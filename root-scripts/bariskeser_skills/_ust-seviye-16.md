# bariskeser_skills.js — üst seviye kod

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

Parça 16/23 · [önceki](_ust-seviye-15.md) · [sonraki](_ust-seviye-17.md)

```javascript
    { k:"z_domain", s:"Kara Alan",  f:"KARA ALAN",     col:"§5", bg:0x1a0a2a, d:"İçeri gireni ezen kara alan.",      cd:50000, eng:"domain", cfg:{radius:9,dur:120,dmg:4,avatar:true,potions:["slowness","blindness","weakness"]} },
    { k:"z_sun",    s:"Mahşer",     f:"MAHŞER GÜNEŞİ", col:"§e", bg:0x3a2a10, d:"Dev güneş alandaki herkesi ışınlar.",cd:55000,eng:"sun",    cfg:{radius:16,dur:80,dmg:14,height:18} },
    { k:"z_chakra", s:"Yüz Çarkı",  f:"YÜZ ÇARKI",     col:"§b", bg:0x10243a, d:"Gidip gelen yüz çarkı.",            cd:7000,  eng:"boomerang",cfg:{range:24,dmg:12} }
];

// =====================================================================
//  ENTRY
// =====================================================================




// =====================================================================
//  MENÜ  (Gojo tarzı, ad: BARIŞ KESER)
// =====================================================================








// =====================================================================
//  ORTAK YARDIMCILAR
// =====================================================================




// Cooldown + çift tetik (iki el) koruması tek kapıda






// --- Kafa görseli morph (bariskafa.png), ölçeğe göre, önbellekli ---
var _heads = {};



// --- Avatar morph (blockbuster.eyes/fred), önbellekli ---
var _ava = null;






// Bakışa dik eksenler (right + up)


// Nişan noktası — baktığın yer (rayTrace), olmazsa bakış vektörü izdüşümü


// Yakındaki canlı düşmanlar (caster hariç) -> JS dizisi


// Hasar — mümkünse oyuncuya atfederek (kill credit)
```
