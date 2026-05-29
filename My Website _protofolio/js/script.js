// ================================
// Silent Glow Portfolio Script
// ================================

// --- ハンバーガーメニュー開閉 ---
$(function() {
  $(".openbtn").on("click", function() {
    $(this).toggleClass("active");             // ボタンの線を×に変化
    $(".mobile-nav").toggleClass("active");    // メニュー表示
  });

  // メニュー内リンクをクリックしたら閉じる
  $(".mobile-link, .mobile-nav a").on("click", function() {
    $(".openbtn").removeClass("active");
    $(".mobile-nav").removeClass("active");
  });
});

// --- スムーススクロール（ふわっと移動）---
$(document).on("click", "a[href^='#']", function(e) {
  const targetId = $(this).attr("href");
  if (targetId.length > 1) {
    e.preventDefault();
    const target = $(targetId);
    if (target.length) {
      $("html, body").animate({
        scrollTop: target.offset().top - 80
      }, 900, "swing"); // ← ゆったりした動き
    }
  }
});

// --- メニュー開閉を滑らかにフェード ---
$(function() {
  $(".mobile-nav").css({ opacity: 0, right: "-100%" });

  $(".openbtn").on("click", function() {
    if ($(".mobile-nav").hasClass("active")) {
      // メニューを閉じる
      $(".mobile-nav").animate({ opacity: 0, right: "-100%" }, 600);
    } else {
      // メニューを開く
      $(".mobile-nav").animate({ opacity: 1, right: "0" }, 900);
    }
  });
});
