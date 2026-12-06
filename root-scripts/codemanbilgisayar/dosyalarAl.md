# codemanbilgisayar.js — dosyalarAl() (satır 553)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](dosyalarAl-2.md)

```javascript
function dosyalarAl(p) {
    var k = "pc_files_" + lk(pName(p));
    var arr = yukle(k, null);
    if (!diziMi(arr)) { arr = varsayilanDosyalar(pName(p)); kaydet(k, arr); return arr; }
    if (!ONB[k + "#n"]) {
        ONB[k + "#n"] = 1;
        var deg = false, temiz = [];
        for (var i = 0; i < arr.length; i++) {
            var f = arr[i];
            if (!f || typeof f !== "object") { deg = true; continue; }
            if (!f.id) { f.id = uid("f"); deg = true; }
            if (f.tur === "klasor") { f.tur = "folder"; deg = true; }
            if (f.tur !== "folder" && f.tur !== "txt" && f.tur !== "belge" && f.tur !== "cizim") { f.tur = "txt"; deg = true; }
            if (!f.ad) { f.ad = f.tur === "folder" ? "Klasor" : "dosya.txt"; deg = true; }
            if (f.parent === null || f.parent === undefined) { f.parent = ""; deg = true; }
            if (f.icerik === null || f.icerik === undefined) { f.icerik = ""; deg = true; }
            if (typeof f.ts !== "number") { f.ts = nowMs() - i * 1000; deg = true; }
            // eski surumden kalan sistem dosyalari guncel metinle yenilenir
            if ((f.id === "txt_hosgeldin" || f.id === "txt_sistem") && f.icerik.indexOf("AthenaOS") < 0 &&
                (f.icerik.indexOf("3'e hos geldin, ") > 0 || f.icerik.indexOf("Mappet 1.12.2 / Nashorn") > 0)) {
                var vd = varsayilanDosyalar(pName(p));
                for (var v = 0; v < vd.length; v++) if (vd[v].id === f.id) f.icerik = vd[v].icerik;
                deg = true;
            }
            // kaldirilan hazir dosyalar (oyuncu degistirmediyse silinir)
            if (f.id === "txt_notlar" && f.icerik === "Yapilacaklar:\n- Belediyeye kayit\n- Limanda bulusma (aksam)\n- Bankaya ugra") { deg = true; continue; }
```
