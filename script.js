const rights = [
 {id:"equality",category:"fundamental",icon:"⚖",tag:"Fundamental right",title:"Right to Equality",short:"Equal treatment before the law and protection against certain forms of discrimination.",body:"Articles 14–18 of the Constitution cover equality before the law, equal protection of laws, prohibition of discrimination on specified grounds, equality of opportunity in public employment, abolition of untouchability and abolition of titles. The right operates subject to the Constitution and applicable law.",note:"If you face discrimination or denial of a legal entitlement, document what happened and seek advice from an appropriate authority or legal services office.",links:[["NALSA – Free legal aid","https://nalsa.gov.in/"]]},
 {id:"freedom",category:"fundamental",icon:"🕊",tag:"Fundamental right",title:"Right to Freedom",short:"Protects important freedoms such as speech, peaceful assembly and movement, subject to lawful restrictions.",body:"Article 19 protects specified freedoms for citizens, including speech and expression, peaceful assembly, association, movement, residence and profession. Articles 20–22 provide additional protections in criminal law and personal liberty matters. These freedoms are subject to constitutional limits and laws.",note:"A restriction or police action can involve detailed legal rules. Seek qualified legal advice for an individual case.",links:[["India Code – Central laws","https://www.indiacode.nic.in/"]]},
 {id:"exploitation",category:"fundamental",icon:"⛓",tag:"Fundamental right",title:"Right Against Exploitation",short:"Prohibits human trafficking, forced labour and employment of children in hazardous work.",body:"Articles 23 and 24 prohibit trafficking in human beings, begar and other similar forms of forced labour. Article 24 prohibits employment of children below 14 years in factories, mines and other hazardous employment as described by the Constitution. Related labour and child-protection laws also apply.",note:"For immediate danger call 112. For a child in need of care and protection call 1098.",links:[["Child Helpline information","https://www.wcd.gov.in/"]]},
 {id:"religion",category:"fundamental",icon:"☼",tag:"Fundamental right",title:"Freedom of Religion",short:"Protects freedom of conscience and the right to practise, profess and propagate religion, subject to constitutional limits.",body:"Articles 25–28 protect freedom of conscience and religious practice, subject to public order, morality, health and other constitutional provisions. The Constitution also addresses religious denominations and religious instruction in specified educational institutions.",note:"The right is governed by constitutional limits and applicable laws; individual disputes may need legal advice.",links:[["Constitution resources","https://legislative.gov.in/constitution-of-india/"]]},
 {id:"culture",category:"fundamental",icon:"◈",tag:"Fundamental right",title:"Cultural & Educational Rights",short:"Protects the interests of cultural and linguistic groups and minority educational institutions.",body:"Articles 29 and 30 protect certain cultural and educational rights. They include the right of groups of citizens with a distinct language, script or culture to conserve it, and protections relating to the establishment and administration of educational institutions by religious and linguistic minorities.",note:"For education-related grievances, check the relevant education authority and seek legal guidance where needed.",links:[["Ministry of Education","https://www.education.gov.in/"]]},
 {id:"remedies",category:"fundamental",icon:"§",tag:"Fundamental right",title:"Right to Constitutional Remedies",short:"Allows people to approach the Supreme Court to enforce Fundamental Rights.",body:"Article 32 allows a person to move the Supreme Court for enforcement of Fundamental Rights. High Courts also have writ jurisdiction under Article 226. Courts may issue constitutional writs according to the law and facts of a case.",note:"Court procedure can be complex. Eligible persons may approach legal services authorities for free legal aid.",links:[["NALSA – Legal aid","https://nalsa.gov.in/"],["Supreme Court of India","https://www.sci.gov.in/"]]},
 {id:"workplace",category:"women",icon:"♙",tag:"Women's right",title:"Safe Workplace",short:"The law provides a framework to prevent and address sexual harassment at the workplace.",body:"The Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013 provides a complaint and inquiry framework. Workplaces covered by the Act are required to have an Internal Committee; a Local Committee is provided for certain cases and workplaces with fewer than ten workers.",note:"For support, consult the Local Committee or the appropriate authority. Women in distress can call 181 where operational.",links:[["SHe-Box portal","https://shebox.wcd.gov.in/"],["Women Helpline 181","https://www.wcd.gov.in/public/women/help"]]},
 {id:"domestic",category:"women",icon:"⌂",tag:"Women's right",title:"Protection from Domestic Violence",short:"The law provides civil protection and support measures for women facing domestic violence.",body:"The Protection of Women from Domestic Violence Act, 2005 provides remedies that may include protection orders, residence orders, monetary relief, custody orders and compensation, depending on the circumstances and court decision.",note:"If you are in immediate danger call 112. Women Helpline 181 can connect callers with support services where operational.",links:[["Ministry of Women & Child Development","https://www.wcd.gov.in/"]]},
 {id:"maternity",category:"women",icon:"♡",tag:"Women's right",title:"Maternity Benefits",short:"Eligible women employees may receive maternity-related benefits under applicable law.",body:"The Maternity Benefit Act, 1961, as amended, provides maternity benefits and related protections for eligible women in covered establishments. Eligibility, duration and conditions depend on the law and employment circumstances.",note:"Check the current law and your employment category before relying on a specific entitlement.",links:[["India Code","https://www.indiacode.nic.in/"]]},
 {id:"property",category:"women",icon:"⌂",tag:"Women's right",title:"Property & Inheritance",short:"Women have legal rights to own, acquire and inherit property under applicable laws.",body:"Property and inheritance rights depend on the applicable personal law, the type of property, family circumstances and relevant statutes. The Hindu Succession (Amendment) Act, 2005, for example, recognises daughters as coparceners by birth in Mitakshara joint family property, subject to legal interpretation.",note:"Inheritance disputes are fact-specific. Obtain advice from a lawyer or legal services authority.",links:[["India Code – legislation","https://www.indiacode.nic.in/"],["NALSA","https://nalsa.gov.in/"]]},
 {id:"education",category:"children",icon:"✎",tag:"Children's right",title:"Right to Education",short:"Children aged 6–14 have a right to free and compulsory elementary education under the RTE framework.",body:"Article 21A of the Constitution and the Right of Children to Free and Compulsory Education Act, 2009 provide for free and compulsory elementary education for children aged 6 to 14, subject to the Act's provisions.",note:"For school admission or RTE grievances, contact the local education department or relevant state authority.",links:[["Ministry of Education","https://www.education.gov.in/"]]},
 {id:"childlabour",category:"children",icon:"⚒",tag:"Children's right",title:"Protection from Child Labour",short:"Child and adolescent labour is regulated and prohibited in specified circumstances by law.",body:"The Child and Adolescent Labour (Prohibition and Regulation) Act, 1986, as amended, prohibits employment of children and prohibits adolescents in hazardous occupations and processes, subject to statutory provisions and exceptions. Other child-protection laws may also apply.",note:"Report a child in distress or at risk to Child Helpline 1098 or emergency services 112.",links:[["Child Helpline / WCD","https://www.wcd.gov.in/"]]},
 {id:"protection",category:"children",icon:"♧",tag:"Children's right",title:"Protection from Abuse",short:"Laws protect children from sexual offences, abuse, exploitation and neglect.",body:"The Protection of Children from Sexual Offences (POCSO) Act, 2012 provides a legal framework to protect children from sexual assault, sexual harassment and pornography-related offences, and provides for Special Courts. Child-protection systems also support children in need of care and protection.",note:"If a child may be at risk, contact Child Helpline 1098 or call 112 in an emergency. Do not share a child's identity publicly.",links:[["NCPCR","https://ncpcr.gov.in/"],["Child Helpline","https://www.wcd.gov.in/"]]},
 {id:"privacy",category:"other",icon:"▣",tag:"Other right",title:"Right to Privacy",short:"The Supreme Court has recognised privacy as a Fundamental Right protected by the Constitution.",body:"In the 2017 K.S. Puttaswamy judgment, the Supreme Court recognised the right to privacy as a constitutionally protected right, connected with life and personal liberty and other freedoms. Its scope and limits are shaped by constitutional law and later decisions.",note:"For digital safety concerns or online financial fraud, use the National Cyber Crime Reporting Portal and helpline 1930.",links:[["Cyber Crime Portal","https://cybercrime.gov.in/"]]},
 {id:"consumer",category:"other",icon:"₹",tag:"Other right",title:"Consumer Rights",short:"Consumer law protects buyers and provides mechanisms to raise complaints about goods and services.",body:"The Consumer Protection Act, 2019 provides consumer rights and a framework for addressing complaints about goods and services, including misleading advertisements and unfair trade practices. Consumers can use the National Consumer Helpline and the consumer commissions' e-filing system.",note:"Keep bills, receipts, messages and complaint reference numbers when raising a consumer grievance.",links:[["National Consumer Helpline","https://consumerhelpline.gov.in/"],["e-Jagriti","https://e-jagriti.gov.in/"]]},
 {id:"information",category:"other",icon:"⌕",tag:"Other right",title:"Right to Information",short:"Eligible applicants can request information from public authorities under the RTI Act, subject to exemptions.",body:"The Right to Information Act, 2005 enables citizens to request information from public authorities. The Act sets out procedures, time limits, appeal mechanisms and exemptions. Central and state RTI processes may differ.",note:"Use the official RTI portal for central public authorities; check the relevant state RTI system for state authorities.",links:[["RTI Online – Central Government","https://rtionline.gov.in/"]]}
];

