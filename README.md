# AI-SW_Basic_1.1
나를 소개하는 웹페이지 처음부터 만들기

배포: https://pky4302.github.io/AI-SW_Basic_1.1/

```

<프로젝트 설명>

웹서비스 내용은 자기소개입니다.
기본 HTML, CSS, JS를 활용하여 HTML 요소들을 브라우저 화면에 나타나도록 구현했습니다.
요소들이 정적이지 않고 상황에 따라 상태를 변화 시켜 화면에 보이도록 JS로 상태관리를 하고 전반적인
화면 틀과 모양은 CSS를 통해 연출하였습니다.

```
```

사용기술:
  - HTML
    시맨틱마크업을 활용함. (<header>, <nav>, <main>, <section>, <article>, <footer>) 
    
  - CSS
    CSS 변수를 설정하여 영역크기, 색깔, 영역간격 등을 다룸.
    flex를 활용하여 요소를 가로 방향으로 유연하게 배치.
    grid를 활용하여 요소를 행렬 모양으로 유연하게 배치.
    @media 명령어를 활용하여 모바일, 데스크톱 환경에서 적용되는 크기 지정.
    hover와 스크롤 감지 애니메이션 적용. 

  - JavaScript 와 콜백 함수
    HTML 요소를 querySelector()를 통해 꺼내는 작업이 우선. 그 후 해당 요소에 addEventListener() 이벤트 적용.

    콜백 함수: 다른 함수에 전달해 두었다가, 특정 상황이 발생하면 나중에 실행되는 함수.


    1.햄버거 버튼과 네이비게이션 메뉴

      햄버거 버튼 요소를 찾고 요소를 "click" 했을 때, 일어나는 상태를 관리.
      CSS에서 header nav.active 와 같이 헤더에 메뉴 nav 태그 속성에 클래스 active가 붙으면 메뉴가 보이도록 설정함.
      원래 최초 HTML 랜더링 시 기본 nav 태그만 존재하지만 햄버거 버튼을 누르면 nav 태그 안에 active가 붙고 이 순간 HTML이
      변경되어 상태가 바뀌고 해당 CSS가 적용된 것으로 다시 랜더링 되어 화면 보여줌.

      목록이 보이고 목록 항목 <a> 태그를 눌렀을 때 햄버거 메뉴가 닫히는 것을 구현하기 위해, forEach로 먼저 목록 <a>링크를
      하나씩 꺼낸 후 각 각 "click" 이벤트를 적용. 어느 목록 하나 클릭하면 nav 태그에 active 클래스가 사라지게 하여 목록
      영역을 보이지 않게 함.

    2.맨 위로 버튼

      "맨위로버튼" 요소를 찾고, "scroll" 이벤트를 적용. 브라우저 화면에서 300px 초과하여 스크롤하면 해당 버튼이 보이게 하기 위해,
       해당 조건이면 nav 태그에 .style.display 속성을 추가하는 조건문을 만들어 구현. 조건에 부합하면 HTML nav 태그 속성이 추가되고
       style이 적용되면서 상태가 바뀌고 랜더링되어 보여지게 됨

      나타난 버튼을 클릭하면 "click" 이벤트를 적용하고 이벤트 발생 시 window.scrollTo() 메서드 호출하여 스크롤 작동.

    3.일정 간격 스크롤 시 헤더 색변경

      헤더 요소를 찾고, 브라우저 화면에  "scroll" 이벤트를 적용 후, 화면이 60px 초과하여 내려가면 헤더 색이 변하는 조건문을 쓰며,
      헤더 태그 속성에 scrolled가 붙으면 해당 CSS 파일에 미리 작성해둔 header.scrolled가 적용되고, 이 또한 header 태그 속성의
      상태변화가 일어난 후 변화된 랜더링이 화면에 연출됨.
      
    4.다크모드

      다크모드 시 적용될 색상을 CSS에 [data-theme="dark"]로 HTML 문서 최상위 속성 변수를 설정.
      다크모드 버튼 요소를 찾고, 다크 모드 버튼에 "click" 이벤트 적용. 클릭했을 때 속성 변수 상태를 찾고
      상태가 "dark" 이면 눌렀을 때 다크모드 해제, 그 외라면 다크모드 활성화 하는 방식으로 구현.
      HTML 최상위에서, 해제 시 변수 제거, 활성화 시 생성하여 상태변화가 일어남.

      상태를 로컬스토리지에 키는 "theme", 값은 "dark" 또는 "light"로 설정 후 저장 후,
      "theme"의 현재 값을 찾고 그것이 "dark"이면 계속 최상위 변수를 유지하는 조건문을 통해
      다크모드 시 새로고침을 해도 유지됨. 

    5.스크롤 시 색션이 보이지 않다가 보이게 하기

      section 태그에 내부 요소를 모두 찾고, Intersection Observer를 생성.
      HTML 요소 하나 하나를 forEach로 꺼내어 화면에 나타남이 감지되면 해당되는 요소 태그 속성에 "visible"이 붙게 하여
      슬며시 나타나는 애니메이션 효과 보여줌. section.visible 이라는 CSS가 이미 있기에 해당 속성을 상태관리에 활용하는 것임.
      임계값 20%에 도달 시 함수 실행.

    6.문의 폼 유효성 검사

      form 태그 내부 input 태그와 에러메시지 p 태그를 id를 사용해 요소를 찾고 이벤트를 적용한다.
      내용을 입력하고 제출 버튼을 눌렀을 때, 기본적으로 새로고침이 이루어지는 데, 새로고침 이벤트를 없애기 위해서, "submit" 이벤트의
      화살표 함수 매개변수에 버튼을 눌렀을 때의 모든 이벤트 정보를 매개변수로 지정 후 해당 이벤트에서 .preventDefault 적용하여 새로고침 방지.
      먼저 입력값이 공백일 때, p 태그가 상태변경 일어나야 하기 때문에 input 값이 "" 일 때 찾은 p 태그 요소에 .textContent하여 오류 메시지
      를 HTML 변경하도록 하는 조건문을 사용해 상태변경 후 메시지 화면에 보여줌.

      isValid 변수에 기본 bool 값 true를 지정하고 위 조건문 하나 하나 조건이 실행되면 isValid 값을 false로 바꿔지도록 함.
      마지막 조건문으로 if (isValid) 가 true이면 문의 성공 메시지가 띄어지고, false라면 위 조건문의 요류메시지가 상태변화하여 보여짐.

    7.깃허브 저장소 API 요청 응답 받아 응답본문 받아오기

      API 요청과 응답은 한쌍의 작업으로 진행되기에, 그 작업이 끝나기를 기다리는 동안 다른 JS 작업도 실행될 수 있음. 이것이 비동기.
      async: 비동기 함수 선언 키워드.
      await: API 요청 응답은 한쌍의 필수 작업이니, 이를 수행하는 함수는 완료될 때까지 기다리되 다른 자바스크립트 상태 작업은 할 수 있다.
             (필수작업을 기다린다는 정도의 느낌)

      project-list 요소가 상태변경되어야 하니까 요소를 찾고, git 저장소 정보를 git API로 요청하여 응답본문을 json(배열형식)으로 받아온다.
      fetch 함수를 비동기로 응답본문을 받아오고 받은 응답을 JS가 읽을 수 있도록 .json을 사용하여 변환.
      후 받아온 응답본문은 projects라는 자바스크립트 객체로서 활용가능하게 됨.
      객체를 활용하면 응답본문의 내용을 가져올 수 있음.
      project-list 태그에 innerHTML을 적용하여 태그 내부에 나타나게 될 프로젝트 활동 사항을 상태변화하여 보여줌, 이때 .map()을 활용하여
      API 응답 내부 속 배열 하나 하나에 해당하는 값을 구조분해할당하여 꺼낸 뒤 사용하면, project.name 하지 않아도 순회하여 필요한 정보를
      HTML 상태변화를 통해 보여질 수 있음.

      불러온 깃허브 프로젝트가 없으면 project-list 태그가 의미 없어지므로, 응답받아 변수 저장한 projects에서 배열이 만약 0개 이면
      innerHTML로 p 태그에 오류메시지를 띄우도록 HTML을 수정하여 화면에 나타나도록 함.
      API 응답상태에 대한 결과는 response 변수에 있으니 이를 활용하여 response에 있는 정보에서 응답상태를 꺼내어 상태 bool 값으로
      조건문에 (!false) 하여 오류발생 시킨 후 catch에서 실패여부 메시지 띄우고 새로고침 버튼 나오도록 상태 관리처리.

  - GitHub API

    깃 저장소의 정보를 요청하고 응답받아 응답본문을 자바스크립트 객체 전환 후 구조분해할당 방식으로 지금까지 해온 프로젝트를
    화면에 카드형식으로 보여줌.

  - GitHub Pages

    깃 저장소 파일을 불러 로컬 뿐만 아니라 다른 컴퓨터 브라우저에서도 보이도록 링크로 배포.

    



```


