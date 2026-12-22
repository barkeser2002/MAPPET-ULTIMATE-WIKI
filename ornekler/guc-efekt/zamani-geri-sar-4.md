# Örnek: Zamanı geri sarma

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](zamani-geri-sar-3.md)

## Nasıl çalışıyor

- Kayıt sabit boyda bir listedir: sona eklenir, dolunca baştan atılır. 5 saniye ve 2 tick aralıkla 50 kayıt eder, oyuncu başına kayda değer yer tutmaz.
- `SARIYOR` bayrağı sararken kaydı durdurur. Durmasaydı geri gidilen yol da kaydedilir ve liste hiç boşalmazdı.
- 12 bloktan uzun sıçrama ışınlanma sayılır. Olmasaydı `/tp` ile gelen oyuncu geri sarınca eski yerine dönebilirdi; bu, kapalı bölgeye girmek için kötüye kullanılırdı.
- Döngüde `scheduleScript` süresi bir eksik yazılır; 0 bir sonraki tick demektir. Nedeni: [döngü süresi](dongu-suresi.md).

## Genişletme fikirleri

- Sararken dokunulmazlık ver: `entity_attacked` tetikleyicisinde `SARIYOR[ad]` doğruysa `c.cancel()`.
- Ölümden dönme: `entity_damaged` içinde hasar canı bitirecekse iptal et ve sarmayı başlat.
- Aynı listeyle hayalet oynat: `displayMorph` ile beş saniye önceki halini çiz.

## İlgili sayfalar

- [Morph geçmişi (aynı fikir, morph için)](../../rehberler/morph/morph-gecmisi.md)
- [Liste ve geçmiş](../../rehberler/veri-saklama/liste-ve-gecmis.md)
- [İşaret ve dönüş](isaret-ve-donus.md)
