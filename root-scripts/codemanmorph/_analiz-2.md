# codemanmorph.js — analiz

[← codemanmorph.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](_analiz.md)

## Nasıl çalışır
1. [karakterMenuAc()](karakterMenuAc.md) 416x232 paneli kurar: cinsiyet butonları, skin adresi kutusu, `ui.morph` önizlemesi, açı ve mühür butonları.
2. Seçimler kaydedilene kadar bellekteki `TASLAK[oyuncu]` içinde durur ([taslakAl()](taslakAl.md)); harf harf yazarken state'e dokunulmaz.
3. [skinURLGecerli()](skinURLGecerli.md) adresi denetler: `http` ya da `https` ile başlamalı, 10 ile 320 karakter arasında olmalı, tırnak, süslü parantez, boşluk gibi NBT'yi bozacak karakter içermemeli.
4. [skinMorph()](skinMorph.md) morph'u NBT metninden üretir: `{Name:"blockbuster.fred",Skin:"adres",...}`.
5. [karakterUygula()](karakterUygula.md) morph'u giydirir, seçimi oyuncu state'ine (`cm_cinsiyet`, `cm_skin`, `cm_done`) ve sunucu state'ine (`cm_skin_<ad>` gibi) yazar, olayı tetikler, başlık ve [efekt()](efekt.md) oynatır.
6. [morphGeriYukle()](morphGeriYukle.md) kaydı [kayitOku()](kayitOku.md) ile okur. Oyuncu state'i boşsa sunucudaki yedeğe bakar; morph yoksa ya da skin düşmüşse yeniden giydirir.

## Dikkat
- [demorphEngel()](demorphEngel.md) olay nesnesini `c.getValue("event")` ile alır, `ev.morph` boşsa (yani morph çıkarılıyorsa) `c.cancel()` çağırır. Morph değiştirmeye karışmaz.
- Forge olayı başka iş parçacığından gelebilir; işlev iş parçacığının adı `Server thread` değilse hiçbir şey yapmaz.
- [boyutDegisti()](boyutDegisti.md) ayrıca `codemanskilltree.js` scriptinin `giris` işlevini çalıştırır; yetenek ağacının etkileri de boyut değişiminde yenilenir.
- `KONTROL[oyuncu]` bekleyen denetimin kimliğidir; art arda gelen iki olaydan yalnızca sonuncusu çalışır.

## İlgili rehberler
- [Menüde eşya ve morph önizleme](../../rehberler/arayuz/onizleme.md)
