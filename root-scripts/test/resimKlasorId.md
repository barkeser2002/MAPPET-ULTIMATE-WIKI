# test.js — resimKlasorId() (satır 608)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function resimKlasorId(p) {
    var f = klasorBulAd(p, "Resimler");
    if (f) return f.id;
    var arr = dosyalarAl(p);
    var id = uid("dir");
    arr.push({ id: id, tur: "folder", ad: "Resimler", parent: "", icerik: "", tarih: tarihStr(), ts: nowMs() });
    dosyalarYaz(p, arr);
    return id;
}
```
