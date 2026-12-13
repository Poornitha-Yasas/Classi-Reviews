$(function () {
  var $nav = $("#navmenu");
  var $navCollapse = $("#navbarSupportedContent");
  var $toggleIcon = $("#nav-toggle-icon");
  var $home = $("#home");
  var $projectScope = $("#project-scope");
  var $spotlight = $(".spotlight-image");
  var $topMenu = $("#navmenu-links");
  var $menuItems = $topMenu.find("a");

  // Measure base collapsed navbar height for accurate hero offset
  function getBaseNavHeight() {
    if ($navCollapse.hasClass("show")) {
      return 70;
    }
    return $nav.outerHeight() || 70;
  }

  function updateHeroOffset() {
    var homeHeight = $home.outerHeight() || window.innerHeight;
    var navHeight = getBaseNavHeight();
    var offset = Math.max(0, homeHeight - navHeight);
    $projectScope.css("margin-top", offset + "px");
  }

  function handleNavOnScroll() {
    if (window.matchMedia("(max-width: 992px)").matches) {
      $nav.addClass("nav-bg-light");
      return;
    }

    var scrollTop = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    if (scrollTop > 40) {
      $nav.addClass("nav-bg-light");
    } else {
      $nav.removeClass("nav-bg-light");
    }
  }

  function checkAndChangeNav() {
    if (window.matchMedia("(max-width: 992px)").matches) {
      $nav.addClass("nav-bg-light");
      $("#literature .project-scope-left").addClass("order-last");
    } else {
      $("#literature .project-scope-left").removeClass("order-last");
      handleNavOnScroll();
    }
    updateHeroOffset();
  }

  // Keep mobile toggle icon synced with Bootstrap collapse state
  $navCollapse.on("show.bs.collapse", function () {
    $toggleIcon.removeClass("fa-ellipsis-v").addClass("fa-times");
  });

  $navCollapse.on("hide.bs.collapse", function () {
    $toggleIcon.removeClass("fa-times").addClass("fa-ellipsis-v");
  });

  // Auto-close mobile nav when a destination link is clicked
  $topMenu.find("a.nav-link:not(.dropdown-toggle), a.dropdown-item").on("click", function () {
    if ($navCollapse.hasClass("show")) {
      $navCollapse.collapse("hide");
    }
  });

  // Collect valid scrollspy section targets
  var scrollItems = [];
  $menuItems.each(function () {
    var href = $(this).attr("href");
    if (href && href.length > 1 && href.charAt(0) === "#") {
      var $target = $(href);
      if ($target.length) {
        scrollItems.push($target);
      }
    }
  });

  function updateActiveNav() {
    var scrollTop = $(window).scrollTop();
    var topMenuHeight = getBaseNavHeight() + 30;
    var fromTop = scrollTop + topMenuHeight;
    var currentId = "home";

    // Highlight Contact Us when scrolled near the very bottom of the page
    var atBottom = window.innerHeight + scrollTop >= document.documentElement.scrollHeight - 24;
    if (atBottom && $("#contact").length) {
      currentId = "contact";
    } else {
      for (var i = 0; i < scrollItems.length; i++) {
        if (scrollItems[i].offset().top <= fromTop) {
          currentId = scrollItems[i].attr("id");
        }
      }
    }

    $topMenu.find(".nav-item").removeClass("active");
    $topMenu.find(".dropdown-item").removeClass("active");

    if (currentId) {
      var $activeLink = $menuItems.filter('[href="#' + currentId + '"]');
      if ($activeLink.length) {
        if ($activeLink.hasClass("dropdown-item")) {
          $activeLink.addClass("active");
          $activeLink.closest(".nav-item.dropdown").addClass("active");
        } else {
          $activeLink.closest(".nav-item").addClass("active");
        }
      }
    }
  }

  // Hero Image Spotlight
  $(document).on("mousemove", function (e) {
    var homeHeight = $home.outerHeight() || window.innerHeight;
    if (e.pageY <= homeHeight) {
      $spotlight.css("clip-path", "circle(20% at " + e.pageX + "px " + e.pageY + "px)");
    }
  });

  // Contact Form Validation & Submission
  var $contactForm = $("#contact-form");
  var $formStatus = $("#contact-form-status");

  $contactForm.on("submit", function (e) {
    e.preventDefault();

    var name = $.trim($("#name").val());
    var email = $.trim($("#email").val());
    var message = $.trim($("#message").val());
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name) {
      $formStatus.html('<div class="alert alert-danger mb-0">Please enter your name.</div>');
      $("#name").focus();
      return;
    }

    if (!email || !emailPattern.test(email)) {
      $formStatus.html('<div class="alert alert-danger mb-0">Please enter a valid email address.</div>');
      $("#email").focus();
      return;
    }

    if (!message) {
      $formStatus.html('<div class="alert alert-danger mb-0">Please enter a message or query.</div>');
      $("#message").focus();
      return;
    }

    var recipient = "poornithayasasx0@gmail.com";
    var subject = encodeURIComponent("ClassiReview Inquiry from " + name);
    var body = encodeURIComponent(
      "Name: " + name + "\nEmail: " + email + "\n\nMessage:\n" + message
    );
    var mailtoUrl = "mailto:" + recipient + "?subject=" + subject + "&body=" + body;

    $formStatus.html(
      '<div class="alert alert-success mb-0">' +
        'Thanks, <strong>' + $("<div>").text(name).html() + '</strong>! Your message is ready to send. ' +
        '<a href="' + mailtoUrl + '" class="alert-link">Click here if your email app did not open automatically</a>.' +
      '</div>'
    );

    window.location.href = mailtoUrl;
    $contactForm[0].reset();
  });

  // Initialize and bind listeners
  checkAndChangeNav();
  updateActiveNav();

  $(window).on("resize", function () {
    checkAndChangeNav();
    updateActiveNav();
  });

  $(window).on("scroll", function () {
    handleNavOnScroll();
    updateActiveNav();
  });

  $(window).on("load", function () {
    updateHeroOffset();
    updateActiveNav();
  });
});
