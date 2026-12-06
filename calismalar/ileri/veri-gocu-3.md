# Çalışma İ6: Kayıt biçimini değiştirme: veri göçü

[← İleri](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](veri-gocu-2.md) · [sonraki](veri-gocu-4.md)

## Neden böyle

- Göç tembeldir. Hiç giriş yapmayan oyuncunun verisi eski biçimde kalır ve ona kimse dokunmaz; giren oyuncu ilk okuma ve yazmada taşınır. Çevrimdışı oyuncuların state'ine erişmeye gerek kalmaz.
- `profilOku` üç kaynağı sırayla dener: yeni profil, eski anahtarlar, varsayılan. Çağıran hangisinden geldiğini bilmez; eline her zaman dört alanı dolu bir nesne geçer.
- Eski anahtarlar okuma sırasında silinmez. Okuyup yazmadan çıkan bir kod yolu (yalnızca gösteren bir menü) veriyi yok etmez; silme, yeni profil diske yazıldıktan sonra olur.
- `tamamla` alan eklemeyi ucuzlatır: `varsayilan()` içine `unvan: ""` yazdığın gün bütün eski profiller o alanı kazanır. Tür denetimi, `para` alanına dizgi yazılmış kaydı da onarır.
- Bozuk JSON yutulmaz. `catch` bloğu boş kalsaydı oyuncu sıfır parayla devam eder ve kimse fark etmezdi; yedek sayesinde yönetici veriyi elle kurtarabilir.
- `typeof null` ve dizi de `"object"` verir; bu yüzden üç denetim birlikte yapılır.

## Kendini sına

1. Sürüm 3'ü tasarla: `rozetler` dizisi `{ ad, tarih }` nesnelerine dönüşsün. `tamamla` yetmez; `surum` alanına bakıp dönüştüren bir adım ekle.
2. Yedek anahtarı üst üste yazılıyor. İkinci kez bozulursa ilk yedek kaybolur; bunu nasıl önlersin?
3. Aynı tur içinde iki fonksiyon `profilOku` çağırıp ikisi de yazarsa ne olur? Kaybolan güncellemeyi gösteren bir örnek yaz ve çözüm öner.
4. Profil büyüdükçe her işlemde tamamını okuyup yazmak pahalılaşır. Hangi alanları ayrı anahtarda tutmak mantıklıdır? Bkz. [büyük veri](../../rehberler/sistemler/buyuk-veri.md).
