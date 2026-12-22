# NPC paneli, NPC araç ve durum ekranları, fraksiyon paneli, durum düzenleyici (Aralık yeni görünümü)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 6/6 · [önceki](npc-fraksiyon-durumlar-5.md)

## Sınırlar ve dikkat edilecekler

- **NPC durum ekranındaki değişiklikler canlı NPC'ye uygulanır.** Ekran kapanınca `PacketNpcState` ile sunucu, varlığın durumunu günceller (`setState(state, true)`). NPC'nin kayıtlı dosyası (`npcs/` klasörü) değişmez: yeni çağrılan NPC'ler eski ayarlarla gelir. Kalıcı ayar için NPC panelini kullanın.
- **NPC aracının seçimi, elindeki aracın NBT'sine yazılır.** Sunucu yalnız ana elindeki (`getHeldItemMainhand`) aracı günceller. Ekran açılırken ise ana el ya da yedek el okunur.
- Durum listesi, NPC listesi tıklandığında sunucudan istenir (`PacketNpcList`). Sunucudan gelen liste, açık olan araç ekranına eklenir.
- Fraksiyon ilişkisi ekleme penceresi, kendisi ve zaten ilişkisi olan fraksiyonları listelemez.
- Eşik düzenleyicisi ve durum listesi, panel kapanmadan önce değişiklikleri veri modeline yazar. Kalıcı kayıt `Ctrl+S` ile (yeni görünümde **Kaydet** düğmesi de var) ya da başka içeriğe geçince, panel değişince veya dashboard kapanınca yapılır.
- Eski görünüm ile yeni görünüm arasında kod iki yolu da tutar. Bir ekran yeni görünümde açılmışsa eski görünüme geçmek için ekranı yeniden açmak gerekir.
