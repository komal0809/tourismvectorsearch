	
	
		$.ajaxSetup( { async: true } );		
		
		$(document).ready(function ($) {
			
			if (typeof page != 'undefined' && page == "Home") {
				if ($(window).width() > 768) {
					$(".logo_img").attr('src','/images/trawell_2020_sm_wp.png');
					$(".carHead > video").removeClass("hidden");
					
				} else {
					$(".logo_img").attr('src','/images/trawell_new_social_circle_sm_wp.png');
					$(".carHead > img").removeClass("hidden");
				}
				$(".lnkRequestQuote.menuBarLink").css("color","color: #FFF !important");				
			} else {
				if ($(window).width() > 768) {
					$(".logo_img").attr('src','/images/tw_logo3.png');
				}
				$(".lnkRequestQuote.menuBarLink").css("color","color: #0A7285 !important");				
			}
			

			
			if ($(window).width() > 767) {
				//$(".navbar-collapse.collapse").addClass("in");
			}
			
			if ($(window).width() < 768) {
				$(".container .clearfix .lnkViewDetails").text("View");
			}			
			


			$('ul.dropdown-menu [data-toggle=dropdown]').on('click', function(event) {
				// Avoid following the href location when clicking
				event.preventDefault();
				// Avoid having the menu to close when clicking
				event.stopPropagation();
				// If a menu is already open we close it

				// opening the one you clicked on

				if ($(this).parent().hasClass('open')) {
					$('ul.dropdown-menu [data-toggle=dropdown]').parent().removeClass('open');
				} else {
					$('ul.dropdown-menu [data-toggle=dropdown]').parent().removeClass('open');
					$(this).parent().addClass('open');
				}


				var menu = $(this).parent().find("ul");
				var menupos = menu.offset();

				if ((menupos.left + menu.width()) + 30 > $(window).width()) {
					var newpos = - menu.width();
				} else {
					var newpos = $(this).parent().width();
				}
				menu.css({ left:newpos });

			});

			$(".searchIcon").on("click",function(e){
				if ($('.searchInputHeader').is(':visible')) {
					$('.searchInputHeader').css('display','none');
				}
				else {
					$('.searchInputHeader').css('display','block');
					$('.searchInputHeader').css('position','absolute');
					$('.searchInputHeader').css('top','40px');
					$('.searchInputHeader').css('right','0');
					$('.searchInputHeader').css('border','0');
					$('.searchInputHeader').parent().removeClass('pull-left');
					$('.searchInputHeader').parent().addClass('pull-right');
				}
			});

			var searchItemFirst = "";
			var searchResultSize = 0;
			var searchItemNext = "";
			options = {
				url: "/lists/search-list.json",

				getValue: function(element) {
					return element.title;
				},

				template: {
					type: "custom",
					method: function(value, element) {
						return "<a class='searchItemLink' href='" + element.url + "'><img class='searchItemIcon' src='/images/icons/icon-" + element.type + ".png' height='25' style='margin-right: 10px;'/>" + element.title + "</a>";
					}
				},

				list: {
					maxNumberOfElements: 12,
					match: {
						enabled: true,
						method: function(value, phrase) {
							phraseSplit = phrase.split(' ');
							if (value.match(phrase)) return true;
							for (var j=0; j<phraseSplit.length; j++) {
								if (!value.match(phraseSplit[j])) return false;
							}
							return true;
						}
					},
					onKeyEnterEvent: function() {
						$("#searchInput").next().find("li.selected a")[0].click();
					},
					onSelectItemEvent: function() {
						searchItemNext = $("#searchInput").next().find("li.selected a")[0];
						//alert (searchItemNext);
					},

					onLoadEvent: function() {
						searchResultSize = $("#searchInput").next().find("li a").length;
						if (searchResultSize > 0) {
							searchItemNext = $("#searchInput").next().find("li a")[0];
							//alert (searchItemFirst);
						}

					}
				}
			};
			
			options_tour = {
				url: "/lists/tour-destinations.json",

				getValue: function(element) {
					return element.destination;
				},

				template: {
					type: "custom",
					method: function(value, element) {
						return "<a class='searchItemLink' href='" + element.url + "'>" + element.destination + "</a>";
					}
				},

				list: {
					maxNumberOfElements: 5,
					match: {
						enabled: true,
						method: function(value, phrase) {
							phraseSplit = phrase.split(' ');
							if (value.match(phrase)) return true;
							for (var j=0; j<phraseSplit.length; j++) {
								if (!value.match(phraseSplit[j])) return false;
							}
							return true;
						}
					},
					onKeyEnterEvent: function() {
						$("#searchInput").next().find("li.selected a")[0].click();
					},
					onSelectItemEvent: function() {
						searchItemNext = $("#searchInput").next().find("li.selected a")[0];
						//alert (searchItemNext);
					},

					onLoadEvent: function() {
						searchResultSize = $("#searchInput").next().find("li a").length;
						if (searchResultSize > 0) {
							searchItemNext = $("#searchInput").next().find("li a")[0];
							//alert (searchItemFirst);
						}

					}
				}
	
			};			

			$("#searchInput").easyAutocomplete(options);
			
			if ($("#tourSearchInput").length) {
				$("#tourSearchInput").easyAutocomplete(options_tour);
			}
			
			cursorFocus('#tourSearchInput');

			$('#searchInput').keypress(function (e) {
			  if (e.which == 13) {
				$('.searchForm').submit();
				return false;
			  }
			});

			$('.searchSubmit').click(function (e) {
				$('.searchForm').submit();
				return false;
			});



			$(".searchForm").submit(function(e) {
				//alert (searchItemFirst);
				if (searchResultSize > 0) {
					//alert (searchResultSize);
					//searchItemNext = $("#searchInput").next().find("li a")[0]
					window.location.href = searchItemNext;
				} else {
					//e.preventDefault();
					var search_key = $("#searchInput").val();
					if ($.trim(search_key).length > 0) {
							func_quickSearch(search_key);
					}
					//$(".easy-autocomplete ul").append ("<li>" + "<a class='searchItemLink' href='trawell.in'><img class='searchItemIcon' src='/images/icons/icon-place.png' height='25' style='margin-right: 10px;'/>Munnar</a>" + "</li>");
				}
				return false;
			});


/* 			$("#searchInput").keypress(function(e) {
				if(e.which == 13) {
					if (searchResultSize > 0) {
						window.location.href = searchItemFirst;
					} else {

						//$(".easy-autocomplete ul").append ("<li>" + "<a class='searchItemLink' href='trawell.in'><img class='searchItemIcon' src='/images/icons/icon-place.png' height='25' style='margin-right: 10px;'/>Munnar</a>" + "</li>");
					}
				}
			});	 */


			$('.header-menu').on('click', function (e) {
				if ($('.open').has(e.target).length == 0) {
					$('li.dropdown').removeClass('open');
					$(this).parent().toggleClass('open');
				} else {
					$('li.dropdown').removeClass('open');
				}
			});

			$('body').on('click', function (e) {
				if (!$('li.dropdown').is(e.target) 
					&& $('li.dropdown').has(e.target).length === 0 
					&& $('.open').has(e.target).length === 0
				) {
					$('li.dropdown').removeClass('open');
				}
			});	

	

		});
		
		var cursorFocus = function(elem) {
		  var x = window.scrollX, y = window.scrollY;
		  $(elem).focus();
		  window.scrollTo(x, y);
		}		