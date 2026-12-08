# Çalan sesi script ile kontrol

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 2/6 · [önceki](ses-kontrol.md) · [sonraki](ses-kontrol-3.md)

### `playAudio(String audio, double x, double y, double z, double distance, boolean loop, float volume, float pitch)` — `IScriptWorld`

Tam imza. `volume` 0..1 (üstü 1'e, altı 0'a sıkıştırılır), `pitch` 0.5..2 (sıkıştırılır). Tüm `playAudio` varyantları bu metoda gider.

### `playStaticAudio(String audio)` — `IScriptPlayer` (`c.getPlayer()`)

Sesi yalnız o oyuncuya, konumsuz çalar. Dönüş tutamak ya da `null`. Oyuncu çıkınca bu ses kaybolur.

### `stopAudio(String handle)` — `IScriptWorld`

Tutamağı olan sesi durdurur. Dönüş: tutamak bilinense `true`.

### `stopAllAudio()` — `IScriptWorld`

Mappet üzerinden başlatılmış tüm sesleri durdurur (sunucudaki tüm kayıtları siler).

### `setAudioVolume(String handle, float volume)` — `IScriptWorld`

Ses seviyesini hemen değiştirir (0..1, sınırlar dışı değerler sıkıştırılır). Devam eden fade iptal olur. Ses henüz başlamadıysa değer başlayınca uygulanır. Dönüş: tutamak bilinense `true`.

### `setAudioPitch(String handle, float pitch)` — `IScriptWorld`

Perdeyi hemen değiştirir (0.5..2). Dönüş: tutamak bilinense `true`. Tek seferlik seslerde bitiş zamanı en düşük perdeye göre hesaplanır, perde yükselirse ses erken kesilmez.

### `fadeAudio(String handle, float volume, int ticks)` — `IScriptWorld`

Ses seviyesini `ticks` tik (20 tik = 1 sn) içinde `volume` değerine doğrusal olarak götürür. Hedef 0 ise fade sonunda ses durur. Dönüş: tutamak bilinense `true`.

```js
// Müziği 3 saniyede kıs, sonra dur
c.getWorld().fadeAudio(music, 0, 60);
```
