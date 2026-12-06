# codemanmorph.js — karakterUygula() (satır 309)

[← codemanmorph.js](index.md) · [← Master](../../wiki.md)

```javascript
function karakterUygula(c, p, cinsiyet, skin, uc, t) {
    var morph = null;
    try { morph = skinMorph(skin, cinsiyet); } catch (e) {}
    if (!morph || !p.setMorph(morph)) {
        if (t) { t.durum = "HATA: Beden formu olusturulamadi."; guncelle(uc, t, false); }
        hataGoster(p, "Beden formu yuklenemedi.");
        return false;
    }
 
    var oy = ad(p), st = p.getStates();
    if (gs(st, "cm_cinsiyet") !== cinsiyet) st.setString("cm_cinsiyet", cinsiyet);
    if (gs(st, "cm_skin") !== skin) st.setString("cm_skin", skin);
    try { if (st.getNumber("cm_done") !== 1) st.setNumber("cm_done", 1); } catch (eN) {}
    try {
        var ss = c.getServer().getStates(), k = oy.toLowerCase();
        ss.setString("cm_cinsiyet_" + k, cinsiyet);
        ss.setString("cm_skin_" + k, skin);
        ss.setNumber("cm_zaman_" + k, Date.now());
    } catch (eS) {}
    try { c.executeCommand("mp event trigger " + oy + " " + CONFIG.olay); } catch (eC) {}
 
    delete TASLAK[oy];
    p.closeUI();
    try {
        p.sendTitleDurations(10, 50, 15);
        p.sendTitle("§4§l" + cinsiyetYazi(cinsiyet));
        p.sendSubtitle("§7Morphun muhurlendi.");
        var pos = p.getPosition();
        p.playSound("minecraft:entity.player.levelup", pos.x, pos.y, pos.z, 1.0, 0.7);
    } catch (eT) {}
    efekt(c, oy);
    mesaj(p, "§4[MORPH] §fMorphun ayarlandi: §c" + cinsiyetYazi(cinsiyet));
    return true;
}
```
