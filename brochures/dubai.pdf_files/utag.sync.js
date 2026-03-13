//tealium universal tag - utag.sync ut4.0.202512091157, Copyright 2025 Tealium.com Inc. All Rights Reserved.
function getCookie(cname){var name=cname+"=";var decodedCookie=decodeURIComponent(document.cookie);var ca=decodedCookie.split(';');for(var i=0;i<ca.length;i++){var c=ca[i];while(c.charAt(0)==' '){c=c.substring(1);}
if(c.indexOf(name)==0){return c.substring(name.length,c.length);}}
return"";}
function setCookie(cname,cvalue,exdays){var d=new Date();d.setTime(d.getTime()+(exdays*24*60*60*1000));var expires="expires="+d.toUTCString();document.cookie=cname+"="+cvalue+";"+expires;}
var current_country="";if(document.cookie.indexOf('user_country_code')>-1)
{current_country=getCookie("user_country_code");}
var gdpr_country=/HR|CY|EE|GR|IE|LV|LT|MT|SI|GB|ID|LI|BG|FI|FR|DE|AT|LU|HU|SK|IT|NO|PL|PT|RO|ES|SE|CZ|DK|BE|NL/i.test(current_country);if(!gdpr_country||(gdpr_country&&(document.cookie.indexOf('CONSENTMGR')==-1)&&(document.cookie.indexOf('consentAcceptance')!=-1)))
{document.cookie="consentAcceptance=; expires=Thu, 01 Jan 1970 00:00:00 UTC;";}
window.kameleoonStartLoadTime=new Date().getTime();var scriptNode=document.createElement("script");scriptNode.src="//qs7whfsmrz.kameleoon.io/kameleoon.js";scriptNode.type="text/javascript";scriptNode.async=true;scriptNode.setAttribute("data-tagmanager",true);document.head.appendChild(scriptNode);