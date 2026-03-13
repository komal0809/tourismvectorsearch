		$(document).ready(function ($) {
			
			$("#btn-submit-contact").on("click",function(e){

				e.preventDefault();
				
				var captchResponse = $('#g-recaptcha-response').val();
				//alert (captchResponse);			
				
				if (captchResponse != "") {
					//alert ("success");
					$('#btn-submit-contact').prop('disabled', true);
					$("#form-contact").submit();			
				}


			});
			
			
			$("#lnkPolicyFooter").on("click",function(e){
				$('#policyDetailsContent').load("https://www.trawell.in/include/booking_policy.jsp #policyTerms", function( response, status, xhr ) {});
			});			
			
			var waText = "I am interested in tour package";
			$('.waContact').attr('href',"https://wa.me/917799591230");	
			
			$(".lazy-wor").unveil(0,function() {
			  $(this).load();
			}); 

			$(".lazy").unveil(0,function() {
			  $(this).load();
			});			
		});	