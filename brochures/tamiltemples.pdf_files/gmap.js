		
		bounds = new google.maps.LatLngBounds();
		if (destLatLang == 0) {
			destLatLang = new google.maps.LatLng(destLat,destLong);
		}
		
		
		var polyline = new google.maps.Polyline({
		  path: [],
		  strokeColor: '#FF0000',
		  strokeWeight: 2,
          strokeOpacity: 0.7,
          editable: true,
          draggable: true		  
		});
		var bounds1 = new google.maps.LatLngBounds();
		var pathArr = [];
		var myOptions;
		directionsService = new google.maps.DirectionsService();
		directionsDisplay = new google.maps.DirectionsRenderer({
			suppressMarkers: false,
			draggable: true
		});	
		var infowindow = new google.maps.InfoWindow();
		var im = 'https://www.trawell.in/images/bluecircle.png';

	  function initialize() {
		var mapZoom = 8;
		if (isRoute == 2) {
			mapZoom = 5;
		}

		myOptions = {
		  center: destLatLang,
		  zoom: mapZoom,
		  mapTypeId: google.maps.MapTypeId.ROADMAP
		};
								  
		map = new google.maps.Map(document.getElementById("map-canvas"),
			myOptions);
			var pinColor = "008000";
			var pinImage = new google.maps.MarkerImage("https://maps.google.com/mapfiles/ms/icons/blue-dot.png",
				null,
				null,
				null,
				new google.maps.Size(50, 50));			
		var marker = new google.maps.Marker({  
			  map: map, 
			  title: destGeoLoc, 
			  position: destLatLang,
			  icon: pinImage
			});
		var infowindow = new google.maps.InfoWindow();			
		var content = '<div class="col-sm-12" style="overflow:hidden;"><span class="destTitle">' + destGeoLoc + '</span></div>';
		//alert (content);
		google.maps.event.addListener(marker, 'click', (function(marker,content,infowindow) {
			return function() {
			  infowindow.setContent(content);
			  infowindow.open(map, marker);
			};
		})(marker,content,infowindow));
		
		destMarker = marker;
		geocoder = new google.maps.Geocoder();
		//directionsDisplay.setMap(map);
		
		$(".lazy").attr('width','150px');
		$(".lazy").trigger("unveil");
		if (isPlaceMap == 0) {
			setMarkers(map,locations);
			map.fitBounds(bounds);
		}
		if (isRoute == 2) {
			marker.setVisible(false);
		}
	  }

	function setMarkers(map,locations){

		  var marker, i;
		  markers = [];
		//alert (locations[0]);
		newLocations = locations.split(';');
		//alert (newLocations.length);
		for (i = 0; i < newLocations.length; i++)
		{  
			var tempLocation = newLocations[i].split(':');

	/* 		 var point_code = locations[i][0];
			 var point_name = locations[i][1];
			 var lat = locations[i][2];
			 var long = locations[i][3]; */
			 var point_code = tempLocation[0];
			 var point_name = tempLocation[1];
			 var lat = tempLocation[2];
			 var long = tempLocation[3];
			 var isprime = tempLocation[4];


			 //alert (tempLocation[0]);
			 latlngset = new google.maps.LatLng(lat, long);
			var pinPrimeImg = new google.maps.MarkerImage("https://maps.google.com/mapfiles/kml/paddle/red-stars.png",
				null,
				null,
				null,
				new google.maps.Size(40, 40));		 

			if (isprime == "PRIME") {
			  var marker = new google.maps.Marker({  
				map: map, title: point_name , position: latlngset, icon: pinPrimeImg 
			  });
			} else {		  
			  var marker = new google.maps.Marker({  
				map: map, title: point_name , position: latlngset  			
			  });
			}
					//markers.push(marker);
					//map.setCenter(marker.getPosition());
			  bounds.extend(marker.position);
			  
			  if (dirFromList == 1 && dirListDestCode == point_code) {
				prev_marker = marker;
				isMarkerSet = 1;
			  }

			  var infowindow = new google.maps.InfoWindow();
			  
			  var content = "";
			  var pageCount;
			//alert ("1");
			  //var content = '<div class="col-sm-12 infoBox destContentMain" id="' + point_code + '_info">' + $("#"+point_code+"_2").html() + '</div>';

			  google.maps.event.addListener(marker,'click', (function(marker,content,infowindow,point_code, i){ 
					return function() {
						if (prev_infowindow) prev_infowindow.close();
					   
						prev_infowindow = infowindow;
						prev_marker = marker;
						isMarkerSet = 1;
						if (isRoute == 1) {
							$('#map-wait').removeClass('hidden');
							//alert (point_code);
							pageCount = Math.floor((i)/100);
							pageURL = "/DestList/routes/driving-route/More" + pageCount + ".jsp #" + point_code + "_2";
							//alert ("count " + i + " " + (i+1)/100 + " " + pageCount + " " + pageURL);
							$('#tempDiv').load(pageURL, function( response, status, xhr ) {							 
								//alert ($('#tempDiv').html());
								$("img").trigger ("unveil");
								infowindow.setContent('<div class="col-sm-12 infoBox destContentMain" id="' + point_code + '_info">' + $("#" + point_code + "_2").html() + '</div>');																	
								infowindow.open(map,marker);
								$('#map-wait').addClass('hidden');
								$(".lazy").unveil();								
								mapAutoComplete("dirFrom_"+point_code);
								$('#btn-clear-directions').addClass('hidden');								
							});							

						} else {
							infowindow.setContent('<div class="col-sm-12 infoBox destContentMain" id="' + point_code + '_info">' + $("#"+point_code+"_2").html() + '</div>');
							infowindow.open(map,marker);
						   mapAutoComplete("dirFrom_"+point_code);
						   $('#btn-clear-directions').addClass('hidden');							
						}						
					   
					   
					   //$(window).trigger("unveil");
					   //$("img").trigger ("unveil");

					};
				})(marker,content,infowindow,point_code, i)); 
				
				markers.push(marker); // save all markers
				
				google.maps.event.addListener(infowindow,'closeclick',function(){
					$('#btn-clear-directions').removeClass('hidden');
				});				
		  }
		  tempLocation = null;
		  
		if (navigator.geolocation) {
			navigator.geolocation.getCurrentPosition(function(position) {
			  var pos = {
				lat: position.coords.latitude,
				lng: position.coords.longitude
			  };
			  
				var userMarker = new google.maps.Marker({
					position: pos,
					map: map,
					icon: im
				});
			  //infoWindow.setPosition(pos);
			  //infoWindow.setContent('Location found.');
			});
		}		  
		  
	}		
	  

	function getDir(fromPoint) {
		//alert (fromPoint);
		var destination;
		var originTemp;
		var destTemp;
		if (map_marker) {
			map_marker.setMap(map);
		}
		
		if (fromPoint == "Route") {
			//var tempPoints = routeDest.split(',');
			//alert (tempPoints[0] + "  " + tempPoints[1]);
			//destination = new google.maps.LatLng(tempPoints[0],tempPoints[1]);
			destTemp = document.getElementById('dirDestination').value;		
			destination = destTemp;	
/* 			geocoder.geocode({
				'address': destTemp
			},
			function (results, status) {
				if (status == google.maps.GeocoderStatus.OK) {				
					destination = results[0].geometry.location;	
					alert ("2" + destination);
				}
			}); */
		} else if (fromPoint == mainDestCode) {
			if (isMarkerSet == 0) {
				prev_marker = destMarker;
				isMarkerSet = 1;
			}		
			destination = destLatLang;			
		} else {
			for (i = 0; i < newLocations.length; i++) {  
				if (newLocations[i].indexOf(fromPoint + ':') != -1) {
					var tempLocation = newLocations[i].split(':');
					var dirFromLat = tempLocation[2];
					var dirFromLong = tempLocation[3];
					if (isMarkerSet == 0) {
						prev_marker = markers[i];
						isMarkerSet = 1;
					}				
					//alert (dirFromLat + " , " + dirFromLong);
					destination = new google.maps.LatLng(dirFromLat,dirFromLong);
					break;
				}
			}
		}
		map_marker = prev_marker;	
		if (fromPoint == "Route") {
			//originTemp = routeSource;
			originTemp = document.getElementById('dirSource').value;
		} else {		
			originTemp = document.getElementById('dirFrom_' + fromPoint).value;
		}

/* 		geocoder.geocode({
			'address': originTemp
		},

		function (results, status) {
			if (status == google.maps.GeocoderStatus.OK) { */
				if (prev_infowindow) prev_infowindow.close();
				
				//var origin = results[0].geometry.location;		
				var origin = originTemp;

 				var request = {
					origin: origin,
					destination: destination,
					travelMode: google.maps.DirectionsTravelMode.DRIVING
				};
		

				directionsService.route(request, function (response, status) {
					if (status == google.maps.DirectionsStatus.OK) {
						directionsDisplay.setDirections(response);

						//map_marker.setMap(null);
						directionsFound = 1;
						directionsDisplay.setMap(map);
						directionsDisplay.setPanel(document.getElementById('right-panel'));
						
						$("#clear-directions").removeClass("hidden");
						$('#btn-clear-directions').removeClass('hidden');
						$("#div-map-distance").removeClass("hidden");
						$("#map-distance").text(response.routes[0].legs[0].distance.text);
						$("#map-duration").text(response.routes[0].legs[0].duration.text);
						if (isRoute == 1) {
							$("#btn-near-route").dropdown('toggle');
						}
						
						//alert (response.routes[0].legs[0].distance.text)
						//alert (response.routes[0].legs[0].duration.text)
						//pathArr = [];
						//alert (pathArr.length);
						//polyline.setMap(null);
/* 						polyline.setPath([]);
						var legs = response.routes[0].legs;
						for (i=0;i<legs.length;i++) {
						  var steps = legs[i].steps;
						  for (j=0;j<steps.length;j++) {
							var nextSegment = steps[j].path;
							for (k=0;k<nextSegment.length;k++) {
							  polyline.getPath().push(nextSegment[k]);
							  //bounds.extend(nextSegment[k]);
							}
						  }
						}
						//polyline.setMap(map);							
						pathArr = polyline.getPath().getArray(); */
						//alert (pathArr.length);
				
					} else {
						//document.getElementById('dirFrom_' + fromPoint).value = "Directions not found...";
						$("#div-nodirections").removeClass("hidden");
						window.setTimeout(function(){
							$("#div-nodirections").addClass("hidden");
						}, 5000);						
						//alert ("route not found");
					}
				});
/* 			} else {
				//alert ("address not found");
				//document.getElementById('dirFrom_' + fromPoint).value = "Point not found...";
				$("#div-nodirections").removeClass("hidden");
				window.setTimeout(function(){
					$("#div-nodirections").addClass("hidden");
				}, 5000);				
			} */
		//});
		
		google.maps.event.addListener(directionsDisplay, 'directions_changed', function() {
			var res = directionsDisplay.getDirections();
				polyline.setPath([]);
				var legs = res.routes[0].legs;
				for (i=0;i<legs.length;i++) {
				  var steps = legs[i].steps;
				  for (j=0;j<steps.length;j++) {
					var nextSegment = steps[j].path;
					for (k=0;k<nextSegment.length;k++) {
					  polyline.getPath().push(nextSegment[k]);
					  //bounds.extend(nextSegment[k]);
					}
				  }
				}
				//polyline.setMap(map);							
				pathArr = polyline.getPath().getArray();
		});
		
		var dirLeft;
		//alert ($('#btn-clear-directions').height());
		var noDirLeft = ($("#map-canvas").width() - 250)/2;
		$("#div-nodirections").css("margin-left", noDirLeft + "px");
		var ClearLeft = ($("#map-canvas").width() - 200)/2;
		var mapWaitLeft = ($("#map-canvas").width() - 136)/2;
		var mapWaitTop = ($("#map-canvas").height() - 25)/2;
		//alert (dirLeft);
		$("#clear-directions").css("margin-left", ClearLeft + "px");
		$("#map-wait").css("margin-left", mapWaitLeft + "px");
		$("#map-wait").css("margin-top", mapWaitTop + "px");
		$('html, body').animate({
			scrollTop: $("#map-master").offset().top - 10
		}, 500);		
		tempLocation = null;
		
		if (navigator.geolocation) {
			navigator.geolocation.getCurrentPosition(function(position) {
			  var pos = {
				lat: position.coords.latitude,
				lng: position.coords.longitude
			  };
			  
				var userMarker = new google.maps.Marker({
					position: pos,
					map: map,
					icon: im
				});
			  //infoWindow.setPosition(pos);
			  //infoWindow.setContent('Location found.');
			});
		}		
	}	  
	
	function getDirections (destCode) {
		isMarkerSet = 0;
		if (isMapView == 0) {
			dirFromList = 1;
			dirListDestCode = destCode;
			$('#btn-mapview').click();
		}
		//alert (document.getElementById('dirFrom_' + destCode).value);
		getDir(destCode);
		$('#dirFrom_' + destCode).val('');
		$('.lnkDirections').next().css('display','none');		
		$('.lnkDirections').css('display','block');		
		dirFromList = 0;
		statePageCnt++;
		history.pushState({"Page": statePageCnt}, '', document.location.pathname + addUrlParam(document.location.search, 'directions', '1'));
		var gaPath = (location.pathname+location.search).substr(1);
		ga('send', 'pageview', gaPath);			
	}	
	
	function mapAutoComplete (elementID, OnlyCities) {
		var autocomplete;
		var input;
		var options = {
		  types: ['(cities)'],
		  componentRestrictions: {country: "in"}
		};		
		if (elementID && elementID != "") {
			input = document.getElementById(elementID);
			autocomplete = new google.maps.places.Autocomplete(input);	
		} else {
			//var input = document.getElementById('dirFrom_KLCONCB');
			input = document.getElementsByClassName('placeAutoComplete');
			//alert ("1");
			for (var i = 0; i < input.length; i++){
				if (OnlyCities) {
					autocomplete = new google.maps.places.Autocomplete(input[i],options);				
				} else {
					autocomplete = new google.maps.places.Autocomplete(input[i]);
				}
			}
		}
		 
	}	

	function addItiRoute (itiDestCoordinates, targetMap, mapType, callback) {
		//alert ("1");
		var tempdistance = 0, tempDuration = 0;
		var marker, pinPrimeImg;
		var bounds1 = new google.maps.LatLngBounds();
		var drivingModes = {"D":"DRIVING", "W":"WALKING"};
		var iconFolders = {0:"blue", 1:"green", 2:"gray", 3:"brown", 4:"yellow", 5:"red", 6:"pink", 7:"violet", 8:"orange", 9:"black"};
		var markers = [];
		
		myOptions = {
		  center: destLatLang,
		  zoom: 8,
		  mapTypeId: google.maps.MapTypeId.ROADMAP
		};
		  
		map = new google.maps.Map(document.getElementById(targetMap), myOptions);
		var waypoints = [];
		var infowindow = new google.maps.InfoWindow();					
		//polyline.setOptions ({path: flightPlanCoordinates});
		var tempCoordinatesDays = itiDestCoordinates.split(";;");

		for (tempDay = 0; tempDay < tempCoordinatesDays.length ; tempDay++) {
			//alert (tempCoordinatesDays[tempDay]);
			var tempCoordinates = tempCoordinatesDays[tempDay].split(";");
			if (tempCoordinates.length == 1) {
				var tempCoordinatesSingle = tempCoordinates[0].split(":");
				if (tempCoordinatesSingle.length == 1) {
					continue;
				}
			}

			//directionsDisplay.setMap(map1);
			var directionRenderers = [];

			//alert (tempCoordinates.length);
			for (temp = 0; temp < tempCoordinates.length ; temp++) {
				tempLatLongOrg = tempCoordinates[temp].split(":");
				tempWaypointLatLong = tempCoordinates[temp].split(":");
				tempWaypoint = new google.maps.LatLng(tempWaypointLatLong[2], tempWaypointLatLong[3]);
				origin = new google.maps.LatLng(tempLatLongOrg[2], tempLatLongOrg[3]);
				//alert (tempDay + "  " + tempLatLongOrg[0]);
				
				waypoints.push({
					location: tempWaypoint,
					stopover: true
				});
				
				if (mapType == 'it') {
					pinPrimeImg = new google.maps.MarkerImage("/images/mapicons/numbers/round/" + iconFolders[tempDay] + "/" + temp + ".png",
						null,
						null,
						null,
						new google.maps.Size(40, 40));
				} else {
					var iconCnt = temp + 1;
					pinPrimeImg = new google.maps.MarkerImage("/images/mapicons/numbers/square/" + iconFolders[tempDay] + "/number_" + iconCnt + ".png",
						null,
						null,
						null);				
				}
				//alert (tempCoordinatesDays.length);
				//alert (tempCoordinatesDays.length + "  " + tempCoordinates.length);
				if (mapType == 'it' && ((temp == 0 && tempDay > 0 ) || (tempLatLongOrg.length > 4 && tempLatLongOrg[5] == "O"))) {					
					
				} else if (mapType == 'it' && (temp == 0 || (tempCoordinatesDays.length == 1 && temp == tempCoordinates.length - 1) || (tempDay == tempCoordinatesDays.length - 1 && temp == tempCoordinates.length - 1))) {					
					startIcon = new google.maps.MarkerImage("https://maps.google.com/mapfiles/kml/paddle/stop.png",
						null,
						null,
						null,
						new google.maps.Size(40, 40));									
					
					marker = new google.maps.Marker({  
						map: map, title: tempLatLongOrg[1] , position: origin, icon: startIcon
					});	
				} else {
					marker = new google.maps.Marker({  
						map: map, title: tempLatLongOrg[1] , position: origin, icon: pinPrimeImg 
					});				
				}
				
				bounds1.extend(marker.position);
				
				if (mapType == 'it') {
					var content = '<div class="col-md-12" style="overflow:hidden;"><span class="destTitle">' + tempLatLongOrg[1] + '</span></div>';
				} else {
					var content = '<div class="col-sm-12 infoBox destContentMain" id="' + tempLatLongOrg[0] + '_info">' + $("#"+tempLatLongOrg[0]+"_2").html() + '</div>';
				}			
				
				google.maps.event.addListener(marker, 'click', (function(marker,content,infowindow) {
					return function() {
					  infowindow.setContent(content);
					  infowindow.open(map, marker);
					  $(".lazy").unveil();
					};
				})(marker,content,infowindow));
				
/* 				if (temp < tempCoordinates.length - 1) {
					tempLatLongDest = tempCoordinates[temp+1].split(":");				
					destination = new google.maps.LatLng(tempLatLongDest[2], tempLatLongDest[3]);			
					//alert (origin);
					//alert (destination);
					var request = {
						origin: origin,
						destination: destination,				
						travelMode: google.maps.TravelMode[drivingModes[tempLatLongDest[4]]]
					};
					//alert ("4");
					directionsService.route(request, function (response, status) {
						if (status == google.maps.DirectionsStatus.OK) {
							var newDirectionsDisplay = new google.maps.DirectionsRenderer({suppressMarkers: true,draggable: true});					
							newDirectionsDisplay.setDirections(response);
							directionRenderers.push(newDirectionsDisplay);
							//map_marker.setMap(null);
							newDirectionsDisplay.setMap(map);
							tempdistance = tempdistance + response.routes[0].legs[0].distance.value;
							tempDuration = tempDuration + response.routes[0].legs[0].duration.value;
							if (mapType == 'it' && itiDistanceTimeExists == "0") {
								callback (tempdistance, tempDuration);
							}						
							
							//alert ("5");
						} else {
							//alert (status);
						}
					});	
				} */
				

			}
			//markers.push(marker);			

			window.setTimeout(function(){
				map.setCenter(bounds1.getCenter());				
				map.fitBounds(bounds1);
				map.setZoom(map.getZoom());
				//alert (map.getZoom());
				google.maps.event.trigger( map, "resize" );
				//alert ("abc");
			}, 1000);			
			

		}
		
		if (navigator.geolocation) {
			navigator.geolocation.getCurrentPosition(function(position) {
			  var pos = {
				lat: position.coords.latitude,
				lng: position.coords.longitude
			  };
			  
				var userMarker = new google.maps.Marker({
					position: pos,
					map: map,
					icon: im
				});
			  //infoWindow.setPosition(pos);
			  //infoWindow.setContent('Location found.');
			});
		}		

	}
	
	function showItinerayPlaceSeparator (itiPointsGeo) {
		var drivingModes = {"D":"DRIVING", "W":"WALKING"};
		
		var tempPointsGeoDays = itiPointsGeo.split(";;");
		for (tempDay = 0; tempDay < tempPointsGeoDays.length ; tempDay++) {
			var tempCoordinates = tempPointsGeoDays[tempDay].split(";");
			
			//directionsDisplay.setMap(map1);
			$(".btnItiSeparator").removeClass("hidden");
			for (temp = 0; temp < tempCoordinates.length -1 ; temp++) {	
				tempLatLongOrg = tempCoordinates[temp].split(":");
				tempLatLongDest = tempCoordinates[temp+1].split(":");
				
				pointFrom = tempLatLongOrg[2] + ":" + tempLatLongOrg[3];
				pointTo = tempLatLongDest[2] + ":" + tempLatLongDest[3];
				//alert (pointFrom);
				//alert (pointTo);
				//getDistanceTime (pointFrom, pointTo, drivingModes[tempLatLongDest[4]], tempLatLongDest[0], setItineraryPlaceTran);	
			}		
		}
		
	}		
	
	var getDistanceTime = function (pointFrom, pointTo, Mode, destCode, callback) {
		var tempdistance, tempDuration;
		tempLatLongOrg = pointFrom.split(":");
		tempLatLongDest = pointTo.split(":");
		origin = new google.maps.LatLng(tempLatLongOrg[0], tempLatLongOrg[1]);
		destination = new google.maps.LatLng(tempLatLongDest[0], tempLatLongDest[1]);

		var request = {
			origin: origin,
			destination: destination,				
			travelMode: google.maps.TravelMode[Mode]
		};

		directionsService.route(request, function (response, status) {
			if (status == google.maps.DirectionsStatus.OK) {
				directionsDisplay.setDirections(response);
				//var newDirectionsDisplay = new google.maps.DirectionsRenderer({suppressMarkers: true,draggable: true});					
				//newDirectionsDisplay.setDirections(response);
				//map_marker.setMap(null);
				//newDirectionsDisplay.setMap(map);					
				//alert ("5");
				tempdistance = response.routes[0].legs[0].distance.text;
				tempDuration = response.routes[0].legs[0].duration.text;
				if (callback) {callback ([tempdistance, tempDuration], destCode, Mode)};
				return [tempdistance, tempDuration];
			}
			else {
				//alert (status);
			}
		});
	};
	
	//test (getDistanceTime ("16.074301:78.867406","16.080252:78.881239","DRIVING"));
	
	
	function setItineraryPlaceTran (testparam, destCode, drivingMode) {
		var drivingModePics = {"DRIVING":"icon-car.png", "WALKING":"icon-walk.png"};
		//tempObj = "#" + destCode + "_2 .destDivider .hrItineraryPlace .btnItiSeparator";
		tempObj = "#" + destCode + "_ItSeparator";
		//tempObj = "#APSSLBT_ItSeparator";
		tempSeparatorStr = testparam [0] + "  | " + "<img class='imgDestType' src='/images/icons/" + drivingModePics[drivingMode] + "' height='15' />" + " " + testparam [1];
		$(tempObj).html(tempSeparatorStr);
		//$(tempObj).html ("test");
	}
	
	function setItDistanceTravel (tempdistance, tempDuration) {
		tempdistanceKM = Math.round(tempdistance / 1000);
		tempDurationHr = Math.floor(tempDuration / 3600);
		tempDurationMn = Math.round((tempDuration % 3600)/60);
		$("#itineraryTotalDistance").html(tempdistanceKM + " km");
		$("#itineraryTravelTime").html(tempDurationHr + " hr " + tempDurationMn + " min");
		//alert ("Distance = " + tempdistanceKM + " km  and  Duration = " + tempDurationHr + " hr " + tempDurationMn + " min");
	}
	