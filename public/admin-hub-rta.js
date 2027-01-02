const RTA_ORIGIN='https://rta-learning-pilot.thaigodpleasing.chatgpt.site';
const sampleEsc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hubRtaFetch=async(raw,options={})=>{const u=new URL(raw,RTA_ORIGIN);const names={'/api/admin':'members','/api/admin/stats':'stats','/api/mentor':'mentor','/api/notifications':'notifications'};if(u.origin!==RTA_ORIGIN||!Object.hasOwn(names,u.pathname))return Promise.reject(Error('forbidden'));const proof=await window.ulmOwnerDeviceHeaders?.('/api/admin-hub/','POST')||{};return fetch('/api/admin-hub/',{method:'POST',credentials:'same-origin',cache:'no-store',headers:{'Content-Type':'application/json',...proof},body:JSON.stringify({action:'rpc',site:'rta',operation:names[u.pathname],method:options.method||'GET',query:Object.fromEntries(u.searchParams),...(options.body?{payload:JSON.parse(options.body)}:{})})})};
const rtaJson=async(path,body)=>{const r=await hubRtaFetch(path,body===undefined?{}:{method:'POST',body:JSON.stringify(body)});const data=await r.json();if(!r.ok)throw Object.assign(Error(data.error||'request'),{status:r.status});return data};
const rtaNoticeHeaderData=()=>{}; // Hub is not the public RTA header.
const rtaWelcomeArt=()=>''; // Public decorative image not needed in private hub.
const RTA_ACCOUNT_TEXT={
ko:{
 nav:"로그인·회원가입", my:"내 계정",title:"RTA 회원가입·로그인",account:"내 학습 프로필",guest:"교육과정, 입문 4강, 맛보기 수업과 공개 자료는 회원가입 없이 이용할 수 있습니다.",
 intro:"이메일로 가입하고 학습 프로필을 만들 수 있습니다.",signin:"이메일로 로그인 또는 가입",back:"가입 없이 둘러보기",
 loading:"계정을 확인하는 중입니다.",fail:"계정 정보를 열지 못했습니다. 다시 시도해 주세요.",retry:"다시 시도",new:"처음 오셨나요? 아래 정보로 RTA 회원 프로필을 만드세요.",
 nickname:"이름 또는 별명",level:"학습 수준",track:"학습 목적 (여러 개 선택할 수 있습니다)",mentor:"멘토 활동에 관심 있음",mentorNote:"멘토 관심 표시는 학습자 자격과 함께 선택할 수 있습니다. 멘토 권한이 자동으로 부여되지는 않습니다.",
 levels:[["intro","입문 · 기초부터"],["intermediate","중급 · 체계적으로 더 깊이"],["advanced","상급 · 사역과 연구"]],
 tracks:[["personal","신앙과 성경 공부"],["leader","교회 지도자"],["seminarian","신학생"],["missions","선교후보생"],["minister","목회·교육 사역자"]],
 privacy:"RTA는 계정 식별번호, 표시 이름, 학습 수준·목적, 멘토 관심 여부를 저장합니다. 프로필은 외부에 공개하지 않으며 내 계정에서 삭제할 수 있습니다.",
 agree:"위 프로필 정보의 저장에 동의합니다.",create:"RTA 회원 프로필 만들기",save:"변경사항 저장",saved:"프로필을 저장했습니다.",signout:"로그아웃",remove:"RTA 프로필 삭제",
 confirm:"RTA 회원 프로필을 삭제할까요? 이메일 로그인 계정과 이 브라우저의 학습 진도는 삭제되지 않습니다.",removed:"RTA 프로필을 삭제했습니다.",bad:"표시 이름과 학습 수준을 확인하고, 학습 목적을 하나 이상 선택해 주세요.",needAgree:"프로필 정보 저장에 동의해 주세요.",
 lost:"로그인이 만료되었습니다. 다시 로그인해 주세요.",browser:"입문·맛보기 진도는 지금처럼 이 브라우저에만 저장됩니다. 기기 간 자동 동기화는 지원하지 않습니다. 멘토 과정의 진도·과제는 작업실에 따로 저장됩니다.",
 next:"추천 다음 단계",first:"입문 강의 시작",browse:"교육과정 보기",mission:"선교학 강의 보기",ministry:"사역 적용 자료 보기"},
th:{
 nav:"เข้าสู่ระบบ / สมัคร",my:"บัญชีของฉัน",title:"เข้าสู่ระบบหรือสมัคร RTA",account:"โปรไฟล์การเรียนของฉัน",guest:"ดูหลักสูตร บทเรียนเบื้องต้น 4 บท บทเรียนตัวอย่าง และสื่อสาธารณะได้โดยไม่ต้องสมัคร",
 intro:"เข้าสู่ระบบด้วยอีเมลแล้วสร้างโปรไฟล์การเรียน",signin:"เข้าสู่ระบบหรือสมัครด้วยอีเมล",back:"สำรวจโดยไม่ต้องสมัคร",
 loading:"กำลังตรวจสอบบัญชี",fail:"ไม่สามารถเปิดข้อมูลบัญชีได้ กรุณาลองใหม่",retry:"ลองใหม่",new:"มาครั้งแรกใช่ไหมครับ? กรอกข้อมูลด้านล่างเพื่อสร้างโปรไฟล์สมาชิก RTA",
 nickname:"ชื่อหรือชื่อเล่น",level:"ระดับการเรียน",track:"เป้าหมายการเรียน (เลือกได้หลายข้อ)",mentor:"สนใจรับใช้เป็นพี่เลี้ยง",mentorNote:"เลือกความสนใจนี้ควบคู่กับการเป็นผู้เรียนได้ แต่ไม่ได้รับสิทธิ์เป็นพี่เลี้ยงโดยอัตโนมัติ",
 levels:[["intro","พื้นฐาน · เริ่มจากเบื้องต้น"],["intermediate","ระดับกลาง · เรียนอย่างเป็นระบบ"],["advanced","ระดับสูง · เพื่อการรับใช้และค้นคว้า"]],
 tracks:[["personal","ศึกษาพระคัมภีร์และความเชื่อ"],["leader","ผู้นำคริสตจักร"],["seminarian","นักศึกษาศาสนศาสตร์"],["missions","ผู้เตรียมตัวเป็นมิชชันนารี"],["minister","ผู้รับใช้ด้านอภิบาลหรือการสอน"]],
 privacy:"RTA เก็บรหัสบัญชี ชื่อที่ใช้แสดง ระดับ เป้าหมาย และความสนใจเป็นพี่เลี้ยง โปรไฟล์ไม่เปิดเผยต่อสาธารณะและลบได้จากบัญชีนี้",
 agree:"ยินยอมให้บันทึกข้อมูลโปรไฟล์ข้างต้น",create:"สร้างโปรไฟล์สมาชิก RTA",save:"บันทึกการเปลี่ยนแปลง",saved:"บันทึกโปรไฟล์แล้ว",signout:"ออกจากระบบ",remove:"ลบโปรไฟล์ RTA",
 confirm:"ต้องการลบโปรไฟล์สมาชิก RTA หรือไม่? บัญชีเข้าสู่ระบบด้วยอีเมลและความคืบหน้าในเบราว์เซอร์นี้จะไม่ถูกลบ",removed:"ลบโปรไฟล์ RTA แล้ว",bad:"ตรวจสอบชื่อ ระดับ และเลือกเป้าหมายอย่างน้อยหนึ่งข้อ",needAgree:"กรุณายินยอมให้บันทึกข้อมูลโปรไฟล์",
 lost:"การเข้าสู่ระบบหมดอายุ กรุณาเข้าสู่ระบบอีกครั้ง",browser:"ความคืบหน้าบทเรียนเบื้องต้นและบทตัวอย่างเก็บไว้ในเบราว์เซอร์นี้ ยังไม่ซิงก์ข้ามอุปกรณ์ ความคืบหน้าของแผนพี่เลี้ยงจะบันทึกแยกในพื้นที่พี่เลี้ยง",
 next:"ขั้นต่อไปที่แนะนำ",first:"เริ่มบทเรียนเบื้องต้น",browse:"ดูหลักสูตร",mission:"ดูบทเรียนมิชชันศึกษา",ministry:"ดูสื่อประยุกต์ใช้ในงานรับใช้"},
 en:{"nav": "Sign in / Sign up", "my": "My account", "title": "Sign in or join RTA", "account": "My learning profile", "guest": "Browse the curriculum, introductory lessons, samples, and public resources without signing up.", "intro": "Use your email to create a learning profile.", "signin": "Sign in or sign up with email", "back": "Browse without an account", "loading": "Checking your account…", "fail": "We couldn’t load your account. Please try again.", "retry": "Try again", "new": "New to RTA? Create your learning profile below.", "nickname": "Name or nickname", "level": "Study level", "track": "Study goals (choose any that apply)", "mentor": "Interested in serving as a mentor", "mentorNote": "You can express interest while studying. This doesn’t automatically grant mentor access.", "privacy": "RTA stores your account ID, display name, study level and goals, and interest in mentoring. Your profile is private and can be deleted in My account.", "agree": "I agree to the storage of the profile information above.", "create": "Create my RTA profile", "save": "Save changes", "saved": "Your profile was saved.", "signout": "Sign out", "remove": "Delete my RTA profile", "confirm": "Delete your RTA profile? This won’t remove your email account or this browser’s lesson progress.", "removed": "Your RTA profile was deleted.", "bad": "Check your name and level, and choose at least one goal.", "needAgree": "Please agree to the storage of your profile information.", "lost": "Your session expired. Please sign in again.", "browser": "Intro and sample lesson progress stays in this browser. Mentor assignments and progress are saved separately in the mentor workspace.", "next": "Recommended next steps", "first": "Start an introductory lesson", "browse": "View the curriculum", "mission": "View missions lectures", "ministry": "Browse ministry resources"}
};
RTA_ACCOUNT_TEXT.en.levels=[["intro","Introductory · Start with the basics"],["intermediate","Intermediate · Study more deeply"],["advanced","Advanced · Ministry and research"]];
RTA_ACCOUNT_TEXT.en.tracks=[["personal","Bible study and faith"],["leader","Church leader"],["seminarian","Seminary student"],["missions","Mission candidate"],["minister","Pastoral or teaching ministry"]];

