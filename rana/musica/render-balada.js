'use strict';
const { CANCIONES } = require('./canciones');
const { BALADA } = require('./balada');
Object.assign(CANCIONES, BALADA);
const { renderizar } = require('./render');
renderizar('miCuerdaDeOro', 'balada', 'pista');
