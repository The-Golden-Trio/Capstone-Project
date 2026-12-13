# Builds OV-01 (Section 4.2.1) and AI-00 (Section 5.3.6: one flowchart with AI-1 to AI-5 and the checker) as SVG, then PNG with rsvg-convert.
# Usage: python3 build_overview_figures.py <output dir>; copy the PNGs to reports/master/figures/.
import html, subprocess, os
import sys
OUT=sys.argv[1] if len(sys.argv)>1 else os.path.dirname(os.path.abspath(__file__))
FONT='Helvetica, Arial, sans-serif'
C={'AUTH':('#dce8fb','#2f5fb3'),'PUB':('#dcf1e2','#2e7d4f'),'EXP':('#ece2fb','#6b44b0'),
   'SYS':('#efefef','#555555'),'SUP':('#fff0d9','#d27a1e'),'IO':('#e6f4e6','#2e7d4f'),
   'STORE':('#dce8fb','#2f5fb3'),'DEC':('#ffffff','#333333'),'MODEL':('#fff0d9','#d27a1e')}

class S:
    def __init__(s,w,h): s.w,s.h,s.e=w,h,[]; s.markers=set()
    def mk(s,color):
        s.markers.add(color); return 'm'+color.strip('#')
    def text(s,x,y,lines,size=22,bold_first=False,anchor='middle',color='#111',lh=1.25,weight=None):
        if isinstance(lines,str): lines=[lines]
        n=len(lines); y0=y-(n-1)*size*lh/2+size*0.35
        for k,l in enumerate(lines):
            w='bold' if (bold_first and k==0) or weight=='bold' else 'normal'
            s.e.append(f'<text x="{x}" y="{y0+k*size*lh:.1f}" font-family="{FONT}" font-size="{size}" font-weight="{w}" text-anchor="{anchor}" fill="{color}">{html.escape(l)}</text>')
    def box(s,x,y,w,h,kind,lines,size=22,bold_first=True,r=14):
        f,st=C[kind]
        s.e.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{f}" stroke="{st}" stroke-width="2.5"/>')
        s.text(x+w/2,y+h/2,lines,size,bold_first)
    def io(s,cx,cy,w,h,lines,size=21):
        f,st=C['IO']; k=22
        pts=f'{cx-w/2+k},{cy-h/2} {cx+w/2+k},{cy-h/2} {cx+w/2-k},{cy+h/2} {cx-w/2-k},{cy+h/2}'
        s.e.append(f'<polygon points="{pts}" fill="{f}" stroke="{st}" stroke-width="2.5"/>')
        s.text(cx,cy,lines,size)
    def dec(s,cx,cy,w,h,lines,size=21):
        f,st=C['DEC']
        pts=f'{cx},{cy-h/2} {cx+w/2},{cy} {cx},{cy+h/2} {cx-w/2},{cy}'
        s.e.append(f'<polygon points="{pts}" fill="{f}" stroke="{st}" stroke-width="2.5"/>')
        s.text(cx,cy,lines,size)
    def rbox(s,cx,cy,w,h,kind,lines,size=21,bold_first=False):
        s.box(cx-w/2,cy-h/2,w,h,kind,lines,size,bold_first,r=10)
    def arrow(s,pts,color='#222',dash=False,width=2.5,label=None,lx=None,ly=None,lsize=19,lanchor='middle',lcolor=None):
        d=' '.join(f'{x},{y}' for x,y in pts)
        da=' stroke-dasharray="12,8"' if dash else ''
        s.e.append(f'<polyline points="{d}" fill="none" stroke="{color}" stroke-width="{width}"{da} marker-end="url(#{s.mk(color)})"/>')
        if label: s.text(lx,ly,label,lsize,anchor=lanchor,color=lcolor or color)
    def actor(s,cx,top,name,color,size=22):
        st=color
        s.e.append(f'<circle cx="{cx}" cy="{top+18}" r="17" fill="#f4f4f4" stroke="{st}" stroke-width="2.5"/>')
        s.e.append(f'<line x1="{cx}" y1="{top+35}" x2="{cx}" y2="{top+85}" stroke="{st}" stroke-width="2.5"/>')
        s.e.append(f'<line x1="{cx-28}" y1="{top+52}" x2="{cx+28}" y2="{top+52}" stroke="{st}" stroke-width="2.5"/>')
        s.e.append(f'<line x1="{cx}" y1="{top+85}" x2="{cx-22}" y2="{top+118}" stroke="{st}" stroke-width="2.5"/>')
        s.e.append(f'<line x1="{cx}" y1="{top+85}" x2="{cx+22}" y2="{top+118}" stroke="{st}" stroke-width="2.5"/>')
        s.text(cx,top+145,name,size,color='#111',weight='bold')
    def svg(s):
        defs=''.join(f'<marker id="m{c.strip("#")}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="{c}"/></marker>' for c in s.markers)
        return f'<svg xmlns="http://www.w3.org/2000/svg" width="{s.w}" height="{s.h}" viewBox="0 0 {s.w} {s.h}"><defs>{defs}</defs><rect width="100%" height="100%" fill="white"/>'+''.join(s.e)+'</svg>'
    def save(s,name):
        sv=os.path.join(OUT,name+'.svg'); pn=os.path.join(OUT,name+'.png')
        open(sv,'w').write(s.svg())
        subprocess.run(['rsvg-convert','-z','1','-o',pn,sv],check=True); return pn

