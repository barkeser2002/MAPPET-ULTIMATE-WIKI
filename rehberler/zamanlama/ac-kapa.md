# Rehber: Aç/kapa döngüsü ve jeton

[← Zamanlama ve döngüler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](ac-kapa-2.md)

Sürekli çalışan güçlerde script ilk çalıştırmada açar, ikincide kapatır. Açık olup olmadığı oyuncunun state'inde durur; döngü her turda bu bayrağa bakar.

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var st = p.getStates();

    if (st.getNumber("dodge_acik") === 1)
    {
        st.setNumber("dodge_acik", 0);
        p.send("§cDodge: KAPALI");

        return;
    }

    var jeton = Math.floor(Math.random() * 1000000000);

    st.setNumber("dodge_acik", 1);
    st.setNumber("dodge_jeton", jeton);
    p.send("§aDodge: AÇIK");

    dongu(c, p, jeton);
}

function dongu(c, p, jeton)
{
    var st = p.getStates();

    if (st.getNumber("dodge_acik") !== 1) return;        // kapatıldı
    if (st.getNumber("dodge_jeton") !== jeton) return;   // yeni döngü başladı

    // ... her tick yapılacak iş

    c.scheduleScript(0, function (ctx) { dongu(ctx, p, jeton); });   // 0 = sonraki tick
}
```

Jeton neden gerekli: oyuncu hızlıca kapatıp açarsa eski döngünün son zamanlanmış çağrısı hâlâ yoldadır. Bayrak yeniden 1 olduğu için eski döngü de devam eder ve iki döngü birden çalışır. Her açılışta yeni rastgele jeton yazılır; eski döngü jetonunun değiştiğini görüp çıkar.

Eklenebilecekler:

- Ayrı `kapat` fonksiyonu: başka bir tuşa ya da tetikleyiciye bağlanır (`BasEgdir.js`, `ZorlaBakis.js`). Yalnızca bayrağı sıfırlar.
- Kapanırken geri alma: değiştirdiğin her şeyi (morph, oyun modu, hız) açarken state'e kaydet, kapatırken geri yükle. `hologram2.js` önceki oyun modunu ve morph'u saklar.
