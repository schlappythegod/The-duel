/* Leistung: alle 2D-Leinwände im Arbeitsspeicher halten (keine teuren GPU-Rücklesungen beim Zeichnen der Welt) */
(function(){var gc=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,o){if(t=='2d'&&!o)o={willReadFrequently:true};return gc.call(this,t,o)}})();
