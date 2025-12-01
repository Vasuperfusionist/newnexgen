// Questions
var quiz = new Array(); 
var r = 0;
quiz[r++] =('34~77~<div style="text-align:center"><img alt="image of the internal organs, superficial" src="pics/internal/Internal_Organs_1.jpg"></div><div style="clear:left"></div>El número 9 apunta a ...~el intestino delgado~los pulmones~el ciego~es ~');
quiz[r++] =('8~47~<div style="text-align:center"><img alt="image of the internal organs, superficial" src="pics/internal/Internal_Organs_1.jpg"></div><div style="clear:left"></div>La tráquea es el número ...~1~8~11~es el número ~');
quiz[r++] =('41~33~<div style="text-align:center"><img alt="image of the internal organs, superficial" src="pics/internal/Internal_Organs_1.jpg"></div><div style="clear:left"></div>El bronquio es el número ...~4~2~1~es el número ~');
quiz[r++] =('29~37~<div style="text-align:center"><img alt="image of the internal organs, deep" src="pics/internal/Internal_Organs_2.jpg"></div><div style="clear:left"></div>El número 17 apunta a ...~las glándulas suprarrenales~los uréteres~los riñones~es ~');
quiz[r++] =('43~34~<div style="text-align:center"><img alt="image of the internal organs, superficial" src="pics/internal/Internal_Organs_1.jpg"></div><div style="clear:left"></div>El número 11 apunta a ...~la vesícula biliar~el apéndice~el páncreas~es ~');
quiz[r++] =('12~52~<div style="text-align:center"><img alt="image of the internal organs, superficial" src="pics/internal/Internal_Organs_1.jpg"></div><div style="clear:left"></div>¿A qué apunta el número 10?~el intestino delgado~el hígado~el intestino grueso~es ~');
quiz[r++] =('26~37~<div style="text-align:center"><img alt="image of the internal organs, deep" src="pics/internal/Internal_Organs_2.jpg"></div><div style="clear:left"></div>¿A qué apunta el número 12?~los pulmones~la tráquea~el corazón~es ~');
quiz[r++] =('22~93~<div style="text-align:center"><img alt="image of the internal organs, superficial" src="pics/internal/Internal_Organs_1.jpg"></div><div style="clear:left"></div>Los pulmones son el número ...~10~6~3~es el número ~');
quiz[r++] =('20~67~<div style="text-align:center"><img alt="image of the internal organs, deep" src="pics/internal/Internal_Organs_2.jpg"></div><div style="clear:left"></div>El número 13 apunta a ...~el bazo~el estómago~el hígado~es ~');
quiz[r++] =('25~52~<div style="text-align:center"><img alt="image of the internal organs, deep" src="pics/internal/Internal_Organs_2.jpg"></div><div style="clear:left"></div>¿A qué apunta el número 14?~los riñones~las glándulas suprarrenales~los uréteres~es ~');
quiz[r++] =('24~97~<div style="text-align:center"><img alt="image of the internal organs, superficial" src="pics/internal/Internal_Organs_1.jpg"></div><div style="clear:left"></div>Los bronquiolos son el número ...~4~2~11~es el número ~');
quiz[r++] =('17~98~<div style="text-align:center"><img alt="image of the internal organs, deep" src="pics/internal/Internal_Organs_2.jpg"></div><div style="clear:left"></div>El número 15 apunta a ...~el intestino grueso~la vesícula biliar~el páncreas~es ~');
quiz[r++] =('10~53~<div style="text-align:center"><img alt="image of the internal organs, deep" src="pics/internal/Internal_Organs_2.jpg"></div><div style="clear:left"></div>¿A qué apunta el número 16?~los riñones~los uréteres~las glándulas suprarrenales~es ~');
quiz[r++] =('13~82~<div style="text-align:center"><img alt="image of the internal organs, superficial" src="pics/internal/Internal_Organs_1.jpg"></div><div style="clear:left"></div>El estómago está indicado por el número ...~3~5~6~es el número ~');
quiz[r++] =('14~72~<div style="text-align:center"><img alt="image of the internal organs, deep" src="pics/internal/Internal_Organs_2.jpg"></div><div style="clear:left"></div>¿A qué apunta el número 18?~el intestino delgado~los riñones~la vejiga~es ~');

// ratings
var rating = new Array();
rating[0] = ('Bueno, la práctica hace la perfección!<br /><br /><a href="InternalIDQs2.html">¡Inténtalo de nuevo</a>!');
rating[1] = ('¡Ay!<br />Pero no te sientas demasiado desanimado; <a href="InternalIDQs2.html">repita el cuestionario nuevamente</a> y seguramente lo hará mucho mejor esta vez');
rating[2] = ('Ese fue un buen intento<br /><br /><a href="InternalIDQs2.html">Ahora repita el cuestionario nuevamente</a> y lo harás mucho mejor<br /><br /><a href="InternalIDQs3.html">O haga clic aquí para probar el cuestionario 3</a>');
rating[3] = ('Eso es un buen puntaje<br /><br />Ahora <a href="InternalIDQs2.html">inténtalo de nuevo</a>, y lo harás aún mejor<br /><br /><a href="InternalIDQs3.html">O haga clic aquí para probar el cuestionario 3</a>');
rating[4] = ('Ese es un gran puntaje<br /><br />Ahora <a href="InternalIDQs2.html">inténtalo de nuevo</a>, y obtendrás todos los correctos<br /><br /><a href="InternalIDQs3.html">O haga clic aquí para probar el cuestionario 3</a>');
rating[5] = ('¡Un puntaje perfecto!<br /><br />¿Puede hacer lo mismo con el <a href="InternalIDQs3.html">cuestionario 3</a>?');  