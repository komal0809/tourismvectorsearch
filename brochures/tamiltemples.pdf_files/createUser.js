		$(function(){
			$('.lnkCreateAccount').click(function(e){
				e.preventDefault();
				$('.newUserErrorText').html("");
				$("#loginUserForm").trigger('reset');
				$('.existingUser').addClass("hidden");
				$('.createAccount').removeClass("hidden");			
			});
			
			$('#createUserForm input').on("focus", function(e){
				$('.newUserErrorText').html("");
			});	

			$('#activateUserForm input').on("focus", function(e){
				$('.activationErrorText').html("");
			});			
			
			$(document).on("click", ".lnkActivateUser", function(e){
				e.preventDefault();
				$('.loginErrorText').html("");
				$("#loginUserForm").trigger('reset');
				$('.existingUser').addClass("hidden");
				$('.activateUser').removeClass("hidden");
				
				$('.resetCodeErrorText').html("");
				$("#sendResetCodeForm").trigger('reset');
				$('.resetPassword').addClass("hidden");
			});
			
			
			$('#createUserForm').validator().submit(function(e){
				
				if (!e.isDefaultPrevented()) {
					$('#btnCreateAccount').button('loading');
					//alert ($("#create-password").val());
					createuser ();
				}
				
				return false;
			});			

			$('#activateUserForm').validator().submit(function(e){
				
				//alert ("session email " + sessionStorage.user_email);
				if (!e.isDefaultPrevented()) {
					$('#btnActivateUser').button('loading');
					//alert ($("#create-user-email").val());
					activateUser ();
				} 
				
				return false;
			});
		});
		
		
		function createuser () {
					$.ajax( {
						headers: {
							"service_key": "3b91cab8-926f-49b6-ba00-920bcf934c2a"
						},
						url: "https://www.trawell.in/user-services/rest/customer/add-user/",
						type: "POST",
						data: {
							"useremail": $("#create-user-email").val(),
							"password": $("#create-password").val(),
							"name": $("#create-user-name").val()
						},
						success: function( jsonObj, textStatus, xhr ) {
							//sessionStorage.auth_token = jsonObj.auth_token;
							//alert ("sucess1: " + sessionStorage.auth_token);
							//alert ("success");
							$('#btnCreateAccount').button('reset');
							
							//var downloadStatus = downloadItinerary($("#create-user-email").val(), $("#create-password").val(), "tw", "", "");
							$('.createAccount').addClass("hidden");
							sessionStorage.user_email = $("#create-user-email").val();
							$("#createUserForm").trigger('reset');							
							$('.activateUser').removeClass("hidden");
						},
						error: function( xhr, textStatus, errorThrown ) {
							//alert ($.parseJSON(xhr.responseText).message);
							$('.newUserErrorText').html($.parseJSON(xhr.responseText).message);
							$('#btnCreateAccount').button('reset');
							console.log( "HTTP Status: " + xhr.status );
							console.log( "Error textStatus: " + textStatus );
							console.log( "Error thrown: " + errorThrown );	
						}
					} );						
		}
		
		function activateUser () {
					$.ajax( {
						headers: {
							"service_key": "3b91cab8-926f-49b6-ba00-920bcf934c2a"
						},
						url: "https://www.trawell.in/user-services/rest/customer/activate-user/",
						type: "POST",
						data: {
							"useremail": sessionStorage.user_email,
							"activationCode": $("#activation-code").val()
						},
						success: function( jsonObj, textStatus, xhr ) {
							//sessionStorage.auth_token = jsonObj.auth_token;
							//alert ("sucess1: " + sessionStorage.auth_token);
							//alert ("success");
							$('#btnActivateUser').button('reset');
							$("#activateUserForm").addClass("hidden");
							$('.activationSuccessText').removeClass("hidden");
							
							//var downloadStatus = downloadItinerary($("#create-user-email").val(), $("#create-password").val(), "tw", "", "");
						},
						error: function( xhr, textStatus, errorThrown ) {
							$('.activationErrorText').html($.parseJSON(xhr.responseText).message);
							$('#btnActivateUser').button('reset');
							//alert ($.parseJSON(xhr.responseText).message);
							console.log( "HTTP Status: " + xhr.status );
							console.log( "Error textStatus: " + textStatus );
							console.log( "Error thrown: " + errorThrown );
						}
					} );					
		}