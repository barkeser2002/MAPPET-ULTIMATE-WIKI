# Rehber: Yetki kontrolü: scripti kim kullanabilir

[← Temeller](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](yetki-kontrolu-2.md)

Güç scriptlerinin çoğu tek bir oyuncuya ya da küçük bir listeye açıktır. En sade hali isim karşılaştırmasıdır:

```javascript
var SAHIPLER = ["sahipadi", "yardimci"];   // küçük harf

function sahipMi(p)
{
    if (!p || !p.isPlayer()) return false;

    return SAHIPLER.indexOf(String(p.getName()).toLowerCase()) !== -1;
}

function main(c)
{
    var p = c.getSubject();

    if (!sahipMi(p)) return;   // sessiz çıkış

    // ... güç burada
}
```

Dikkat edilecekler:

- `getName()` Java String döndürür. `String(...)` ile çevirip küçük harfe indirerek karşılaştır; yoksa `Ali` ile `ali` eşleşmez.
- Yetkisiz kişiye mesaj göstermeden çıkmak (`ResettingEllemeyinBozulur.js` böyle yapar) scriptin varlığını gizler. Mesaj göstermek istersen `asdsa.js` gibi kırmızı bir uyarı gönder.
- Muaf listesi de aynı kalıptır: alan etkili güçlerde `sylox.js` içindeki `isImmune(name)` gibi bir kontrolle sahibini etkinin dışında tut.

Yetkili listesi oyun içinden değişecekse sabit dizi yerine sunucu state'i kullan:

```javascript
function yetkiliMi(c, p)
{
    var ham = c.getServer().getStates().getString("portal_yetkili");
    var liste = [];

    try { liste = JSON.parse(String(ham)) || []; } catch (e) {}

    return liste.indexOf(String(p.getName()).toLowerCase()) !== -1;
}
```

`KaranlikPortalPolat.js` bu listeyi arayüzden düzenletir (düzenleme ve ışınlanma yetkisi ayrı tutulur). `zamankontrol.js` isim yerine parola sorar ve parolanın kendisini değil SHA-256 özetini saklar; özet fonksiyonu saf JavaScript ile yazıldığı için Java sınıfına ihtiyaç duymaz.

İsim kontrolü yalnızca çevrimiçi kip açık sunucuda güvenlidir; korsan girişe açık sunucuda isim taklit edilebilir.
