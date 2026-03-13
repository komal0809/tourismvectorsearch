		$(document).ready(function ($) {
			//showData('.destdata');
			$('#waitmore').hide();
			$('#noDest').hide();
			$("#navbarmain").removeClass("navbar-overlap");

			if (moreFileCnt == 0) {
				$('#divloadmore').hide ();
				$(".btmAd").hide();				
			}

/* 			$(".lazy").unveil(0,function() {
			  $(this).load();
			}); */
			
			
			//$(".moreContentDiv").hide();

			// delegate calls to data-toggle="lightbox"
			$(document).delegate('*[data-toggle="lightbox"]:not([data-gallery="navigateTo"])', 'click', function(event) {
				event.preventDefault();
				return $(this).ekkoLightbox({
					onShown: function() {
						if (window.console) {
							return console.log('Checking our the events huh?');
						}
					},
					onNavigate: function(direction, itemIndex) {
						if (window.console) {
							return console.log('Navigating '+direction+'. Current item: '+itemIndex);
						}
					}
				});
			});

			$(window).on("popstate", function(e) {
				if (e.originalEvent.state !== null) {
					//alert ("process back");
				  processQryStr ();
				}
			});

			if (thisFileType == "STATE") {
				$('#typeFilter1').show ();
			} else if (thisFileType == "CITY" || thisFileType == "REG") {
				$('#typeFilter1').show ();
				$('#typeFilter2').show ();
			}

			if (thisFileType == "CITY") {
				$('#reg-sky').hide ();
				$('#reg-box').hide ();
			} else {
				$('#afl-sky').hide ();
				$('#afl-box').hide ();
			}

			if (hidePopular == "1") {
				$("#divCityGetaways").hide();
			}

			if (cityNameLC == "bangalore" || cityNameLC == "hyderabad" || cityNameLC == "chennai" || cityNameLC == "kochi" || cityNameLC == "pune" || cityNameLC == "delhi" || cityNameLC == "mumbai") {
				$("#it_" + cityNameLC + "_2Days").removeClass("hidden");
				$("#it_" + cityNameLC + "_3Days").removeClass("hidden");
				$("#it_" + cityNameLC + "_1Day").removeClass("hidden");
				$("#it_" + cityNameLC + "_all").removeClass("hidden");
				$("#" + cityNameLC + "_local").removeClass("hidden");
			} 	
			
			primeDestOrig = stateName;					

		});

		function showData(idData) {
			$('#waitmore').hide();
			if (moreFileCnt == 0) {
				$('#divloadmore').hide ();
			}
			$('#wait').fadeOut(300,function(){
				$(idData).fadeIn(300); });

		}

		function showMoreData(idData) {
			$('#waitmore').fadeOut(300,function(){
				$(idData).fadeIn(300); });
			if (isReload == 0 && moreFileCnt > loadedFilesCnt) {
				$('#divloadmore').show ();
			}
		}

	/* 	function openPopup () {
	//		$('#wait').style.display = "block";
			document.getElementById ("destdata").style.display = "none";
			$('#dialog').jqmShow();
			scrollTo(0,0);
		} */

		 function getDestTypes() {

			//aDestTypesList = sDestTypes.split(';');
			//totalDestCount = aDestTypesList.length;
			
			jsonData = $.parseJSON(sDestTypesJSON);
			totalDestCount = jsonData.length;
			setDestCount();
			if (sDestTypes == "") {			
				$('#divHeadImg').css ('background-color','#000');
			}		
		 }

		 function setDestCount() {
			if (totalDestCount > 10) {
				var newLabel = "Load more (" + (totalDestCount - (loadedFilesCnt*10 + 10)) + ")";
				$("#loadmore").text (newLabel);
				//alert (newLabel);
			}
		 }

		 function filterType(option) {

			//alert (document.location.search);
			var qStrURL;
			if (option == "type") {
				qStrURL = addUrlParam(document.location.search, 'type', $("#lstDestType").val().toLowerCase());
			} else if (option == "state") {
				qStrURL = addUrlParam(document.location.search, 'state', $("#lstDestState").val().toLowerCase());
			}
			//alert (qStrURL);

			if (isMapView == 1) {
				qStrURL = addUrlParam(qStrURL, 'view', 'map');
			} else {
				qStrURL = addUrlParam(qStrURL, 'view', 'list');
			}
			//alert (qStrURL);
			statePageCnt++;
			//selectAll ('Unselect');
			loadAllJSPs_JSON ();
			//document.location.href = document.location.pathname + qStrURL;
			history.pushState({"Page": statePageCnt}, '', document.location.pathname + qStrURL);
			var gaPath = (location.pathname+location.search).substr(1);
			ga('send', 'pageview', gaPath);
		}


		 function showHideSections (cnt) {
			//alert (cnt);
			if (cnt > 0) {

				$('#noDest').hide();
				$('#showTop').show();
				$('#showBottom').show();
				//$('#selectUnselect').show();
			} else {
				//$('#waitmore').hide();
				$('#noDest').show();
				$('#showTop').hide();
				$('#showBottom').hide();
				//$('#selectUnselect').hide();
			}
		 }


		function showFilters() {
			document.getElementById ("destdata").style.display = "block";
			document.getElementById ("lstDestType").style.display = "block";
			document.getElementById ("lstDestState").style.display = "block";
		}

		function headShowHide() {
			if (totalDestCount > 0) {
				$('#noDest').hide ();
				$('#rowDestShow').show ();
				$('#showBottom').show ();
			} else {
				$('#noDest').show ();
				$('#rowDestShow').hide ();
				$('#showBottom').hide ();
			}


			if (thisFileType == "STATE") {
				//$('#typeFilter2').hide ();
				$('#typeFilter1').show ();
			} else if (thisFileType == "CITY") {
				$('#typeFilter1').show ();
				$('#typeFilter2').show ();
			} else if (thisFileType == "CITY_TYPE") {
				//$('#typeFilter1').show ();
				$('#typeFilter2').show ();
			}

			if (moreFileCnt == 0) {
				$('#divloadmore').hide ();
			}
		}