# amasyalilokasyon.js — tarama() (satır 239)

[← amasyalilokasyon.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](tarama.md)

```javascript
            mappet.set(jobKey(name), "");
            mappet.set(runKey(name), false);
            msg(p, S + "aKopyalama tamamland\u0131! " + job.tiles.length + " konteyner/tile kaydedildi.");
            return;
        }

        mappet.set(jobKey(name), JSON.stringify(job));
        c.scheduleScript("tarama", 1);
    }
    catch (e)
    {
        try { mappet.set(runKey(name), false); } catch (e2) { }
        try { p.send(S + "c[B\u00f6lge] Tarama hatas\u0131: " + e); } catch (e3) { }
    }
}
```
