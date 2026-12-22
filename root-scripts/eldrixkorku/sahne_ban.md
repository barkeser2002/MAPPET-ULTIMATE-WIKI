# eldrixkorku.js — sahne_ban() (satır 2165)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function sahne_ban(ui, i, n, tohum, metin)
{
    var sebep = uiMetin(kirp(metin) !== "" ? kirp(metin) : T("Yönetici kararı", "Banned by an operator"));

    metinliSahne(ui, [0x2A1A10, 0x120A06], T("Bağlantı Kesildi", "Connection Lost"), [
        S + "c" + T("Bu sunucudan yasaklandınız!", "You are banned from this server!"),
        S + "7" + T("Sebep: ", "Reason: ") + S + "f" + sebep
    ], T("Sunucu Listesine Dön", "Back to server list"));
}
```