const CURRICULUM = [
 [
  "성경과 신학의 기초",
  "พื้นฐานพระคัมภีร์และศาสนศาสตร์",
  "성경의 큰 흐름과 문맥 읽기, 개혁주의 신학의 기초를 배웁니다.",
  "ทำความเข้าใจภาพรวมของพระคัมภีร์ ฝึกอ่านตามบริบท และเรียนรู้พื้นฐานศาสนศาสตร์รีฟอร์ม",
  [
   [
    "개혁주의 입문",
    "ความรู้เบื้องต้นเกี่ยวกับความเชื่อแบบรีฟอร์ม"
   ],
   [
    "구약개관",
    "ภาพรวมพันธสัญญาเดิม"
   ],
   [
    "신약개관",
    "ภาพรวมพันธสัญญาใหม่"
   ],
   [
    "조직신학 I(서론·계시론)",
    "ศาสนศาสตร์ระบบ 1: บทนำและการสำแดงของพระเจ้า"
   ],
   [
    "해석학 I",
    "การตีความพระคัมภีร์ 1"
   ],
   [
    "영성과 제자훈련",
    "ชีวิตฝ่ายวิญญาณและการสร้างสาวก"
   ]
  ]
 ],
 [
  "하나님과 언약",
  "พระเจ้าและพันธสัญญา",
  "하나님의 성품과 삼위일체, 하나님 나라와 언약을 살핍니다.",
  "เรียนรู้พระลักษณะของพระเจ้าและตรีเอกานุภาพ พร้อมสำรวจอาณาจักรของพระเจ้าและพันธสัญญา",
  [
   [
    "모세오경",
    "พระธรรมหมวดเบญจบรรณ"
   ],
   [
    "복음서·사도행전",
    "พระกิตติคุณและกิจการของอัครทูต"
   ],
   [
    "조직신학 II(신론)",
    "ศาสนศาสตร์ระบบ 2: หลักคำสอนเรื่องพระเจ้า"
   ],
   [
    "성경신학 I(하나님 나라·언약)",
    "ศาสนศาสตร์พระคัมภีร์ 1: อาณาจักรของพระเจ้าและพันธสัญญา"
   ],
   [
    "초대교회사",
    "ประวัติศาสตร์คริสตจักรยุคแรก"
   ],
   [
    "헬라어 I",
    "ภาษากรีกพระคัมภีร์ 1"
   ]
  ]
 ],
 [
  "인간과 그리스도",
  "มนุษย์และพระคริสต์",
  "인간의 타락과 그리스도의 위격을 공부하고 원어 읽기를 시작합니다.",
  "ศึกษาเรื่องการล้มลงในบาปของมนุษย์และพระบุคคลของพระคริสต์ พร้อมฝึกอ่านภาษาพระคัมภีร์",
  [
   [
    "역사서·시가서",
    "พระธรรมหมวดประวัติศาสตร์และบทกวี"
   ],
   [
    "바울서신",
    "จดหมายของเปาโล"
   ],
   [
    "조직신학 III(인간론·기독론)",
    "ศาสนศาสตร์ระบบ 3: หลักคำสอนเรื่องมนุษย์และพระคริสต์"
   ],
   [
    "중세교회사",
    "ประวัติศาสตร์คริสตจักรยุคกลาง"
   ],
   [
    "헬라어 II",
    "ภาษากรีกพระคัมภีร์ 2"
   ],
   [
    "히브리어 I",
    "ภาษาฮีบรูพระคัมภีร์ 1"
   ]
  ]
 ],
 [
  "성령과 구원",
  "พระวิญญาณบริสุทธิ์และความรอด",
  "성령의 사역과 구원을 배우고, 성경 전체의 그리스도 중심 흐름을 살핍니다.",
  "ศึกษาพระราชกิจของพระวิญญาณบริสุทธิ์และความรอด พร้อมสำรวจว่าพระคัมภีร์ทั้งเล่มเชื่อมโยงกันในพระคริสต์อย่างไร",
  [
   [
    "선지서",
    "พระธรรมหมวดผู้เผยพระวจนะ"
   ],
   [
    "공동서신·계시록",
    "จดหมายทั่วไปและพระธรรมวิวรณ์"
   ],
   [
    "조직신학 IV(성령론·구원론)",
    "ศาสนศาสตร์ระบบ 4: หลักคำสอนเรื่องพระวิญญาณบริสุทธิ์และความรอด"
   ],
   [
    "종교개혁·청교도",
    "การปฏิรูปคริสตจักรและกลุ่มพิวริแทน"
   ],
   [
    "성경신학 II(구속사·그리스도)",
    "ศาสนศาสตร์พระคัมภีร์ 2: ประวัติศาสตร์การไถ่และพระคริสต์"
   ],
   [
    "히브리어 II",
    "ภาษาฮีบรูพระคัมภีร์ 2"
   ]
  ]
 ],
 [
  "교회와 하나님 나라",
  "คริสตจักรและอาณาจักรของพระเจ้า",
  "교회와 성례를 배우고 설교·변증·선교에 적용합니다.",
  "เรียนรู้เรื่องคริสตจักรและศีลศักดิ์สิทธิ์ แล้วนำไปใช้ในการเทศนา การอธิบายความเชื่อ และงานพันธกิจ",
  [
   [
    "조직신학 V(교회론·성례론)",
    "ศาสนศาสตร์ระบบ 5: หลักคำสอนเรื่องคริสตจักรและศีลศักดิ์สิทธิ์"
   ],
   [
    "조직신학 VI(종말론)",
    "ศาสนศาสตร์ระบบ 6: หลักคำสอนเรื่องวาระสุดท้าย"
   ],
   [
    "근현대·세계교회사",
    "ประวัติศาสตร์คริสตจักรโลกสมัยใหม่และร่วมสมัย"
   ],
   [
    "설교학",
    "หลักการเทศนา"
   ],
   [
    "변증학",
    "การอธิบายและปกป้องความเชื่อคริสเตียน"
   ],
   [
    "성경적 선교신학",
    "ศาสนศาสตร์พันธกิจตามพระคัมภีร์"
   ]
  ]
 ],
 [
  "교회와 선교 현장",
  "คริสตจักรและงานพันธกิจภาคปฏิบัติ",
  "신앙고백과 교회정치를 사례에 적용하고 사역 계획을 설계합니다.",
  "ประยุกต์ใช้คำสารภาพความเชื่อและหลักการปกครองคริสตจักรกับกรณีศึกษา แล้วจัดทำแผนพันธกิจ",
  [
   [
    "신앙고백 연구",
    "การศึกษาคำสารภาพความเชื่อ"
   ],
   [
    "목회학·교회정치",
    "การอภิบาลและการปกครองคริสตจักร"
   ],
   [
    "윤리·상담",
    "จริยธรรมและการให้คำปรึกษา"
   ],
   [
    "문화·상황화",
    "วัฒนธรรมและการสื่อสารพระกิตติคุณตามบริบท"
   ],
   [
    "교회개척·제자훈련",
    "การบุกเบิกคริสตจักรและการสร้างสาวก"
   ],
   [
    "통합 사역 연구",
    "โครงงานวิจัยพันธกิจแบบบูรณาการ"
   ]
  ]
 ]
];

const RTA_ADMIN_TEXT={
 ko:{title:"관리자 · 가입 현황",role:"최고관리자 · 총괄 멘토",note:"회원 정보는 관리자에게만 표시됩니다. 이메일이나 비밀번호는 이 목록에 저장하지 않습니다.",loading:"가입 현황을 불러오는 중입니다.",signin:"지정된 관리자 계정으로 로그인해 주세요.",deny:"이 계정에는 관리자 권한이 없습니다.",sign:"이메일로 로그인",out:"로그아웃 후 계정 전환",retry:"다시 조회",fail:"가입 현황을 열지 못했습니다.",all:"전체 회원",recent:"최근 7일 가입",mentor:"멘토 활동 관심",empty:"등록된 회원 프로필이 없습니다.",name:"표시 이름",level:"수준",track:"학습 목적",date:"가입일",interest:"멘토 관심",work:"멘토 작업실",notify:"알림·전체 공지",prev:"이전",next:"다음"},
 th:{title:"ผู้ดูแล · สถานะการสมัคร",role:"ผู้ดูแลสูงสุด · พี่เลี้ยงหลัก",note:"เฉพาะผู้ดูแลเห็นข้อมูลสมาชิก รายการนี้ไม่เก็บอีเมลหรือรหัสผ่าน",loading:"กำลังโหลดสถานะการสมัคร",signin:"กรุณาเข้าสู่ระบบด้วยบัญชีผู้ดูแลที่กำหนด",deny:"บัญชีนี้ไม่มีสิทธิ์ผู้ดูแล",sign:"เข้าสู่ระบบด้วยอีเมล",out:"ออกจากระบบเพื่อเปลี่ยนบัญชี",retry:"โหลดอีกครั้ง",fail:"ไม่สามารถเปิดข้อมูลได้",all:"สมาชิกทั้งหมด",recent:"สมัครใน 7 วันที่ผ่านมา",mentor:"สนใจเป็นพี่เลี้ยง",empty:"ยังไม่มีโปรไฟล์สมาชิก",name:"ชื่อที่ใช้แสดง",level:"ระดับ",track:"เป้าหมาย",date:"วันที่สมัคร",interest:"สนใจเป็นพี่เลี้ยง",work:"พื้นที่พี่เลี้ยง",notify:"การแจ้งเตือนและประกาศ",prev:"ก่อนหน้า",next:"ถัดไป"}
};
const rtaAdminView=lang=>{
 const t=RTA_ADMIN_TEXT[lang],e=sampleEsc;
 return '<section class="accountPage admin-page stack"><h1>'+e(t.title)+'</h1><div class="account-panel stack" id="rta-admin-panel" aria-busy="true"><p role="status">'+e(t.loading)+'</p></div></section>';
};
async function rtaAdminBind(root,lang){
 const panel=root.querySelector('#rta-admin-panel'), t=RTA_ADMIN_TEXT[lang], e=sampleEsc, labels=RTA_ACCOUNT_TEXT[lang];
 if(!panel)return;
 const lv=Object.fromEntries(labels.levels),tracks=Object.fromEntries(labels.tracks);
 const date=s=>{try{return new Intl.DateTimeFormat(lang==="th"?"th-TH":"ko-KR",{dateStyle:"medium",timeZone:"Asia/Bangkok"}).format(new Date(s))}catch{return ""}};
 const load=async(page=1)=>{
  panel.setAttribute('aria-busy','true');
  try{
   const r=await hubRtaFetch('/api/admin?page='+page,{credentials:'same-origin',cache:'no-store'});
   if(!panel.isConnected)return;
   if(r.status===401||r.status===403){
    panel.innerHTML='<p>'+e(r.status===401?t.signin:t.deny)+'</p><div class="actions"><a class="btn" href="#account">'+e(r.status===401?t.sign:t.out)+'</a></div>';return;
   }
   if(!r.ok)throw Error();
   const data=await r.json(), count=data.counts;
   const stat=(value,label)=>'<div><strong>'+e(value)+'</strong><span>'+e(label)+'</span></div>';
   panel.innerHTML='<p class="tag">'+e(t.role)+'</p><p>'+e(t.note+(data.ownerExcluded===true?(lang==='th'?' สถิติไม่รวมบัญชีผู้ดูแลเอง แต่โปรไฟล์ยังอยู่ในรายชื่อ':lang==='en'?' Owner account excluded from statistics; its profile remains in the roster.':' 통계에서 운영자 본인 계정은 제외하며 회원 목록에는 유지합니다.') :''))+'</p><div class="admin-stats">'+stat(count.total,t.all)+stat(count.recent,t.recent)+stat(count.mentorInterest,t.mentor)+'</div>'+
   '<div class="actions"><a class="btn" href="#mentor">'+e(t.work)+'</a><a class="btn secondary" href="#notifications">'+e(t.notify)+'</a></div>'+
   rtaAdminMailLink(lang)+
   '<section id="rta-admin-usage" class="stack admin-usage" aria-labelledby="admin-usage-title"></section>'+
   (data.members.length?'<ul class="admin-members">'+data.members.map(m=>'<li><strong>'+e(m.displayName+(m.ownerRecord===true?(lang==='th'?' (ไม่รวมในสถิติ)':lang==='en'?' (excluded from statistics)':' (통계 제외)'):''))+'</strong><span>'+e(lv[m.level]||m.level)+'</span><span>'+e(m.tracks.map(x=>tracks[x]||x).join(' · '))+'</span><span>'+e(date(m.createdAt))+(m.mentorInterest?' · '+e(t.interest):'')+'</span><span class="small admin-member-progress">'+e((RTA_STATS_COPY[lang]||RTA_STATS_COPY.ko).memberRow(m.learning.assigned,m.learning.done,m.learning.courses))+'</span></li>').join('')+'</ul>':'<p>'+e(t.empty)+'</p>')+
   '<div class="actions">'+(data.page>1?'<button class="btn secondary" data-admin-page="'+(data.page-1)+'">'+e(t.prev)+'</button>':'')+(data.page*data.pageSize<(data.rosterTotal??count.total)?'<button class="btn secondary" data-admin-page="'+(data.page+1)+'">'+e(t.next)+'</button>':'')+'</div>';
   rtaAdminUsage(panel.querySelector('#rta-admin-usage'),lang);
   panel.querySelectorAll('[data-admin-page]').forEach(b=>b.addEventListener('click',()=>load(Number(b.dataset.adminPage))));
  }catch{
   if(panel.isConnected){panel.innerHTML='<p role="status">'+e(t.fail)+'</p><button class="btn secondary" id="admin-retry">'+e(t.retry)+'</button>';panel.querySelector('button').onclick=()=>load(page);}
  }finally{panel.removeAttribute('aria-busy')}
 };
 await load();
}