# ===================== OV-01 =====================
o=S(1900,1400)
A,P,E,Y,U=C['AUTH'][1],C['PUB'][1],C['EXP'][1],C['SYS'][1],C['SUP'][1]
o.e.append(f'<rect x="300" y="215" width="1270" height="870" rx="16" fill="none" stroke="#222" stroke-width="2.5"/>')
o.text(320,245,'JobQuest',26,anchor='start',weight='bold')
o.box(340,270,360,140,'AUTH',['1. Author','Expert knowledge becomes','a scenario seed and rubrics'])
o.box(770,270,360,140,'SYS',['2. Generate and review','AI drafts the scenario;','a second expert reviews it'])
o.box(1180,270,360,140,'PUB',['3. Publish','Presentation, play-test,','immutable release'])
o.box(1180,570,360,140,'EXP',['4. Experience','The explorer performs','the tasks of a shift'])
o.box(770,880,360,160,'SYS',['5. Assess','AI judges grade each closed','segment; result, evidence,','and guidance'])
o.box(1180,880,360,160,'SYS',['6. Progress','Credit unlocks levels and','occupations on the','Galaxy Map'])
o.box(340,600,320,130,'SYS',['Model gateway','choice of model,','cost ledger'])
o.box(25,900,250,170,'SUP',['Language models','external providers:','narrator, checker, and','judges of other families'],size=20)
o.actor(520,20,'Domain Expert',A)
o.actor(1360,20,'Content Administrator',P)
o.actor(1760,560,'Explorer',E)
o.actor(140,330,'System Administrator',U,size=20)
# flow (black)
o.arrow([(700,340),(766,340)])
o.arrow([(1130,340),(1176,340)])
o.arrow([(1360,410),(1360,566)],label='release',lx=1372,ly=490,lanchor='start',lcolor='#222')
o.arrow([(1230,710),(1010,876)],label='closed segments',lx=1150,ly=815,lanchor='start',lcolor='#222')
o.arrow([(1130,960),(1176,960)])
o.arrow([(1360,880),(1360,714)],label=['unlocked','levels'],lx=1372,ly=795,lanchor='start',lcolor='#222')
# actor actions (solid, group colour)
o.arrow([(520,190),(520,266)],color=A,label='writes the seed, sets every key',lx=535,ly=230,lanchor='start')
o.arrow([(1360,190),(1360,266)],color=P,label='presents and publishes',lx=1345,ly=230,lanchor='end')
o.arrow([(1715,640),(1544,640)],color=E,label=['plays the shift;','chooses what','to try next'],lx=1630,ly=575,lsize=19)
# supporting (orange)
o.arrow([(175,505),(336,640)],color=U,label=['configures models','and cost ceiling'],lx=180,ly=570,lanchor='end',lsize=18)
o.arrow([(880,410),(600,596)],color=U,dash=True,label='drafting',lx=760,ly=530,lanchor='start')
o.arrow([(1176,660),(664,660)],color=U,dash=True,label='narration and checks',lx=920,ly=645)
o.arrow([(800,876),(560,734)],color=U,dash=True,label='grading',lx=705,ly=835,lanchor='start')
o.arrow([(360,734),(230,896)],color=U,dash=True,label=['de-identified','text only'],lx=315,ly=840,lanchor='start',lsize=18)
# legend
o.e.append('<rect x="25" y="1110" width="1850" height="270" rx="10" fill="#fafafa" stroke="#999" stroke-width="1.5"/>')
o.text(45,1140,'Legend',22,anchor='start',weight='bold')
items=[('AUTH','Author: interaction of the domain expert'),('PUB','Publish: interaction of the content administrator'),('EXP','Experience: interaction of the explorer'),('SYS','Processing by the system (2, 5, 6, model gateway)'),('SUP','Supporting and external: system administration and language models')]
for k,(kind,t) in enumerate(items):
    y=1170+k*40; f,st=C[kind]
    o.e.append(f'<rect x="45" y="{y}" width="40" height="26" rx="5" fill="{f}" stroke="{st}" stroke-width="2.5"/>')
    o.text(100,y+13,t,20,anchor='start')
