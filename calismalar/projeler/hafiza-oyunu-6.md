# Proje P1: Hafıza oyunu

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 6/7 · [önceki](hafiza-oyunu-5.md) · [sonraki](hafiza-oyunu-7.md)

## Adım 5: gecikmeli kapanma

```javascript
function kapat(c, ad, jeton, a, b)
{
    var s = yukle(ad);

    if (!s || s.jeton !== jeton) return;                                     // yeni oyun başlamış
    if (s.acik.length !== 2 || s.acik[0] !== a || s.acik[1] !== b) return;   // bu çift zaten kapanmış

    s.acik = [];
    kaydet(ad, s);

    var p = c.getServer().getPlayer(ad);
    var ctx = p ? p.getUIContext() : null;

    if (!ctx || ctx.isClosed() || !ctx.get("k" + a)) return;                 // menü kapalı: durum yine de düzeldi

    ctx.get("k" + a).label(yuz(s, a));
    ctx.get("k" + b).label(yuz(s, b));
    ctx.sendToPlayer();
}
```

Bu fonksiyon 16 tick sonra çalışır ve o arada her şey değişmiş olabilir: yeni oyun başlamış, menü kapanmış, oyuncu çıkmış olabilir. Sıra önemlidir: önce durum düzeltilir, ekran ancak hâlâ açıksa güncellenir. Tersini yaparsan menüyü kapatan oyuncunun oyunu iki açık kartla kilitli kalır.

## Bağlama

`main` bir eşyaya, bir NPC diyaloğuna ya da [oyun salonuna](../../rehberler/oyunlar/oyun-salonu.md) bağlanır. Denemek için: `/mp script exec @s hafiza`.

## Denetim listesi

- İki farklı kart aç, hemen üçüncüye tıkla: üçüncü açılmamalı.
- İki farklı kart aç, menüyü kapat, yeniden aç: kartlar kapalı gelmeli ve oyun sürmeli.
- İki farklı kart aç, hemen "Yeni oyun"a bas: 16 tick sonra yeni oyunun kartları kendiliğinden değişmemeli.
- Oyunu bitir, menüyü yeniden aç: yeni oyun başlamalı ve rekor görünmeli.
