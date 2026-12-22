# Denetim notu: ne sınandı, ne sınanmadı

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Bu örnekler **oyunda denenmedi**. Yapılanlar:

- Söz dizimi ES5 olarak ayrıştırıldı.
- Çağrılan her yöntemin adı ve değer türleri [API özetiyle](../../ai/api.txt), Athena UI yöntemleri [Athena rehberiyle](../../rehberler/athena-arayuz/index.md) karşılaştırıldı.
- Her script, Mappet yerine geçen bir benzetim ortamında çalıştırılıp oynandı. İlgili olanlarda menünün yarıda kapanması, oyuncunun çıkması, zamanlayıcıların durması ve blokların geri gelmesi de denetlendi.
- Kod ikinci kez baştan okundu; bulunan hatalar düzeltildi.

## Sınanmayanlar

- Menülerin oyundaki görünüşü. Sayfalardaki çizimler benzetim ortamından alınmış **taslaklardır**; yazı tipi, düğme ve Athena teması oyunda farklı görünür.
- Ağ gecikmesi. [Yılan](yilan.md), [zamanlama çubuğu](zamanlama-cubugu.md) ve [refleks testi](athena-refleks.md) yüksek ping ile zorlaşır.
- Kalabalık sunucudaki yük. Oyun döngüleri her adımda paket gönderir; aynı anda oynayan sayısını izle.
- Ses adları. Bir ses çıkmıyorsa adını [ses tahtası](ses-tahtasi.md) ile dene.
- Başka modların tuşları. Menü açıkken bir tuş çalışmıyorsa çakışmaya bak.

Önce deneme sunucusunda dene. Hata bulursan örneğin adını ve sunucu günlüğündeki satırı not al, bkz. [script çalışmıyor](../../sss/script-calismiyor.md).
