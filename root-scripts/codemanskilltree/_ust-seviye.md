# codemanskilltree.js — üst seviye kod

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

Parça 1/11 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  KANLI AYIN - YETENEK AGACI  v4  (Mappet 1.12.2 - mert surumu)
//  ---------------------------------------------------------------------
//  FONKSIYONLAR (script id: skilltree)
//    main      -> Agaci acar (oyuncu subject olmali)
//    giris     -> player_login / player_respawn / server_load icin.
//                 Efektleri hemen uygular, bakim dongusunu baslatir.
//    puanVer   -> Yonetici: baktigin oyuncuya, kimseye bakmiyorsan kendine puan verir
//                 (/mp script exec <yonetici> skilltree puanVer {hedef:"Ali",miktar:3})
//    puanKazan -> Subject'e puan verir (gorev/tetikleyici odulu)
//                 (/mp script exec @p skilltree puanKazan {miktar:2})
//    reset     -> Yonetici: baktigin oyuncuyu (yoksa kendini) sifirlar
//    resetall  -> Yonetici/konsol: herkesi sifirlar (cevrimdisi olanlar
//                 girince sifirlanir)
//  ---------------------------------------------------------------------
//  KURULUM
//    1) Bu dosyayi world/mappet/scripts/skilltree.js olarak kaydet.
//    2) CFG.yoneticiler'e kendi adini yaz (bos birakirsan oyunda kimse
//       puan veremez/sifirlayamaz, sadece konsol ve komut blogu).
//    3) Sunucu ayarlari > tetikleyiciler: player_login, player_respawn ve
//       server_load -> script "skilltree", fonksiyon "giris".
//       (Eski surumde morphDenetle bagliysa o da calisir.)
//    4) Agaci acmak icin: script "skilltree", fonksiyon "main".
//    5) GORSEL PAKET (v4): KanliAyin_kaynak_paketi.zip -> .minecraft/resourcepacks
//       ve oyunda etkinlestir. kanliayin_agac.json -> world/mappet/huds/
//       (HUD arka plani icin Blockbuster gerekir). Paket yoksa ekranda mor-siyah
```
