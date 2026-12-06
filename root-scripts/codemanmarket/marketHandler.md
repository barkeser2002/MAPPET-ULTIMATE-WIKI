# codemanmarket.js — marketHandler() (satır 310)

[← codemanmarket.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](marketHandler-2.md)

```javascript
function marketHandler(c) {
    var p = oyuncuAl(c);
    if (!p) return;
    var uc = p.getUIContext();
    if (!uc || uc.isClosed()) return;
    var last = String(uc.getLast() || ""), oyuncu = ad(p);

    if (last === "km_kapat") { p.closeUI(); return; }

    if (last.indexOf("km_s") === 0) {
        var yeni = Number(last.substring(4));
        if (isNaN(yeni) || yeni < 0 || yeni >= MARKET_CFG.slotSayisi) return;
        var eski = SECIM[oyuncu] || 0;
        SECIM[oyuncu] = yeni;
        DURUM[oyuncu] = "Slot #" + (yeni + 1) + " secildi.";
        guncelle(c, uc, p, veriOku(c), eski);
        return;
    }

    if (last !== "km_al") return;

    var veri = veriOku(c), idx = SECIM[oyuncu] || 0, s = veri.slotlar[idx];
    var pre = "§5§l[" + MARKET_CFG.marketAdi + "] ";

    if (imza(s) !== GORULEN[oyuncu]) {
        DURUM[oyuncu] = "Urun az once degisti, bilgileri kontrol edip tekrar bas.";
    } else if (!s.dolu) {
        DURUM[oyuncu] = "Bu slot bos, satin alinamaz!";
    } else if (s.stok <= 0) {
        DURUM[oyuncu] = "Stok tukendi! Bu urunden kalmadi.";
    } else if (zumrutSay(p) < s.fiyat) {
        DURUM[oyuncu] = "Yetersiz elmas! Gereken: " + s.fiyat + " Zumrut.";
    } else {
        var it = itemOlustur(s);
        if (!it) {
            DURUM[oyuncu] = "HATA: Urun olusturulamadi.";
        } else if (!yerVar(p, it)) {
            DURUM[oyuncu] = "HATA: Envanterinde yeterli yer yok!";
        } else if (!zumrutDus(p, s.fiyat)) {
            DURUM[oyuncu] = "HATA: Elmas dusulemedi.";
        } else {
            p.giveItem(it, false, true);
            s.stok = Math.max(0, s.stok - 1);
            veriKaydet(c, veri);
            DURUM[oyuncu] = kirp(s.ad, 120) + " alindi! Kalan stok: " + s.stok;
```
