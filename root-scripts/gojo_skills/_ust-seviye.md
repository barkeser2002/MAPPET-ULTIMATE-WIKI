# gojo_skills.js — üst seviye kod

[← gojo_skills.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](_ust-seviye-2.md)

```javascript
// =====================================================================
//  GOJO SATORU — UNIFIED LIMITLESS CASTER (Mappet 1.12.2)
// =====================================================================
//  Tek Mappet item ile Gojo'nun tüm tekniklerini kullan.
//    • Sağ tık -> Custom GUI menü açılır (Mappet UI, tıklanabilir butonlar)
//    • Menüden butona tıkla -> ilgili tekniği fırlatır
//
//  Teknikler:
//    1) Blue   (Cursed Technique: Lapse)        -> çek ve ez
//    2) Red    (Cursed Technique: Reversal Red) -> büyük itme & vuruş
//    3) Purple (Imaginary Technique: Hollow P.) -> 30 blok yıkım ışını
//    4) Domain (Muryōku Kūsho / Unlimited Void) -> alan: dondur & ez
//    5) Infinity (toggle)                       -> tüm hasarı reddet
//
//  Maliyet: SADECE cooldown (cursed energy YOK).
//  Menü Mappet UI ile çizilir; run_command / cheats GEREKMEZ.
//
//  Mappet GUI tarafında:
//    - Bu dosyayı  "gojo_skills"  adıyla kaydet  (SCRIPT_ID sabiti ile eşleşmeli).
//    - Yeni Custom Item oluştur, "On Right Click" tetiğine bu scripti bağla,
//      entry function = "main".
//
//  Görsel ikon URL'leri (paylaşım sunucusunda hazır):
//    https://share.bariskeser.com/gojo/blue.png
//    https://share.bariskeser.com/gojo/red.png
//    https://share.bariskeser.com/gojo/purple.png
//    https://share.bariskeser.com/gojo/infinity.png
//    https://share.bariskeser.com/gojo/limitless.png         (ana item ikonu)
//    https://share.bariskeser.com/gojo/six_eyes.png
//    https://share.bariskeser.com/gojo/blue_mastery.png
//    https://share.bariskeser.com/gojo/red_mastery.png
```
