# Rehber: Yetenek ağacı

[← Büyük sistemler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](yetenek-agaci-4.md)

```
/mp script exec <yönetici> skilltree puanVer {hedef:"Ali",miktar:3}
/mp script exec @p skilltree puanKazan {miktar:2}
```

- `puanKazan` özneye puan verir; görev ya da tetikleyici ödülü için.
- `puanVer` yalnızca yönetici listesindekiler için çalışır. Hedef verilmezse yöneticinin baktığı oyuncuya, kimseye bakmıyorsa kendisine verir.
- `reset` bakılan oyuncuyu, `resetall` herkesi sıfırlar. Çevrimdışı olanlar girince sıfırlanır, bkz. [büyük veri](buyuk-veri.md) sayfasındaki sayaç.
- `geriYukle` oyuncunun ağacını sunucudaki yedekten geri getirir.

Değerler `c.getValue("miktar")` ile okunur, bkz. [scriptten script çağırma](../sohbet-ve-komut/scriptten-script-cagirma.md) ve [yetki kontrolü](../temeller/yetki-kontrolu.md).

Dikkat edilecekler:

- Düğüm kimliklerini sonradan değiştirme; oyuncuların kaydı kimliklerle tutulur. Görünen adı değiştirmek serbesttir.
- Sıfırlama işlevi yaz ve harcanan puanı geri verip vermeyeceğine karar ver. Script oyuncuya açık bir "iade" düğmesi sunar ve geri verilen oranı ayardan alır.
- Morph kullanan sunucuda can etkisini morph'lu oyuncuda dene. Script notuna göre Metamorph, morph değişince azami canı morph'un `Settings.HP` değerinden yeniden kurar. Script bu yüzden oyuncu morph'luyken ek canı morph'un HP değerine yazar, morph yokken değiştirici kullanır; taban ve ek değeri state'te tutar ki ikinci kez eklenmesin.
- Açılan düğümü sesle ve kısa bir parlamayla kutla; oyuncu harcadığı puanın karşılığını o an görmeli.

Kaynak scriptler: [`codemanskilltree.js`](../../root-scripts/codemanskilltree/index.md)
