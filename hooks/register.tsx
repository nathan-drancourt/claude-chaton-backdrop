import type { Register } from 'claude-code'
import { NOISETTE_COLORS } from './colors'
import { NOISETTE_SVG } from './scenes/noisette'

export const register: Register = on => {
  let timer: { cancel(): void } | undefined

  on('session.start', async ($, e, next) => {
    // Au démarrage, aucune fenêtre n'est encore branchée : on renvoie le thème jusqu'à ce qu'une fenêtre l'accepte,
    // puis à chaque changement de fenêtre (vue scindée, nouvelle fenêtre).
    timer?.cancel()
    let lastSurfaces = ''
    let isDrawn = false
    let isBusy = false

    const show = async () => {
      if (isBusy) return
      isBusy = true
      try {
        const surfaces = JSON.stringify(await $.session.surfaces())
        if (!isDrawn || surfaces !== lastSurfaces) {
          const set = await $.theme.set({
            colors: NOISETTE_COLORS,
            overrideColorScheme: 'light',
            backdrop: { scene: 'noisette', glass: false },
          })
          isDrawn = set.isDrawn
          lastSurfaces = surfaces
        }
      } catch (error) {
        timer?.cancel()
        $.ui.toast(`chaton-backdrop : fond indisponible (${String(error)})`)
      } finally {
        isBusy = false
      }
    }

    timer = $.clock.every(1500, () => void show())

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' || e.props.scene !== 'noisette') return next(e)

    const { Svg } = $.ui.resolve(e)

    return <Svg source={NOISETTE_SVG} alt="Noisette, un chaton caramel, assis près de sa pelote sur fond léopard rose" />
  })
}
