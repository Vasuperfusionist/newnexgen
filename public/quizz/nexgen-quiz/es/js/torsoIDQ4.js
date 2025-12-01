// Questions
var quiz = new Array(); 
var r = 0;
quiz[r++] =('25~67~<div style="text-align:center"><img alt="Los músculos del torso, vista posterior" src="pics/muscular/torso-muscles-posterior.jpg"></div><div style="clear:left"></div>El número 22 apunta a ...~el músculo serrato menor posterior~el músculo dorsal ancho~los músculos romboides mayor y menor~es ~');
quiz[r++] =('34~57~<div style="text-align:center"><img alt="Los músculos del torso, vista posterior" src="pics/muscular/torso-muscles-posterior.jpg"></div><div style="clear:left"></div>Los músculos redondo mayor y menor son el número ...~20~25~30~son el número ~');
quiz[r++] =('36~44~<div style="text-align:center"><img alt="Los músculos del torso, vista posterior" src="pics/muscular/torso-muscles-posterior.jpg"></div><div style="clear:left"></div>Los músculos romboides mayor y menor son el número ...~28~31~30~son el número ~');
quiz[r++] =('18~77~<div style="text-align:center"><img alt="Los músculos del torso, vista posterior" src="pics/muscular/torso-muscles-posterior.jpg"></div><div style="clear:left"></div>El número 24 apunta a ...~el músculo serrato menor posterior~la fascia toracolumbar~la cresta ilíaca~es ~');
quiz[r++] =('10~73~<div style="text-align:center"><img alt="Los músculos del torso, vista posterior" src="pics/muscular/torso-muscles-posterior.jpg"></div><div style="clear:left"></div>El número 27 apunta a ...~el músculo supraespinoso~los músculos romboides mayor y menor~los músculos redondo mayor y menor~es ~');
quiz[r++] =('36~78~<div style="text-align:center"><img alt="Los músculos del torso, vista posterior" src="pics/muscular/torso-muscles-posterior.jpg"></div><div style="clear:left"></div>El número 26 apunta a ...~el músculo supraespinoso~el músculo elevador de la escápula ~el músculo esternocleidomastoide~es ~');
quiz[r++] =('32~59~<div style="text-align:center"><img alt="Los músculos del torso, vista posterior" src="pics/muscular/torso-muscles-posterior.jpg"></div><div style="clear:left"></div>El músculo supraespinoso es el número ...~25~21~27~es el número ~');
quiz[r++] =('16~43~<div style="text-align:center"><img alt="Los músculos del torso, vista posterior" src="pics/muscular/torso-muscles-posterior.jpg"></div><div style="clear:left"></div>El músculo elevador de la escápula es el número ...~28~26~29~es el número ~');
quiz[r++] =('42~68~<div style="text-align:center"><img alt="Los músculos del torso, vista posterior" src="pics/muscular/torso-muscles-posterior.jpg"></div><div style="clear:left"></div>El músculo serrato menor posterior es el número ...~28~21~31~es el número ~');
quiz[r++] =('29~27~<div style="text-align:center"><img alt="Los músculos del torso, vista posterior" src="pics/muscular/torso-muscles-posterior.jpg"></div><div style="clear:left"></div>El número 31 apunta a ...~el músculo elevador de la escápula~el músculo serrato menor posterior~el músculo trapecio~es ~');
quiz[r++] =('22~68~<div style="text-align:center"><img alt="Los músculos del torso, vista posterior" src="pics/muscular/torso-muscles-posterior.jpg"></div><div style="clear:left"></div>El número 20 apunta a ...~el músculo trapecio~el músculo bíceps braquial~el músculo deltoides~es ~');
quiz[r++] =('36~47~<div style="text-align:center"><img alt="Los músculos del torso, vista posterior" src="pics/muscular/torso-muscles-posterior.jpg"></div><div style="clear:left"></div>El músculo trapecio es el número ...~19~22~28~es el número ~');
quiz[r++] =('22~32~<div style="text-align:center"><img alt="Los músculos del torso, vista posterior" src="pics/muscular/torso-muscles-posterior.jpg"></div><div style="clear:left"></div>El número 33 apunta a ...~el músculo dorsal ancho~el músculo oblicuo externo~la fascia toracolumbar~es ~');
quiz[r++] =('22~32~<div style="text-align:center"><img alt="Los músculos del torso, vista posterior" src="pics/muscular/torso-muscles-posterior.jpg"></div><div style="clear:left"></div>El número 23 apunta a ...~el músculo dorsal ancho~la fascia toracolumbar~el músculo oblicuo externo~es ~');
quiz[r++] =('10~17~<div style="text-align:center"><img alt="Los músculos del torso, vista posterior" src="pics/muscular/torso-muscles-posterior.jpg"></div><div style="clear:left"></div>El músculo deltoides es el número ...~19~33~20~es el número ~');

// rating
var rating = new Array();
rating[0] = ('Bueno, la práctica hace la perfección!<br /><br /><a href="torsoIDQ4.html">¡Inténtalo de nuevo</a>!');
rating[1] = ('¡Ay!<br />Pero no te sientas demasiado desanimado; <a href="torsoIDQ4.html">repita el cuestionario nuevamente</a> y seguramente lo hará mucho mejor esta vez');
rating[2] = ('Ese fue un buen intento<br /><br /><a href="torsoIDQ4.html">Ahora repita el cuestionario nuevamente</a> y lo harás mucho mejor');
rating[3] = ('Eso es un buen puntaje<br /><br />Ahora <a href="torsoIDQ4.html">inténtalo de nuevo</a>, y lo harás aún mejor');
rating[4] = ('Ese es un gran puntaje<br /><br />Ahora <a href="torsoIDQ4.html">inténtalo de nuevo</a>, y obtendrás todos los correctos');
rating[5] = ('¡Un puntaje perfecto!<br /><br />¿Puede hacer lo mismo con <a href="muscularsystem.html">otra prueba</a>?');