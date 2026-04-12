import type { Job } from '../types'

const jobs: Job[] = [
  {
    id: 1,
    title: 'Data Scientist',
    type: 'Full-time',
    location: 'Denver, CO',
    description: 'Help build the intelligence layer for climate action. You\'ll turn complex sustainability data into clear, actionable insights for enterprise teams.',
  },
  {
    id: 2,
    title: 'UX Designer',
    type: 'Full-time',
    location: 'Denver, CO',
    description: 'Design intuitive interfaces that make complex climate data accessible and actionable for enterprise teams worldwide.',
  },
  {
    id: 3,
    title: 'Product Manager',
    type: 'Full-time',
    location: 'Denver, CO',
    description: 'Drive the roadmap for our climate intelligence platform. Work closely with engineering, design, and customers to deliver impactful features.',
  },
]

export default function Careers() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#a8d3ff] to-[#fff4df]">
      {/* Header Section */}
      <div className="mx-auto px-5 pt-[140px] pb-[32px] text-center md:pt-[140px] md:pb-[40px] lg:px-5">
        <h1 className="text-[36px] leading-none text-black md:text-[50px] lg:text-[80px]">
          <span className="block font-['Source_Serif_Pro',serif] tracking-[-0.04em]">
            Careers at
          </span>
          <span className="block font-['Radio_Canada_Big',sans-serif] font-normal tracking-[-0.05em] md:tracking-[-0.05em] lg:tracking-[-0.05em]">
            Aetherfield
          </span>
        </h1>
      </div>

      {/* Job Listings Section */}
      <section className="mx-auto px-5 pb-[120px] md:pb-[120px] lg:pb-[120px]">
        <div className="mx-auto max-w-[335px] md:max-w-[760px] lg:max-w-[820px] flex flex-col gap-4 md:gap-4 lg:gap-4">
          {/* Career Items */}
          <div className="flex flex-col gap-4 md:gap-4 lg:gap-4">
            {jobs.map((job) => (
              <article
                key={job.id}
                className="flex flex-col gap-6 rounded-2xl bg-white p-6 md:flex-row md:items-start md:gap-6 md:p-10 lg:flex-row lg:items-start lg:gap-6 lg:p-10"
              >
                <div className="flex flex-1 flex-col gap-4">
                  <div className="flex flex-col gap-2 leading-none">
                    <h2 className="text-[20px] font-medium text-black tracking-[-0.02em] font-['Radio_Canada_Big',sans-serif]">
                      {job.title}
                    </h2>
                    <div className="flex flex-wrap items-center gap-2 text-[14px] font-['Geist_Mono',monospace] text-[#6c6c6c]">
                      <span>{job.type}</span>
                      <span>·</span>
                      <span>{job.location}</span>
                    </div>
                  </div>
                  <p className="text-[18px] leading-[1.2] text-black tracking-[-0.04em] md:text-[20px] lg:text-[20px] font-['Source_Serif_Pro',serif]">
                    {job.description}
                  </p>
                </div>
                <button
                  className="flex shrink-0 items-center justify-center bg-black px-3 py-3 md:px-3 md:py-3 lg:px-3 lg:py-3 text-[14px] font-medium text-white font-['Geist_Mono',monospace] hover:bg-gray-800 transition-colors"
                  aria-label={`View open role for ${job.title}`}
                >
                  View role
                </button>
              </article>
            ))}
          </div>

          {/* Open Role Application */}
          <div className="flex flex-col gap-6 rounded-2xl border-2 border-dashed border-black p-6 md:flex-row md:items-start md:gap-6 md:p-10 lg:flex-row lg:items-start lg:gap-6 lg:p-10">
            <div className="flex flex-1 flex-col gap-6">
              <div className="flex flex-col gap-2">
                <h2 className="text-[20px] font-medium text-black tracking-[-0.02em] leading-none font-['Radio_Canada_Big',sans-serif]">
                  Open application
                </h2>
                <div className="flex flex-wrap items-center gap-2 text-[14px] font-['Geist_Mono',monospace] text-[#6c6c6c] leading-none">
                  <span>Full-time</span>
                  <span>·</span>
                  <span>Denver, CO</span>
                </div>
              </div>
              <p className="text-[18px] leading-[1.2] text-black tracking-[-0.04em] md:text-[20px] lg:text-[20px] font-['Source_Serif_Pro',serif]">
                Don't see your role available? Apply for an open application!
              </p>
            </div>
            <a
              href="https://figma.com/sites"
              target="_blank"
              rel="noopener noreferrer"
              className="flex shrink-0 items-center justify-center bg-black px-3 py-3 md:px-3 md:py-3 lg:px-3 lg:py-3 text-[14px] font-medium text-white font-['Geist_Mono',monospace] hover:bg-gray-800 transition-colors"
              aria-label="Send in an open application"
            >
              Apply now
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
