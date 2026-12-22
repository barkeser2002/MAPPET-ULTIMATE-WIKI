# Örnek: Parçacık kanat

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](parcacik-kanat-2.md)

## Nasıl çalışıyor

- Desenin her harfi kanat düzleminde bir noktadır: sütun sırttan uzaklığı, satır yüksekliği verir. İkinci kanat aynı noktaların `yon = -1` ile aynasıdır.
- Çırpma, düzlemi omuz ekseninde döndürmektir. Açının sinüsü noktayı yana, kosinüsü arkaya iter; `sin(tick)` açıyı ileri geri götürür.
- Desende 41 dolu harf var, iki kanat 82 nokta eder ve her nokta bir ağ paketidir. Kalabalıkta `tur` değerini 4 ya da 5 yap.
- Döngüde `scheduleScript` süresi bir eksik yazılır; 0 bir sonraki tick demektir. Nedeni: [döngü süresi](dongu-suresi.md).

## Genişletme fikirleri

- Ejderha, kelebek ya da melek desenlerini bir tabloda tut, [aura seçici](aura-secici.md) gibi tıkladıkça değiştir.
- Kanadı [süzülme pelerini](suzulme-pelerini.md) ile birleştir: süzülürken açı 60 derecede sabit kalsın.
- Renkleri zamana bağla: `RENKLER` yerine satır numarasından gökkuşağı rengi üret.

## İlgili sayfalar

- [Yön hesapları](../../rehberler/hedefleme/yon-hesaplama.md)
- [Gökkuşağı ve renk geçişi](../../rehberler/efektler/gokkusagi-renk.md)
- [Renkli toz](../../teknikler/renkli-toz.md)
