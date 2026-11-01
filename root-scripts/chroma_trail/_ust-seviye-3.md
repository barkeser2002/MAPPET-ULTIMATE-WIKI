# chroma_trail.js — üst seviye kod

[← chroma_trail.js](index.md) · [← Master](../../wiki.md)

Parça 3/6 · [önceki](_ust-seviye-2.md) · [sonraki](_ust-seviye-4.md)

```javascript
var K_PENDING     = "ctrail_pending";       // cokme yedegi (oyuncu verisiyle kaydedilir)
var K_PENDING_SES = "ctrail_pending_ses";   // yedegin yazildigi sunucu oturumu

// mappet.set anahtarlari (bellekte, sunucu kapaninca silinir)
var G_CLAIMS = "ctrail_claims";   // java HashMap: "dim,x,y,z" -> "isim#gen"
var G_GEN    = "ctrail_gen_";     // + isim -> aktif loop numarasi
var G_HB     = "ctrail_hb_";      // + isim -> son kalp atisi (dunya tick'i)
var G_COUNT  = "ctrail_count_";   // + isim -> bekleyen blok sayisi
var G_CLICK  = "ctrail_click_";   // + isim -> son sag tik (ms)
var G_BOOT   = "ctrail_boot_done";
var G_SES    = "ctrail_session";  // bu sunucu oturumunun kimligi

// Server state (kalici, sadece temiz kapanista diske yazilir)
var S_PENDING     = "ctrail_pending_";      // + isim -> "dim,x,y,z,id,meta,pid,pmeta[,s];..."
var S_MIRROR_DONE = "ctrail_mirror_done_";  // + isim -> bu oturumun yedegi bayat

// Alti bos kalinca dusen bloklar
var FALLING = { "minecraft:sand": 1, "minecraft:gravel": 1, "minecraft:concrete_powder": 1 };

// Bunlar ayak alti blok olarak degistirilmez: degisince / geri gelince yan
// etkisi var (yaprak curur, golem dogar, sunger su ceker, devre kapanir)
var ORIG_SKIP = {
    "minecraft:leaves": 1, "minecraft:leaves2": 1, "minecraft:pumpkin": 1, "minecraft:lit_pumpkin": 1,
    "minecraft:observer": 1, "minecraft:piston": 1, "minecraft:sticky_piston": 1, "minecraft:sponge": 1,
    "minecraft:tnt": 1, "minecraft:redstone_block": 1
};

// Yaninda/altinda bunlar varsa dokunma: piston blogu kaydirir, portal
// cercevesi bozulur, kakao duser, observer sinyal verir
var NEIGH_SKIP = {
```
