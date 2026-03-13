$('.tour-left-slide').slick({
	dots: false,
	infinite: true,
	speed: 300,
	autoplay: true,
	fade: true,
	cssEase: 'linear'
});
$('.img-box').slick({
	dots: false,
	infinite: true,
	speed: 300,
	autoplay: true,
	cssEase: 'linear'
});
$('.moreless-button').click(function () {
	$(this).parent().find('.moretext').slideToggle('slow');
	if ($(this).text() == "Less") {
		$(this).text("Show More")
	} else {
		$(this).text("Less")
	}
});
$('.about-area-incredible').click(function () {
	$('.about-pera-graph').toggleClass('active');
});
$(".international-radio-box button").click(function () {
	$(".international-radio-box button").removeClass('is-active');
	$(this).toggleClass("is-active");
});
$(".about-area-incredible h3").click(function () {
	$(this).toggleClass("highlight");
});
$('.blog h3').click(function () {
	$('.blog-area').toggleClass('active');
});
$(".blog h3").click(function () {
	$(this).toggleClass("highlight");
});
$('.faq h3').click(function () {
	$('.accordion-container').toggleClass('active');
});
$(".faq h3").click(function () {
	$(this).toggleClass("highlight");
});
$('.why-chosse-main h3').click(function () {
	$('.box').toggleClass('active');
});
$(".why-chosse-main h3").click(function () {
	$(this).toggleClass("highlight");
});
$('.Popular_tmi h3').click(function () {
	$('.box-1').toggleClass('active');
});
$(".Popular_tmi h3").click(function () {
	$(this).toggleClass("highlight");
});
$('.footer-box h3').click(function () {
	$(this).closest('.footer-box').find('ul').toggleClass('active');
});
$(".footer-box h3").click(function () {
	$(this).toggleClass("highlight");
});
$('.india-holiday').slick({
	dots: false,
	infinite: false,
	speed: 300,
	slidesToShow: 3,
	slidesToScroll: 3,
	responsive: [{
		breakpoint: 1024,
		settings: {
			slidesToShow: 3,
			slidesToScroll: 3,
			infinite: true			
		}
	}, {
		breakpoint: 667,
		settings: {
			slidesToShow: 2,
			slidesToScroll: 2
		}
	}, {
		breakpoint: 480,
		settings: {
			slidesToShow: 2,
			slidesToScroll: 2
		}
	}]
});
$('.inner-right-slider').slick({
	dots: false,
	infinite: false,
	speed: 300,
	slidesToShow: 3,
	slidesToScroll: 3,
	responsive: [{
		breakpoint: 1300,
		settings: {
			slidesToShow: 3,
			slidesToScroll: 1,
			infinite: true
		}
	}, {
		breakpoint: 1281,
		settings: {
			slidesToShow: 2,
			slidesToScroll: 1,
		}
	}, {
		breakpoint: 1100,
		settings: {
			slidesToShow: 2,
			slidesToScroll: 1,
			infinite: true			
		}
	}, {
		breakpoint: 1024,
		settings: {
			slidesToShow: 1,
			slidesToScroll: 1,
			infinite: true
		}
	}, {
		breakpoint: 667,
		settings: {
			slidesToShow: 2,
			slidesToScroll: 1
		}
	}, {
		breakpoint: 480,
		settings: {
			slidesToShow: 1,
			slidesToScroll: 1
		}
	}]
});
$('.tranding-destination-slide').slick({
	dots: false,
	infinite: false,
	speed: 300,
	slidesToShow: 5,
	slidesToScroll: 5,
	responsive: [{
		breakpoint: 1024,
		settings: {
			slidesToShow: 3,
			slidesToScroll: 3,
			infinite: true			
		}
	}, {
		breakpoint: 667,
		settings: {
			slidesToShow: 2,
			slidesToScroll: 2
		}
	}, {
		breakpoint: 480,
		settings: {
			slidesToShow: 2,
			slidesToScroll: 2
		}
	}]
});
$('.popular-related-destinations-slide').slick({
	dots: false,
	infinite: false,
	speed: 300,
	slidesToShow: 5,
	slidesToScroll: 5,
	responsive: [{
		breakpoint: 1024,
		settings: {
			slidesToShow: 3,
			slidesToScroll: 3,
			infinite: true			
		}
	}, {
		breakpoint: 667,
		settings: {
			slidesToShow: 2,
			slidesToScroll: 2
		}
	}, {
		breakpoint: 480,
		settings: {
			slidesToShow: 2,
			slidesToScroll: 2
		}
	}]
});
$('.tranding-attraction-slide').slick({
	dots: false,
	infinite: false,
	speed: 300,
	slidesToShow: 3,
	slidesToScroll: 1,
	responsive: [{
		breakpoint: 1024,
		settings: {
			slidesToShow: 3,
			slidesToScroll: 3,
			infinite: true			
		}
	}, {
		breakpoint: 668,
		settings: {
			slidesToShow: 2,
			slidesToScroll: 2
		}
	}, {
		breakpoint: 480,
		settings: {
			slidesToShow: 2,
			slidesToScroll: 1
		}
	}]
});
$('.populer-tourest-slider').slick({
	dots: false,
	infinite: false,
	speed: 300,
	slidesToShow: 5,
	slidesToScroll: 5,
	responsive: [{
		breakpoint: 1024,
		settings: {
			slidesToShow: 3,
			slidesToScroll: 3,
			infinite: true			
		}
	}, {
		breakpoint: 667,
		settings: {
			slidesToShow: 2,
			slidesToScroll: 2
		}
	}, {
		breakpoint: 480,
		settings: {
			slidesToShow: 2,
			slidesToScroll: 2
		}
	}]
});
if ($('.explore-best-selling-slide').length > 0) {
	$('.explore-best-selling-slide').slick({
		dots: false,
		infinite: false,
		speed: 300,
		slidesToShow: 6,
		slidesToScroll: 6,
		responsive: [{
			breakpoint: 1024,
			settings: {
				slidesToShow: 3,
				slidesToScroll: 3,
				infinite: true				
			}
		}, {
			breakpoint: 667,
			settings: {
				slidesToShow: 2,
				slidesToScroll: 2
			}
		}, {
			breakpoint: 480,
			settings: {
				slidesToShow: 2,
				slidesToScroll: 2
			}
		}]
	});
}
if ($('.explore-best-selling-slide-another').length > 0) {
	$('.explore-best-selling-slide-another').slick({
		dots: false,
		infinite: false,
		speed: 300,
		slidesToShow: 6,
		slidesToScroll: 6,
		responsive: [{
			breakpoint: 1024,
			settings: {
				slidesToShow: 3,
				slidesToScroll: 3,
				infinite: true				
			}
		}, {
			breakpoint: 667,
			settings: {
				slidesToShow: 2,
				slidesToScroll: 2
			}
		}, {
			breakpoint: 480,
			settings: {
				slidesToShow: 2,
				slidesToScroll: 2
			}
		}]
	});
}

