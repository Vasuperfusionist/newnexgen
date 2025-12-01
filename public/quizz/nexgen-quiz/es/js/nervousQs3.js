// Questions
var quiz = new Array(); 
var r = 0;
quiz[r++] =('25~62~<div style="text-align:center"><img alt="Vista del sistema nervioso, parte inferior del cuerpo" src="pics/internal/Nervous_system_diagram_bot.jpg"></div><div style="clear:left"></div>El número 19 apunta a ...~el nervio peroneo profundo~el nervio femoral~el nervio safeno~es ~');
quiz[r++] =('16~68~<div style="text-align:center"><img alt="Vista del sistema nervioso, parte inferior del cuerpo" src="pics/internal/Nervous_system_diagram_bot.jpg"></div><div style="clear:left"></div>El número 16 apunta a ...~el nervio safeno~el nervio peroneo superficial~las ramas musculares del nervio femoral~es ~');
quiz[r++] =('54~39~<div style="text-align:center"><img alt="Vista del sistema nervioso, parte inferior del cuerpo" src="pics/internal/Nervous_system_diagram_bot.jpg"></div><div style="clear:left"></div>El nervio tibial es el número ...~24~21~16~es el número ~');
quiz[r++] =('22~27~<div style="text-align:center"><img alt="Vista del sistema nervioso, parte inferior del cuerpo" src="pics/internal/Nervous_system_diagram_bot.jpg"></div><div style="clear:left"></div>El número 18 apunta a ...~el plexo lumbar~el plexo braquial~el plexo sacro~es ~');
quiz[r++] =('28~27~<div style="text-align:center"><img alt="Vista del sistema nervioso, parte inferior del cuerpo" src="pics/internal/Nervous_system_diagram_bot.jpg"></div><div style="clear:left"></div>El nervio ciático es el número ...~21~10~23~es el número ~');
quiz[r++] =('40~13~<div style="text-align:center"><img alt="Vista del sistema nervioso, parte inferior del cuerpo" src="pics/internal/Nervous_system_diagram_bot.jpg"></div><div style="clear:left"></div>El número 17 apunta a ...~el plexo lumbar~el plexo braquial~el plexo sacro~es ~');
quiz[r++] =('43~69~<div style="text-align:center"><img alt="Vista del sistema nervioso, parte inferior del cuerpo" src="pics/internal/Nervous_system_diagram_bot.jpg"></div><div style="clear:left"></div>El nervio pudendo es el número ...~22~20~10~es el número ~');
quiz[r++] =('38~97~<div style="text-align:center"><img alt="Vista del sistema nervioso, parte inferior del cuerpo" src="pics/internal/Nervous_system_diagram_bot.jpg"></div><div style="clear:left"></div>El número 21 apunta a ...~el nervio subcostal~el nervio safeno~el nervio ciático~es ~');
quiz[r++] =('25~28~<div style="text-align:center"><img alt="Vista del sistema nervioso, parte inferior del cuerpo" src="pics/internal/Nervous_system_diagram_bot.jpg"></div><div style="clear:left"></div>El plexo sacro es el número ...~18~17~14~es el número ~');
quiz[r++] =('20~24~<div style="text-align:center"><img alt="Vista del sistema nervioso, parte inferior del cuerpo" src="pics/internal/Nervous_system_diagram_bot.jpg"></div><div style="clear:left"></div>El nervio safeno es el número ...~24~22~23~es el número ~');
quiz[r++] =('12~68~<div style="text-align:center"><img alt="Vista del sistema nervioso, parte inferior del cuerpo" src="pics/internal/Nervous_system_diagram_bot.jpg"></div><div style="clear:left"></div>El nervio femoral es el número ...~23~15~19~es el número ~');
quiz[r++] =('32~97~<div style="text-align:center"><img alt="Vista del sistema nervioso, parte inferior del cuerpo" src="pics/internal/Nervous_system_diagram_bot.jpg"></div><div style="clear:left"></div>El número 20 apunta a ...~el nervio pudendo~las ramas musculares del nervio femoral~el nervio subcostal~es ~');
quiz[r++] =('36~88~<div style="text-align:center"><img alt="Vista del sistema nervioso, parte inferior del cuerpo" src="pics/internal/Nervous_system_diagram_bot.jpg"></div><div style="clear:left"></div>El plexo lumbar es el número ...~18~17~20~es el número ~');
quiz[r++] =('26~63~<div style="text-align:center"><img alt="Vista del sistema nervioso, parte inferior del cuerpo" src="pics/internal/Nervous_system_diagram_bot.jpg"></div><div style="clear:left"></div>El número 22 apunta a ...~el nervio musculocutáneo~las ramas musculares del nervio femoral~el nervio genitofemoral~es ~');
quiz[r++] =('32~24~<div style="text-align:center"><img alt="Vista del sistema nervioso, parte inferior del cuerpo" src="pics/internal/Nervous_system_diagram_bot.jpg"></div><div style="clear:left"></div>El nervio peroneo superficial es el número ...~22~23~16~es el número ~');

// ratings
var rating = new Array();
rating[0] = ('Bueno, la práctica hace la perfección!<br /><br /><a href="nervoussysQs3.html">¡Inténtalo de nuevo</a>!');
rating[1] = ('¡Ay!<br />Pero no te sientas demasiado desanimado; <a href="nervoussysQs3.html">repita el cuestionario nuevamente</a> y seguramente lo hará mucho mejor esta vez');
rating[2] = ('Ese fue un buen intento<br /><br /><a href="nervoussysQs3.html">Ahora repita el cuestionario nuevamente</a> y lo harás mucho mejor');
rating[3] = ('Eso es un buen puntaje<br /><br />Ahora <a href="nervoussysQs3.html">inténtalo de nuevo</a>, y lo harás aún mejor');
rating[4] = ('Ese es un gran puntaje<br /><br />Ahora <a href="nervoussysQs3.html">inténtalo de nuevo</a>, y obtendrás todos los correctos');
rating[5] = ('¡Un puntaje perfecto!<br /><br />¿Puede hacer lo mismo con <a href="nervousmain.html">otra prueba</a>?');