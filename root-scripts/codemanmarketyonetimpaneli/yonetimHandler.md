# codemanmarketyonetimpaneli.js — yonetimHandler() (satır 269)

[← codemanmarketyonetimpaneli.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](yonetimHandler-2.md)

```javascript
function yonetimHandler(c) {
    var p = oyuncuAl(c);
    if (!p) return;
    var uc = p.getUIContext();
    if (!uc || uc.isClosed()) return;
    var last = String(uc.getLast() || ""), oyuncu = ad(p);

    if (last === "ky_kapat") { p.closeUI(); return; }
    if (!yetkiliMi(p)) { p.closeUI(); mesaj(p, "§cBu paneli kullanma yetkin yok."); return; }

    var veri = veriOku(c), idx = SECIM[oyuncu] || 0, s = veri.slotlar[idx];

    if (last.indexOf("ky_s") === 0) {
        var yeni = Number(last.substring(4));
        if (isNaN(yeni) || yeni < 0 || yeni >= PANEL_CFG.slotSayisi) return;
        slotButonu(uc.get("ky_s" + idx), veri.slotlar[idx], false);
        SECIM[oyuncu] = yeni;
        DURUM[oyuncu] = "Slot #" + (yeni + 1) + " secildi.";
        guncelle(uc, p, veri, false);
        return;
    }

    var d = BTN_ID[last];
    if (!d) return;

    if (last === "ky_elde") {
        var e = eldekiItem(p);
        if (!e) {
            DURUM[oyuncu] = "HATA: Ana elinde bir item tutmalisin!";
        } else {
            veri.slotlar[idx] = {
                slot: idx + 1, dolu: true,
                fiyat: s.dolu ? s.fiyat : PANEL_CFG.varsayilanFiyat,
                stok: s.stok > 0 ? s.stok : PANEL_CFG.varsayilanStok,
                id: e.id, ad: e.ad, adet: e.adet, meta: e.meta, nbt: "", snbt: e.snbt
            };
            DURUM[oyuncu] = veriKaydet(c, veri) ? "Slot #" + (idx + 1) + ": " + e.ad + " x" + e.adet + " kondu." : "HATA: Kaydedilemedi!";
        }
    } else if (last === "ky_bos") {
        veri.slotlar[idx] = bosSlot(idx);
        DURUM[oyuncu] = veriKaydet(c, veri) ? "Slot #" + (idx + 1) + " temizlendi." : "HATA: Kaydedilemedi!";
    } else if (d.tur === "fiyat") {
```
