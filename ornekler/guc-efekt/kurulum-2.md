# Örnek scriptleri kurma

[← Güç ve efekt örnekleri](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](kurulum.md)

## 3. Dene

- Denemeyi yaratıcı modda **olmayan** bir hedefle yap. Örnekler yaratıcı ve izleyici moddaki oyunculara bilerek dokunmaz.
- Eşya kurmadan denemek için: `/mp script exec @s aura-secici.js`. Vuruş örnekleri böyle denenemez, çünkü komutta karşı taraf yoktur.
- Bir şey olmuyorsa: [script çalışmıyor](../../sss/script-calismiyor.md).

## Sunucuda kullanırken

- Hasar ve bekleme değerleri başlangıç önerisidir. Güçlü örnekleri [yetki kontrolü](../../rehberler/temeller/yetki-kontrolu.md) ile sınırla.
- Her parçacık noktası bir ağ paketidir. Kalabalıkta aura ve kanat gibi sürekli çizenlerin aralığını büyüt.
- Güçler oyuncuya da işler. PvP istemiyorsan `hedefMi` içindeki son satırı `return false;` yap.
