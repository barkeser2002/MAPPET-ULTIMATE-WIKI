# Örnek: Şarjlı ışın

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](sarjli-isin-3.md)

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `hazirMi`, `goz`, `govde`, `ileri`, `uzaklik`, `hedefMi`, `canlilar`, `yoldakiler`, `savur`, `doluMu`, `engel`, `fx`, `toz`, `nokta`, `cizgi`, `ses`, `cubuk`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.

## Nasıl çalışıyor

- Mappet'te "sağ tık basılı tutuluyor" bilgisi yalnızca yay gibi eşyalarda vardır. Her eşyada çalışan yol eğilme durumunu izlemektir: `isSneaking()` doğru olduğu sürece şarj sürer.
- `SARJDA` kaydı, tuşa basılı tutan oyuncunun ikinci bir şarj döngüsü başlatmasını engeller.
- `yoldakiler` canlıları ışının kalınlığına göre seçer; kalın ışın yanından geçtiği canlıya da vurur.
- Döngüde `scheduleScript` süresi bir eksik yazılır; 0 bir sonraki tick demektir. Nedeni: [döngü süresi](dongu-suresi.md).

## Genişletme fikirleri

- Tam şarjda ek etki ver: ışının ucunda [büyü mermisi](buyu-mermisi.md) örneğindeki `patla` işlevini çağır.
- Şarj sırasında hasar alınca boşalsın: başlangıç canını kapanışta taşı ve karşılaştır.
- Şarjı enerji havuzundan ödet: her tick 1 enerji düş, bitince otomatik at.

## İlgili sayfalar

- [Çalışma İ1: Enerji sistemi](../../calismalar/ileri/enerji-sistemi.md)
- [Parçacık çizgisi](../../rehberler/efektler/parcacik-cizgisi.md)
- [Rüzgâr yayı](ruzgar-yayi.md)
