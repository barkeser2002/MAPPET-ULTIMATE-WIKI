# codemanmorph.js — menuHandler() (satır 260)

[← codemanmorph.js](index.md) · [← Master](../../wiki.md)

```javascript
function menuHandler(c) {
    var p = oyuncuAl(c);
    if (!p) return;
    var uc = p.getUIContext();
    if (!uc || uc.isClosed()) return;
    var t = taslakAl(p);
    var last = String(uc.getLast() || "");
 
    // textbox degeri her olayda gelir
    try {
        var v = uc.getData().getString("tb_skin");
        if (v !== null && v !== undefined) t.skin = temizle(v).substring(0, CONFIG.skinMax);
    } catch (eD) {}
 
    if (last === "tb_skin") { guncelle(uc, t, false); return; }
    if (last === "btn_kapat") { if (!t.zorunlu) p.closeUI(); return; }
    if (last === "btn_erkek" || last === "btn_kadin") {
        t.cinsiyet = last === "btn_kadin" ? "kadin" : "erkek";
        t.durum = "Beden: " + cinsiyetYazi(t.cinsiyet) + " secildi.";
        guncelle(uc, t, true);
        return;
    }
    if (last === "btn_aci") {
        t.aci = (t.aci + 1) % ACI_AYARLARI.length;
        t.durum = "Bakis acisi: " + ACI_AYARLARI[t.aci].ad;
        guncelle(uc, t, true);
        return;
    }
    if (last === "btn_onizle") {
        t.durum = skinURLGecerli(t.skin) ? "Onizleme yenilendi." : "HATA: Gecerli bir skin linki gir (" + CONFIG.yuklemeUrl + ")";
        guncelle(uc, t, true);
        return;
    }
    if (last === "btn_olustur") {
        if (!skinURLGecerli(t.skin)) {
            t.durum = "HATA: Skin linki zorunlu! (http(s):// ile baslamali)";
            hataGoster(p, "Skin linki girmeden muhurleyemezsin.");
            guncelle(uc, t, false);
            return;
        }
        karakterUygula(c, p, t.cinsiyet, t.skin, uc, t);
    }
}
```
