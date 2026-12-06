# doom.js — analiz

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 5/6 · [önceki](_analiz-4.md) · [sonraki](_analiz-6.md)

- Seri vuruş için [vur()](vur.md) varlığın hasar bağışıklığı sayacını (`field_70172_ad`) sıfırlar. Bu alan adı sunucu sürümüne bağlıdır; sorun çıkarsa `CFG.seriVurus = false` yapılır.
- Fare tekerleği için tetikleyici yoktur. Telekinezi, hotbar yuvasının değişmesini okuyup yuvayı geri koyarak tekerleği yakalar.
- Tuş bypass: [tusBypass()](tusBypass.md) mod açılınca `p.setHotkeyOverride(true)`, kapanınca `false` çağırır. Bu metot yalnızca yeni Mappet'te (PR 38) vardır; bugünkü Mappet'te çağrı sessizce atlanır ve E ya da Q gibi bir tuşa bağlanan yeteneğin yanında o tuşun oyundaki işlevi de çalışır. Ayrıntı: [Tuş bypass](../../teknikler/tus-bypass.md).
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
- [Kır ve onar: geçici yıkım](../../rehberler/bloklar/kir-ve-onar.md)
- [NPC çağırma ve kaldırma](../../rehberler/npc/npc-cagirma.md)
