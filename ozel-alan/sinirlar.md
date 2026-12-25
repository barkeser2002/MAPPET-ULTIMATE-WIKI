# Özel alan: İşlem limiti, sınırlar ve konsol

[← Özel alan](index.md) · [← Master](../wiki.md)

Parça 1/3 · [sonraki](sinirlar-2.md)

Özel scriptin süre hakkı, öteki sınırlar ve konsolda gördüğün mesajların anlamı.

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde yoktur.

## İşlem limiti

Özel scriptin yalnız süresi sınırlıdır. Ne yapabildiği ortak scriptteki gibidir.

| Kural | Varsayılan |
| --- | --- |
| Hesap başına hak | Saniyede 50 ms. Kullanılmayan hak birikir, en çok 5 saniyelik |
| Tek bir çalışma | En çok 250 ms. Sonsuz döngü de burada kesilir, oyun devam eder |
| Bütün özel scriptler | Bir tick'te toplam 10 ms |
| Üst üste kesilme | Bir dakikada beş kez kesilen hesabın scriptleri durur |

- Tick hakkı ya da kendi hakkın dolunca zamanlayıcılar ve zamanlanan fonksiyonlar bekler. Olayla, tuşla ya da eşyayla gelen çalışma ise atlanır ve konsola yazılır.
- Alandaki **Script yükü** göstergesi hakkının ne kadarını kullandığını gösterir. Scriptlerin durdurulduysa orada **Durduruldu** yazar.
- Durdurulan scriptleri başlatmak için kodu düzelt, sonra çalıştır düğmesine bas ya da `/alan calistir ad` yaz.

**Bellek ayrılmaz.** Dev bir dizi ya da sürekli büyüyen bir liste kuran özel script, ortak script gibi sunucunun belleğini doldurabilir. Listelerini sınırlı tut.
