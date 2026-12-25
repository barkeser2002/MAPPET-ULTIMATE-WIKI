# IScriptPlayer

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 1/6 · [sonraki](index-2.md)

Oyuncuya özgü yöntemler: mesaj, arayüz, envanter, ses, uçuş, XP, HUD, ekranda video.

- Nasıl alınır: `c.getPlayer()`, `c.getServer().getPlayer("ad")` ya da `isPlayer()` denetiminden sonra `c.getSubject()`
- Üst sınıf: [IScriptEntity](../IScriptEntity/index.md); oradaki yöntemler burada da çağrılır
- Ayrıca bak: [Kopya kâğıdı: oyuncu ve varlık](../../kopya-kagidi/oyuncu-ve-varlik.md)
- Özgün İngilizce Javadoc: [ai/api/IScriptPlayer.txt](../../ai/api/IScriptPlayer.txt)

Yöntem grupları: [Mesaj ve ekran yazısı](index.md) · [Arayüz ve HUD](index-2.md) · [Envanter ve eşya](index-2.md) · [Oyun kipi, hız ve uçuş](index-3.md) · [XP, açlık ve doğma noktası](index-4.md) · [Ses](index-4.md) · [Görev, fraksiyon, sahne ve komut](index-5.md) · [Yeni sürüm: Mappet boyutları](index-5.md) · [Yeni sürüm: ekranda video](index-5.md) · [Yeni sürüm: ses dosyası çalma](index-5.md) · [Yeni sürüm: tuş bypass](index-6.md) · [Yeni sürüm: Athena UI](index-6.md)

## Mesaj ve ekran yazısı

- [`send`](send.md): Yalnızca bu oyuncunun sohbetine mesaj yazar
- [`sendRaw`](sendRaw.md): JSON metin bileşeniyle mesaj gönderir (`/tellraw` gibi): tıklanabilir ve üzerine gelince açıklama gösteren yazılar yapılır
- [`sendActionBar`](sendActionBar.md): Hızlı erişim çubuğunun üstünde yaklaşık 3 saniye yazı gösterir
- [`sendTitle`](sendTitle.md): Ekranın ortasında büyük yazı gösterir
- [`sendSubtitle`](sendSubtitle.md): Büyük yazının altına küçük yazı koyar
- [`sendTitleDurations`](sendTitleDurations.md): Başlık sürelerini tick olarak ayarlar: belirme, bekleme, kaybolma