lines=[('#222',False,'Flow of content and play between steps'),(E,False,'Action of a user, in the colour of the user group'),(U,False,'Configuration by the system administrator'),(U,True,'Call from the system to a language model')]
for k,(col,dash,t) in enumerate(lines):
    y=1183+k*48
    o.arrow([(1000,y),(1090,y)],color=col,dash=dash)
    o.text(1110,y,t,20,anchor='start')
print(o.save('OV-01_JobQuestOverview'))

# ===================== AI-00 =====================
# One flowchart with every AI component: authoring (AI-1, AI-2, AI-3), play (checker, AI-4), grading (AI-5).
C['HUMAN']=('#ece2fb','#6b44b0')
f=S(2400,1760)
for x in (800,1600):
    f.e.append(f'<line x1="{x}" y1="15" x2="{x}" y2="1745" stroke="#bbbbbb" stroke-width="2" stroke-dasharray="10,8"/>')
f.text(400,45,'1. Authoring a scenario (AI-1, AI-2, AI-3)',27,weight='bold')
f.text(1200,45,'2. Playing a shift (checker, AI-4)',27,weight='bold')
f.text(2000,45,'3. Grading a segment (AI-5)',27,weight='bold')
FS=22; SS=20
def col(cx): return cx+90, cx-250
# ---- column 1: authoring ----
M,Sd=col(400)
f.io(M,145,420,110,['Input: a scenario opened','for a task, and the',"expert's knowledge"],size=FS)
f.dec(M,305,340,140,['Interview, or','edit the draft','directly?'],size=SS)
f.rbox(M,465,400,110,'MODEL',['AI-1 Interviewer','asks the expert; returns facts','that the expert confirms'],size=FS,bold_first=True)
f.rbox(M,615,400,110,'MODEL',['AI-2 Drafter','turns the confirmed record','into a draft seed'],size=FS,bold_first=True)
f.dec(M,775,340,140,['Valid against','the seed','schema?'],size=SS)
f.rbox(Sd,775,230,140,'SYS',['Next model of','the role; none left:','generation fails,','no stand-in text'],size=19)
f.rbox(M,935,400,110,'HUMAN',['The expert sets every key','and checklist; a second','expert reviews and approves'],size=FS)
f.rbox(M,1085,400,110,'HUMAN',['The content administrator','presents it and builds','the draft game'],size=FS)
f.rbox(M,1235,400,110,'MODEL',['AI-3 Test player','personas play the draft;','returns the cases to rule on'],size=FS,bold_first=True)
f.dec(M,1395,340,140,['The expert rules:','content and','display correct?'],size=SS)
f.rbox(Sd,1395,230,100,'HUMAN',['Back to drafting','or presentation'],size=19)
f.rbox(M,1550,400,90,'STORE',['Publish an immutable,','versioned release'],size=FS)
f.io(M,1685,400,90,['Output: a published release,','played in part 2'],size=FS)
f.arrow([(M,200),(M,233)])
f.arrow([(M,375),(M,408)],label='interview',lx=M+12,ly=392,lanchor='start')
f.arrow([(M+170,305),(745,305),(745,935),(M+202,935)],label='edits directly',lx=M+178,ly=288,lanchor='start')
f.arrow([(M,520),(M,558)]); f.arrow([(M,670),(M,703)])
f.arrow([(M-170,775),(Sd+117,775)],label='no',lx=Sd+150,ly=760)
f.arrow([(Sd,705),(Sd,615),(M-202,615)],label='retry',lx=Sd+10,ly=660,lanchor='start')
f.arrow([(M,845),(M,878)],label='yes',lx=M+12,ly=862,lanchor='start')
f.arrow([(M,990),(M,1028)]); f.arrow([(M,1140),(M,1178)]); f.arrow([(M,1290),(M,1323)])
f.arrow([(M-170,1395),(Sd+117,1395)],label='no',lx=Sd+150,ly=1380)
f.arrow([(Sd,1345),(Sd,935),(M-202,935)])
f.arrow([(M,1465),(M,1503)],label='yes',lx=M+12,ly=1485,lanchor='start')
f.arrow([(M,1595),(M,1638)])
# ---- column 2: play ----
M,Sd=col(1200)
f.io(M,145,420,110,['Input: a turn of the explorer','(an action or text,','with a turn identifier)'],size=FS)
f.rbox(M,295,400,90,'STORE',["Store the turn in the run's",'event log (PostgreSQL)'],size=FS)
f.dec(M,450,340,140,['Can the engine','resolve it alone?'],size=SS)
f.io(Sd,450,215,110,['Output: the','new scene, by',"the engine's rules"],size=18)
f.rbox(M,610,400,110,'SYS',['Queue an AI job; de-identify','the text and build the','filtered view of the scene'],size=FS)
f.dec(M,775,340,140,['Which work','did the engine','assign?'],size=SS)
f.rbox(Sd,935,230,120,'MODEL',['Checker','yes / no / unclear,','with a quotation'],size=19,bold_first=True)
f.rbox(M,935,400,120,'MODEL',['AI-4 Narrator','lines of the character','the engine assigned'],size=FS,bold_first=True)
f.rbox(M,1090,400,110,'SYS',['Code checks the output:','schema, quotations,','rules R1 to R4'],size=FS)
f.dec(M,1245,260,120,['Passed?'],size=SS)
f.rbox(Sd,1245,230,100,'SYS',['Retry, or the next','model of the role'],size=19)
f.rbox(Sd,1405,230,100,'SYS',['Pause the run;','every turn is kept'],size=19)
f.io(Sd,1550,215,110,['Output: a pause','notice; play','resumes later'],size=18)
f.rbox(M,1405,400,100,'STORE',['Store the output as an event:','model, prompt, cost, latency'],size=FS)
f.io(M,1550,420,110,["Output: the characters'",'lines, pushed to','the explorer'],size=FS)
f.arrow([(M,200),(M,248)]); f.arrow([(M,340),(M,378)])
f.arrow([(M-170,450),(Sd+132,450)],label='yes',lx=Sd+175,ly=435)
f.arrow([(M,520),(M,553)],label='no',lx=M+12,ly=537,lanchor='start')
f.arrow([(M,665),(M,703)])
f.arrow([(M-170,775),(Sd,775),(Sd,873)],label='a question',lx=Sd+10,ly=825,lanchor='start')
f.arrow([(M,845),(M,873)],label='lines',lx=M+12,ly=860,lanchor='start')
f.arrow([(Sd,995),(Sd,1090),(M-202,1090)])
f.arrow([(M,995),(M,1033)])
f.arrow([(M,1145),(M,1183)])
f.arrow([(M-130,1245),(Sd+117,1245)],label='no',lx=Sd+160,ly=1230)
f.arrow([(Sd-117,1245),(812,1245),(812,610),(M-202,610)],label=['attempt','left'],lx=822,ly=1160,lanchor='start',lsize=18)
f.arrow([(Sd,1295),(Sd,1353)],label='none left',lx=Sd+10,ly=1325,lanchor='start')
f.arrow([(Sd,1455),(Sd,1493)])
f.arrow([(M,1305),(M,1353)],label='yes',lx=M+12,ly=1330,lanchor='start')
f.arrow([(M,1455),(M,1493)])
# ---- column 3: grading ----
M,Sd=col(2000)
f.io(M,145,420,110,['Input: a closed segment','(a node, the free phase,','or the review)'],size=FS)
f.rbox(M,295,400,90,'SYS',['Grading job: the de-identified','segment and its checklist'],size=FS)
f.rbox(M,460,400,140,'MODEL',['AI-5 Judges','three models of three families:','yes / no, each yes with','a quotation or an action'],size=FS,bold_first=True)
f.rbox(M,630,400,110,'SYS',['Code verifies the evidence,','gives level 0, 1, or 2, and','takes the median'],size=FS)
f.dec(M,795,320,140,['Enough judges','answered?'],size=SS)
f.rbox(Sd,795,230,100,'SYS',['Segment pending;','graded again later'],size=19)
f.rbox(M,955,400,90,'STORE',['Store levels, flags,','and evidence'],size=FS)
f.rbox(M,1100,400,90,'SYS',['The engine computes group','points and credit (D-114)'],size=FS)
f.io(M,1245,440,90,['Output: result, evidence,','guidance; unlocked levels'],size=FS)
f.arrow([(M,200),(M,248)]); f.arrow([(M,340),(M,388)]); f.arrow([(M,530),(M,573)]); f.arrow([(M,685),(M,723)])
f.arrow([(M-160,795),(Sd+117,795)],label='no',lx=Sd+150,ly=780)
f.arrow([(M,865),(M,908)],label='yes',lx=M+12,ly=887,lanchor='start')
f.arrow([(M,1000),(M,1053)]); f.arrow([(M,1145),(M,1198)])
# legend
f.e.append('<rect x="1625" y="1335" width="760" height="410" rx="10" fill="#fafafa" stroke="#999" stroke-width="1.5"/>')
f.text(1645,1365,'Legend',22,anchor='start',weight='bold')
leg=[('IO','Input or output of the system'),('MODEL','Call to an external language model'),('SYS','Processing by the engine or by code'),('HUMAN','Work or decision of a person'),('STORE','Storage in the system of record'),('DEC','Decision')]
for k,(kind,tx) in enumerate(leg):
    y=1390+k*44; fc,st=C[kind]
    f.e.append(f'<rect x="1645" y="{y}" width="44" height="30" rx="5" fill="{fc}" stroke="{st}" stroke-width="2.5"/>')
    f.text(1705,y+15,tx,20,anchor='start')
f.text(1645,1680,['A failure of a model never leads to pre-written text (D-92);','grading runs behind play and never blocks a turn (NFR-02).'],19,anchor='start')
print(f.save('AI-00_SystemFlowchart'))
