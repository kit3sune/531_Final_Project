//sources: https://stackoverflow.com/questions/30824766/simple-onclick-every-other-click-javascript-html
//source: https://stackoverflow.com/questions/49349095/html-audio-play-pause-using-a-single-button

var snowButton = document.getElementById('alb1');
var snowAudio = document.getElementById('snowhalation');

snowButton.addEventListener('click', function () {
  if (snowAudio.paused) {
    snowAudio.play();
  } else {
    snowAudio.pause();
  }
});

var dashButton = document.getElementById('alb2');
var dashAudio = document.getElementById('startdash');

dashButton.addEventListener('click', function () {
  if (dashAudio.paused) {
    dashAudio.play();
  } else {
    dashAudio.pause();
  }
});

var jumpButton = document.getElementById('alb3');
var jumpAudio = document.getElementById('jump');

jumpButton.addEventListener('click', function () {
  if (jumpAudio.paused) {
    jumpAudio.play();
  } else {
    jumpAudio.pause();
  }
});

var bokuraButton = document.getElementById('alb4');
var bokuraAudio = document.getElementById('bokura');

bokuraButton.addEventListener('click', function () {
  if (bokuraAudio.paused) {
    bokuraAudio.play();
  } else {
    bokuraAudio.pause();
  }
});

var nobrandButton = document.getElementById('alb5');
var nobrandAudio = document.getElementById('nobrand');

nobrandButton.addEventListener('click', function () {
  if (nobrandAudio.paused) {
    nobrandAudio.play();
  } else {
    nobrandAudio.pause();
  }
});
