# Hata avı H17: Ek hasar ya hiç gelmiyor ya sunucuyu çökertiyor

[← Hata avı](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](kendini-tetikleyen-hasar.md)

## Düzeltilmiş

```javascript
function main(c)
{
    var hedef = c.getSubject();
    var vuran = c.getObject();

    if (!vuran || !vuran.isPlayer()) return;

    var st = vuran.getStates();

    if (st.getNumber("ek_hasar") === 1) return;      // bu hasarı biz verdik

    c.scheduleScript(11, function (e)                // dokunulmazlık geçince
    {
        st.setNumber("ek_hasar", 1);

        try { hedef.damageAs(vuran, 2); }
        finally { st.setNumber("ek_hasar", 0); }
    });
}
```

## Ders

- Bir olayın içinde aynı olayı doğuran iş yapıyorsan önce "bunu ben mi yaptım" diye sor. Bayrak bu sorunun cevabıdır.
- `finally` bloğu hata olsa da çalışır. Bayrak 1'de takılı kalsaydı ek hasar bir daha hiç gelmezdi.
- Gecikme istemiyorsan `setHp` ile canı doğrudan azalt: tetikleyici çalışmaz, dokunulmazlığa takılmaz. Karşılığında zırh da hesaba katılmaz.
- Aynı tuzak: bir scriptin kendisini `executeScript` ile çağırması, iki scriptin birbirini çağırması.
