# codemanskilltree.js — üst seviye kod

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

Parça 3/11 · [önceki](_ust-seviye-2.md) · [sonraki](_ust-seviye-4.md)

```javascript
    hudParcacik:    7,         // dala gore degisen parcacik katmani (kivilcim yerine)
    hudZirveAy:     10,        // zirve sinemasi: renkli ay katmani
    hudZirveMuhur:  11,        // zirve sinemasi: hizli donen muhur katmani
    karakter:       true,      // sol sutunda oyuncunun morph onizlemesi + kadim aurasi
    karakterYedek:  '{Name:"blockbuster.fred"}', // oyuncunun morph'u yoksa
    karakterKamera: [0, 0.9, 0, 4, 28, 2.3],    // konum x,y,z, egim, donus, uzaklik
    acNabiz:        true,      // acilabilir muhurde AC yazisi nabiz gibi atar
    ortamSes:       "minecraft:block.portal.ambient", // menu acikken alcak ugultu ("" = kapali)
    ortamPitch:     0.5,
    ortamSeviye:    0.22,
    ortamAralik:    12000,     // ms, ugultu tekrar suresi
    fisilti:        "minecraft:ambient.cave",          // ara sira fisilti ("" = kapali)
    fisiltiSans:    0.12,      // her 2 sn'de calma olasiligi
    sesKategori:    "ambient",         // HUD sahnesindeki parlama parcasinin sirasi (muhur acilinca)      // menu acikken ekranin altindaki hotbar/can/xp'yi karart      // kaynak paketi dokulari; paket yoksa false (v3 cizimi)
    // Dokular GitHub'dan iner (Blockbuster http/https dokulari kendisi indirir).
    // Kaynak paketi / jar ile kullanmak icin: "kanliayin:textures/"
    doku:           "https://raw.githubusercontent.com/mercan2m/kanliayin/main/textures/",
    gecis:          "slide_up",    // acilis gecisi, "" = kapali
    sesler:         true
};

var TEMA = {
    dis: 0xff050304, cizgi: 0xff3a1519, cizgi2: 0xff6e2027,
    altin: 0xffd8a84e, altin2: 0xfff3d489, kan: 0xffb51e28, parlak: 0xffe62832,
    yesil: 0xff4fd17a, mavi: 0xff54c6e8, beyaz: 0xfff1e6d8, soluk: 0xffb39791,
    silik: 0xff6d5150, kart: 0xff0f080a, sekme: 0xff1a0d10, kanKoyu: 0xff5a0e14
};
```