function openCity(cityName) {
	var i;
	var x = document.getElementsByClassName("explore-best-selling-row");
	for (i = 0; i < x.length; i++) {
		x[i].style.display = "none";
	}
	document.getElementById(cityName).style.display = "block";
	$('.explore-best-selling-slide').slick('refresh');
	$('.explore-best-selling-slide-another').slick('refresh');
}
$('.footer-box').click(function () {
	$(this).find('.drop').toggleClass('active');
});
$(".footer-box h3").click(function () {
	$(this).toggleClass("highlight");
});
$('.great-home-slide').slick({
	dots: false,
	infinite: true,
	speed: 500,
	fade: true,
	autoplay: true,
	cssEase: 'linear'
});
$('.place-visit-slider').slick({
	dots: false,
	infinite: false,
	speed: 300,
	slidesToShow: 3,
	slidesToScroll: 3,
	responsive: [{
		breakpoint: 1024,
		settings: {
			slidesToShow: 3,
			slidesToScroll: 3,
			infinite: true			
		}
	}, {
		breakpoint: 992,
		settings: {
			slidesToShow: 2,
			slidesToScroll: 2,
			infinite: true			
		}
	}, {
		breakpoint: 667,
		settings: {
			slidesToShow: 2,
			slidesToScroll: 2
		}
	}, {
		breakpoint: 480,
		settings: {
			slidesToShow: 1,
			slidesToScroll: 1
		}
	}]
});
$('.thing-to-do-slider').slick({
	dots: false,
	infinite: false,
	speed: 300,
	slidesToShow: 3,
	slidesToScroll: 3,
	responsive: [{
		breakpoint: 1024,
		settings: {
			slidesToShow: 3,
			slidesToScroll: 3,
			infinite: true			
		}
	}, {
		breakpoint: 992,
		settings: {
			slidesToShow: 2,
			slidesToScroll: 2,
			infinite: true			
		}
	}, {
		breakpoint: 667,
		settings: {
			slidesToShow: 2,
			slidesToScroll: 2
		}
	}, {
		breakpoint: 480,
		settings: {
			slidesToShow: 1,
			slidesToScroll: 1
		}
	}]
});
$(document).ready(function () {
	new Accordion('.accordion-container', {
		duration: 500,
		showItem: true
	});
	new Accordion('#accordion-show-first', {
		duration: 500,
		showItem: true
	});
	$(".u-vmenu").vmenuModule({
		Speed: 555,
		autostart: false,
		autohide: true
	});
	$('#onclic').click(function () {
		$('#u-vmenu').slideToggle("slow");
	});
});
$(window).scroll(function () {
	if ($(window).scrollTop() == 0) {
		$(".sticky-box").hover(function () {
			$(this).removeClass("fixed");
		});
		$('.sticky-box').removeClass("fixed");
	} else {
		$(".sticky-box").hover(function () {
			$(this).removeClass("fixed");
		}, function () {
			$(this).addClass("fixed");
		});
		$('.sticky-box').addClass("fixed");
	}
	$(".overlay-box").css("opacity", 0.2 + $(window).scrollTop() / 966);
});
$(function () {
	$(".accordion-container-2 .ac").slice(0, 7).addClass('display');
	$("#seeMore").on('click', function (e) {
		e.preventDefault();
		$(".accordion-container-2 .ac:hidden").slice(0, 7).addClass('display');
		if ($(".accordion-container-2 .ac:hidden").length == 0) {
			$("#load").fadeOut('slow');
			$("#seeMore").remove();
		}
	});
});
$(document).ready(function () {
	$(".accordion-thumb h4").click(function () {
		$(this).closest('.itinerary-cont-box').find('.accordion-panel').toggle();
	});
});
$(document).ready(function () {
	$(document).on("scroll", onScroll);
	$('a[href^="#"]').on('click', function (e) {
		e.preventDefault();
		$(document).off("scroll");
		$('a').each(function () {
			$(this).removeClass('active');
		})
		$(this).addClass('active');
		var target = this.hash,
			menu = target;
		$target = $(target);
		$('html, body').stop().animate({
			'scrollTop': $target.offset().top + 2
		}, 500, 'swing', function () {
			window.location.hash = target;
			$(document).on("scroll", onScroll);
		});
	});
});

function onScroll(event) {
	var scrollPos = $(document).scrollTop();
	$('.scroll-list a').each(function () {
		var currLink = $(this);
		var refElement = $(currLink.attr("href"));
		if (refElement.position().top <= scrollPos && refElement.position().top + refElement.height() > scrollPos) {
			$('.scroll-list li a').removeClass("active");
			currLink.addClass("active");
		} else {
			currLink.removeClass("active");
		}
	});
}
$(document).ready(function () {
	$('.nav-toggle').click(function () {
		var collapse_content_selector = $(this).attr('href');
		var toggle_switch = $(this);
		$(collapse_content_selector).slideToggle(function () {
			if ($(this).css('display') == 'none') {
				toggle_switch.html('Show More');
			} else {
				toggle_switch.html('Less');
			}
		});
	});
});
$(document).ready(function () {
	$('.toggle-active').click(function () {
		var collapse_content_selector1 = $(this).attr('href');
		var toggle_switch1 = $(this);
		$(collapse_content_selector1).slideToggle(function () {
			if ($(this).css('display') == 'none') {
				toggle_switch1.html('Read More');
			} else {
				toggle_switch1.html('Less');
			}
		});
	});
});
if($(window).width()<=480){
       new Accordion('.accordion-container-one');

     }