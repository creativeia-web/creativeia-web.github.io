const TESTS=[
 {id:'s10',n:'Sprint 10 m',u:'s',low:1,how:'Desde parado, que un compañero te cronometre con el móvil. Apunta el mejor de 3 intentos.'},
 {id:'s30',n:'Sprint 30 m',u:'s',low:1,how:'Igual que el de 10 m pero a 30 m. El mejor de 2 intentos.'},
 {id:'sv',n:'Salto vertical',u:'cm',how:'Marca en la pared tu alcance de pie y luego saltando. Apunta la diferencia.'},
 {id:'sh',n:'Salto horizontal',u:'cm',how:'Desde parado con los dos pies. Mide hasta el talón más atrasado.'},
 {id:'mb',n:'Lanzamiento balón medicinal 3 kg',u:'m',how:'Sentado o de pie, lánzalo por encima de la cabeza lo más lejos posible.'},
 {id:'tt',n:'Test en T (agilidad)',u:'s',low:1,how:'Conos en T de 10 m y 5 m a cada lado. El mejor de 3.'}
];
const LV={p:{n:'Principiante',d:-1,g:2,t:'<b>Nivel principiante:</b> usa un peso con el que te sobren 3-4 repeticiones. Primero la técnica, luego el peso.'},m:{n:'Medio',d:0,g:3,t:'<b>Nivel medio:</b> elige un peso con el que te sobren unas 2 repeticiones al acabar cada serie.'},a:{n:'Avanzado',d:1,g:3,t:'<b>Nivel avanzado:</b> deja solo 1-2 repeticiones en reserva y sube el peso en cuanto completes todas las series.'}};
TEC['c_'+'pa'+'ss']=TEC.c_pase;
