# doom.js — analiz

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 5/7 · [önceki](_analiz-4.md) · [sonraki](_analiz-6.md)

6. HUD: [hudAc()](hudAc.md) resimler hazırsa ([dokuHazir()](dokuHazir.md), `mappet.isTextureReady`) resimli `doom_hud` sahnesini, değilse yazılı `doom_hud_yazi` sahnesini açar. Resimli sahnede 0. sıra yazı alanı (`label`), 1. sıra plaka, 2. ve 3. sıra Tech ve Magic çubuklarıdır (`blockbuster.image`, `mp.tex:doom/...`). [hudCubuk()](hudCubuk.md) çubuğu `Pose` ile soldan sabit daraltır ve yalnızca yüzde değişince `changeHUDMorph` yollar. Sahne açılamazsa aksiyon çubuğuna döner.
7. Ayar paneli [panelAc()](panelAc.md) ile açılır; tıklamalar [panelHandler()](panelHandler.md) içinde işlenir ve yalnızca değişen katmanlar güncellenir.
8. [durdur()](durdur.md) süren her şeyi [herSeyiBirak()](herSeyiBirak.md) ile keser, durumu 0 yapar, tuş bypass'ını kapatır ve HUD'u kapatır.

## Dikkat
- Script yeniden yüklenirse ya da `Unique` kapalıysa iki döngü birden çalışmaz: eski döngü `doom_jeton` değerinin değiştiğini görünce çekilir.
- `setFlyingEnabled` uçuş iznini oyuncu verisine kaydeder. Uçarken çıkan oyuncu için `doom_ucus` durumu yazılır ve [ucusArtigi()](ucusArtigi.md) girişte izni geri alır.
- Mod havadayken kapanırsa [dusmeKoru()](dusmeKoru.md) oyuncu yere inene kadar düşme hasarını sıfırlar.
- Death Ray'in kırdığı bloklar `isinOnarSn` saniye sonra geri konur ([blokKir()](blokKir.md), [onarAdim()](onarAdim.md)). Sunucu o arada kapanırsa bloklar kırık kalır; istenmiyorsa `CFG.isinBlokKir = false` yapılır.
- NPC'de `follow()` morph'u ve en yüksek canı şablona döndürür. Bu yüzden [botUret()](botUret.md) önce `follow`, sonra `setMorph` ve `setMaxHp` çağırır.
