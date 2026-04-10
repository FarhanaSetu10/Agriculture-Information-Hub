// Get the scroll-to-top button
const scrollToTopBtn = document.getElementById("scrollToTopBtn");

// Show or hide the button based on scroll position
window.onscroll = function () {
  if (
    document.body.scrollTop > 200 ||
    document.documentElement.scrollTop > 200
  ) {
    scrollToTopBtn.style.display = "block";
  } else {
    scrollToTopBtn.style.display = "none";
  }
};

// Scroll to the top when the button is clicked
scrollToTopBtn.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth", // Smooth scroll effect
  });
});


// Show Alert
function showAlert() {
  alert("Button clicked Successfully.");
}

 document.addEventListener('DOMContentLoaded', function () {
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    const searchForm = document.getElementById('searchForm');

    searchBtn.addEventListener('click', function (e) {
        // যদি ইনপুট বক্সটি লুকানো থাকে
        if (!searchInput.classList.contains('show-search')) {
            e.preventDefault(); // ফর্ম সাবমিট হওয়া আটকাবে
            searchInput.classList.add('show-search');
            searchInput.focus(); // সরাসরি টাইপ করার সুবিধা
        } else {
            // যদি ইনপুট বক্সে কিছু না লিখে আবার বাটনে ক্লিক করে, তবে সেটি আবার লুকিয়ে যাবে
            if (searchInput.value === "") {
                e.preventDefault();
                searchInput.classList.remove('show-search');
            } else {
                // ইনপুটে লেখা থাকলে ফর্ম সাবমিট হবে
                searchForm.submit();
            }
        }
    });

    // বক্সের বাইরে ক্লিক করলে বক্সটি বন্ধ হয়ে যাবে (Optional)
    document.addEventListener('click', function (e) {
        if (!searchForm.contains(e.target)) {
            searchInput.classList.remove('show-search');
        }
    });
});


//for navbar

document.addEventListener("DOMContentLoaded", function () {
    // বর্তমান পেজের ইউআরএল (URL) নেওয়া হচ্ছে
    const currentPath = window.location.pathname.split("/").pop();

    // নেভিবারের সব লিঙ্কগুলো সিলেক্ট করা হচ্ছে
    const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

    navLinks.forEach((link) => {
        // আগের কোনো active ক্লাস থাকলে তা সরিয়ে দেওয়া হচ্ছে
        link.classList.remove("active");

        // লিঙ্কের href এর সাথে বর্তমান পেজের নাম মিলে গেলে active ক্লাস দেওয়া হচ্ছে
        const linkPath = link.getAttribute("href");
        
        if (linkPath === currentPath || (currentPath === "" && linkPath === "index.html")) {
            link.classList.add("active");
        }
    });
});