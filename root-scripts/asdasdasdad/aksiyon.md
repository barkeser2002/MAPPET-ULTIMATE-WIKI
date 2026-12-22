# asdasdasdad.js — aksiyon() (satır 750)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
function aksiyon(c, p, id) {
    var st = PS(p);
    var y = yogunluk(p);
    var herkes = Number(st.getNumber("kr_herkes")) === 1;

    if (id === "a_yenile") return "§7Oyuncu listesi yenilendi.";
    if (id === "a_yakin") {
        var yk = Number(st.getNumber("kr_yakin")) === 1 ? 0 : 1;
        st.setNumber("kr_yakin", yk);
        return yk === 1 ? "§7Sadece 20 blok yakındaki oyuncular gösteriliyor." : "§7Tüm oyuncular gösteriliyor.";
    }
    if (id === "a_yog") { st.setNumber("kr_yog", (y % 3) + 1); return "§7Yoğunluk: " + YOG_AD[(y % 3) + 1]; }
    if (id === "a_hedef") { st.setNumber("kr_herkes", herkes ? 0 : 1); return herkes ? "§7Hedef: seçili oyuncu." : "§eHedef: HERKES. Onay istenecek."; }
    if (id === "a_uygula") {
        var ef = secilenEfekt(p, aktifKat(p));
        if (ef === null || ef === undefined) return "§cEfekt seçilmedi.";
        return uygulaHedeflere(c, p, ef, y, herkes);
    }
    if (id === "a_rastgele") {
        var ef2 = KORKULAR[Math.floor(Math.random() * KORKULAR.length)];
        return uygulaHedeflere(c, p, ef2, y, herkes);
    }
    if (id === "a_temizle") {
        var hl = hedefler(c, p, herkes);
        if (hl.length === 0) return "§cÖnce soldan bir oyuncu seç.";
        for (var i = 0; i < hl.length; i++) sakinlestir(c, hl[i]);
        kayitEkle(c, p.getName(), herkes ? "(herkes)" : hl[0].getName(), "Sakinleştirildi");
        return "§aEfektler ve döngüler temizlendi" + (herkes ? " (herkes)." : ": " + hl[0].getName());
    }
    return "§cBilinmeyen işlem: " + id;
}
```
