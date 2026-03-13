
		var enquiryData_JSON = {}, enquiryData_JSON2 = {}, adData_JSON = {};
		var priceBarVisible = 0, adBarVisible = 0, childNote = 0;
		var quoteRequest = 0, adRequest = 0;
		var priceBarHide = 0, adBarHide = 0;
		var tourDetails;
		var tempTourPrice;
		//var enableDestListPrice = 1;
		var itiCodeLC;

		
		
		$(function(){
			
			
			
/* 			$(".fixed-bottom-ad").removeClass("show-bar");
			$(".fixed-bottom-ad").addClass("hide-bar");	
			$(".fixed-bottom").removeClass("show-bar");
			$(".fixed-bottom").addClass("hide-bar"); */			
			

			
			$(".closeRequestQuote").on("click", function(e) {
				$(".fixed-bottom-ad").addClass("show-bar");
				$(".fixed-bottom").addClass("hide-bar");
				priceBarHide = 1;				
			});
			
			$(".closeAdRequest").on("click", function(e) {
				$(".fixed-bottom-ad").addClass("show-bar");
				$(".fixed-bottom-ad").addClass("hide-bar");
				adBarHide = 1;				
			});			
			
			
			
			$("#quote-duration").on("change", function(e) {
				if ($('#quote-duration').val() == "1") {
					$('#quote-tourAccommodation option[value="NA"]').prop('selected', true);
				} else {
					$('#quote-tourAccommodation option[value="Standard"]').prop('selected', true);
				}
				
			});			



			$(".btnrequestQuote, .lnkRequestQuote").on("click", function(e) {
				$(".closeRequestQuote").trigger("click");

				if ((typeof itiType != 'undefined' && itiType == "G") && (typeof journeyType != 'undefined' && journeyType == "D")) {
					$("#quote-cityTransport").prop('checked', true);
					$(".cityTransportDiv").addClass("hidden");				
				}
				if ($(".quoteSuccessDiv").length) {
					$(".quoteSuccessDiv").addClass("hidden");
					$("#form-quote").removeClass('hidden');
					$('.quote-footer').removeClass('hidden');
				}
				
				if (typeof pageType != 'undefined' && pageType == "Itinerary") {
					if (primeDestOrig != "") {
						$("#quote-destinations").val(primeDestOrig);
					} else {
						$("#quote-destinations").val(pageTitle);
					}
				} else if (typeof destNameShort != 'undefined'){					
					$("#quote-destinations").val(destNameShort);
				}
				
				if (typeof primeDest != 'undefined' && primeDest != "") {
					$(".labelCityTransport").text("Need transportation to " + primeDest + " from my Starting City");
				} else if (typeof destShort != 'undefined') {
					$(".labelCityTransport").text("Need transportation to " + destShort + " from my Starting City");
				} else if (typeof destNameShort != 'undefined') {
					$(".labelCityTransport").text("Need transportation to " + destNameShort + " from my Starting City");
				}
				
				if (typeof tripDuration != 'undefined' && tripDuration != "") {
					$('#quote-duration option[value="' + tripDuration + '"]').prop('selected', true);
				}
				
				if ($('#quote-duration').val() == "1") {
					$('#quote-tourAccommodation option[value="NA"]').prop('selected', true);
				}
				
				quoteRequest = 1;
				$("#totopscroller").hide();	
			});	

			$("#btnRequestAdBar").on("click", function(e) {
				$(".closeAdRequest").trigger("click");
				$(".fixed-bottom-ad").removeClass("show-bar");
				$(".fixed-bottom-ad").addClass("hide-bar");				
				adRequest = 1;	
			});				
			
/* 			$(window).scroll(function() {
				//alert (pos);

				if (typeof pageType != 'undefined' && (pageType == "Dest" || pageType == "Itinerary" || pageType == "Attractions" || pageType == "Transportation")) {
						$(".fixed-bottom").removeClass("hide-bar");
						$(".fixed-bottom").addClass("show-bar");
 					//$(".fixed-bottom-ad").removeClass("show-bar");
					//$(".fixed-bottom-ad").addClass("hide-bar");	 				
					
 					windowpos = $(window).scrollTop();
					windowht = $(window).height();
					//alert (priceBarVisible + " " + quoteRequest + " " + priceBarHide + " " + windowpos + "  " + windowht);
					if (priceBarVisible == 0 && quoteRequest == 0 && priceBarHide == 0 && (windowpos > windowht + 50)) {
						$(".fixed-bottom").removeClass("hide-bar");
						$(".fixed-bottom").addClass("show-bar");
						priceBarVisible = 1;
					}
					
					if (priceBarVisible == 1 && quoteRequest == 0 && priceBarHide == 0 && (windowpos <= windowht + 50)) {
						$(".fixed-bottom").removeClass("show-bar");
						$(".fixed-bottom").addClass("hide-bar");
						priceBarVisible = 0;
					} 
				} else if (typeof pageType != 'undefined' && pageType == "DestList") {
						$(".fixed-bottom").removeClass("hide-bar");
						$(".fixed-bottom").addClass("show-bar");
 					//$(".fixed-bottom").removeClass("show-bar");
					//$(".fixed-bottom").addClass("hide-bar"); 						
 					windowpos = $(window).scrollTop();
					windowht = $(window).height();
					//alert (adBarVisible + " " + adRequest + " " + adBarHide + " " + windowpos + "  " + windowht);
					if (priceBarVisible == 0 && quoteRequest == 0 && priceBarHide == 0 && (windowpos > windowht + 50)) {
						$(".fixed-bottom").removeClass("hide-bar");
						$(".fixed-bottom").addClass("show-bar");
						priceBarVisible = 1;
					}
					
					if (priceBarVisible == 1 && quoteRequest == 0 && priceBarHide == 0 && (windowpos <= windowht + 50)) {
						$(".fixed-bottom").removeClass("show-bar");
						$(".fixed-bottom").addClass("hide-bar");
						priceBarVisible = 0;
					}
					
					if (adBarVisible == 1 && adRequest == 0 && adBarHide == 0 && (windowpos <= windowht + 50)) {
						$(".fixed-bottom-ad").removeClass("show-bar");
						$(".fixed-bottom-ad").addClass("hide-bar");
						adBarVisible = 0;
					} 
				} else if (typeof pageType != 'undefined' && pageType != "order") {
 					$(".fixed-bottom-ad").removeClass("show-bar");
					$(".fixed-bottom-ad").addClass("hide-bar");	
					$(".fixed-bottom").removeClass("show-bar");
					$(".fixed-bottom").addClass("hide-bar"); 				
				}
			}); */
			
			

            $('.quoteModal .input-group.date').datepicker({
				startDate: '+3d',
                format: 'dd/mm/yyyy',
				clearBtn: true,
				autoclose: true				
            });	


			$(".lnkQuoteMoreOptions").on("click", function(e) {
				e.preventDefault();
				$(".quoteExtraOptions").removeClass("hidden");
				$(".lnkQuoteMoreOptions").hide();
			});				

			$(".countIncrement").click(function(e) {
				e.preventDefault();
				var $this = $(this);
				var $span = $this.siblings('span');
				var value = parseInt($span.text());
				var countDiv = $this.closest("div").prop("id");

				if (value < 99) {value = value + 1;} 
				else {value = 99;}

				$span.text(value);
				if (countDiv == "adult_count") {
					adultCnt = value;
				} else if (countDiv == "child_count") {
					childCnt = value;
				}
				
				var roomCnt = getRoomCnt (adultCnt, childCnt);
				console.log ("rooms ", roomCnt);
				if (roomCnt > 0) {
					if (roomCnt == 1) {
						$(".roomCnt.main").text(roomCnt + " Room.");
						if (adultCnt == 3 && childCnt == 0) {
							$(".roomCnt.main").text("1 Room. For 2 Rooms, book as 4 adults.");
						}
					} else {
						if (adultCnt == 3 && childCnt == 1) {
							$(".roomCnt.main").text("2 Rooms. Need 1 Room? Book as 3 adults and pay for child at hotel.");
						} else if (adultCnt == 6 && childCnt == 0) {
							$(".roomCnt.main").text("3 Rooms. Need 2 Rooms? Book as 5 adults & 1 child. Mention Child age as 13 in Notes.");
						}
						else {
							$(".roomCnt.main").text(roomCnt + " Rooms");
						}							
						
					}
					
					if (childCnt > 0 && childNote == 0) {
						//$(".roomCnt.main").text($(".roomCnt.main").text() + " In case you need extra bed for child, please book as adult.");
						//childNote = 1;
					}
					$(".roomCnt").removeClass("hidden");
				}
				
				//updateTourCost (value, countDiv);
			});
			
			$("#tourParamsForm .countIncrement").click(function(e) {
				if (typeof pageType != 'undefined' && pageType == "order" && tourDetails.pp_cost != "Y") {
					appendTransportList ();
				}				
			});

			$(".countDecrement").click(function(e) {
				e.preventDefault();
				var $this = $(this);
				var minCount = 0;
				var $span = $this.siblings('span');
				var value = parseInt($span.text());
				var countDiv = $this.closest("div").prop("id");
				if (countDiv == "adult_count" || countDiv == "room_count") {minCount = 1;}				

				if (value > minCount) {value = value - 1;} 
				else {value = minCount;}

				$span.text(value);
				if (countDiv == "adult_count") {
					adultCnt = value;
				} else if (countDiv == "child_count") {
					childCnt = value;
				}
				
				var roomCnt = getRoomCnt (adultCnt, childCnt);
				console.log ("rooms ", roomCnt);	
				if (roomCnt > 0) {
					if (roomCnt == 1) {
						$(".roomCnt.main").text(roomCnt + " Room.");
						if (adultCnt == 3 && childCnt == 0) {
							$(".roomCnt.main").text("1 Room. For 2 Rooms, book as 4 adults.");
						} 
						
					} else {
						if (adultCnt == 3 && childCnt == 1) {
							$(".roomCnt.main").text("2 Rooms. Need 1 Room? Book as 3 adults and pay for child at hotel.");
						} else if (adultCnt == 6 && childCnt == 0) {
							$(".roomCnt.main").text("3 Rooms. Need 2 Rooms? Book as 5 adults & 1 child. Mention Child age as 13 in Notes.");
						} else {
							$(".roomCnt.main").text(roomCnt + " Rooms");
						}							
					}
					$(".roomCnt").removeClass("hidden");
				}				
								
				//updateTourCost (value, countDiv);
			});
			
			$("#tourParamsForm .countDecrement").click(function(e) {
				if (typeof pageType != 'undefined' && pageType == "order" && tourDetails.pp_cost != "Y") {
					appendTransportList ();
				}				
			});
			
			$("#form-quote").validator().submit(function(event){
				console.log ("submitting enq form");
				var quoteDest = "";

				if (!event.isDefaultPrevented() && blcList.indexOf ($(".quote-email").val()) == -1) {
					$(".quote-adultCountHolder").val($(".quoteModal .adultCount").text());
					$(".quote-childCountHolder").val($(".quoteModal .childCount").text());
					var urlPath = window.location.pathname;
					if (urlPath.indexOf('itineraries') != -1) {
							$(".quote-itineraryHolder").val(window.location.href);
					} else {
						$(".quote-itineraryHolder").val("None");
					}

					if ($('.quote-duration').val() == "1") {
						$('.quote-tourAccommodation option[value="NA"]').prop('selected', true);
					}				
					//$(".cityTransportDiv").removeClass("hidden");
					if ($('.quote-cityTransport').is(":checked"))
					{
						$(".quote-cityTransportHolder").val("Yes");
					} else {
						$(".quote-cityTransportHolder").val("No");	
					}
					
					if ($('.quote-duration').val() != "0") {
						$('.quote-durationText').val($(".quote-duration option:selected").text());
					}
				
					if ($('.quote-destinations').val() != "") {
						if ($('.quote-destinations').val().indexOf(' ') == -1) {
							quoteDest = $('.quote-destinations').val();
						} else {
							quoteDest = $('.quote-destinations').val().split(' ')[0];
						}
					}

					$('.btn-request-quote').button('loading');
					build_EnquiryData_JSON ();

					$.ajax( {
						headers: {
							"service_key": "3b91cab8-926f-49b6-ba00-920bcf934c2a"
						},
						url: "https://www.trawell.in/ticket-services/rest/admin/add-enquiry/",
						type: "POST",
						dataType: "json",
						data: enquiryData_JSON,
						success: function( jsonObj, textStatus, xhr ) {
							$("#form-quote").trigger('reset');
							$("#form-quote").addClass('hidden');				
							$('.quote-footer').addClass('hidden');
							$('#btn-request-quote').button('reset');
							
							if (quoteDest != "") {
								$('.labelQuoteExplore').text(quoteDest);
								$('.quoteToursLink').text("Explore " + quoteDest + " Tour Packages");
								$('.quoteToursLink').attr('href','/tour-packages/' + quoteDest.toLowerCase());
							} else {
								$('.quoteToursLink').text("Explore Tour Packages");
								$('.quoteToursLink').attr('href','/tour-packages');								
							}
							$(".quoteSuccessDiv").removeClass('hidden');
							
							
						},
						error: function( xhr, textStatus, errorThrown ) {
							$("#form-quote").trigger('reset');
							$("#form-quote").addClass('hidden');				
							$('.quote-footer').addClass('hidden');
							$('.btn-request-quote').button('reset');						
							$(".quoteSuccessDiv").removeClass('hidden');
						}
					} );
				} else {
					//alert ($('.help-block').text());
					$('.quote-error').text($('.quote-email').data('bs.validator.errors') + " " + $('.quote-phone').data('bs.validator.errors') + " " + $('.quote-destinations').data('bs.validator.errors'));
				}
				
				return false;
				//$('#btn-request-quote').button('loading');
				//$("#form-quote").submit();	
				
				//$(".enquiryClose").click();
				
			});
			
			$("#form-quote-mini").validator().submit(function(e){
				console.log ("submitting mini enq form2");
				var quoteDest = "";

				if (!e.isDefaultPrevented()) {
					var urlPath = window.location.pathname;
					if (urlPath.indexOf('itineraries') != -1) {
							$(".quote-itineraryHolder2").val(window.location.href);
					} else {
						$(".quote-itineraryHolder2").val("None");
					}			
				
					if ($('.quote-duration2').val() != "0") {
						$('.quote-durationText2').val($(".quote-duration2 option:selected").text());
					}
				
					if ($('.quote-destinations2').val() != "") {
						if ($('.quote-destinations2').val().indexOf(' ') == -1) {
							quoteDest = $('.quote-destinations2').val();
						} else {
							quoteDest = $('.quote-destinations2').val().split(' ')[0];
						}
					}

					$('.btn-request-quote2').button('loading');
					build_EnquiryData_JSON2 ();

					$.ajax( {
						headers: {
							"service_key": "3b91cab8-926f-49b6-ba00-920bcf934c2a"
						},
						url: "https://www.trawell.in/ticket-services/rest/admin/add-enquiry/",
						type: "POST",
						dataType: "json",
						data: enquiryData_JSON2,
						success: function( jsonObj, textStatus, xhr ) {
							$('#btn-request-quote2').button('reset');
							$("#form-quote-mini").trigger('reset');
							$("#itPopup").modal('hide');
							$(".quoteSuccess").removeClass('hidden');
							//$('.quote-footer').addClass('hidden');							
						},
						error: function( xhr, textStatus, errorThrown ) {
							$("#form-quote-mini").trigger('reset');
										
							//$('.quote-footer').addClass('hidden');
							$('.btn-request-quote2').button('reset');						
						}
					} );
				} else {
					//alert ($('.help-block').text());
					$('.quote-mini-error').text($('.quote-email2').data('bs.validator.errors') + " " + $('.quote-phone2').data('bs.validator.errors') + " " + $('.quote-destinations2').data('bs.validator.errors'));
				}
				
				return false;
				//$('#btn-request-quote').button('loading');
				//$("#form-quote").submit();	
				
				//$(".enquiryClose").click();
				
			});			
			

			$('#form-ad').validator().submit(function(e){
				if (!e.isDefaultPrevented()) {
					$('#submitAdRequest').button('loading');
					build_AdData_JSON ();

					$.ajax( {
						headers: {
							"service_key": "3b91cab8-926f-49b6-ba00-920bcf934c2a"
						},
						url: "https://www.trawell.in/user-services/rest/customer/add-listing/",
						type: "POST",
						dataType: "json",
						data: adData_JSON,
						success: function( jsonObj, textStatus, xhr ) {
							$("#form-ad").trigger('reset');				
							$('#submitAdRequest').addClass('hidden');							
							$(".adRequestSuccess").removeClass('hidden');
							
						},
						error: function( xhr, textStatus, errorThrown ) {
							$('#submitAdRequest').button('reset');						
							$(".adRequestError").removeClass('hidden');
						}
					} );
				}
				
				return false;
				//$('#btn-request-quote').button('loading');
				//$("#form-quote").submit();	
				
				//$(".enquiryClose").click();
				
			});
			
			
			$("#requestQuoteModal").on("hidden.bs.modal",function(e){
				if ($(".quoteSuccessDiv").length) {
					$(".quoteSuccessDiv").addClass("hidden");
					$("#form-quote").removeClass('hidden');
					$('.quote-footer').removeClass('hidden');
				}				
				$("#totopscroller").show();	
			});
			
			
			$( ".quote-email, .quote-email2, .quote-phone, .quote-phone2, .quote-destinations, .quote-destinations2" ).focus(function() {
				$('.quote-error').text("");
				$('.quote-mini-error').text("");
			});	
		});
		
		function enqSubmit (token) {
			console.log ("submitting enq form", token);
			$("#form-quote").submit();
/* 			var recaptchaData = {
				  "event": {
					"token": token,
					"siteKey": "6LekjUkpAAAAAPQV62d3rbdT4siMLVxCmcfp3rRu"
				  }
				};
			recaptchaData = JSON.stringify(recaptchaData);
			$.ajax( {
				headers: {
					'Content-Type': 'application/json'
				},
				url: "https://recaptchaenterprise.googleapis.com/v1/projects/pro-landing-102117/assessments?key=AIzaSyB-8PUsUU_jEgCJaubb3WBDsQ0OwA4zvoM",
				type: "POST",
				dataType: "json",
				data: recaptchaData,
				success: function( jsonObj, textStatus, xhr ) {
					console.log ("success ", jsonObj);
					$("#form-quote").submit();
					
				},
				error: function( xhr, textStatus, errorThrown ) {
					console.log( "HTTP Status: " + xhr.status );
					console.log( "Error textStatus: " + textStatus );
				}
			} ); */
			
			
		}
		
		function enqMiniSubmit (token) {
			console.log ("submitting enq form", token);
			$("#form-quote-mini").submit();
/* 			var recaptchaData = {
				  "event": {
					"token": token,
					"siteKey": "6LekjUkpAAAAAPQV62d3rbdT4siMLVxCmcfp3rRu"
				  }
				};
			recaptchaData = JSON.stringify(recaptchaData);
			$.ajax( {
				headers: {
					'Content-Type': 'application/json'
				},
				url: "https://recaptchaenterprise.googleapis.com/v1/projects/pro-landing-102117/assessments?key=AIzaSyB-8PUsUU_jEgCJaubb3WBDsQ0OwA4zvoM",
				type: "POST",
				dataType: "json",
				data: recaptchaData,
				success: function( jsonObj, textStatus, xhr ) {
					console.log ("success mini ", jsonObj);
					$("#form-quote-mini").submit();
					
				},
				error: function( xhr, textStatus, errorThrown ) {
					console.log( "HTTP Status: " + xhr.status );
					console.log( "Error textStatus: " + textStatus );
				}
			} ); */
			
			
		}	


		function getRoomCnt (adultCnt, childCnt) {
			var roomCnt = 1;
			if (adultCnt == 1 && childCnt > 0 || adultCnt == 3 && childCnt > 0 || adultCnt == 5 && childCnt > 1) {
				//adultCnt = adultCnt + childCnt;
				//childCnt = 0;	
				adultCnt++;
				childCnt--;
			}

			
			if (adultCnt > 1) {
				roomCnt = Math.floor(adultCnt / 2);
			}	
			return roomCnt;
		}
		
				
		function build_EnquiryData_JSON () {
			var cityTransport = "N";
			var user = "G";
			
			if ($('#quote-cityTransport').is(":checked"))
			{
				cityTransport = "Y";
			}	 
			
			if (typeof itiCode == 'undefined') {
				itiCode = "";
			}
			
			if (localStorage.getItem('afUserID') !== null) {
				user = "P";
			}
			
			temp_enquiryData = {
				"email":$(".quote-email").val(),
				"phone":$(".quote-phone").val(),
				"city":$(".quote-fromcity").val(),
				"duration":$(".quote-duration").val(),
				"start_date":$(".quote-startdate").val(),
				"destinations":$(".quote-destinations").val(),
				"itinerary_link":$(location).attr('href'),
				"adults":$(".quote-adultCountHolder").val(),
				"children":$(".quote-childCountHolder").val(),
				"vehicle":$(".quote-tourVehicle").val(),
				"accommodation":$(".quote-tourAccommodation").val(),
				"notes":$(".quote-message").val(),
				"intercity_transport":cityTransport,
				"itinerary_code":itiCode,
				"total_budget":$(".quote-totalBudget").val(),
				"subject":"",
				"user_type":user
			};
			enquiryData_JSON = JSON.stringify(temp_enquiryData);	
			console.log (enquiryData_JSON);
		}
		
		function build_EnquiryData_JSON2 () {
			var cityTransport = "N";
			var user = "G";			
			
			if (typeof itiCode == 'undefined') {
				itiCode = "";
			}
			
			if (localStorage.getItem('afUserID') !== null) {
				user = "P";
			}			

			temp_enquiryData = {
				"email":$(".quote-email2").val(),
				"phone":$(".quote-phone2").val(),
				"city":"",
				"duration":$(".quote-duration2").val(),
				"start_date":$(".quote-startdate2").val(),
				"destinations":$(".quote-destinations2").val(),
				"itinerary_link":$(location).attr('href'),
				"adults":"0",
				"children":"0",
				"vehicle":"0",
				"accommodation":"0",
				"notes":$(".quote-notes2").val(),
				"intercity_transport":cityTransport,
				"itinerary_code":itiCode,
				"total_budget":"",
				"subject":"",
				"user_type":user
			};

			enquiryData_JSON2 = JSON.stringify(temp_enquiryData);			
		}		
		
		
		function build_AdData_JSON () {
			var cityTransport = "N";
			
			if ($('#quote-cityTransport').is(":checked"))
			{
				cityTransport = "Y";
			}	 
			
			if (typeof itiCode == 'undefined') {
				itiCode = "";
			}
			
			temp_adData = {
				"name":$("#adName").val(),
				"email":$("#adEmail").val(),
				"phone":$("#adPhone").val(),
				"city":$("#adCity").val(),
				"property":$("#adProperty").val(),
				"message":$("#adMessage").val()
			};
			adData_JSON = JSON.stringify(temp_adData);			
		}		
		
		

		
	