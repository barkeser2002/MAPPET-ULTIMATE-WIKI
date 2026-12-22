# Örnek: Envanter yedeği

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](envanter-yedegi-4.md)

## Nasıl çalışır

- Oyuncu state'leri oyuncunun kayıt dosyasında durur ve orada tek bir yazı 64 KB'ı geçemez. Geçerse dosya hiç kaydedilmez ve oyuncu eski hâline döner. Dolu shulker kutuları bu sınırı kolayca aşar, bu yüzden eşya metni parçalara bölünür.
- Sınır türe göredir. Tek sınır olsaydı beş dakikada bir gelen düzenli yedekler ölüm yedeğini yarım saatte listeden atardı.
- Yüklenen yedek listeden silinir. Yoksa oyuncu eşyaları sandığa koyup aynı yedeği yeniden yükleterek çoğaltabilirdi. Yüklemeden hemen önceki envanter de yedeklendiği için yanlış yükleme geri alınır.
- Ölüm ekranındaki oyuncuya yükleme yapılmaz. Eşyalar ölen bedene gider ve yeniden doğunca kaybolurdu.

Ölünce yere düşen eşyalar silinmez. Yüklemeden önce oyuncunun onları toplayıp toplamadığını sor.

## Geliştirme fikirleri

- Ender sandığını da yedekle: `getEnderChest()`.
- Yüklemeden önce yedeğin içini ayrı bir menüde listele.
- Çevrimdışı oyuncu için bekleyen yükleme kaydı tut ve `player_login` anında uygula.

## İlgili sayfalar

- [Eşya kaydetme ve geri yükleme](../../rehberler/envanter/esya-kaydetme.md)
- [Büyük veriyi saklama](../../rehberler/sistemler/buyuk-veri.md)
- [Ölüm ve yeniden doğma](../../rehberler/hasar/olum-ve-dogma.md)
- [Ölüm noktası](olum-noktasi.md)

Bu script oyunda denenmedi; yalnız Mappet API'sini taklit eden bir ortamda çalıştırıldı. Önce deneme sunucunda dene.
