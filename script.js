$(document).ready(function () {
  // Función para alternar la clase open
  function toggleOpen(className) {
    $(".container").toggleClass("open");
  }

  var rainInterval;
  var openTimeout;

  function startHeartRain() {
    // Inyectar estilos para la lluvia si no existen
    if ($('#rain-styles').length === 0) {
      $('head').append(`
        <style id="rain-styles">
          .falling-heart {
            position: fixed;
            top: -10vh;
            z-index: 0;
            color: red;
            font-size: 24px;
            animation: fall linear forwards;
            pointer-events: none;
          }
          @keyframes fall {
            to { transform: translateY(110vh) rotate(360deg); }
          }
        </style>
      `);
    }
    $('body').css('background-color', '#ffb6c1');
    $('.overlay').css('background', 'transparent');
    
    rainInterval = setInterval(function() {
      var $heart = $('<div class="falling-heart">❤️</div>');
      var left = Math.random() * 100;
      var duration = Math.random() * 2 + 3;
      $heart.css({ left: left + 'vw', animationDuration: duration + 's' });
      $('body').append($heart);
      setTimeout(function() { $heart.remove(); }, duration * 1000);
    }, 300);
  }

  function stopHeartRain() {
    clearInterval(rainInterval);
    $('.falling-heart').remove();
    $('body').css('background-color', '');
    $('.overlay').css('background', '');
  }

  // Asignar el evento de clic a los elementos con las clases title y close
  $(".title, .close").on("click", function () {
    // Obtener el nombre de la clase del elemento clicado
    var className = $(this).attr("class");
    // Llamar a la función toggleOpen con el nombre de la clase
    toggleOpen(className);
    
    if ($(this).hasClass('title')) {
      openTimeout = setTimeout(function() {
        $('.icon').fadeOut();
        startHeartRain();
      }, 1000);
    } else if ($(this).hasClass('close')) {
      clearTimeout(openTimeout);
      $('.icon').fadeIn();
      stopHeartRain();
    }
  });

  // Reproducción automática en background con fallback a interacción del usuario.
  var audioEl = document.getElementById('bg-audio');
  if (audioEl) {
    // Asegurar que el audio se repita (atributo loop en HTML debe bastar)
    audioEl.loop = true;

    var playAttempt = function() {
      var p = audioEl.play();
      if (p !== undefined) {
        p.then(function(){
          // reproducción iniciada
        }).catch(function(){
          // Autoplay con sonido bloqueado: esperar a interacción del usuario
          var userPlay = function() {
            audioEl.play().catch(function(){});
          };
          document.addEventListener('click', userPlay, {once: true});
          document.addEventListener('touchstart', userPlay, {once: true});
        });
      }
    };

    // Intento inicial al cargar la página
    playAttempt();

    // En caso de que el audio termine inesperadamente, volver a reproducir
    audioEl.addEventListener('ended', function() {
      audioEl.currentTime = 0;
      audioEl.play().catch(function(){});
    });
  }
});
