function callAjax(url, postdata, callbackfunc, param, method) {
    var errorCallback = arguments.length <= 5 || arguments[5] === undefined ? "" : arguments[5];
    method = typeof method !== 'undefined' ? method : 'POST';

    param = param || {};
    param.url = url;

    url = 'http://localhost:5208/api/' + url;

    // helper برای swal / Swal.fire بدون کرش
    function showAlert(type, title, message) {
        // SweetAlert2
        if (typeof Swal !== "undefined" && Swal && typeof Swal.fire === "function") {
            return Swal.fire(title || "", message || "", type);
        }
        // SweetAlert قدیمی
        if (typeof swal !== "undefined" && typeof swal === "function") {
            // بعضی نسخه‌ها type دارند، بعضی icon
            try {
                return swal({ title: title || "", text: message || "", type: type });
            } catch (e) {
                return swal({ title: title || "", text: message || "", icon: type });
            }
        }
        // fallback
        alert((title ? title + "\n" : "") + (message || ""));
    }

    $.ajax({
        type: method,
        data: JSON.stringify(postdata),
        url: url,
        callbackfunc: callbackfunc,
        param: param,
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        async: true,

        error: function (jqXHR, textStatus, errorThrown) {
            // خطاهای 400/500 را قابل فهم کن
            var msg = "";

            if (jqXHR.responseJSON) {
                // اگر ساختار سفارشی داشته باشد
                if (jqXHR.responseJSON.Title) {
                    showAlert(jqXHR.responseJSON.Type || "error", jqXHR.responseJSON.Title, jqXHR.responseJSON.Message || "");
                    return;
                }
                // ModelState یا سایر JSON ها
                try {
                    msg = JSON.stringify(jqXHR.responseJSON, null, 2);
                } catch (e) {
                    msg = String(jqXHR.responseJSON);
                }
            } else if (jqXHR.responseText) {
                msg = jqXHR.responseText;
            } else {
                msg = errorThrown || "خطای نامشخص";
            }

            console.log("Status:", jqXHR.status);
            console.log("ResponseText:", jqXHR.responseText);
            console.log("ResponseJSON:", jqXHR.responseJSON);

            showAlert("error", "خطا", msg);
        },

        success: function (serverResponse) {
            if (serverResponse !== null && serverResponse !== undefined) {

                // مثل قبل
                this.param.data = (serverResponse && typeof serverResponse === "object") ? serverResponse.Data : serverResponse;
                this.param.serverResponse = serverResponse;

                // ✅ swal عمومی برای خروجی true/false (اگر خواستی خاموشش کن: param.noSwal=true)
                if (!this.param.noSwal) {
                    var boolResult = null;

                    // خروجی مستقیم bool
                    if (serverResponse === true || serverResponse === false) {
                        boolResult = serverResponse;
                    }

                    // خروجی "true"/"false"
                    if (boolResult === null && (serverResponse === "true" || serverResponse === "false")) {
                        boolResult = (serverResponse === "true");
                    }

                    // خروجی آبجکت با Data که bool باشد
                    if (boolResult === null && serverResponse && typeof serverResponse === "object" && "Data" in serverResponse) {
                        if (serverResponse.Data === true || serverResponse.Data === false) {
                            boolResult = serverResponse.Data;
                        } else if (serverResponse.Data === "true" || serverResponse.Data === "false") {
                            boolResult = (serverResponse.Data === "true");
                        }
                    }

                    if (boolResult === true) {
                        showAlert("success", "موفق", "عملیات با موفقیت انجام شد");
                    } else if (boolResult === false) {
                        showAlert("error", "ناموفق", "عملیات انجام نشد");
                    }
                }

                // callback مثل قبل (هم function هم string)
                if (callbackfunc != null && window.jQuery.type(callbackfunc) == "function") {
                    callbackfunc(this.param);
                } else if (typeof callbackfunc === "string" && callbackfunc && typeof window[callbackfunc] === "function") {
                    window[callbackfunc](this.param);
                }

            } else {
                if (errorCallback != "") {
                    if (typeof errorCallback === "function") {
                        errorCallback(serverResponse);
                    } else if (typeof errorCallback === "string" && typeof window[errorCallback] === "function") {
                        window[errorCallback](serverResponse);
                    }
                } else {
                    showAlert("error", "خطا", "پاسخ سرور خالی است");
                }
            }
        }
    });
}


