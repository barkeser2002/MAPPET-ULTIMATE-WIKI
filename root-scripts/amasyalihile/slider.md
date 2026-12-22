# amasyalihile.js — slider() (satır 145)

[← amasyalihile.js](index.md) · [← Master](../../wiki.md)

```javascript
function slider(builder, label, id, value, min, max)
{
    var row = builder.row(4);

    row.getCurrent().h(16);
    row.label(label).h(16).color(0xb0bec5);
    row.trackpad(value).id(id).limit(min, max, false).increment(0.5).h(16);
}
```
