document.addEventListener('DOMContentLoaded', function () {
  const swiperWrapper = document.querySelector("#swiper_items_sale .swiper-wrapper");
  const slides = swiperWrapper ? swiperWrapper.children.length : 0;

  const slidesToShow = Math.min(slides, 4); // لا نعرض أكثر من عدد الشرائح المتاحة

  const swiperProducts = new Swiper("#swiper_items_sale", {
    loop: slides > slidesToShow, // التكرار يكون فقط إذا كان عدد الشرائح أكبر من slidesPerView
    slidesPerView: slidesToShow,
    spaceBetween: 20,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
      1024: { slidesPerView: Math.min(slides, 4) },
      768: { slidesPerView: Math.min(slides, 2) },
      480: { slidesPerView: 1 },
    },
  });
});
