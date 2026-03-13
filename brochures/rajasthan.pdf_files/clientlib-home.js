!function (e) { var t = { sectionContainer: "section", easing: "ease", animationTime: 1e3, pagination: !0, updateURL: !1, keyboard: !0, beforeMove: null, afterMove: null, loop: !0, responsiveFallback: !1, direction: "vertical" }; e.fn.swipeEvents = function () { return this.each(function () { function t(e) { var t = e.originalEvent.touches; t && t.length && (n = t[0].pageX, a = t[0].pageY, o.bind("touchmove", i)) } function i(e) { var t = e.originalEvent.touches; if (t && t.length) { var s = n - t[0].pageX, r = a - t[0].pageY; s >= 50 && o.trigger("swipeLeft"), -50 >= s && o.trigger("swipeRight"), r >= 50 && o.trigger("swipeUp"), -50 >= r && o.trigger("swipeDown"), (Math.abs(s) >= 50 || Math.abs(r) >= 50) && o.unbind("touchmove", i) } } var n, a, o = e(this); o.bind("touchstart", t) }) }, e.fn.onepage_scroll = function (i) { function n() { var t = !1, i = typeof o.responsiveFallback; "number" == i && (t = e(window).width() < o.responsiveFallback), "boolean" == i && (t = o.responsiveFallback), "function" == i && (valFunction = o.responsiveFallback(), t = valFunction, typeOFv = typeof t, "number" == typeOFv && (t = e(window).width() < valFunction)), t ? (e("body").addClass("disabled-onepage-scroll"), e(document).unbind("mousewheel DOMMouseScroll MozMousePixelScroll"), s.swipeEvents().unbind("swipeDown swipeUp")) : (e("body").hasClass("disabled-onepage-scroll") && (e("body").removeClass("disabled-onepage-scroll"), e("html, body, .wrapper").animate({ scrollTop: 0 }, "fast")), s.swipeEvents().bind("swipeDown", function (t) { e("body").hasClass("disabled-onepage-scroll") || t.preventDefault(), s.moveUp() }).bind("swipeUp", function (t) { e("body").hasClass("disabled-onepage-scroll") || t.preventDefault(), s.moveDown() }), e(document).bind("mousewheel DOMMouseScroll MozMousePixelScroll", function (e) { e.preventDefault(); var t = e.originalEvent.wheelDelta || -e.originalEvent.detail; a(e, t) })) } function a(e, t) { deltaOfInterest = t; var i = (new Date).getTime(); return i - lastAnimation < quietPeriod + o.animationTime ? void e.preventDefault() : (deltaOfInterest < 0 ? s.moveDown() : s.moveUp(), void (lastAnimation = i)) } var o = e.extend({}, t, i), s = e(this), r = e(o.sectionContainer); if (total = r.length, status = "off", topPos = 0, leftPos = 0, lastAnimation = 0, quietPeriod = 500, paginationList = "", e.fn.transformPage = function (t, i, n) { if ("function" == typeof t.beforeMove && t.beforeMove(n), e("html").hasClass("ie8")) if ("horizontal" == t.direction) { var a = s.width() / 100 * i; e(this).animate({ left: a + "px" }, t.animationTime) } else { var a = s.height() / 100 * i; e(this).animate({ top: a + "px" }, t.animationTime) } else e(this).css({ "-webkit-transform": "horizontal" == t.direction ? "translate3d(" + i + "%, 0, 0)" : "translate3d(0, " + i + "%, 0)", "-webkit-transition": "all " + t.animationTime + "ms " + t.easing, "-moz-transform": "horizontal" == t.direction ? "translate3d(" + i + "%, 0, 0)" : "translate3d(0, " + i + "%, 0)", "-moz-transition": "all " + t.animationTime + "ms " + t.easing, "-ms-transform": "horizontal" == t.direction ? "translate3d(" + i + "%, 0, 0)" : "translate3d(0, " + i + "%, 0)", "-ms-transition": "all " + t.animationTime + "ms " + t.easing, transform: "horizontal" == t.direction ? "translate3d(" + i + "%, 0, 0)" : "translate3d(0, " + i + "%, 0)", transition: "all " + t.animationTime + "ms " + t.easing }); e(this).one("webkitTransitionEnd otransitionend oTransitionEnd msTransitionEnd transitionend", function (e) { "function" == typeof t.afterMove && t.afterMove(n) }) }, e.fn.moveDown = function () { var t = e(this); if (index = e(o.sectionContainer + ".active").data("index"), current = e(o.sectionContainer + "[data-index='" + index + "']"), next = e(o.sectionContainer + "[data-index='" + (index + 1) + "']"), !(next.length < 1)) { if (pos = 100 * index * -1, pausevideo(pos), pos >= 0 ? e(".scrollButton").fadeIn() : e(".scrollButton").fadeOut(), "function" == typeof o.beforeMove && o.beforeMove(next.data("index")), current.removeClass("active"), next.addClass("active"), 1 == o.pagination && (e(".onepage-pagination li a[data-index='" + index + "']").removeClass("active"), e(".onepage-pagination li a[data-index='" + next.data("index") + "']").addClass("active")), e("body")[0].className = e("body")[0].className.replace(/\bviewing-page-\d.*?\b/g, ""), e("body").addClass("viewing-page-" + next.data("index")), history.replaceState && 1 == o.updateURL) { var i = window.location.href.substr(0, window.location.href.indexOf("#")) + "#" + (index + 1); history.pushState({}, document.title, i) } t.transformPage(o, pos, next.data("index")) } }, e.fn.moveUp = function () { var t = e(this); if (index = e(o.sectionContainer + ".active").data("index"), current = e(o.sectionContainer + "[data-index='" + index + "']"), next = e(o.sectionContainer + "[data-index='" + (index - 1) + "']"), !(next.length < 1)) { if (pos = 100 * (next.data("index") - 1) * -1, pausevideo(pos), "function" == typeof o.beforeMove && o.beforeMove(next.data("index")), current.removeClass("active"), next.addClass("active"), 1 == o.pagination && (e(".onepage-pagination li a[data-index='" + index + "']").removeClass("active"), e(".onepage-pagination li a[data-index='" + next.data("index") + "']").addClass("active")), e("body")[0].className = e("body")[0].className.replace(/\bviewing-page-\d.*?\b/g, ""), e("body").addClass("viewing-page-" + next.data("index")), history.replaceState && 1 == o.updateURL) { var i = window.location.href.substr(0, window.location.href.indexOf("#")) + "#" + (index - 1); history.pushState({}, document.title, i) } t.transformPage(o, pos, next.data("index")) } }, e.fn.moveTo = function (t) { if (current = e(o.sectionContainer + ".active"), next = e(o.sectionContainer + "[data-index='" + t + "']"), next.length > 0) { if ("function" == typeof o.beforeMove && o.beforeMove(next.data("index")), current.removeClass("active"), next.addClass("active"), e(".onepage-pagination li a.active").removeClass("active"), e(".onepage-pagination li a[data-index='" + t + "']").addClass("active"), e("body")[0].className = e("body")[0].className.replace(/\bviewing-page-\d.*?\b/g, ""), e("body").addClass("viewing-page-" + next.data("index")), pos = 100 * (t - 1) * -1, history.replaceState && 1 == o.updateURL) { var i = window.location.href.substr(0, window.location.href.indexOf("#")) + "#" + (t - 1); history.pushState({}, document.title, i) } s.transformPage(o, pos, t) } }, s.addClass("onepage-wrapper").css("position", "relative"), e.each(r, function (t) { e(this).css({ position: "absolute", top: topPos + "%" }).addClass("section").attr("data-index", t + 1), e(this).css({ position: "absolute", left: "horizontal" == o.direction ? leftPos + "%" : 0, top: "vertical" == o.direction || "horizontal" != o.direction ? topPos + "%" : 0 }), "horizontal" == o.direction ? leftPos += 100 : topPos += 100, 1 == o.pagination && (paginationList += "<li><a data-index='" + (t + 1) + "' href='#" + (t + 1) + "'></a></li>") }), s.swipeEvents().bind("swipeDown", function (t) { e("body").hasClass("disabled-onepage-scroll") || t.preventDefault(), s.moveUp() }).bind("swipeUp", function (t) { e("body").hasClass("disabled-onepage-scroll") || t.preventDefault(), s.moveDown() }), 1 == o.pagination && (e("ul.onepage-pagination").length < 1 && e("<ul class='onepage-pagination'></ul>").prependTo("body"), "horizontal" == o.direction ? (posLeft = s.find(".onepage-pagination").width() / 2 * -1, s.find(".onepage-pagination").css("margin-left", posLeft)) : (posTop = s.find(".onepage-pagination").height() / 2 * -1, s.find(".onepage-pagination").css("margin-top", posTop)), e("ul.onepage-pagination").html(paginationList)), "" != window.location.hash && "#1" != window.location.hash) if (init_index = window.location.hash.replace("#", ""), parseInt(init_index) <= total && parseInt(init_index) > 0) { if (e(o.sectionContainer + "[data-index='" + init_index + "']").addClass("active"), e("body").addClass("viewing-page-" + init_index), 1 == o.pagination && e(".onepage-pagination li a[data-index='" + init_index + "']").addClass("active"), next = e(o.sectionContainer + "[data-index='" + init_index + "']"), next && (next.addClass("active"), 1 == o.pagination && e(".onepage-pagination li a[data-index='" + init_index + "']").addClass("active"), e("body")[0].className = e("body")[0].className.replace(/\bviewing-page-\d.*?\b/g, ""), e("body").addClass("viewing-page-" + next.data("index")), history.replaceState && 1 == o.updateURL)) { var d = window.location.href.substr(0, window.location.href.indexOf("#")) + "#" + init_index; history.pushState({}, document.title, d) } pos = 100 * (init_index - 1) * -1, s.transformPage(o, pos, init_index) } else e(o.sectionContainer + "[data-index='1']").addClass("active"), e("body").addClass("viewing-page-1"), 1 == o.pagination && e(".onepage-pagination li a[data-index='1']").addClass("active"); else e(o.sectionContainer + "[data-index='1']").addClass("active"), e("body").addClass("viewing-page-1"), 1 == o.pagination && e(".onepage-pagination li a[data-index='1']").addClass("active"); return 1 == o.pagination && e(".onepage-pagination li a").click(function () { var t = e(this).data("index"); s.moveTo(t) }), e(document).bind("mousewheel DOMMouseScroll MozMousePixelScroll", function (t) { t.preventDefault(); var i = t.originalEvent.wheelDelta || -t.originalEvent.detail; e("body").hasClass("disabled-onepage-scroll") || a(t, i) }), 0 != o.responsiveFallback && (e(window).resize(function () { n() }), n()), 1 == o.keyboard && e(document).keydown(function (t) { var i = t.target.tagName.toLowerCase(); if (!e("body").hasClass("disabled-onepage-scroll")) switch (t.which) { case 38: "input" != i && "textarea" != i && s.moveUp(); break; case 40: "input" != i && "textarea" != i && s.moveDown(); break; case 32: "input" != i && "textarea" != i && s.moveDown(); break; case 33: "input" != i && "textarea" != i && s.moveUp(); break; case 34: "input" != i && "textarea" != i && s.moveDown(); break; case 36: s.moveTo(1); break; case 35: s.moveTo(total); break; default: return } }), !1 } }(window.jQuery), jQuery.easing.jswing = jQuery.easing.swing, jQuery.extend(jQuery.easing, { def: "easeOutQuad", swing: function (e, t, i, n, a) { return jQuery.easing[jQuery.easing.def](e, t, i, n, a) }, easeInQuad: function (e, t, i, n, a) { return n * (t /= a) * t + i }, easeOutQuad: function (e, t, i, n, a) { return -n * (t /= a) * (t - 2) + i }, easeInOutQuad: function (e, t, i, n, a) { return (t /= a / 2) < 1 ? n / 2 * t * t + i : -n / 2 * (--t * (t - 2) - 1) + i }, easeInCubic: function (e, t, i, n, a) { return n * (t /= a) * t * t + i }, easeOutCubic: function (e, t, i, n, a) { return n * ((t = t / a - 1) * t * t + 1) + i }, easeInOutCubic: function (e, t, i, n, a) { return (t /= a / 2) < 1 ? n / 2 * t * t * t + i : n / 2 * ((t -= 2) * t * t + 2) + i }, easeInQuart: function (e, t, i, n, a) { return n * (t /= a) * t * t * t + i }, easeOutQuart: function (e, t, i, n, a) { return -n * ((t = t / a - 1) * t * t * t - 1) + i }, easeInOutQuart: function (e, t, i, n, a) { return (t /= a / 2) < 1 ? n / 2 * t * t * t * t + i : -n / 2 * ((t -= 2) * t * t * t - 2) + i }, easeInQuint: function (e, t, i, n, a) { return n * (t /= a) * t * t * t * t + i }, easeOutQuint: function (e, t, i, n, a) { return n * ((t = t / a - 1) * t * t * t * t + 1) + i }, easeInOutQuint: function (e, t, i, n, a) { return (t /= a / 2) < 1 ? n / 2 * t * t * t * t * t + i : n / 2 * ((t -= 2) * t * t * t * t + 2) + i }, easeInSine: function (e, t, i, n, a) { return -n * Math.cos(t / a * (Math.PI / 2)) + n + i }, easeOutSine: function (e, t, i, n, a) { return n * Math.sin(t / a * (Math.PI / 2)) + i }, easeInOutSine: function (e, t, i, n, a) { return -n / 2 * (Math.cos(Math.PI * t / a) - 1) + i }, easeInExpo: function (e, t, i, n, a) { return 0 == t ? i : n * Math.pow(2, 10 * (t / a - 1)) + i }, easeOutExpo: function (e, t, i, n, a) { return t == a ? i + n : n * (-Math.pow(2, -10 * t / a) + 1) + i }, easeInOutExpo: function (e, t, i, n, a) { return 0 == t ? i : t == a ? i + n : (t /= a / 2) < 1 ? n / 2 * Math.pow(2, 10 * (t - 1)) + i : n / 2 * (-Math.pow(2, -10 * --t) + 2) + i }, easeInCirc: function (e, t, i, n, a) { return -n * (Math.sqrt(1 - (t /= a) * t) - 1) + i }, easeOutCirc: function (e, t, i, n, a) { return n * Math.sqrt(1 - (t = t / a - 1) * t) + i }, easeInOutCirc: function (e, t, i, n, a) { return (t /= a / 2) < 1 ? -n / 2 * (Math.sqrt(1 - t * t) - 1) + i : n / 2 * (Math.sqrt(1 - (t -= 2) * t) + 1) + i }, easeInElastic: function (e, t, i, n, a) { var o = 1.70158, s = 0, r = n; if (0 == t) return i; if (1 == (t /= a)) return i + n; if (s || (s = .3 * a), r < Math.abs(n)) { r = n; var o = s / 4 } else var o = s / (2 * Math.PI) * Math.asin(n / r); return -(r * Math.pow(2, 10 * (t -= 1)) * Math.sin(2 * (t * a - o) * Math.PI / s)) + i }, easeOutElastic: function (e, t, i, n, a) { var o = 1.70158, s = 0, r = n; if (0 == t) return i; if (1 == (t /= a)) return i + n; if (s || (s = .3 * a), r < Math.abs(n)) { r = n; var o = s / 4 } else var o = s / (2 * Math.PI) * Math.asin(n / r); return r * Math.pow(2, -10 * t) * Math.sin(2 * (t * a - o) * Math.PI / s) + n + i }, easeInOutElastic: function (e, t, i, n, a) { var o = 1.70158, s = 0, r = n; if (0 == t) return i; if (2 == (t /= a / 2)) return i + n; if (s || (s = .3 * a * 1.5), r < Math.abs(n)) { r = n; var o = s / 4 } else var o = s / (2 * Math.PI) * Math.asin(n / r); return 1 > t ? -.5 * r * Math.pow(2, 10 * (t -= 1)) * Math.sin(2 * (t * a - o) * Math.PI / s) + i : r * Math.pow(2, -10 * (t -= 1)) * Math.sin(2 * (t * a - o) * Math.PI / s) * .5 + n + i }, easeInBack: function (e, t, i, n, a, o) { return void 0 == o && (o = 1.70158), n * (t /= a) * t * ((o + 1) * t - o) + i }, easeOutBack: function (e, t, i, n, a, o) { return void 0 == o && (o = 1.70158), n * ((t = t / a - 1) * t * ((o + 1) * t + o) + 1) + i }, easeInOutBack: function (e, t, i, n, a, o) { return void 0 == o && (o = 1.70158), (t /= a / 2) < 1 ? n / 2 * t * t * (((o *= 1.525) + 1) * t - o) + i : n / 2 * ((t -= 2) * t * (((o *= 1.525) + 1) * t + o) + 2) + i }, easeInBounce: function (e, t, i, n, a) { return n - jQuery.easing.easeOutBounce(e, a - t, 0, n, a) + i }, easeOutBounce: function (e, t, i, n, a) { return (t /= a) < 1 / 2.75 ? 7.5625 * n * t * t + i : 2 / 2.75 > t ? n * (7.5625 * (t -= 1.5 / 2.75) * t + .75) + i : 2.5 / 2.75 > t ? n * (7.5625 * (t -= 2.25 / 2.75) * t + .9375) + i : n * (7.5625 * (t -= 2.625 / 2.75) * t + .984375) + i }, easeInOutBounce: function (e, t, i, n, a) { return a / 2 > t ? .5 * jQuery.easing.easeInBounce(e, 2 * t, 0, n, a) + i : .5 * jQuery.easing.easeOutBounce(e, 2 * t - a, 0, n, a) + .5 * n + i } }), function (e, t, i) { function n(e, t, i, n, a, o, s, r, d) { var l = !1; s = !0 === s && !0 === r, t = t || {}, t.original || (t.original = {}, l = !0), t.properties = t.properties || {}, t.secondary = t.secondary || {}, r = t.meta; for (var u = t.original, h = t.properties, f = t.secondary, p = c.length - 1; p >= 0; p--) { var v = c[p] + "transition-property", m = c[p] + "transition-duration", g = c[p] + "transition-timing-function"; i = s ? c[p] + "transform" : i, l && (u[v] = e.css(v) || "", u[m] = e.css(m) || "", u[g] = e.css(g) || ""), f[i] = s ? !0 === d || !0 === w && !1 !== d && y ? "translate3d(" + r.left + "px, " + r.top + "px, 0)" : "translate(" + r.left + "px," + r.top + "px)" : o, h[v] = (h[v] ? h[v] + "," : "") + i, h[m] = (h[m] ? h[m] + "," : "") + n + "ms", h[g] = (h[g] ? h[g] + "," : "") + a } return t } function a(e) { for (var t in e) return !1; return !0 } function o(e) { e = e.toUpperCase(); var t = { LI: "list-item", TR: "table-row", TD: "table-cell", TH: "table-cell", CAPTION: "table-caption", COL: "table-column", COLGROUP: "table-column-group", TFOOT: "table-footer-group", THEAD: "table-header-group", TBODY: "table-row-group" }; return "string" == typeof t[e] ? t[e] : "block" } function s(e) { return parseFloat(e.replace(e.match(/\D+$/), "")) } function r(e) { var t = !0; return e.each(function (e, i) { return t = t && i.ownerDocument }), t } var d = "top right bottom left opacity height width".split(" "), l = ["top", "right", "bottom", "left"], c = ["-webkit-", "-moz-", "-o-", ""], u = ["avoidTransforms", "useTranslate3d", "leaveTransforms"], h = /^([+-]=)?([\d+-.]+)(.*)$/, f = /([A-Z])/g, p = { secondary: {}, meta: { top: 0, right: 0, bottom: 0, left: 0 } }, v = null, m = !1, g = (document.body || document.documentElement).style, b = void 0 !== g.WebkitTransition || void 0 !== g.MozTransition || void 0 !== g.OTransition || void 0 !== g.transition, y = "WebKitCSSMatrix" in window && "m11" in new WebKitCSSMatrix, w = y; e.expr && e.expr.filters && (v = e.expr.filters.animated, e.expr.filters.animated = function (t) { return e(t).data("events") && e(t).data("events")["webkitTransitionEnd oTransitionEnd transitionend"] ? !0 : v.call(this, t) }), e.extend({ toggle3DByDefault: function () { return w = !w }, toggleDisabledByDefault: function () { return m = !m }, setDisabledByDefault: function (e) { return m = e } }), e.fn.translation = function () { if (!this[0]) return null; var e = window.getComputedStyle(this[0], null), t = { x: 0, y: 0 }; if (e) for (var i = c.length - 1; i >= 0; i--) { var n = e.getPropertyValue(c[i] + "transform"); if (n && /matrix/i.test(n)) { e = n.replace(/^matrix\(/i, "").split(/, |\)$/g), t = { x: parseInt(e[4], 10), y: parseInt(e[5], 10) }; break } } return t }, e.fn.animate = function (i, f, v, g) { i = i || {}; var y, w = !("undefined" != typeof i.bottom || "undefined" != typeof i.right), x = e.speed(f, v, g), C = this, _ = 0, T = function () { _--, 0 === _ && "function" == typeof x.complete && x.complete.apply(C, arguments) }; if (!(y = !0 === ("undefined" != typeof i.avoidCSSTransitions ? i.avoidCSSTransitions : m)) && !(y = !b) && !(y = a(i))) { var I; e: { for (I in i) if (!("width" != I && "height" != I || "show" != i[I] && "hide" != i[I] && "toggle" != i[I])) { I = !0; break e } I = !1 } y = I || 0 >= x.duration } return y ? t.apply(this, arguments) : this[!0 === x.queue ? "queue" : "each"](function () { var f, v = e(this), m = e.extend({}, x), g = function (t) { var n = v.data("jQe") || { original: {} }, a = {}; if (2 == t.eventPhase) { if (!0 !== i.leaveTransforms) { for (t = c.length - 1; t >= 0; t--) a[c[t] + "transform"] = ""; if (w && "undefined" != typeof n.meta) { t = 0; for (var o; o = l[t]; ++t) a[o] = n.meta[o + "_o"] + "px", e(this).css(o, a[o]) } } v.unbind("webkitTransitionEnd oTransitionEnd transitionend").css(n.original).css(a).data("jQe", null), "hide" === i.opacity && v.css({ display: "none", opacity: "" }), T.call(this) } }, b = { bounce: "cubic-bezier(0.0, 0.35, .5, 1.3)", linear: "linear", swing: "ease-in-out", easeInQuad: "cubic-bezier(0.550, 0.085, 0.680, 0.530)", easeInCubic: "cubic-bezier(0.550, 0.055, 0.675, 0.190)", easeInQuart: "cubic-bezier(0.895, 0.030, 0.685, 0.220)", easeInQuint: "cubic-bezier(0.755, 0.050, 0.855, 0.060)", easeInSine: "cubic-bezier(0.470, 0.000, 0.745, 0.715)", easeInExpo: "cubic-bezier(0.950, 0.050, 0.795, 0.035)", easeInCirc: "cubic-bezier(0.600, 0.040, 0.980, 0.335)", easeInBack: "cubic-bezier(0.600, -0.280, 0.735, 0.045)", easeOutQuad: "cubic-bezier(0.250, 0.460, 0.450, 0.940)", easeOutCubic: "cubic-bezier(0.215, 0.610, 0.355, 1.000)", easeOutQuart: "cubic-bezier(0.165, 0.840, 0.440, 1.000)", easeOutQuint: "cubic-bezier(0.230, 1.000, 0.320, 1.000)", easeOutSine: "cubic-bezier(0.390, 0.575, 0.565, 1.000)", easeOutExpo: "cubic-bezier(0.190, 1.000, 0.220, 1.000)", easeOutCirc: "cubic-bezier(0.075, 0.820, 0.165, 1.000)", easeOutBack: "cubic-bezier(0.175, 0.885, 0.320, 1.275)", easeInOutQuad: "cubic-bezier(0.455, 0.030, 0.515, 0.955)", easeInOutCubic: "cubic-bezier(0.645, 0.045, 0.355, 1.000)", easeInOutQuart: "cubic-bezier(0.770, 0.000, 0.175, 1.000)", easeInOutQuint: "cubic-bezier(0.860, 0.000, 0.070, 1.000)", easeInOutSine: "cubic-bezier(0.445, 0.050, 0.550, 0.950)", easeInOutExpo: "cubic-bezier(1.000, 0.000, 0.000, 1.000)", easeInOutCirc: "cubic-bezier(0.785, 0.135, 0.150, 0.860)", easeInOutBack: "cubic-bezier(0.680, -0.550, 0.265, 1.550)" }, y = {}, b = b[m.easing || "swing"] ? b[m.easing || "swing"] : m.easing || "swing"; for (f in i) if (-1 === e.inArray(f, u)) { var C, I = -1 < e.inArray(f, l), k = v, z = i[f], M = f, S = I && !0 !== i.avoidTransforms; if ("d" == M) C = void 0; else if (r(k)) { var O = h.exec(z); C = "auto" === k.css(M) ? 0 : k.css(M), C = "string" == typeof C ? s(C) : C, "string" == typeof z && s(z); var S = !0 === S ? 0 : C, q = k.is(":hidden"), D = k.translation(); "left" == M && (S = parseInt(C, 10) + D.x), "right" == M && (S = parseInt(C, 10) + D.x), "top" == M && (S = parseInt(C, 10) + D.y), "bottom" == M && (S = parseInt(C, 10) + D.y), O || "show" != z ? !O && "hide" == z && (S = 0) : (S = 1, q && k.css({ display: o(k.context.tagName), opacity: 0 })), O ? (k = parseFloat(O[2]), O[1] && (k = ("-=" === O[1] ? -1 : 1) * k + parseInt(S, 10)), C = k) : C = S } else C = void 0; if (O = f, k = C, z = v, r(z) ? (M = -1 < e.inArray(O, d), "width" != O && "height" != O && "opacity" != O || parseFloat(k) !== parseFloat(z.css(O)) || (M = !1), O = M) : O = !1, O) { var O = v, k = f, z = m.duration, M = b, I = I && !0 !== i.avoidTransforms, S = w, q = i.useTranslate3d, D = (D = O.data("jQe")) && !a(D) ? D : e.extend(!0, {}, p), P = C; if (-1 < e.inArray(k, l)) { var E = D.meta, $ = s(O.css(k)) || 0, Q = k + "_o", P = C - $; E[k] = P, E[Q] = "auto" == O.css(k) ? 0 + P : $ + P || 0, D.meta = E, S && 0 === P && (P = 0 - E[Q], E[k] = P, E[Q] = 0) } O.data("jQe", n(O, D, k, z, M, P, I, S, q)) } else y[f] = i[f] } if (v.unbind("webkitTransitionEnd oTransitionEnd transitionend"), !(f = v.data("jQe")) || a(f) || a(f.secondary)) m.queue = !1; else { _++, v.css(f.properties); var j = f.secondary; setTimeout(function () { v.bind("webkitTransitionEnd oTransitionEnd transitionend", g).css(j) }) } return a(y) || (_++, t.apply(v, [y, { duration: m.duration, easing: e.easing[m.easing] ? m.easing : e.easing.swing ? "swing" : "linear", complete: T, queue: m.queue }])), !0 }) }, e.fn.animate.defaults = {}, e.fn.stop = function (t, n, o) { return b ? (t && this.queue([]), this.each(function () { var s = e(this), r = s.data("jQe"); if (r && !a(r)) { var d, l = {}; if (n) { if (l = r.secondary, !o && void 0 !== typeof r.meta.left_o || void 0 !== typeof r.meta.top_o) for (l.left = void 0 !== typeof r.meta.left_o ? r.meta.left_o : "auto", l.top = void 0 !== typeof r.meta.top_o ? r.meta.top_o : "auto", d = c.length - 1; d >= 0; d--) l[c[d] + "transform"] = "" } else if (!a(r.secondary)) { var u = window.getComputedStyle(s[0], null); if (u) for (var h in r.secondary) if (r.secondary.hasOwnProperty(h) && (h = h.replace(f, "-$1").toLowerCase(), l[h] = u.getPropertyValue(h), !o && /matrix/i.test(l[h]))) for (d = l[h].replace(/^matrix\(/i, "").split(/, |\)$/g), l.left = parseFloat(d[4]) + parseFloat(s.css("left")) + "px" || "auto", l.top = parseFloat(d[5]) + parseFloat(s.css("top")) + "px" || "auto", d = c.length - 1; d >= 0; d--) l[c[d] + "transform"] = "" } s.unbind("webkitTransitionEnd oTransitionEnd transitionend"), s.css(r.original).css(l).data("jQe", null) } else i.apply(s, [t, n]) }), this) : i.apply(this, [t, n]) } }(jQuery, jQuery.fn.animate, jQuery.fn.stop), function (e, t) { var i, n = "superslides"; i = function (i, n) { this.options = t.extend({ play: 6e3, animation_speed: 1e3, animation_easing: "swing", animation: "slide", inherit_width_from: e, inherit_height_from: e, pagination: !0, hashchange: !1, scrollable: !0, elements: { preserve: ".preserve", nav: ".slides-navigation", container: ".slides-container", pagination: ".slides-pagination" } }, n); var a = this, o = t("<div>", { "class": "slides-control" }), s = 1; this.$el = t(i), this.$container = this.$el.find(this.options.elements.container); var r = function () { return s = a._findMultiplier(), a.$el.on("click", a.options.elements.nav + " a", function (e) { e.preventDefault(), a.stop(), t(this).hasClass("next") ? a.animate("next", function () { a.start() }) : a.animate("prev", function () { a.start() }) }), t(document).on("keyup", function (e) { 37 === e.keyCode && a.animate("prev"), 39 === e.keyCode && a.animate("next") }), t(e).on("resize", function () { setTimeout(function () { var e = a.$container.children(); a.width = a._findWidth(), a.height = a._findHeight(), e.css({ width: a.width, left: a.width }), a.css.containers(), a.css.images() }, 10) }), a.options.hashchange && t(e).on("hashchange", function () { var e, t = a._parseHash(); e = a._upcomingSlide(t), e >= 0 && e !== a.current && a.animate(e) }), a.pagination._events(), a.start(), a }, d = { containers: function () { a.init ? (a.$el.css({ height: a.height }), a.$control.css({ width: a.width * s, left: -a.width }), a.$container.css({})) : (t("body").css({ margin: 0 }), a.$el.css({ position: "relative", overflow: "hidden", width: "100%", height: a.height }), a.$control.css({ position: "relative", transform: "translate3d(0)", height: "100%", width: a.width * s, left: -a.width }), a.$container.css({ display: "none", margin: "0", padding: "0", listStyle: "none", position: "relative", height: "100%" })), 1 === a.size() && a.$el.find(a.options.elements.nav).hide() }, images: function () { var e = a.$container.find("img").not(a.options.elements.preserve); e.removeAttr("width").removeAttr("height").css({ "-webkit-backface-visibility": "hidden", "-ms-interpolation-mode": "bicubic", position: "absolute", left: "0", top: "0", "z-index": "-1", "max-width": "none" }), e.each(function () { var e = a.image._aspectRatio(this), i = this; if (t.data(this, "processed")) a.image._scale(i, e), a.image._center(i, e); else { var n = new Image; n.onload = function () { a.image._scale(i, e), a.image._center(i, e), t.data(i, "processed", !0) }, n.src = this.src } }) }, children: function () { var e = a.$container.children(); e.is("img") && (e.each(function () { if (t(this).is("img")) { t(this).wrap("<div>"); var e = t(this).attr("id"); t(this).removeAttr("id"), t(this).parent().attr("id", e) } }), e = a.$container.children()), a.init || e.css({ display: "none", left: 2 * a.width }), e.css({ position: "absolute", overflow: "hidden", height: "100%", width: a.width, top: 0, zIndex: 0 }) } }, l = { slide: function (e, t) { var i = a.$container.children(), n = i.eq(e.upcoming_slide); n.css({ left: e.upcoming_position, display: "block" }), a.$control.animate({ left: e.offset }, a.options.animation_speed, a.options.animation_easing, function () { a.size() > 1 && (a.$control.css({ left: -a.width }), i.eq(e.upcoming_slide).css({ left: a.width, zIndex: 2 }), e.outgoing_slide >= 0 && i.eq(e.outgoing_slide).css({ left: a.width, display: "none", zIndex: 0 })), t() }) }, fade: function (e, t) { var i = this, n = i.$container.children(), a = n.eq(e.outgoing_slide), o = n.eq(e.upcoming_slide); o.css({ left: this.width, opacity: 0, display: "block" }).animate({ opacity: 1 }, i.options.animation_speed, i.options.animation_easing), e.outgoing_slide >= 0 ? a.animate({ opacity: 0 }, i.options.animation_speed, i.options.animation_easing, function () { i.size() > 1 && (n.eq(e.upcoming_slide).css({ zIndex: 2 }), e.outgoing_slide >= 0 && n.eq(e.outgoing_slide).css({ opacity: 1, display: "none", zIndex: 0 })), t() }) : (o.css({ zIndex: 2 }), t()) } }; l = t.extend(l, t.fn.superslides.fx); var c = { _centerY: function (e) { var i = t(e); i.css({ top: (a.height - i.height()) / 2 }) }, _centerX: function (e) { var i = t(e); i.css({ left: (a.width - i.width()) / 2 }) }, _center: function (e) { a.image._centerX(e), a.image._centerY(e) }, _aspectRatio: function (e) { if (!e.naturalHeight && !e.naturalWidth) { var t = new Image; t.src = e.src, e.naturalHeight = t.height, e.naturalWidth = t.width } return e.naturalHeight / e.naturalWidth }, _scale: function (e, i) { i = i || a.image._aspectRatio(e); var n = a.height / a.width, o = t(e); o.css(n > i ? { height: a.height, width: a.height / i } : { height: a.width * i, width: a.width }) } }, u = { _setCurrent: function (e) { if (a.$pagination) { var t = a.$pagination.children(); t.removeClass("current"), t.eq(e).addClass("current") } }, _addItem: function (e) { var i = e + 1, n = i, o = a.$container.children().eq(e), s = o.attr("id"), r = t("#slide" + i).attr("data-text"); s && (n = i); var d = t("<a>", { href: "#" + n, text: r }); d.appendTo(a.$pagination) }, _setup: function () { if (a.options.pagination && 1 !== a.size()) { var e = t("<nav>", { "class": a.options.elements.pagination.replace(/^\./, "") }); a.$pagination = e.appendTo(a.$el); for (var i = 0; i < a.size() ; i++) a.pagination._addItem(i) } }, _events: function () { a.$el.on("click", a.options.elements.pagination + " a", function (e) { e.preventDefault(); var t, i = a._parseHash(this.hash); t = a._upcomingSlide(i, !0), t !== a.current && a.animate(t, function () { a.start() }) }) } }; return this.css = d, this.image = c, this.pagination = u, this.fx = l, this.animation = this.fx[this.options.animation], this.$control = this.$container.wrap(o).parent(".slides-control"), a._findPositions(), a.width = a._findWidth(), a.height = a._findHeight(), this.css.children(), this.css.containers(), this.css.images(), this.pagination._setup(), r() }, i.prototype = { _findWidth: function () { return t(this.options.inherit_width_from).width() }, _findHeight: function () { return t(this.options.inherit_height_from).height() }, _findMultiplier: function () { return 1 === this.size() ? 1 : 3 }, _upcomingSlide: function (e, t) { if (t && !isNaN(e) && (e -= 1), /next/.test(e)) return this._nextInDom(); if (/prev/.test(e)) return this._prevInDom(); if (/\d/.test(e)) return +e; if (e && /\w/.test(e)) { var i = this._findSlideById(e); return i >= 0 ? i : 0 } return 0 }, _findSlideById: function (e) { return this.$container.find("#" + e).index() }, _findPositions: function (e, t) { t = t || this, void 0 === e && (e = -1), t.current = e, t.next = t._nextInDom(), t.prev = t._prevInDom() }, _nextInDom: function () { var e = this.current + 1; return e === this.size() && (e = 0), e }, _prevInDom: function () { var e = this.current - 1; return 0 > e && (e = this.size() - 1), e }, _parseHash: function (t) { return t = t || e.location.hash, t = t.replace(/^#/, ""), t && !isNaN(+t) && (t = +t), t }, size: function () { return this.$container.children().length }, destroy: function () { return this.$el.removeData() }, update: function () { this.css.children(), this.css.containers(), this.css.images(), this.pagination._addItem(this.size()), this._findPositions(this.current), this.$el.trigger("updated.slides") }, stop: function () { clearInterval(this.play_id), delete this.play_id, this.$el.trigger("stopped.slides") }, start: function () { var i = this; i.options.hashchange ? t(e).trigger("hashchange") : this.animate(), this.options.play && (this.play_id && this.stop(), this.play_id = setInterval(function () { i.animate() }, this.options.play)), this.$el.trigger("started.slides") }, animate: function (t, i) { var n = this, a = {}; if (!(this.animating || (this.animating = !0, void 0 === t && (t = "next"), a.upcoming_slide = this._upcomingSlide(t), a.upcoming_slide >= this.size()))) { if (a.outgoing_slide = this.current, a.upcoming_position = 2 * this.width, a.offset = -a.upcoming_position, ("prev" === t || t < a.outgoing_slide) && (a.upcoming_position = 0, a.offset = 0), n.size() > 1 && n.pagination._setCurrent(a.upcoming_slide), n.options.hashchange) { var o = a.upcoming_slide + 1, s = n.$container.children(":eq(" + a.upcoming_slide + ")").attr("id"); s ? e.location.hash = s : e.location.hash = o } 1 === n.size() && (n.stop(), n.options.play = 0, n.options.animation_speed = 0, a.upcoming_slide = 0, a.outgoing_slide = -1), n.$el.trigger("animating.slides", [a]), n.animation(a, function () { n._findPositions(a.upcoming_slide, n), "function" == typeof i && i(), n.animating = !1, n.$el.trigger("animated.slides"), n.init || (n.$el.trigger("init.slides"), n.init = !0, n.$container.fadeIn("fast")) }) } } }, t.fn[n] = function (e, a) { var o = []; return this.each(function () { var s, r, d; return s = t(this), r = s.data(n), d = "object" == typeof e && e, r || (o = s.data(n, r = new i(this, d))), "string" == typeof e && (o = r[e], "function" == typeof o) ? o = o.call(r, a) : void 0 }), o }, t.fn[n].fx = {} }(this, jQuery), function (e) { var t = function (t, i) { var n = e(t), a = n.clone(), o = n.attr("href"), s = e(n.attr("data-target") || o && o.replace(/.*(?=#[^\s]+$)/, "")), r = {}; if (s.length || (s = n.next(i.data_selector)), s.length) { if (this.set_from_attr(t, i), $wrap = e('<div class="drop-panel" />', { position: "relative", "z-index": 1, display: "block", overflow: "hidden" }).append(a).append(s), n.replaceWith($wrap), s.hide(), $wrap.css({ position: "relative", overflow: "hidden", display: "block" }), i.find_image && n.not("img")) var d = $wrap.find("img"), l = d.width(), c = d.height(); else var l = $wrap.outerWidth(), c = $wrap.outerHeight(); var u = i.width || l, h = i.height || c; s.css({ width: u, height: h, position: "absolute", "z-index": 33, overflow: "hidden" }); var r = {}; if (i.overlay_bg && (r.background = i.overlay_bg), i.overlay_opacity < 1 && (r.opacity = i.overlay_opacity), r.left = "left" == i.overlay_x ? 0 : "right" == i.overlay_x ? l - u : (l - u) / 2 + "px", r.top = "top" == i.overlay_y ? 0 : "bottom" == i.overlay_y ? c - h : (c - h) / 2 + "px", s.css(r), "slide" == i.effect) { var f = {}; switch (i.direction) { case "top": f.top = "-" + h + "px"; break; case "bottom": f.top = c + "px"; break; case "left": f.left = "-" + u + "px"; break; case "right": default: f.left = l + "px" } s.css("z-index", i.zindex + 1).css(f), $wrap.hover(function () { s.show().stop(!0, !0).animate({ top: r.top, left: r.left }, +i.speed, i.onshow()) }, function () { s.show().stop(!0, !0).animate(f, +i.speed, i.onhide()) }) } else "fade" == i.effect ? (s.css("z-index", i.zindex + 1).hide(), $wrap.hover(function () { s.stop(!0, !0).fadeIn(+i.speed, i.onshow()) }, function () { s.stop(!0, !0).fadeOut(+i.speed, i.onhide()) })) : (s.css("z-index", i.zindex + 1).hide(), $wrap.hover(function () { s.show(0, i.onshow()) }, function () { s.hide(0, i.onhide()) })) } }; t.prototype = { constructor: t, set_from_attr: function (e, t) { for (var i = e.attributes, n = i.length, a = 0; n > a; a++) attr = i.item(a), /cap-/i.test(attr.nodeName) && (t[attr.nodeName.replace("cap-", "")] = attr.nodeValue) } }, e.fn.hcaptions = function (i) { return this.each(function () { var n = e(this), a = n.data("captions"), o = e.extend({}, e.fn.hcaptions.defaults, n.data(), "object" == typeof i && i); a || n.data("captions", a = new t(this, o)), "string" == typeof i && a[i]() }) }, e.fn.hcaptions.defaults = { data_selector: ".cap-overlay", width: 0, height: 0, overlay_x: "center", overlay_y: "center", overlay_bg: "", overlay_opacity: 1, effect: "slide", speed: 400, direction: "top", zindex: 2, find_image: !1, onshow: function () { }, onhide: function () { } } }(jQuery), function (e, t, i) {
    e.fn.responsiveSlides = function (n) {
        var a = e.extend({ auto: !0, speed: 500, timeout: 4e3, pager: !1, nav: !1, random: !1, pause: !1, pauseControls: !0, prevText: "Previous", nextText: "Next", maxwidth: "", navContainer: "", manualControls: "", namespace: "rslides", before: e.noop, after: e.noop }, n); return this.each(function () {
            i++; var o, s, r, d, l, c, u = e(this), h = 0, f = u.children(), p = f.size(), v = parseFloat(a.speed), m = parseFloat(a.timeout), g = parseFloat(a.maxwidth), b = a.namespace, y = b + i, w = b + "_nav " + y + "_nav", x = b + "_here", C = y + "_on", _ = y + "_s", T = e("<ul class='" + b + "_tabs " + y + "_tabs' />"), I = { "float": "left", position: "relative", opacity: 1, zIndex: 2 }, k = { "float": "none", position: "absolute", opacity: 0, zIndex: 1 }, z = function () { var e = document.body || document.documentElement, t = e.style, i = "transition"; if ("string" == typeof t[i]) return !0; o = ["Moz", "Webkit", "Khtml", "O", "ms"], i = i.charAt(0).toUpperCase() + i.substr(1); var n; for (n = 0; n < o.length; n++) if ("string" == typeof t[o[n] + i]) return !0; return !1 }(), M = function (t) { a.before(t), z ? (f.removeClass(C).css(k).eq(t).addClass(C).css(I), h = t, setTimeout(function () { a.after(t) }, v)) : f.stop().fadeOut(v, function () { e(this).removeClass(C).css(k).css("opacity", 1) }).eq(t).fadeIn(v, function () { e(this).addClass(C).css(I), a.after(t), h = t }) }; if (a.random && (f.sort(function () { return Math.round(Math.random()) - .5 }), u.empty().append(f)), f.each(function (e) { this.id = _ + e }), u.addClass(b + " " + y), n && n.maxwidth && u.css("max-width", g), f.hide().css(k).eq(0).addClass(C).css(I).show(), z && f.show().css({ "-webkit-transition": "opacity " + v + "ms ease-in-out", "-moz-transition": "opacity " + v + "ms ease-in-out", "-o-transition": "opacity " + v + "ms ease-in-out", transition: "opacity " + v + "ms ease-in-out" }), f.size() > 1) {
                if (v + 100 > m) return; if (a.pager && !a.manualControls) { var S = []; f.each(function (e) { var t = e + 1; S += "<li><a href='#' class='" + _ + t + "'>" + t + "</a></li>" }), T.append(S), n.navContainer ? e(a.navContainer).append(T) : u.after(T) } if (a.manualControls && (T = e(a.manualControls), T.addClass(b + "_tabs " + y + "_tabs")), (a.pager || a.manualControls) && T.find("li").each(function (t) { e(this).addClass(_ + (t + 1)) }), (a.pager || a.manualControls) && (c = T.find("a"), s = function (e) {
                        c.closest("li").removeClass(x).eq(e).addClass(x);
                    }), a.auto && (r = function () { l = setInterval(function () { f.stop(!0, !0); var e = p > h + 1 ? h + 1 : 0; (a.pager || a.manualControls) && s(e), M(e) }, m) })(), d = function () { a.auto && (clearInterval(l), r()) }, a.pause && u.hover(function () { clearInterval(l) }, function () { d() }), (a.pager || a.manualControls) && (c.bind("click", function (t) { t.preventDefault(), a.pauseControls || d(); var i = c.index(this); h === i || e("." + C).queue("fx").length || (s(i), M(i)) }).eq(0).closest("li").addClass(x), a.pauseControls && c.hover(function () { clearInterval(l) }, function () { d() })), a.nav) { var O = "<a href='#' class='" + w + " prev'>" + a.prevText + "</a><a href='#' class='" + w + " next'>" + a.nextText + "</a>"; n.navContainer ? e(a.navContainer).append(O) : u.after(O); var q = e("." + y + "_nav"), D = q.filter(".prev"); q.bind("click", function (t) { t.preventDefault(); var i = e("." + C); if (!i.queue("fx").length) { var n = f.index(i), o = n - 1, r = p > n + 1 ? h + 1 : 0; M(e(this)[0] === D[0] ? o : r), (a.pager || a.manualControls) && s(e(this)[0] === D[0] ? o : r), a.pauseControls || d() } }), a.pauseControls && q.hover(function () { clearInterval(l) }, function () { d() }) }
            } if ("undefined" == typeof document.body.style.maxWidth && n.maxwidth) { var P = function () { u.css("width", "100%"), u.width() > g && u.css("width", g) }; P(), e(t).bind("resize", function () { P() }) }
        })
    }
}(jQuery, this, 0), function (e) { var t = function (t, i) { t.data("flipped", !0); var a = "rotate" + t.data("axis"); t.find(t.data("front")).css({ transform: a + (t.data("reverse") ? "(-180deg)" : "(180deg)"), "z-index": "0" }), t.find(t.data("back")).css({ transform: a + "(0deg)", "z-index": "1" }), t.one(n(), function () { e(this).trigger("flip:done"), void 0 !== i && i.call(this) }) }, i = function (t, i) { t.data("flipped", !1); var a = "rotate" + t.data("axis"); t.find(t.data("front")).css({ transform: a + "(0deg)", "z-index": "1" }), t.find(t.data("back")).css({ transform: a + (t.data("reverse") ? "(180deg)" : "(-180deg)"), "z-index": "0" }), t.one(n(), function () { e(this).trigger("flip:done"), void 0 !== i && i.call(this) }) }, n = function () { var e, t = document.createElement("fakeelement"), i = { transition: "transitionend", OTransition: "oTransitionEnd", MozTransition: "transitionend", WebkitTransition: "webkitTransitionEnd" }; for (e in i) if (void 0 !== t.style[e]) return i[e] }; e.fn.flip = function (n, o) { return "function" == typeof n && (o = n), this.each(function () { var s = e(this); if (void 0 === n || "boolean" != typeof n && "string" != typeof n) if (s.data("initiated")) !n || void 0 === n.axis && void 0 === n.reverse || a.call(this, n, function () { s.trigger("flip:change"), void 0 !== o && o.call(this) }); else { s.data("initiated", !0); var r = e.extend({ axis: "y", reverse: !1, trigger: "click", speed: 500, forceHeight: !1, forceWidth: !1, autoSize: !0, front: "auto", back: "auto" }, n); "auto" == r.front ? r.front = s.find(".front").length > 0 ? ".front" : "div:first-child" : "autostrict" == r.front && (r.front = "div:first-child"), "auto" == r.back ? r.back = s.find(".back").length > 0 ? ".back" : "div:first-child + div" : "autostrict" == r.back && (r.back = "div:first-child + div"), s.data("reverse", r.reverse), s.data("axis", r.axis), s.data("front", r.front), s.data("back", r.back); var d = "rotate" + ("x" == r.axis.toLowerCase() ? "x" : "y"), l = 2 * s["outer" + ("rotatex" == d ? "Height" : "Width")](); s.find(s.data("back")).css({ transform: d + "(" + (r.reverse ? "180deg" : "-180deg") + ")" }), s.css({ perspective: l, position: "relative" }); var c = r.speed / 1e3 || .5, u = s.find(r.front).add(r.back, s); if (r.forceHeight ? u.outerHeight(s.height()) : r.autoSize && u.css({ height: "100%" }), r.forceWidth ? u.outerWidth(s.width()) : r.autoSize && u.css({ width: "100%" }), u.css({ "backface-visibility": "hidden", "transform-style": "preserve-3d", position: "absolute", "z-index": "1" }), u.find("*").css({ "backface-visibility": "hidden" }), s.find(s.data("back")).css({ transform: d + "(" + (r.reverse ? "180deg" : "-180deg") + ")", "z-index": "0" }), (window.chrome || window.Intl && Intl.v8BreakIterator) && "CSS" in window && s.css({ "-webkit-transform-style": "preserve-3d" }), setTimeout(function () { u.css({ transition: "all " + c + "s ease-out" }), void 0 !== o && o.call(this) }, 20), "click" == r.trigger.toLowerCase()) s.on(e.fn.tap ? "tap" : "click", function (n) { n || (n = window.event), s.find(e(n.target).closest('button, a, input[type="submit"]')).length || (s.data("flipped") ? i(s) : t(s)) }); else if ("hover" == r.trigger.toLowerCase()) { var h = function () { s.unbind("mouseleave", f), t(s), setTimeout(function () { s.bind("mouseleave", f), s.is(":hover") || i(s) }, r.speed + 150) }, f = function () { i(s) }; s.mouseenter(h), s.mouseleave(f) } } else "toggle" == n && (n = !s.data("flipped")), n ? t(s, o) : i(s, o) }), this }; var a = function (t, i) { var n = !1; if (void 0 !== t.axis && e(this).data("axis") != t.axis.toLowerCase() && (e(this).data("axis", t.axis.toLowerCase()), n = !0), void 0 !== t.reverse && e(this).data("reverse") != t.reverse && (e(this).data("reverse", t.reverse), n = !0), n) { var a = e(this).find(e(this).data("front")).add(e(this).data("back"), e(this)), o = a.css("transition"); a.css({ transition: "none" }); var s = "rotate" + e(this).data("axis"); e(this).data("flipped") ? e(this).find(e(this).data("front")).css({ transform: s + (e(this).data("reverse") ? "(-180deg)" : "(180deg)"), "z-index": "0" }) : e(this).find(e(this).data("back")).css({ transform: s + "(" + (e(this).data("reverse") ? "180deg" : "-180deg") + ")", "z-index": "0" }), setTimeout(function () { a.css({ transition: o }), i.call(this) }.bind(this), 0) } else setTimeout(i.bind(this), 0) } }(jQuery), function (e) { "use strict"; e.fn.lightGallery = function (t) { var i, n, a, o, s, r, d, l, c, u, h, f = { mode: "slide", useCSS: !0, cssEasing: "ease", easing: "linear", speed: 600, addClass: "", closable: !0, loop: !1, auto: !1, pause: 4e3, escKey: !0, controls: !0, hideControlOnEnd: !1, preload: 1, showAfterLoad: !0, selector: null, index: !1, lang: { allPhotos: "All photos" }, counter: !1, exThumbImage: !1, thumbnail: !0, showThumbByDefault: !1, animateThumb: !0, currentPagerPosition: "middle", thumbWidth: 100, thumbMargin: 5, mobileSrc: !1, mobileSrcMaxWidth: 640, swipeThreshold: 50, enableTouch: !0, enableDrag: !0, vimeoColor: "CCCCCC", youtubePlayerParams: !1, videoAutoplay: !0, videoMaxWidth: "855px", dynamic: !1, dynamicEl: [], onOpen: function (e) { }, onSlideBefore: function (e) { }, onSlideAfter: function (e) { }, onSlideNext: function (e) { }, onSlidePrev: function (e) { }, onBeforeClose: function (e) { }, onCloseAfter: function (e) { } }, p = e(this), v = this, m = null, g = 0, b = !1, y = !1, w = void 0 !== document.createTouch || "ontouchstart" in window || "onmsgesturechange" in window || navigator.msMaxTouchPoints, x = !1, C = !1, _ = !1, T = e.extend(!0, {}, f, t), I = { init: function () { p.each(function () { var t = e(this); T.dynamic ? (m = T.dynamicEl, g = 0, d = g, k.init(g)) : (m = null !== T.selector ? e(T.selector) : t.children(), m.on("click", function (i) { m = null !== T.selector ? e(T.selector) : t.children(), i.preventDefault(), i.stopPropagation(), g = m.index(this), d = g, k.init(g) })) }) } }, k = { init: function () { b = !0, this.structure(), this.getWidth(), this.closeSlide(), this.autoStart(), this.counter(), this.slideTo(), this.buildThumbnail(), this.keyPress(), T.index ? (this.slide(T.index), this.animateThumb(T.index)) : (this.slide(g), this.animateThumb(g)), T.enableDrag && this.touch(), T.enableTouch && this.enableTouch(), setTimeout(function () { i.addClass("opacity") }, 50) }, structure: function () { e("body").append('<div id="lg-outer" class="' + T.addClass + '"><div id="lg-gallery"><div id="lg-slider"></div><a id="lg-close" class="close"></a></div></div>').addClass("light-gallery"), n = e("#lg-outer"), i = e("#lg-gallery"), T.showAfterLoad === !0 && i.addClass("show-after-load"), a = i.find("#lg-slider"); var t = ""; if (T.dynamic) for (var s = 0; s < T.dynamicEl.length; s++) t += '<div class="lg-slide"></div>'; else m.each(function () { t += '<div class="lg-slide"></div>' }); a.append(t), o = i.find(".lg-slide") }, closeSlide: function () { T.closable && e("#lg-outer").on("click", function (t) { e(t.target).is(".lg-slide") && v.destroy(!1) }), e("#lg-close").bind("click touchend", function () { v.destroy(!1) }) }, getWidth: function () { var t = function () { u = e(window).width() }; e(window).bind("resize.lightGallery", t()) }, doCss: function () { var e = function () { for (var e = ["transition", "MozTransition", "WebkitTransition", "OTransition", "msTransition", "KhtmlTransition"], t = document.documentElement, i = 0; i < e.length; i++) if (e[i] in t.style) return !0 }; return T.useCSS && e() ? !0 : !1 }, enableTouch: function () { var t = this; if (w) { var i = {}, n = {}; e("body").on("touchstart.lightGallery", function (e) { n = e.originalEvent.targetTouches[0], i.pageX = e.originalEvent.targetTouches[0].pageX, i.pageY = e.originalEvent.targetTouches[0].pageY }), e("body").on("touchmove.lightGallery", function (e) { var t = e.originalEvent; n = t.targetTouches[0], e.preventDefault() }), e("body").on("touchend.lightGallery", function (e) { var a = n.pageX - i.pageX, o = T.swipeThreshold; a >= o ? (t.prevSlide(), clearInterval(h)) : -o >= a && (t.nextSlide(), clearInterval(h)) }) } }, touch: function () { var t, i, n = this; e(".light-gallery").bind("mousedown", function (e) { e.stopPropagation(), e.preventDefault(), t = e.pageX }), e(".light-gallery").bind("mouseup", function (e) { e.stopPropagation(), e.preventDefault(), i = e.pageX, i - t > 20 ? n.prevSlide() : t - i > 20 && n.nextSlide() }) }, isVideo: function (e, t) { var i = e.match(/\/\/(?:www\.)?youtu(?:\.be|be\.com)\/(?:watch\?v=|embed\/)?([a-z0-9_\-]+)/i), n = e.match(/\/\/(?:www\.)?vimeo.com\/([0-9a-z\-_]+)/i), a = !1; return T.dynamic ? "true" == T.dynamicEl[t].iframe && (a = !0) : "true" == m.eq(t).attr("data-iframe") && (a = !0), i || n || a ? !0 : void 0 }, loadVideo: function (t, i) { var n = t.match(/\/\/(?:www\.)?youtu(?:\.be|be\.com)\/(?:watch\?v=|embed\/)?([a-z0-9_\-]+)/i), a = t.match(/\/\/(?:www\.)?vimeo.com\/([0-9a-z\-_]+)/i), o = "", s = ""; if (n) { if (s = T.videoAutoplay === !0 && y === !1 ? "?autoplay=1&rel=0&wmode=opaque&showinfo=0" : "?wmode=opaque", T.youtubePlayerParams) { var r = e.param(T.youtubePlayerParams); s = s + "&" + r } o = '<iframe class="object" width="560" height="315" src="//www.youtube.com/embed/' + n[1] + s + '" frameborder="0" allowfullscreen></iframe>' } else a ? (s = T.videoAutoplay === !0 && y === !1 ? "autoplay=1&amp;" : "", o = '<iframe class="object" id="video' + i + '" width="560" height="315"  src="http://player.vimeo.com/video/' + a[1] + "?" + s + "byline=0&amp;portrait=0&amp;color=" + T.vimeoColor + '" frameborder="0" webkitAllowFullScreen mozallowfullscreen allowFullScreen></iframe>') : o = '<iframe class="object" frameborder="0" src="' + t + '"  allowfullscreen="true"></iframe>'; return '<div class="video-cont" style="max-width:' + T.videoMaxWidth + ' !important;"><div class="video">' + o + "</div></div>" }, addHtml: function (t) { var i = null; if (i = T.dynamic ? T.dynamicEl[t]["sub-html"] : m.eq(t).attr("data-sub-html"), "undefined" != typeof i && null !== i) { var n = i.substring(0, 1); i = "." == n || "#" == n ? e(i).html() : i, o.eq(t).append(i) } }, preload: function (e) { for (var t = e, i = 0; i <= T.preload && !(i >= m.length - e) ; i++) this.loadContent(t + i, !0); for (var n = 0; n <= T.preload && !(0 > t - n) ; n++) this.loadContent(t - n, !0) }, loadObj: function (e, t) { var i = this; o.eq(t).find(".object").on("load error", function () { o.eq(t).addClass("complete") }), e === !1 && (o.eq(t).hasClass("complete") ? i.preload(t) : o.eq(t).find(".object").on("load error", function () { i.preload(t) })) }, loadContent: function (t, i) { var n, a = this; m.length - t, T.preload > m.length && (T.preload = m.length), T.mobileSrc === !0 && u <= T.mobileSrcMaxWidth && (n = T.dynamic ? T.dynamicEl[t].mobileSrc : m.eq(t).attr("data-responsive-src")), n || (n = T.dynamic ? T.dynamicEl[t].src : m.eq(t).attr("data-src")); var s = 0; i === !0 && (s = T.speed + 400), "undefined" != typeof n && "" !== n ? a.isVideo(n, t) ? setTimeout(function () { o.eq(t).hasClass("loaded") || (o.eq(t).prepend(a.loadVideo(n, t)), a.addHtml(t), o.eq(t).addClass("loaded"), T.auto && T.videoAutoplay === !0 && clearInterval(h)), a.loadObj(i, t) }, s) : setTimeout(function () { o.eq(t).hasClass("loaded") || (o.eq(t).prepend('<img class="object" src="' + n + '" />'), a.addHtml(t), o.eq(t).addClass("loaded")), a.loadObj(i, t) }, s) : setTimeout(function () { if (!o.eq(t).hasClass("loaded")) { var n = null; if (n = T.dynamic ? T.dynamicEl[t].html : m.eq(t).attr("data-html"), "undefined" != typeof n && null !== n) { var s = n.substring(0, 1); n = "." == s || "#" == s ? e(n).html() : n } "undefined" != typeof n && null !== n && o.eq(t).append('<div class="video-cont" style="max-width:' + T.videoMaxWidth + ' !important;"><div class="video">' + n + "</div></div>"), a.addHtml(t), o.eq(t).addClass("loaded complete"), T.auto && T.videoAutoplay === !0 && clearInterval(h) } a.loadObj(i, t) }, s) }, counter: function () { if (T.counter === !0) { var t = e("#lg-slider > div").length; i.append("<div id='lg-counter'><span id='lg-counter-current'></span> / <span id='lg-counter-all'>" + t + "</span></div>") } }, buildThumbnail: function () { if (T.thumbnail === !0 && m.length > 1) { var t = this, n = ""; T.showThumbByDefault || (n = '<span class="close ib"><i class="bUi-iCn-rMv-16" aria-hidden="true"></i></span>'), i.append('<div class="thumb-cont"><div class="thumb-info">' + n + '</div><div class="thumb-inner"></div></div>'), l = i.find(".thumb-cont"), s.after('<a class="cl-thumb"></a>'), s.parent().addClass("has-thumb"), i.find(".cl-thumb").bind("click touchend", function () { i.addClass("open"), t.doCss() && "slide" === T.mode && (o.eq(g).prevAll().removeClass("next-slide").addClass("prev-slide"), o.eq(g).nextAll().removeClass("prev-slide").addClass("next-slide")) }), i.find(".thumb-cont .close").bind("click touchend", function () { i.removeClass("open") }); var a, r = i.find(".thumb-info"), d = i.find(".thumb-inner"), u = ""; if (T.dynamic) for (var f = 0; f < T.dynamicEl.length; f++) a = T.dynamicEl[f].thumb, u += '<div class="thumb"><img src="' + a + '" /></div>'; else m.each(function () { a = T.exThumbImage === !1 || "undefined" == typeof e(this).attr(T.exThumbImage) || null === e(this).attr(T.exThumbImage) ? e(this).find("img").attr("src") : e(this).attr(T.exThumbImage), u += '<div class="thumb"><img src="' + a + '" /></div>' }); if (d.append(u), c = d.find(".thumb"), c.css({ "margin-right": T.thumbMargin + "px", width: T.thumbWidth + "px" }), T.animateThumb === !0) { var p = m.length * (T.thumbWidth + T.thumbMargin); i.find(".thumb-inner").css({ width: p + "px", position: "relative", "transition-duration": T.speed + "ms" }) } c.bind("click touchend", function () { x = !0; var i = e(this).index(); c.removeClass("active"), e(this).addClass("active"), t.slide(i), t.animateThumb(i), clearInterval(h) }), r.prepend('<span class="ib count">' + T.lang.allPhotos + " (" + c.length + ")</span>"), T.showThumbByDefault && i.addClass("open") } }, animateThumb: function (e) { if (T.animateThumb === !0) { var t, n = i.find(".thumb-cont").width(); switch (T.currentPagerPosition) { case "left": t = 0; break; case "middle": t = n / 2 - T.thumbWidth / 2; break; case "right": t = n - T.thumbWidth } var a = (T.thumbWidth + T.thumbMargin) * e - 1 - t, o = m.length * (T.thumbWidth + T.thumbMargin); a > o - n && (a = o - n), 0 > a && (a = 0), this.doCss() ? i.find(".thumb-inner").css("transform", "translate3d(-" + a + "px, 0px, 0px)") : i.find(".thumb-inner").animate({ left: -a + "px" }, T.speed) } }, slideTo: function () { var e = this; T.controls === !0 && m.length > 1 && (i.append('<div id="lg-action"><a id="lg-prev"></a><a id="lg-next"></a></div>'), s = i.find("#lg-prev"), r = i.find("#lg-next"), s.bind("click", function () { e.prevSlide(), clearInterval(h) }), r.bind("click", function () { e.nextSlide(), clearInterval(h) })) }, autoStart: function () { var e = this; T.auto === !0 && (h = setInterval(function () { g = g + 1 < m.length ? g : -1, g++, e.slide(g) }, T.pause)) }, keyPress: function () { var t = this; e(window).bind("keyup.lightGallery", function (e) { e.preventDefault(), e.stopPropagation(), 37 === e.keyCode && (t.prevSlide(), clearInterval(h)), 38 === e.keyCode && T.thumbnail === !0 && m.length > 1 ? i.hasClass("open") || (t.doCss() && "slide" === T.mode && (o.eq(g).prevAll().removeClass("next-slide").addClass("prev-slide"), o.eq(g).nextAll().removeClass("prev-slide").addClass("next-slide")), i.addClass("open")) : 39 === e.keyCode && (t.nextSlide(), clearInterval(h)), 40 === e.keyCode && T.thumbnail === !0 && m.length > 1 && !T.showThumbByDefault ? i.hasClass("open") && i.removeClass("open") : T.escKey === !0 && 27 === e.keyCode && (!T.showThumbByDefault && i.hasClass("open") ? i.removeClass("open") : v.destroy(!1)) }) }, nextSlide: function () { var e = this; g = o.index(o.eq(d)), g + 1 < m.length ? (g++, e.slide(g)) : T.loop ? (g = 0, e.slide(g)) : T.thumbnail === !0 && m.length > 1 && !T.showThumbByDefault ? i.addClass("open") : (o.eq(g).find(".object").addClass("right-end"), setTimeout(function () { o.find(".object").removeClass("right-end") }, 400)), e.animateThumb(g), T.onSlideNext.call(this, v) }, prevSlide: function () { var e = this; g = o.index(o.eq(d)), g > 0 ? (g--, e.slide(g)) : T.loop ? (g = m.length - 1, e.slide(g)) : T.thumbnail === !0 && m.length > 1 && !T.showThumbByDefault ? i.addClass("open") : (o.eq(g).find(".object").addClass("left-end"), setTimeout(function () { o.find(".object").removeClass("left-end") }, 400)), e.animateThumb(g), T.onSlidePrev.call(this, v) }, slide: function (t) { var i = this; if (y ? (setTimeout(function () { i.loadContent(t, !1) }, T.speed + 400), a.hasClass("on") || a.addClass("on"), this.doCss() && "" !== T.speed && (a.hasClass("speed") || a.addClass("speed"), _ === !1 && (a.css("transition-duration", T.speed + "ms"), _ = !0)), this.doCss() && "" !== T.cssEasing && (a.hasClass("timing") || a.addClass("timing"), C === !1 && (a.css("transition-timing-function", T.cssEasing), C = !0)), T.onSlideBefore.call(this, v)) : i.loadContent(t, !1), "slide" === T.mode) { var n = null !== navigator.userAgent.match(/iPad/i); !this.doCss() || a.hasClass("slide") || n ? this.doCss() && !a.hasClass("use-left") && n && a.addClass("use-left") : a.addClass("slide"), this.doCss() || y ? !this.doCss() && y && a.animate({ left: 100 * -t + "%" }, T.speed, T.easing) : a.css({ left: 100 * -t + "%" }) } else "fade" === T.mode && (this.doCss() && !a.hasClass("fade-m") ? a.addClass("fade-m") : this.doCss() || a.hasClass("animate") || a.addClass("animate"), this.doCss() || y ? !this.doCss() && y && (o.eq(d).fadeOut(T.speed, T.easing), o.eq(t).fadeIn(T.speed, T.easing)) : (o.fadeOut(100), o.eq(t).fadeIn(100))); if (t + 1 >= m.length && T.auto && T.loop === !1 && clearInterval(h), o.eq(d).removeClass("current"), o.eq(t).addClass("current"), this.doCss() && "slide" === T.mode && (x === !1 ? (e(".prev-slide").removeClass("prev-slide"), e(".next-slide").removeClass("next-slide"), o.eq(t - 1).addClass("prev-slide"), o.eq(t + 1).addClass("next-slide")) : (o.eq(t).prevAll().removeClass("next-slide").addClass("prev-slide"), o.eq(t).nextAll().removeClass("prev-slide").addClass("next-slide"))), T.thumbnail === !0 && m.length > 1 && (c.removeClass("active"), c.eq(t).addClass("active")), T.controls && T.hideControlOnEnd && T.loop === !1 && m.length > 1) { var l = m.length; l = parseInt(l) - 1, 0 === t ? (s.addClass("disabled"), r.removeClass("disabled")) : t === l ? (s.removeClass("disabled"), r.addClass("disabled")) : s.add(r).removeClass("disabled") } d = t, y === !1 ? T.onOpen.call(this, v) : T.onSlideAfter.call(this, v), setTimeout(function () { y = !0 }), x = !1, T.counter && e("#lg-counter-current").text(t + 1), e(window).bind("resize.lightGallery", function () { setTimeout(function () { i.animateThumb(t) }, 200) }) } }; return v.isActive = function () { return b === !0 ? !0 : !1 }, v.destroy = function (t) { b = !1, t = "undefined" != typeof t ? !1 : !0, T.onBeforeClose.call(this, v); var a = y; y = !1, C = !1, _ = !1, x = !1, clearInterval(h), t === !0 && m.off("click touch touchstart"), e(".light-gallery").off("mousedown mouseup"), e("body").off("touchstart.lightGallery touchmove.lightGallery touchend.lightGallery"), e(window).off("resize.lightGallery keyup.lightGallery"), a === !0 && (i.addClass("fade-m"), setTimeout(function () { n.remove(), e("body").removeClass("light-gallery") }, 500)), T.onCloseAfter.call(this, v) }, I.init(), this } }(jQuery);
var vidid, varplay = false;
$(function () {

});

window.addEventListener("load", function(event) {
    lazyload();
});



/*------ slider end -----*/

$(window).load(function () {
    $('.viewCaption').hcaptions();
});
var flipDevice = function () {
    $('.hcaption').hcaptions();
};

/*------ caption end -----*/
var homeBanner = function () {
    var windowWidth = $(window).width();
    var bannerOne = $('#bannerOne');
    var bannerTwo = $('#bannerTwo');
    var bannerThree = $('#bannerThree');
    var bannerFour = $('#bannerFour');
    var slide2banner = $('#slide2banner');
    var flipImageOne = $('#flipImageOne');
    var flipImageTwo = $('#flipImageTwo');
    var flipImageFour = $('#flipImageFour');
    var flipImageFive = $('#flipImageFive');
    if (windowWidth >= 801) {
        flipPanel();
        showGallery();
    } else if (windowWidth < 801) {
        flipDevice();
    }
};
$(window).resize(function () {
    homeBanner();
});
/*   Home banner  */

var slider3Banner = function () {
    // Slideshow 1
    $("#tourList").responsiveSlides({
        auto: false,
        pager: false,
        nav: true,
        speed: 500,
        namespace: "sliderOne"

    });

};
/*   slider banner end   */

var flipPanel = function () {
    $(".flipPanel").flip({
        trigger: "hover"
    });
};
// ------------------------------ flip modify js end ------------------------------

var showGallery = function () {
    $(".arrowGallery").click(function () {
        $("#gallery").slideToggle("slow");
    });
};


$(document).ready(function () {


    var windowWidth = $(window).width();
    if (windowWidth < 801) {

        $('img.bigimg').each(function () {
            $(this).attr('src', $(this).attr('src').replace("desk", "tab"));
            console.log("asdasd" + $(this).attr('src'));
        });
    }
    else {

        if(!isAuthor()){
            $(".main").onepage_scroll({
                sectionContainer: ".page",
                responsiveFallback: 1000,
                loop: true
            });
        }

    }


    $('.menu #navhome').addClass('select');
    /*-----*/
    homeBanner();
    /*-----*/
    var lang = document.getElementsByTagName('html')[0].getAttribute('lang');

    $(".headerPanel .menu > li").mouseout(function () {
        $(".headerPanel .menu").css("border-bottom", "7px solid #ff016e");
        if(lang=="en"){
        	$(".deskLogo").css("background-image", "url(/etc/designs/rajasthan-tourism/clientlib-site/img/header/red-logo.png)");
        }else if(lang=="hi"){
        	$(".deskLogo").css("background-image", "url(/etc/designs/rajasthan-tourism/clientlib-site/img/header/red-logo-hi.png)");
        }
    });

    $(".gallaryList").lightGallery({
        controls: false,
        thumbnail: false

    });

    //playvideo("GTgBiLfFXko", 0)
    playvideo("O2OFmXBEqFc", 0)

});


$(window).on("orientationchange", function () {

    var deviceWidth = $(window).width();
    alert(deviceWidth);
    if (windowWidth < 1280) {

        if (window.orientation == 0) // Portrait
        {
            if(!isAuthor()){
                $(".main").onepage_scroll({
                    sectionContainer: ".page",
                    responsiveFallback: 1000,
                    loop: true
                });
            }

        }
        else // Landscape
        {
            if (deviceWidth <= 1280 && deviceWidth >= 786) {
                if(!isAuthor()){
                    $(".main").onepage_scroll({
                        sectionContainer: ".page",
                        responsiveFallback: 1280,
                        loop: true
                    });
                }

            }
        }
    }
});

var windowWidth = $(window).width();
function fntop() {
    if (windowWidth >= 801) {
        $(".main").moveDown();
    } else {
        $('html,body').animate({
            scrollTop: 0
        }, 1000);
    }


}

function playvideo(videoid, type) {
    vidid = videoid;
    if (type == 1) {
        varplay = true;
        $("#videoFrame").html("<iframe width=\"560\" height=\"315\" src=\"https://www.youtube.com/embed/" + videoid + "?rel=0&amp;showinfo=0&autoplay=1\" frameborder=\"0\" allowfullscreen></iframe><a id=\"videoclose\" style=\"display:none\"  href=\"javascript:;\" onclick=\"videoclosefuntion()\" class=\"closeBtn\">Close</a>");

        if (windowWidth >= 801) {
            $(".arrowGallery").click();
        }
    }
    else {
        $("#videoFrame").html("<img src=\"/content/dam/rajasthan-tourism/english/gallery-images/Musicsthan_1.jpg\"><a href=\"javascript:;\" onClick=\"javascript:playvideo('" + videoid + "', 1)\" class=\"playBtn\">Play</a>");
    }

    if (browser == 'Firefox') {
        //   alert("s");
        if ($('#videoclose').length > 0) {
            document.getElementById("videoclose").style.display = "block";
        }

    }
}

function isAuthor(){
    return window.self !== window.top;
}

$(".pageLoader").fadeIn("slow");
setTimeout(function () {
    $(".pageLoader").fadeOut("slow");
    if(!isAuthor()){
        $('#slides').superslides({
            animation: 'fade'
        });
    }


}, 1000);

function pausevideo(index) {

    if ((index == -100 || index == -300)) {
        $("#videoFrame").html("<img src=\"/content/dam/rajasthan-tourism/english/gallery-images/Musicsthan_1.jpg\"><a href=\"javascript:;\" onClick=\"javascript:playvideo('" + vidid + "', 1)\" class=\"playBtn\">Play</a>");

    }
}

var userAgent = navigator.userAgent.toLowerCase(),
    browser = '',
    version = 0;
if ($.browser.mozilla) {
    //Is it Firefox?
    if (navigator.userAgent.toLowerCase().indexOf('firefox') != -1) {
        userAgent = userAgent.substring(userAgent.indexOf('firefox/') + 8);
        userAgent = userAgent.substring(0, userAgent.indexOf('.'));
        version = userAgent;
        browser = "Firefox"


    }
    else {
        browser = "Mozilla (not Firefox)"

    }
}

function gotohotels(str) {
    window.location = "/hotel-listing#" + str.replace(/ /g, "_");
}

//-----------------------------

$(".carouselOne").slick({
    dots: !1,
    infinite: !1,
    speed: 300,
    slidesToShow: 6,
    slidesToScroll: 1,
    responsive: [{breakpoint: 800, settings: {slidesToShow: 3, slidesToScroll: 1}}, {
        breakpoint: 480,
        settings: {slidesToShow: 2, slidesToScroll: 1}
    }]
});

function playvideo(videoid, type) {
    vidid = videoid;
    if (type == 1) {
        varplay = true;
        $("#videoFrame").html("<iframe width=\"560\" height=\"315\" src=\"https://www.youtube.com/embed/" + videoid + "?rel=0&amp;showinfo=0&autoplay=1\" frameborder=\"0\" allowfullscreen></iframe><a id=\"videoclose\" style=\"display:none\"  href=\"javascript:;\" onclick=\"videoclosefuntion()\" class=\"closeBtn\">Close</a>");
    }
    else {
        $("#videoFrame").html("<img src=\"/content/dam/rajasthan-tourism/english/gallery-images/Musicsthan_1.jpg\"><a href=\"javascript:;\" onClick=\"javascript:playvideo('" + videoid + "', 1)\" class=\"playBtn\">Play</a>");
    }
}

function videoclosefuntion() {
    $("#videoFrame").html("<img src=\"/content/dam/rajasthan-tourism/english/gallery-images/Musicsthan_1.jpg\"><a href=\"javascript:;\" onClick=\"javascript:playvideo('" + vidid + "', 1)\" class=\"playBtn\">Play</a>");
}

$(window).load(function () {
    $(".play").click(function () {
        $(".play").removeClass("active");
        $(this).addClass("active");
    });
});

var w = $(document).width();
if (w > 800) {
    $("#bgMImage").attr("src", "assets/images/home/videoBanner/bgImg.jpg");
}
else if (w <= 800 && w > 480) {
    $("#bgMImage").attr("src", "assets/images/home/videoBanner/bgTab.jpg");
}
else if (w <= 480) {
    $("#bgMImage").attr("src", "assets/images/home/videoBanner/bgMobile.jpg");
}


var token = '2110295149.b1af477.207058fd38a94e97925c58a7a9db2bbb',
    username = 'rajasthan_tourism', // rudrastyh - my username :)
    num_photos = 4;

 $.ajax({
                                url: 'https://api.instagram.com/v1/users/self/media/recent/?access_token=' + token,
                                //url: 'https://api.instagram.com/v1/users/' + data.data[0].id + '/media/recent', // specify the ID of the first found user
                                dataType: 'jsonp',
                                type: 'GET',
                                data: { access_token: token, count: num_photos },
                                success: function (data2) {
                                    debugger;
                                    console.log(data2);
                                    $('ul.gallaryList').html('');
                                    for (x in data2.data) {

                                        //$('ul.gallaryList').append('<li><img src="' + data2.data[x].images.thumbnail.url + '"></li>');


                                        $('ul.gallaryList').append('<li data-src="' + data2.data[x].images.standard_resolution.url + '"><a href="https://www.instagram.com/rajasthan_tourism/"target="_blank"><img src="' + data2.data[x].images.standard_resolution.url + '" alt="Instagram"><span><img src="/etc/designs/rajasthan-tourism/clientlib-site/img/home/int-icon.png"></span></a></li>');
                                    }
                                },
                                error: function (data2) {
                                    console.log(data2);
                                }
                            });




$(document).ready(function(){if(window.location.href.indexOf("jda")>-1){showSlides();
console.log("jda")
}if(window.location.href.indexOf("rmsc")>-1){createPopup2();
console.log("rmsc")
}if(window.location.href.indexOf("quizathon")>-1){}else{if(fetch_fromLocalStorage("popup")!="shown"){createPopup()
}console.log("jda==not,rmsc");
$(".popup-close").click(function(){$(".popup-overlay").fadeOut()
});
checklocalStorage();
$(document).on("click",function(b){if($(b.target).parents(".popup-overlay").size()==0&&(!$(b.target).is(".popup-close"))){$(".popup-overlay").fadeOut()
}});
setInterval(function(){localStorage.removeItem("popup")
},180000)
}});
function checklocalStorage(){save_ToLocalStorage("popup1","shown1");
$(".popup-overlay").fadeIn();
$(".popup-close").focus();
$(document).on("keyup",function(b){if(b.keyCode==9){$("#aem-popup-cls").hide();
$(".overlay-new").hide()
}})
}function createPopup(){$("body").append('<div class="popup-overlay" id="aem-popup-cls"><div class="popup-wrap"><a href="#" class="popup-close"><img src="/content/dam/doitassets/common/images/popup/close.png" alt="close pop-up"></a><div class="modal-popup"><a href="https://jankalyan.rajasthan.gov.in/"><img src="/content/dam/rajasthan-tourism/english/homepage/popups/popup.jpg" alt="" /></a></div></div></div>')
}function save_ToLocalStorage(d,c){c=JSON.stringify(c);
localStorage.setItem(d,c)
}function fetch_fromLocalStorage(d){var c=localStorage.getItem(d);
return JSON.parse(c)
}var slideIndex=0;
function showSlides(){var a;
var b=document.getElementsByClassName("mySlides");
var c=document.getElementsByClassName("dot");
for(a=0;
a<b.length;
a++){b[a].style.display="none"
}slideIndex++;
if(slideIndex>b.length){slideIndex=1
}for(a=0;
a<c.length;
a++){c[a].className=c[a].className.replace(" active","")
}b[slideIndex-1].style.display="block";
c[slideIndex-1].className+=" active";
setTimeout(showSlides,10000)
};


/*------ Popup slider Start -----*/

function setupSlider() {
  const track = document.querySelector('.carousel-track');
  const slides = Array.from(track.children);
  let currentIndex = 0;
  const slideInterval = 5000; // 5 seconds

  function updateSlide(position) {
    track.style.transform = `translateX(-${position * 100}%)`;
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlide(currentIndex);
  }

  function prevSlide() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateSlide(currentIndex);
  }

  // Expose functions globally
  window.nextSlide = nextSlide;
  window.prevSlide = prevSlide;

  // Auto slide
  setInterval(nextSlide, slideInterval);
}


function updateCarouselSlides() {
  const currentTime = new Date(); // Get the current date and time
  const slides = document.querySelectorAll('.carousel-slide'); // Select all slides
  const carouselTrack = document.querySelector('.carousel-track'); // Select the carousel track

  // Function to convert time to AM/PM format
  function formatToAMPM(date) {
    let hours = date.getHours();
    let minutes = date.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    minutes = minutes < 10 ? '0' + minutes : minutes;
    return hours + ':' + minutes + ' ' + ampm;
  }

  slides.forEach(slide => {
    // Get the start and end time from data attributes
    const startAt = new Date(slide.dataset.startAt);
    const endAt = new Date(slide.dataset.endAt);

    // Convert start and end times to AM/PM format
    const formattedStartAt = formatToAMPM(startAt);
    const formattedEndAt = formatToAMPM(endAt);

 
    // Check if the current time is outside the time range
    if (!(currentTime >= startAt && currentTime <= endAt)) {
      // Remove the slide from the DOM if not in range
      carouselTrack.removeChild(slide);
    }
  });

  setupSlider();
}


// Call the function on page load
updateCarouselSlides();



/*------ Popup slider end -----*/
