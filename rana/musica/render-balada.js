'use strict';
const { CANCIONES } = require('./canciones');
const { BALADA } = require('./balada');
Object.assign(CANCIONES, BALADA);
const { renderizar } = require('./render');
const i = renderizar('miCuerdaDeOro', 'balada', 'pista');
require('fs').copyFileSync(__dirname + '/salida/pistas/miCuerdaDeOro.mp3', __dirname + '/salida/pistas/Strings of Gold - ' + (process.env.LEAD || 'violinSuave') + '.mp3');
