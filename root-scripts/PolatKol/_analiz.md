# PolatKol.js — analiz

[← PolatKol.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Kaçıncı kez çalıştırıldığı oyuncunun state'inde tutulur. `TEKRAR` kapatılırsa ikinci olaydan sonra başa dönmez.

## Giriş noktaları
- [main()](main.md): scripti çalıştıran tetikleyici (eşya, tuş ya da komut).

## Ayarlar
- `TEKRAR` (`true`): true = K1, K2, K1, K2 ... / false = sadece K1 ve K2
- `KEY_SAYAC` (`"polatk_sayac"`): Oyuncu state: kaç kez çalıştı

## Dikkat
- `PolatK1` ve `PolatK2` olayları sunucuda tanımlı olmalıdır.
- Tek tuşa iki adımlı bir hareket (kolu kaldır, kolu indir) bağlamak için iyi bir örnektir.

## İlgili rehberler
- [State temelleri](../../rehberler/veri-saklama/state-temelleri.md)
- [Komut çalıştırma](../../rehberler/sohbet-ve-komut/komut-calistirma.md)
- [Mappet olayı ve durum komutları](../../rehberler/sohbet-ve-komut/olay-tetikleme.md)
