// ==UserScript==
// @name           Cheshire East map viewer
// @namespace      sjorford@gmail.com
// @version        2026.12.19.0
// @author         Stuart Orford
// @match          https://maps.cheshireeast.gov.uk/ce/webmapping
// @match          https://maps.cheshirewestandchester.gov.uk/cwac/webmapping
// @grant          none
// ==/UserScript==

(function($) {
$(function() {
	
	$(`<style>
		#popup {
			position: fixed;
			left: 0;
			bottom: 0;
			width: fit-content;
			padding: 15px 0 0 0;
		}
		#popup-content td {
			width: 50%;
			padding: 3px !important;
		}
		#popup-content {
			width: 450px !important;
			max-width: 450px !important;
			min-width: 450px !important;
		}
	</style>`).appendTo('head');
	
});
})(jQuery);
