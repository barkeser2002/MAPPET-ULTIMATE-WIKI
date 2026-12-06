# codemanskilltree.js — üst seviye kod

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

Parça 2/11 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
//       kareler gorursun: o zaman CFG.dokular = false yap (v3 gorunumu).
//       HUD istemiyorsan CFG.hudSahne = "" yap.
//    Eski kayitlar (st_puan, st_acik) aynen kullanilir; morph'a gomulu
//    eski ek can ilk giriste geri alinir.
//  ---------------------------------------------------------------------
//  - Ekran boyutu ilk dokunusta olculur, panel ekrana gore yeniden kurulur
//    (1080p, 20:9 telefon, laptop; Auto GUI olcegi dahil).
//  - Can / kuvvet / hiz iksir degil attribute modifier: morph'la catismaz,
//    olumde kaybolursa 2 sn icinde geri gelir.
//  - Tiklamalarda UI yeniden acilmaz, sadece degisen katman gonderilir.
// =====================================================================

var CFG = {
    yoneticiler:    ["OyuncuAdi"],        // ornek: ["Mert"]  (bos = sadece konsol/komut blogu)
    baslangicPuan:  0,
    bakisMesafesi:  16,
    kuvvetHasar:    3,         // kuvvet seviyesi basina +hasar (Kuvvet iksiri ile ayni)
    hizEsik:        [1, 2, 4, 5],   // ceviklik toplami -> Hiz I..IV
    hizSeviyeBonus: 0.02,      // hiz seviyesi basina hareket hizi (+%20, Hiz iksiri ile ayni)
    bakimAraligi:   40,        // tick (2 sn)
    efektSuresi:    600,       // tick, iksir suresi (30 sn)
    efektYenile:    10000,     // ms, iksir suresi bu araliklarla uzatilir
    iadeAcik:       true,      // oyuncu IADE ile puanlarini geri alabilir
    iadeOrani:      1.0,       // geri verilen oran (0.5 = yarisi)
    hudSahne:       "kanliayin_agacv2", // arka plan HUD sahnesi (world/mappet/huds), "" = kapali
    dokular:        true,
    hotbarGizle:    true,
    hudHale:        3,         // HUD sahnesindeki renkli hale parcasinin sirasi (dala gore renk)
    hudParlama:     9,
```
