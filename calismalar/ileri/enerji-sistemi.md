# Çalışma İ1: Enerji sistemi ve kütüphane scripti

[← İleri](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](enerji-sistemi-2.md)

**Düzey:** ileri · **Süre:** 45 dk · **Önce oku:** [bekleme süresi](../../rehberler/zamanlama/bekleme-suresi.md), [ayar dosyası](../../rehberler/temeller/ayar-dosyasi.md), [scriptten script çağırma](../../rehberler/sohbet-ve-komut/scriptten-script-cagirma.md)

## Görev

Bütün yeteneklerin ortak kullanacağı bir enerji sistemi yaz:

- Enerji en çok 100, saniyede 5 dolar. Hiç harcamamış oyuncu dolu başlar.
- Dolum için döngü çalışmasın: sunucuda 50 oyuncu varken 50 döngü dönmemeli.
- `enerjiHarca(p, miktar)`: yetiyorsa düşer ve `true` döner; yetmiyorsa uyarır ve `false` döner.
- `enerjiGoster(p)`: aksiyon çubuğuna 20 çizgilik bir çubuk çizer.
- Fonksiyonlar ayrı bir scriptte dursun ve başka scriptler onları doğrudan çağırabilsin.

## İpuçları

- Enerjiyi sürekli güncelleme. İki şey sakla: son yazılan değer ve yazıldığı an. Şimdiki enerji bu ikisinden hesaplanır.
- [B4](../baslangic/bekleme-sureli-sifa.md)'teki bekleme süresi bu fikrin en yalın halidir: orada da sayaç yok, yalnızca zaman damgası var.

## Çözüm

Kütüphane scripti, `enerji.js`:
