// Questions
var quiz = new Array(); 
var r = 0;
quiz[r++] =('25~33~What does the suffix \'-logist\' (as in oncologist) mean?~someone who studies a certain field~act of cutting, incision~a field in medicine~\'-logist\' means ~');
quiz[r++] =('22~92~Which of the following prefixes means \'away\'?~ad- or \'ad, (as in adduction)~an- (as in analgesia)~ab- (as in abduction)~it\'s ~');
quiz[r++] =('25~84~The suffix \'-tomy\' (as in gastrotomy) means ...~someone who studies a certain field~act of cutting, incision~a field in medicine~\'-tomy\' means ~');
quiz[r++] =('16~42~The prefix for \'through\', \'during\', or \'across\' is ...~dia- (as in dialysis)~inter- (as in interarticular ligament)~para-~it\'s ~');
quiz[r++] =('26~17~What does the prefix \'macro-\' (as in macrophage) mean?~small/smallness, millionth~thousandth~large, long~\'macro-\' means ~');
quiz[r++] =('46~63~Which of the following prefixes means \'dead\'?~pneumo- (as in pneumonia)~necro- (as in necrosis)~neuro-	(as in neurotransmitter)~it\'s ~');
quiz[r++] =('24~14~The prefix \'para-\' means ...~alongside of, abnormal~through, during, across~between, among~\'para-\' means ~');
quiz[r++] =('47~58~Which of the following prefixes means \'small\' or \'millionth\'?~milli- (as in milliliter)~macro- (as in macrophage)~micro- (as in microscope)~it\'s ~');
quiz[r++] =('21~73~What does the prefix \'neuro-\'	(as in neurotransmitter) mean?~dead, corpse~of or pertaining to nerves and the nervous system~of or pertaining to the lungs~\'neuro-\' means ~');
quiz[r++] =('20~73~The suffix for \'a field in medicine\' is ...~-iatry (as in podiatry)~-logist (as in oncologist)~-tomy (as in gastrotomy)~it\'s ~');
quiz[r++] =('10~12~The prefix \'pneumo-\' (as in pneumonia) means ...~dead, corpse~of or pertaining to nerves and the nervous system~of or pertaining to the lungs~\'pneumo-\' means ~');
quiz[r++] =('41~33~Which of the following prefixes means \'thousandth\'?~micro- (as in microscope)~milli- (as in milliliter)~macro- (as in macrophage)~it\'s ~');
quiz[r++] =('20~22~What does the prefix \'ad-\' (as in adduction) mean?~at, increase, on, toward~not, without~away~\'ad-\' means ~');
quiz[r++] =('31~68~The prefix \'an-\' (as in analgesia) means ...~at, increase, on, toward~not, without~away~\'an-\' means ~');
quiz[r++] =('32~88~The prefix for \'between\' or \'among\' is ...~para-~dia- (as in dialysis)~inter- (as in interarticular ligament)~it\'s ~');

// rating
var rating = new Array();
rating[0] = ('Well, at least you can only get better!<br /><br /><a href="roots1.html">Try again</a>!');
rating[1] = ('Ouch!<br />But don\'t feel too disheartened; <a href="roots1.html">go through the quiz again</a> and you\'re bound to do much better this time');
rating[2] = ('That was a good try<br /><br /><a href="roots1.html">Now go through the quiz again</a> and you\'ll do much better<br /><br /><a href="roots2.html">Or click here to try Quiz 2</a>');
rating[3] = ('That\'s a good score<br /><br />Now <a href="roots1.html">try it again</a>, and you\'ll do even better<br /><br /><a href="roots2.html">Or click here to try Quiz 2</a>');
rating[4] = ('That\'s a great score<br /><br />Now <a href="roots1.html">try it again</a>, and you\'ll get them all right<br /><br /><a href="roots2.html">Or click here to try Quiz 2</a>');
rating[5] = ('A perfect score!<br /><br />Can you do the same with <a href="roots2.html">Quiz 2</a>?');
