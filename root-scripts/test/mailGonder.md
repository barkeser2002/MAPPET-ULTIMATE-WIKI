# test.js — mailGonder() (satır 733)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function mailGonder(c, p, kime, konu, icerik) {
    kime = trim(kime);
    konu = trim(konu);
    icerik = String(icerik === null || icerik === undefined ? "" : icerik);
    if (kime.length > 32) kime = kime.substring(0, 32);
    if (konu.length > 60) konu = konu.substring(0, 60);
    if (icerik.length > 4000) icerik = icerik.substring(0, 4000);
    if (!kime) return "Alici adi bos olamaz.";
    if (!icerik) return "Mesaj bos olamaz.";

    var ayar = ayarlarAl(p);
    var saat = saatStr(ayar);
    var tarih = tarihStr();
    var ts = nowMs();

    var hedef = mailKutusuAl(kime);
    mailYerAc(hedef);
    hedef.unshift({
        id: uid("m"),
        kim: pName(p),
        kime: kime,
        konu: konu || "(Konusuz)",
        icerik: icerik,
        saat: saat,
        tarih: tarih,
        okundu: false,
        kutu: "gelen",
        yildiz: false,
        ts: ts
    });
    mailKutusuYaz(kime, hedef);

    var benim = maillerAl(p);
    mailYerAc(benim);
    benim.unshift({
        id: uid("m"),
        kim: pName(p),
        kime: kime,
        konu: konu || "(Konusuz)",
        icerik: icerik,
        saat: saat,
        tarih: tarih,
        okundu: true,
        kutu: "giden",
        yildiz: false,
        ts: ts
    });
    maillerYaz(p, benim);

    var t = getOnline(c, kime);
    if (t) {
        if (bildirimAcik(t)) {
            try { t.send("§b[Posta] §e" + pName(p) + " §fsana mail gonderdi: §f" + kisalt(konu || "(Konusuz)", 34)); } catch (e) {}
        }
        ses(t, "minecraft:entity.experience_orb.pickup");
    }
    return "";
}
```
