# Örnek: Hapis cezası

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](hapis-cezasi-3.md)

## Ayarlar (devam)

`boyut` yalnız -1, 0 ya da 1 olabilir: `setDimension` başka sayıda hata verir.

## Nasıl çalışır

- `say` fonksiyonu saniyede bir çalıştığı için `Frequency` 20 olmalı. Başka değer yazarsan ceza süresi de o oranda uzar ya da kısalır.
- Kaçışın yolu tek tek kapatılmaz. Kapı, ışınlanma komutu ya da ölüp doğma fark etmez, konum denetimi hepsini yakalar.
- Hapisteki polis komutları kullanamaz, yoksa kendini tahliye edebilirdi. Polis bir yetkiliyi de hapse atamaz.
- Script hücre duvarını korumaz. Bunun için [bölge koruma](bolge-koruma.md) kur.

## Geliştirme fikirleri

- Kefalet ekle: `!kefalet` yazan, kalan dakika başına `rp_para` ödeyip çıksın.
- Birden çok hücre için `HUCRE`yi listeye çevir ve oyuncuya boş olanı ver.
- Cezaları tarih ve sebeple listede tut, `!sicil <oyuncu>` ile göster.

## İlgili sayfalar

- [Kelepçe](kelepce.md)
- [Para cezası](para-cezasi.md)
- [Işınlanma](../../rehberler/hareket/isinlanma.md)
- [Kod okuma: ölüm hapsi](../../calismalar/kod-okuma/olum-hapsi.md)

Bu script oyunda denenmedi; yalnız Mappet API'sini taklit eden bir ortamda çalıştırıldı. Önce deneme sunucunda dene.
