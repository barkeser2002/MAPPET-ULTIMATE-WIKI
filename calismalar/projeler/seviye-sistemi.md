# Proje P4: Seviye sistemi

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](seviye-sistemi-2.md)

**Düzey:** proje · **Süre:** 2,5 saat · **Önce oku:** [yetenek ağacı](../../rehberler/sistemler/yetenek-agaci.md), [panel iskeleti](../../rehberler/sistemler/panel-iskeleti.md) · **Önceki:** [O8](../orta/siralama-tablosu.md), [İ6](../ileri/veri-gocu.md)

## Ne yapacağız

Oyuncuların yaratık öldürerek XP kazandığı, XP doldukça seviye atladığı bir sistem: belirli seviyelerde ödül, ilerlemeyi gösteren bir panel ve sunucunun en yüksek seviyeli oyuncuları.

## Tasarım

- Profil: oyuncunun state'inde tek JSON, `{ xp, seviye }`. `xp` o seviyede birikendir; seviye atlayınca artan kısım sonraki seviyeye taşınır.
- Bütün XP tek kapıdan girer: `xpVer(c, p, miktar)`. Öldürme, görev, günlük ödül, hepsi onu çağırır.
- Sayılar tabloda: hangi yaratık kaç XP, hangi seviye ne ödül. Formül tek fonksiyonda: `gerekli(seviye)`.
- Sıralama sunucu state'inde, [O8](../orta/siralama-tablosu.md)'deki biçimde; yalnızca seviye atlanınca güncellenir.

## Adım 1: profil ve formül

```javascript
var EN_COK_SEVIYE = 50;
var XP_TABLO = { "minecraft:zombie": 5, "minecraft:skeleton": 6, "minecraft:creeper": 8, "minecraft:enderman": 15, "*": 2 };
var ODUL = { 5: ["minecraft:iron_ingot", 8], 10: ["minecraft:gold_ingot", 8], 20: ["minecraft:diamond", 3] };

function gerekli(seviye) { return 100 + (seviye - 1) * 50; }

function profilOku(p)
{
    var pr = null;

    try { pr = JSON.parse(String(p.getStates().getString("sv_profil")) || "null"); } catch (e) {}

    if (!pr || typeof pr !== "object") pr = {};
    if (typeof pr.xp !== "number" || pr.xp < 0) pr.xp = 0;
    if (typeof pr.seviye !== "number" || pr.seviye < 1) pr.seviye = 1;

    return pr;
}

function profilYaz(p, pr) { p.getStates().setString("sv_profil", JSON.stringify(pr)); }
```
