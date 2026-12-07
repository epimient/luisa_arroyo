import { VideotecaExperience } from './VideotecaExperience'

export function VideotecaSection() {
  return (
    <section
      id='videoteca'
      aria-labelledby='heading-videoteca'
      className='border-t border-[#171412]/12 bg-[#f6f4f0] py-14 text-[#171412] sm:py-16 lg:py-20'
    >
      <div className='mx-auto w-[min(100%-32px,1440px)] sm:w-[min(100%-48px,1440px)] lg:w-[min(100%-80px,1440px)]'>
        <VideotecaExperience />
      </div>
    </section>
  )
}
