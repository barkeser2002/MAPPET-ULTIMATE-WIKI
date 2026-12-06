# codemankasilma.js — kaynakHandler() (satır 214)

[← codemankasilma.js](index.md) · [← Master](../../wiki.md)

```javascript
function kaynakHandler(c) {
    ssAl(c);
    var p = oyuncuAl(c);
    if (!p) return;
    var uc = p.getUIContext();
    if (!uc) return;
    if (uc.isClosed()) { delete SAYAC[ad(p)]; return; }
 
    var last = String(uc.getLast() || "");
    if (last === "kk_kapat") { p.closeUI(); return; }
    if (last !== "kk_al") return;
 
    var oyuncu = ad(p);
    var kalan = kalanSn(p);
    if (kalan > 0) {
        DURUM[oyuncu] = "Bekle: " + sureYazi(kalan) + " sonra tekrar alabilirsin.";
        guncelle(uc, p);
        return;
    }
 
    var dusen = 0;
    for (var i = 0; i < KAYNAK_CFG.paketler.length; i++) {
        var pk = KAYNAK_CFG.paketler[i], it = null;
        try { it = mappet.createItem(pk.id, pk.adet, pk.meta || 0); } catch (e1) {}
        if (!it) continue;
        if (!yerVar(p, it)) dusen++;
        p.giveItem(it, false, true); // envanter doluysa yere birakir
    }
    try { SS.setNumber(sureAnahtar(p), simdiSn()); } catch (eS) {}
 
    DURUM[oyuncu] = "Paket alindi!" + (dusen > 0 ? " (Envanter dolu: " + dusen + " cesit yere dustu)" : "");
    mesaj(p, "§4§l[" + KAYNAK_CFG.menuAdi + "] §f5 dakikalik kaynak paketin verildi!");
    try { var pos = p.getPosition(); p.playSound("minecraft:entity.player.levelup", pos.x, pos.y, pos.z, 0.6, 1.4); } catch (eSnd) {}
    guncelle(uc, p);
    geriSayimBaslat(c, p);
}
```