function rtaAdminMailLink(lang){
 const mode=lang==='th', filter='in:inbox {subject:RTA "Reformed Theological Academy" "rta-learning-pilot" "개혁주의 온라인 신학 아카데미" "สถาบันศาสนศาสตร์รีฟอร์มออนไลน์"}';
 const href='https://mail.google.com/mail/u/thaigodpleasing@gmail.com/#search/'+encodeURIComponent(filter);
 return '<section class="rta-admin-mail"><h2>'+(mode?'อีเมลเกี่ยวกับ RTA':'RTA 문의 메일')+'</h2><p class="muted">'+(mode?'ค้นหาใน Gmail ของผู้ดูแล เว็บไซต์ไม่อ่านหรือเก็บอีเมล':'운영자 Gmail에서 사이트 관련 검색을 엽니다. 이 사이트에서 받은편지함을 읽거나 저장하지 않습니다.')+'</p><a href="'+href+'" target="_blank" rel="noopener noreferrer">'+(mode?'ค้นหาอีเมล RTA ใน Gmail':'Gmail에서 RTA 관련 메일 검색')+'</a></section>';
}


const RTA_STATS_COPY={
 ko:{title:"사이트 이용 통계",ranges:"집계 기간",days:n=>"최근 "+n+"일",loading:"통계를 불러오는 중입니다.",fail:"통계를 불러오지 못했습니다.",retry:"다시 불러오기",browser:"오늘 방문 브라우저(추정)",views:"기간 내 공개 화면 열람",lessons:"기간 내 강의 화면 열람",signups:"기간 내 신규 회원",date:"날짜",visitors:"방문 브라우저",viewCol:"화면 열람",lessonCol:"강의 열람",signupCol:"신규 회원",trend:"일별 이용 추이",since:d=>"방문 집계 시작일: "+d,none:"아직 공개 화면 방문이 집계되지 않았습니다.",note:"태국 시간 기준입니다. 같은 브라우저는 하루 한 번으로 추정합니다. 강의 열람은 화면을 연 횟수이며 실제 재생·완료 수가 아닙니다. 외부 분석 도구나 방문자 식별정보는 사용하지 않습니다.",matching:"멘토링 연결 현황",pending:"수락 대기 과정",accepted:"수락된 과정",revoked:"연결 해제 과정",pairs:"활성 멘토–학습자 조합",member:"전체 회원 수강 현황",total:"전체 회원",noCourse:"수락한 과정 없음",unstarted:"수강 전",studying:"수강 중",finished:"수락한 과정 모두 완료",lessonTotals:"완료 단원 / 배정 단원",progressNote:"수락된 멘토 과정을 기준으로 집계합니다. 입문·맛보기 진도는 각 브라우저에만 저장되므로 이 통계에 포함되지 않습니다.",memberRow:(a,d,n)=>a?n+"개 과정 · "+d+" / "+a+"개 단원 완료":"수락한 멘토 과정 없음"},
 th:{title:"สถิติการใช้งานเว็บไซต์",ranges:"ช่วงเวลา",days:n=>n+" วันล่าสุด",loading:"กำลังโหลดสถิติ",fail:"โหลดสถิติไม่สำเร็จ",retry:"ลองใหม่",browser:"เบราว์เซอร์ที่เข้าชมวันนี้ (โดยประมาณ)",views:"การเปิดหน้าสาธารณะ",lessons:"การเปิดหน้าบทเรียน",signups:"สมาชิกใหม่ในช่วงนี้",date:"วันที่",visitors:"เบราว์เซอร์ผู้เข้าชม",viewCol:"การเปิดหน้า",lessonCol:"การเปิดบทเรียน",signupCol:"สมาชิกใหม่",trend:"การใช้งานรายวัน",since:d=>"เริ่มนับการเข้าชมตั้งแต่ "+d,none:"ยังไม่มีข้อมูลการเข้าชมหน้าสาธารณะ",note:"ใช้เวลาไทย นับหนึ่งครั้งต่อเบราว์เซอร์ต่อวันโดยประมาณ การเปิดบทเรียนไม่ใช่ยอดดูวิดีโอหรือเรียนจบ ไม่ใช้เครื่องมือวิเคราะห์ภายนอกหรือข้อมูลระบุตัวผู้เข้าชม",matching:"สถานะการเรียนกับพี่เลี้ยง",pending:"แผนรอการตอบรับ",accepted:"แผนที่ตอบรับแล้ว",revoked:"แผนที่ยกเลิก",pairs:"คู่พี่เลี้ยงและผู้เรียนที่ใช้งานอยู่",member:"ความคืบหน้าของสมาชิกทั้งหมด",total:"สมาชิกทั้งหมด",noCourse:"ยังไม่ได้ตอบรับแผน",unstarted:"ยังไม่เริ่มเรียน",studying:"กำลังเรียน",finished:"จบแผนที่ตอบรับทั้งหมด",lessonTotals:"บทที่เรียนจบ / บทที่ได้รับ",progressNote:"นับเฉพาะแผนพี่เลี้ยงที่ตอบรับแล้ว ไม่รวมความคืบหน้าบทเรียนเบื้องต้นและบทตัวอย่างที่เก็บในเบราว์เซอร์",memberRow:(a,d,n)=>a?n+" แผน · เรียนจบ "+d+" / "+a+" บท":"ยังไม่ได้ตอบรับแผนพี่เลี้ยง"}
};
function rtaAdminUsage(root,lang){
 if(!root)return;
 const t=RTA_STATS_COPY[lang]||RTA_STATS_COPY.ko,e=sampleEsc,num=n=>new Intl.NumberFormat(lang).format(Number(n)||0);
 let days=7, revision=0;
 const cards=rows=>'<div class="admin-stats admin-usage-cards">'+rows.map(([k,v])=>'<div><strong>'+e(v)+'</strong><span>'+e(k)+'</span></div>').join('')+'</div>';
 const date=s=>new Intl.DateTimeFormat(lang,{month:"short",day:"numeric",timeZone:"Asia/Bangkok"}).format(new Date(s+"T12:00:00Z"));
 root.innerHTML='<div class="admin-usage-head"><h2 id="admin-usage-title">'+e(t.title)+'</h2><div class="actions" role="group" aria-label="'+e(t.ranges)+'">'+[7,30].map(n=>'<button class="btn secondary" type="button" data-usage-days="'+n+'" aria-pressed="'+String(n===days)+'">'+e(t.days(n))+'</button>').join('')+'</div></div><div data-usage-content class="stack"></div>';
 const content=root.querySelector("[data-usage-content]");
 const load=async()=>{
  const token=++revision;
  root.querySelectorAll("[data-usage-days]").forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.usageDays)===days)));
  content.setAttribute("aria-busy","true");
  content.innerHTML='<p role="status">'+e(t.loading)+'</p>';
  try{
   const response=await hubRtaFetch("/api/admin/stats?days="+days,{credentials:"same-origin",cache:"no-store"});
   if(!response.ok)throw Error("stats");
   const data=await response.json();if(!root.isConnected||token!==revision)return;
   const all=data.daily,today=all.at(-1),total=key=>all.reduce((sum,d)=>sum+d[key],0),m=data.matching,p=data.progress;
   content.innerHTML=cards([[t.browser,num(today.browsers)],[t.views,num(total("views"))],[t.lessons,num(total("lessonViews"))],[t.signups,num(total("signups"))]])+
    '<p class="small muted">'+e((data.since?t.since(data.since):t.none)+" "+t.note+(data.ownerExcluded===true?(lang==="th"?" ไม่รวมบัญชีผู้ดูแลเองและการใช้งานใหม่จากเบราว์เซอร์ที่ตรวจพบว่าเป็นของผู้ดูแล สถิติการเข้าชมแบบไม่ระบุตัวตนก่อนหน้านี้ไม่สามารถแยกออกได้":lang==="en"?" The owner account and new activity from verified owner browsers are excluded. Historical anonymous visit totals cannot be adjusted by account.":" 운영자 본인 계정과 확인된 운영자 브라우저의 새 이용은 제외합니다. 이전 익명 방문 집계는 본인 이용을 구분할 수 없어 변경하지 않습니다."):""))+'</p>'+
    '<details open><summary>'+e(t.trend)+'</summary><div class="usage-table-wrap"><table class="usage-table"><thead><tr>'+[t.date,t.visitors,t.viewCol,t.lessonCol,t.signupCol].map(x=>'<th scope="col">'+e(x)+'</th>').join('')+'</tr></thead><tbody>'+all.slice().reverse().map(d=>{
     const n=k=>data.since&&d.day>=data.since?num(d[k]):"—";
     return '<tr><th scope="row">'+e(date(d.day))+'</th>'+[n("browsers"),n("views"),n("lessonViews"),num(d.signups)].map(v=>'<td>'+e(v)+'</td>').join('')+'</tr>';
    }).join('')+'</tbody></table></div></details>'+
    '<h3>'+e(t.matching)+'</h3>'+cards([[t.pairs,num(m.pairs)],[t.pending,num(m.pending)],[t.accepted,num(m.accepted)],[t.revoked,num(m.revoked)]])+
    '<h3>'+e(t.member)+'</h3>'+cards([[t.total,num(p.total)],[t.noCourse,num(p.noCourse)],[t.unstarted,num(p.unstarted)],[t.studying,num(p.studying)],[t.finished,num(p.finished)],[t.lessonTotals,num(p.done)+" / "+num(p.assigned)]])+
    '<p class="small muted">'+e(t.progressNote)+'</p>';
  }catch{if(root.isConnected&&token===revision){content.innerHTML='<p role="status">'+e(t.fail)+'</p><button class="btn secondary" type="button">'+e(t.retry)+'</button>';content.querySelector("button").onclick=load;}}
  finally{if(token===revision)content.removeAttribute("aria-busy");}
 };
 root.querySelectorAll("[data-usage-days]").forEach(b=>b.onclick=()=>{days=Number(b.dataset.usageDays);void load();});
 void load();
}

