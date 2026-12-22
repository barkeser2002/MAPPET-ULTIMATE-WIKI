# EmoteMenu.js

[← Master](../../wiki.md) · Ham kod: [EmoteMenu.js](../../raw/SUNUCU-SKR%C4%B0PTLER/EmoteMenu.js)

12 kutulu emote menüsü. Kutu seçip KULLAN'a basınca menü kapanır ve oyuncuda o emote'un Mappet olayı tetiklenir. İlk dört kutu Otur, Yat, Kalk ve İşaret; kalan sekizi `???` yazar ama onların da olayı vardır.

**Çalıştırma:** `/mp script exec @p EmoteMenu`.

**Ayarlar:**

- `emoteEventler`: kutuların olay adları (`Otur`, `emote_dab` gibi)
- `emoteIsimleri` ve `isimler`: görünen adlar; birkaç yerde yazılı, birlikte değiştir

**Dikkat:**

- Animasyonlar bu dosyada yok; olaylar kurulu değilse seçim sonuç vermez.

Mappet API: `getStates`, `createUI`, `openUI`, `getUIContext`, `closeUI`, `getName`

## Parçalar
- [menuCiz()](menuCiz.md) (2 parça)
- [_emoteAdi()](_emoteAdi.md)
- [main()](main.md) (2 parça)
- [handler()](handler.md)
