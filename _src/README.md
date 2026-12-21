# 포트폴리오 원본

이 폴더는 사이트를 조립하는 재료다. 사이트에는 나오지 않는다(밑줄로 시작하는 폴더는 GitHub Pages가 내보내지 않는다).

## 고치는 순서
1. 글과 링크는 `shared.js`, 화면은 `deck2/app.js`, 스타일은 `deck2/skin_b.css` 맨 끝에 덧붙인다.
2. `python3 build.py --site` 를 실행한다. 저장소 맨 위의 `index.html`, `resume_b.html` 이 새로 만들어진다.
3. 화면을 확인한 뒤 커밋하고 푸시한다.

## 아티팩트에 올릴 때
`python3 build.py` 가 `out/` 에 `index.html`, `deck.html`, `resume_b.html` 을 만든다. 올리기 전에 `artifact_index.html` 의 BUILD 번호를 하나 올린다.

## 기록
- 2026-12-21: 작업 공간이 바뀌어 원본 폴더가 사라졌다. 배포된 `index.html`(r105)에서 다시 나눠 복원했다. 복원본으로 조립한 결과가 배포본과 바이트 단위로 같음을 확인했다.
- 예전에 쓰던 내용 검사 도구(tools/)와 기준 화면(golden/)은 복원하지 못했다.
