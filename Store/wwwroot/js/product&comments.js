

var productid = 0;
var userid = 0;
$(document).ready(


	function () {
		userid = parseInt(localStorage.getItem("userid"));
		if (isNaN(userid) || userid == undefined) {userid=0 }
	productid = parseInt(window.location.pathname.split('/')[2])
		GetShowSingleProduct(productid)
		GetProductComments(productid)
	}
)

function GetShowSingleProduct(count) {
	var param = {

	}
	callAjax('Product/GetShowSingleProducts', count, afterShowSingleProduct, param, 'post')
}
var productName = "";
function afterShowSingleProduct(param) {
	var resultp = "";

	resultp += `<div style="width: 50%;" class="">
		<img class="mt-5" src="/axstore/${param.serverResponse.imageURL}" style="border-radius: 5px;margin-right:15%;width:60%;height:60vh;">
		</div>
		<div style="width: 50%;" class="mt-5">
				<p style="font-size:16px;">نام محصول :${param.serverResponse.productName} </p>
				<p style="font-size:16px;">اطلاعات محصول :${param.serverResponse.productDescription} </p>
				<p style="font-size:16px;">قیمت محصول : ${param.serverResponse.orginalPrice}</p>
				<p style="font-size:16px;">قیمت تخفیف :${param.serverResponse.discountPrice} </p>
				<p style="font-size:16px;">کشور :${param.serverResponse.countryName} </p>
				<p style="font-size:16px;">برند : ${param.serverResponse.brandName}</p>
				<p style="font-size:16px;">دسته بندی محصول : ${param.serverResponse.categoryName}</p>
				<p style="font-size:16px;">موجود :${param.serverResponse.isActive} </p>
				<p style="font-size:16px;">تعداد : ${param.serverResponse.count}</p>
				<p  style="font-size:16px;"class="mb-5"><img width="20" height="20" src="https://img.icons8.com/ios-filled/50/FA5252/like--v1.png" alt="like--v1"/> پسندیده شده : ${param.serverResponse.like}</p>
				<a  onclick="InsertShoppingCard(${productid})" class=" text-white pt-2 pb-2 ps-4 pe-4  rounded rounded-2"
				style="font-size:16px;background-color: #e02c3a;
				"><img class="ms-2" width="20" height="20"  
				src="https://img.icons8.com/ios-filled/50/FFFFFF/plus.png"  alt="plus"/>افزودن به سبد خرید</a>
			</div>`
	productName = param.serverResponse.productName;
	document.getElementById('singleproduct').innerHTML = resultp
}

function GetProductComments(ProductId) {
	var param = {

	}
	callAjax('Comments/GetProductComments', ProductId, afterGetProductComments, param, 'post')
}
function afterGetProductComments(param) {
	var Comments = ` <h4 class="me-3 mt-5" style="color:#">نظرات کاربران درباره این محصول</h4>
`;
	for (var i = 0; i < param.serverResponse.length; i++) {
		if (i % 2 == 0) {
			Comments += `<div class="mt-4 me-3  pt-3 pb-3" style="background-color:#e9ffcf">
		<h5 class="mt-3 me-4" style="color: #45526e;font-size: 16px;">نام کاربری :${param.serverResponse[i].username}  </h5>
		<p class="mt-3 me-4" style="font-size: 16px;">نظر : ${param.serverResponse[i].text}</p>
	</div> `
		}
		else {
			Comments += ` <div class="mt-4 me-3 bg-white pt-3 pb-3">
		<h5 class="mt-3 me-4" style="color: #45526e;font-size: 16px;">نام کاربری :${param.serverResponse[i].username}  </h5>
		<p class="mt-3 me-4" style="font-size: 16px;">نظر : ${param.serverResponse[i].text}</p>
	</div>`
		}
	}
	Comments += `
<div>
    <h5 class="me-4 mt-4" style="color:#1562cd;">ثبت نظر توسط شما</h5>
    <!-- <label class="me-3 mt-3">ایمیل</label>
        <input id="emailticket" type="text"  style="width:24%"> -->
    <form action="" class="mt-2 me-3 bg-white pt-3 pb-3">
        <textarea id="text" name="text" rows="4" cols="80"></textarea>
        <br>
        <a class="mt-2 me-2 pt-2 pb-2 ps-4 pe-4 text-white rounded rounded-2" style="background-color: #f96645;" type="submit"
		style="border: none;"onclick="addcomment()">ثبت نظر</a>
</div>
`
	document.getElementById('comments').innerHTML = Comments
}
function InsertShoppingCard(productId) {

	if (userid < 1) {
		Swal.fire("لطفا لاگین کنید");
		return;
	}

	var param = {

	}
	var input = {
		ProductId: productId,
		UserId: userid
	}
	callAjax("Orders/InsertOrderToShppoingCard", input, afterInsertShoppingCard, param, "POST")
}
function afterInsertShoppingCard(param) {
	console.log(param);
	//if (param.serverResponse == true) {
	//	swal.fire("محصول با موفقیت به سبد خرید شما اضافه شد.");
	//}
	//else {
	//	swal.fire("محصول به سبد خرید اضافه نشد!مجدد تلاش کنید.");

	//}
	if (param.serverResponse == true) {
		swal.fire(` ${productName} با موفقیت به سبد خرید شما اضافه شد.`);
	}
	else {
		swal.fire("محصول به سبد خرید اضافه نشد!مجدد تلاش کنید.");
	}

}
function addcomment() {
	var comment = document.getElementById('text').value

	if (comment.length < 4) {
		Swal.fire("متن کامنتی بگذارید");
		return;
	}

	if (userid < 1) {
		Swal.fire("لطفا لاگین کنید");
		return;
	}

	var param = {

	}
	var input = {
		Text: comment,
		UserId: userid,
		ProductId: productid
	}
	callAjax("Comments/Addcomments", input, afteraddcomments, param, "POST")
}

function afteraddcomments(param) {
	if (param.serverResponse == true) {
		location.reload()
	}
	else {
		Swal.fire("متاسفانه نظر شما ثبت نشد");
	}
}