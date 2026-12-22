# Örnek: Dönüşüm sahnesi

[← Güç ve efekt örnekleri](index.md) · [← Master](../../wiki.md)

Parça 6/7 · [önceki](donusum-sahnesi-5.md) · [sonraki](donusum-sahnesi-7.md)

```javascript
function morphGeriVer(p)
{
    var st = p.getStates();

    if (!st.has("donusum_eski")) return;

    var eski = st.getString("donusum_eski");

    morphTak(p, eski === "yok" ? "" : eski);

    if (eski === "yok" && p.getMorph()) return;     // dar yerde morph çıkmaz; kayıt kalır, giriste yeniden denenir

    st.reset("donusum_eski");
}

function giris(c)
{
    var p = oyuncu(c);

    if (p && !FORM[String(p.getName())]) morphGeriVer(p);
}
```

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `oyuncu`, `hazirMi`, `tekTik`, `govde`, `hedefMi`, `canlilar`, `savur`, `fx`, `toz`, `nokta`, `halka`, `ses`, `cubuk`, `morphMetni`, `morphTak`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.

## Nasıl çalışıyor

- Dönüşüm dört aşamalıdır ve her aşamanın kendi işlevi vardır. `FORM[ad]` kaydı hangi aşamada olduğunu söyler; hem çift başlatmayı önler hem de erken bitirme isteğini taşır.
- Erken bitirme isteği işi hemen yapmaz, yalnızca `bitir` bayrağını yazar. Geri dönüş tek yerden, döngüden çalışır; böylece iki kez geri dönülmez.
- Eski morph state'te durur. Sunucu üst biçimdeyken kapansa bile kayıt silinmez ve `giris` onu geri verir.
- Döngüde `scheduleScript` süresi bir eksik yazılır; 0 bir sonraki tick demektir. Nedeni: [döngü süresi](dongu-suresi.md).
