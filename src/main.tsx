import './index.css'

/**
 * Eerst tekenen, dan de app starten. De HTML is vooraf gerenderd en staat er al; de bundel (React, routes, content)
 * wordt pas opgehaald en uitgevoerd nadat de browser de pagina een keer heeft getoond. Zo concurreert hij op mobiel
 * niet met stylesheet en lettertypes om de eerste weergave. Knoppen en menu werken zodra de bundel er is.
 */
const start = () => { void import('./boot') };
requestAnimationFrame(() => setTimeout(start, 0));
