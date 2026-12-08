# doom.js — analiz

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 6/7 · [önceki](_analiz-5.md) · [sonraki](_analiz-7.md)

- Seri vuruş için [vur()](vur.md) varlığın hasar bağışıklığı sayacını (`field_70172_ad`) sıfırlar. Bu alan adı sunucu sürümüne bağlıdır; sorun çıkarsa `CFG.seriVurus = false` yapılır.
- Fare tekerleği için tetikleyici yoktur. Telekinezi, hotbar yuvasının değişmesini okuyup yuvayı geri koyarak tekerleği yakalar.
- Tuş bypass: [tusBypass()](tusBypass.md) mod açılınca `p.setHotkeyOverride(true)`, kapanınca `false` çağırır. Bypass sunucu ayarlarındaki bütün tuş tetikleyicilerine uygulanır, başka scriptlerin tuşlarına da. Eski Mappet'te çağrı sessizce atlanır. Ayrıntı: [Tuş bypass](../../teknikler/tus-bypass.md).
- Resimler Blockbuster'ın `blockbuster.image` morph'u ile çizilir. Resimler hazır değilse ya da eski Mappet'teyse HUD yazılı hâliyle açılır; panel ikonları boş kutu olarak görünür.
- 1.12.2'de `block.beacon.*` sesleri yoktur; script yalnızca o sürümde bulunan sesleri kullanır.

## İlgili rehberler
- [Kalıcı HUD gösterme](../../rehberler/arayuz/hud.md)
- [Açık menüyü canlı güncelleme](../../rehberler/arayuz/canli-guncelleme.md)
- [Döngü kurma: kendini yeniden zamanlama](../../rehberler/zamanlama/dongu-kurma.md)
- [Nabız kontrolü: ölen döngüyü yeniden başlatma](../../rehberler/zamanlama/nabiz-kontrolu.md)
- [Bekleme süresi (cooldown)](../../rehberler/zamanlama/bekleme-suresi.md)
- [Aç/kapa döngüsü ve jeton](../../rehberler/zamanlama/ac-kapa.md)
- [Hız, uçuş ve oyun modu](../../rehberler/hareket/hiz-ve-ucus.md)
- [Işınlanma](../../rehberler/hareket/isinlanma.md)
- [Bakılan varlığı bulma: rayTrace](../../rehberler/hedefleme/bakilan-varlik.md)
- [Bakış konisi: açıyla hedef seçme](../../rehberler/hedefleme/bakis-konisi.md)
- [Parçacık çizgisi ve zincir](../../rehberler/efektler/parcacik-cizgisi.md)
