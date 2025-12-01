// Questions
var quiz = new Array(); 
var r = 0;
quiz[r++] =('25~43~<div style="text-align:center"><img alt="Los músculos del torso, vista anterior" src="pics/muscular/torso-muscles-anterior.jpg"></div><div style="clear:left"></div>El número 13 apunta a ...~el músculo bíceps braquial~the triceps brachii~el músculo deltoides~es ~');
quiz[r++] =('55~59~<div style="text-align:center"><img alt="Los músculos del torso, vista anterior" src="pics/muscular/torso-muscles-anterior.jpg"></div><div style="clear:left"></div>El número 14 apunta a ...~el músculo pectoral mayor~el músculo recto abdominal~el músculo oblicuo externo~es ~');
quiz[r++] =('16~43~<div style="text-align:center"><img alt="Los músculos del torso, vista anterior" src="pics/muscular/torso-muscles-anterior.jpg"></div><div style="clear:left"></div>El músculo dorsal ancho es el número ...~16~5~12~es el número ~');
quiz[r++] =('30~28~<div style="text-align:center"><img alt="Los músculos del torso, vista anterior" src="pics/muscular/torso-muscles-anterior.jpg"></div><div style="clear:left"></div>El número 16 apunta a ...~el músculo oblicuo interno abdominal~el músculo trapecio~el músculo pectoral mayor~es ~');
quiz[r++] =('24~87~<div style="text-align:center"><img alt="Los músculos del torso, vista anterior" src="pics/muscular/torso-muscles-anterior.jpg"></div><div style="clear:left"></div>El músculo deltoides es el número ...~3~11~7~es el número ~');
quiz[r++] =('16~38~<div style="text-align:center"><img alt="Los músculos del torso, vista anterior" src="pics/muscular/torso-muscles-anterior.jpg"></div><div style="clear:left"></div>El número 4 apunta a ...~el músculo deltoides~el músculo pectoral mayor~el músculo trapecio~es ~');
quiz[r++] =('14~57~<div style="text-align:center"><img alt="Los músculos del torso, vista anterior" src="pics/muscular/torso-muscles-anterior.jpg"></div><div style="clear:left"></div>El músculo esternocleidomastoide es el número ...~3~1~11~es el número ~');
quiz[r++] =('20~73~<div style="text-align:center"><img alt="Los músculos del torso, vista anterior" src="pics/muscular/torso-muscles-anterior.jpg"></div><div style="clear:left"></div>El número 5 apunta a ...~el músculo dorsal ancho~el músculo trapecio~el músculo oblicuo interno abdominal~es ~');
quiz[r++] =('42~13~<div style="text-align:center"><img alt="Los músculos del torso, vista anterior" src="pics/muscular/torso-muscles-anterior.jpg"></div><div style="clear:left"></div>El número 12 apunta a ...~el músculo deltoides~el músculo pectoral mayor~los músculos escalenos~es ~');
quiz[r++] =('15~43~<div style="text-align:center"><img alt="Los músculos del torso, vista anterior" src="pics/muscular/torso-muscles-anterior.jpg"></div><div style="clear:left"></div>Los músculos escalenos se indican con el número ...~12~2~6~son el número ~');
quiz[r++] =('43~64~<div style="text-align:center"><img alt="Los músculos del torso, vista anterior" src="pics/muscular/torso-muscles-anterior.jpg"></div><div style="clear:left"></div>El músculo bíceps braquial es el número ...~12~13~4~es el número ~');
quiz[r++] =('29~52~<div style="text-align:center"><img alt="Los músculos del torso, vista anterior" src="pics/muscular/torso-muscles-anterior.jpg"></div><div style="clear:left"></div>El número 7 apunta a ...~el músculo transverso del abdomen~el músculo oblicuo externo~los músculos escalenos~es ~');
quiz[r++] =('8~22~<div style="text-align:center"><img alt="Los músculos del torso, vista anterior" src="pics/muscular/torso-muscles-anterior.jpg"></div><div style="clear:left"></div>El número 2 apunta a ...~el músculo trapecio~el músculo pectoral mayor~el músculo platisma~es ~');
quiz[r++] =('25~92~<div style="text-align:center"><img alt="Los músculos del torso, vista anterior" src="pics/muscular/torso-muscles-anterior.jpg"></div><div style="clear:left"></div>El músculo transverso del abdomen es el número ...~4~15~7~es el número ~');
quiz[r++] =('28~67~<div style="text-align:center"><img alt="Los músculos del torso, vista anterior" src="pics/muscular/torso-muscles-anterior.jpg"></div><div style="clear:left"></div>El número 11 apunta a ...~el músculo esternocleidomastoide~el músculo platisma~el músculo infraespinoso~es ~');

// rating
var rating = new Array();
rating[0] = ('Bueno, la práctica hace la perfección!<br /><br /><a href="torsoIDQ2.html">¡Inténtalo de nuevo</a>!');
rating[1] = ('¡Ay!<br />Pero no te sientas demasiado desanimado; <a href="torsoIDQ2.html">repita el cuestionario nuevamente</a> y seguramente lo hará mucho mejor esta vez');
rating[2] = ('Ese fue un buen intento<br /><br /><a href="torsoIDQ2.html">Ahora repita el cuestionario nuevamente</a> y lo harás mucho mejor<br /><br /><a href="torsoIDQ3.html">O haga clic aquí para probar el cuestionario 3</a>');
rating[3] = ('Eso es un buen puntaje<br /><br />Ahora <a href="torsoIDQ2.html">inténtalo de nuevo</a>, y lo harás aún mejor<br /><br /><a href="torsoIDQ3.html">O haga clic aquí para probar el cuestionario 3</a>');
rating[4] = ('Ese es un gran puntaje<br /><br />Ahora <a href="torsoIDQ2.html">inténtalo de nuevo</a>, y obtendrás todos los correctos<br /><br /><a href="torsoIDQ3.html">O haga clic aquí para probar el cuestionario 3</a>');
rating[5] = ('¡Un puntaje perfecto!<br /><br />¿Puede hacer lo mismo con el <a href="torsoIDQ3.html">cuestionario 3</a>?');