const RTA_MENTOR=Object.freeze({
 ko:{
  title:'멘토링',lead:'먼저 멘토와 직접 연락해 주세요. 사이트가 멘토를 배정하지 않습니다. 멘토가 보낸 과정은 알림으로 확인한 뒤 수락할 수 있습니다.',role:'총괄 멘토',loading:'멘토링을 불러오는 중입니다.',enter:'로그인·회원가입',guest:'멘토링은 로그인한 회원만 이용할 수 있습니다. 공개 강의는 로그인 없이 계속 보실 수 있습니다.',retry:'다시 시도',err:'요청을 처리하지 못했습니다. 다시 시도해 주세요.',orderError:'지정된 순서에 따라 앞 강의를 먼저 완료해 주세요.',done:'저장했습니다.',invalid:'입력 항목을 확인해 주세요.',empty:'아직 받은 추천 과정이 없습니다.',ownEmpty:'아직 만든 추천 과정이 없습니다.',noLearners:'배정할 수 있는 중급·상급 회원이 아직 없습니다.',new:'추천 과정 만들기',recipient:'학습자',titleField:'과정 이름',ordered:'정한 순서대로 학습',add:'강의 추가',publish:'추천 과정 전달',lesson:'강의',lessonChoice:'수업·영상 선택',lessonTitle:'표시 제목 (선택)',task:'과제 안내 (선택)',up:'위로 이동',down:'아래로 이동',remove:'강의 제거',pending:'수락 대기',accepted:'진행 중',revoked:'공유 중단',accept:'수락하고 진도·과제 공유',revoke:'공유 중단',revokeConfirm:'공유를 중단하면 멘토는 더 이상 이 과정의 진도와 과제를 볼 수 없습니다. 중단할까요?',consent:'수락하면 이 과정에서 완료로 표시한 강의와 직접 제출한 과제만 멘토에게 공개됩니다. 언제든 공유를 중단할 수 있습니다.',agenda:'강의와 과제',preview:'수업 보기',complete:'이 강의 완료',marked:'완료',waiting:'앞 강의 완료 후 진행할 수 있습니다.',progress:'완료한 강의',turnin:'과제 제출',text:'느낀 점·설교 메모',sermon:'설교 영상',reflection:'느낀 점',url:'영상 링크 (https://)',kind:'과제 유형',extra:'추가 설교 영상 제출',extraInfo:'실제 예배 설교나 추가 영상을 멘토와 공유할 수 있습니다. 촬영·공유 권한이 있는 영상만 사용하세요.',feedback:'멘토 피드백',feedbackSave:'피드백 저장',noSub:'제출된 과제가 없습니다.',noFeedback:'아직 피드백이 없습니다.',submitted:'제출한 과제',go:'제출 영상 열기',mentor:'담당 멘토',created:'추천 과정 전달 완료',start:'공개 강의 둘러보기',status:'상태',intro:'입문',intermediate:'중급',advanced:'상급',trainee:'학습자',requiredMember:'RTA 회원 프로필을 먼저 만들어 주세요.',acceptInfo:'수락 전에도 추천 강의 목록을 살펴볼 수 있습니다.',revokedInfo:'이 과정의 진도·과제 공유를 중단했습니다.',viewTitle:'수락 여부·진도·과제',notes:'추천 과정은 비공개입니다. 공식 성적이나 수료증을 발급하지 않습니다.',search:'회원 이름 검색',pick:'학습자 선택',taskExample:'예: 느낀 점을 한 문단으로 작성',sermonSafety:'비밀번호나 개인정보가 담긴 링크는 넣지 마세요.',
 },
 th:{
  title:'การเรียนกับพี่เลี้ยง',lead:'ติดต่อพี่เลี้ยงโดยตรงก่อน เว็บไซต์ไม่ได้จับคู่พี่เลี้ยง เมื่อพี่เลี้ยงส่งแผน คุณจะได้รับการแจ้งเตือนและเลือกตอบรับได้',role:'หัวหน้าพี่เลี้ยง',loading:'กำลังเปิดการเรียนกับพี่เลี้ยง',enter:'เข้าสู่ระบบ / สมัคร',guest:'ใช้ระบบพี่เลี้ยงได้เมื่อเข้าสู่ระบบ บทเรียนสาธารณะยังดูได้โดยไม่ต้องเข้าสู่ระบบ',retry:'ลองอีกครั้ง',err:'ดำเนินการไม่สำเร็จ กรุณาลองอีกครั้ง',orderError:'เรียนบทก่อนหน้าให้เสร็จตามลำดับก่อน',done:'บันทึกแล้ว',invalid:'กรุณาตรวจสอบข้อมูล',empty:'ยังไม่มีแผนที่พี่เลี้ยงแนะนำ',ownEmpty:'ยังไม่ได้สร้างแผนแนะนำ',noLearners:'ยังไม่มีสมาชิกระดับกลางหรือสูงให้เลือก',new:'สร้างแผนที่แนะนำ',recipient:'ผู้เรียน',titleField:'ชื่อแผน',ordered:'เรียนตามลำดับที่กำหนด',add:'เพิ่มบทเรียน',publish:'ส่งแผนแนะนำ',lesson:'บทเรียน',lessonChoice:'เลือกบทเรียนหรือวิดีโอ',lessonTitle:'ชื่อที่แสดง (ไม่บังคับ)',task:'คำแนะนำงาน (ไม่บังคับ)',up:'เลื่อนขึ้น',down:'เลื่อนลง',remove:'นำบทเรียนออก',pending:'รอการตอบรับ',accepted:'กำลังเรียน',revoked:'หยุดแชร์แล้ว',accept:'ตอบรับและแชร์ความคืบหน้ากับงาน',revoke:'หยุดแชร์',revokeConfirm:'เมื่อหยุดแชร์ พี่เลี้ยงจะไม่เห็นความคืบหน้าและงานในแผนนี้อีก ต้องการดำเนินการไหม?',consent:'เมื่อตอบรับ พี่เลี้ยงจะเห็นเฉพาะบทที่คุณทำเครื่องหมายว่าเรียนจบและงานที่ส่งเองในแผนนี้ หยุดแชร์ได้ทุกเมื่อ',agenda:'บทเรียนและงาน',preview:'เปิดบทเรียน',complete:'ทำเครื่องหมายว่าเรียนจบ',marked:'เสร็จแล้ว',waiting:'เรียนบทก่อนหน้าให้เสร็จก่อน',progress:'บทเรียนที่เสร็จแล้ว',turnin:'ส่งงาน',text:'ข้อคิดหรือบันทึกคำเทศนา',sermon:'วิดีโอคำเทศนา',reflection:'ข้อคิด',url:'ลิงก์วิดีโอ (https://)',kind:'ประเภทงาน',extra:'ส่งวิดีโอคำเทศนาเพิ่มเติม',extraInfo:'แชร์วิดีโอการเทศนาในนมัสการหรือวิดีโอเพิ่มเติมกับพี่เลี้ยงได้ โปรดใช้เฉพาะวิดีโอที่ได้รับอนุญาตให้บันทึกและแชร์',feedback:'ข้อเสนอแนะของพี่เลี้ยง',feedbackSave:'บันทึกข้อเสนอแนะ',noSub:'ยังไม่มีงานที่ส่ง',noFeedback:'ยังไม่มีข้อเสนอแนะ',submitted:'งานที่ส่ง',go:'เปิดวิดีโอที่ส่ง',mentor:'พี่เลี้ยง',created:'ส่งแผนแนะนำแล้ว',start:'ดูบทเรียนสาธารณะ',status:'สถานะ',intro:'เบื้องต้น',intermediate:'กลาง',advanced:'สูง',trainee:'ผู้เรียน',requiredMember:'กรุณาสร้างโปรไฟล์สมาชิก RTA ก่อน',acceptInfo:'ดูรายการบทเรียนที่แนะนำได้ก่อนตอบรับ',revokedInfo:'หยุดแชร์ความคืบหน้าและงานในแผนนี้แล้ว',viewTitle:'การตอบรับ ความคืบหน้า และงาน',notes:'แผนนี้เป็นส่วนตัว ไม่มีผลการเรียนหรือใบรับรองอย่างเป็นทางการ',search:'ค้นหาชื่อสมาชิก',pick:'เลือกผู้เรียน',taskExample:'เช่น เขียนข้อคิดหนึ่งย่อหน้า',sermonSafety:'อย่าใส่ลิงก์ที่มีรหัสผ่านหรือข้อมูลส่วนบุคคล',
 }
});
const RTA_MENTOR_SETUP={"ko":{"sender":"학습자에게 표시될 멘토 이름","setName":"내 프로필에서 이름 설정","searchFail":"학습자 목록을 불러오지 못했습니다. 다시 검색해 주세요.","sample":"2강 테스트 과정 불러오기","sampleTitle":"멘토링 테스트 · 성경 읽기 2강","sampleTask":"이번 수업에서 배운 점을 한 문단으로 써 주세요.","draftHint":"이 과정은 보내기 전까지 학습자에게 보이지 않습니다.","preview":"보내기 전 확인","confirmed":"추천 과정 전달","change":"다시 편집","orderOn":"정해진 순서","orderOff":"자유 순서","searching":"학습자를 찾는 중입니다.","refresh":"학습자 목록 새로고침","pendingNote":"회원 프로필을 저장한 학습자가 표시됩니다. 입문은 목록에는 보이지만 배정할 수 없습니다. 본인 계정은 제외됩니다. 이미 연락이 된 학습자에게만 추천 과정을 보내 주세요.","introReason":"배정 불가: 학습자가 내 계정에서 중급 이상으로 변경·저장해야 합니다.","allIneligible":"입문 회원만 검색됐습니다. 학습자가 중급 이상으로 저장한 후 이 목록을 새로고침하세요.","empty":"조건에 맞는 학습자가 없습니다.","success":"과정을 보냈습니다. 학습자의 멘토 작업실에서 확인할 수 있습니다."},"th":{"sender":"ชื่อพี่เลี้ยงที่ผู้เรียนจะเห็น","setName":"ตั้งชื่อในโปรไฟล์ของฉัน","searchFail":"โหลดรายชื่อผู้เรียนไม่ได้ กรุณาค้นหาอีกครั้ง","sample":"ใช้แผนทดสอบ 2 บท","sampleTitle":"แผนทดสอบ · การอ่านพระคัมภีร์ 2 บท","sampleTask":"เขียนสิ่งที่ได้เรียนรู้หนึ่งย่อหน้า","draftHint":"ผู้เรียนจะยังไม่เห็นแผนจนกว่าจะส่ง","preview":"ตรวจสอบก่อนส่ง","confirmed":"ส่งแผนแนะนำ","change":"กลับไปแก้ไข","orderOn":"เรียนตามลำดับ","orderOff":"เลือกเรียนได้ตามสะดวก","searching":"กำลังค้นหาผู้เรียน","refresh":"โหลดรายชื่อผู้เรียนใหม่","pendingNote":"แสดงผู้เรียนที่บันทึกโปรไฟล์แล้ว ผู้เรียนระดับเบื้องต้นยังรับแผนไม่ได้ ไม่รวมบัญชีของคุณ โปรดส่งแผนให้เฉพาะผู้เรียนที่ได้ติดต่อกันแล้ว","introReason":"ยังส่งแผนไม่ได้: ผู้เรียนต้องบันทึกระดับกลางขึ้นไปในบัญชีของฉัน","allIneligible":"พบเฉพาะผู้เรียนระดับเบื้องต้น กรุณาค้นหาใหม่หลังผู้เรียนบันทึกระดับกลางขึ้นไป","empty":"ไม่พบผู้เรียนที่ตรงกับคำค้น","success":"ส่งแผนแล้ว ผู้เรียนดูได้ในพื้นที่พี่เลี้ยง"}};
const RTA_DRAFT_COPY={"ko":{"save":"임시저장","send":"보내기","saved":"임시저장했습니다. 학습자에게 보내지 않았습니다.","list":"임시저장한 과정","blank":"제목 없는 과정","empty":"임시저장한 과정이 없습니다.","open":"이어 편집","remove":"임시저장 삭제","confirmRemove":"이 임시저장만 삭제할까요?","removed":"임시저장을 삭제했습니다.","newDraft":"새 과정","selected":"편집 중인 임시저장","leave":"현재 저장하지 않은 변경사항이 사라질 수 있습니다. 계속할까요?","failed":"임시저장 목록을 불러오지 못했습니다.","limit":"임시저장은 최대 30개입니다. 기존 임시저장을 삭제하거나 이어 편집해 주세요.","missing":"이 임시저장이 삭제됐거나 이미 전송됐습니다. 목록을 새로고침해 주세요.","private":"임시저장한 내용은 멘토만 볼 수 있습니다."},"th":{"save":"บันทึกแบบร่าง","send":"ส่ง","saved":"บันทึกแบบร่างแล้ว ยังไม่ได้ส่งให้ผู้เรียน","list":"แผนที่บันทึกไว้","blank":"แผนไม่มีชื่อ","empty":"ยังไม่มีแบบร่าง","open":"แก้ไขต่อ","remove":"ลบแบบร่าง","confirmRemove":"ลบเฉพาะแบบร่างนี้หรือไม่?","removed":"ลบแบบร่างแล้ว","newDraft":"สร้างแผนใหม่","selected":"กำลังแก้ไขแบบร่าง","leave":"การเปลี่ยนแปลงที่ยังไม่บันทึกอาจหายไป ต้องการดำเนินการต่อไหม?","failed":"เปิดรายการแบบร่างไม่สำเร็จ","limit":"เก็บแบบร่างได้ 30 รายการ กรุณาลบหรือแก้ไขแบบร่างเดิม","missing":"แบบร่างนี้ถูกลบหรือส่งแล้ว กรุณาโหลดรายการใหม่","private":"เฉพาะพี่เลี้ยงเห็นแบบร่างที่บันทึกไว้"}};
const rtaMentorView=lang=>{
 const t=RTA_MENTOR[lang==='th'?'th':'ko'],e=sampleEsc;
 return '<section class="rta-mentor stack" aria-labelledby="rta-mentor-title"><p class="tag">RTA</p><h1 id="rta-mentor-title">'+e(t.title)+'</h1><p class="rta-mentor-lead">'+e(t.lead)+'</p><div class="rta-mentor-live" role="status" aria-live="polite"></div><div class="rta-mentor-content stack" aria-busy="true"><p>'+e(t.loading)+'</p></div><p class="small muted">'+e(t.notes)+'</p></section>';
};
const rtaMentorPaths=th=>{
 const names=th?['ภาพรวมพันธสัญญาเดิม','การอ่านในบริบท','การทรงเรียกอับราม','พระคุณที่ให้ชีวิตใหม่']:['구약의 큰 이야기','문맥과 본문 읽기','아브람의 부르심','은혜로 얻는 새 생명'];
 const a=names.map((n,i)=>['#lesson-'+(i+1),(th?'บทเบื้องต้น ':'입문 ')+(i+1)+' · '+n]);
 a.push(['#lesson-s1-01-1',th?'บทตัวอย่าง · หลักความเชื่อ':'맛보기 · 신앙고백'],['#lesson-s1-02-1',th?'บทตัวอย่าง · ภาพรวมพันธสัญญาเดิม':'맛보기 · 구약개관'],['#practice',th?'สื่อประยุกต์ใช้ในงานรับใช้':'사역 적용 자료']);
 if(typeof CURRICULUM!=='undefined') CURRICULUM.forEach((s,si)=>(s[4]||[]).forEach((c,ci)=>a.push(['#videos-s'+(si+1)+'-0'+(ci+1),'S'+(si+1)+'-0'+(ci+1)+' · '+(c[th?1:0]||c[0])])));
 return a;
};
const rtaMentorRoute=href=>typeof href==='string'&&/^#(?:lesson-[1-4]|lesson-s1-0[12]-1|videos-s[1-6]-0[1-6]|practice)$/.test(href)?href:'';
const rtaMentorSafeURL=value=>{
 if(typeof value!=='string'||!/^https:\/\//i.test(value))return '';
 try { const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password?u.href:''; }catch{return '';}
};
function rtaMentorBind(root,lang){
 const th=lang==='th',t=RTA_MENTOR[th?'th':'ko'],e=sampleEsc,box=root.querySelector('.rta-mentor-content'),live=root.querySelector('.rta-mentor-live');
 if(!box||!live)return;
 const s=RTA_MENTOR_SETUP[th?'th':'ko'],w=RTA_DRAFT_COPY[th?'th':'ko'];
 const paths=rtaMentorPaths(th), routeNames=new Map(paths);
 let current=null,memberRows=[],draft=[],assignFields={recipient:'',title:'',ordered:false,query:''},chosen=null,recEpoch=0,recTimer,previewOpen=false,draftId="",savedDrafts=[],draftsFailed=false,savingDraft=false,sendingPlan=false,draftDirty=false;
 const nav=(href,label,main=false)=>'<a class="btn'+(main?'':' secondary')+'" href="'+e(href)+'">'+e(label)+'</a>';
 const announce=(msg,error=false)=>{if(!live.isConnected)return;live.textContent=msg;live.classList.toggle('is-error',error);};
 const opts=(list,v)=>list.map(([val,name])=>'<option value="'+e(val)+'"'+(val===v?' selected':'')+'>'+e(name)+'</option>').join('');
 const control=(label,action,id,lesson)=>'<button type="button" class="btn secondary" data-mentor-action="'+action+'" data-id="'+e(id)+'"'+(lesson==null?'':' data-lesson="'+e(lesson)+'"')+'>'+e(label)+'</button>';
 const result=async(method,url,payload)=>{
  const r=await hubRtaFetch(url,{method,credentials:'same-origin',cache:'no-store',...(payload?{headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)}:{})});
  let data={};try{data=await r.json()}catch{}
  return {r,data};
 };
 const recipientOptions=(list,selected)=>list.map(m=>'<option value="'+e(m.id)+'"'+(m.eligible&&m.id===selected?' selected':'')+(!m.eligible?' disabled':'')+'>'+e(m.displayName+' · '+(t[m.level]||m.level)+(!m.eligible?' · '+s.introReason:''))+'</option>').join('');
 const recipientStatus=list=>list.length?(list.some(m=>m.eligible)?'':s.allIneligible):s.empty;
 const draftRows=()=>draft.map((d,i)=>'<li class="rta-mentor-draft-row" data-draft-row><p class="tag">'+e(t.lesson)+' '+(i+1)+'</p><label>'+e(t.lessonChoice)+'<select name="href">'+opts(paths,d.href)+'</select></label><label>'+e(t.lessonTitle)+'<input name="lessonTitle" maxlength="100" value="'+e(d.title)+'"></label><label>'+e(t.task)+'<textarea rows="2" maxlength="320" name="task" placeholder="'+e(t.taskExample)+'">'+e(d.task)+'</textarea></label><div class="rta-mentor-row-tools"><button class="btn secondary" type="button" data-draft="up" data-i="'+i+'"'+(!i?' disabled':'')+'>'+e(t.up)+'</button><button class="btn secondary" type="button" data-draft="down" data-i="'+i+'"'+(i===draft.length-1?' disabled':'')+'>'+e(t.down)+'</button><button class="btn secondary" type="button" data-draft="remove" data-i="'+i+'"'+(draft.length===1?' disabled':'')+'>'+e(t.remove)+'</button></div></li>').join('');
 const blank=()=>({href:paths[0][0],title:'',task:''});
 const draftList=()=>'<section class="rta-mentor-draft-list stack"><h3>'+e(w.list)+'</h3><p class="small muted">'+e(w.private)+'</p>'+
  (draftsFailed?'<p role="status">'+e(w.failed)+'</p><button class="btn secondary" type="button" data-draft-refresh>'+e(t.retry)+'</button>':
   savedDrafts.length?'<ul>'+savedDrafts.map(d=>'<li><strong>'+e(d.title||w.blank)+'</strong>'+ (d.recipientName?' · '+e(d.recipientName):'')+
    '<div class="actions"><button type="button" class="btn secondary" data-draft-open="'+e(d.id)+'">'+e(w.open)+'</button><button type="button" class="btn secondary" data-draft-delete="'+e(d.id)+'">'+e(w.remove)+'</button></div></li>').join('')+'</ul>':'<p class="small muted">'+e(w.empty)+'</p>')+'</section>';
 const assignBlock=()=>{

  if(!draft.length)draft=[blank()];
  const list=chosen&&!memberRows.some(m=>m.id===chosen.id)?[chosen,...memberRows]:memberRows;
  return '<section class="rta-mentor-panel stack"><p class="tag">'+e(t.role)+'</p><h2>'+e(t.new)+'</h2>'+draftList()+(draftId?'<div class="actions"><p class="small">'+e(w.selected)+'</p><button type="button" class="btn secondary" data-draft-new>'+e(w.newDraft)+'</button></div>':'')+'<p class="small">'+e(s.sender)+' · <strong>'+e(current.senderName||'RTA')+'</strong> · <a href="#account">'+e(s.setName)+'</a></p><p class="small muted">'+e(s.pendingNote)+'</p><form class="rta-mentor-form stack" data-mentor-form="assign"><div class="rta-mentor-two"><label>'+e(t.search)+'<input name="memberQuery" type="search" maxlength="40" value="'+e(assignFields.query)+'"></label><label>'+e(t.recipient)+'<select required name="recipientId"><option value="">'+e(t.pick)+'</option>'+recipientOptions(list,assignFields.recipient)+'</select></label></div><div class="actions"><button type="button" class="btn secondary" data-mentor-rec-refresh>'+e(s.refresh)+'</button><span class="small muted" data-mentor-rec-state role="status">'+e(recipientStatus(list))+'</span></div><label>'+e(t.titleField)+'<input name="title" required maxlength="120" value="'+e(assignFields.title)+'"></label><label class="rta-mentor-check"><input type="checkbox" name="ordered"'+(assignFields.ordered?' checked':'')+'>'+e(t.ordered)+'</label><ol class="rta-mentor-drafts">'+draftRows()+'</ol><div class="rta-mentor-row-tools"><button class="btn secondary" type="button" data-draft="add"'+(draft.length>=12?' disabled':'')+'>'+e(t.add)+'</button><button type="button" class="btn secondary" data-template>'+e(s.sample)+'</button><button class="btn" type="submit">'+e(s.preview)+'</button><button class="btn secondary" type="button" data-draft-save>'+e(w.save)+'</button></div><p class="small muted">'+e(s.draftHint)+'</p><section class="rta-mentor-preview stack" data-mentor-preview hidden tabindex="-1"></section></form></section>';
 };
 const trackDraft=form=>{
  assignFields={recipient:form.elements.recipientId.value,title:form.elements.title.value,ordered:form.elements.ordered.checked,query:form.elements.memberQuery.value};
  draft=Array.from(form.querySelectorAll('[data-draft-row]'),row=>({href:row.querySelector('[name=href]').value,title:row.querySelector('[name=lessonTitle]').value,task:row.querySelector('[name=task]').value}));
 };
 const submissions=(a,mentor)=>{
  const subs=Array.isArray(a.submissions)?a.submissions:[];
  const form=(s)=>'<form class="rta-mentor-form stack" data-mentor-form="feedback" data-id="'+e(a.id)+'" data-submission="'+e(s.id)+'"><label>'+e(t.feedback)+'<textarea rows="3" name="feedback" maxlength="2400" required>'+e(s.feedback||'')+'</textarea></label><button type="submit" class="btn secondary">'+e(t.feedbackSave)+'</button></form>';
  return '<section class="rta-mentor-sublist stack"><h4>'+e(t.submitted)+'</h4>'+(!subs.length?'<p class="muted">'+e(t.noSub)+'</p>':subs.map(s=>{
   const url=rtaMentorSafeURL(s.link),label=s.lesson<0?t.extra:t.lesson+' '+(Number(s.lesson)+1);
   return '<article class="rta-mentor-submission stack"><h5>'+e(label+' · '+(s.kind==='sermon'?t.sermon:t.reflection))+'</h5>'+(s.text?'<p class="rta-mentor-pre">'+e(s.text)+'</p>':'')+(url?'<a href="'+e(url)+'" target="_blank" rel="noopener noreferrer">'+e(t.go)+'</a>':'')+
   (mentor?form(s):'<p class="rta-mentor-pre"><strong>'+e(t.feedback)+'</strong><br>'+e(s.feedback||t.noFeedback)+'</p>')+'</article>';
  }).join(''))+'</section>';
 };
 const submitForm=(a,i)=>'<details class="rta-mentor-submit"><summary>'+e(i<0?t.extra:t.turnin)+'</summary><form class="rta-mentor-form stack" data-mentor-form="submit" data-id="'+e(a.id)+'" data-lesson="'+i+'">'+(i<0?'<p>'+e(t.extraInfo)+'</p>':'<label>'+e(t.kind)+'<select name="kind">'+opts([['reflection',t.reflection],['sermon',t.sermon]],'reflection')+'</select></label>')+
 '<label>'+e(t.text)+'<textarea rows="3" name="text" maxlength="1600"></textarea></label><label>'+e(t.url)+'<input type="url" name="link" maxlength="1300"'+(i<0?' required':'')+'></label><p class="small muted">'+e(t.sermonSafety)+'</p><button type="submit" class="btn secondary">'+e(t.turnin)+'</button></form></details>';
 const assignment=(a,owner)=>{
  const mentor=a.viewerRole? a.viewerRole==='mentor':owner;
  const status=a.status==='accepted'?'accepted':a.status==='revoked'?'revoked':'pending';
  const lessons=Array.isArray(a.lessons)?a.lessons:[], progress=Array.isArray(a.progress)?a.progress:[];
  const list=status==='revoked'?'':'<h4>'+e(t.agenda)+'</h4><ol class="rta-mentor-lessons">'+lessons.map((l,i)=>{
   const href=rtaMentorRoute(l.href), locked=!mentor&&status==='accepted'&&a.ordered&&lessons.slice(0,i).some((_,j)=>!progress.includes(j)), canWrite=!mentor&&status==='accepted'&&!locked;
   return '<li class="stack"><h5>'+e(l.title)+'</h5>'+(l.task?'<p class="rta-mentor-pre">'+e(l.task)+'</p>':'')+(href&&!locked?nav(href,t.preview):'')+
   (status==='accepted'?(progress.includes(i)?'<p class="rta-mentor-done">'+e(t.marked)+'</p>':canWrite?control(t.complete,'mark',a.id,i):locked?'<p class="muted">'+e(t.waiting)+'</p>':''):'')+(canWrite&&l.task?submitForm(a,i):'')+'</li>';
  }).join('')+'</ol>';
  return '<article class="rta-mentor-panel rta-mentor-assignment stack"><div class="rta-mentor-heading"><h3>'+e(a.title)+'</h3><span class="rta-mentor-state rta-mentor-'+status+'">'+e(t[status])+'</span></div><p class="muted">'+e((mentor?t.recipient:t.mentor)+' · '+(mentor?(a.recipientName||t.trainee):(a.mentorName||t.role)))+'</p>'+
  (status==='pending'&&!mentor?'<div class="rta-mentor-consent"><p>'+e(t.consent)+'</p>'+control(t.accept,'accept',a.id)+'</div>':status==='revoked'?'<p>'+e(t.revokedInfo)+'</p>':'')+
  (status==='accepted'?'<div class="rta-mentor-progress"><span>'+e(t.progress)+' '+progress.length+'/'+lessons.length+'</span><progress aria-label="'+e(t.progress)+'" value="'+progress.length+'" max="'+Math.max(1,lessons.length)+'"></progress></div>':'')+list+
  (status==='accepted'?(!mentor?submitForm(a,-1):'')+submissions(a,mentor)+(!mentor?control(t.revoke,'revoke',a.id):''):'')+'</article>';
 };
 const draw=()=>{
  if(!box.isConnected||!current)return;
  const owner=Boolean(current.owner), as=Array.isArray(current.assignments)?current.assignments:[];
  box.removeAttribute('aria-busy');
  box.innerHTML=(owner?assignBlock():'')+'<section class="rta-mentor-assignments stack"><h2>'+e(t.viewTitle)+'</h2>'+(!as.length?'<p class="rta-mentor-panel">'+e(owner?t.ownEmpty:t.empty)+'</p>':as.map(a=>assignment(a,owner)).join(''))+'</section>';
 };
 const updateRecipients=async(query,form)=>{
  const token=++recEpoch,status=form?.querySelector('[data-mentor-rec-state]');
  if(status)status.textContent=s.searching;
  try{
   const {r,data}=await result('GET','/api/mentor?view=recipients&q='+encodeURIComponent(query.trim().slice(0,40)));
   if(!r.ok||!Array.isArray(data.recipients))throw Error("recipients");
   if(token!==recEpoch||!box.isConnected)return;
   memberRows=data.recipients;
   if(chosen){const updated=memberRows.find(m=>m.id===chosen.id);if(updated)chosen=updated.eligible?updated:null;}
   if(form?.isConnected){
    const list=chosen&&!memberRows.some(m=>m.id===chosen.id)?[chosen,...memberRows]:memberRows;
    form.elements.recipientId.innerHTML='<option value="">'+e(t.pick)+'</option>'+recipientOptions(list,chosen?.id||'');
    if(status)status.textContent=recipientStatus(list);
   }
  }catch{if(token===recEpoch&&status?.isConnected)status.textContent=s.searchFail;}
 };
 const loadSavedDrafts=async()=>{
  try{
   const {r,data}=await result('GET','/api/mentor?view=drafts');
   if(!r.ok||!Array.isArray(data.drafts))throw Error("drafts");
   savedDrafts=data.drafts;draftsFailed=false;
  }catch{draftsFailed=true;}
 };
 const fetchState=async()=>{
  if(!box.isConnected)return;
  box.setAttribute('aria-busy','true');
  try{
   const {r,data}=await result('GET','/api/mentor');
   if(r.status===401||data.signedIn===false){box.innerHTML='<p>'+e(t.guest)+'</p><div class="actions">'+nav('#account',t.enter,true)+nav('#curriculum',t.start)+'</div>';return;}
   if(r.status===403||data.member===false){box.innerHTML='<p>'+e(t.requiredMember)+'</p>'+nav('#account',t.enter,true);return;}
   if(!r.ok)throw Error('mentor');
   current=data;
   if(data.owner)await loadSavedDrafts();
   draw();
   if(data.owner)await updateRecipients(assignFields.query,box.querySelector('[data-mentor-form=assign]'));
  }catch{
   if(box.isConnected)box.innerHTML='<p>'+e(t.err)+'</p><button class="btn secondary" type="button" data-mentor-retry>'+e(t.retry)+'</button>';
  }finally{box.removeAttribute('aria-busy');}
 };
 const send=async(payload,focus)=>{
  if(payload.action==='assign'){if(savingDraft||sendingPlan)return;sendingPlan=true;}
  if(focus)focus.disabled=true;
  try{
   const {r,data}=await result('POST','/api/mentor',payload);
   if(!r.ok){const code=String(data.error||'');announce(code==='draft_missing'?w.missing:code==='recipient_level'?s.introReason:/order|sequence/i.test(code)?t.orderError:r.status===400?t.invalid:t.err,true);return;}
   if(payload.action==='assign'){resetEditor();}
   announce(payload.action==='assign'?s.success:t.done);
   await fetchState();
  }catch{announce(t.err,true);}
  finally{if(payload.action==='assign')sendingPlan=false;if(focus?.isConnected)focus.disabled=false;}
 };
 const closePreview=form=>{previewOpen=false;const p=form?.querySelector('[data-mentor-preview]');if(p){p.hidden=true;p.innerHTML='';}};
 box.addEventListener('input',ev=>{
  const form=ev.target.closest('[data-mentor-form=assign]');if(!form)return;
  if(ev.target.name==='recipientId')chosen=ev.target.value?(memberRows.find(m=>m.id===ev.target.value)||chosen):null;
  closePreview(form);trackDraft(form);
  if(ev.target.name!=='memberQuery')draftDirty=true;
  if(ev.target.name==='memberQuery'){
   clearTimeout(recTimer);recEpoch++;
   recTimer=setTimeout(()=>{if(form.isConnected)void updateRecipients(ev.target.value,form);},220);
  }
 });
 const planFromForm=form=>{
  trackDraft(form);
  return {action:'assign',...(draftId?{draftId}:{}),recipientId:assignFields.recipient,title:assignFields.title.trim(),ordered:assignFields.ordered,lessons:draft.map(d=>({title:d.title.trim()||routeNames.get(d.href)||'',href:d.href,task:d.task.trim()}))};
 };
 const resetEditor=()=>{
  draftId="";draftDirty=false;previewOpen=false;chosen=null;
  draft=[blank()];assignFields={recipient:'',title:'',ordered:false,query:''};
 };
 const openDraft=d=>{
  draftId=d.id;draftDirty=false;previewOpen=false;
  chosen=d.recipientName?{id:d.recipientId,displayName:d.recipientName,level:d.level,eligible:d.level==="intermediate"||d.level==="advanced"}:null;
  assignFields={recipient:chosen?.id||'',title:d.title,ordered:d.ordered,query:''};
  draft=d.lessons.map(l=>({href:l.href,title:l.title||'',task:l.task||''}));
  draw();box.querySelector('[name=title]')?.focus();
 };
 const saveDraft=async(form,button)=>{
  if(savingDraft||sendingPlan)return;
  trackDraft(form);
  savingDraft=true;button.disabled=true;
  try{
   const {r,data}=await result('POST','/api/mentor',{action:'saveDraft',draftId,recipientId:assignFields.recipient,title:assignFields.title.trim(),ordered:assignFields.ordered,lessons:draft.map(d=>({href:d.href,title:d.title.trim(),task:d.task.trim()}))});
   if(!r.ok){announce(data.error==='draft_limit'?w.limit:data.error==='draft_missing'?w.missing:r.status===400?t.invalid:t.err,true);return;}
   draftId=data.draftId;savedDrafts=data.drafts;draftsFailed=false;draftDirty=false;previewOpen=false;
   draw();box.querySelector('[data-draft-save]')?.focus();announce(w.saved);
  }catch{announce(t.err,true);}
  finally{savingDraft=false;if(button.isConnected)button.disabled=false;}
 };
 const validPlan=p=>p.recipientId&&(chosen||memberRows.find(m=>m.id===p.recipientId))?.eligible===true&&p.title&&p.lessons.length&&p.lessons.every(l=>rtaMentorRoute(l.href)&&l.title);

 box.addEventListener('click',ev=>{
  const btn=ev.target.closest('button');if(!btn)return;
  if(btn.hasAttribute('data-mentor-retry')){void fetchState();return;}
  if(btn.hasAttribute('data-draft-save')){void saveDraft(btn.closest('form'),btn);return;}
  if(btn.hasAttribute('data-draft-refresh')){(async()=>{await loadSavedDrafts();draw();})();return;}
  if(btn.hasAttribute('data-draft-open')){
   const d=savedDrafts.find(x=>x.id===btn.dataset.draftOpen);
   if(d&&(!draftDirty||window.confirm(w.leave)))openDraft(d);
   return;
  }
  if(btn.hasAttribute('data-draft-new')){
   if(!draftDirty||window.confirm(w.leave)){resetEditor();draw();box.querySelector('[name=title]')?.focus();}
   return;
  }
  if(btn.hasAttribute('data-draft-delete')){
   if(!window.confirm(w.confirmRemove))return;
   btn.disabled=true;
   (async()=>{try{
    const {r,data}=await result('POST','/api/mentor',{action:'deleteDraft',id:btn.dataset.draftDelete});
    if(!r.ok)throw Error("draft");
    if(draftId===btn.dataset.draftDelete)resetEditor();
    savedDrafts=data.drafts;draw();announce(w.removed);
   }catch{announce(t.err,true);if(btn.isConnected)btn.disabled=false;}})();
   return;
  }
  if(btn.hasAttribute('data-mentor-rec-refresh')){const f=btn.closest('form');void updateRecipients(f.elements.memberQuery.value,f);return;}
  if(btn.hasAttribute('data-template')){
   const f=btn.closest('form');trackDraft(f);closePreview(f);
   if(assignFields.title||draft.some(d=>d.title||d.task)||draft.length>1){
    if(!window.confirm(th?'แทนที่รายละเอียดแผนปัจจุบันด้วยแผนทดสอบไหม?':'작성 중인 과정 내용을 테스트 과정으로 바꿀까요?'))return;
   }
   assignFields.title=s.sampleTitle;assignFields.ordered=true;draftDirty=true;
   draft=[{href:'#lesson-1',title:'',task:s.sampleTask},{href:'#lesson-2',title:'',task:''}];draw();box.querySelector('[name=title]')?.focus();return;
  }
  if(btn.hasAttribute('data-mentor-preview-close')){const f=btn.closest('form');closePreview(f);f.querySelector('button[type=submit]')?.focus();return;}
  if(btn.hasAttribute('data-mentor-confirm')){
   if(!previewOpen)return;
   const p=planFromForm(btn.closest('form'));if(!validPlan(p)){announce(t.invalid,true);return;}
   void send(p,btn);return;
  }
  if(btn.dataset.draft){
   const form=btn.closest('form'),i=Number(btn.dataset.i),action=btn.dataset.draft;trackDraft(form);closePreview(form);draftDirty=true;
   if(action==='add'&&draft.length<12)draft.push(blank());
   else if(action==='remove'&&draft.length>1)draft.splice(i,1);
   else if(action==='up'&&i>0)[draft[i-1],draft[i]]=[draft[i],draft[i-1]];
   else if(action==='down'&&i<draft.length-1)[draft[i+1],draft[i]]=[draft[i],draft[i+1]];
   draw();box.querySelector('[data-draft="add"]')?.focus();return;
  }
  const {mentorAction:action,id,lesson}=btn.dataset;
  if(!action||!id)return;
  if(action==='revoke'&&!window.confirm(t.revokeConfirm))return;
  void send({action,id,...(lesson==null?{}:{lesson:Number(lesson)})},btn);
 });
 box.addEventListener('submit',ev=>{
  const form=ev.target.closest('form[data-mentor-form]');if(!form)return;
  ev.preventDefault();
  const f=new FormData(form),{mentorForm:action,id,submission,lesson}=form.dataset,btn=ev.submitter||form.querySelector('button[type=submit]');
  if(action==='assign'){
   const p=planFromForm(form);
   if(!validPlan(p)){announce(t.invalid,true);return;}
   const target=chosen||memberRows.find(m=>m.id===p.recipientId), preview=form.querySelector('[data-mentor-preview]');
   previewOpen=true;preview.hidden=false;
   preview.innerHTML='<h3>'+e(p.title)+'</h3><p>'+e(t.recipient)+' · '+e(target?.displayName||t.trainee)+'<br>'+e(p.ordered?s.orderOn:s.orderOff)+'</p><ol>'+p.lessons.map(l=>'<li><strong>'+e(l.title)+'</strong>'+(l.task?'<br>'+e(l.task):'')+'</li>').join('')+'</ol><div class="actions"><button type="button" class="btn" data-mentor-confirm>'+e(w.send)+'</button><button type="button" class="btn secondary" data-draft-save>'+e(w.save)+'</button><button type="button" class="btn secondary" data-mentor-preview-close>'+e(s.change)+'</button></div>';
   preview.focus();
  }else if(action==='feedback'){const feedback=String(f.get('feedback')||'').trim();if(!feedback){announce(t.invalid,true);return;}void send({action,id,submissionId:submission,feedback},btn);}
  else if(action==='submit'){
   const kind=Number(lesson)<0?'sermon':String(f.get('kind')||'reflection'),text=String(f.get('text')||'').trim(),raw=String(f.get('link')||'').trim(),link=rtaMentorSafeURL(raw);
   if((raw&&!link)||(kind==='sermon'&&!link)||(kind==='reflection'&&!text)){announce(t.invalid,true);return;}
   void send({action,id,lesson:Number(lesson),kind,text,link},btn);
  }
 });
 void fetchState();
}

