# Rehber: Oyun iskeleti: durum, çizim, girdi

[← Mini oyunlar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](oyun-iskeleti-2.md)

Evreler girdinin anlamını belirler: aynı boşluk tuşu menüde oyunu başlatır, bittiğinde yeni oyun açar. Evreye göre dallanma tek yerde toplanmalı:

```javascript
if (tus === "space")
{
    if (s.ph === "menu") { s = yeniOyun(s.hi, "play"); degisti = true; }
    else if (s.ph === "over") { s = yeniOyun(Math.max(s.hi, s.sc), "play"); degisti = true; }
}
```

Rekor oyuncunun kalıcı state'inde durur ve yalnızca geçildiğinde yazılır, bkz. [rekor ve sayaç](../veri-saklama/rekor-ve-sayac.md). Oyun durumu geçici bellektedir; sunucu yeniden başlayınca yarım oyun kaybolur ama rekor kalır.

Dikkat edilecekler:

- `ui.paused(false)` olmadan tek oyunculu dünyada menü açıkken oyun durur ve zamanlanan işler çalışmaz.
- İşleyicinin başında `ctx.isClosed()` kontrolü yap; kapanış da işleyiciyi çağırır.
- Ses geri bildirimi oyunu canlandırır: her eyleme kısa bir nota, önemli anlarda farklı perde, bkz. [ses çalma](../efektler/ses-calma.md).

Kaynak scriptler: `2048.js`, `Tetris.js`, `atari.js`, `arcade.js`
