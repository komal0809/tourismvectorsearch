		var itineraryStr = '<div style="display: inline-block;" ><div class="packageItem slideItem %%Dest_From%% %%Dest_Duration%%" style="display: inline-block;" id="%%Dest_Code_Orig%%_2"><div><img align="left" style="height: 25px; text-align: left;padding:0px; margin: 0px 0px -20px 0px;" class="%%Offbeat%%" src="/images/offbeat_pink2.png" /></div><div class="dest-popular-mn add-margin"><div class="text-overlap-mn topText" style="z-index: 1;"><h3 class="tourTitle"><a class="tourTarget" href="%%Dest_Link%%" target="_blank" style="text-decoration: none;color: #fff !important; font-size: 15px;">%%Dest_Name%%</a></h3></div><a class="tourTarget" href="%%Dest_Link%%" target="_blank"><img style="display: block; height:100%; width: 100%; object-fit: cover; overflow: hidden; transition:transform 0.2s linear;position: absolute; " class="img-responsive img-dest-popular lazy" src="/images/loader.gif" data-src="%%Dest_Photo_SM%%" /><div class="text-overlap-mn bottomText"><p class="">Ex-%%Dest_From%%</p></div></a></div><div class="packageOverview mn"><p class="itHighlights"><span class="tt_bottom" title="Trip Duration" style="float:left;"><img src="/images/icons/line/icon-day.png" width="20"/> %%Duration_Highlights%%</span>%%Tour_Inclusions%%</p><div class="packageOverview2"><p class="packageOverview3 tourBaseFare hidden" style="display: inline-block;float: left;"><span><a href="javascript:void(0);" class="lnkRequestPrice" data-toggle="modal" data-target="#requestQuoteModal" style="text-decoration: underline;">Request Price</a></span><span class="packageCost"></span></p><p class="packageOverview3 tourOrigFare" style="display: inline-block;float: left;"></p><a href="%%Dest_Link%%" class="btn btn-sm lnkViewDetails tourTarget" role="button" style="" target="_blank">View Details</a></div></div></div></div>';		
		var itineraryStrFinal = "";
		var inclusionsAll = '<span style="float:right;"><span class="tt_bottom" title="2* Stay"><img src="/images/icons/line/stay.png" width="20"/> &#43; </span><span class="tt_bottom" title="Travel from Your City"><img src="/images/icons/line/travel.png" width="25"/> &#43; </span><span class="tt_bottom" title="Sightseeing"><img src="/images/icons/line/sightseeing.png" width="20"/></span></span>';
		var inclusionsLocal = '<span style="float:right;"><span class="tt_bottom" title="2* Stay"><img src="/images/icons/line/stay.png" width="20"/> &#43; </span><span class="tt_bottom" title="Sightseeing"><img src="/images/icons/line/sightseeing.png" width="20"/></span></span>';
		var inclusionsDay = '<span style="float:right;"><span class="tt_bottom" title="Sightseeing"><img src="/images/icons/line/sightseeing.png" width="20"/></span></span>';
		var isGuest = 0, tourDurationList = "", tourCities = "", minFare = 0, maxFare, onlyCab = "N", mode = "User", windowpos, windowht;		

		function fixAd (el) {
			var ad = $(el);
			var ispos = 0;
			var begin = 1;
			var pos;


			$(window).scroll(function() {
				if (begin == 1) {pos = ad.offset().top;begin = 0;}
				
				//console.log (pos);			
				windowpos = $(window).scrollTop();
				windowht = $(window).height();
				//console.log (windowpos);
				
				if (ispos == 0 && windowpos > pos + 100 && $(window).width() > 992 && (windowpos + $(window).height() < $(document).height() - 450) ) {
					//alert ("Win "+windowpos+"  ad "+pos);
					ad.addClass("stick");
					ispos = 1;
				} else if (ispos == 1 && $(window).width() > 992 && (windowpos < pos+100 || (windowpos + $(window).height() > $(document).height() - 450))) {
					ad.removeClass("stick");
					ispos = 0;
				}
			});		
		}	

		
		 function loadAllJSPs () {
			 if ($("#lstDestFilter").length) {
				$("#lstDestFilter").select2("val", "");
			 }
			
			isDestNameFilter = 0;
			$('#divloadmore').hide ();
			loadedFilesCnt = moreFileCnt;
			var nDestCount = 0;
			var nDestCount2 = 0;
			var sFilter2;
			isFilter = 0;
			//$('#destdataMore').hide();
			//$('#waitmore').show();
			$('.moreContentDiv').show ();
			var sTypeSelected = ':' + $("#lstDestType").val();	
			if (sTypeSelected == ":ALL" || sTypeSelected == ":") {
				sTypeSelected = ":";
				$('.moreContentDiv').hide ();
			}
			
			if ($('#lstDestState').length > 0 && $('#lstDestState').is(':visible')) {
				if ($('#lstDestState').val() == "ALL") {
					sFilter2 = '-';
				} else {
					sFilter2 = '-' + $('#lstDestState').val();
				}
			} else if ($('#lstDestMode').length) {
				if ($('#lstDestMode').val() == "ALL") {
					sFilter2 = '-';
				} else {
					sFilter2 = '-' + $('#lstDestMode').val();
				}				
			} else {
				sFilter2 = ":";
			}
			
			for (var nTempCnt = 0; nTempCnt < aDestTypesList.length; nTempCnt ++){
				//alert (sTypeSelected);
				var sTempDest = aDestTypesList[nTempCnt].split(':');
				if ($("#" + sTempDest[0] + "_2").length) {
					if (aDestTypesList[nTempCnt].indexOf(sTypeSelected) == -1 || aDestTypesList[nTempCnt].indexOf(sFilter2) == -1) {
						$("#" + sTempDest[0] + "_2").hide();
						$("#" + sTempDest[0] + "_3").hide();
						isFilter = 1;
						if (mapInit == 1) {
							markers[nTempCnt].setVisible(false);
						}					
					} else {
						nDestCount ++;
						$("#" + sTempDest[0] + "_2").show();
						$("#" + sTempDest[0] + "_3").show();
						//$("#chk_" + sTempDest[0]).show();		
						if (mapInit == 1) {
							markers[nTempCnt].setVisible(true);
						}					
					}
				}
			}
			//scrollPage();
			$(".lazy").unveil();
			if (isFilter == 1) {			
				$('.ct_banner').hide();
			} else {
				$('.ct_banner').show();
			}		
			//$('.morePageTopAd').addClass('hidden');	
			showHideSections (nDestCount);
			statePageCnt++;
			$('#waitmore').hide();
			history.pushState({"Page": statePageCnt}, '', removeURLParam (document.location.href,"more"));
			//window.location.href = window.location.pathname + '#type-' + $("#lstDestType").val().toLowerCase();
			$(".inContentAd").hide();

		 } 				
		
		 function loadAllJSPs_JSON () {
			$('#divloadmore').hide ();
			loadedFilesCnt = moreFileCnt;
			var nDestCount = 0;
			var nDestCount2 = 0;
			var destTypeTemp, destStateTemp;
			isFilter = 0;
			var sStateSelected;
			//$('#destdataMore').hide();
			//$('#waitmore').show();
			$('.moreContentDiv').show ();
			var sTypeSelected = $('#lstDestType').val();
			if (typeof pageType != 'undefined' && pageType != "DestList") {
				sStateSelected = "ALL";
				$("#lstDestFilter").select2("val", "");
			} else {
				sStateSelected = $('#lstDestState').val();
			}
			
			//sStateSelected = $('#lstDestState').val();
			
			if (sTypeSelected == "ALL" || sTypeSelected == "") {
				sTypeSelected = ".*";
			}
			if (sStateSelected == "ALL" || sStateSelected == "") {
				sStateSelected = ".*";
			}			
			var nTempCnt = 0;
			$.each(jsonData, function(key,value) {

					//if ((sTypeSelected == "ALL" || value.destType.match(/sTypeSelected/i)) && (sStateSelected == "ALL" || value.destState.match(/sStateSelected/i))) {
					//alert (value.destType.match(/(WF)/));
					if (value.destType.match(new RegExp(sTypeSelected, "i")) && value.destState.match(new RegExp(sStateSelected, "i"))) {
						nDestCount ++;
						$("#" + value.destCode + "_2").show();
						if (mapInit == 1) {
							markers[nTempCnt].setVisible(true);
						}						
					} else {
						$("#" + value.destCode + "_2").hide();
						isFilter = 1;
						if (mapInit == 1) {
							markers[nTempCnt].setVisible(false);
						}																
					}
				nTempCnt++;
			});
			
			//scrollPage();
			$(".lazy").unveil();
			if (isFilter == 1) {			
				$('.ct_banner').hide();
			} else {
				$('.ct_banner').show();
			}
			//alert (nDestCount);
			showHideSections (nDestCount);
			statePageCnt++;
			$('#waitmore').hide();
			history.pushState({"Page": statePageCnt}, '', removeURLParam (document.location.href,"more"));
			$(".inContentAd").hide();
		}
		
		
		function populateDestFilter() {
			newLocations = locations.split(';');
			for (i = 0; i < newLocations.length; i++)
			{  
				var tempLocation = newLocations[i].split(':');		
				$('#lstDestFilter').append($('<option>', { 
					value: tempLocation[0],
					text : tempLocation[1] 
				}));
			}
			
			$("#lstDestFilter").select2({
				placeholder: "Filter by Place Name", 
				allowClear: true
			});
		}	
		
		
		function processDestFilter () {
			if ($("#lstDestFilter").val() == "") {	
				$('.moreContentDiv').hide ();
				isDestNameFilter = 0;
				for (var nTempCnt = 0; nTempCnt < aDestTypesList.length; nTempCnt ++){
					var sTempDest = aDestTypesList[nTempCnt].split(':');
					$("#" + sTempDest[0] + "_2").show();
					$("#" + sTempDest[0] + "_3").show();
					if (mapInit == 1) {
						markers[nTempCnt].setVisible(true);
					}
				}
				history.pushState({"Page": statePageCnt}, '', document.location.pathname + addUrlParam(document.location.search, 'destfilter', 'all'));
				var gaPath = (location.pathname+location.search).substr(1);
				ga('send', 'pageview', gaPath);				
			} else {
				$('.moreContentDiv').show ();
				isDestNameFilter = 1;
				selectedDestFilter = $("#lstDestFilter").val();
				for (var nTempCnt = 0; nTempCnt < aDestTypesList.length; nTempCnt ++){
					var sTempDest = aDestTypesList[nTempCnt].split(':');
					if (selectedDestFilter == sTempDest[0]) {
						$("#" + sTempDest[0] + "_2").show();
						$("#" + sTempDest[0] + "_3").show();
						if (mapInit == 1) {
							markers[nTempCnt].setVisible(true);
						}
					} else {
						$("#" + sTempDest[0] + "_2").hide();
						$("#" + sTempDest[0] + "_3").hide();
						if (mapInit == 1) {
							markers[nTempCnt].setVisible(false);
						}
					}
				}
				history.pushState({"Page": statePageCnt}, '', document.location.pathname + addUrlParam(document.location.search, 'destfilter', '1'));
				var gaPath = (location.pathname+location.search).substr(1);
				ga('send', 'pageview', gaPath);		
				//scrollPage();
				$(".lazy").unveil();
			}
			$('#noDest').hide ();
		}			
		
		function processDestFilter_JSON () {
			var nTempCnt;
			if ($("#lstDestFilter").val() == "") {	
				$('.moreContentDiv').hide ();
				isDestNameFilter = 0;
				nTempCnt = 0;
				$.each(jsonData, function(key,value) {
					//var sTempDest = aDestTypesList[nTempCnt].split(':');
					$("#" + value.destCode + "_2").show();
					$("#" + value.destCode + "_3").show();
					if (mapInit == 1) {
						markers[nTempCnt].setVisible(true);
					}
					nTempCnt++;
				});
				history.pushState({"Page": statePageCnt}, '', document.location.pathname + addUrlParam(document.location.search, 'destfilter', 'all'));
				var gaPath = (location.pathname+location.search).substr(1);
				ga('send', 'pageview', gaPath);				
			} else {
				$('.moreContentDiv').show ();
				isDestNameFilter = 1;
				selectedDestFilter = $("#lstDestFilter").val();
				nTempCnt = 0;
				$.each(jsonData, function(key,value) {
					//var sTempDest = aDestTypesList[nTempCnt].split(':');
					if (selectedDestFilter == value.destCode) {
						$("#" + value.destCode + "_2").show();
						$("#" + value.destCode + "_3").show();
						if (mapInit == 1) {
							markers[nTempCnt].setVisible(true);
						}
					} else {
						$("#" + value.destCode + "_2").hide();
						$("#" + value.destCode + "_3").hide();
						if (mapInit == 1) {
							markers[nTempCnt].setVisible(false);
						}
					}
					nTempCnt++;
				});
				history.pushState({"Page": statePageCnt}, '', document.location.pathname + addUrlParam(document.location.search, 'destfilter', '1'));
				var gaPath = (location.pathname+location.search).substr(1);
				ga('send', 'pageview', gaPath);		
				//scrollPage();
				$(".lazy").unveil();
			}
			$('#noDest').hide ();
		}			
		
		
		function getBase64Image(img) {

			var canvas = document.createElement("canvas");

			canvas.width = img.width;
			canvas.height = img.height;
			var ctx = canvas.getContext("2d");

			ctx.drawImage(img, 0, 0);

			var dataURL = canvas.toDataURL("image/jpeg");

			return dataURL.replace(/^data:image\/(png|jpg);base64,/, "");

		}		
		
		function scrollPage() {
			$('html, body').animate({scrollTop: ($(window).scrollTop() + 1) + 'px'}, 300);
		}
		
		function Undo_scrollPage() {
			$('html, body').animate({scrollTop: ($(window).scrollTop() - 1) + 'px'}, 300);
		}	
		
		function shrink() {
		  var rslt = $('a .at-icon-wrapper').css ( { padding: 0, width: '32px', height: '32px' } );
		  $('#at-custom-sidebar').css ( { width: '40px' } );
		  $('a .at-icon-wrapper .at-icon').css ( { width: '20px', height: '20px' } );
		  $('a .at-icon-wrapper .at-icon').attr ("viewBox","0 0 40 40");
		  $('.at-custom-sidebar-counter').css ( { width: '30px' } );
		  
		  //console.log (rslt.length, rslt);  // uncomment this if you want to debug
		  if (rslt.length == 0)
			setTimeout (shrink, 500);
		}		
		
		
		function loadTourList () {
			tourDurationList = "";
			var primeDest = primeDestOrig;	
			primeDestOrig = primeDestOrig.replace(new RegExp(";", 'g')," / ");
			if (primeDestOrig == "All") {
				$(".toursPopularTitle").html("Most Popular Domestic Tour Packages");
			} else {
				$(".toursPopularTitle").html("Most Popular " + primeDestOrig + " Tour Packages");
			}
			
			primeDest = primeDest.replace(new RegExp(" ", 'g'),"-");
			primeDest = primeDest.replace(new RegExp(";", 'g'),"&");
			primeDest = primeDest.toLowerCase();
			//alert (primeDest);
			 $.ajax( {
				headers: {
					"service_key": "3b91cab8-926f-49b6-ba00-920bcf934c2a"
				},
				url: "https://www.trawell.in/user-services/rest/customer/get-tour-list/" + primeDest,
				type: "GET",
				success: function( jsonObj, textStatus, xhr ) {
					var tourList = JSON.parse(JSON.stringify(jsonObj));
					var destDurationTemp;
					for (i=0; i<tourList.tour_list.length; i++) {
						if (itDestList == "") {
							itDestList = tourList.tour_list[i]["it_code"];
						} else {
							itDestList = itDestList + ";" + tourList.tour_list[i]["it_code"];
						}
						
						var itineraryStrTemp = itineraryStr;
						itineraryStrTemp = itineraryStrTemp.replace ("%%Dest_Code_Orig%%",tourList.tour_list[i]["it_code"]);
						var tempTourLink = "/tour/" + tourList.tour_list[i]["it_code"].toLowerCase();
						itineraryStrTemp = itineraryStrTemp.replace (new RegExp("%%Dest_Link%%", 'g'),tourList.tour_list[i]["it_url"].toLowerCase());
						var tempImage = tourList.tour_list[i]["it_image"];

						itineraryStrTemp = itineraryStrTemp.replace ("%%Dest_Name%%",tourList.tour_list[i]["it_title"]);
						itineraryStrTemp = itineraryStrTemp.replace (new RegExp("%%Dest_From%%", 'g'),tourList.tour_list[i]["it_fromdest"]);
						var duration = parseInt(tourList.tour_list[i]["it_duration"]);
						

						if (tourList.tour_list[i]["it_type"] == "O") {
							itineraryStrTemp = itineraryStrTemp.replace ("%%Dest_Photo_SM%%", "/images/offbeat/" + tempImage);
							destDurationTemp = "2D";
							itineraryStrTemp = itineraryStrTemp.replace ("%%Duration_Highlights%%", "2-3 Days");
							itineraryStrTemp = itineraryStrTemp.replace ("%%Tour_Inclusions%%",inclusionsAll);
							itineraryStrTemp = itineraryStrTemp.replace ("%%Dest_Duration%%","2D 3D");
							itineraryStrTemp = itineraryStrTemp.replace ("%%Offbeat%%","");
						} else if (duration > 1) {
							tempImage = tempImage.replace(".jpg","_sm.jpg");
							if (tourList.tour_list[i]["it_type"] == "I") {
								itineraryStrTemp = itineraryStrTemp.replace ("%%Dest_Photo_SM%%", "/images/int/sm/" + tempImage);	
							} else {
								itineraryStrTemp = itineraryStrTemp.replace ("%%Dest_Photo_SM%%", "/images/itinerary/sm/" + tempImage);	
							}
													
							destDurationTemp = tourList.tour_list[i]["it_duration"] + "D";
							itineraryStrTemp = itineraryStrTemp.replace ("%%Duration_Highlights%%", duration + "D/" + (duration - 1) + "N");
							if (tourList.tour_list[i]["it_type"] == "D") {
								itineraryStrTemp = itineraryStrTemp.replace ("%%Tour_Inclusions%%",inclusionsLocal);
							} else {
								itineraryStrTemp = itineraryStrTemp.replace ("%%Tour_Inclusions%%",inclusionsAll);
							}						
							itineraryStrTemp = itineraryStrTemp.replace ("%%Dest_Duration%%",duration+"D");
							itineraryStrTemp = itineraryStrTemp.replace ("%%Offbeat%%","hidden");
						} else {
							tempImage = tempImage.replace(".jpg","_sm.jpg");
							itineraryStrTemp = itineraryStrTemp.replace ("%%Dest_Photo_SM%%", "/images/itinerary/sm/" + tempImage);							
							destDurationTemp = tourList.tour_list[i]["it_duration"] + "D";
							itineraryStrTemp = itineraryStrTemp.replace ("%%Duration_Highlights%%", "Day Trip");
							itineraryStrTemp = itineraryStrTemp.replace ("%%Tour_Inclusions%%",inclusionsDay);	
							itineraryStrTemp = itineraryStrTemp.replace ("%%Dest_Duration%%",duration+"D");
							itineraryStrTemp = itineraryStrTemp.replace ("%%Offbeat%%","hidden");
						}	

						if (tourDurationList.indexOf (destDurationTemp) == -1) {
							tourDurationList = tourDurationList + ":" + destDurationTemp;
						} 
						
						if (tourCities.indexOf (tourList.tour_list[i]["it_fromdest"]) == -1) {
							tourCities = tourCities + ":" + tourList.tour_list[i]["it_fromdest"];
						}
						
						
						itineraryStrFinal = itineraryStrFinal + itineraryStrTemp;

					}
					
					if (tourList.tour_list.length > 0) {
						$("#mainDestinations_It").html (itineraryStrFinal);
						$(".tourSuggessions").removeClass ("hidden");
						//alert (itDestList);
						$(".lazy").unveil();
						loadFares (tourList.tour_list);	
						setFilters ();
						//packageQuery ();
					}
					
				},
				error: function( xhr, textStatus, errorThrown ) {
					//alert ("tour list error " + $.parseJSON(xhr.responseText).message);
					console.log( "HTTP Status: " + xhr.status );
					console.log( "Error textStatus: " + textStatus );
					console.log( "Error thrown: " + errorThrown );
				}
			} );				
			
		}
		

		function setFilters () {
			var aTourDuration = tourDurationList.split(':');
			var aTourCities = tourCities.split(':');
			var durationText, TempdurationText;
			
			aTourDuration.sort();

			$('#lstTourDuration').children('option:not(:first)').remove();
			$('#lstTourCity').children('option:not(:first)').remove();

			for (var i=1; i<aTourDuration.length; i++) {
				if (aTourDuration[i] == "1D"){
					durationText = "Day Trip";
				} else {
					TempdurationText = aTourDuration[i].replace("D","");
					TempdurationText = parseInt(TempdurationText);
					durationText = TempdurationText + " Days / " + (TempdurationText - 1) + " Nights";
				}
				$('#lstTourDuration').append($('<option>', { 
					value: aTourDuration[i],
					text : durationText
				}));				
			}
			
			for (i=1; i<aTourCities.length; i++) {
				$('#lstTourCity').append($('<option>', { 
					value: aTourCities[i],
					text : aTourCities[i] 
				}));				
			}

			$("#lstTourDuration").select2({
				placeholder: "Trip Duration", 
				allowClear: true
			});	

			$("#lstTourCity").select2({
				placeholder: "Starting City", 
				allowClear: true
			});			
			
		}
		
		function filterPackages (filterType) {
			//$(".packageItem.slideItem").addClass ("hidden");
			$(".packageItem.slideItem").parent().addClass ("hidden");
			var filterValue1 = "";
			var filterValue2 = "";
			var filterType = ".packageItem.slideItem";

			if ($("#lstTourCity").val() != "") {
				filterValue1 = "." + $("#lstTourCity").val();
			}	
			
			if ($("#lstTourDuration").val() != "") {
				filterValue2 = "." + $("#lstTourDuration").val();
			}		

			filterType = filterType + filterValue1 + filterValue2;

			//$(filterType).removeClass ("hidden");
			$(filterType).parent().removeClass ("hidden");
			$(".lazy").unveil();

			
		}

		function getRatings(tourName, callback) {			
			//var tourName = itineraryData.prime_dest;
		//	alert (tourName);
			tourName = tourName.replace(/, /gi,":");
			tourName = tourName.replace(/;/gi,":");
			tourName = tourName.replace(/ /gi,"-");			
			tourName = tourName.toLowerCase();

			var tempReviewContent = "";
			 $.ajax( {
				headers: {
					"service_key": "3b91cab8-926f-49b6-ba00-920bcf934c2a"
				},
				url: "https://www.trawell.in/user-services/rest/customer/get-reviews/" + tourName + "/1",
				type: "GET",
				success: function( jsonObj, textStatus, xhr ) {
					if (jsonObj.review_count > 0) {
						reviewCntTemp = jsonObj.review_count;
						ratingTemp = jsonObj.rating_average;
					}
					//alert (reviewCntTemp);
					if (callback) {
						appendJsonLD (titleTemp, imgTemp, priceTemp, ratingTemp, reviewCntTemp);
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



		// Define cookie functions
		function setCookie(cname, cvalue, exdays) {
			var d = new Date();
			d.setTime(d.getTime() + (exdays*24*60*60*1000));
			//d.setTime(d.getTime() + (exdays*60*1000));
			var expires = "expires="+d.toUTCString();
			document.cookie = cname + "=" + cvalue + "; " + expires + ';path=/';
		}

		function getCookie(cname) {
			var name = cname + "=";
			var ca = document.cookie.split(';');
			for(var i = 0; i < ca.length; i++) {
				var c = ca[i];
				while (c.charAt(0) == ' ') {
					c = c.substring(1);
				}
				if (c.indexOf(name) == 0) {
					return c.substring(name.length, c.length);
				}
			}
			return "";
		}
		
		function getQueryVariable(variable) {
			var query = window.location.search.substring(1);
			var vars = query.split('&');
			for (var i = 0; i < vars.length; i++) {
				var pair = vars[i].split('=');
				if (decodeURIComponent(pair[0]) == variable) {
					return decodeURIComponent(pair[1]);
				}
			}
			return null;
		}	

		
		function insertPartnerLog (aid) {
			
			var partnerLogData = {
				"aid": aid,
				"url": window.location.origin + window.location.pathname
			};
			
			partnerLogData = JSON.stringify(partnerLogData);
			console.log (partnerLogData);

			$.ajax( {
				headers: {
					"service_key": "3b91cab8-926f-49b6-ba00-920bcf934c2a"
				},
				url: "https://www.trawell.in/user-services/rest/customer/insert-partner-log/",
				type: "POST",
				dataType: "json",
				data: partnerLogData,
				success: function( jsonObj, textStatus, xhr ) {
					//alert ("added new order");
				},
				error: function( xhr, textStatus, errorThrown ) {
					//alert ("error " + $.parseJSON(xhr.responseText).message);
						console.log( "HTTP Status: " + xhr.status );
						console.log( "Error textStatus: " + textStatus );
						console.log( "Error thrown: " + errorThrown );					
				}
			} );
			
		}
		
		
		$(function(){
			var aid = getQueryVariable("aid");
			//alert (aid);
			if (aid != null) {
				setCookie ("aid",aid, 7);
				insertPartnerLog (aid);
			}
			
			//alert (getCookie("aid"));
			
			$.attrHooks['viewbox'] = {
				set: function(elem, value, name) {
					elem.setAttributeNS(null, 'viewBox', value + '');
					return value;
				}
			};			
			
			setTimeout (shrink, 500);			
		});
		
		function itPopupSetEnquiry() {
			//alert ("1");
		}
		
		function loadFares_Old (callback) {
			var tourInputs_JSON = {"tour_codes": itDestList};
			tourInputs_JSON = JSON.stringify(tourInputs_JSON);
			console.log (tourInputs_JSON);
			 $.ajax( {
				headers: {
					"service_key": "3b91cab8-926f-49b6-ba00-920bcf934c2a"
				},
				url: "https://www.trawell.in/user-services/rest/customer/get-base-fare/",
				type: "POST",
				dataType: "json",
				data: tourInputs_JSON,				
				success: function( jsonObj, textStatus, xhr ) {
					var baseFareDetails = JSON.parse(JSON.stringify(jsonObj));
					for (i=0; i<baseFareDetails.base_fare_list.length; i++) {
						if (baseFareDetails.base_fare_list[i].base_fare != "0") {
							//$("#" + baseFareDetails.base_fare_list[i].tour_code + "_2").removeClass("hidden");
							if (baseFareDetails.base_fare_list[i].orig_fare != "0") {
								$("#" + baseFareDetails.base_fare_list[i].tour_code + "_2 .tourBaseFare").html('<span class="packageCostOrig" style="text-decoration: line-through; color: #A0A0A0;">&#8377;' + baseFareDetails.base_fare_list[i].orig_fare + '</span>' + ' <span class="packageCost">&#8377;' + baseFareDetails.base_fare_list[i].base_fare + '</span>');							
							} else {
								$("#" + baseFareDetails.base_fare_list[i].tour_code + "_2 .tourBaseFare").html('<span class="packageCost">&#8377;' + baseFareDetails.base_fare_list[i].base_fare + '</span>');
							}
							//alert (baseFareDetails.base_fare_list[i].tour_code.substr(6,1));
							if (baseFareDetails.base_fare_list[i].operation_type == "Q") {
								//alert ("1");
								$("#" + baseFareDetails.base_fare_list[i].tour_code + "_2 a").attr('href','javascript:void(0);');
								$("#" + baseFareDetails.base_fare_list[i].tour_code + "_2 a").attr('data-toggle','modal');
								$("#" + baseFareDetails.base_fare_list[i].tour_code + "_2 a").attr('data-target','#requestQuoteModal');								
							} else if (baseFareDetails.base_fare_list[i].operation_type == "I" && baseFareDetails.base_fare_list[i].tour_code.substr(5,1) != "O" && baseFareDetails.base_fare_list[i].tour_code.substr(5,1) != "Z") {
								//$("#" + baseFareDetails.base_fare_list[i].tour_code + "_2 a").attr('href','/tour/' + baseFareDetails.base_fare_list[i].tour_code.toLowerCase());
								$("#" + baseFareDetails.base_fare_list[i].tour_code + "_2 .tourTarget").attr('href','/tour/' + baseFareDetails.base_fare_list[i].tour_code.toLowerCase());
								$("#" + baseFareDetails.base_fare_list[i].tour_code + "_2 .tpTarget").attr('href','/tour/' + baseFareDetails.base_fare_list[i].tour_code.toLowerCase() + '?tp=y');
								$("#" + baseFareDetails.base_fare_list[i].tour_code + "_2 .tourTargetPartner").attr('href','/partners/tour/' + baseFareDetails.base_fare_list[i].tour_code.toLowerCase());
							}
							$("#" + baseFareDetails.base_fare_list[i].tour_code + "_2 .tourItineraryPartner").attr('href','/partners/itinerary/' + baseFareDetails.base_fare_list[i].tour_code.toLowerCase());

							if (mode == "Partner" && localStorage.getItem('afUserID') !== null) {
								$("#" + baseFareDetails.base_fare_list[i].tour_code + "_2 .tourTargetAff").attr('href','/tour/' + baseFareDetails.base_fare_list[i].tour_code.toLowerCase() + '?aid=' + localStorage.getItem('afAID'));
							}
							
							if (minFare == 0) {
								minFare = baseFareDetails.base_fare_list[i].base_fare;
							} else if (baseFareDetails.base_fare_list[i].base_fare < minFare) {
								minFare = baseFareDetails.base_fare_list[i].base_fare;
							}
							
						}
					}
					$(".tourBaseFare").removeClass ("hidden");
					
					if (callback) {
						priceTemp = minFare;
						if (tourPartsExist > 0) {
							loadRatings(destName, appendJsonLD);
						} else {
							loadRatings(tourCodeOrig, appendJsonLD);
						}
						
					}					
					
				},
				error: function( xhr, textStatus, errorThrown ) {
					//alert ("download error " + $.parseJSON(xhr.responseText).message);
					console.log( "HTTP Status: " + xhr.status );
					console.log( "Error textStatus: " + textStatus );
					console.log( "Error thrown: " + errorThrown );
				}
			});		
		}	
		
		
		
		function loadFares (tourdata, callback) {
			var tourInputs_JSON = {"tour_codes": itDestList};
			tourInputs_JSON = JSON.stringify(tourInputs_JSON);
			//console.log (tourInputs_JSON);
			 $.ajax( {
				headers: {
					"service_key": "3b91cab8-926f-49b6-ba00-920bcf934c2a"
				},
				url: "/lists/stay-cat.json",
				type: "GET",
				success: function( jsonObj, textStatus, xhr ) {
					var baseFareDetails = tourdata;
					//console.log (baseFareDetails.length);
					for (i=0; i<baseFareDetails.length; i++) {
						if (baseFareDetails[i].base_fare != "0") {
							//$("#" + baseFareDetails[i].it_code + "_2").removeClass("hidden");
							if (baseFareDetails[i].orig_fare != "0") {
								$("#" + baseFareDetails[i].it_code + "_2 .tourBaseFare").html('<span class="packageCostOrig" style="text-decoration: line-through; color: #A0A0A0;">&#8377;' + baseFareDetails[i].orig_fare + '</span>' + ' <span class="packageCost">&#8377;' + baseFareDetails[i].base_fare + '</span>');							
							} else {
								$("#" + baseFareDetails[i].it_code + "_2 .tourBaseFare").html('<span class="packageCost">&#8377;' + baseFareDetails[i].base_fare + '</span>');
							}
							//console.log (baseFareDetails[i].base_fare);
							if (baseFareDetails[i].operation_type == "Q") {
								$("#" + baseFareDetails[i].it_code + "_2 a").attr('href','javascript:void(0);');
								$("#" + baseFareDetails[i].it_code + "_2 a").attr('data-toggle','modal');
								$("#" + baseFareDetails[i].it_code + "_2 a").attr('data-target','#requestQuoteModal');								
							} else if (baseFareDetails[i].operation_type == "I" && baseFareDetails[i].it_code.substr(5,1) != "O" && baseFareDetails[i].it_code.substr(5,1) != "Z") {
								//$("#" + baseFareDetails[i].it_code + "_2 a").attr('href','/tour/' + baseFareDetails[i].it_code.toLowerCase());
								$("#" + baseFareDetails[i].it_code + "_2 .tourTarget").attr('href','/tour/' + baseFareDetails[i].it_code.toLowerCase());
								$("#" + baseFareDetails[i].it_code + "_2 .tpTarget").attr('href','/tour/' + baseFareDetails[i].it_code.toLowerCase() + '?tp=y');
								$("#" + baseFareDetails[i].it_code + "_2 .tourTargetPartner").attr('href','/partners/tour/' + baseFareDetails[i].it_code.toLowerCase());
							}
							$("#" + baseFareDetails[i].it_code + "_2 .tourItineraryPartner").attr('href','/partners/itinerary/' + baseFareDetails[i].it_code.toLowerCase());

							if (mode == "Partner" && localStorage.getItem('afUserID') !== null) {
								$("#" + baseFareDetails[i].it_code + "_2 .tourTargetAff").attr('href','/tour/' + baseFareDetails[i].it_code.toLowerCase() + '?aid=' + localStorage.getItem('afAID'));
							}
							
							if (minFare == 0) {
								minFare = baseFareDetails[i].base_fare;
							} else if (baseFareDetails[i].base_fare < minFare) {
								minFare = baseFareDetails[i].base_fare;
							}
							
						}
					}
					$(".tourBaseFare").removeClass ("hidden");
					
					if (callback) {
						priceTemp = minFare;
						if (tourPartsExist > 0) {
							loadRatings(destName, appendJsonLD);
						} else {
							loadRatings(tourCodeOrig, appendJsonLD);
						}
						
					}
				}
			 });

		}			


	function randNum () {
		var min = 1111111111,
			max = 3333333333,
			rnd;

		//rnd = Math.floor(Math.random() * (max - min + 1)) + min;	
		
		rnd = Math.floor(Math.random() * max +  Math.random() * min);			
			
		var uid = Math.floor(new Date().valueOf() / 1000);
		console.log (uid + rnd);

		return uid + rnd;
	}		