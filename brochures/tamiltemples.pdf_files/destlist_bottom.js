	
		mapAutoComplete ();
		$(document).ready(function () {
			//$(".lazy, .lazy-wor").unveil();
			$("img.lazy, img.lazy-wor").lazyload();
			//$("img.lazy-wor").lazyload();
			$("#mapview-content").hide();
			//fixAd ("#vad-banner"); 
			
			$('.readMorePlace').click (function (e){
				e.preventDefault();
				//$(this).parent().css ("max-height","100%");
				//$(this).parent().css ("overflow","visible");
				$(this).parent().css ("overflow-y","scroll");
				$(this).css("visibility", "hidden");
			});				
			
			$('#loadmore').click (function(e) {
				var tempMoreFilePath;
				if (moreFileCnt > loadedFilesCnt) {
					$('#waitmore').show();
					$('#divloadmore').hide ();
					loadedFilesCnt ++;

					showMoreData ("#divMore"+loadedFilesCnt);
					loadedPagesCnt ++;
					statePageCnt++;

					e.preventDefault();
					//window.location.href = window.location.pathname + '#more' + loadedPagesCnt;
				}
				if (loadedFilesCnt == moreFileCnt) {
					$('#divloadmore').hide ();
				} else {
					setDestCount();
				}
				history.pushState({"Page": statePageCnt}, '', document.location.pathname + addUrlParam(document.location.search, 'more', loadedPagesCnt));
				var gaPath = (location.pathname+location.search).substr(1);
				ga('send', 'pageview', gaPath);
			});				
			
			$('#btn-mapview').on("click", function(e) {
				e.preventDefault();
				$('#btn-listview').removeClass("active");
				$('#btn-mapview').addClass("active");
				$("#listview-content").hide();
				$("#mapview-content").fadeIn();
				$("#vad-list").fadeOut();
/* 				$(window).unbind('scroll');
				$("#vad-banner").removeClass ('stick');
				fixAd ("#vad-banner-ht");
				$("#vad-banner").hide(); */
				$("#vad-banner-ht").css("padding-bottom", "50px");
				if (mapInit == 0) {
					initialize();
					mapInit = 1;
					if (isFilter == 1) loadAllJSPs_JSON ();
				}
				isMapView = 1;
				statePageCnt++;
				var tempURL = removeURLParam (document.location.search,"more");
				history.pushState({"Page": statePageCnt}, '', document.location.pathname + addUrlParam(tempURL, 'view', 'map'));
				var gaPath = (location.pathname+location.search).substr(1);
				ga('send', 'pageview', gaPath);
				//window.location.href = window.location.pathname + '#mapview';
			});

			$('#btn-listview').on("click", function(e) {
				e.preventDefault();
				$('#btn-mapview').removeClass("active");
				$('#btn-listview').addClass("active");
				$("#mapview-content").hide();
				$("#listview-content").fadeIn();
				$("#vad-list").fadeIn();
/* 				$("#vad-banner-ht").removeClass ('stick');
				$(window).unbind('scroll');
				$("#vad-banner").show();
				fixAd ("#vad-banner"); */
				$("#vad-banner-ht").css("padding-bottom", "70px");
				isMapView = 0;
				statePageCnt++;
				history.pushState({"Page": statePageCnt}, '', document.location.pathname + addUrlParam(document.location.search, 'view', 'list'));
				var gaPath = (location.pathname+location.search).substr(1);
				ga('send', 'pageview', gaPath);
				//window.location.href = window.location.pathname + '#listview';
			});

			$('#btn-clear-directions').on("click", function(e) {
				e.preventDefault();
				directionsDisplay.setMap(null);
				$('#clear-directions').addClass('hidden');
				$('#div-map-distance').addClass('hidden');
				//map_marker.setMap(map);
				map_marker = false;
				loadAllJSPs_JSON ();
				map.fitBounds(bounds);
				statePageCnt++;
				//window.location.href = RemoveParameterFromUrl (window.location.pathname,"directions");
				history.pushState({"Page": statePageCnt}, '', removeURLParam (document.location.href,"directions"));

			});

			$('.routeDist').on("click", function(e) {
				e.preventDefault();
				$("#btn-near-route").dropdown("toggle");
				var distLimit;
				var test;
				var tempLimit = $(this).attr('id');
				tempLimit = tempLimit.replace("routeDist", "");

				if (tempLimit == "All") {
					loadAllJSPs_JSON ();
				} else {
					$('#map-wait').removeClass('hidden');
					distLimit = parseInt(tempLimit);
					var tolDeg = (1 / 110.54) * distLimit;
					//alert (tolDeg);
					if (routeRerun == 1) {
						loadAllJSPs_JSON ();
					}
					routeRerun = 1;
					for (i = 0; i < newLocations.length; i++)
					{
						var tempLocation = newLocations[i].split(':');
						//alert (tempLocation[0]);
						var myPosition = new google.maps.LatLng(tempLocation[2],tempLocation[3]);
						test = 0;
						if (google.maps.geometry.poly.isLocationOnEdge(myPosition, polyline, tolDeg)) {
							for (j=0; j<(pathArr.length)/10; j++) {
								//alert ("distance  = " + google.maps.geometry.spherical.computeDistanceBetween(myPosition,pathArr[j]));
								if ((google.maps.geometry.spherical.computeDistanceBetween(myPosition,pathArr[j*10])/1000) <= distLimit) {
									//alert(tempLocation[1] + " is on route");
									test = 1;
									break;
								}
							}
							if (test == 0) {
								markers[i].setVisible(false);
							}
						} else {
							markers[i].setVisible(false);
						}
					}
					setTimeout(function(){
						$('#map-wait').addClass('hidden');
					}, 500);
				}
			});

			$('.text').keypress(function(event){
				var keycode = (event.keyCode ? event.keyCode : event.which);
				if(keycode == '13'){
					var curID = this.id;
					var curIDCode = curID.replace("dirFrom_", "");
					getDirections(curIDCode);
				}
				//event.stopPropagation();
			});

/* 			$(window).scroll(function () {
				if ($(window).width() > 100) {
					var tempHeight = $(window).scrollTop() + $(window).height();
					//alert ($('#divloadmore').offset().top + "  " + tempHeight);
					if (tempHeight >= $('#divloadmore').offset().top + 100) {
						if (moreFileCnt > loadedFilesCnt) {
							$('#loadmore').trigger("click");
						}
						//alert ("on more");
					}
				}
			}); */
			
			setCookie('user_visited_destlist', Date.now(), 1);
			setCookie('user_popup_triggerred_destlist', 0);

			// Loop detecting if user visited over 30 seconds
			if (!getCookie('user_popup_triggerred_destlist') || getCookie('user_popup_triggerred_destlist')!= 1) {
				var loopDetect = setInterval(function(){
					var TimePast = (Date.now() - getCookie('user_visited_destlist')) / 1000;
					if ($("#requestQuoteModal").hasClass("in") && (TimePast >= itPopupInt - 1 && TimePast <= itPopupInt + 1)) {
						console.log ("1", TimePast, itPopupInt);
						itPopupInt = itPopupInt + 10;
					} else if( TimePast > itPopupInt){
						//alert('Triggered');
						console.log ("2", TimePast, itPopupInt);
						itPopupSetEnquiry();
						if (primeDestOrig != "") {
							//$("#quote-destinations2").val(primeDestOrig);
						} 					
						$('#itPopup').modal('show');
						clearInterval(loopDetect);
						setCookie('user_popup_triggerred_destlist', 1);
					}
				}, 1000);
			}			

		});