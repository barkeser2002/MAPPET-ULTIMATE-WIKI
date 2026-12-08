# Doğrulanmış client ve güvenli bağlantı (sunucu sahibi)

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 7/7 · [önceki](dogrulanmis-client-6.md)

## Sınırlar ve dikkat edilecekler

- Doğrulama bir yaptırım değildir; yalnızca bilgi verir. Sunucu sahibi bu bilgiyle kendi kararını verir.
- Güvenlik garantisi yalnızca dedicated sunucuda ve `ClientLink = on` iken vardır. Entegre (tek oyunculu) sunucuda hiç çalışmaz.
- `Mappet jar'ı sunucudakiyle aynı değil` uyarısı, sunucunun kendi jar'ını bulamadığı durumda (`dev`) üretilmez.
- Sunucu ve client aynı jar'ı kullanmalıdır; jar sürümleri farklıysa her bağlantıda uyarı çıkar.
- Adres karşılaştırması yalnızca `ServerAddresses` doluyken yapılır. Boşsa yabancı adres uyarısı çıkmaz.
- Client'ın bağlandığı adres, sunucu sahibinin verdiği adreslerle tam eşleşmelidir (`host:port`); NAT, ters vekil ya da farklı alan adı varsa yanlış uyarı çıkabilir.
- Ses ve doku mühür uyuşmazlığı oyunu durdurmaz; client yine de dosyayı kullanır, yalnız günlüğe yazar.
- Sunucu kimliği değişirse tüm istemcilerde `MISMATCH` uyarısı çıkar; bu kasıtlıdır, araya girme ile yeni sunucu kurulumu ayırt edilemez.
- Client'ın kayıt dosyası silinirse ilk bağlantı yine `FIRST_SEEN` olur; bu yüzden kayıt silmek bir koruma sağlamaz.
- Cihaz kaydı yalnızca bilgi içindir: aynı oyuncu başka bir cihazdan girerse "yeni cihaz" çıkar, ama engel yoktur.
