import { motion } from 'motion/react';
import { 
  Sun, 
  Battery, 
  TrendingDown, 
  MapPin, 
  Phone, 
  Mail, 
  Globe, 
  Facebook, 
  ShieldCheck, 
  Award, 
  Zap,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
  Workflow,
  BarChart3,
  Lightbulb,
  CreditCard,
  Building2,
  Home
} from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function App() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-solar-yellow rounded-lg flex items-center justify-center">
              <Sun className="text-solar-dark w-5 h-5 fill-current" />
            </div>
            <span className="font-bold text-xl tracking-tight">KWH <span className="text-solar-green">POWER</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#about" className="hover:text-solar-green transition-colors">About</a>
            <a href="#services" className="hover:text-solar-green transition-colors">Services</a>
            <a href="#process" className="hover:text-solar-green transition-colors">Process</a>
            <a href="#contact" className="bg-solar-yellow text-solar-dark px-5 py-2 rounded-full hover:shadow-lg transition-all">Get Quote</a>
          </div>
        </div>
      </nav>

      {/* Hero Section (Slide 1) */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-solar-dark text-white">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=2070" 
            alt="Solar Panels" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-solar-dark via-solar-dark/80 to-transparent"></div>
        </div>
        
        <div className="section-padding relative z-10 flex flex-col md:flex-row gap-12 items-center">
          <motion.div 
            className="flex-1 space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl leading-tight">
              Power Your Future with <span className="text-solar-yellow italic">Solar Energy</span>
            </h1>
            <p className="text-gray-300 text-lg max-w-xl">
              Unlock energy independence and savings with clean, renewable solar power. 
              KWH POWER SDN BHD is your trusted partner for reliable solar solutions throughout Malaysia.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a 
                href="https://wa.me/60149600911" 
                target="_blank" 
                rel="noreferrer"
                className="bg-solar-yellow text-solar-dark px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-transform flex items-center gap-2"
              >
                Get a Free Solar Quote <ChevronRight className="w-5 h-5" />
              </a>
              <a 
                href="https://kwh-power-solar-atap-git-main-benkees-projects.vercel.app/" 
                target="_blank" 
                rel="noreferrer"
                className="bg-white/10 backdrop-blur-md border border-white/20 px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all flex items-center gap-2"
              >
                Solar System Calculator
              </a>
            </div>

            <div className="pt-8 space-y-3 text-sm text-gray-400">
              <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-solar-yellow" /> No. 18, Jalan Ekoperniagaan 1/9, Taman Ekoperniagaan, 81300 Skudai, Johor</div>
              <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-solar-yellow" /> 014-960 0911</div>
              <div className="flex items-center gap-2"><Mail className="w-4 h-4 text-solar-yellow" /> benkee@kwhpower.my</div>
            </div>
          </motion.div>
          
          <motion.div 
            className="flex-1 w-full md:w-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="aspect-square rounded-3xl overflow-hidden border-8 border-white/10 shadow-2xl relative">
              <img 
                src="https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&q=80&w=2058" 
                alt="Installation" 
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="glass-morphism p-6 rounded-2xl">
                  <div className="flex items-center gap-4">
                    <div className="bg-solar-green p-3 rounded-full">
                      <Zap className="text-white w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-white font-bold text-lg leading-tight tracking-tight">KWH POWER SDN BHD</div>
                      <div className="text-gray-300 text-sm">Your Trusted Solar Partner</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Solar (Slide 2) */}
      <section className="bg-gray-50 py-24 px-6" id="about">
        <div className="max-w-7xl mx-auto space-y-16">
          <motion.div 
            className="text-center space-y-4"
            {...fadeIn}
          >
            <h2 className="text-4xl md:text-5xl">Why Choose Solar Power in Malaysia?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto italic">Positioning Malaysia's future towards renewable energy.</p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              { 
                icon: <TrendingDown className="w-8 h-8" />, 
                title: "Lower Electricity Bills", 
                desc: "Save up to 95% on your electricity costs. Sell excess energy back to the grid with Net Energy Metering (NEM).",
                footer: "Payback within 3-5 years."
              },
              { 
                icon: <Sun className="w-8 h-8" />, 
                title: "Go Green & Sustainable", 
                desc: "Cut your carbon footprint and help Malaysia reach 20% renewable energy by 2025.",
                footer: "Reduce reliance on fossil fuels."
              },
              { 
                icon: <TrendingDown className="w-8 h-8" />, 
                title: "Increase Property Value", 
                desc: "Solar systems boost property values by an average of 4.1%, attracting modern homebuyers.",
                footer: "Investment that pays off."
              },
              { 
                icon: <ShieldCheck className="w-8 h-8" />, 
                title: "Government Incentives", 
                desc: "Access solar tax incentives and rebates via SEDA programs for residents and businesses.",
                footer: "Special programs available."
              }
            ].map((item, i) => (
              <motion.div 
                key={i} 
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 space-y-4 hover:shadow-xl transition-shadow"
                variants={fadeIn}
              >
                <div className="text-solar-green">{item.icon}</div>
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                <div className="pt-4 border-t border-gray-50 text-xs font-bold text-solar-green uppercase tracking-wider">{item.footer}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Expertise (Slide 3) */}
      <section className="bg-solar-dark text-white py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-4 mb-8">
            <h2 className="text-4xl md:text-5xl">KWH POWER: Your Solar Experts in Johor</h2>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-solar-yellow flex items-center gap-2"><Award className="w-5 h-5" /> Proven Expertise</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-solar-green mt-1 flex-shrink-0" /> Over 10 years in Malaysian solar industry</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-solar-green mt-1 flex-shrink-0" /> 500+ installations in Johor</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-solar-green mt-1 flex-shrink-0" /> Suruhanjaya Tenaga (ST) licensed installers</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-solar-yellow flex items-center gap-2"><ShieldCheck className="w-5 h-5" /> Customer Commitment</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-solar-green mt-1 flex-shrink-0" /> 95% customer satisfaction rating</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-solar-green mt-1 flex-shrink-0" /> Comprehensive warranties and after-sales support</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-solar-yellow flex items-center gap-2"><StarIcon className="w-5 h-5" /> Top Quality Products</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-solar-green mt-1 flex-shrink-0" /> Tier 1 panels: JA Solar, Longi, Trina Solar</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-solar-green mt-1 flex-shrink-0" /> Reliable inverters: Huawei, Solis, Deye</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-solar-yellow flex items-center gap-2"><MapPin className="w-5 h-5" /> Local Expertise</h3>
            <p className="text-gray-400">
              Deep knowledge of Malaysian regulations and grid connections.
            </p>
          </div>
        </div>
      </section>

      {/* Solutions (Slide 4) */}
      <section className="section-padding" id="services">
        <h2 className="text-4xl text-center mb-16">Our Comprehensive Solar Solutions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { 
              number: "01",
              icon: <Home className="w-10 h-10" />,
              title: "Residential Systems", 
              desc: "Custom designs for homes; typical 5kW system costs RM25,000 covering most household needs. Monitoring & maintenance available."
            },
            { 
              number: "02",
              icon: <Building2 className="w-10 h-10" />,
              title: "Commercial Systems", 
              desc: "Scalable solutions for businesses; 100kW systems reduce costs by up to 60%. Ideal for factories, warehouses, offices, retail."
            },
            { 
              number: "03",
              icon: <Workflow className="w-10 h-10" />,
              title: "Panel Cleaning & Maintenance", 
              desc: "Professional services optimize performance; dirty panels may lose 25% efficiency."
            },
            { 
              number: "04",
              icon: <Battery className="w-10 h-10" />,
              title: "Off-Grid Solutions", 
              desc: "Reliable power for remote locations or backup during outages."
            }
          ].map((item, i) => (
            <motion.div 
              key={i} 
              className="group p-1 bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl hover:from-solar-yellow hover:to-solar-green transition-all duration-500"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-white p-8 rounded-[22px] flex items-start gap-6 h-full">
                <div className="text-4xl font-black text-gray-100 group-hover:text-solar-yellow/20 transition-colors leading-none">{item.number}</div>
                <div className="space-y-4">
                  <div className="p-3 bg-gray-50 rounded-xl w-fit text-solar-green">{item.icon}</div>
                  <h3 className="text-2xl font-bold">{item.title}</h3>
                  <p className="text-gray-600 italic">{item.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Process (Slide 5) */}
      <section className="bg-gray-50 py-24 px-6 overflow-hidden" id="process">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="flex-1 space-y-12">
              <h2 className="text-4xl md:text-5xl">The KWH POWER Process: Simple & Stress-Free</h2>
              <div className="space-y-8">
                {[
                  { step: "1", title: "Free Consultation & Site Assessment", desc: "We evaluate your property and energy needs to tailor the best solar solution." },
                  { step: "2", title: "Customized Design & Proposal", desc: "Receive a clear proposal with design, costs, and savings; no hidden fees." },
                  { step: "3", title: "Professional Installation", desc: "Certified technicians install quickly, usually in 2-5 days for homes, with minimal disruption." },
                  { step: "4", title: "Grid Connection & Activation", desc: "We handle approval with TNB to start generating savings from clean energy." }
                ].map((item, i) => (
                  <motion.div 
                    key={i} 
                    className="flex gap-6 items-start"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className="w-12 h-12 rounded-full bg-solar-yellow flex items-center justify-center font-bold text-solar-dark flex-shrink-0">
                      {item.step}
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-xl font-bold">Step {item.step}: {item.title}</h4>
                      <p className="text-gray-600">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="flex-1 relative">
              <div className="aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl relative z-10">
                <img 
                  src="https://images.unsplash.com/photo-1559302995-f09577505ed4?auto=format&fit=crop&q=80&w=1974" 
                  alt="Team member" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute top-1/2 -right-12 w-64 h-64 bg-solar-green/20 rounded-full blur-3xl -z-10 animate-pulse"></div>
              <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-solar-yellow/20 rounded-full blur-3xl -z-10 animate-pulse delay-700"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies (Slide 6) */}
      <section className="section-padding">
        <h2 className="text-4xl text-center mb-16">Case Studies: Success Stories from Malaysia</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="aspect-video rounded-3xl overflow-hidden shadow-lg border border-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1542332213-9b5a5a3fab35?auto=format&fit=crop&q=80&w=2070" 
                alt="Residential" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold">Residential Savings in Johor Bahru</h3>
              <p className="text-gray-600 leading-relaxed italic text-lg">
                &ldquo;My bills are much lower now! A 16kW system cut electricity bills by 95%, paying for itself within 3 years.&rdquo;
              </p>
              <p className="font-bold text-solar-green">— Mr. Lee</p>
            </div>
          </div>
          <div className="space-y-6">
            <div className="aspect-video rounded-3xl overflow-hidden shadow-lg border border-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=2070" 
                alt="Commercial" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold">Commercial Energy Cost Reduction</h3>
              <p className="text-gray-600 leading-relaxed italic text-lg">
                Local company reduced energy expenses by 55% installing a 968kW solar system with KWH POWER.
              </p>
              <div className="flex gap-4 pt-2">
                <div className="bg-solar-yellow/10 text-solar-yellow px-4 py-1 rounded-full text-xs font-bold uppercase">968kW System</div>
                <div className="bg-solar-green/10 text-solar-green px-4 py-1 rounded-full text-xs font-bold uppercase">55% Savings</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Financing (Slide 7) */}
      <section className="bg-solar-green text-white py-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full lg:w-1/3 h-full opacity-20 pointer-events-none">
           <img 
              src="https://images.unsplash.com/photo-1600880212340-02d956ea3b85?auto=format&fit=crop&q=80&w=1974" 
              alt="Happy Family" 
              className="w-full h-full object-cover"
            />
        </div>
        <div className="max-w-7xl mx-auto space-y-12 relative z-10">
          <h2 className="text-4xl md:text-5xl">Financing Options</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <CreditCard className="w-8 h-8" />, title: "Cash Purchase", desc: "Simple upfront payment for ownership and maximum savings." },
              { icon: <Building2 className="w-8 h-8" />, title: "Solar Loans", desc: "Partner banks offer competitive rates with flexible repayment plans." },
              { icon: <BarChart3 className="w-8 h-8" />, title: "Easy Payment Plan", desc: "Up to 11 banks cooperate 0% Instalment Payment Plan." }
            ].map((item, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-sm p-8 rounded-3xl border border-white/20 space-y-4">
                <div className="text-solar-yellow">{item.icon}</div>
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="text-gray-100">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA (Slide 8) */}
      <section className="py-24 px-6 bg-solar-dark text-white relative overflow-hidden" id="contact">
        <div className="max-w-4xl mx-auto text-center space-y-10 relative z-10">
          <motion.h2 
            className="text-4xl md:text-6xl"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            Get Your <span className="text-solar-yellow italic">Free Solar Quote</span> Today!
          </motion.h2>
          <p className="text-gray-300 text-lg">
            Experience clean energy benefits with KWH POWER's expert solar installations. 
            Sign up this month for a free solar panel cleaning kit!
          </p>
          
          <div className="bg-white/5 p-8 rounded-3xl border border-white/10 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <div className="space-y-4">
                <div className="text-solar-yellow font-bold uppercase text-xs tracking-widest">Contact Info</div>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-3"><MapPin className="w-5 h-5 text-solar-green flex-shrink-0" /> No. 18, Jalan Ekoperniagaan 1/9, Taman Ekoperniagaan, 81300 Skudai, Johor</div>
                  <div className="flex items-center gap-3"><Phone className="w-5 h-5 text-solar-green flex-shrink-0" /> 014-960 0911</div>
                  <div className="flex items-center gap-3"><Mail className="w-5 h-5 text-solar-green flex-shrink-0" /> benkee@kwhpower.my</div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="text-solar-yellow font-bold uppercase text-xs tracking-widest">Online Presence</div>
                <div className="space-y-3 text-sm">
                  <a href="http://www.kwhpower.my" className="flex items-center gap-3 hover:text-solar-yellow transition-colors"><Globe className="w-5 h-5 text-solar-green" /> www.kwhpower.my</a>
                  <a href="#" className="flex items-center gap-3 hover:text-solar-yellow transition-colors"><Facebook className="w-5 h-5 text-solar-green" /> facebook.com/kwhpower</a>
                  <div className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-solar-green" /> 100% Satisfaction Guarantee</div>
                </div>
              </div>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4 pt-6">
              <a 
                href="https://wa.me/60149600911" 
                target="_blank" 
                rel="noreferrer"
                className="bg-solar-yellow text-solar-dark px-10 py-5 rounded-full font-bold text-xl hover:shadow-[0_0_30px_rgba(250,204,21,0.4)] transition-all"
              >
                Request a Free Consultation
              </a>
              <a 
                href="https://kwh-power-solar-atap-git-main-benkees-projects.vercel.app/" 
                target="_blank" 
                rel="noreferrer"
                className="bg-white text-solar-dark px-10 py-5 rounded-full font-bold text-xl hover:bg-gray-100 transition-all"
              >
                Solar System Calculator
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-800 bg-solar-dark text-gray-500 text-sm">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div>© {new Date().getFullYear()} KWH POWER SDN BHD. All rights reserved.</div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-solar-yellow rounded flex items-center justify-center">
              <Sun className="text-solar-dark w-4 h-4 fill-current" />
            </div>
            <span className="font-bold text-white tracking-tight">KWH <span className="text-solar-green">POWER</span></span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function StarIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

