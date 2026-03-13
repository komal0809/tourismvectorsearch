	function processQryStr () {

		qStrType = getQueryVariable("type");
		qStrState = getQueryVariable("state");
		qStrView = getQueryVariable("view");
		//alert (qStrType);
		//alert (qStrState);	
		if ((qStrType != null && qStrType.toUpperCase() != "ALL") || (qStrState != null && qStrState.toUpperCase() != "ALL")) {
			if (qStrType != null) {
				$("#lstDestType").val (qStrType.toUpperCase());
				//alert ("type");
			}
			if (qStrState != null) {
				$("#lstDestState").val (qStrState.toUpperCase());
				//alert ("state");
			}			
			//loadAllJSPs ();
			if (typeof jsonData != 'undefined' && jsonData != null) {
				loadAllJSPs_JSON ();
			} else {
				loadAllJSPs ();
			}
			
		}	
		//alert (qStrView);
		if (qStrView != null) {
			if (qStrView.toUpperCase() == "MAP") {
				$('#btn-mapview').click();
			}
			//alert ($("#div-tabview").offset().top);
			window.setTimeout(function () { 
				if ($(".div-tabview").length) {
					$('body').animate({
						scrollTop: $(".div-tabview").offset().top - 10
					}, 500);					
				}
			} , 310);

		}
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
	
	var addUrlParam = function(search, key, val){
	  var newParam = key + '=' + val;
	  var params = '?' + newParam;

	  // If the "search" string exists, then build params from it
	  if (search) {
		if (search.indexOf(newParam) != -1) {
			params = search;
		} else {
			// Try to replace an existance instance
			params = search.replace(new RegExp('([\?&])' + key + '[^&]*'), '$1' + newParam);
			//alert (params);
			// If nothing was replaced, then add the new param to the end
			if (params === search) {
			  params += '&' + newParam;
			}
		}
	  }
	  return params;
	};
	
	function RemoveParameterFromUrl(url, parameter) {
	  return url
		.replace(new RegExp('[?&]' + parameter + '=[^&#]*(#.*)?$'), '$1')
		.replace(new RegExp('([?&])' + parameter + '=[^&]*&'), '$1');
	}	
	
	function removeURLParam(url, param)
	{
	 var urlparts= url.split('?');
	 if (urlparts.length>=2)
	 {
	  var prefix= encodeURIComponent(param)+'=';
	  var pars= urlparts[1].split(/[&;]/g);
	  for (var i=pars.length; i-- > 0;)
	   if (pars[i].indexOf(prefix, 0)==0)
		pars.splice(i, 1);
	  if (pars.length > 0)
	   return urlparts[0]+'?'+pars.join('&');
	  else
	   return urlparts[0];
	 }
	 else
	  return url;
	}		