# zincirkanca.js — analiz

[← zincirkanca.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](_analiz.md)

## Dikkat
- Takılma denetimi: hedef art arda 6 tick neredeyse hiç yer değiştirmediyse zincir bırakılır. Köşeye sıkışan oyuncu duvara yapışıp kalmaz.
- Döngü her tick iki oyuncuyu adlarıyla yeniden bulur ve [validHookPlayer()](validHookPlayer.md) ile kimlik, boyut ve can denetimi yapar; saklanan nesneye güvenmez.
- Bekleme ve kilit geçici bellektedir (`mappet.set`); sunucu yeniden başlayınca temizlenir.
- `finish` kilidi yalnızca hâlâ kendisine aitse siler; süresi dolup başkasına geçmiş kilide dokunmaz.

## İlgili rehberler
- [Bekleme süresi (cooldown)](../../rehberler/zamanlama/bekleme-suresi.md)
- [Çekme ve kanca](../../rehberler/hareket/cekme-ve-kanca.md)
- [Parçacık çizgisi ve zincir](../../rehberler/efektler/parcacik-cizgisi.md)
- [Java koleksiyonları](../../rehberler/java/java-koleksiyonlari.md)
- [Minecraft nesnelerine doğrudan erişim](../../rehberler/java/minecraft-nesneleri.md)
