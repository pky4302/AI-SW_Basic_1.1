// 햄버거 버튼 선택
const menuToggle = document.querySelector("#menu-toggle");

// 네비게이션 메뉴 선택
const navMenu = document.querySelector("#nav-menu");

// 버튼 클릭 이벤트
menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});


// 메뉴 항목 선택
const navLinks = document.querySelectorAll("#nav-menu a");

// 각 메뉴 항목에 클릭 이벤트 연결
navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
    });
});

// 맨 위로 이동 버튼 선택
const scrollTopButton = document.querySelector("#scroll-top");

// 스크롤 이벤트
window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        scrollTopButton.style.display = "block";
    }
    else {
        scrollTopButton.style.display = "none";
    }
})

// 맨 위로 이동 버튼 클릭 이벤트
scrollTopButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    })
})

// 헤더 요소 선택
const header = document.querySelector("header")
// 스크롤 이벤트
window.addEventListener("scroll", () => {
    if (window.scrollY > 60) {
        header.classList.add("scrolled")
    }
    else {
        header.classList.remove("scrolled")
    }
})

// 다크모드 버튼 찾기
const themeToggle = document.querySelector("#theme-toggle")

// 다크모드 클릭 이벤트
themeToggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme")

    if (currentTheme === "dark") {
        document.documentElement.removeAttribute("data-theme")
        localStorage.setItem("theme", "light")
    }
    else {
        document.documentElement.setAttribute("data-theme", "dark")
        localStorage.setItem("theme", "dark")
    }
})

// 다크모드에서는 저장소 값으로 유지하기
const savedTheme = localStorage.getItem("theme")

if (savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark")
}


// 모든 섹션 선택
const sections = document.querySelectorAll("section")

// Intersection Observer 생성
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible")
        }
    })
}, {
    threshold: 0.2
});

// 각 섹션 감시 시작
sections.forEach((section) => {
    observer.observe(section)
})


// 문의 폼 선택
const contactForm = document.querySelector("#contact-form")

// 입력 요소 선택
const nameInput = document.querySelector("#name")
const emailInput = document.querySelector("#email")
const messageInput = document.querySelector("#message")

// 폼 제출 이벤트
contactForm.addEventListener("submit", (event) => {
    event.preventDefault()

    // 입력값 가져오기
    const name = nameInput.value.trim()
    const email = emailInput.value.trim()
    const message = messageInput.value.trim()

    const nameError = document.querySelector("#name-error")
    const emailError = document.querySelector("#email-error")
    const messageError = document.querySelector("#message-error")

    nameError.textContent = ""
    emailError.textContent = ""
    messageError.textContent = ""

    if (name === "") {
        nameError.textContent = "이름을 입력해 주세요."
    }
    
    if (email === "") {
        emailError.textContent = "이메일을 입력해 주세요."
    }

    if (message === "") {
        messageError.textContent = "메시지를 입력해 주세요."
    }


    console.log("이름:", name)
    console.log("이메일:", email)
    console.log("메시지:", message)
})