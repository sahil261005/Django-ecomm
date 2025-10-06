// some scripts

// jquery ready start
$(document).ready(function () {
  // jQuery code

  /* ///////////////////////////////////////

    THESE FOLLOWING SCRIPTS ONLY FOR BASIC USAGE, 
    For sliders, interactions and other

    */ ///////////////////////////////////////

  //////////////////////// Prevent closing from click inside dropdown
  $(document).on("click", ".dropdown-menu", function (e) {
    e.stopPropagation();
  });

  //////////////////////// Bootstrap tooltip
  if ($('[data-toggle="tooltip"]').length > 0) {
    // check if element exists
    $('[data-toggle="tooltip"]').tooltip();
  } // end if

  //////////////////////// Input spinner
  $(document).on("click", "#button-plus", function (e) {
    e.preventDefault();
    var input = $(this).closest(".input-spinner").find('input[type="text"]');
    var currentVal = parseInt(input.val());
    if (!isNaN(currentVal)) {
      input.val(currentVal + 1);
    } else {
      input.val(1);
    }
  });

  $(document).on("click", "#button-minus", function (e) {
    e.preventDefault();
    var input = $(this).closest(".input-spinner").find('input[type="text"]');
    var currentVal = parseInt(input.val());
    if (!isNaN(currentVal) && currentVal > 1) {
      input.val(currentVal - 1);
    } else {
      input.val(1);
    }
  });

  //////////////////////// Image gallery
  $(document).on("click", ".item-thumb", function (e) {
    e.preventDefault();
    var imgSrc = $(this).find("img").attr("src");
    $(".img-big-wrap img").attr("src", imgSrc);
    $(".item-thumb").removeClass("active");
    $(this).addClass("active");
  });

  //////////////////////// Smooth scrolling
  $(document).on("click", 'a[href^="#"]', function (event) {
    event.preventDefault();
    $("html, body").animate(
      {
        scrollTop: $($.attr(this, "href")).offset().top,
      },
      500
    );
  });

  //////////////////////// Back to top button
  var backToTop =
    '<div id="back-to-top"><i class="fa fa-chevron-up"></i></div>';
  $("body").append(backToTop);

  $(window).scroll(function () {
    if ($(window).scrollTop() > 300) {
      $("#back-to-top").fadeIn();
    } else {
      $("#back-to-top").fadeOut();
    }
  });

  $("#back-to-top").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 500);
  });

  //////////////////////// Search functionality
  $(".search .btn").click(function () {
    var searchTerm = $(".search input").val();
    if (searchTerm.length > 0) {
      // Add your search logic here
      console.log("Searching for: " + searchTerm);
    }
  });

  //////////////////////// Add to cart animation
  $(document).on("click", '.btn:contains("Add to cart")', function () {
    var btn = $(this);
    var originalText = btn.html();
    btn.html('<i class="fa fa-spinner fa-spin"></i> Adding...');
    btn.prop("disabled", true);

    setTimeout(function () {
      btn.html('<i class="fa fa-check"></i> Added!');
      setTimeout(function () {
        btn.html(originalText);
        btn.prop("disabled", false);
      }, 1000);
    }, 1000);
  });

  //////////////////////// Mobile menu toggle
  $(".navbar-toggler").click(function () {
    $(".navbar-collapse").slideToggle();
  });
});
// jquery end

// Additional utility functions
function formatPrice(price) {
  return "$" + price.toFixed(2);
}

function updateCartCount(count) {
  $(".notify").text(count);
}

function showAlert(message, type = "info") {
  var alertClass = "alert-" + type;
  var alert =
    '<div class="alert ' +
    alertClass +
    ' alert-dismissible fade show" role="alert">' +
    message +
    '<button type="button" class="close" data-dismiss="alert">' +
    "<span>&times;</span>" +
    "</button>" +
    "</div>";

  if ($(".alert-container").length) {
    $(".alert-container").prepend(alert);
  } else {
    $("body").prepend(
      '<div class="container alert-container">' + alert + "</div>"
    );
  }

  setTimeout(function () {
    $(".alert").alert("close");
  }, 5000);
}

// Load more products functionality
function loadMoreProducts() {
  // Add your load more logic here
  console.log("Loading more products...");
}

// Product filter functionality
function filterProducts(category) {
  // Add your filter logic here
  console.log("Filtering by category: " + category);
}
