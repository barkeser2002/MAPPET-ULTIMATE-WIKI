# MercanElArosWorldFade.js — updateZone() (satır 364)

[← MercanElArosWorldFade.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](updateZone.md)

```javascript
            var key = makePairKey(viewer, target);

            currentPairs[key] = true;
            hideTargetForViewer(viewer, target);
        }
    }

    var previousPairs = state.hiddenPairs || {};

    for (var oldPair in previousPairs)
    {
        if (!hasOwn(currentPairs, oldPair))
        {
            var pair = parsePairKey(oldPair);
            var oldViewer = c.getServer().getEntity(pair.viewer);
            var oldTarget = c.getServer().getEntity(pair.target);

            if (oldViewer != null && oldTarget != null && oldViewer.isPlayer() && oldTarget.isPlayer())
            {
                restoreTargetForViewer(oldViewer, oldTarget);
            }
        }
    }

    mappet.set(STATE_KEY, {
        enabled: true,
        center: String(state.center),
        runId: Number(state.runId),
        affected: currentAffected,
        hiddenPairs: currentPairs
    });
}
```
