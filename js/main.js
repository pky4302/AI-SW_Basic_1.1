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

// 성공메시지 가져오기
const successMessage = document.querySelector("#form-success")

// 입력 요소 선택
const nameInput = document.querySelector("#name")
const emailInput = document.querySelector("#email")
const messageInput = document.querySelector("#message")

// 폼 제출 이벤트
contactForm.addEventListener("submit", (event) => {
    event.preventDefault()

    // 이메일형식검사
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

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

    let isValid = true

    if (name === "") {
        nameError.textContent = "이름을 입력해 주세요."
        isValid = false
    }
    
    if (email === "") {
        emailError.textContent = "이메일을 입력해 주세요."
        isValid = false
    }
    else if (!emailPattern.test(email)) {
        emailError.textContent = "올바른 이메일 형식을 입력해 주세요."
        isValid = false
    }

    if (message === "") {
        messageError.textContent = "메시지를 입력해 주세요."
        isValid = false
    }


    if (isValid) {
        console.log("이름:", name)
        console.log("이메일:", email)
        console.log("메시지:", message)

        alert("문의가 성공적으로 접수되었습니다.")

        successMessage.textContent = "문의가 성공적으로 접수되었습니다."

        contactForm.reset()
    }
})

// 프로젝트 요소 가져오기
const projectList = document.querySelector(".project-list")

// github 저장소 가져오기
const fetchProjects = async () => {
    try {
        projectList.innerHTML = `
            <p>프로젝트를 불러오는 중...</p>
        `

        const response = await fetch(
        "https://api.github.com/users/pky4302124/repos?sort=updated"
        )

        console.log("요청 성공 여부: ", response.ok)
        console.log("HTTP 상태 코드: ", response.status)

        if (!response.ok) {
            throw new Error(`프로젝트를 불러오지 못했습니다. 응답상태 ${response.status}`)
        }

        //응답받은 json을 자바스크립트 객체화 하기 위함 (자바스크립트 데이터로 변환)
        const projects = await response.json()

        //프로젝트가 없으면
        if (projects.length === 0) {
            projectList.innerHTML = `
                <p>표시할 프로젝트가 없습니다.</p>
            `
            return
        }

        const filteredProjects = projects.filter(project => !project.fork)
        // console.log(projects)
        projectList.innerHTML = filteredProjects
                .slice(0, 3)
                .map(({ name, description, language, stargazers_count, updated_at, html_url}) => `
                <article class="project-card">
                    <h3>${name}</h3>
                    <p>${description || "프로젝트 설명이 없습니다."}</p>
                    <p>사용 언어: ${language || "정보 없음"}</p>
                    <p>⭐ Stars: ${stargazers_count}</p>
                    <p>마지막 수정: ${new Date(updated_at).toLocaleDateString("ko-KR")}</p>
                    <a href="${html_url}" target="_blank">
                        GitHub에서 보기
                    </a>
                </article>
            `).join("")

    }
    catch (error) {
        console.log("오류발생: ", error.message)
        // alert(error.message)

        if (error.message.includes("403")) {`
            <p>GitHub API 요청 횟수 제한에 도달했습니다.
            잠시 후 다시 시도해 주세요.</p>
            <button id="retry-button">다시 시도</button>
            `
        }
        else {
            projectList.innerHTML = `
            <p>프로젝트를 불러올 수 없습니다.</p>
            <button class="retry-button" type="button">다시시도</button>
        `
        }
        
        const retryButton = projectList.querySelector(".retry-button")
        retryButton.addEventListener("click", fetchProjects)
    }
}
fetchProjects()