<스크린샷>

모바일:


<img width="449" height="857" alt="image" src="https://github.com/user-attachments/assets/892a5774-2126-4ed7-aaff-9760afa6fa53" />

<img width="448" height="795" alt="image" src="https://github.com/user-attachments/assets/5ce8c938-ae55-48c6-966e-78c9e24cf566" />

<img width="451" height="389" alt="image" src="https://github.com/user-attachments/assets/5d178f96-0bdc-4dde-b539-c1ba666c5567" />

다크모드:

<img width="436" height="856" alt="image" src="https://github.com/user-attachments/assets/855169e5-d77a-46d5-840c-2a133cb3e74e" />


<img width="434" height="800" alt="image" src="https://github.com/user-attachments/assets/ec6e1873-824e-495d-a236-a35ebcc301d4" />

<img width="435" height="481" alt="image" src="https://github.com/user-attachments/assets/e1424665-bedd-4be7-acf0-81b41b0090c8" />


데스크톱:

<img width="1508" height="872" alt="image" src="https://github.com/user-attachments/assets/1cd979d1-ccff-4881-9732-cc38001ea670" />

<img width="1509" height="846" alt="image" src="https://github.com/user-attachments/assets/fbaa1dcc-f521-4618-bbf1-7d76f3f6f563" />

다크모드:

<img width="1513" height="875" alt="image" src="https://github.com/user-attachments/assets/41287889-07b3-4c6d-9737-566d24d6870a" />

<img width="1511" height="852" alt="image" src="https://github.com/user-attachments/assets/eeb0cf4b-4f4f-4428-9f56-cba0043dd57f" />
