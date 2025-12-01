// Reset
var questNum = 0;
var cor = 0;
var rat = 0;
// Read and interpret data from url
var reading = window.location.search.substring(1);
var counts = reading.split('&');
if (counts[0] != 0) {
	var first = counts[0].indexOf('=');
	var second = counts[1].indexOf('=');
	questNum = counts[0].substring(first + 1);
	cor = counts[1].substring(second + 1);
}
// Set score rating for end of quiz
	if (cor == 0) {rat = rating[0].substring(0);}
	if (cor > 0 ) {rat = rating[1].substring(0);}
	if (cor > 5 ) {rat = rating[2].substring(0);}
	if (cor > 9 ) {rat = rating[3].substring(0);}
	if (cor > 12 ) {rat = rating[4].substring(0);}
	if (cor == 15) {rat = rating[5].substring(0);}
// Write quiz
var questTell = questNum;
questTell++;
var qsl = quiz.length;
if (questNum < quiz.length) {
	var qPart = quiz[questNum].split('~');
	$('#question').html('Question ' + questTell + ' : ' + qPart[2]);
	$('#firstChoice').html(qPart[3]);
	$('#secondChoice').html(qPart[4]);
	$('#thirdChoice').html(qPart[5]);
} else {
	$('#quizIn').css({"max-width": "400px", "text-align": "center","margin-top": "15%"});
	$('#quizIn').html('<p><strong>Well done, you\'ve finished the quiz!</strong><br /><br />You scored<strong> ' + cor + ' out of ' + qsl + ' :</strong><br /> ' + rat + '</p>');
	$("#quizRes").css({"display": "block", "max-width": "400px"});
	$('#C-4').css({"display": "none"});
	$('#C-5').css({"display": "none"});

}
// Check answer	
function checkAnswer() {
	var b = qPart[1];
	var g = qPart[0];
	var x = (b % 5) + 2;
var choice = $('input[name=answer]:checked').val();	
var a = choice;
	if (a == undefined) {
		alert('Oops! You need to select an answer before going to the next question. If you\'re not sure then just take a guess, and we\'ll tell you the right answer if you get it wrong.');
		return;
	}
		questNum++;
		a--;	
	var b = (g % x);
	if (a == b) {
			cor++;
			nextQuestion();
	} else {
		$("#quizIn").css({"display": "none"});
		$("#test").css({"display": "block"});	
		$('#correctanswer').html('Question ' + questTell + ' : ' + qPart[2] + '<br /><br /><br /> - No, ' + qPart[6] + qPart[b + 3] + '.');		
	}
	
}
// Reload page
	function nextQuestion() {
		var thispage = self.location.href;
	var current = self.location.href.lastIndexOf('?');
	if (current != -1) {
		thispage = self.location.href.substr(0, current);}
	top.location = thispage + '?questNum=' + questNum + '&cor=' + cor;
	return;
}







