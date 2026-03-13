
		$(function(){
			
			$('.lnkForgotPassword').click(function(e){
				e.preventDefault();				
				$('.existingUser').addClass("hidden");
				$('.resetPassword').removeClass("hidden");
				$("#loginUserForm").trigger('reset');
				$('.loginErrorText').html("");
			});

			$('#sendResetCodeForm input').on("focus", function(e){
				$('.resetCodeErrorText').html("");
			});		

			$('#resetPasswordForm input').on("focus", function(e){
				$('.resetPasswordErrorText').html("");
			});				
			
			$('#sendResetCodeForm').validator().submit(function(e){
				
				//alert ("session email " + sessionStorage.user_email);
				if (!e.isDefaultPrevented()) {
					$('#btnSendResetCode').button('loading');
					//alert ($("#create-user-email").val());
					$.ajax( {
						headers: {
							"service_key": "3b91cab8-926f-49b6-ba00-920bcf934c2a"
						},
						url: "https://www.trawell.in/user-services/rest/customer/send-reset-code/",
						type: "POST",
						data: {
							"useremail": $("#reset-user-email").val()
						},
						success: function( jsonObj, textStatus, xhr ) {
							sessionStorage.user_email = $("#reset-user-email").val();
							//alert ("sucess1: " + sessionStorage.auth_token);
							//alert ("success");
							$('#btnSendResetCode').button('reset');
							$("#sendResetCodeForm").addClass("hidden");
							$('#resetPasswordForm').removeClass("hidden");
							
							//var downloadStatus = downloadItinerary($("#create-user-email").val(), $("#create-password").val(), "tw", "", "");
						},
						error: function( xhr, textStatus, errorThrown ) {
							if ($.parseJSON(xhr.responseText).message == "1100") {
								$('.resetCodeErrorText').html('<p><span class="">Your Account is Pending Activation.  </span><a href="#" class="lnkActivateUser">Activate Account</a></p>');
							} else if ($.parseJSON(xhr.responseText).message == "1111") {
								$('.resetCodeErrorText').html('<p><span class="">Your Account is Temporarily Revoked. Please contact our support team at </span><a href="mailto:support@trawell.in">support@trawell.in</a></p>');
							} else {
								$('.resetCodeErrorText').html($.parseJSON(xhr.responseText).message);								
							}
							$('#btnSendResetCode').button('reset');
							//alert ($.parseJSON(xhr.responseText).message);
							console.log( "HTTP Status: " + xhr.status );
							console.log( "Error textStatus: " + textStatus );
							console.log( "Error thrown: " + errorThrown );
						}
					} );
				} 
				
				return false;
			});					

			$('#resetPasswordForm').validator().submit(function(e){
				
				if (!e.isDefaultPrevented()) {
					$('#btnResetPassword').button('loading');
					//alert ($("#create-user-email").val());
					$.ajax( {
						headers: {
							"service_key": "3b91cab8-926f-49b6-ba00-920bcf934c2a"
						},
						url: "https://www.trawell.in/user-services/rest/customer/reset-password/",
						type: "POST",
						data: {
							"useremail": sessionStorage.user_email,
							"newPassword": $("#new-password").val(),
							"resetCode": $("#reset-code").val()
							
						},
						success: function( jsonObj, textStatus, xhr ) {
							//alert ("success");
							$('#btnResetPassword').button('reset');
							$('#resetPasswordForm').addClass("hidden");
							$('.resetSuccessText').removeClass("hidden");
							
							//var downloadStatus = downloadItinerary($("#create-user-email").val(), $("#create-password").val(), "tw", "", "");
						},
						error: function( xhr, textStatus, errorThrown ) {
							$('.resetPasswordErrorText').html($.parseJSON(xhr.responseText).message);
							//alert ($.parseJSON(xhr.responseText).message);
							$('#btnResetPassword').button('reset');
							console.log( "HTTP Status: " + xhr.status );
							console.log( "Error textStatus: " + textStatus );
							console.log( "Error thrown: " + errorThrown );
						}
					} );
				} 
				
				return false;
			});
		});