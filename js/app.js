// OM Diversos SV — aplicación AngularJS
// Maneja: lista de servicios, formulario de contacto, año del footer
// y la aparición suave de los elementos con la clase "reveal".

(function () {
  "use strict";

  angular
    .module("omApp", [])
    .controller("MainController", MainController)
    .directive("reveal", revealDirective);

  /* ---------- Controlador principal ---------- */

  MainController.$inject = ["$http"];

  function MainController($http) {
    var vm = this;

    vm.year = new Date().getFullYear();

    vm.services = [
      {
        title: "Construcción",
        text: "Desde la planificación inicial hasta la entrega final, gestionamos todo el proceso de construcción con atención al detalle.",
      },
      {
        title: "Electricidad",
        text: "Diseño, instalación y mantenimiento de sistemas eléctricos seguros y eficientes.",
      },
      {
        title: "Mecánica",
        text: "Soluciones y mantenimiento para sistemas de HVAC.",
      },
      {
        title: "Logística",
        text: "Nos encargamos de importar equipo especializado desde el extranjero para satisfacer las necesidades únicas de cada proyecto.",
      },
    ];

    // Para recibir los mensajes por correo, coloca aquí la URL de Formspree
    // (https://formspree.io), por ejemplo: "https://formspree.io/f/xxxx"
    vm.endpoint = "";

    vm.form = {};
    vm.sending = false;
    vm.status = "";

    // ¿Mostrar el error de un campo? Solo después de tocarlo o de intentar enviar
    vm.showError = function (form, field) {
      return field && field.$invalid && (field.$touched || form.$submitted);
    };

    vm.send = function (form) {
      vm.status = "";
      if (form.$invalid) return;

      if (!vm.endpoint) {
        console.warn("Formulario: falta configurar vm.endpoint en js/app.js.");
        vm.status = "El formulario aún no está conectado a un correo. Pronto estará disponible.";
        return;
      }

      vm.sending = true;
      $http
        .post(vm.endpoint, vm.form, { headers: { Accept: "application/json" } })
        .then(function () {
          vm.status = "Gracias por escribirnos. Te contactaremos pronto.";
          vm.form = {};
          form.$setPristine();
          form.$setUntouched();
        })
        .catch(function () {
          vm.status = "No pudimos enviar tu mensaje. Inténtalo de nuevo en unos minutos.";
        })
        .finally(function () {
          vm.sending = false;
        });
    };
  }

  /* ---------- Directiva: aparición suave al hacer scroll ---------- */
  // Se aplica a todo elemento con class="reveal", incluidos los que crea ng-repeat.

  var revealObserver =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (!entry.isIntersecting) return;
              var el = entry.target;

              // Pequeño escalonado entre elementos hermanos
              var siblings = Array.prototype.filter.call(el.parentElement.children, function (c) {
                return c.classList.contains("reveal");
              });
              el.style.transitionDelay = siblings.indexOf(el) * 90 + "ms";
              el.classList.add("is-visible");
              revealObserver.unobserve(el);

              // Quita el retraso al terminar para que los hover respondan al instante
              el.addEventListener("transitionend", function () {
                el.style.transitionDelay = "";
              }, { once: true });
            });
          },
          { threshold: 0.15 }
        )
      : null;

  function revealDirective() {
    return {
      restrict: "C",
      link: function (scope, element) {
        var el = element[0];
        if (!revealObserver) {
          el.classList.add("is-visible");
          return;
        }
        revealObserver.observe(el);
        scope.$on("$destroy", function () {
          revealObserver.unobserve(el);
        });
      },
    };
  }
})();
