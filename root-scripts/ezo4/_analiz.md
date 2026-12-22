# ezo4.js — analiz

[← ezo4.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Hedefin baktığı yönün 1 blok önüne ışınlanılır, yumruk pozu morph üzerinde oynatılır ve hedefe geriye doğru hız verilir.

## Giriş noktaları
- [main()](main.md): scripti çalıştıran tetikleyici (eşya, tuş ya da komut).

## Ayarlar
- `CONFIG.sahip` (`"OyuncuAdi"`): boş "" bırakırsan herkes kullanabilir
- `CONFIG.menzil` (`35`): hedef arama menzili
- `CONFIG.onMesafe` (`1.0`): hedefin baktığı yönün kaç blok önünde belireceğin
- `CONFIG.hasar` (`100`): yumrukta verilen hasar
- `CONFIG.puskurtmeGucu` (`2.4`): geriye püskürtme yatay gücü
- `CONFIG.puskurtmeYuk` (`0.65`): püskürtmede hafif yukarı ivme
- `CONFIG.yumrukSure` (`14`): yumruk animasyonu süresi (tick)
- `CONFIG.boyut` (`64`): displayMorph ölçeği

## Dikkat
- Yalnızca `sahip` değerindeki oyuncu kullanır; boş bırakılırsa herkes kullanır.
- Yayınlanan kopyada gerçek oyuncu adları `OyuncuAdi` yer tutucusuyla değiştirildi; kendi adınızı yazın.

## İlgili rehberler
- [Işınlanma](../../rehberler/hareket/isinlanma.md)
- [Atılma ve fırlatma: setMotion](../../rehberler/hareket/atilma-ve-firlatma.md)
- [Duruma göre animasyon: yürüme, koşu, uçuş pozları](../../rehberler/morph/duruma-gore-animasyon.md)
