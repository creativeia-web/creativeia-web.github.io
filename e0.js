const POS=[
 {id:'portero',ab:'POR',n:'Portero',x:200,y:30},
 {id:'extremo',ab:'EXT',n:'Extremo',x:28,y:95,alt:[{x:372,y:95}]},
 {id:'lateral',ab:'LAT',n:'Lateral',x:85,y:222,alt:[{x:315,y:222}]},
 {id:'central',ab:'CEN',n:'Central',x:200,y:262},
 {id:'pivote',ab:'PIV',n:'Pivote',x:200,y:152}
];
/* Perfiles: cada uno con su gimnasio (gym), físico (sp) y específicos en pista (tec) */
const PROF={
 portero:{st:'Portero',role:'Necesitas reflejos, explosividad lateral, flexibilidad de cadera y piernas fuertes para estirarte y volver a colocarte una y otra vez.',
  bars:[['Reacción',95],['Flexibilidad',90],['Agilidad',85],['Potencia',75],['Fuerza',60],['Velocidad',40]],keys:['Reflejos','Apertura de piernas','Salto lateral','Movilidad de cadera'],
  gym:['goblet','cossack','hip','bulg','cope','pallof','militar','rot'],sp:['tennis','split','dive','shuffle','sp5','hurd'],tec:['gk_series','gk_wing','gk_6m','gk_7m','gk_out']},
 extremo:{st:'Extremo',role:'Tu juego es velocidad y salto: ganar el contraataque, llegar el primero y saltar alto y lejos hacia dentro para abrir el ángulo de tiro.',
  bars:[['Velocidad',100],['Salto',95],['Arrancada',95],['Agilidad',80],['Lanzamiento',65],['Fuerza',50]],keys:['Contraataque','Velocidad punta','Salto de un pie','Tiro en ángulo cerrado'],
  gym:['jsq','bulg','srdl','nordic','hipflex','step','gem','rot'],sp:['flying','sp10','resisted','depth','approach','bound'],tec:['w_ctr','w_angle','w_jump','w_def']},
 lateral_alto:{st:'Lateral tirador',role:'Eres el cañonero del equipo: tu arma es el lanzamiento exterior desde 9 metros, con un gran salto para tirar por encima del bloqueo y un brazo muy potente.',
  bars:[['Lanzamiento',100],['Salto',92],['Potencia',92],['Fuerza',85],['Velocidad',60],['Agilidad',60]],keys:['Tiro de 9 metros','Salto vertical','Tiro por encima del bloqueo','Hombro a prueba de bombas'],
  gym:['sent','hclean','banca','landmine','pullover','cablethrow','domin','rot','face'],sp:['approach','box','three','mbover','mbrot','sp10'],tec:['l_9m','l_over','l_target','l_hip','l_block']},
 lateral_bajo:{st:'Lateral fintador',role:'Tu juego está en las piernas: fintas, velocidad, desmarques sin balón y penetración. Tienes algo de tiro exterior, pero lo usas poco y que sea potente cuando lo uses.',
  bars:[['Agilidad',98],['Arrancada',95],['Velocidad',92],['Juego sin balón',90],['Lanzamiento',70],['Fuerza',70]],keys:['Fintas','Penetración','Moverse sin balón','Tiro potente y por sorpresa'],
  gym:['bulg','jsq','rdl','hip','landmine','chop','remo','rot','cope'],sp:['pen','tt','ladder','sp5','mbrot','hurd'],tec:['f_1v1','f_cut','f_hip','f_piv','f_9m']},
 central_alto:{st:'Central tirador',role:'Organizas el ataque y además eres una amenaza desde 9 metros: buen salto, lanzamiento exterior potente y visión para dar pases por encima de la defensa.',
  bars:[['Visión de juego',95],['Lanzamiento',92],['Salto',85],['Fuerza',80],['Agilidad',75],['Arrancada',75]],keys:['Tiro exterior frontal','Pase al pivote','Lectura del juego','Salto'],
  gym:['sent','hclean','banca','pullover','cablethrow','pallof','remo','rot'],sp:['approach','three','mbover','mbrot','tt','sp5'],tec:['c_9m','c_vision','c_2v2','l_target']},
 central_bajo:{st:'Central fintador',role:'Diriges el ataque con rapidez: fintas, cambios de ritmo, pase rápido y mucho movimiento sin balón. Un poco de tiro exterior, rápido y potente, para que no te dejen solo la penetración.',
  bars:[['Agilidad',100],['Arrancada',95],['Visión de juego',95],['Velocidad',90],['Lanzamiento',65],['Fuerza',65]],keys:['Fintas','Cambio de ritmo','Pase rápido','Moverse sin balón'],
  gym:['bulg','jsq','rdl','pallof','landmine','remo','rot','cope'],sp:['mirror','finta','ladder','sp5','tt','mbrot'],tec:['f_1v1','c_rhythm','f_cut','c_pass','c_quick']},
 pivote:{st:'Pivote',role:'Tienes que ser muy grande y muy fuerte: tu trabajo es ganar la posición en el 6 metros, bloquear, aguantar los golpes, recibir en contacto y girar para tirar.',
  bars:[['Fuerza',100],['Contacto',98],['Estabilidad',92],['Potencia',85],['Arrancada',65],['Velocidad',45]],keys:['Ganar la posición','Bloqueos','Masa muscular','Recibir en contacto'],
  gym:['sent','pm','banca','incl','dips','remo','farmer','pallof','plat'],sp:['sled','wrestle','medpush','slam','resisted','sp5'],tec:['p_pos','p_block','p_catch','p_turn','p_fall']}
};
/* Específicos en pista, con balón */
