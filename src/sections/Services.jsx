import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import { services } from '../data/services'

export default function Services() {
  return (
    <section
      id="services"
      className="section-padding bg-transparent"
      aria-labelledby="services-heading"
    >
      <div className="container-width">
        <SectionHeading
          label="Services"
          title="Everything Your Business<br/>Needs Online."
          subtitle="From a simple business website to a full booking system — I build digital experiences that work for your industry and your customers."
          align="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