const portals = [
 ["National Portal of India","A government directory for public services, schemes, departments and official information.","https://www.india.gov.in/","General"],
 ["India Code","Search central and state legislation, Acts, rules and regulations in one place.","https://www.indiacode.nic.in/","Laws"],
 ["Legislative Department – Constitution","Access Constitution of India resources and legislative information.","https://legislative.gov.in/constitution-of-india/","Constitution"],
 ["NALSA – Legal Services","Information about free legal aid, legal services authorities and Lok Adalats.","https://nalsa.gov.in/","Legal aid"],
 ["eCourts Services","Find case status, cause lists, orders and court-related services.","https://ecourts.gov.in/","Courts"],
 ["National Judicial Data Grid","Judicial data and case pendency information from the Indian court system.","https://njdg.ecourts.gov.in/","Judicial data"],
 ["National Human Rights Commission","Information about human rights protection and complaint mechanisms.","https://nhrc.nic.in/","Human rights"],
 ["National Commission for Women","Information and complaint support relating to women's rights and safeguards.","https://ncw.nic.in/","Women"],
 ["National Commission for Protection of Child Rights","Child rights information, complaint resources and child protection work.","https://ncpcr.gov.in/","Children"],
 ["Ministry of Women & Child Development","Government policies, schemes and services for women and children.","https://www.wcd.gov.in/","Women & children"],
 ["Mission Shakti","Government information and access points for women's safety and empowerment services.","https://missionshakti.wcd.gov.in/","Women"],
 ["National Cyber Crime Reporting Portal","Report cybercrime, including online financial fraud and cyber offences.","https://cybercrime.gov.in/","Cyber safety"],
 ["National Consumer Helpline","Register consumer grievances and find consumer support information.","https://consumerhelpline.gov.in/","Consumers"],
 ["RTI Online","File RTI requests and first appeals for participating central public authorities.","https://rtionline.gov.in/","Transparency"],
 ["CPGRAMS – Public Grievances","Submit and track grievances relating to participating government departments.","https://pgportal.gov.in/","Grievances"]
];

