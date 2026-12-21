# 포트폴리오 조립. 이 폴더(_src)에서 실행한다: python3 build.py
#   out/deck.html, out/resume_b.html, out/index.html  ← 아티팩트에 올리는 세 파일
#   python3 build.py --site  → 위에 더해 저장소 맨 위의 index.html, resume_b.html(GitHub Pages가 보여 주는 파일)을 새로 쓴다
# 재료
#   shared.js            내용(글, 링크, 프로젝트). 포트폴리오와 이력서 PDF 화면이 같이 쓴다
#   deck2/head.html      뼈대와 기본 스타일      deck2/skin_b.css  스타일(새 규칙은 맨 끝에 덧붙인다)
#   deck2/src_dart.js, src_art.js  그림         deck2/app.js      화면 그리기와 움직임
#   resume/src_b.html    이력서 PDF 화면 틀(<!--DATA--> 자리에 shared.js가 들어간다)
#   deploy_head.html     GitHub Pages용 제목과 설명    artifact_index.html  아티팩트 겉 틀(BUILD 번호)
import os, sys
d = os.path.dirname(os.path.abspath(__file__))
R = lambda *p: open(os.path.join(d, *p), encoding='utf-8').read()
def W(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, 'w', encoding='utf-8').write(text)

shared = R('shared.js').strip()
head = R('deck2', 'head.html').replace('</style>', R('deck2', 'skin_b.css') + '\n</style>', 1)
out = head + '\n<script>\nconst SKIN = "b";\n' + shared + '\n' + R('deck2', 'src_dart.js') + '\n' + R('deck2', 'src_art.js') + '\n' + R('deck2', 'app.js') + '\n</script>\n'
H = '<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><style>body{margin:0;font:14px system-ui,sans-serif}img{max-width:100%}[hidden]{display:none!important}</style></head><body>'
resume = R('resume', 'src_b.html').replace('<!--DATA-->', '<script>\n' + shared + '\n</script>', 1)

O = os.path.join(d, 'out')
W(os.path.join(O, 'deck.html'), H + '\n' + out + '\n</body></html>\n')
W(os.path.join(O, 'resume_b.html'), resume)
W(os.path.join(O, 'index.html'), R('artifact_index.html'))
print('out/deck.html', len(out), '/ out/resume_b.html', len(resume))

if '--site' in sys.argv:
    T = '<title>김진용 포트폴리오 카드 덱</title>\n'
    assert out.startswith(T), 'head.html 첫 줄(<title>)이 바뀌었다'
    root = os.path.dirname(d)
    W(os.path.join(root, 'index.html'), H + '\n' + R('deploy_head.html') + out[len(T):] + '\n</body></html>\n')
    W(os.path.join(root, 'resume_b.html'), resume.replace('location.href = "deck.html"', 'location.href = "./"'))
    print('사이트 파일을 새로 썼다: ../index.html, ../resume_b.html')
