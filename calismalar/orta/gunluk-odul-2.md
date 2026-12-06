# Çalışma O3: Günlük ödül ve seri

[← Orta](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](gunluk-odul.md)

## Neden böyle

- `bugun()` 1970'ten bu yana geçen gün sayısını verir. İki gün numarasının farkı doğrudan "kaç gün geçti" demektir; ay ve yıl hesabı gerekmez.
- `son === gun - 1` dün alınmış demektir, seri sürer. Bunun dışındaki her durumda (ilk kez, iki gün önce) seri 1 olur. Kayıt yokken `son` 0 gelir ve aynı yola girer.
- State önce yazılıyor, eşya sonra veriliyor. Tersi olsaydı ve eşya verildikten sonra bir hata çıksaydı oyuncu ödülü tekrar tekrar alabilirdi.
- `createItem(kimlik, adet)` eşya yığını üretir; `giveItem` envantere koyar.

## Kendini sına

1. Envanter doluysa eşya yere düşsün: `giveItem(eşya, true, true)` biçimine bak ([IScriptEntity](../../api/IScriptEntity/index.md)).
2. Yedinci günde altın yerine tek bir elmas ver ve seriyi 1'e döndür.
3. Kalan süreyi göster: "Sonraki ödüle 5 saat 12 dakika". İpucu: yarının başlangıcı `(gun + 1) * 86400000 - SAAT_FARKI * 3600000` milisaniyesindedir.
4. Ödülü menüden aldır: yedi günü kutular halinde çiz, alınanları yeşil yap. Çizim için [panel çizimi](../../rehberler/grafik/panel-cizimi.md).

Kaynak scriptler: [`codemankasilma.js`](../../root-scripts/codemankasilma/index.md)
