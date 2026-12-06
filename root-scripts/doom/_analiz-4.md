# doom.js — analiz

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 4/6 · [önceki](_analiz-3.md) · [sonraki](_analiz-5.md)

4. Bağlanan fonksiyonlar tek satırdır: [tek()](tek.md) oyuncuyu alır, [kullan()](kullan.md) [hazirla()](hazirla.md) ile yetkiyi, modu ve döngüyü denetler, sonra `YF` haritasındaki asıl yetenek fonksiyonunu (`yBlink`, `yShock` ve ötekiler) çağırır.
5. Enerji ve bekleme [yeter()](yeter.md), [harca()](harca.md), [bekle()](bekle.md) ve [kalanBekleme()](kalanBekleme.md) ile yönetilir.
6. HUD tek `label` morph'lu bir HUD sahnesidir. [hudAc()](hudAc.md) `setupHUD` ile açar, [hudGuncelle()](hudGuncelle.md) metin değiştiyse `changeHUDMorph` ile yeniler. Sahne açılamazsa aksiyon çubuğuna döner.
7. Ayar paneli [panelAc()](panelAc.md) ile açılır; tıklamalar [panelHandler()](panelHandler.md) içinde işlenir ve yalnızca değişen katmanlar güncellenir.
8. [durdur()](durdur.md) süren her şeyi [herSeyiBirak()](herSeyiBirak.md) ile keser, durumu 0 yapar, tuş bypass'ını kapatır ve HUD'u kapatır.

## Dikkat
- Script yeniden yüklenirse ya da `Unique` kapalıysa iki döngü birden çalışmaz: eski döngü `doom_jeton` değerinin değiştiğini görünce çekilir.
- `setFlyingEnabled` uçuş iznini oyuncu verisine kaydeder. Uçarken çıkan oyuncu için `doom_ucus` durumu yazılır ve [ucusArtigi()](ucusArtigi.md) girişte izni geri alır.
- Mod havadayken kapanırsa [dusmeKoru()](dusmeKoru.md) oyuncu yere inene kadar düşme hasarını sıfırlar.
- Death Ray'in kırdığı bloklar `isinOnarSn` saniye sonra geri konur ([blokKir()](blokKir.md), [onarAdim()](onarAdim.md)). Sunucu o arada kapanırsa bloklar kırık kalır; istenmiyorsa `CFG.isinBlokKir = false` yapılır.
- NPC'de `follow()` morph'u ve en yüksek canı şablona döndürür. Bu yüzden [botUret()](botUret.md) önce `follow`, sonra `setMorph` ve `setMaxHp` çağırır.
