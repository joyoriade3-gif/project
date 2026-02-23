import React from "react";
import { Hash, Youtube, Instagram } from "lucide-react";

const PublicDashboard = () => {
  // --- Single User Profile Component ---
  const UserProfileCard = ({ user }) => (
    <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6 flex flex-col space-y-6 w-full">
      {/* Profile Card */}
      <div className="flex items-start gap-4">
        <div className="relative">
          <div className="w-24 h-24 rounded-full overflow-hidden bg-gradient-to-br from-blue-400 to-blue-300 flex items-center justify-center">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-full h-full object-cover"
            />
          </div>
        
        </div>

        <div className="flex-1">
          <h2 className="text-lg font-semibold text-white">{user.name}</h2>
          <p className="text-xs text-gray-400">{user.role}</p>
        </div>
      </div>

      {/* Bio Details */}
      <div className="bg-[#121212] p-3 rounded-lg border border-[#2a2a2a] space-y-2">
        {user.bio.map((item, idx) => (
          <div key={idx}>
            <p className="text-xs text-gray-500">{item.label}</p>
            <p className="text-sm text-white">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Social Media */}
      <div className="flex items-center gap-2">
        {user.social.youtube && (
          <a
            href={user.social.youtube}
            className="w-8 h-8 bg-red-600 hover:bg-red-700 rounded-lg flex items-center justify-center transition-colors"
          >
            <Youtube className="w-4 h-4 text-white fill-white" />
          </a>
        )}
        {user.social.instagram && (
          <a
            href={user.social.instagram}
            className="w-8 h-8 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 rounded-lg flex items-center justify-center transition-opacity"
          >
            <Instagram className="w-4 h-4 text-white" />
          </a>
        )}
        {user.social.tiktok && (
          <a
            href={user.social.tiktok}
            className="w-8 h-8 bg-white hover:bg-gray-100 rounded-lg flex items-center justify-center transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
            </svg>
          </a>
        )}
      </div>
    </div>
  );

  // --- Example Users Array ---
  const users = [
 
  {
name: "Adebayo Akin",
role: "Cyber Techician",
avatar: "https://randomuser.me/api/portraits/men/1.jpg",
bio: [
{ label: "Professional Summary", value: "Cybersecurity enthusiast focused on ethical hacking and network defense." },
{ label: "Skill Description", value: "Network Security Specialist" },
{ label: "Skill Acquired", value: "Kali Linux, Wireshark, Pen Testing" },
{ label: "Gmail", value: "adebayo.akin@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@NetworkChuck",
instagram: "https://www.instagram.com/cybersecurityfeed/",
tiktok: "https://www.tiktok.com/@cybersecurity"
}
},
{
name: "Aisha Bello",
role: "Frontend Developer",
avatar: "https://randomuser.me/api/portraits/women/2.jpg",
bio: [
{ label: "Professional Summary", value: "Creative frontend developer building modern responsive interfaces." },
{ label: "Skill Description", value: "React Developer" },
{ label: "Skill Acquired", value: "React, Tailwind, JavaScript" },
{ label: "Gmail", value: "aisha.bello@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@TraversyMedia",
instagram: "https://www.instagram.com/codewithmosh/",
tiktok: "https://www.tiktok.com/@programminghub"
}
},
{
name: "Amaka Okoye",
role: "Graphics Designer",
avatar: "https://randomuser.me/api/portraits/women/3.jpg",
bio: [
{ label: "Professional Summary", value: "Innovative designer creating strong visual brand identities." },
{ label: "Skill Description", value: "Brand & Logo Designer" },
{ label: "Skill Acquired", value: "Photoshop, Illustrator, Canva" },
{ label: "Gmail", value: "amaka.okoye@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@YesImADesigner",
instagram: "https://www.instagram.com/graphicdesigncentral/",
tiktok: "https://www.tiktok.com/@graphicdesigner"
}
},
{
name: "Benjamin Clark",
role: "Java Developer",
avatar: "https://randomuser.me/api/portraits/men/4.jpg",
bio: [
{ label: "Professional Summary", value: "Backend engineer specializing in enterprise Java applications." },
{ label: "Skill Description", value: "Spring Boot Developer" },
{ label: "Skill Acquired", value: "Java, Spring Boot, Hibernate" },
{ label: "Gmail", value: "benjamin.clark@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@JavaBrainsChannel",
instagram: "https://www.instagram.com/javaprogramming/",
tiktok: "https://www.tiktok.com/@learnjava"
}
},
{
name: "Chiamaka Okafor",
role: "Fullstack Developer",
avatar: "https://randomuser.me/api/portraits/women/5.jpg",
bio: [
{ label: "Professional Summary", value: "Fullstack developer passionate about scalable web applications." },
{ label: "Skill Description", value: "MERN Stack Developer" },
{ label: "Skill Acquired", value: "MongoDB, Express, React, Node" },
{ label: "Gmail", value: "chiamaka.okafor@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@NetNinja",
instagram: "https://www.instagram.com/webdevsimplified/",
tiktok: "https://www.tiktok.com/@webdev"
}
},
{
name: "Daniel Adams",
role: "Backend Developer",
avatar: "https://randomuser.me/api/portraits/men/6.jpg",
bio: [
{ label: "Professional Summary", value: "Backend developer building secure and efficient APIs." },
{ label: "Skill Description", value: "API Developer" },
{ label: "Skill Acquired", value: "Node.js, Express, MongoDB" },
{ label: "Gmail", value: "daniel.adams@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@Academind",
instagram: "https://www.instagram.com/backenddev/",
tiktok: "https://www.tiktok.com/@nodejs"
}
},
{
name: "Esther Johnson",
role: "UI/UX Designer",
avatar: "https://randomuser.me/api/portraits/women/7.jpg",
bio: [
{ label: "Professional Summary", value: "User-centered designer crafting seamless digital experiences." },
{ label: "Skill Description", value: "Product Designer" },
{ label: "Skill Acquired", value: "Figma, Adobe XD, Prototyping" },
{ label: "Gmail", value: "esther.johnson@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@FluxAcademy",
instagram: "https://www.instagram.com/uiuxinspiration/",
tiktok: "https://www.tiktok.com/@uiuxdesign"
}
},
{
name: "Favour Ade",
role: "Web Designer",
avatar: "https://randomuser.me/api/portraits/women/8.jpg",
bio: [
{ label: "Professional Summary", value: "Web designer focused on responsive and accessible websites." },
{ label: "Skill Description", value: "Responsive Web Designer" },
{ label: "Skill Acquired", value: "HTML, CSS, Bootstrap" },
{ label: "Gmail", value: "favour.ade@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@DesignCourse",
instagram: "https://www.instagram.com/webdesigner/",
tiktok: "https://www.tiktok.com/@webdesign"
}
},
{
name: "Grace Lee",
role: "Data Scientist",
avatar: "https://randomuser.me/api/portraits/women/9.jpg",
bio: [
{ label: "Professional Summary", value: "Data analyst transforming raw data into actionable insights." },
{ label: "Skill Description", value: "Data Analyst" },
{ label: "Skill Acquired", value: "Python, Pandas, Power BI" },
{ label: "Gmail", value: "grace.lee@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@KrishNaik",
instagram: "https://www.instagram.com/datasciencecentral/",
tiktok: "https://www.tiktok.com/@datascience"
}
},
{
name: "Hassan Ali",
role: "Digital Marketer",
avatar: "https://randomuser.me/api/portraits/men/10.jpg",
bio: [
{ label: "Professional Summary", value: "Digital marketer driving online growth and engagement." },
{ label: "Skill Description", value: "SEO Specialist" },
{ label: "Skill Acquired", value: "SEO, Google Ads, Analytics" },
{ label: "Gmail", value: "hassan.ali@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@NeilPatel",
instagram: "https://www.instagram.com/digitalmarketing/",
tiktok: "https://www.tiktok.com/@marketing"
}
},
{
name: "Ibrahim Musa",
role: "Backend Developer",
avatar: "https://randomuser.me/api/portraits/men/11.jpg",
bio: [
{ label: "Professional Summary", value: "Backend engineer building scalable and secure server-side applications." },
{ label: "Skill Description", value: "Node.js Backend Developer" },
{ label: "Skill Acquired", value: "Node.js, Express, MongoDB" },
{ label: "Gmail", value: "ibrahim.musa@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@Academind",
instagram: "https://www.instagram.com/backenddev/",
tiktok: "https://www.tiktok.com/@nodejs"
}
},

{
name: "Jessica White",
role: "UI/UX Designer",
avatar: "https://randomuser.me/api/portraits/women/12.jpg",
bio: [
{ label: "Professional Summary", value: "Creative UI/UX designer focused on intuitive user experiences." },
{ label: "Skill Description", value: "Interface Designer" },
{ label: "Skill Acquired", value: "Figma, Wireframing, Prototyping" },
{ label: "Gmail", value: "jessica.white@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@FluxAcademy",
instagram: "https://www.instagram.com/uiuxinspiration/",
tiktok: "https://www.tiktok.com/@uiuxdesign"
}
},

{
name: "Khalid Yusuf",
role: "Cyber Analyst",
avatar: "https://randomuser.me/api/portraits/men/13.jpg",
bio: [
{ label: "Professional Summary", value: "Security analyst protecting systems from cyber threats." },
{ label: "Skill Description", value: "Ethical Hacker" },
{ label: "Skill Acquired", value: "Pen Testing, Network Security" },
{ label: "Gmail", value: "khalid.yusuf@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@NetworkChuck",
instagram: "https://www.instagram.com/cybersecurityfeed/",
tiktok: "https://www.tiktok.com/@cybersecurity"
}
},

{
name: "Linda Green",
role: "Graphics Designer",
avatar: "https://randomuser.me/api/portraits/women/14.jpg",
bio: [
{ label: "Professional Summary", value: "Graphic designer creating compelling digital visuals." },
{ label: "Skill Description", value: "Visual Designer" },
{ label: "Skill Acquired", value: "Illustrator, Photoshop" },
{ label: "Gmail", value: "linda.green@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@YesImADesigner",
instagram: "https://www.instagram.com/graphicdesigncentral/",
tiktok: "https://www.tiktok.com/@graphicdesigner"
}
},

{
name: "Michael Brown",
role: "Fullstack Developer",
avatar: "https://randomuser.me/api/portraits/men/15.jpg",
bio: [
{ label: "Professional Summary", value: "Fullstack developer building modern web platforms." },
{ label: "Skill Description", value: "MERN Developer" },
{ label: "Skill Acquired", value: "MongoDB, Express, React, Node" },
{ label: "Gmail", value: "michael.brown@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@NetNinja",
instagram: "https://www.instagram.com/webdevsimplified/",
tiktok: "https://www.tiktok.com/@webdev"
}
},

{
name: "Naomi Smith",
role: "Data Scientist",
avatar: "https://randomuser.me/api/portraits/women/16.jpg",
bio: [
{ label: "Professional Summary", value: "Data scientist analyzing trends and predictive models." },
{ label: "Skill Description", value: "Machine Learning Enthusiast" },
{ label: "Skill Acquired", value: "Python, Scikit-learn, Pandas" },
{ label: "Gmail", value: "naomi.smith@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@KrishNaik",
instagram: "https://www.instagram.com/datasciencecentral/",
tiktok: "https://www.tiktok.com/@datascience"
}
},

{
name: "Oluwaseun Adeola",
role: "Frontend Developer",
avatar: "https://randomuser.me/api/portraits/men/17.jpg",
bio: [
{ label: "Professional Summary", value: "Frontend engineer building responsive web applications." },
{ label: "Skill Description", value: "React Developer" },
{ label: "Skill Acquired", value: "React, JavaScript, CSS" },
{ label: "Gmail", value: "oluwaseun.adeola@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@TraversyMedia",
instagram: "https://www.instagram.com/codewithmosh/",
tiktok: "https://www.tiktok.com/@programminghub"
}
},

{
name: "Precious James",
role: "Web Designer",
avatar: "https://randomuser.me/api/portraits/women/18.jpg",
bio: [
{ label: "Professional Summary", value: "Web designer crafting beautiful and user-friendly websites." },
{ label: "Skill Description", value: "Creative Web Designer" },
{ label: "Skill Acquired", value: "HTML, CSS, Bootstrap" },
{ label: "Gmail", value: "precious.james@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@DesignCourse",
instagram: "https://www.instagram.com/webdesigner/",
tiktok: "https://www.tiktok.com/@webdesign"
}
},

{
name: "Queen Adams",
role: "Digital Marketer",
avatar: "https://randomuser.me/api/portraits/women/19.jpg",
bio: [
{ label: "Professional Summary", value: "Digital marketing strategist driving brand growth." },
{ label: "Skill Description", value: "Content & SEO Marketer" },
{ label: "Skill Acquired", value: "SEO, Social Media Ads" },
{ label: "Gmail", value: "queen.adams@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@NeilPatel",
instagram: "https://www.instagram.com/digitalmarketing/",
tiktok: "https://www.tiktok.com/@marketing"
}
},

{
name: "Rashid Ahmed",
role: "Java Developer",
avatar: "https://randomuser.me/api/portraits/men/20.jpg",
bio: [
{ label: "Professional Summary", value: "Java developer building enterprise-grade applications." },
{ label: "Skill Description", value: "Spring Boot Engineer" },
{ label: "Skill Acquired", value: "Java, Spring Boot, MySQL" },
{ label: "Gmail", value: "rashid.ahmed@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@JavaBrainsChannel",
instagram: "https://www.instagram.com/javaprogramming/",
tiktok: "https://www.tiktok.com/@learnjava"
}
},

{
name: "Sophia Turner",
role: "UI/UX Designer",
avatar: "https://randomuser.me/api/portraits/women/21.jpg",
bio: [
{ label: "Professional Summary", value: "UI/UX designer passionate about intuitive digital experiences." },
{ label: "Skill Description", value: "Product Designer" },
{ label: "Skill Acquired", value: "Figma, User Research, Prototyping" },
{ label: "Gmail", value: "sophia.turner@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@FluxAcademy",
instagram: "https://www.instagram.com/uiuxinspiration/",
tiktok: "https://www.tiktok.com/@uiuxdesign"
}
},

{
name: "Samuel Osei",
role: "Backend Developer",
avatar: "https://randomuser.me/api/portraits/men/22.jpg",
bio: [
{ label: "Professional Summary", value: "Backend developer focused on secure APIs and database systems." },
{ label: "Skill Description", value: "Server-Side Developer" },
{ label: "Skill Acquired", value: "Node.js, Express, PostgreSQL" },
{ label: "Gmail", value: "samuel.osei@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@Academind",
instagram: "https://www.instagram.com/backenddev/",
tiktok: "https://www.tiktok.com/@nodejs"
}
},

{
name: "Sandra Miller",
role: "Graphics Designer",
avatar: "https://randomuser.me/api/portraits/women/23.jpg",
bio: [
{ label: "Professional Summary", value: "Creative graphic designer delivering engaging visual content." },
{ label: "Skill Description", value: "Visual Branding Designer" },
{ label: "Skill Acquired", value: "Illustrator, Photoshop" },
{ label: "Gmail", value: "sandra.miller@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@YesImADesigner",
instagram: "https://www.instagram.com/graphicdesigncentral/",
tiktok: "https://www.tiktok.com/@graphicdesigner"
}
},

{
name: "Stephen Adeyemi",
role: "Cyber Technician",
avatar: "https://randomuser.me/api/portraits/men/24.jpg",
bio: [
{ label: "Professional Summary", value: "Cybersecurity specialist protecting digital infrastructures." },
{ label: "Skill Description", value: "Security Analyst" },
{ label: "Skill Acquired", value: "Pen Testing, Firewalls, SIEM" },
{ label: "Gmail", value: "stephen.adeyemi@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@NetworkChuck",
instagram: "https://www.instagram.com/cybersecurityfeed/",
tiktok: "https://www.tiktok.com/@cybersecurity"
}
},

{
name: "Stella Johnson",
role: "Data Scientist",
avatar: "https://randomuser.me/api/portraits/women/25.jpg",
bio: [
{ label: "Professional Summary", value: "Data scientist turning complex datasets into insights." },
{ label: "Skill Description", value: "Machine Learning Analyst" },
{ label: "Skill Acquired", value: "Python, Pandas, Scikit-learn" },
{ label: "Gmail", value: "stella.johnson@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@KrishNaik",
instagram: "https://www.instagram.com/datasciencecentral/",
tiktok: "https://www.tiktok.com/@datascience"
}
},

{
name: "Tunde Bakare",
role: "Frontend Developer",
avatar: "https://randomuser.me/api/port raits/men/26.jpg",
bio: [
{ label: "Professional Summary", value: "Frontend engineer building interactive web interfaces." },
{ label: "Skill Description", value: "React Developer" },
{ label: "Skill Acquired", value: "React, Tailwind CSS" },
{ label: "Gmail", value: "tunde.bakare@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@TraversyMedia",
instagram: "https://www.instagram.com/codewithmosh/",
tiktok: "https://www.tiktok.com/@programminghub"
}
},

{
name: "Thomas Grant",
role: "Java Developer",
avatar: "https://randomuser.me/api/portraits/men/27.jpg",
bio: [
{ label: "Professional Summary", value: "Java developer creating robust enterprise systems." },
{ label: "Skill Description", value: "Spring Boot Engineer" },
{ label: "Skill Acquired", value: "Java, Spring Boot, MySQL" },
{ label: "Gmail", value: "thomas.grant@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@JavaBrainsChannel",
instagram: "https://www.instagram.com/javaprogramming/",
tiktok: "https://www.tiktok.com/@learnjava"
}
},

{
name: "Uche Okoro",
role: "Fullstack Developer",
avatar: "https://randomuser.me/api/portraits/men/28.jpg",
bio: [
{ label: "Professional Summary", value: "Fullstack developer building scalable web platforms." },
{ label: "Skill Description", value: "MERN Stack Developer" },
{ label: "Skill Acquired", value: "MongoDB, Express, React, Node" },
{ label: "Gmail", value: "uche.okoro@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@NetNinja",
instagram: "https://www.instagram.com/webdevsimplified/",
tiktok: "https://www.tiktok.com/@webdev"
}
},

{
name: "Umar Farouk",
role: "Digital Marketer",
avatar: "https://randomuser.me/api/portraits/men/29.jpg",
bio: [
{ label: "Professional Summary", value: "Digital marketer optimizing online campaigns for growth." },
{ label: "Skill Description", value: "SEO & Ads Specialist" },
{ label: "Skill Acquired", value: "Google Ads, Analytics" },
{ label: "Gmail", value: "umar.farouk@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@NeilPatel",
instagram: "https://www.instagram.com/digitalmarketing/",
tiktok: "https://www.tiktok.com/@marketing"
}
},

{
name: "Victoria Adams",
role: "Web Designer",
avatar: "https://randomuser.me/api/portraits/women/30.jpg",
bio: [
{ label: "Professional Summary", value: "Web designer crafting responsive and accessible websites." },
{ label: "Skill Description", value: "Creative Web Designer" },
{ label: "Skill Acquired", value: "HTML, CSS, Bootstrap" },
{ label: "Gmail", value: "victoria.adams@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@DesignCourse",
instagram: "https://www.instagram.com/webdesigner/",
tiktok: "https://www.tiktok.com/@webdesign"
}
},

{
name: "Vanessa Clark",
role: "UI/UX Designer",
avatar: "https://randomuser.me/api/portraits/women/31.jpg",
bio: [
{ label: "Professional Summary", value: "Design thinker creating seamless digital journeys." },
{ label: "Skill Description", value: "UX Researcher" },
{ label: "Skill Acquired", value: "User Testing, Wireframing" },
{ label: "Gmail", value: "vanessa.clark@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@FluxAcademy",
instagram: "https://www.instagram.com/uiuxinspiration/",
tiktok: "https://www.tiktok.com/@uiuxdesign"
}
},

{
name: "William Scott",
role: "Backend Developer",
avatar: "https://randomuser.me/api/portraits/men/32.jpg",
bio: [
{ label: "Professional Summary", value: "Backend engineer building efficient server systems." },
{ label: "Skill Description", value: "API Developer" },
{ label: "Skill Acquired", value: "Node.js, Express" },
{ label: "Gmail", value: "william.scott@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@Academind",
instagram: "https://www.instagram.com/backenddev/",
tiktok: "https://www.tiktok.com/@nodejs"
}
},

{
name: "Wendy Moore",
role: "Data Scientist",
avatar: "https://randomuser.me/api/portraits/women/33.jpg",
bio: [
{ label: "Professional Summary", value: "Data analyst delivering actionable business insights." },
{ label: "Skill Description", value: "Data Analyst" },
{ label: "Skill Acquired", value: "Python, Power BI" },
{ label: "Gmail", value: "wendy.moore@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@KrishNaik",
instagram: "https://www.instagram.com/datasciencecentral/",
tiktok: "https://www.tiktok.com/@datascience"
}
},

{
name: "Xavier King",
role: "Cyber Security Tecnician",
avatar: "https://randomuser.me/api/portraits/men/34.jpg",
bio: [
{ label: "Professional Summary", value: "Cybersecurity professional securing enterprise systems." },
{ label: "Skill Description", value: "Security Engineer" },
{ label: "Skill Acquired", value: "Network Defense, Ethical Hacking" },
{ label: "Gmail", value: "xavier.king@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@NetworkChuck",
instagram: "https://www.instagram.com/cybersecurityfeed/",
tiktok: "https://www.tiktok.com/@cybersecurity"
}
},

{
name: "Xena Ibrahim",
role: "Graphics Designer",
avatar: "https://randomuser.me/api/portraits/women/35.jpg",
bio: [
{ label: "Professional Summary", value: "Creative designer producing modern visual identities." },
{ label: "Skill Description", value: "Brand Designer" },
{ label: "Skill Acquired", value: "Canva, Illustrator" },
{ label: "Gmail", value: "xena.ibrahim@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@YesImADesigner",
instagram: "https://www.instagram.com/graphicdesigncentral/",
tiktok: "https://www.tiktok.com/@graphicdesigner"
}
},

{
name: "Yasmin Ali",
role: "Frontend Developer",
avatar: "https://randomuser.me/api/portraits/women/36.jpg",
bio: [
{ label: "Professional Summary", value: "Frontend developer building engaging web interfaces." },
{ label: "Skill Description", value: "React Developer" },
{ label: "Skill Acquired", value: "React, CSS, JavaScript" },
{ label: "Gmail", value: "yasmin.ali@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@TraversyMedia",
instagram: "https://www.instagram.com/codewithmosh/",
tiktok: "https://www.tiktok.com/@programminghub"
}
},

{
name: "Yusuf Abdullahi",
role: "Java Developer",
avatar: "https://randomuser.me/api/portraits/men/37.jpg",
bio: [
{ label: "Professional Summary", value: "Java engineer building scalable backend services." },
{ label: "Skill Description", value: "Backend Java Developer" },
{ label: "Skill Acquired", value: "Java, Spring Boot" },
{ label: "Gmail", value: "yusuf.abdullahi@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@JavaBrainsChannel",
instagram: "https://www.instagram.com/javaprogramming/",
tiktok: "https://www.tiktok.com/@learnjava"
}
},

{
name: "Yvonne Peters",
role: "Web Designer",
avatar: "https://randomuser.me/api/portraits/women/38.jpg",
bio: [
{ label: "Professional Summary", value: "Web designer focused on clean and responsive layouts." },
{ label: "Skill Description", value: "Responsive Designer" },
{ label: "Skill Acquired", value: "HTML, CSS" },
{ label: "Gmail", value: "yvonne.peters@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@DesignCourse",
instagram: "https://www.instagram.com/webdesigner/",
tiktok: "https://www.tiktok.com/@webdesign"
}
},

{
name: "Zainab Bello",
role: "Digital Marketer",
avatar: "https://randomuser.me/api/portraits/women/39.jpg",
bio: [
{ label: "Professional Summary", value: "Marketing strategist growing brands through digital channels." },
{ label: "Skill Description", value: "Content Marketer" },
{ label: "Skill Acquired", value: "SEO, Social Media Ads" },
{ label: "Gmail", value: "zainab.bello@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@NeilPatel",
instagram: "https://www.instagram.com/digitalmarketing/",
tiktok: "https://www.tiktok.com/@marketing"
}
},

{
name: "Zachary Lee",
role: "Fullstack Developer",
avatar: "https://randomuser.me/api/portraits/men/40.jpg",
bio: [
{ label: "Professional Summary", value: "Fullstack engineer building scalable web systems." },
{ label: "Skill Description", value: "MERN Developer" },
{ label: "Skill Acquired", value: "MongoDB, React, Node" },
{ label: "Gmail", value: "zachary.lee@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@NetNinja",
instagram: "https://www.instagram.com/webdevsimplified/",
tiktok: "https://www.tiktok.com/@webdev"
}
},

{
name: "Zara Mohammed",
role: "Data Scientist",
avatar: "https://randomuser.me/api/portraits/women/41.jpg",
bio: [
{ label: "Professional Summary", value: "Data scientist passionate about predictive analytics." },
{ label: "Skill Description", value: "ML Analyst" },
{ label: "Skill Acquired", value: "Python, Machine Learning" },
{ label: "Gmail", value: "zara.mohammed@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@KrishNaik",
instagram: "https://www.instagram.com/datasciencecentral/",
tiktok: "https://www.tiktok.com/@datascience"
}
},

{
name: "Zoe Carter",
role: "UI/UX Designer",
avatar: "https://randomuser.me/api/portraits/women/42.jpg",
bio: [
{ label: "Professional Summary", value: "UX designer crafting seamless digital solutions." },
{ label: "Skill Description", value: "UX Designer" },
{ label: "Skill Acquired", value: "Figma, Prototyping" },
{ label: "Gmail", value: "zoe.carter@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@FluxAcademy",
instagram: "https://www.instagram.com/uiuxinspiration/",
tiktok: "https://www.tiktok.com/@uiuxdesign"
}
},

{
name: "Zubair Hassan",
role: "Cyber Security analyst",
avatar: "https://randomuser.me/api/portraits/men/43.jpg",
bio: [
{ label: "Professional Summary", value: "Cybersecurity analyst securing cloud infrastructures." },
{ label: "Skill Description", value: "Cloud Security Specialist" },
{ label: "Skill Acquired", value: "AWS Security, Firewalls" },
{ label: "Gmail", value: "zubair.hassan@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@NetworkChuck",
instagram: "https://www.instagram.com/cybersecurityfeed/",
tiktok: "https://www.tiktok.com/@cybersecurity"
}
},

{
name: "Zena Okafor",
role: "Graphics Designer",
avatar: "https://randomuser.me/api/portraits/women/44.jpg",
bio: [
{ label: "Professional Summary", value: "Creative designer specializing in branding visuals." },
{ label: "Skill Description", value: "Logo Designer" },
{ label: "Skill Acquired", value: "Illustrator, Canva" },
{ label: "Gmail", value: "zena.okafor@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@YesImADesigner",
instagram: "https://www.instagram.com/graphicdesigncentral/",
tiktok: "https://www.tiktok.com/@graphicdesigner"
}
},

{
name: "Zaid Thompson",
role: "Backend Developer",
avatar: "https://randomuser.me/api/portraits/men/45.jpg",
bio: [
{ label: "Professional Summary", value: "Backend engineer focused on scalable microservices." },
{ label: "Skill Description", value: "Server Engineer" },
{ label: "Skill Acquired", value: "Node.js, Docker" },
{ label: "Gmail", value: "zaid.thompson@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@Academind",
instagram: "https://www.instagram.com/backenddev/",
tiktok: "https://www.tiktok.com/@nodejs"
}
},

{
name: "Zora Williams",
role: "Frontend Developer",
avatar: "https://randomuser.me/api/portraits/women/46.jpg",
bio: [
{ label: "Professional Summary", value: "Frontend developer creating modern UI components." },
{ label: "Skill Description", value: "React Specialist" },
{ label: "Skill Acquired", value: "HTML,CSS,React" },
{ label: "Gmail", value: "zora.williams@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@TraversyMedia",
instagram: "https://www.instagram.com/codewithmosh/",
tiktok: "https://www.tiktok.com/@programminghub"
}
},

{
name: "Zion Adewale",
role: "Fullstack Developer",
avatar: "https://randomuser.me/api/portraits/men/47.jpg",
bio: [
{ label: "Professional Summary", value: "Fullstack engineer building scalable digital products." },
{ label: "Skill Description", value: "MERN Developer" },
{ label: "Skill Acquired", value: "MongoDB, React, Node" },
{ label: "Gmail", value: "zion.adewale@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@NetNinja",
instagram: "https://www.instagram.com/webdevsimplified/",
tiktok: "https://www.tiktok.com/@webdev"
}
},

{
name: "Zeeshan Malik",
role: "Data Scientist",
avatar: "https://randomuser.me/api/portraits/men/48.jpg",
bio: [
{ label: "Professional Summary", value: "Data scientist solving real-world business problems." },
{ label: "Skill Description", value: "Data Analyst" },
{ label: "Skill Acquired", value: "Python, Power BI" },
{ label: "Gmail", value: "zeeshan.malik@gmail.com" }
],
social: {
youtube: "https://www.youtube.com/@KrishNaik",
instagram: "https://www.instagram.com/datasciencecentral/",
tiktok: "https://www.tiktok.com/@datascience"
}
},

    // Add more users here
  ];

  // --- Main Render ---
  return (
    <div className="p-6 bg-[#121212] min-h-screen">
      <h1 className="text-white text-2xl font-bold mb-6">User Profiles</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((user, idx) => (
          <UserProfileCard key={idx} user={user} />
        ))}
      </div>
    </div>
  );
}

export default PublicDashboard