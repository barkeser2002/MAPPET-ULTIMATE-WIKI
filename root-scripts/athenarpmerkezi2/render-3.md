# athenarpmerkezi2.js — render() (satır 1168)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](render-2.md)

```javascript
    if (v.nav === "new") newView(col, c, p, st, v, name);
    else if (v.nav === "mine") mineView(col, c, v, all, name);
    else if (v.nav === "inbox") inboxView(col, v, st, name);
    else if (v.nav === "queue") queueView(col, c, v, all, st, name, types);
    else if (v.nav === "admin") adminView(col, c, v, all, st, name);
    else homeView(col, st, v, all, name, unread);

    setView(name, v);
    p.openUI(ui);
}
```
