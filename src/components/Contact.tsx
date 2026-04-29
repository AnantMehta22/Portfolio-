import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Twitter, Linkedin, Github, MessageSquare } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 md:py-28 section-darker relative overflow-hidden">
      {/* Decorative hex pattern */}
      <div className="absolute inset-0 hex-pattern opacity-30 pointer-events-none" />
      
      {/* Glow orb */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-glow/10 blur-[100px] pointer-events-none rounded-full" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="tag-badge-cyan mb-4 inline-flex items-center gap-2">
            <MessageSquare className="h-4 w-4" />
            Connect
          </span>
          <h2 className="section-heading">Get In Touch</h2>
          <div className="section-divider mx-auto" />
          <p className="text-gray-400 text-base leading-relaxed">
            Interested in collaborating or have questions about my research? Feel free to reach out.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-6">
            <div className="glass-card p-8 h-full">
              <h3 className="text-xl font-serif font-bold text-white mb-8">Contact Info</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-glow/10 group-hover:border-cyan-glow/30 transition-all">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1">Email</p>
                    <a href="mailto:anant.kumar2023@vitstudent.ac.in" className="text-sm text-gray-300 hover:text-cyan-glow transition-colors break-all">
                      anant.kumar2023@vitstudent.ac.in
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-glow/10 group-hover:border-cyan-glow/30 transition-all">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1">Phone</p>
                    <a href="tel:+918228917277" className="text-sm text-gray-300 hover:text-cyan-glow transition-colors">
                      +91 8228917277
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-glow/10 group-hover:border-cyan-glow/30 transition-all">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1">Office</p>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      Department of Computer Science Engineering<br/>
                      VIT University<br/>
                      Chennai, Tamilnadu
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="mt-12 pt-8 border-t border-white/10">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-4">Connect on Social</p>
                <div className="flex gap-3">
                  {[Twitter, Linkedin, Github].map((Icon, i) => (
                    <a key={i} href="#" className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-cyan-glow/20 hover:border-cyan-glow/50 transition-all">
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="glass-card p-8 h-full">
              <h3 className="text-xl font-serif font-bold text-white mb-8">Send a Message</h3>
              
              {submitted ? (
                <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-6 text-center animate-fade-in">
                  <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="h-8 w-8 text-emerald-400" />
                  </div>
                  <h4 className="text-lg font-bold text-emerald-400 mb-2">Message Sent Successfully!</h4>
                  <p className="text-emerald-200/70 text-sm">Thank you for reaching out. I'll get back to you as soon as possible.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Your Name</label>
                      <input
                        type="text" id="name" name="name" required
                        value={formData.name} onChange={handleChange}
                        className="w-full px-4 py-3 bg-midnight-800/50 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-glow focus:ring-1 focus:ring-cyan-glow text-white transition-all"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Your Email</label>
                      <input
                        type="email" id="email" name="email" required
                        value={formData.email} onChange={handleChange}
                        className="w-full px-4 py-3 bg-midnight-800/50 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-glow focus:ring-1 focus:ring-cyan-glow text-white transition-all"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Subject</label>
                    <select
                      id="subject" name="subject" required
                      value={formData.subject} onChange={handleChange}
                      className="w-full px-4 py-3 bg-midnight-800/50 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-glow focus:ring-1 focus:ring-cyan-glow text-white transition-all appearance-none"
                    >
                      <option value="" disabled>Select a subject</option>
                      <option value="Research Collaboration">Research Collaboration</option>
                      <option value="Speaking Engagement">Speaking Engagement</option>
                      <option value="Job Opportunity">Job Opportunity</option>
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Message</label>
                    <textarea
                      id="message" name="message" required rows={5}
                      value={formData.message} onChange={handleChange}
                      className="w-full px-4 py-3 bg-midnight-800/50 border border-white/10 rounded-xl focus:outline-none focus:border-cyan-glow focus:ring-1 focus:ring-cyan-glow text-white transition-all resize-y"
                      placeholder="Write your message here..."
                    ></textarea>
                  </div>
                  
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`btn-primary w-full sm:w-auto ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        Send Message <Send className="h-4 w-4" />
                      </span>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;