const helplines = [
 ["Emergency Response","112","Police, fire, ambulance and other emergency response services.","Emergency"],
 ["Women Helpline","181","Support and information for women in distress; service availability may vary by state.","Women"],
 ["Child Helpline","1098","Help for children in need of care, protection or emergency support.","Children"],
 ["Cyber Crime Helpline","1930","Report cyber financial fraud; also use the National Cyber Crime Reporting Portal.","Cyber"],
 ["NALSA Legal Aid","15100","National legal aid helpline for information about free legal services.","Legal"],
 ["Tele-MANAS","14416","National tele-mental health support service.","Wellbeing"],
 ["Tele-Law","14454","Information and access support for legal advice through the Tele-Law service.","Legal"],
 ["Police","100","Police assistance number listed in the National Portal directory; use 112 for integrated emergency response.","Emergency"],
 ["Fire","101","Fire and rescue helpline listed in the National Portal directory.","Emergency"],
 ["Ambulance","102","National Ambulance Service number listed in the National Portal directory.","Emergency"],
 ["National Consumer Helpline","1915","Consumer grievance information and assistance.","Consumers"],
 ["Disaster Management","1070","Relief Commissioner / natural calamity assistance listed in the National Portal directory.","Emergency"],
 ["Road Accident Helpline","1073","Road accident assistance number listed in the National Portal directory.","Emergency"],
 ["Elderline","14567","Support for senior citizens, including information, guidance and intervention.","Senior citizens"],
 ["Anti-Ragging Helpline","1800-180-5522","Report ragging and seek support in higher educational institutions.","Students"]
];

