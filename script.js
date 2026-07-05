// var RegEx = /^[A-Z][a-z]{2,}$/;

// if (RegEx.test(prompt("أدخل اسم العميل "))) {
//   alert("تم التسجيل بنجاح");
// } else {
//   alert(
//     "هناك خطأ فى كتابة اسم العميل لا يماشى معا لقاعده الحرف الأول كابيتال ثم حرفين على الأقل سمول",
//   );
// }

// var r = /web/; //'33web33'
// //?   zero or one
// //+   one or more
// //*   zero or one  or more

// //Task: Regular expreesion ==> Egyptian Mob number

// var PhoneNum = /^(002)?01[0125][0-9]{8}$/;
// var date =
//   /(?:(?:31(\/|-|\.)(?:0?[13578]|1[02]))\1|(?:(?:29|30)(\/|-|\.)(?:0?[13-9]|1[0-2])\2))(?:(?:1[6-9]|[2-9]\d)?\d{2})$|^(?:29(\/|-|\.)0?2\3(?:(?:(?:1[6-9]|[2-9]\d)?(?:0[48]|[2468][048]|[13579][26])|(?:(?:16|[2468][048]|[3579][26])00))))$|^(?:0?[1-9]|1\d|2[0-8])(\/|-|\.)(?:(?:0?[1-9])|(?:1[0-2]))\4(?:(?:1[6-9]|[2-9]\d)?\d{2})/;
// //            \d  \w   \s

// const t = /hello/;
// console.log(t.test("welcome in programming fisrt hello world program code "));

// var allproducts = "لدينا 160 منتج صالح للاستخدام و 35 منتج غير صالح";
// var numbers = allproducts.match(/\d+/g);
// console.log(numbers);

// var emailRegEx=/^[\w.-]+@[\w.-]+\.\w{2,}$/;

//////////////////////////// Login Code /////////////////////
var uName = document.querySelector("#userName");
var pass = document.querySelector("#password");
var btnLogin = document.querySelector("#btnLogin");

var RegExuName = /^[a-z]{4,}[0-9]{3}$/;
var RegExPass = /^[0-9]{6,}$/;

function LoginFunc() {
  if (RegExuName.test(uName.value) && RegExPass.test(pass.value)) {
    if (uName.value == "minya123" && pass.value == "123456") {
      alert("welcome in NTI Minya Branch");
      window.location.assign("https://www.nti.sci.eg");
    } else if (uName.value == "admin123" && pass.value == "246810")
      window.location.assign("adminPage.html");
    else if (uName.value == "user123" && pass.value == "246810")
      window.location.assign("userPage.html");
    else alert("خطأ فى اسم المستخدم أو كلمة المرور");
  } else {
    alert(
      "اسم المستخدم يبدأ بأربعة أحرف ثم3 ارقام وكلمة المرور ارقام فقط من 6 فأكثر",
    );
  }
}

btnLogin.addEventListener("click", () => {
  LoginFunc();
});
