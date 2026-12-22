# lokipaket.js — üst seviye kod

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

Parça 1/6 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//   LOKI ANIMASYON PAKETI   v3   (Mappet 1.12.2)   Giris fonksiyonu: main
//
//   Scripti calistirinca KENDI morfunun ustune durum bazli animasyonlar bindirilir.
//   Skin, ek parcalar (BodyParts), olcek ve KARAKTERE EKLI ANIMASYON (Interp / Fn / Animates)
//   aynen korunur; sadece poz degisir. Tekrar calistirirsan kapanir, morf eski haline doner.
//
//   ANIMASYONLAR
//     Yerinde dururken    : HICBIR SEY YAPMAZ (karakterin kendi pozu, morf birebir orijinal)
//     Yavas yururken      : eller arkada, olculu yuruyus
//     Hizli yururken      : kosu animasyonu (Sprint ya da KOSU_ESIK ustu hiz)
//     Havada ucarken      : elytra gibi - vucut one yatar, kollar kanat gibi acilir,
//                           saga / sola donerken ve yana giderken o yone yatar
//     Havada hizli ucarken: ayni elytra pozu, hiz arttikca daha yatay
//     Havada yavas ucarken: yavas ucus - hafif one egik, kollar yarim acik, bacaklar salinir
//     Havada duragan      : suzulme - dik, nefes alir gibi hafifce inip cikar, kollar/bacaklar sarkar
//     YERE ININCE         : havadayken (ucarken ya da yuksekten dusunce) ayagin yere degdiginde
//                           super kahraman inisi: bir diz yerde, yumruk yerde, bas egik.
//                           Ardindan LOKI SELAMI (sag el goguse capraz). Hareket edersen kesilir.
//     Diger durumlar      : (ziplama, yuzme, egilme) animasyon yok - karakterin kendi pozu
//
//   KARAKTERIN EKLI ANIMASYONU
//     Baslarken morfun kok seviyedeki "Animation" blogu (Interp, Fn, Animates ve varsa diger
//     tum anahtarlar) KAYDEDILIR. Her poz guncellemesinde bu kayit aynen geri yazilir; paket
```