function callAjaxWithPostData(url, postdata, callbackfunc, param, method) {
    var errorCallback = arguments.length <= 5 || arguments[5] === undefined ? "" : arguments[5];
    method = typeof method !== 'undefined' ? method : 'POST';

    param = param || {};
    param.url = url;

    // helper برای swal / Swal.fire بدون کرش
    function showAlert(type, title, message) {
        if (typeof Swal !== "undefined" && Swal && typeof Swal.fire === "function") {
            return Swal.fire(title || "", message || "", type);
        }
        if (typeof swal !== "undefined" && typeof swal === "function") {
            try {
                return swal({ title: title || "", text: message || "", type: type });
            } catch (e) {
                return swal({ title: title || "", text: message || "", icon: type });
            }
        }
        alert((title ? title + "\n" : "") + (message || ""));
    }

    var loaderMessage = (param.noText)
        ? '<img class="img-responsive" src="/assets/images/ajax-loader.gif">'
        : '  <div class="container loader"><div class="shape shape-1"></div><div class="shape shape-2"></div><div class="shape shape-3"></div><div class="shape shape-4"></div></div>';

    if (param.elementId) {
        $(param.elementId).css("pointer-events", "none");
        if ($.fn.block) {
            $(param.elementId).block({
                message: loaderMessage,
                overlayCSS: {
                    backgroundColor: '#ebebeb',
                    opacity: 0.6,
                    zIndex: 1200,
                    cursor: 'wait'
                },
                css: {
                    border: 0,
                    color: '#3f51b5',
                    padding: 0,
                    zIndex: 1201,
                    backgroundColor: 'transparent'
                }
            });
        }
    }

    $.ajax({
        type: method,
        data: postdata,
        url: (typeof config !== "undefined" && config.ajax && config.ajax.root) ? (config.ajax.root + url) : url,
        callbackfunc: callbackfunc,
        param: param,
        contentType: false,
        dataType: "json",
        encType: "multipart/form-data",
        async: true,
        processData: false,

        error: function (jqXHR, textStatus, errorThrown) {
            if (jqXHR.responseJSON != null && jqXHR.responseJSON.Type != null) {
                showAlert(jqXHR.responseJSON.Type, jqXHR.responseJSON.Title, jqXHR.responseJSON.Message);
            } else {
                showAlert("error", "خطا", errorThrown);
            }

            if (param.elementId) {
                if ($.fn.block) $(param.elementId).unblock();
                $(param.elementId).css("pointer-events", "unset");
            }
        },

        success: function (serverResponse) {
            if (serverResponse && serverResponse.error == null) {
                this.param.data = serverResponse.response;
                this.param.serverResponse = serverResponse;

                if (!this.param.noSwal && (serverResponse.response === true || serverResponse.response === "true")) {
                    showAlert("success", "موفق", "عملیات با موفقیت انجام شد");
                }

                if (callbackfunc != null && window.jQuery.type(callbackfunc) == "function") {
                    callbackfunc(this.param);
                } else if (typeof callbackfunc === "string" && callbackfunc && typeof window[callbackfunc] === "function") {
                    window[callbackfunc](this.param);
                }
            } else {
                if (errorCallback != "") {
                    if (typeof errorCallback === "function") {
                        errorCallback(serverResponse);
                    } else if (typeof errorCallback === "string" && typeof window[errorCallback] === "function") {
                        window[errorCallback](serverResponse);
                    }
                } else {
                    showAlert("error", "خطا", serverResponse && serverResponse.message ? serverResponse.message : "خطای نامشخص");
                }
            }

            if (param.elementId) {
                if ($.fn.block) $(param.elementId).unblock();
                $(param.elementId).css("pointer-events", "unset");
            }
        }
    });
}


function alertS() {
    // ...
}