const rightsGrid = document.getElementById("rightsGrid");
const rightDialog = document.getElementById("rightDialog");
function renderRights(category="all"){
  const list = rights.filter(r=>category==="all"||r.category===category);
  rightsGrid.innerHTML = list.map(r=>`<button class="right-card" data-id="${r.id}">
    <div class="card-top"><span class="card-icon">${r.icon}</span><span class="card-tag">${r.tag}</span></div>
    <h3>${r.title}</h3><p>${r.short}</p><span class="card-more">Read overview ↗</span>
  </button>`).join("");
}
renderRights();
document.querySelectorAll(".tab").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".tab").forEach(t=>t.classList.remove("active"));
  btn.classList.add("active");renderRights(btn.dataset.category);
}));
rightsGrid.addEventListener("click",e=>{
  const card=e.target.closest(".right-card");if(!card)return;
  const r=rights.find(x=>x.id===card.dataset.id);if(!r)return;
  document.getElementById("dialogIcon").textContent=r.icon;
  document.getElementById("dialogCategory").textContent=r.tag.toUpperCase();
  document.getElementById("dialogTitle").textContent=r.title;
  document.getElementById("dialogBody").textContent=r.body;
  document.getElementById("dialogNote").textContent=r.note;
  document.getElementById("dialogLinks").innerHTML=r.links.map(l=>`<a href="${l[1]}" target="_blank" rel="noopener noreferrer">${l[0]} ↗</a>`).join("");
  rightDialog.showModal();
});
document.getElementById("dialogClose").addEventListener("click",()=>rightDialog.close());
document.getElementById("dialogDone").addEventListener("click",()=>rightDialog.close());

const portalGrid=document.getElementById("portalGrid");
function renderPortals(filter=""){
 const list=portals.filter(p=>p.join(" ").toLowerCase().includes(filter.toLowerCase()));
 document.getElementById("portalCount").textContent=`${list.length} resource${list.length===1?"":"s"} shown`;
 portalGrid.innerHTML=list.map((p,i)=>`<article class="portal-card"><span class="portal-number">RESOURCE ${String(portals.indexOf(p)+1).padStart(2,"0")} • ${p[3].toUpperCase()}</span><h3>${p[0]}</h3><p>${p[1]}</p><a href="${p[2]}" target="_blank" rel="noopener noreferrer">Visit official portal ↗</a></article>`).join("")||'<p>No matching portals found.</p>';
}
renderPortals();
document.getElementById("portalFilter").addEventListener("input",e=>renderPortals(e.target.value));

const helplineGrid=document.getElementById("helplineGrid");
helplineGrid.innerHTML=helplines.map(h=>`<article class="helpline-card"><div><h3>${h[0]}</h3><p>${h[2]}</p></div><a class="call-link" href="tel:${h[1].replace(/[^0-9+]/g,"")}">Call ↗</a><div class="helpline-number">${h[1]}</div></article>`).join("");

