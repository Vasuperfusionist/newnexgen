// Questions
var quiz = new Array(); 
var r = 0;
quiz[r++] =('15~33~<div style="text-align:center"><img alt="image of the internal organs, superficial" src="pics/internal/Internal_Organs_1.jpg"></div><div style="clear:left"></div>El número 1 apunta a ...~la tráquea~el bronquio~el ciego~es ~');
quiz[r++] =('18~82~<div style="text-align:center"><img alt="image of the internal organs, superficial" src="pics/internal/Internal_Organs_1.jpg"></div><div style="clear:left"></div>El ciego es el número ...~6~8~9~es el número ~');
quiz[r++] =('38~47~<div style="text-align:center"><img alt="image of the internal organs, superficial" src="pics/internal/Internal_Organs_1.jpg"></div><div style="clear:left"></div>¿A qué apunta el número 6?~el estómago~el bazo~el hígado~es ~');
quiz[r++] =('25~23~<div style="text-align:center"><img alt="image of the internal organs, superficial" src="pics/internal/Internal_Organs_1.jpg"></div><div style="clear:left"></div>El intestino delgado es el número ...~10~5~8~es el número ~');
quiz[r++] =('14~27~<div style="text-align:center"><img alt="image of the internal organs, superficial" src="pics/internal/Internal_Organs_1.jpg"></div><div style="clear:left"></div>El número 3 apunta a ...~el corazón~el hígado~los pulmones~es ~');
quiz[r++] =('43~49~<div style="text-align:center"><img alt="image of the internal organs, superficial" src="pics/internal/Internal_Organs_1.jpg"></div><div style="clear:left"></div>El apéndice es el número ...~7~11~5~es el número ~');
quiz[r++] =('28~92~<div style="text-align:center"><img alt="image of the internal organs, superficial" src="pics/internal/Internal_Organs_1.jpg"></div><div style="clear:left"></div>¿A qué apunta el número 4?~los bronquiolos~el páncreas~el bronquio~es ~');
quiz[r++] =('22~93~<div style="text-align:center"><img alt="image of the internal organs, deep" src="pics/internal/Internal_Organs_2.jpg"></div><div style="clear:left"></div>El corazón es el número ...~5~6~12~es el número ~');
quiz[r++] =('29~67~<div style="text-align:center"><img alt="image of the internal organs, superficial" src="pics/internal/Internal_Organs_1.jpg"></div><div style="clear:left"></div>El número 5 apunta a ...~el hígado~el estómago~el páncreas~es ~');
quiz[r++] =('20~87~<div style="text-align:center"><img alt="image of the internal organs, superficial" src="pics/internal/Internal_Organs_1.jpg"></div><div style="clear:left"></div>Los pulmones son el número ...~3~6~5~son el número ~');
quiz[r++] =('49~69~<div style="text-align:center"><img alt="image of the internal organs, deep" src="pics/internal/Internal_Organs_2.jpg"></div><div style="clear:left"></div>Las glándulas suprarrenales son el número ...~17~14~15~es el número ~');
quiz[r++] =('25~12~<div style="text-align:center"><img alt="image of the internal organs, superficial" src="pics/internal/Internal_Organs_1.jpg"></div><div style="clear:left"></div>¿A qué apunta el número 2?~el apéndice~el bronquio~los bronquiolos~es ~');
quiz[r++] =('20~37~<div style="text-align:center"><img alt="image of the internal organs, superficial" src="pics/internal/Internal_Organs_1.jpg"></div><div style="clear:left"></div>El número 7 apunta a ...~la vesícula biliar~el apéndice~el bazo~es ~');
quiz[r++] =('30~22~<div style="text-align:center"><img alt="image of the internal organs, deep" src="pics/internal/Internal_Organs_2.jpg"></div><div style="clear:left"></div>El páncreas es el número ...~13~18~15~es el número ~');
quiz[r++] =('11~73~<div style="text-align:center"><img alt="image of the internal organs, superficial" src="pics/internal/Internal_Organs_1.jpg"></div><div style="clear:left"></div>¿A qué apunta el número 8?~el hígado~el intestino grueso~el intestino delgado~es ~');

// ratings
var rating = new Array();
rating[0] = ('Bueno, la práctica hace la perfección!<br /><br /><a href="InternalIDQs1.html">¡Inténtalo de nuevo</a>!');
rating[1] = ('¡Ay!<br />Pero no te sientas demasiado desanimado; <a href="InternalIDQs1.html">repita el cuestionario nuevamente</a> y seguramente lo hará mucho mejor esta vez');
rating[2] = ('Ese fue un buen intento<br /><br /><a href="InternalIDQs1.html">Ahora repita el cuestionario nuevamente</a> y lo harás mucho mejor<br /><br /><a href="InternalIDQs2.html">O haga clic aquí para probar el cuestionario 2</a>');
rating[3] = ('Eso es un buen puntaje<br /><br />Ahora <a href="InternalIDQs1.html">inténtalo de nuevo</a>, y lo harás aún mejor<br /><br /><a href="InternalIDQs2.html">O haga clic aquí para probar el cuestionario 2</a>');
rating[4] = ('Ese es un gran puntaje<br /><br />Ahora <a href="InternalIDQs1.html">inténtalo de nuevo</a>, y obtendrás todos los correctos<br /><br /><a href="InternalIDQs2.html">O haga clic aquí para probar el cuestionario 2</a>');
rating[5] = ('¡Un puntaje perfecto!<br /><br />¿Puede hacer lo mismo con el <a href="InternalIDQs2.html">cuestionario 2</a>?'); 