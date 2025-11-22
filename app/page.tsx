import React from 'react';
import { Github, Linkedin, Mail, Instagram, Server, Database, Cpu, Code, Globe, Layers } from 'lucide-react';

const Portfolio = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500 selection:text-white">
      
      {/* --- NAVIGATION --- */}
      {/* <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-cyan-400 tracking-tighter">Sinan<span className="text-white">.</span></h1>
          <ul className="hidden md:flex space-x-8 text-sm font-medium text-slate-400">
            <li className="hover:text-cyan-400 cursor-pointer transition">About</li>
            <li className="hover:text-cyan-400 cursor-pointer transition">Skills</li>
            <li className="hover:text-cyan-400 cursor-pointer transition">Projects</li>
            <li className="hover:text-cyan-400 cursor-pointer transition">Experience</li>
            <li className="hover:text-cyan-400 cursor-pointer transition">Contact</li>
          </ul>
        </div>
      </nav> */}

      {/* --- HERO SECTION --- */}
      <section className="relative h-screen flex flex-col justify-center items-center text-center px-6 pt-16">
        {/* Background Glow */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-500/20 rounded-full blur-3xl opacity-30 animate-pulse delay-1000"></div>

        <div className="z-10 relative">
          <div className="w-32 h-32 mx-auto mb-8 rounded-full border-2 border-slate-700 overflow-hidden shadow-2xl shadow-cyan-900/50">
            {/* Placeholder for Sinan's Photo */}
            <img src="/api/placeholder/150/150" alt="Muhammed Sinan" className="w-full h-full object-cover" />
          </div>
          
          <h2 className="text-cyan-400 font-mono text-sm mb-4 tracking-widest uppercase">Full Stack Dev & IoT Student</h2>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
            Muhammed <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-500">Sinan</span>
          </h1>
          <p className="max-w-xl mx-auto text-slate-400 text-lg mb-10 leading-relaxed">
            Building modern digital experiences and exploring next-gen IoT systems. 
            Turning code into scalable products and embedded solutions.
          </p>
          
          <div className="flex gap-4 justify-center">
            <button className="px-8 py-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded-full font-semibold transition shadow-lg shadow-cyan-500/25">
              View Work
            </button>
            <button className="px-8 py-3 border border-slate-700 hover:border-slate-500 text-slate-300 rounded-full font-semibold transition">
              Contact Me
            </button>
          </div>
        </div>
      </section>

      {/* --- ABOUT SECTION --- */}
      <section className="py-20 px-6 bg-slate-900/50">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
            <span className="w-10 h-1 bg-cyan-500 rounded-full"></span> About Me
          </h3>
          <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl shadow-xl">
            <p className="text-slate-300 leading-loose text-lg">
              I'm <span className="text-cyan-400 font-semibold">Sinan</span>, a full stack developer currently studying the <span className="text-white">Internet of Things (IoT)</span> at <span className="text-white">Steyp (Talrop)</span>. 
              I have completed certifications in UI Engineering, Backend Development, DevOps, Web Applications, and Mobile App Development. 
              I work on scalable digital products, IoT prototypes, and real-world embedded systems. Passionate about learning, building, and solving real problems through tech.
            </p>
          </div>
        </div>
      </section>

      {/* --- SKILLS SECTION --- */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-white mb-12 text-center">Technical Arsenal</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Frontend */}
            <SkillCard 
              icon={<Code className="text-cyan-400" />} 
              title="Frontend" 
              skills={[
                "HTML", 
                "CSS", 
                "JavaScript", 
                "jQuery", 
                "React.js", 
                "Bootstrap",
                "SASS",
                "PWA"
              ]} 
            />

            {/* Backend */}
            <SkillCard 
              icon={<Server className="text-violet-400" />} 
              title="Backend" 
              skills={[
                "Python", 
                "Django", 
                "Django Advanced",
                "API Development"
              ]} 
            />

            {/* IoT */}
            <SkillCard 
              icon={<Cpu className="text-yellow-400" />} 
              title="IoT & Embedded" 
              skills={[
                "ESP32", 
                "Arduino", 
                "C++", 
                "BLE", 
                "Wi-Fi", 
                "OTA Updates"
              ]} 
            />

            {/* Database */}
            <SkillCard 
              icon={<Database className="text-green-400" />} 
              title="Databases" 
              skills={[
                "MySQL",
                "SQL",
                "Supabase",
                "Prisma ORM"
              ]} 
            />

            {/* Tools */}
            <SkillCard 
              icon={<Layers className="text-pink-400" />} 
              title="Tools & DevOps" 
              skills={[
                "Git", 
                "GitHub",
                "GitLab",
                "Postman",
                "VS Code",
                "Website Hosting / DevOps Basics",
                "React Native"
              ]} 
            />

          </div>
        </div>
      </section>

      {/* --- PROJECTS SECTION --- */}
      <section className="py-20 px-6 bg-slate-900/30">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-white mb-12">Featured Projects</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            <ProjectCard 
              title="SnapSite"
              desc="A dynamic website creation platform built at T4MK, enabling users to customize and launch websites effortlessly."
              tags={["Laravel", "MySQL", "HTML", "CSS", "JavaScript"]}
              color="border-blue-500/50"
              img="/projects/snapsite.png"
            />

            <ProjectCard 
              title="Dakhninikah Matrimony"
              desc="A full-featured matrimony platform with secure authentication, profile management, and match filtering."
              tags={["Laravel", "MySQL", "HTML", "CSS", "JavaScript"]}
              color="border-rose-500/50"
              img="/projects/dakhni.png"
            />

            
            <ProjectCard 
              title="Ward Management System"
              desc="A comprehensive management tool built for local governance efficiency."
              tags={["Next.js", "Supabase", "Tailwind"]}
              color="border-cyan-500/50"
            />

            <ProjectCard 
              title="Grow With SANA"
              desc="A self development platform focused on scaling digital learning experiences."
              tags={["html", "css", "js"]}
              color="border-violet-500/50"
              img="/projects/gws.png"
            />

            <ProjectCard 
              title="IoT Sensor Prototypes"
              desc="Real-time environmental monitoring using ESP32 and DHT11 sensors."
              tags={["C++", "ESP32", "IoT", "Hardware"]}
              color="border-yellow-500/50"
            />

          </div>
        </div>
      </section>

      {/* --- TIMELINE (Education & Experience) --- */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold text-white mb-12 text-center">Journey</h3>
          
          <div className="space-y-12 border-l-2 border-slate-800 pl-8 ml-4 md:ml-0">
            {/* Early Learning */}
            <TimelineItem 
              role="Full Stack Development (Online Program)"
              place="Steyp (Talrop)"
              date="Plus One (Higher Secondary)"
              desc="Started my tech journey early by learning HTML, CSS, JavaScript, Python, Django, React, and full-stack fundamentals through Steyp’s online program."
            />
            
            {/* Experience */}
            <TimelineItem 
              role="Full Stack Developer"
              place="T4MK"
              date="Present"
              desc="Building scalable web solutions and collaborating on full-lifecycle development."
            />

            {/* Education */}
            <TimelineItem 
              role="IoT Program & Tech Stack"
              place="Steyp (Talrop)"
              date="Ongoing"
              desc="Specializing in Internet of Things. Completed certifications in UI Engineering, Backend, and Mobile Apps."
            />
          </div>
        </div>
      </section>

      {/* --- CONTACT SECTION --- */}
      <section className="py-24 px-6 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-4xl font-bold text-white mb-6">Let's Build Something Future-Ready.</h3>
          <p className="text-slate-400 mb-10">
            Whether it's a web platform or an embedded system, I'm ready to collaborate.
          </p>
          
          <div className="flex justify-center gap-6 mb-12">
            <SocialButton icon={<Mail />} link="mailto:sinannnpk@gmail.com" label="sinannnpk@gmail.com"/>
            <SocialButton icon={<Instagram />} link="https://instagram.com/muhdsinan___" label="@muhdsinan___" />
            <SocialButton icon={<Github />} link="https://github.com/sinan-pk"  label="sinan-pk"/>
            <SocialButton icon={<Linkedin />} link="https://www.linkedin.com/in/muhammad-sinan-pk-281b38296/" label="Muhammed sinan" />
          </div>

          <form 
              action="https://formsubmit.co/sinannnpk@gmail.com" 
              method="POST"
              className="space-y-4 text-left"
            >
              <input type="hidden" name="_captcha" value="false" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input 
                  type="text" 
                  name="name"
                  placeholder="Name" 
                  required
                  className="w-full bg-slate-900 border border-slate-800 p-4 rounded-lg focus:border-cyan-500 focus:outline-none text-white" 
                />

                <input 
                  type="email" 
                  name="email"
                  placeholder="Email" 
                  required
                  className="w-full bg-slate-900 border border-slate-800 p-4 rounded-lg focus:border-cyan-500 focus:outline-none text-white" 
                />
              </div>

              <textarea 
                name="message"
                rows={4} 
                placeholder="Message"
                required
                className="w-full bg-slate-900 border border-slate-800 p-4 rounded-lg focus:border-cyan-500 focus:outline-none text-white"
              ></textarea>

              <button className="w-full py-4 bg-gradient-to-r from-cyan-600 to-violet-600 text-white font-bold rounded-lg hover:opacity-90 transition">
                Send Message
              </button>
            </form>


          <p className="text-slate-600 text-sm mt-12">© 2024 Muhammed Sinan. All rights reserved.</p>
        </div>
      </section>

    </div>
  );
};

// --- COMPONENTS ---

interface SkillCardProps {
  icon: React.ReactNode;
  title: string;
  skills: string[];
}

const SkillCard = ({ icon, title, skills }: SkillCardProps) => (

  <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl hover:border-cyan-500/30 transition group">
    <div className="flex items-center gap-4 mb-4">
      <div className="p-3 bg-slate-800 rounded-lg group-hover:bg-slate-700 transition">{icon}</div>
      <h4 className="text-xl font-semibold text-white">{title}</h4>
    </div>
    <div className="flex flex-wrap gap-2">
      {skills.map((skill, index) => (
        <span key={index} className="px-3 py-1 text-xs font-medium bg-slate-800 text-slate-300 rounded-full border border-slate-700">
          {skill}
        </span>
      ))}
    </div>
  </div>
);



interface ProjectCardProps {
  title: string;
  desc: string;
  tags: string[];
  color: string;
  img?: string;
}

const ProjectCard = ({ title, desc, tags, color, img }: ProjectCardProps) => (
  <div className={`group relative p-6 bg-slate-900 border rounded-2xl hover:-translate-y-2 transition duration-300 ${color} border-slate-800`}>
    
    {/* Project Preview Image */}
    <div className="h-40 bg-slate-800 rounded-lg mb-6 overflow-hidden relative">
      {img ? (
        <img src={img} className="w-full h-full object-cover" alt={title} />
      ) : (
        <div className="flex items-center justify-center h-full text-slate-600 font-mono">
          Project Preview
        </div>
      )}
    </div>

    <h4 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition">{title}</h4>
    <p className="text-slate-400 text-sm mb-4 line-clamp-3">{desc}</p>

    <div className="flex flex-wrap gap-2 mt-auto">
      {tags.map((tag, i) => (
        <span key={i} className="text-xs font-mono text-cyan-300">#{tag}</span>
      ))}
    </div>

  </div>
);




interface TimelineItemProps {
  role: string;
  place: string;
  date: string;
  desc: string;
}

const TimelineItem = ({ role, place, date, desc }: TimelineItemProps) => (

  <div className="relative">
    <div className="absolute -left-[41px] top-1 w-5 h-5 bg-slate-950 border-4 border-cyan-500 rounded-full"></div>
    <h4 className="text-xl font-bold text-white">{role}</h4>
    <div className="flex justify-between items-center mb-2">
      <span className="text-cyan-400 font-medium">{place}</span>
      <span className="text-xs text-slate-500 border border-slate-800 px-2 py-1 rounded">{date}</span>
    </div>
    <p className="text-slate-400 text-sm max-w-lg">{desc}</p>
  </div>
);

interface SocialButtonProps {
  icon: React.ReactNode;
  link: string;
  label: string;
}


const SocialButton = ({ icon, link, label }: SocialButtonProps) => (
  <a href={link} className="flex items-center justify-center w-12 h-12 bg-slate-800 rounded-full text-white hover:bg-cyan-600 hover:scale-110 transition relative group">
    {icon}
    {label && (
      <span className="absolute -bottom-8 text-xs bg-slate-800 px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
        {label}
      </span>
    )}
  </a>
);

export default Portfolio;