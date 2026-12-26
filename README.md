# claude-chaton-backdrop

![Noisette, le chaton du fond](docs/rendu.png)

Noisette est un chaton caramel original qui s'installe en fond animé derrière tes conversations dans Claude Desktop (onglet Code). Il cligne des yeux, remue la queue et surveille sa pelote pendant que des fleurs flottent autour de lui. Le milieu de l'écran reste dégagé pour la lecture. Le thème est clair.

## Installation

Dans une session Claude Code :

```text
/plugin install chaton-backdrop --marketplace nathan-drancourt/claude-chaton-backdrop
```

Autre méthode (Windows) : clone le dépôt puis indique son chemin dans la variable `CLAUDE_CODE_PLUGIN_DIRS` du bloc `env` de `~/.claude/settings.json`.

```powershell
git clone https://github.com/nathan-drancourt/claude-chaton-backdrop.git "$env:USERPROFILE\.claude\mods\chaton-backdrop"
```

Quitte ensuite Claude complètement puis rouvre-le.

## À savoir

- Désactive les autres plugins de fond (par exemple `lemans-backdrop`) sinon ils se disputent l'écran.
- Le fond n'apparaît que dans une session et pas sur l'écran d'accueil.
- Avec « réduire les animations » activé, la scène reste figée.

## Licence

Apache 2.0. Voir `LICENSE` et `NOTICE`.
