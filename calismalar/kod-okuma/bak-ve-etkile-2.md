# Kod okuma K6: Beş kısa script (bak ve etkile)

[← Kod okuma](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](bak-ve-etkile.md) · [sonraki](bak-ve-etkile-3.md)

## Cevaplar

1. `/kick` ve can satırlarına kadar her şey aynıdır: özneyi al, 32 blok ışın yolla, varlık mı, oyuncu mu, kendisi mi diye bak. Asıl iş son iki üç satırdır. Bu iskelet wiki'deki [bakılan varlık](../../rehberler/hedefleme/bakilan-varlik.md) tarifidir.
2. Sırayla: özne yok (komut bloğu), ışın bir varlığa değmedi, değen şey oyuncu değil, oyuncu kendisi. İkincisi silinirse boşluğa bakarken `getEntity()` `null` gelir; üçüncü denetimdeki `!target` yine de yakalar. Üçüncüsü silinirse bir ineğe bakarken `/kick` komutu ineğin adıyla çalışır.
3. Böyle bir satır yok. Scripti tetikleyebilen herkes, örneğin eşyayı yerden alan biri, oyuncu atabilir; `c.executeCommand` komutu sunucu yetkisiyle çalıştırır. Yalnızca yetkiliye verilen eşyayı gizli sanmak denetim değildir, bkz. [yetki kontrolü](../../rehberler/temeller/yetki-kontrolu.md).
4. Öldüremez: her seferinde yarıya iner ama sıfır olmaz. 20, 10, 5, 2,5, 1,25, 0,625.
5. Hayır. `setHp` canı doğrudan yazar; zırh hesaplanmaz, hedef sarsılmaz, `entity_damaged` çalışmaz, öldüren bilgisi oluşmaz. Vuruş gibi davransın istenirse `target.damageAs(source, d)` gerekir.
6. Hedef kaynağa bakacak, yani yön hedeften kaynağa doğrudur: varılacak yer eksi çıkılan yer. İnsan ayağından değil gözünden baktığı için iki tarafa da göz yüksekliği eklenir; eklenmeseydi uzun ve kısa morph'larda bakış kayardı.
7. Hayır, kolayca gözden kaçan bir ayrıntı: `setRotations(pitch, yaw, yawHead)` ama `lockRotation(yaw, pitch, yawHead)`. İkisini aynı sırada yazan biri oyuncuyu yere baktırır.
