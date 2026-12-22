# Denetim notu: ne sınandı, ne sınanmadı

[← Güç ve efekt örnekleri](index.md) · [← Master](../../wiki.md)

Bu örnekler **oyunda denenmedi**. Şunlar yapıldı: söz dizimi ES5 olarak ayrıştırıldı, çağrılan her yöntemin adı ve değer sayısı [API özetiyle](../../ai/api.txt) karşılaştırıldı, her script Mappet yerine geçen bir benzetim ortamında baştan sona çalıştırıldı. Benzetim; görüntünün güzelliğini, ağ gecikmesini ve hasar dengesini göstermez. Sunucuya koymadan önce deneme dünyasında dene, sayıları kendi oyununa göre ayarla.

## Benzetimde sınananlar

- Her örneğin asıl yolu: mermi hedefe varıyor mu, alan hasarı doğru canlılara mı gidiyor, aç/kapa döngüsü kapanınca duruyor mu, süreler sayfada yazan tick sayısını tutuyor mu.
- Köşe durumlar: oyuncunun ortada çıkması, basılı tutulan sağ tık, ince duvar, kılıç savurmasının yan hedefleri, hasardan sonraki 10 tick koruma.
- Parçacık ve iksir adları elle hazırlanmış bir 1.12.2 ad listesine karşı denetlendi. Ses adları listeye karşı denetlenemedi; bir ses çıkmıyorsa önce adını `/playsound` ile dene.

Hata bulursan örneğin adını ve sunucu günlüğündeki satırı not al, bkz. [script çalışmıyor](../../sss/script-calismiyor.md).