const RTA_NOTICE_TEXT={
 ko:{bell:"알림",mentor:"멘토 작업실",admin:"관리자",title:"알림함",tag:"RTA · 사이트 알림",intro:"전체 공지, 멘토 연락, 계획된 다음 진도를 이곳에서 확인하세요.",ownerIntro:"신규 가입, 학습자 제출 및 멘토 연락도 여기에 표시됩니다.",empty:"새로 확인할 알림이 없습니다.",login:"로그인한 회원에게 사이트 알림이 표시됩니다.",signup:"RTA 회원 프로필을 만들면 사이트 알림을 볼 수 있습니다.",loading:"알림을 불러오는 중입니다.",fail:"알림을 불러오지 못했습니다.",retry:"다시 시도",readAll:"모두 읽음",read:"읽음",open:"열기",new:n=>"읽지 않은 알림 "+n+"개",announce:"전체 공지 작성",announceTitle:"공지 제목",announceBody:"공지 내용",publish:"전체 회원에게 공지",sent:"게시했습니다.",confirm:"전체 회원에게 이 공지를 게시할까요?",compose:"멘토 연락",select:"대화할 멘토링 과정",message:"연락 내용",send:"연락 보내기",messageSent:"연락을 보냈습니다.",account:"회원가입·로그인",classes:"강의 둘러보기"},
 th:{bell:"แจ้งเตือน",mentor:"พื้นที่พี่เลี้ยง",admin:"ผู้ดูแล",title:"การแจ้งเตือน",tag:"RTA · แจ้งเตือนในเว็บไซต์",intro:"ดูประกาศ ข้อความจากพี่เลี้ยง และบทเรียนถัดไปตามแผนได้ที่นี่",ownerIntro:"แสดงสมาชิกใหม่ งานที่ผู้เรียนส่ง และข้อความเกี่ยวกับการดูแลด้วย",empty:"ยังไม่มีรายการแจ้งเตือนใหม่",login:"เข้าสู่ระบบเพื่อดูการแจ้งเตือนในเว็บไซต์",signup:"สร้างโปรไฟล์สมาชิก RTA เพื่อดูการแจ้งเตือน",loading:"กำลังโหลดการแจ้งเตือน",fail:"ไม่สามารถโหลดการแจ้งเตือนได้",retry:"ลองใหม่",readAll:"ทำเครื่องหมายว่าอ่านทั้งหมด",read:"อ่านแล้ว",open:"เปิด",new:n=>"มีการแจ้งเตือนที่ยังไม่ได้อ่าน "+n+" รายการ",announce:"เขียนประกาศถึงสมาชิกทุกคน",announceTitle:"หัวข้อประกาศ",announceBody:"เนื้อหาประกาศ",publish:"เผยแพร่ถึงสมาชิกทุกคน",sent:"เผยแพร่แล้ว",confirm:"เผยแพร่ประกาศนี้ให้สมาชิกทุกคนหรือไม่?",compose:"ติดต่อพี่เลี้ยงหรือผู้เรียน",select:"เลือกแผนการเรียน",message:"ข้อความ",send:"ส่งข้อความ",messageSent:"ส่งข้อความแล้ว",account:"เข้าสู่ระบบ / สมัคร",classes:"ดูบทเรียน"}
};
const rtaNoticeBody=(item,lang)=>item[lang==="th"?"bodyTh":"bodyKo"]||item.body||"";
const rtaNoticeEmail=(item)=>/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(item.contact||"")?'<a class="notice-email" href="mailto:'+sampleEsc(item.contact)+'">'+sampleEsc(item.contact)+'</a>':'';
const rtaNotificationsView=lang=>{
 const t=RTA_NOTICE_TEXT[lang],e=sampleEsc;
 return '<section class="accountPage stack"><p class="tag">'+e(t.tag)+'</p><h1>'+e(t.title)+'</h1><p>'+e(t.intro)+'</p><div id="rta-notices" class="account-panel stack" aria-busy="true"><p role="status">'+e(t.loading)+'</p></div></section>';
};
async function rtaNotificationsBind(root,lang){
 const p=root.querySelector('#rta-notices'), t=RTA_NOTICE_TEXT[lang],e=sampleEsc;
 if(!p)return;
 let connections=[];
 const date=s=>{try{return new Intl.DateTimeFormat(lang==="th"?"th-TH":"ko-KR",{dateStyle:"medium",timeStyle:"short",timeZone:"Asia/Bangkok"}).format(new Date(s))}catch{return ""}};
 const hrefOf=s=>typeof s==="string"&&/^#(?:admin|mentor|notifications|practice|curriculum|lesson-(?:[1-4]|s1-0[12]-1)|videos(?:-s[1-6]-0[1-6])?)$/.test(s)?s:"#notifications";
 const accountNote=text=>'<p>'+e(text)+'</p><div class="actions"><a class="btn" href="#account">'+e(t.account)+'</a><a class="btn secondary" href="#curriculum">'+e(t.classes)+'</a></div>';
 const status=(m,bad)=>{const out=p.querySelector('#notice-status');if(out){out.textContent=m;out.classList.toggle('is-error',bad)}};
 const draw=(data,message="")=>{
  if(!p.isConnected)return;
  rtaNoticeHeaderData(data);
  if(!data.enabled&&!data.owner){p.innerHTML=accountNote(t.signup);return}
  const announce=data.owner?'<form class="account-form stack" id="notice-announce"><h2>'+e(t.announce)+'</h2><label class="account-field">'+e(t.announceTitle)+'<input name="title" maxlength="100" required></label><label class="account-field">'+e(t.announceBody)+'<textarea name="text" rows="3" maxlength="1600" required></textarea></label><div><button class="btn" type="submit">'+e(t.publish)+'</button></div></form>':'';
  const compose=connections.length?'<form class="account-form stack" id="notice-compose"><h2>'+e(t.compose)+'</h2><label class="account-field">'+e(t.select)+'<select name="assignmentId">'+connections.map(a=>'<option value="'+e(a.id)+'">'+e(a.title)+' · '+e(a.viewerRole==="mentor"?a.recipientName:a.mentorName)+'</option>').join('')+'</select></label><label class="account-field">'+e(t.message)+'<textarea name="text" rows="3" maxlength="1200" required></textarea></label><div><button class="btn" type="submit">'+e(t.send)+'</button></div></form>':'';
  const online=data.owner?'<p>'+e(t.ownerIntro)+'</p>':'';
  const list=data.items?.length?'<ul class="rta-notice-list">'+data.items.map(x=>'<li class="'+(x.read?'rta-notice-read':'rta-notice-new')+(x.kind==="welcome"?' rta-notice-welcome':'')+'">'+(x.kind==="welcome"?rtaWelcomeArt(true):'')+'<strong>'+e(lang==="th"?x.titleTh:x.titleKo)+'</strong><time datetime="'+e(x.createdAt)+'">'+e(date(x.createdAt))+'</time>'+(rtaNoticeBody(x,lang)?'<p>'+e(rtaNoticeBody(x,lang))+'</p>':'')+rtaNoticeEmail(x)+'<a data-notice="'+e(x.id)+'" href="'+hrefOf(x.href)+'">'+e(t.open)+'</a>'+(x.read?'<span class="small muted">'+e(t.read)+'</span>':'')+'</li>').join('')+'</ul>':'<p>'+e(t.empty)+'</p>';
  p.innerHTML=online+'<p class="account-status" id="notice-status" role="status">'+e(message)+'</p>'+(data.unread?'<div><button class="btn secondary" id="notice-read-all">'+e(t.readAll)+'</button></div>':'')+list+announce+compose;
  const post=async(data,done,button)=>{if(button)button.disabled=true;try{draw(await rtaJson('/api/notifications',data),done)}catch{status(t.fail,true)}finally{if(button)button.disabled=false}};
  p.querySelector('#notice-read-all')?.addEventListener('click',event=>post({action:"readAll"},"",event.currentTarget));
  p.querySelectorAll('[data-notice]').forEach(a=>a.addEventListener('click',async event=>{if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;event.preventDefault();try{const result=await rtaJson('/api/notifications',{action:"read",id:a.dataset.notice});if(a.hash==="#notifications")draw(result);else{rtaNoticeHeaderData(result);hubRtaNavigate(a.hash);}}catch{if(a.hash!=="#notifications")hubRtaNavigate(a.hash);else status(t.fail,true)}}));
  p.querySelector('#notice-announce')?.addEventListener('submit',event=>{event.preventDefault();if(!window.confirm(t.confirm))return;const f=new FormData(event.currentTarget);void post({action:"announce",title:f.get("title"),text:f.get("text")},t.sent,event.currentTarget.querySelector('button'));});
  p.querySelector('#notice-compose')?.addEventListener('submit',event=>{event.preventDefault();const f=new FormData(event.currentTarget);void post({action:"message",assignmentId:f.get("assignmentId"),text:f.get("text")},t.messageSent,event.currentTarget.querySelector('button'));});
 };
 const load=async()=>{
  try{
   const data=await rtaJson('/api/notifications');
   if(data.enabled||data.owner)connections=(await rtaJson('/api/mentor').catch(()=>({assignments:[]}))).assignments.filter(a=>a.status==="accepted");
   draw(data);
  }catch(error){
   if(!p.isConnected)return;
   p.innerHTML=error.status===401?accountNote(t.login):'<p role="status">'+e(t.fail)+'</p><button class="btn secondary" type="button">'+e(t.retry)+'</button>';
   p.querySelector('button')?.addEventListener('click',load);
  }finally{p.removeAttribute('aria-busy')}
 };
 await load();
}


let hubRtaRoot=null;
const hubRtaNavigate=hash=>{if(['#admin','#mentor','#notifications'].includes(hash)){window.dispatchEvent(new CustomEvent('hub-rta-route',{detail:hash.slice(1)}));return}if(/^#(?:account|practice|curriculum|lesson-[\w-]+|videos(?:-[\w-]+)?)$/.test(hash))location.assign(RTA_ORIGIN+'/'+hash)};
export async function mountRta(root,view='admin',lang='ko'){
 hubRtaRoot=root;root.replaceChildren();const content=document.createElement('div');root.append(content);
 const routes={admin:[rtaAdminView,rtaAdminBind],mentor:[rtaMentorView,rtaMentorBind],notifications:[rtaNotificationsView,rtaNotificationsBind]};
 const [draw,bind]=routes[view]||routes.admin;content.innerHTML=draw(lang);
 content.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]:not([data-notice])');if(!a)return;const h=a.getAttribute('href');if(h){e.preventDefault();hubRtaNavigate(h)}});
 await bind(content,lang);
}