const legalTopics=[
 {terms:["equality","discrimination","caste","untouchability"],title:"Right to Equality",text:"Articles 14–18 address equality before the law, non-discrimination on specified grounds, equal opportunity in public employment and abolition of untouchability and titles.",link:"https://legislative.gov.in/constitution-of-india/"},
 {terms:["freedom","speech","expression","assembly","movement","arrest"],title:"Right to Freedom",text:"Articles 19–22 protect specified freedoms and provide safeguards in criminal law and personal liberty matters. Some freedoms are subject to reasonable constitutional restrictions.",link:"https://legislative.gov.in/constitution-of-india/"},
 {terms:["women","woman","domestic violence","harassment","workplace","dowry","safety"],title:"Women's rights and support",text:"Indian law includes protections relating to domestic violence, workplace sexual harassment, dowry prohibition and other safeguards. For support, Women Helpline 181 may connect callers with services; call 112 for immediate danger.",link:"https://www.wcd.gov.in/"},
 {terms:["child","children","child labour","education","pocso","abuse","school"],title:"Children's rights and protection",text:"Children are protected by laws relating to education, child labour, sexual offences and care and protection. Child Helpline 1098 can assist children in need of care and protection.",link:"https://ncpcr.gov.in/"},
 {terms:["cyber","online fraud","fraud","hacking","social media","online abuse"],title:"Cybercrime reporting",text:"Preserve relevant evidence such as transaction details, messages and screenshots. For cyber financial fraud, call 1930 promptly and submit a report on the National Cyber Crime Reporting Portal.",link:"https://cybercrime.gov.in/"},
 {terms:["legal aid","lawyer","free lawyer","court","legal help"],title:"Free legal aid",text:"Eligible people can approach the National or State Legal Services Authority, District Legal Services Authority or Taluk Legal Services Committee. NALSA provides information about free legal services.",link:"https://nalsa.gov.in/"},
 {terms:["consumer","product","refund","shop","service"],title:"Consumer protection",text:"Keep invoices, receipts and written communication. You can approach the National Consumer Helpline and use the consumer commission process where appropriate.",link:"https://consumerhelpline.gov.in/"},
 {terms:["rti","information","government information"],title:"Right to Information",text:"The RTI Act allows citizens to request information from public authorities, subject to statutory exemptions and procedures. The central RTI portal covers participating central public authorities.",link:"https://rtionline.gov.in/"},
 {terms:["privacy","personal data","data protection"],title:"Right to Privacy",text:"The Supreme Court recognised privacy as a constitutionally protected right. Digital privacy and data issues may involve additional laws and rules.",link:"https://legislative.gov.in/constitution-of-india/"},
 {terms:["religion","culture","minority"],title:"Religion, culture and education rights",text:"Articles 25–30 contain protections concerning freedom of religion, cultural interests and certain educational rights of minorities.",link:"https://legislative.gov.in/constitution-of-india/"}
];
function searchLegal(){
 const q=document.getElementById("legalSearchInput").value.trim().toLowerCase();
 const box=document.getElementById("searchResults");
 if(!q){box.innerHTML='<div class="empty-search"><span>⌕</span><p>Enter a topic or question to search.</p></div>';return;}
 const terms=q.split(/\s+/);
 const matches=legalTopics.map(t=>({...t,score:t.terms.reduce((s,term)=>s+(q.includes(term)?3:terms.some(w=>w.length>2&&term.includes(w))?1:0),0)})).filter(t=>t.score>0).sort((a,b)=>b.score-a.score).slice(0,5);
 if(!matches.length){box.innerHTML='<div class="empty-search"><span>?</span><p>No matching topic was found in the built-in guide. Try a broader word such as “women”, “child”, “equality”, “cybercrime” or “legal aid”. For case-specific help, contact a lawyer or legal services authority.</p></div>';return;}
 box.innerHTML=matches.map(m=>`<article class="result-item"><h3>${m.title}</h3><p>${m.text}</p><a href="${m.link}" target="_blank" rel="noopener noreferrer">Official information ↗</a></article>`).join("");
}
document.getElementById("searchButton").addEventListener("click",searchLegal);
document.getElementById("legalSearchInput").addEventListener("keydown",e=>{if(e.key==="Enter")searchLegal()});
document.querySelectorAll(".popular-searches button").forEach(b=>b.addEventListener("click",()=>{document.getElementById("legalSearchInput").value=b.dataset.query;searchLegal()}));

const menuToggle=document.getElementById("menuToggle"),mainNav=document.getElementById("mainNav");
menuToggle.addEventListener("click",()=>{const open=mainNav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));menuToggle.textContent=open?"×":"☰"});
mainNav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{mainNav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");menuToggle.textContent="☰"}));
document.getElementById("year").textContent=new Date().getFullYear();
