import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";

export const metadata = { title: "Resume | Oyindamola Ajuwon", description: "Resume of Oyindamola Ajuwon, media and marketing professional." };

export default function ResumePage() {
  return <main className="min-h-screen bg-[#f8f6f1] px-5 py-8 text-[#171717] sm:px-8">
    <div className="mx-auto max-w-4xl">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <Link href="/" className="inline-flex items-center gap-2 text-sm"><ArrowLeft size={16}/> Back to portfolio</Link>
        <a href="/Oyindamola-Ajuwon-Resume.pdf" download className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-3 text-xs text-white"><Download size={15}/> Download resume</a>
      </div>
      <article className="rounded-2xl border border-[#ddd7cf] bg-white p-7 shadow-sm sm:p-12">
        <header className="border-b border-[#ddd7cf] pb-6"><h1 className="text-4xl font-bold tracking-tight">Oyindamola Ajuwon</h1><p className="mt-2 text-sm text-[#77736d]">Media &amp; Marketing | Content Creation | Video Editing | Social Media Management</p><p className="mt-3 text-sm">09074572564 · <a className="underline" href="mailto:oyindamolaajuwon00@gmail.com">oyindamolaajuwon00@gmail.com</a> · Nigeria</p></header>
        <section className="resume-section"><h2>Professional Profile</h2><p>Creative, self-driven content creator and Brand Lead at OYINFAB, a fashion and lifestyle brand. Plans content, edits short-form video, manages Instagram and TikTok, and works on promotions and campaigns that support sales. Skilled in CapCut, Canva and Adobe, with AI project experience and team leadership from TechCrush.</p></section>
        <section className="resume-section"><h2>Core Skills</h2><ul><li><b>Social media:</b> Instagram and TikTok management, content planning, audience engagement</li><li><b>Content and design:</b> short-form video editing, content creation, CapCut, Canva and Adobe</li><li><b>Marketing:</b> promotions and campaigns, brand promotion, lead generation, sales support</li><li><b>Strengths:</b> clear communication, research, organisation, attention to detail, team leadership</li><li><b>AI and technical (foundational):</b> machine learning basics, Python, HTML, CSS, JavaScript</li></ul></section>
        <section className="resume-section"><h2>Experience</h2><h3>Brand Lead, OYINFAB (Fashion &amp; Lifestyle Brand)</h3><ul><li>Manage the brand’s Instagram and TikTok, creating content that builds awareness and customer interest.</li><li>Built the brand’s TikTok account from September to December 2026.</li><li>Plan content and edit short-form videos using CapCut, Canva and Adobe.</li><li>Work on promotions and campaigns to attract customers and support sales.</li><li>Respond to enquiries and coordinate order handling and customer follow-up.</li><li>Represented the brand at a technology expo, promoting products to potential customers.</li></ul><h3>Video Editor, NovaLab Foundation (NGO)</h3><ul><li>Edit video content for the foundation.</li></ul></section>
        <section className="resume-section"><h2>Projects</h2><h3>Team Lead and Guide Builder, Plant Disease Detection Project</h3><p>TechCrush Cohort 4, AI Track. Developed crop-guide content covering diseases, causes, treatment and prevention. Led the team and helped organise information for a user-facing digital solution. Gained exposure to AI workflows, image classification and web interface development.</p></section>
        <section className="resume-section"><h2>Education and Certification</h2><ul><li>B.Tech. Crop and Environmental Protection, Ladoke Akintola University of Technology (LAUTECH)</li><li>Certificate of Completion, Artificial Intelligence (Beginners), TechCrush 15-week Bootcamp Scholarship, January 2026</li></ul></section>
      </article>
    </div>
  </main>;
}

