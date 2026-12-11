import { PROFILE } from '@/constants/portfolio'
import SectionTitle from '@/components/ui/SectionTitle'
import ContactCard from '@/components/ui/ContactCard'
import { Mail, Github, FileText, Phone } from 'lucide-react'

const ContactSection = () => {
  return (
    <section id="contact" className="flex-col-center bg-n900 m:px-5 m:py-20 w-full px-8 py-28">
      <div className="flex-col-center max-w-content m:gap-8 w-full gap-12">
        <div className="flex-col-center gap-4">
          <SectionTitle label="Contact" />
          <h2 className="text-h32 m:text-[24px] text-center text-white">함께 일하고 싶으시다면</h2>
          <p className="text-b16p text-n400 text-center">새로운 기회와 협업에 항상 열려있습니다. 편하게 연락주세요.</p>
        </div>

        <div className="m:grid-cols-1 grid w-full max-w-[700px] grid-cols-2 gap-4">
          <ContactCard icon={<Mail size={20} />} label="Email" value={PROFILE.email} href={`mailto:${PROFILE.email}`} />
          <ContactCard icon={<Phone size={20} />} label="Phone" value={PROFILE.phone} href={`tel:${PROFILE.phone}`} />
          <ContactCard icon={<Github size={20} />} label="GitHub" value={PROFILE.github.replace('https://', '')} href={PROFILE.github} external />
          <ContactCard icon={<FileText size={20} />} label="Blog" value={new URL(PROFILE.blog).hostname} href={PROFILE.blog} external />
        </div>

        {/* Footer */}
        <div className="flex-col-center border-n700 mt-8 w-full gap-2 border-t pt-8">
          <p className="text-b14 text-n500">&copy; 2026 {PROFILE.nameEn}. Built with React + TypeScript.</p>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
