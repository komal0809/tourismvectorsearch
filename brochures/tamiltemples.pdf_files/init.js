		var titleTemp, imgTemp, priceTemp, tourDetails;
		var ratingTemp = "4.3";
		var reviewCntTemp = "105";	
		var itPopupInt = 20;
		var reviewStart = 1;
		
		$(function(){		
			
			if (typeof pageType != 'undefined' && pageType == "Itinerary") {
				$(".enqMini.enqItinerary").removeClass("hidden");
				setCookie('user_popup_triggerred', 0);
				
				 $.ajax( {
					headers: {
						"service_key": "3b91cab8-926f-49b6-ba00-920bcf934c2a"
					},
					url: "https://www.trawell.in/user-services/rest/customer/get-tour-details/" + itiCode,
					type: "GET",
					success: function( jsonObj, textStatus, xhr ) {
						var tourCount = jsonObj.tour_count;
						var planCost = jsonObj.duration * 50;
						var planCostOrig = jsonObj.duration * 100;
						console.log (planCost, jsonObj.tour_plan);
						
						if (tourCount > 0) {
							//alert (jsonObj.tariff.length);
							tourDetails = JSON.parse(JSON.stringify(jsonObj));
							//alert (tourDetails.tariff.length);
							loadTourSummary (tourDetails);
							titleTemp = pageTitle; imgTemp = itiImageSM; priceTemp = tempTourPrice;						
							//getRatings (primeDestOrig, appendJsonLD);	
							loadRatings (primeDestOrig, appendJsonLD);
						} else {
							$(".itPopup .btnBookNowBar").addClass ("hidden");
							$(".btnBookNowPopup").addClass ("hidden");
							$(".itPopup h4").addClass ("hidden");
							$(".itPopup .destDesc").removeClass ("hidden");							
							$(".lnkRequestQuotePopup").text ("Request Quote");							
						}
						
						
/* 						if (jsonObj.tour_plan == "Y") {
							$(".getPricesBar").addClass("hidden");
							$(".getPlanBar").removeClass("hidden");
							$(".getTourPlan").removeClass("hidden");
							
							$(".planPrice").html ("&#8377;" + planCost);
							$(".planPriceOrig").html ("&#8377;" + planCostOrig);

						} else {
							$(".getPricesBar").removeClass("hidden");
							$(".getPlanBar").addClass("hidden");
							$(".getTourPlan").addClass("hidden");	

						} */
						
							$(".getPricesBar").removeClass("hidden");
							$(".getPlanBar").addClass("hidden");
							
							if (jsonObj.tour_plan == "Y") {
								$(".getTourPlan").removeClass("hidden");
							}
							
							$(".fixed-bottom").removeClass("hide-bar");
							$(".fixed-bottom").addClass("show-bar");						
							$(".fixed-bottom .requestQuote").removeClass("hidden");						
						
						
						$(".itBookDownload").removeClass ("hidden");
					},
					error: function( xhr, textStatus, errorThrown ) {
						//alert ("download error " + $.parseJSON(xhr.responseText).message);
						$(".itBookDownload").removeClass ("hidden");
						console.log( "HTTP Status: " + xhr.status );
						console.log( "Error textStatus: " + textStatus );
						console.log( "Error thrown: " + errorThrown );
					}
				} );
			}
			
			if (typeof pageType != 'undefined' && pageType == "order") {
/* 				$(".fixed-bottom").removeClass("hide-bar");
				$(".fixed-bottom").addClass("show-bar"); */
			}


			if (typeof pageType != 'undefined' && (pageType == "Dest" || pageType == "Attractions" || pageType == "Transportation" || pageType == "Point")) {
				$(".enqMini.enqDest").removeClass("hidden");
				$(".getPricesBar").removeClass("hidden");
				if (typeof destNameShort != 'undefined') {
					if (destNameShort.indexOf("Delhi") != -1) {
						destNameShort = "Delhi";
					} else if (destNameShort.indexOf("Andaman") != -1) {
						destNameShort = "Andamans";
					}					
					var destNameShortLC = destNameShort.toLowerCase();
					destNameShortLC = destNameShortLC.replace(/ /g,"-");
					
					 $.ajax( {
						headers: {
							"service_key": "3b91cab8-926f-49b6-ba00-920bcf934c2a"
						},
						url: "https://www.trawell.in/user-services/rest/customer/get-tour-summary/" + destNameShortLC,
						type: "GET",
						success: function( jsonObj, textStatus, xhr ) {
							var tourCount = jsonObj.tour_summary[0].tour_count;
							
							if (tourCount > 0) {
								if (jsonObj.tour_summary[0].start_price > 0) {
									$("#btnrequestQuoteBar").addClass ("hidden");
									$("#btnBookNowBar").html(jsonObj.tour_summary[0].tour_count + " " + destNameShort + " Tours from &#8377;" + jsonObj.tour_summary[0].start_price + " ");
									$(".btnPackagesPopup").html(jsonObj.tour_summary[0].tour_count + " " + destNameShort + " Tours from &#8377;" + jsonObj.tour_summary[0].start_price + " ");									
								} else {
									$("#btnrequestQuoteBar").addClass ("hidden");
									$("#btnBookNowBar").text("Explore Top " + jsonObj.tour_summary[0].tour_count + " " + destNameShort + " Tours ");
									$(".btnPackagesPopup").text("Explore Top " + jsonObj.tour_summary[0].tour_count + " " + destNameShort + " Tours ");
								}
								$("#btnBookNowBar").prop('href','/tour-packages/' + destNameShortLC);
								$(".btnPackagesPopup, .btnExplorePopup").prop('href','/tour-packages/' + destNameShortLC);
								
								$("#btnBookNowBar").removeClass ("hidden");
								$(".getPricesBarLabel").addClass ("hidden");								
							} else {
								$(".getPricesBarLabel").text("Planning a Trip to " + destNameShort + "?");
								$(".btnPackagesPopup").text("Discover Top " + destNameShort + " Tours");				
							}							
							$(".itPopupLabel").text("Planning a Trip to " + destNameShort + "?");
							$(".fixed-bottom .requestQuote").removeClass("hidden");	
							$(".fixed-bottom").removeClass("hide-bar");
							$(".fixed-bottom").addClass("show-bar");							
							titleTemp = pageTitle; imgTemp = "https://www.trawell.in/images/tw_logo3.png"; priceTemp = jsonObj.tour_summary[0].start_price;		
							//loadRatings (destNameShort, appendJsonLD);
						},
						error: function( xhr, textStatus, errorThrown ) {
							//alert ("download error " + $.parseJSON(xhr.responseText).message);
							$(".getPricesBarLabel").text("Planning a Trip to " + destNameShort + "?");
							console.log( "HTTP Status: " + xhr.status );
							console.log( "Error textStatus: " + textStatus );
							console.log( "Error thrown: " + errorThrown );
						}
					} );
					//getRatings (destNameShort, appendJsonLD);
					
				} else {
					$(".getPricesBarLabel").text("Planning a Trip?");
					$(".fixed-bottom .requestQuote").removeClass("hidden");
				}
				
			}

			if (typeof pageType != 'undefined' && pageType == "DestList" && locations != "" && typeof enableDestListPrice != 'undefined' && enableDestListPrice == 1) {
				var tempLocation = locations.split(';');
				var destListPlaces = "";
				var tempLocationPart;
				
				$(".enqMini.enqDestList").removeClass("hidden");
				$(".getPricesBar").removeClass("hidden");

				for (var temp=0; temp < tempLocation.length; temp++) {
					tempLocationPart = tempLocation[temp].split(':');

					if (tempLocationPart[0].length == 5) {
						if (tempLocationPart[1].match( /(\(|\/)/ )) {
							tempLocationPart[1] = tempLocationPart[1].substr(0,tempLocationPart[1].match( /(\(|\/)/ ).index);
							
						}
						
						tempLocationPart[1] = $.trim(tempLocationPart[1]);
						
						if (destListPlaces == "") {
							destListPlaces = tempLocationPart[1];
						} else {
							destListPlaces = destListPlaces + ":" + tempLocationPart[1];
						}						
					}
					
				}					
				
				
/* 				if (destListPlaces.indexOf("Delhi") != -1) {
					destListPlaces = "Delhi";
				} else if (destListPlaces.indexOf("Andaman") != -1) {
					destListPlaces = "Andamans";
				} */	

				destListPlaces = destListPlaces.replace(new RegExp("Delhi City", 'g'),"Delhi");
				destListPlaces = destListPlaces.replace(new RegExp("Andaman-Islands", 'g'),"Andamans");
				destListPlaces = destListPlaces.replace(new RegExp("Alappuzha", 'g'),"Alleppey");
				destListPlaces = destListPlaces.replace(new RegExp("Panjim", 'g'),"Goa");
								
				var destNameShortNew = destListPlaces;
				destNameShortNew = destNameShortNew.replace(/ /g,"-");
				destNameShortNew = destNameShortNew.replace(/'/g, '');				
				var destNameShortLC = destListPlaces.toLowerCase();
				destNameShortLC = destNameShortLC.replace(/ /g,"-");
				destNameShortLC = destNameShortLC.replace(/'/g, '');
				//alert (destNameShortNew);
				if (destNameShortLC.length > 0) {
/* 					 $.ajax( {
						headers: {
							"service_key": "3b91cab8-926f-49b6-ba00-920bcf934c2a"
						},
						url: "https://www.trawell.in/user-services/rest/customer/get-tour-summary2",
						type: "POST",
						data: destNameShortNew,
						success: function( jsonObj, textStatus, xhr ) {
							
							for (var temp=0; temp < tempLocation.length; temp++) {
								tempLocationPart = tempLocation[temp].split(':');
								if (tempLocationPart[0].length == 5) {
									for (var temp2=0; temp2 < jsonObj.tour_summary.length; temp2++) {
										if (tempLocationPart[1].indexOf(jsonObj.tour_summary[temp2].dest_name.capitalize()) != -1){

												var destNameShortLCNew = jsonObj.tour_summary[temp2].dest_name.toLowerCase().replace(/ /g,"-");
												var destNameShort = jsonObj.tour_summary[temp2].dest_name.capitalize();

												//$("#btnTourDetails_" + tempLocationPart[0]).text("Tour Starts from Rs. " + jsonObj.tour_summary[temp2].start_price + " ");
												//$("#btnTourDetails_" + tempLocationPart[0]).html("Packages from &#8377;" + jsonObj.tour_summary[temp2].start_price + " ");
												$("#btnTourDetails_" + tempLocationPart[0]).html(destNameShort + " Packages from &#8377;" + jsonObj.tour_summary[temp2].start_price + " ");
												
												$("#btnTourDetails_" + tempLocationPart[0]).prop('href','/tour-packages/' + destNameShortLCNew);
												$("#btnTourDetails_" + tempLocationPart[0]).removeClass ("hidden");
									
											break;
										}
									}								
								}

							}							
							
						},
						error: function( xhr, textStatus, errorThrown ) {
							//alert ("download error " + $.parseJSON(xhr.responseText).message);
							//$(".getPricesBarLabel").text("Planning a Trip to " + destNameShort + "?");
							console.log( "HTTP Status: " + xhr.status );
							console.log( "Error textStatus: " + textStatus );
							console.log( "Error thrown: " + errorThrown );
						}
					} ); */					
				}
				
			} 
			

			if (typeof pageType != 'undefined' && pageType == "DestList" && typeof thisFileType != 'undefined' && (thisFileType == "CITY" || thisFileType == "CITY_TYPE")) {
				//$("#btnCabBooking").text("Car Rentals in " + cityNameLC.capitalize());
				//$("#btnCabBooking").prop('href','/cabs/rentals/' + cityNameLC);
				//$("#btnCabBooking").text("Top Tours near " + cityNameLC.capitalize());
				$("#btnCabBooking").text("Tour Packages from " + cityNameLC.capitalize());
				$("#btnCabBooking").prop('href','/itineraries/' + cityNameLC);				
				$("#btnCabBooking").removeClass ("hidden");
				$(".getPricesBarLabel").addClass ("hidden");
				$("#btnrequestQuoteBar").addClass ("hidden");
				
				$(".fixed-bottom .requestQuote").removeClass("hidden");	
				$(".fixed-bottom").removeClass("hide-bar");
				$(".fixed-bottom").addClass("show-bar");				
			}
			
			if (typeof pageType != 'undefined' && pageType == "DestList" && typeof thisFileType != 'undefined' && thisFileType == "TYPE") {
				$("#btnCabBooking").text("Top " + stateName + " Tour Packages ");
				$("#btnCabBooking").prop('href','/tour-packages/' + stateName.toLowerCase());
				$("#btnCabBooking").removeClass ("hidden");
				$(".getPricesBarLabel").addClass ("hidden");
				$("#btnrequestQuoteBar").addClass ("hidden");
				
				$(".fixed-bottom .requestQuote").removeClass("hidden");	
				$(".fixed-bottom").removeClass("hide-bar");
				$(".fixed-bottom").addClass("show-bar");				
			} 
			
			if (typeof pageType != 'undefined' && pageType == "DestList" && typeof thisFileType != 'undefined' && thisFileType == "CITY" && typeof enableDestListPrice != 'undefined' && enableDestListPrice == 0) {
				$(".requestQuote").addClass("hidden");
			}
			
			
			$("#loadMoreReviews").click(function(e){
				e.preventDefault();	
				loadRatings (primeDestOrig, appendJsonLD);
			});			
			

		});
		
		
/* 		if (typeof pageType != 'undefined' && pageType == "DestList" && typeof stateName != 'undefined') {
			titleTemp = stateName + " Tour Packages";
			priceTemp = "5050";
			loadRatings (stateName, appendJsonLD);
		} */
		


		function loadTourSummary (tourDetails) {
			var priceExists = 0;
			itiCodeLC = itiCode.toLowerCase();
			//primeDestOrig = tourDetails.prime_dest;
			
			if (tourDetails.operation_type == "I" && tourDetails.base_fare != "0") {
				if ($(window).width() < 550) {
					$(".topBtnHr").removeClass ("hidden");
				}				
				
				if ($(window).width() > 767) {
					if (tourDetails.orig_fare != "0") {
						$(".getPricesBarLabel").html("Tour Starts from " + '<span class="getPricesBarOrigPrice" style="font-size: 12px; text-decoration: line-through;">&#8377;' + tourDetails.orig_fare + '</span> &#8377;' + tourDetails.base_fare + " ");
						$(".btnBookNowBar").html("This Tour Starts @ " + '<span class="getPricesBarOrigPrice" style="font-size: 12px; text-decoration: line-through;">&#8377;' + tourDetails.orig_fare + '</span> &#8377;' + tourDetails.base_fare + " ");
					} else {
						$(".getPricesBarLabel").html("Tour Starts from &#8377;" + tourDetails.base_fare + " ");
						$(".btnBookNowBar").html("This Tour Starts @ &#8377;" + tourDetails.base_fare + " ");
					}					
				} else {
					if (tourDetails.orig_fare != "0") {
						$(".getPricesBarLabel").html("Starts from " + '<span class="getPricesBarOrigPrice" style="font-size: 12px; text-decoration: line-through;">&#8377;' + tourDetails.orig_fare + '</span> &#8377;' + tourDetails.base_fare);
						$(".btnBookNowBar").html("This Tour Starts @ " + '<span class="getPricesBarOrigPrice" style="font-size: 12px; text-decoration: line-through;">&#8377;' + tourDetails.orig_fare + '</span> &#8377;' + tourDetails.base_fare + " ");
					} else {
						$(".getPricesBarLabel").html("Starts from &#8377; " + tourDetails.base_fare);
						$(".btnBookNowBar").html("This Tour Starts @ &#8377;" + tourDetails.base_fare + " ");
					}					
				}
				priceExists = 1;
				tempTourPrice = tourDetails.base_fare;
				//appendJsonLD ();
			} else {
				for (i=0; i<tourDetails.tariff.length; i++) {
					if (tourDetails.tariff[i].is_default == "Y") {					
						//$(".tourPriceAdult").html("&#8377; " + tourDetails.tariff[i].cost_2);
						if ($(window).width() < 550) {
							$(".topBtnHr").removeClass ("hidden");
						}					
						
						if ($(window).width() > 767) {
							if (tourDetails.orig_fare != "0") {
								$(".getPricesBarLabel").html("Tour Starts from " + '<span class="getPricesBarOrigPrice" style="font-size: 12px; text-decoration: line-through;">&#8377;' + tourDetails.orig_fare + '</span> &#8377;' + tourDetails.tariff[i].cost_2 + " ");
							} else {
								$(".getPricesBarLabel").html("Tour Starts from &#8377; " + tourDetails.tariff[i].cost_2 + " ");
							}							
						} else {
							if (tourDetails.orig_fare != "0") {
								$(".getPricesBarLabel").html("Starts from " + '<span class="getPricesBarOrigPrice" style="font-size: 12px; text-decoration: line-through;">&#8377;' + tourDetails.orig_fare + '</span> &#8377;' + tourDetails.tariff[i].cost_2);
							} else {
								$(".getPricesBarLabel").html("Starts from &#8377; " + tourDetails.tariff[i].cost_2);
							}
							
						}					
						//alert (tourDetails.tariff[i]["cost_2"]);
						priceExists = 1;
						tempTourPrice = tourDetails.tariff[i].cost_2;
						//appendJsonLD ();
					}
				}				
			}
			
			if (priceExists == 1) {
				if (tourDetails.enable_booking == "Y") {
					$("#btnrequestQuoteBar, #btnrequestQuoteTop").addClass("hidden");
					$("#btnBookNowBar, #btnBookNowTop, .btnBookNowBar, .btnBookNowPopup").prop('href','/tour/' + itiCodeLC);
					$("#btnBookNowBar, #btnBookNowTop").text ("Book Now");
					$("#btn-download-itinerary").addClass("hidden");	
					$(".topBtnHr").addClass("hidden");	
					$(".btnBookNowBar, .btnBookNowPopup").removeClass("hidden");							
					$("#btnBookNowBar, #btnBookNowTop").removeClass("hidden");						
				} else {
					$("#btnrequestQuoteBar, #btnrequestQuoteTop").text("Send Enquiry");
				}				
			}
			
			
		}				
		
		
		function loadRatings(tourName, callback) {			
			//var tourName = itineraryData.prime_dest;
			console.log ("tour name rev ", tourName);
			tourName = tourName.replace(/ \/ /gi,":");
			tourName = tourName.replace(/&/gi,":");
			tourName = tourName.replace(/, /gi,":");
			tourName = tourName.replace(/;/gi,":");
			tourName = tourName.replace(/ /gi,"-");
			tourName = tourName.toLowerCase();

			var tempReviewContent = "";

			 $.ajax( {
				headers: {
					"service_key": "3b91cab8-926f-49b6-ba00-920bcf934c2a"
				},
				url: "https://www.trawell.in/user-services/rest/customer/get-reviews/" + tourName + "/" + reviewStart,
				type: "GET",
				success: function( jsonObj, textStatus, xhr ) {
					var ratingCount = jsonObj.review_count;
					var ratingAverage = jsonObj.rating_average;
					
					
					//alert (ratingCount);
					var ratingDetails = JSON.parse(JSON.stringify(jsonObj));
					
					if (ratingCount > 0) {
						ratingTemp = ratingAverage;
						reviewCntTemp = ratingCount;					
						//$("#tourHeadSummary").append('<span class="glyphicon glyphicon-one-fine-dot"></span>' + '<span id="rating_top" style="display: inline-block;"></span><span id="rating_top_text"></span>');
						
							$('#rating_top').rateYo({
								rating: ratingAverage,
								starWidth: "15px",
								readOnly: true
							});					
							$('#rating_top_text').html('<a href="#" class="rating_top_link" style="text-decoration: underline;">' + ratingAverage + ' / 5</a>');

						for (i=0; i<ratingDetails.reviews.length; i++) {
							var nameFirst = ratingDetails.reviews[i].name;
							nameFirst = nameFirst.charAt(0);
							tempReviewContent = tempReviewContent + '<div class="desc" style="padding-top: 15px; padding-bottom: 15px; border-bottom: 1px solid #eee;"><div class="top_review_block"><div class="user"><div class="image"><div class="profile">' + nameFirst + '</div></div>';
							tempReviewContent = tempReviewContent + '<div class="name">' + ratingDetails.reviews[i].name + '<span class="small">' + ratingDetails.reviews[i].city + '</span></div>';
							tempReviewContent = tempReviewContent + '</div><div class="right"><p class="rate"><span class="btn_rate_' + (i+1) + '"></span></p><p class="small"><time>' + ratingDetails.reviews[i].review_date + '</time></p></div></div>';
							
							if (tourName == "all"){
								tempReviewContent = tempReviewContent + '<p style="font-style: normal; font-weight: bold; ">' + ratingDetails.reviews[i].comments + '</p><span class="name small">(Travelled to ' + ratingDetails.reviews[i].tour + ')</span></div>';
							} else {
								tempReviewContent = tempReviewContent + '<p style="font-style: normal; font-weight: bold;">' + ratingDetails.reviews[i].comments + '</p></div>';
							}

						}					
						$('.reviewContent').append (tempReviewContent);
						for (i=0; i<ratingDetails.reviews.length; i++) {
							var j = i+1;
							$('.btn_rate_' + j).rateYo({
								rating: ratingDetails.reviews[i].rating,
								starWidth: "15px",
								readOnly: true
							});							
						}
							
						reviewStart = reviewStart + 5;
						if (ratingCount >= reviewStart) {
							$("#loadMoreReviews").removeClass ("hidden");
							
						} else {
							$("#loadMoreReviews").addClass ("hidden");
						}
						
					} else {
						$('.noReviews').removeClass("hidden");
						//$('#orderReviews').addClass("hidden");
						
					}
				
					if (callback) {
						//appendJsonLD (titleTemp, imgTemp, priceTemp, ratingTemp, reviewCntTemp);
					}			
				},
				error: function( xhr, textStatus, errorThrown ) {
					//alert ("download error " + $.parseJSON(xhr.responseText).message);
					console.log( "HTTP Status: " + xhr.status );
					console.log( "Error textStatus: " + textStatus );
					console.log( "Error thrown: " + errorThrown );
				}
			} );				
			
		}




		function appendJsonLD (title, img, price, rating, count) {
			var el = document.createElement('script');
			el.type = 'application/ld+json';
			var tempjsonLD = { 
				"@context": "https://schema.org",  
				"@type": "Product", 
				"name": title,
				"image": "https://www.trawell.in/images/itinerary/sm/" + img,
				"aggregateRating": {
					"@type": "AggregateRating",
					"ratingValue": rating,
					"reviewCount": count
				},				
				"offers": {
					"@type": "Offer",
					"priceCurrency": "INR",
					"price": price
				}
			}
			el.text = JSON.stringify(tempjsonLD);
			document.querySelector('head').appendChild(el);
		}	
		

		String.prototype.capitalize = function(){
			return this.replace( /(^|\s)([a-z])/g , function(m,p1,p2){ return p1+p2.toUpperCase();
			} );
		};			
		