# doom.js — analiz

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 9/9 · [önceki](_analiz-8.md)

## Tuşsuz çubuk, 3D efektler, animasyonlar

**Yetenek çubuğu.** Mod açılınca [cubukAc()](cubukAc.md) hotbar'ı `doom_hotbar` state'ine yedekler ve 9 yuvaya ikonlu `mappet:custom_item` koyar. Seçili yetenek hep 5. yuvadadır; tekerlek ya da 1-9 indeksi değiştirince [cubukAdim()](cubukAdim.md) farkı seçime ekler, yuvayı geri alır. Sağ tık eşyanın `InteractWithAir/Block/Entity` tetikleyicisiyle [cubukKullan()](cubukKullan.md)'ı çağırır, Q ([cubukAt()](cubukAt.md)) seçim menüsünü açar. Eşya sayısı bekleme saniyesidir. Mod kapanınca [cubukGeriYukle()](cubukGeriYukle.md) yedeği geri koyar.

**3D efektler.** [fxYer()](fxYer.md) ve [fxVarlik()](fxVarlik.md) Blockbuster resim, parçacık ve ışık morph'larını `displayMorph` ile gösterir. Resimler `fx_*.png`, renk `Color` ile verilir. Genişleyen dalgalar [fxSira()](fxSira.md) kuyruğuyla tick tick çizilir; oyuncu başına tick'te en çok `CFG.fxButce` morph gider.

**Karakter animasyonları.** [pozUygula()](pozUygula.md) aynı Doom morph'unu yeni kemik pozuyla tekrar giydirir; Blockbuster eski pozdan yenisine yumuşak geçer. Pozlar `POZ`, sıralar `ANIM` tablosundadır.
