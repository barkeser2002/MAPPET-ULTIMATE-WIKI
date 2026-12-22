# zamantasi.js — rewindStep() (satır 986)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](rewindStep.md)

```javascript
            ps(ex, "block.note.chime", sp.x, sp.y, sp.z, 0.7, Math.max(0.5, 1.6 - job.t * 0.02));
            clockFx(ex, sp.x, sp.y, sp.z, 2.0, -job.t * 2, false);
        }

        var allDone = true;

        for (var q = 0; q < job.entries.length; q++) if (!job.entries[q].finished) allDone = false;

        if (allDone && running === 0) rewinds.splice(i, 1);
    }
}
```
