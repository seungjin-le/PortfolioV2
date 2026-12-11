import { SKILLS } from '@/constants/portfolio'
import SectionTitle from '@/components/ui/SectionTitle'

const SkillsSection = () => {
  return (
    <section id="skills" className="flex-col-center m:px-5 m:py-20 w-full bg-(--color-n50) px-8 py-28">
      <div className="flex-col-start-start max-w-content m:gap-10 w-full gap-16">
        <SectionTitle label="Skills" />

        <div className="grid w-full gap-6 md:grid-cols-2 md:gap-8">
          {SKILLS.map((group) => (
            <div key={group.category} className="flex-col-start-start border-n200 m:p-5 gap-5 rounded-2xl border bg-white p-6">
              <h3 className="text-t18 text-n900">{group.category}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="text-b14p bg-p50 text-p900 rounded-lg px-3 py-1">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SkillsSection
