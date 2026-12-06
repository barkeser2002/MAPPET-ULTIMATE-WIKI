# test.js — oyuncuHazirla() (satır 1002)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  OYUNCU HAZIRLIGI
// =====================================================================
function oyuncuHazirla(p) {
    var me = lk(pName(p));
    var fKey = "pc_files_" + me;
    if (!getStr(fKey)) saveJSON(fKey, varsayilanDosyalar());

    var mKey = "pc_mail_" + me;
    if (!getStr(mKey)) {
        var t = tarihStr();
        var n = nowMs();
        saveJSON(mKey, [
            {
                id: "mail_hosgeldin",
                kim: "EzoicOS",
                kime: pName(p),
                konu: "EzoicOS'a Hos Geldiniz",
                icerik: "Kisisel bilgisayarin hazir.\n\nPosta ile diger oyunculara mail atabilir, Dosyalar ile belge olusturabilir, Cizim ile resim yapabilir ve Haberler ile sehirdeki gelismeleri takip edebilirsin.\n\nIyi kullanimlar!",
                saat: saatStr(varsayilanAyar()),
                tarih: t,
                okundu: false,
                kutu: "gelen",
                yildiz: true,
                ts: n
            }
        ]);
    }

    if (!getStr("pc_ayar_" + me)) saveJSON("pc_ayar_" + me, varsayilanAyar());
    if (!getStr("pc_gallery_" + me)) saveJSON("pc_gallery_" + me, []);
    if (!getStr("pc_paint_" + me)) saveJSON("pc_paint_" + me, bosTuval());
    if (!getStr("pc_paint_undo_" + me)) saveJSON("pc_paint_undo_" + me, []);
    if (!getStr("pc_paint_redo_" + me)) saveJSON("pc_paint_redo_" + me, []);
    if (!getStr("pc_news_okunan_" + me)) saveJSON("pc_news_okunan_" + me, []);
}
```
