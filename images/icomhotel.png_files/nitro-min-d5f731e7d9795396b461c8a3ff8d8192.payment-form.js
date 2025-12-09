(function(e){"use strict";e(document).ready(function(){m();const a=Stripe(gomayuStripeData.publishableKey);const t=parseFloat(gomayuStripeData.feePercent)||.06;const s=e("#currencySelect");const c=e("#baseAmount");const n=e("#displayBase");const o=e("#displayFee");const i=e("#displayTotal");const r=e(".curr-sym");const l=e("#currencySymbolDisplay");const y=e("#breakdownBox");const d=e("#payButton");const u=e("#referenceId");function p(e){return e.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})}function f(){const e=s.find("option:selected");const a=e.data("symbol");r.text(a);l.text(a);const u=parseFloat(c.val());if(!u||u<=0){y.removeClass("visible");d.html('Pay Now <i class="fa-solid fa-arrow-right"></i>');return}y.addClass("visible");const f=u*t;const m=u+f;n.text(p(u));o.text(p(f));i.text(p(m));d.html("Pay "+a+p(m)+' <i class="fa-solid fa-arrow-right"></i>')}c.on("input",f);s.on("change",f);(async function(){try{const e=await fetch("https://ipapi.co/json/");const a=await e.json();if(a&&a.currency){const e=s.find('option[value="'+a.currency+'"]');if(e.length){s.val(a.currency)}}}catch(e){console.log("Currency auto-detect failed")}f()})();d.on("click",async function(){const a=parseFloat(c.val());const t=s.val();const n=u.val()||"";if(!a||a<=0){alert("Please enter a valid amount.");return}d.prop("disabled",true);d.html('<i class="fa-solid fa-circle-notch fa-spin"></i> Processing...');try{const s=await e.ajax({url:gomayuStripeData.ajaxUrl,type:"POST",data:{action:"gomayu_create_checkout",nonce:gomayuStripeData.nonce,amount:a,currency:t,reference:n}});if(s.success){window.location.href=s.data.url}else{alert(s.data.message||"An error occurred. Please try again.");d.prop("disabled",false);f()}}catch(e){console.error("Error:",e);alert("An error occurred. Please try again.");d.prop("disabled",false);f()}});function m(){const e=new URLSearchParams(window.location.search);const a=e.get("payment_status");const t=e.get("session_id");if(a==="success"&&t){g();v()}else if(a==="cancelled"){h();v()}}function g(){const a=`
                <div class="gy-pay-message gy-pay-message-success">
                    <div class="gy-pay-message-icon">
                        <i class="fa-solid fa-circle-check"></i>
                    </div>
                    <div class="gy-pay-message-content">
                        <h3>Payment Successful!</h3>
                        <p>Thank you for your payment. Your transaction has been completed successfully.</p>
                    </div>
                </div>
            `;e(".gy-pay-left-col").prepend(a)}function h(){const a=`
                <div class="gy-pay-message gy-pay-message-cancel">
                    <div class="gy-pay-message-icon">
                        <i class="fa-solid fa-circle-xmark"></i>
                    </div>
                    <div class="gy-pay-message-content">
                        <h3>Payment Cancelled</h3>
                        <p>Your payment was cancelled. No charges have been made. Feel free to try again when you're ready.</p>
                    </div>
                </div>
            `;e(".gy-pay-left-col").prepend(a)}function v(){if(window.history&&window.history.replaceState){const e=window.location.pathname;window.history.replaceState({},document.title,e)}}})})(jQuery);