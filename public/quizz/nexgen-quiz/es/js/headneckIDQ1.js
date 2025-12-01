// Questions
var quiz = new Array(); 
var r = 0;
quiz[r++] =('19~39~El número 1 apunta a ...~el músculo platisma~la galea aponeurótica~el músculo esplenio capitis~es ~');
quiz[r++] =('21~28~El músculo trapecio es el número ...~13~7~2~es el número ~');
quiz[r++] =('26~73~El número 11 apunta a ...~el músculo orbicular de los ojos~el músculo orbicular de la boca~el músculo frontal~es ~');
quiz[r++] =('30~14~El número 8 apunta a ..~el músculo frontal~el músculo occipital~el músculo mentoniano~es ~');
quiz[r++] =('45~23~El músculo orbicular de los ojos es el número ...~9~11~2~es el número ~');
quiz[r++] =('18~12~El número 9 apunta a ...~el músculo orbicular de la boca~el músculo mentoniano~el músculo orbicular de los ojos~es ~');
quiz[r++] =('36~87~El músculo temporal es el número ...~2~8~12~es el número ~');
quiz[r++] =('27~53~El número 6 apunta a ...~el músculo trapecio~el músculo esternocleidomastoide~el músculo elevador de la escápula~es ~');
quiz[r++] =('36~53~El músculo orbicular de la boca es el número ...~9~11~2~es el número ~');
quiz[r++] =('22~62~El músculo esternocleidomastoide es el número ...~13~7~4~es el número ~');
quiz[r++] =('47~83~El músculo platisma es el número ...~7~1~13~es el número ~');
quiz[r++] =('30~64~El número 3 apunta a ...~el músculo occipital~el músculo frontal~el músculo elevador de la escápula~es ~');
quiz[r++] =('42~23~El número 10 apunta a ...~el músculo orbicular de la boca~la galea aponeurótica~el músculo masetero~es ~');
quiz[r++] =('12~67~El músculo esplenio capitis es el número ...~5~1~8~es el número ~');
quiz[r++] =('25~67~El número 12 apunta a ...~el músculo masetero~el músculo mentoniano~el músculo orbicular de los ojos~es ~');

// ratings
var rating = new Array();
rating[0] = ('Bueno, la práctica hace la perfección!<br /><br /><a href="headmusclesIDQ1.html">¡Inténtalo de nuevo</a>!');
rating[1] = ('¡Ay!<br />Pero no te sientas demasiado desanimado; <a href="headmusclesIDQ1.html">repita el cuestionario nuevamente</a> y seguramente lo hará mucho mejor esta vez');
rating[2] = ('Ese fue un buen intento<br /><br /><a href="headmusclesIDQ1.html">Ahora repita el cuestionario nuevamente</a> y lo harás mucho mejor<br /><br /><a href="headmusclesIDQ2.html">O haga clic aquí para probar el cuestionario 2</a>');
rating[3] = ('Eso es un buen puntaje<br /><br />Ahora <a href="headmusclesIDQ1.html">inténtalo de nuevo</a>, y lo harás aún mejor<br /><br /><a href="headmusclesIDQ2.html">O haga clic aquí para probar el cuestionario 2</a>');
rating[4] = ('Ese es un gran puntaje<br /><br />Ahora <a href="headmusclesIDQ1.html">inténtalo de nuevo</a>, y obtendrás todos los correctos<br /><br /><a href="headmusclesIDQ2.html">O haga clic aquí para probar el cuestionario 2</a>');
rating[5] = ('¡Un puntaje perfecto!<br /><br />¿Puede hacer lo mismo con el <a href="headmusclesIDQ2.html">cuestionario 2</a>?');  