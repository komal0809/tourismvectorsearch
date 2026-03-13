$(document).ready(function() {
$(function() {
           $("#datepicker").datepicker({onSelect: function(date) {
$('.derror').html('');
     },dateFormat: 'dd/mm/yy',
    minDate: 0});
         });
		 
	$("#datepicker").blur(function(){if($(this).val()!==''){$(this).closest('.form-half').find('.derror').hide();}});	 
$('#to').keyup(function(){
	if($('#to').val()!==""){
	 $('.terror').html('');	
	}
});	

$('#from').keyup(function(){
	if($('#from').val()!==""){
	 $('.ferror').html('');	
	}
}); 

$('#datepicker').keyup(function(){
	if($('#datepicker').val()!==""){
	 $('.derror').html('');	
	}
});

$('#duration_of_stay').keyup(function(){
	if($('#duration_of_stay').val()!==""){
	 $('.nerror').html('');	
	}
});

$('#email').keyup(function(){
	if($('#email').val()!==""){
	 $('.eerror').html('');	
	}
});

$('#contact').keyup(function(){
	if($('#contact').val()!==""){
	 $('.merror').html('');	
	}
});
	 
 $('.itn-sub').click(function(){
if($('#to').val()=="" && $('#from').val()=="" && $('#datepicker').val()=="" && $('#duration_of_stay').val()==""  && $('#email').val()==""  && $('#contact').val()==""){
        $('.terror').html('Please enter your full name');
		$('.ferror').html('Please enter tour description');
        $('.derror').html('Please enter arrival date');
		$('.nerror').html('Please enter no of days');
        $('.eerror').html('Please enter email');
        $('.merror').html('Please enter contact no');		
       return false;
      }   
      if($('#to').val()==""){
        $('.terror').html('Please enter your full name');
        $('.fname').focus();
       return false;
      }

      else{
        $('.terror').html(''); 
      }
	  
	  
	   if($('#from').val()==""){
        $('.ferror').html('Please enter tour description');
        $('#from').focus();
       return false;
      }

      else{
        $('.ferror').html(''); 
      }
	  
	  
	  if($('#datepicker').val()==""){
        $('.derror').html('Please enter arrival date');
        $('#datepicker').focus();
       return false;
      }

      else{
        $('.derror').html(''); 
      }
	  
	   if($('#duration_of_stay').val()==""){
        $('.nerror').html('Please enter no of days');
        $('#duration_of_stay').focus();
       return false;
      }

      else{
        $('.nerror').html(''); 
      }
	  	  
	  if($('#email').val()==""){
       $('.eerror').html('Please enter email');
        $('#email').focus();
       return false;
      }

var email = $('#email').val();
if(/^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/.test(email)){
       $('.eerror').html('');
      }	
else{
	 $('.eerror').html('Please enter valid email');
    $('#email').focus();
    return false;
	
}		
      	  
     if($('#contact').val()==""){
     $('.merror').html('Please enter contact no');
      $('#contact').focus();
       return false;
     }

     var val = $('#contact').val();
if (/^\d{10,14}$/.test(val)) {
    $('.merror').html('');
} else {
  $('.merror').html('Please enter valid contact no');
    $('.mname').focus();
    return false;
}

function IsEmail(email) {
  var regex = /^([a-zA-Z0-9_\.\-\+])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;
  if(!regex.test(email)) {
    return false;
  }else{
    return true;
  }
}

});	
  $("#duration_of_stay").keypress(function (e) {
     //if the letter is not digit then display error and don't type anything
     if (e.which != 8 && e.which != 0 && (e.which < 48 || e.which > 57)) {
        //display error message
        $(".nerror").html("Please enter no only");
		//$(".nerror").html("Please enter no Only").show().fadeOut("slow");
               return false;
    }
   });
		 
});	  