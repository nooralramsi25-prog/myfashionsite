document.addEventListener("DOMContentLoaded", function() {
    
    // التعامل مع جميع النماذج في الموقع
    const forms = document.querySelectorAll("form");
    
    forms.forEach(form => {
        form.addEventListener("submit", function(e) {
            // منع إعادة تحميل الصفحة
            e.preventDefault(); 
            
            // التحقق البسيط (يمكن إضافة المزيد هنا)
            const nameInput = document.getElementById("name");
            if(nameInput && nameInput.value === "") {
                alert("الرجاء إدخال الاسم");
                return;
            }

            // رسالة النجاح
            alert("تم إرسال طلبك بنجاح! سنتواصل معك قريبًا.");
            
            // تفريغ الحقول
            form.reset();
        });
    });
});

// دالة تغيير الخلفية الموجودة في الصفحة الرئيسية
function changeBackground(color) {
    document.body.style.backgroundColor = color;
    // إعادة اللون للأبيض بعد ثانية لإعطاء تأثير ومضة فقط (اختياري)
    /* setTimeout(() => {
        document.body.style.backgroundColor = "#f9f9f9";
    }, 1000); 
    */
}
