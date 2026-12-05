# 🎓 Internship Board - Student Internship Board

Search, filter, view details and apply for internships. Works on mobile + keyboard.

## Live Demo
**Live URL:** https://shatrudhan7981.github.io/internship-api/
> Agar upar wala link na khule to: GitHub Repo > Settings > Pages > Branch: main > Save karke 1 min wait karo.

## Features - Capstone Requirements
- **Search:** Title / Company se search karo
- **Filter:** Domain (Web Dev, Design, Marketing, Data) + Work Mode (Remote, On-site, Hybrid)
- **Apply:** Apply Now button se apply karo
- **Keyboard Accessible:** Tab se Search, Filter, Apply sab chalega. Focus dikhega.
- **States:** Loading, Empty (No internships found + Reset), Error + Retry
- **Validation:** Title min 3 chars, Company/Location required, Email me @ aur . chahiye, Duplicate Title+Company block
- **Security:** No password / secret in logs. Sirf title aur safe info log hoti hai.
- **Mobile Responsive:** 360px mobile pe bhi bina scroll ke chalega

## How to Run Locally
1. `npm install`
2. `npm start`
3. Browser me kholo: `http://localhost:3000`

Frontend sirf dekhna hai to `index.html` ko browser me kholo. API na mile to demo data se chalega.

## API Example
**GET /api/internships** - Saari internships dekho

**POST /api/internships**
```json
{"title":"Web Dev Intern","company":"TechNova","location":"Remote","stipend":"10000","duration":"3 Months"}
