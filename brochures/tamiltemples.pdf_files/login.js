
		function validateUser (userEmail, userPwd, loginType, param1, param2, callbackAction) {
				$('#btnUserLogin').button('loading');
				$.ajax( {
					headers: {
						"service_key": "3b91cab8-926f-49b6-ba00-920bcf934c2a",
						"auth_token": "4b91cab8-926f-49b6-ba00-920bcf934c2b"
					},
					url: "https://www.trawell.in/user-services/rest/customer/login/",
					type: "POST",
					data: {
						"useremail": userEmail,
						"password": userPwd,
						"loginType": loginType,
						"param1": param1
					},
					success: function( jsonObj, textStatus, xhr ) {
						//alert ("login success");
						localStorage.setItem('twAuthToken', jsonObj.auth_token);
						//sessionStorage.auth_token = jsonObj.auth_token;
						localStorage.setItem('twLoginIsActive', "1");
						localStorage.setItem('twLoginType', loginType);
						localStorage.setItem('twUserName', jsonObj.user_name);
						localStorage.setItem('twUserID', jsonObj.user_id);
						localStorage.setItem('twEmail', userEmail);
						//getUserID ();
						if (loginSource == "order") {
							insertNewOrder ();	
							console.log( "Order Data: " + orderData_JSON );
						}						
						//alert ("sucess1: " + sessionStorage.auth_token);
						$('#btnUserLogin').button('reset');
						loginStatus = "Success";
						$("#loginUserForm").trigger('reset');
						postLogin ();
						if (callbackAction != "") {
							//loginCallback (userEmail, userPwd, loginType, param1, param2, callbackAction);
							loginCallback (callbackAction, loginType);
						}						
						//downloadItineraryService (loginType);
						//var downloadStatus = downloadItinerary (userEmail, userPwd, loginType, param1, param2);
					},
					error: function( xhr, textStatus, errorThrown ) {
						//alert ("login error");
						loginStatus = $.parseJSON(xhr.responseText).message;
						$('#btnUserLogin').button('reset');
						if (loginType == "tw" && loginStatus != "Success") {
							//alert (loginStatus + "  2");
							if (loginStatus == "1100") {
								sessionStorage.user_email = $("#login-user-email").val();
								//alert (sessionStorage.user_email);
								$('.loginErrorText').html('<p><span class="">Your Account is Pending Activation.  </span><a href="#" class="lnkActivateUser">Activate Account</a></p>');
							} else if (loginStatus == "1111") {
								$('.loginErrorText').html('<p><span class="">Your Account is Temporarily Revoked. Please contact our support team at </span><a href="mailto:support@trawell.in">support@trawell.in</a></p>');
							} else {
								$('.loginErrorText').html(loginStatus);
							}
							
						}
						// alert ("login error " + $.parseJSON(xhr.responseText).message);
						console.log( "HTTP Status: " + xhr.status );
						console.log( "Error textStatus: " + textStatus );
						console.log( "Error thrown: " + errorThrown );
					}
				} );
		}
		
		
		
		function getUserID () {
				$.ajax( {
					headers: {
						"service_key": "3b91cab8-926f-49b6-ba00-920bcf934c2a",
						"auth_token": localStorage.getItem('twAuthToken')
					},
					url: "https://www.trawell.in/user-services/rest/customer/get-user-id/",
					type: "POST",
					data: {
						"loginType": localStorage.getItem('twLoginType')
					},
					success: function( jsonObj, textStatus, xhr ) {
						console.log( "user ID: " + jsonObj.userID );
						localStorage.setItem('twUserID', jsonObj.userID);
						if (loginSource == "order") {
							//insertNewOrder ();	
							//console.log( "Order Data: " + orderData_JSON );
						}
					},
					error: function( xhr, textStatus, errorThrown ) {
						if (loginSource == "order") {
							//insertNewOrder ();	
							//console.log( "Order Data: " + orderData_JSON );
						}						
						//alert ("login error");
						var errorMessage = $.parseJSON(xhr.responseText).message;
						// alert ("login error " + $.parseJSON(xhr.responseText).message);
						console.log( "HTTP Status: " + xhr.status );
						console.log( "Error textStatus: " + errorMessage );
						console.log( "Error thrown: " + errorThrown );
					}
				} );
		}		
		
		function loginCallback_back (userEmail, userPwd, loginType, param1, param2, callbackAction) {
			switch (callbackAction) {
				case "downloadItinerary":
					//alert (loginType);
					downloadItineraryService (loginType);
					var downloadStatus = downloadItinerary (userEmail, userPwd, loginType, param1, param2);			
				
					break;
			}
		}
		
		function loginCallback (callbackAction, loginType) {
			switch (callbackAction) {
				case "downloadItinerary":
					//alert (loginType);
					downloadItineraryService (loginType);
					var downloadStatus = downloadItinerary ();			
				
					break;
			}
		}		


		function onSignIn(googleUser) {
		  var profile = googleUser.getBasicProfile();
		  console.log('ID: ' + profile.getId()); // Do not send to your backend! Use an ID token instead.
		  console.log('Name: ' + profile.getName());
		  console.log('Image URL: ' + profile.getImageUrl());
		  console.log('Email: ' + profile.getEmail());
		  //alert (profile.getEmail());
		}
		
		function onSuccess(googleUser) {			
				var gpEmail = googleUser.getBasicProfile().getEmail();
				var gpName = googleUser.getBasicProfile().getName();
				console.log('Logged in as: ' + gpEmail);
				$(".loginClose").click();
				//var downloadStatus = downloadItinerary(gpEmail, "", "gp", gpName, "");
				//loginIsActive = 1;
				//userLoginType = "gp";
				//userLoginToken = googleUser.getAuthResponse().id_token;
				//alert (userLoginToken);
				if (loginSource == "downloadItinerary") {
					validateUser (gpEmail, "", "gp", gpName, "", "downloadItinerary");
				} else if (loginSource == "order") {
					validateUser (gpEmail, "", "gp", gpName, "", "");					
					setTimeout(function(){						
						postLoginOrder ();
					}, 500);
				} else {
					validateUser (gpEmail, "", "gp", gpName, "", "");
					//$("#loginModal").modal('hide');
				}		
				//gapi.auth2.getAuthInstance().signOut();
				//alert('Email is: ' + googleUser.getBasicProfile().getEmail());			
			

		}
		
		function onFailure(error) {
		  console.log(error);
		}
		
		function renderGPButton() {
			  gapi.load('auth2', function() {
				gapi.auth2.init();
			  });			
		  gapi.signin2.render('GPlogin', {
			'scope': 'profile email',
			'width': 221,
			'height': 44,
			'longtitle': true,
			'theme': 'dark',
			'onsuccess': onSuccess,
			'onfailure': onFailure
		  });
		}
		
		function logoutUser () {
			
			var tempLoginType = localStorage.getItem('twLoginType');
			console.log ("Login type " + tempLoginType);
			
			localStorage.removeItem('twAuthToken');
			//sessionStorage.auth_token = jsonObj.auth_token;
			localStorage.removeItem('twLoginIsActive');
			localStorage.removeItem('twLoginType');
			localStorage.removeItem('twUserName');
			localStorage.removeItem('twEmail');
			localStorage.removeItem('twUserID');
			localStorage.removeItem('afUserID');
						
			if (tempLoginType == "gp") {
				 if(!gapi.auth2){
					gapi.load('auth2', function() {
						gapi.auth2.init();
						console.log ("1");
						gapi.auth2.getAuthInstance().signOut();
					});
				 } else {
					 gapi.auth2.getAuthInstance().signOut();
				 }				
			} else if (tempLoginType == "fb") {
				FB.getLoginStatus(function (response) {
				  if (response && response.status === 'connected') {
					FB.logout();
				  }
				});				
			}

			postLogout();

		}
		
		
		function postLogin () {
			if (loginSource == "order" && localStorage.getItem('twLoginType') == "tw") {
				postLoginOrder ();
				//alert ("post2");
			} else if (loginSource != "order" && loginSource != "downloadItinerary") {
				$("#loginModal").modal('hide');
			}
			
			$("#lnkHeaderLogin").hide();
			$("#lblHeaderNewUser").hide();
			$("#lnkHeaderSignup").hide();			
			$("#lnkHeaderMyAcct").show();			
			$("#lnkHeaderLogout").show();	
			var userFullName = localStorage.getItem('twUserName');
			if (userFullName != "") {				
				var userFirstName = userFullName.substring(0, userFullName.indexOf(" "));
				$("#lblHeaderHello").text("Hello " + userFirstName + "!");
			}
		}
		
		function postLoginOrder () {
			$("#loginModal").removeClass("fade");
			$("#orderDataModal").removeClass("fade");
			$("#loginModal").modal('hide');
			$(".orderSummaryPopup").html($(".lnkTourParamsSummary").html());
			$("#orderDataLabel").text($(".orderTourTitle").text());	

			if ($("#tourParamsForm .childCount").text() != "0") {
				//$("#order-notes").attr("required","required");
				$("#order-notes").attr("placeholder","Please enter child age");
				$("body").append("<style>#order-notes::placeholder{color:red !important}</style>")
				//$("#order-notes::placeholder").css("color","red");
				
			} else {
				//$("#order-notes").removeAttr("required");
				$("#order-notes").attr("placeholder","Nationality / Children Age");
				$("body").append("<style>#order-notes::placeholder{color:gray !important}</style>")
			}
			$("#orderDataModal").modal('show');				
		}
		
		function postLogout () {
			$("#lnkHeaderMyAcct").hide();			
			$("#lnkHeaderLogout").hide();										
			$("#lnkHeaderLogin").show();
			$("#lblHeaderNewUser").show();
			$("#lnkHeaderSignup").show();
			$("#lblHeaderHello").text("Hello!");
		}				
		
		$(function(){			

            $('#FBlogin').click(function () {
                $.fblogin({
                    fbId: '228171210865090',
                    permissions: 'email',
					//fields: 'email,first_name'
                    fields: 'first_name,last_name,locale,email,birthday',
                })
                .fail(function (error) {
                  console.log('error callback', error);
                })
                .progress(function (data) {
                    console.log('progress', data);
                })
                .done(function (data) {
                    console.log('done everything', data);
                    //$('.success-callback').html(JSON.stringify(data, null, '\t'));
					//alert(JSON.stringify(data, null, '\t'));
					var fbData = data;
					var fbEmail = fbData.email;
					var fbName = fbData.first_name + " " + fbData.last_name;
					//alert(fbData.email);
					$(".loginClose").click();
					//var downloadStatus = downloadItinerary(fbEmail, "", "fb", fbName, "");
					//loginIsActive = 1;
					//userLoginType = "fb";
					//userLoginToken = FB.getAuthResponse()['accessToken'];
					if (loginSource == "downloadItinerary") {
						validateUser (fbEmail, "", "fb", fbName, "", "downloadItinerary");
					} else if (loginSource == "order") {
						validateUser (fbEmail, "", "fb", fbName, "", "");
						setTimeout(function(){						
							postLoginOrder ();
						}, 500);
						//$("#loginModal").modal('hide');
						//$("#orderDataModal").modal('show');
					} else {
						validateUser (fbEmail, "", "fb", fbName, "", "");
						//$("#loginModal").modal('hide');
					}
					
                });
            });

			$('#loginUserForm input').on("focus", function(e){
				$('.loginErrorText').html("");
			});

			$('.lnkExistingUser').click(function(e){
				e.preventDefault();	
				if ($('.createAccount').length) {
					$('.newUserErrorText').html("");					
					$("#createUserForm").trigger('reset');
					$('.createAccount').addClass("hidden");
				}
				if ($('.activateUser').length) {
					$("#activateUserForm").trigger('reset');
					$('.activationErrorText').html("");
					$('.activationSuccessText').addClass("hidden");
					$('.activateUser').addClass("hidden");
					$("#activateUserForm").removeClass("hidden");
				}
				if ($('.resetPassword').length) {
					$("#sendResetCodeForm").trigger('reset');
					$("#resetPasswordForm").trigger('reset');
					$('.resetCodeErrorText').html("");
					$('.resetPasswordErrorText').html("");
					$('.resetSuccessText').addClass("hidden");
					$('.resetPassword').addClass("hidden");
					$("#resetPasswordForm").addClass("hidden");
					$("#sendResetCodeForm").removeClass("hidden");
				}		
				$('.existingUser').removeClass("hidden");
				
			});		
			
			$('#loginModal').on('shown.bs.modal', function () {
				renderGPButton();
			});	

			$('#loginModal').on('hidden.bs.modal', function () {
				$('.newUserErrorText').html("");
				$('.loginErrorText').html("");
				$('.activationErrorText').html("");				
				$("#createUserForm").trigger('reset');
				$("#loginUserForm").trigger('reset');		
				
				$("#activateUserForm").trigger('reset');
				$('.activationSuccessText').addClass("hidden");
				$('.existingUser').addClass("hidden");
				$('.activateUser').addClass("hidden");				
				$('.createAccount').removeClass("hidden");
				
				$("#sendResetCodeForm").trigger('reset');
				$("#resetPasswordForm").trigger('reset');
				$('.resetSuccessText').addClass("hidden");
				$('.resetCodeErrorText').html("");
				$('.resetPasswordErrorText').html("");
				$("#resetPasswordForm").addClass("hidden");					
				$("#sendResetCodeForm").removeClass("hidden");
				$('.resetPassword').addClass("hidden");				
				
			})			

			$('#loginUserForm').validator().submit(function(e){				
				if (!e.isDefaultPrevented()) {					
					//var downloadStatus = downloadItinerary($("#login-user-email").val(), $("#login-password").val(), "tw", "", "");
					//validateUser ($("#login-user-email").val(), $("#login-password").val(), "tw", "", "", "downloadItinerary");
					if (loginSource == "downloadItinerary") {
						validateUser ($("#login-user-email").val(), $("#login-password").val(), "tw", "", "", "downloadItinerary");
					} else {						
						validateUser ($("#login-user-email").val(), $("#login-password").val(), "tw", "", "", "");
					}				
				}
				
				return false;
			});			

			$("#lnkHeaderLogout").click(function(e){
				e.preventDefault();
				logoutUser ();
			});
			
			$("#lnkHeaderLogin, #lnkHeaderSignup").click(function(e){				
				e.preventDefault();
				loginSource = "header";
				$("#loginModal").modal('show');
			});			
			
			if (("twLoginIsActive" in localStorage) && localStorage.getItem("twLoginIsActive") == "1") {
				console.log ("logged in " + localStorage.getItem("twLoginIsActive"));
				postLogin ();
			} else {
				postLogout ();
			}						
			
		});
		
